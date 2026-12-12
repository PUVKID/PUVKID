"""Fetch only the anonymous GitHub trees of repositories in the published catalog."""
import concurrent.futures
import json
import re
import sys
from pathlib import Path
from urllib.request import Request, urlopen

API = "https://api.github.com/repos/PUVKID"
REPO = re.compile(r"[A-Za-z0-9][A-Za-z0-9_.-]{0,99}\Z")


def fetch_tree(repo, output):
    url = f"{API}/{repo}/git/trees/main?recursive=1"
    request = Request(url, headers={"Accept": "application/vnd.github+json",
                                    "User-Agent": "PUVKID-Pages-index"})
    with urlopen(request, timeout=25) as response:
        snapshot = json.load(response)
    if snapshot.get("truncated") is not False or not isinstance(snapshot.get("tree"), list):
        raise ValueError(f"{repo}: incomplete GitHub tree")
    (output / f"{repo}.json").write_text(
        json.dumps(snapshot, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8")


def main():
    site, output = map(Path, sys.argv[1:])
    rows = json.loads((site / "catalog.json").read_text(encoding="utf-8"))
    repositories = [row["id"] for row in rows]
    if (not repositories or len(repositories) != len(set(repositories))
            or any(not REPO.fullmatch(repo) or repo.lower().startswith(("rr3", "face-"))
                   for repo in repositories)):
        raise ValueError("Invalid repository in the published catalog")
    output.mkdir(exist_ok=True, parents=True)
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as pool:
        list(pool.map(lambda repo: fetch_tree(repo, output), repositories))
    print(f"Fetched {len(repositories)} public repository trees")


if __name__ == "__main__":
    main()
