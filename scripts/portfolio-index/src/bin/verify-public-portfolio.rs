use regex::Regex;
use serde_json::Value;
use std::{
    collections::BTreeSet,
    env, fs,
    path::Path,
    process::Command,
    thread,
    time::{Duration, Instant, SystemTime, UNIX_EPOCH},
};

const BASE: &str = "https://puvkid.github.io/PUVKID/";
const VERIFY_LIMIT: Duration = Duration::from_secs(240);
const HTTP_LIMIT: Duration = Duration::from_secs(8);
const FANOUT: usize = 6;

struct ExpectedFile {
    name: String,
    bytes: Vec<u8>,
}

fn index_paths(diff: &str) -> BTreeSet<&str> {
    let generated = Regex::new(r"^data/[A-Za-z0-9_.-]+\.json$").expect("index path pattern");
    std::iter::once("catalog.json")
        .chain(diff.lines().filter(|name| generated.is_match(name)))
        .collect()
}

fn catalog_rows(bytes: &[u8]) -> Result<Vec<Value>, String> {
    serde_json::from_slice(bytes).map_err(|err| format!("Invalid catalog: {err}"))
}

fn bundle_ids<'a>(
    catalog: &'a [Value],
    previous: Option<&[Value]>,
    paths: &BTreeSet<&str>,
) -> Result<Vec<(&'a str, &'a str)>, String> {
    let safe_id = Regex::new(r"^[A-Za-z0-9_-][A-Za-z0-9_.-]*$").unwrap();
    let full_commit = Regex::new(r"^[0-9a-f]{40}$").unwrap();
    let mut selected = Vec::new();
    for project in catalog {
        let id = project["id"]
            .as_str()
            .filter(|id| safe_id.is_match(id))
            .ok_or("Invalid catalog project ID")?;
        let revision = project["indexedMain"]
            .as_str()
            .filter(|rev| full_commit.is_match(rev))
            .ok_or_else(|| format!("Invalid indexed commit for {id}"))?;
        let same_revision = previous.is_some_and(|rows| {
            rows.iter().any(|row| {
                row["id"].as_str() == Some(id) && row["indexedMain"].as_str() == Some(revision)
            })
        });
        if !same_revision
            || paths.contains(format!("data/{id}.json").as_str())
            || paths.contains(format!("data/{id}.titles.json").as_str())
            || paths.contains(format!("data/{id}.bundle.json").as_str())
        {
            selected.push((id, revision));
        }
    }
    // A site-only commit also deploys an entirely new Pages artifact.
    if selected.is_empty() && !catalog.is_empty() {
        return bundle_ids(catalog, None, paths);
    }
    Ok(selected)
}

fn index_file(site: &Path, name: &str) -> Result<ExpectedFile, String> {
    let bytes = fs::read(site.join(name)).map_err(|err| format!("Reading {name}: {err}"))?;
    Ok(ExpectedFile {
        name: name.to_string(),
        bytes,
    })
}

fn expected_bundle(site: &Path, id: &str, revision: &str) -> Result<ExpectedFile, String> {
    let read = |name: &str| -> Result<Value, String> {
        serde_json::from_slice(&index_file(site, name)?.bytes)
            .map_err(|err| format!("Invalid index {name}: {err}"))
    };
    let files = read(&format!("data/{id}.json"))?;
    let titles = read(&format!("data/{id}.titles.json"))?;
    let bytes = serde_json::to_vec(
        &serde_json::json!({ "revision": revision, "files": files, "titles": titles }),
    )
    .map_err(|err| format!("Encoding bundle for {id}: {err}"))?;
    Ok(ExpectedFile {
        name: format!("data/{id}.bundle.json"),
        bytes,
    })
}

fn git(site: &Path, args: &[&str]) -> Result<String, String> {
    let out = Command::new("git")
        .args(args)
        .current_dir(site)
        .output()
        .map_err(|err| format!("Could not run git: {err}"))?;
    if !out.status.success() {
        return Err(format!("git {} failed: {}", args[0], out.status));
    }
    String::from_utf8(out.stdout).map_err(|err| format!("Invalid git output: {err}"))
}

fn fetch(url: &str, end: Instant) -> Result<Vec<u8>, String> {
    let remaining = end
        .saturating_duration_since(Instant::now())
        .min(HTTP_LIMIT);
    if remaining < Duration::from_millis(100) {
        return Err("verification deadline reached".into());
    }
    let timeout = format!("{:.3}", remaining.as_secs_f64());
    let response = Command::new("curl")
        .args([
            "--disable",
            "--fail",
            "--silent",
            "--show-error",
            "--proto",
            "=https",
            "--max-time",
            &timeout,
            "--header",
            "Cache-Control: no-cache",
            "--header",
            "Pragma: no-cache",
            "--",
            url,
        ])
        .output()
        .map_err(|err| format!("curl could not start: {err}"))?;
    if response.status.success() {
        Ok(response.stdout)
    } else {
        let detail = String::from_utf8_lossy(&response.stderr);
        Err(detail.trim().chars().take(180).collect())
    }
}

fn check_once(
    source: &str,
    probe: &str,
    files: &[ExpectedFile],
    get: &(impl Fn(&str) -> Result<Vec<u8>, String> + Sync),
) -> Result<(), String> {
    let url = |name| format!("{BASE}{name}?commit={source}&probe={probe}");
    let marker =
        get(&url("portfolio-deploy.json")).map_err(|e| format!("deployment marker: {e}"))?;
    let marker: Value = serde_json::from_slice(&marker)
        .map_err(|_| "deployment marker is not valid JSON".to_string())?;
    if marker["source_commit"].as_str() != Some(source) {
        return Err("deployment marker does not yet identify the expected commit".into());
    }
    for chunk in files.chunks(FANOUT) {
        thread::scope(|scope| {
            let workers: Vec<_> = chunk
                .iter()
                .map(|file| {
                    let url = url(&file.name);
                    scope.spawn(move || match get(&url) {
                        Ok(body) if body == file.bytes => Ok(()),
                        Ok(_) => Err(format!("{}: content does not match", file.name)),
                        Err(err) => Err(format!("{}: {err}", file.name)),
                    })
                })
                .collect();
            for worker in workers {
                worker
                    .join()
                    .map_err(|_| "HTTP worker failed".to_string())??;
            }
            Ok::<(), String>(())
        })?;
    }
    Ok(())
}

fn poll(
    mut check: impl FnMut(usize) -> Result<(), String>,
    elapsed: impl Fn() -> Duration,
    mut sleep: impl FnMut(Duration),
) -> Result<usize, String> {
    let mut attempt = 1;
    let mut delay = Duration::from_secs(2);
    let mut previous = String::new();
    loop {
        let reason = match check(attempt) {
            Ok(()) => return Ok(attempt),
            Err(reason) => reason,
        };
        let remaining = VERIFY_LIMIT.saturating_sub(elapsed());
        if remaining.is_zero() {
            return Err(format!(
                "Public deployment unverified after {attempt} attempt(s): {reason}"
            ));
        }
        if reason != previous {
            eprintln!("Pages check {attempt}: {reason}; waiting for the public edge");
            previous = reason;
        }
        sleep(delay.min(remaining));
        if elapsed() >= VERIFY_LIMIT {
            return Err(format!(
                "Public deployment unverified after {attempt} attempt(s): {previous}"
            ));
        }
        delay = (delay * 2).min(Duration::from_secs(12));
        attempt += 1;
    }
}

fn run() -> Result<(), String> {
    let args: Vec<_> = env::args().skip(1).collect();
    let (site, source, once) = match args.as_slice() {
        [site, source] => (site, source, false),
        [site, source, flag] if flag == "--once" => (site, source, true),
        _ => return Err("Usage: verify-public-portfolio SITE EXPECTED_COMMIT [--once]".into()),
    };
    if !Regex::new(r"^[0-9a-f]{40}$").unwrap().is_match(source) {
        return Err("Expected commit must be a full Git object ID".into());
    }
    let site = Path::new(site);
    if git(site, &["rev-parse", "HEAD"])?.trim() != source {
        return Err("Site checkout does not match the expected commit".into());
    }
    let diff = git(
        site,
        &[
            "diff-tree",
            "--root",
            "--no-commit-id",
            "--name-only",
            "--diff-filter=ACMRT",
            "-r",
            source,
        ],
    )?;
    let paths = index_paths(&diff);
    let mut files = paths
        .iter()
        .filter(|name| !name.ends_with(".bundle.json"))
        .map(|name| index_file(site, name))
        .collect::<Result<Vec<_>, _>>()?;
    let catalog = catalog_rows(
        &files
            .iter()
            .find(|file| file.name == "catalog.json")
            .expect("catalog is always verified")
            .bytes,
    )?;
    let previous = git(site, &["show", "HEAD^:catalog.json"])
        .ok()
        .and_then(|raw| catalog_rows(raw.as_bytes()).ok());
    for (id, revision) in bundle_ids(&catalog, previous.as_deref(), &paths)? {
        files.push(expected_bundle(site, id, revision)?);
    }

    let started = Instant::now();
    let end = started
        + if once {
            Duration::from_secs(18)
        } else {
            VERIFY_LIMIT
        };
    let run = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .unwrap_or_default()
        .as_millis();
    let check = |attempt| {
        check_once(source, &format!("{run}-{attempt}"), &files, &|url| {
            fetch(url, end)
        })
    };
    let attempts = if once {
        check(1)?;
        1
    } else {
        poll(check, || started.elapsed(), thread::sleep)?
    };
    println!(
        "GitHub Pages serves {source} with {} matching index files after {attempts} attempt(s) in {:.3}s",
        files.len(), started.elapsed().as_secs_f64()
    );
    Ok(())
}

fn main() {
    if let Err(err) = run() {
        eprintln!("{err}");
        std::process::exit(1);
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use std::cell::Cell;

    fn files() -> Vec<ExpectedFile> {
        vec![ExpectedFile {
            name: "catalog.json".into(),
            bytes: b"new catalog".to_vec(),
        }]
    }

    #[test]
    fn selects_catalog_and_index_files_only() {
        let paths = index_paths(
            "app.js\ndata/a.json\ndata/b.titles.json\ndata/nested/a.json\n../data/c.json\n",
        );
        assert_eq!(
            paths,
            ["catalog.json", "data/a.json", "data/b.titles.json"].into()
        );
    }

    #[test]
    fn marker_and_bytes_must_both_match() {
        let stale_marker = check_once("new", "one", &files(), &|_| {
            Ok(br#"{"source_commit":"old"}"#.to_vec())
        });
        assert!(stale_marker.unwrap_err().contains("marker"));

        let wrong_data = check_once("new", "two", &files(), &|url| {
            assert!(url.ends_with("&probe=two"));
            if url.contains("portfolio-deploy.json") {
                Ok(br#"{"source_commit":"new"}"#.to_vec())
            } else {
                Ok(b"old catalog".to_vec())
            }
        });
        assert!(wrong_data.unwrap_err().contains("catalog.json: content"));

        let complete = check_once("new", "three", &files(), &|url| {
            assert!(url.ends_with("&probe=three"));
            if url.contains("portfolio-deploy.json") {
                Ok(br#"{"source_commit":"new"}"#.to_vec())
            } else {
                Ok(b"new catalog".to_vec())
            }
        });
        assert!(complete.is_ok());
    }

    #[test]
    fn revision_only_changes_select_the_correct_browser_bundle() {
        let old = "1".repeat(40);
        let new = "2".repeat(40);
        let row = |id: &str, rev: &str| serde_json::json!({"id": id, "indexedMain": rev});
        let catalog = [row("alpha", &new), row("beta", &old)];
        let previous = [row("alpha", &old), row("beta", &old)];
        let paths = index_paths("catalog.json");
        assert_eq!(
            bundle_ids(&catalog, Some(&previous), &paths).unwrap(),
            [("alpha", new.as_str())]
        );
        assert_eq!(
            bundle_ids(&catalog, Some(&catalog), &paths).unwrap().len(),
            2
        );
    }

    #[test]
    fn current_catalog_and_marker_cannot_hide_a_stale_browser_bundle() {
        let mut files = files();
        files.push(ExpectedFile {
            name: "data/alpha.bundle.json".into(),
            bytes: b"new bundle".to_vec(),
        });
        let result = check_once("new", "one", &files, &|url| {
            if url.contains("portfolio-deploy.json") {
                Ok(br#"{"source_commit":"new"}"#.to_vec())
            } else if url.contains(".bundle.json") {
                Ok(b"stale bundle".to_vec())
            } else {
                Ok(b"new catalog".to_vec())
            }
        });
        assert!(result
            .unwrap_err()
            .contains("data/alpha.bundle.json: content"));
    }

    #[test]
    fn accepts_after_the_old_wait_window_and_stops_on_permanent_failure() {
        let timer = Cell::new(Duration::ZERO);
        let attempts = poll(
            |_| {
                if timer.get() >= Duration::from_secs(95) {
                    Ok(())
                } else {
                    Err("stale public edge".into())
                }
            },
            || timer.get(),
            |delay| timer.set(timer.get() + delay),
        )
        .unwrap();
        assert!(attempts > 1);
        assert!(timer.get() >= Duration::from_secs(95));
        assert!(timer.get() < VERIFY_LIMIT);

        timer.set(Duration::ZERO);
        let failure = poll(
            |_| Err("catalog stayed stale".into()),
            || timer.get(),
            |delay| timer.set(timer.get() + delay),
        );
        assert_eq!(timer.get(), VERIFY_LIMIT);
        assert!(failure.unwrap_err().contains("catalog stayed stale"));
    }

    #[test]
    fn healthy_deployment_does_not_wait() {
        assert_eq!(
            poll(
                |_| Ok(()),
                || Duration::ZERO,
                |_| panic!("unexpected sleep")
            ),
            Ok(1)
        );
    }
}
