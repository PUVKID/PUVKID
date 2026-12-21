use super::{Entry, Fallible, Snapshot};
use std::env;
use std::fs;
use std::io::Write;
use std::path::PathBuf;
use std::process::{Command, Stdio};
use std::sync::atomic::{AtomicBool, AtomicUsize, Ordering};
use std::time::{SystemTime, UNIX_EPOCH};

static TREE_API_LIMITED: AtomicBool = AtomicBool::new(false);
static TEMP_ID: AtomicUsize = AtomicUsize::new(0);

fn request(url: &str, token: Option<&str>, maximum: &str, retry: bool) -> Fallible<(u16, Vec<u8>)> {
    let mut command = Command::new("curl");
    command.args([
        "-q", "--proto", "=https", "--silent", "--show-error", "--max-time", "24",
        "--connect-timeout", "8",
        "--max-filesize", maximum, "--write-out", "\n%{http_code}",
        "--user-agent", "PUVKID-Pages-index",
    ]);
    if retry {
        command.args(["--retry", "1", "--retry-max-time", "25"]);
    }
    command.env_remove("PORTFOLIO_GITHUB_TOKEN");
    if token.is_some() {
        command.arg("--header").arg("@-").stdin(Stdio::piped());
    } else {
        command.stdin(Stdio::null());
    }
    let mut child = command.arg(url).stdout(Stdio::piped()).stderr(Stdio::piped()).spawn()?;
    if let Some(token) = token {
        // Curl reads the header on stdin so the credential stays out of argv and logs.
        let mut input = child.stdin.take().ok_or("Missing curl input")?;
        writeln!(input, "Authorization: Bearer {token}")?;
    }
    let out = child.wait_with_output()?;
    if !out.status.success() {
        return Err("GitHub request failed or exceeded its time/size limit".into());
    }
    let split = out.stdout.len().checked_sub(4).ok_or("Missing HTTP status")?;
    if out.stdout[split] != b'\n' { return Err("Missing HTTP status".into()); }
    let status = std::str::from_utf8(&out.stdout[split + 1..])?.parse()?;
    let mut body = out.stdout;
    body.truncate(split);
    Ok((status, body))
}

fn is_oid(value: &str) -> bool {
    value.len() == 40 && value.bytes().all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
}

fn advertised_main(mut bytes: &[u8]) -> Fallible<String> {
    let mut main = None;
    while !bytes.is_empty() {
        let len = usize::from_str_radix(std::str::from_utf8(bytes.get(..4).ok_or("Invalid Git packet")?)?, 16)?;
        if len == 0 {
            bytes = &bytes[4..];
            continue;
        }
        if len < 4 { return Err("Invalid Git packet length".into()); }
        let line = std::str::from_utf8(bytes.get(4..len).ok_or("Truncated Git packet")?)?;
        let line = line.trim_end_matches('\n').split('\0').next().unwrap_or("");
        if let Some(oid) = line.strip_suffix(" refs/heads/main") {
            if !is_oid(oid) || main.is_some() { return Err("Invalid or repeated main ref".into()); }
            main = Some(oid.to_owned());
        }
        bytes = &bytes[len..];
    }
    main.ok_or_else(|| "Public Git advertisement has no main ref".into())
}

pub(super) fn public_head(repo: &str) -> Fallible<String> {
    let url = format!("https://github.com/PUVKID/{repo}.git/info/refs?service=git-upload-pack");
    let (status, data) = request(&url, None, "4194304", true)?;
    if status != 200 { return Err(format!("{repo}: public Git check returned HTTP {status}").into()); }
    advertised_main(&data).map_err(|e| format!("{repo}: {e}").into())
}

struct Scratch(PathBuf);
impl Drop for Scratch {
    fn drop(&mut self) { let _ = fs::remove_dir_all(&self.0); }
}

fn git_snapshot(repo: &str, head: &str) -> Fallible<Snapshot> {
    let stamp = SystemTime::now().duration_since(UNIX_EPOCH)?.as_nanos();
    let directory = env::temp_dir().join(format!("portfolio-tree-{}-{stamp}-{}", std::process::id(), TEMP_ID.fetch_add(1, Ordering::Relaxed)));
    fs::create_dir(&directory)?;
    let scratch = Scratch(directory);
    let git = |args: &[&str]| -> Fallible<Vec<u8>> {
        let out = Command::new("git")
            .args(["-c", "credential.helper=", "-c", "http.followRedirects=false"])
            .env("GIT_TERMINAL_PROMPT", "0").env("GIT_CONFIG_NOSYSTEM", "1")
            .env("GIT_CONFIG_GLOBAL", if cfg!(windows) { "NUL" } else { "/dev/null" })
            .env_remove("PORTFOLIO_GITHUB_TOKEN")
            .current_dir(&scratch.0).args(args).output()?;
        if !out.status.success() {
            return Err(format!("{repo}: Git {} failed", args[0]).into());
        }
        Ok(out.stdout)
    };
    git(&["init", "--bare", "--quiet"])?;
    let url = format!("https://github.com/PUVKID/{repo}.git");
    git(&["fetch", "--quiet", "--depth=1", "--no-tags", "--no-auto-gc", &url, head])?;
    let data = git(&["ls-tree", "-r", "-l", "-z", head])?;
    parse_git_tree(&data)
}

fn parse_git_tree(data: &[u8]) -> Fallible<Snapshot> {
    let tree = std::str::from_utf8(data)?.split_terminator('\0').map(|row| {
        let (metadata, path) = row.split_once('\t').ok_or("Invalid Git tree row")?;
        let fields: Vec<_> = metadata.split_whitespace().collect();
        let [mode, kind, oid, size] = fields.as_slice() else { return Err("Invalid Git tree metadata".into()); };
        if !is_oid(oid) { return Err("Invalid Git object ID".into()); }
        Ok(Entry {
            path: path.into(), kind: (*kind).into(), mode: (*mode).into(),
            size: if *size == "-" { None } else { Some(size.parse()?) },
        })
    }).collect::<Fallible<Vec<_>>>()?;
    Ok(Snapshot { truncated: false, tree })
}

fn is_rate_limit(status: u16, body: &[u8]) -> bool {
    status == 429
        || (status == 403
            && serde_json::from_slice::<serde_json::Value>(body)
                .ok()
                .and_then(|value| value["message"].as_str().map(str::to_ascii_lowercase))
                .is_some_and(|message| message.contains("rate limit")))
}

pub(super) fn snapshot(repo: &str, head: &str) -> Fallible<Snapshot> {
    if !is_oid(head) { return Err("Invalid snapshot commit".into()); }
    let token = env::var("PORTFOLIO_GITHUB_TOKEN").ok().filter(|s| {
        !s.is_empty() && s.bytes().all(|b| b.is_ascii_alphanumeric() || b == b'_')
    });
    let url = format!("https://api.github.com/repos/PUVKID/{repo}/git/trees/{head}?recursive=1");
    if !TREE_API_LIMITED.load(Ordering::Relaxed) {
        match request(&url, token.as_deref(), "33554432", false) {
            Ok((200, bytes)) => match serde_json::from_slice::<Snapshot>(&bytes) {
                Ok(tree) if !tree.truncated => return Ok(tree),
                Ok(_) => eprintln!("{repo}: API tree was truncated"),
                Err(_) => eprintln!("{repo}: API returned invalid tree data"),
            },
            Ok((status, bytes)) if is_rate_limit(status, &bytes) => {
                TREE_API_LIMITED.store(true, Ordering::Relaxed);
                eprintln!("{repo}: tree API rate limited; using Git for the rest of this run");
            }
            Ok((status, _)) => eprintln!("{repo}: tree API returned HTTP {status}"),
            Err(error) => eprintln!("{repo}: {error}"),
        }
    }
    eprintln!("{repo}: reading the confirmed public commit through Git");
    git_snapshot(repo, head)
}

#[cfg(test)]
mod tests {
    use super::*;
    const A: &str = "05965688184217f87be9cde1c3fbd027d3904134";

    #[test]
    fn recognizes_quota_responses_without_treating_every_forbidden_response_as_a_limit() {
        assert!(is_rate_limit(429, b""));
        assert!(is_rate_limit(403, br#"{"message":"API rate limit exceeded"}"#));
        assert!(is_rate_limit(403, br#"{"message":"You have exceeded a secondary rate limit"}"#));
        assert!(!is_rate_limit(403, br#"{"message":"Resource not accessible by integration"}"#));
        assert!(!is_rate_limit(500, b""));
    }

    #[test]
    fn parses_only_main_from_a_complete_advertisement() {
        let line = format!("{A} refs/heads/main\n");
        let good = format!("001e# service=git-upload-pack\n0000{:04x}{line}0000", line.len() + 4);
        assert_eq!(advertised_main(good.as_bytes()).unwrap(), A);
        assert!(advertised_main(b"003dshort").is_err());
        assert!(advertised_main(good.replace("/main", "/side").as_bytes()).is_err());
    }

    #[test]
    fn preserves_utf8_paths_and_sizes_from_git_fallback() {
        let data = format!("100644 blob {A}      87\t58차/README.md\0");
        let found = parse_git_tree(data.as_bytes()).unwrap();
        assert_eq!(found.tree[0].path, "58차/README.md");
        assert_eq!(found.tree[0].size, Some(87));
        assert!(parse_git_tree(b"invalid row\0").is_err());
    }
}
