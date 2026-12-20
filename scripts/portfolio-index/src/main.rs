mod remote;

use regex::Regex;
use serde::Deserialize;
use serde_json::{json, Value};
use std::collections::{BTreeMap, BTreeSet};
use std::env;
use std::error::Error;
use std::fs;
use std::path::Path;
use std::process::Command;
use std::sync::LazyLock;

type Fallible<T> = Result<T, Box<dyn Error>>;
type Sizes = BTreeMap<String, u64>;
type Titles = BTreeMap<String, String>;

static BLOCKED: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(r"(?i)(?:^|/)(?:queued-)?face[-_]|face[-_ ](?:recognition[-_ ]benchmark|ct[-_ ]transfer)|\brr3[-_ ]project|publication-withdrawal|[a-z]:[\\/]+(?:users|202[56])[\\/]+|gh[pousr]_[a-z0-9]{32,}|github_pat_[a-z0-9_]{30,}").unwrap()
});
static INTERNAL: LazyLock<Regex> = LazyLock::new(|| {
    Regex::new(r"(?i)(?:^|/)(?:\.[^/]+|__pycache__|node_modules|logs?|secrets?|private|비공개|개인[ _-]?로그|인증[ _-]?정보)(?:/|$)|(?:^|/)(?:id_rsa|id_ed25519|credentials(?:\.[^/]*)?|secrets(?:\.[^/]*)?)(?:$|/)|\.(?:pem|key|keystore|jks|p12|pfx|sqlite|sqlite3|db|log|apk|exe|dll|msi|7z|zip|rar)$").unwrap()
});
static SAFE_REPO: LazyLock<Regex> =
    LazyLock::new(|| Regex::new(r"^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$").unwrap());

#[derive(Deserialize)]
struct Snapshot {
    truncated: bool,
    tree: Vec<Entry>,
}

#[derive(Deserialize)]
struct Entry {
    path: String,
    #[serde(rename = "type")]
    kind: String,
    mode: String,
    size: Option<u64>,
}

fn safe_path(path: &str) -> bool {
    !path.contains('\\')
        && !path.chars().any(char::is_control)
        && !path.split('/').any(|p| matches!(p, "" | "." | ".."))
        && !BLOCKED.is_match(path)
}

fn is_document(path: &str) -> bool {
    let path = path.to_ascii_lowercase();
    [".md", ".mdx", ".markdown"].iter().any(|ext| path.ends_with(ext))
}

fn index(snapshot: Snapshot, existing: &Sizes) -> Fallible<Sizes> {
    if snapshot.truncated {
        return Err("GitHub returned a truncated tree".into());
    }
    let mut files = Sizes::new();
    for entry in snapshot.tree {
        if entry.kind != "blob" || !matches!(entry.mode.as_str(), "100644" | "100755") {
            continue;
        }
        if !safe_path(&entry.path) || (!existing.contains_key(&entry.path) && INTERNAL.is_match(&entry.path)) {
            continue;
        }
        let size = entry.size.ok_or("File size is absent from the published tree")?;
        if files.insert(entry.path, size).is_some() {
            return Err("Duplicate published path".into());
        }
    }
    if !files.contains_key("README.md") {
        return Err("The published tree is missing README.md".into());
    }
    Ok(files)
}


fn url_path(path: &str) -> String {
    let mut url = String::with_capacity(path.len());
    for byte in path.bytes() {
        if byte.is_ascii_alphanumeric() || matches!(byte, b'/' | b'-' | b'_' | b'.' | b'~') {
            url.push(char::from(byte));
        } else {
            use std::fmt::Write;
            write!(&mut url, "%{byte:02X}").expect("formatting into a String");
        }
    }
    url
}

fn first_title(document: &str) -> Option<String> {
    let mut fence = None;
    for line in document.trim_start_matches('\u{feff}').lines() {
        let line = line.trim();
        for marker in ["```", "~~~"] {
            if line.starts_with(marker) {
                if fence == Some(marker) {
                    fence = None;
                } else if fence.is_none() {
                    fence = Some(marker);
                }
                break;
            }
        }
        if fence.is_some() {
            continue;
        }
        let Some(value) = line.strip_prefix("# ").or_else(|| line.strip_prefix("## ")) else {
            continue;
        };
        let value = value.trim_matches([' ', '#', '*', '_']);
        if value.is_empty() || value.chars().count() > 120
            || value.chars().any(char::is_control)
            || value.contains(['<', '>', '@', '[', ']', '\\'])
            || value.contains("://") || BLOCKED.is_match(value)
        {
            return None;
        }
        return Some(value.into());
    }
    None
}

fn public_title(repo: &str, revision: &str, path: &str) -> Fallible<Option<String>> {
    let url = format!("https://raw.githubusercontent.com/PUVKID/{repo}/{revision}/{}", url_path(path));
    let output = Command::new("curl")
        .env_remove("PORTFOLIO_GITHUB_TOKEN")
        .args(["-q", "--fail", "--silent", "--show-error", "--retry", "1", "--max-time", "15", "--max-filesize", "131072"])
        .arg(url)
        .output()?;
    if !output.status.success() {
        return Err(format!("{repo}: failed to read a published Markdown title").into());
    }
    Ok(first_title(std::str::from_utf8(&output.stdout)?))
}

fn read<T: serde::de::DeserializeOwned>(path: &Path) -> Fallible<T> {
    Ok(serde_json::from_slice(&fs::read(path)?)?)
}

fn revise(site: &Path, snapshots: Option<&Path>) -> Fallible<(usize, usize, usize, usize)> {
    let catalog_path = site.join("catalog.json");
    let mut catalog: Vec<Value> = read(&catalog_path)?;
    if catalog.is_empty() { return Err("The Pages catalog is empty".into()); }
    let previous_catalog = catalog.clone();
    let data = site.join("data");
    let mut repos = BTreeSet::new();
    let mut output = Vec::new();
    let mut changed = 0;
    let mut added = 0;
    let mut removed = 0;
    let mut checked = 0;
    for project in &catalog {
        let id = project.get("id").and_then(Value::as_str).ok_or("Invalid project ID")?;
        if !SAFE_REPO.is_match(id) || BLOCKED.is_match(id) || !repos.insert(id.to_string()) {
            return Err("Invalid or duplicate project in the approved catalog".into());
        }
    }
    let heads = if snapshots.is_none() {
        let ids: Vec<_> = repos.iter().collect();
        let mut result = BTreeMap::new();
        for chunk in ids.chunks(6) {
            let confirmed = std::thread::scope(|scope| {
                let threads: Vec<_> = chunk.iter().map(|&id| {
                    scope.spawn(move || remote::public_head(id).map_err(|e| e.to_string()))
                }).collect();
                threads.into_iter().map(|t| t.join().map_err(|_| "Public Git check panicked".to_string())?).collect::<Result<Vec<_>, String>>()
            })?;
            result.extend(chunk.iter().copied().zip(confirmed));
        }
        result
    } else {
        BTreeMap::new()
    };
    for project in &mut catalog {
        let id = project.get("id").and_then(Value::as_str).ok_or("Invalid project ID")?;
        let revision = heads.get(&id.to_string()).map_or("main", String::as_str);
        let file_path = data.join(format!("{id}.json"));
        let title_path = data.join(format!("{id}.titles.json"));
        let old: Sizes = read(&file_path)?;
        let mut titles: Titles = read(&title_path)?;
        if snapshots.is_none() && project.get("indexedMain").and_then(Value::as_str) == Some(revision) {
            continue;
        }
        checked += 1;
        let tree = match snapshots {
            Some(folder) => read(&folder.join(format!("{id}.json")))?,
            None => remote::snapshot(id, revision)?,
        };
        let files = index(tree, &old).map_err(|e| format!("{id}: {e}"))?;
        if files != old {
            changed += 1;
            added += files.keys().filter(|key| !old.contains_key(*key)).count();
            removed += old.keys().filter(|key| !files.contains_key(*key)).count();
            output.push((file_path, serde_json::to_vec(&files)?));
        }
        let previous_titles = titles.clone();
        titles.retain(|key, title| files.contains_key(key) && !BLOCKED.is_match(title));
        for (path, size) in &files {
            if !old.contains_key(path) && *size <= 131072 && is_document(path) && !INTERNAL.is_match(path) {
                if let Some(title) = public_title(id, revision, path)? {
                    titles.insert(path.clone(), title);
                }
            }
        }
        if titles != previous_titles {
            output.push((title_path, serde_json::to_vec(&titles)?));
        }
        let row = project.as_object_mut().ok_or("Invalid catalog object")?;
        if snapshots.is_none() {
            row.insert("indexedMain".into(), json!(revision));
        }
        row.insert("files".into(), json!(files.len()));
        row.insert("docs".into(), json!(files.keys().filter(|key| is_document(key)).count()));
        row.insert("size".into(), json!(files.values().sum::<u64>()));
    }
    if catalog != previous_catalog {
        output.push((catalog_path, serde_json::to_vec(&catalog)?));
    }
    // No public files are updated until every approved repository snapshot is complete.
    for (file, contents) in output {
        fs::write(file, contents)?;
    }
    Ok((changed, added, removed, checked))
}

// Package the exact file list and headings for each indexed commit in one HTTP response.
fn pack(site: &Path) -> Fallible<usize> {
    let catalog: Vec<Value> = read(&site.join("catalog.json"))?;
    let data = site.join("data");
    let mut outputs = Vec::with_capacity(catalog.len());
    for project in &catalog {
        let id = project.get("id").and_then(Value::as_str).ok_or("Missing project ID")?;
        let revision = project.get("indexedMain").and_then(Value::as_str).ok_or("Missing indexed commit")?;
        if !SAFE_REPO.is_match(id) || BLOCKED.is_match(id)
            || revision.len() != 40 || !revision.bytes().all(|b| b.is_ascii_hexdigit()) {
            return Err("Invalid project bundle identity".into());
        }
        let files: Sizes = read(&data.join(format!("{id}.json")))?;
        let titles: Titles = read(&data.join(format!("{id}.titles.json")))?;
        outputs.push((data.join(format!("{id}.bundle.json")), serde_json::to_vec(
            &json!({"revision": revision, "files": files, "titles": titles})
        )?));
    }
    for (path, bytes) in &outputs {
        fs::write(path, bytes)?;
    }
    Ok(outputs.len())
}

fn main() -> Fallible<()> {
    let args: Vec<_> = env::args_os().skip(1).collect();
    if let [flag, site] = args.as_slice() {
        if flag == "--pack" {
            let started = std::time::Instant::now();
            println!("Packaged {} project indexes in {:.3}s", pack(Path::new(site))?, started.elapsed().as_secs_f64());
            return Ok(());
        }
    }
    let (site, snapshots) = match args.as_slice() {
        [site] => (Path::new(site), None),
        [site, snapshots] => (Path::new(site), Some(Path::new(snapshots))),
        _ => return Err("Usage: portfolio-index SITE [SNAPSHOTS] | --pack SITE".into()),
    };
    let started = std::time::Instant::now();
    let (changed, added, removed, checked) = revise(site, snapshots)?;
    println!("Checked {checked} trees, updated {changed} repositories, added {added} and removed {removed} paths in {:.2}s", started.elapsed().as_secs_f64());
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    fn snapshot(names: &[(&str, &str, &str)], truncated: bool) -> Snapshot {
        Snapshot {
            truncated,
            tree: names.iter().map(|(path, kind, mode)| Entry {
                path: (*path).into(), kind: (*kind).into(), mode: (*mode).into(), size: Some(12),
            }).collect(),
        }
    }

    #[test]
    fn indexes_public_revision_files_without_listing_new_internal_paths() {
        let old = Sizes::from([("known.zip".to_string(), 1)]);
        let entries = [
            ("README.md", "blob", "100644"),
            ("54차/README.md", "blob", "100644"),
            ("54차/설명.md", "blob", "100644"),
            ("known.zip", "blob", "100644"),
            (".github/publication-state.json", "blob", "100644"),
            ("54차/비공개/검증.md", "blob", "100644"),
            ("54차/credentials.json", "blob", "100644"),
            ("54차/product.apk", "blob", "100644"),
            ("archive/face-ct-transfer/data.md", "blob", "100644"),
            ("archive/RR3-Project/docs.md", "blob", "100644"),
            ("../outside.md", "blob", "100644"),
            ("link.md", "blob", "120000"),
        ];
        let files = index(snapshot(&entries, false), &old).unwrap();
        assert_eq!(files.len(), 4);
        assert_eq!(files["54차/설명.md"], 12);
        assert!(files.contains_key("known.zip"));
    }

    #[test]
    fn accepts_plain_titles_and_escapes_paths() {
        assert_eq!(first_title("# 공개 차수 설명\n본문"), Some("공개 차수 설명".into()));
        assert_eq!(first_title("# Private name person@example.com"), None);
        assert_eq!(url_path("docs/a b#c.md"), "docs/a%20b%23c.md");
    }

    #[test]
    fn rejects_incomplete_or_duplicated_input() {
        let readme = ("README.md", "blob", "100644");
        assert!(index(snapshot(&[readme], true), &Sizes::new()).is_err());
        assert!(index(snapshot(&[], false), &Sizes::new()).is_err());
        assert!(index(snapshot(&[readme, readme], false), &Sizes::new()).is_err());
    }
}
