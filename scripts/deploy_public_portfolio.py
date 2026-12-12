"""Deploy a verified Pages tar using the current GitHub Actions identity."""
import json
import os
import re
import time
from urllib.request import Request, urlopen


def request(url, token, body=None):
    req = Request(url, data=None if body is None else json.dumps(body).encode(),
                  headers={"Authorization": "Bearer " + token,
                           "Accept": "application/json",
                           "Content-Type": "application/json",
                           "User-Agent": "PUVKID-Pages"})
    with urlopen(req, timeout=25) as response:
        return json.load(response)


def main():
    if os.environ["GITHUB_REPOSITORY"] != "PUVKID/PUVKID":
        raise ValueError("Unexpected repository")
    endpoint = "https://api.github.com/repos/PUVKID/PUVKID/pages/deployments"
    token = os.environ["GH_TOKEN"]
    version = os.environ["GITHUB_SHA"]
    artifact_id = int(os.environ["ARTIFACT_ID"])
    if artifact_id < 1 or not re.fullmatch("[0-9a-f]{40}", version):
        raise ValueError("Invalid artifact or workflow commit")
    oidc_url = os.environ["ACTIONS_ID_TOKEN_REQUEST_URL"]
    oidc_token = request(oidc_url, os.environ["ACTIONS_ID_TOKEN_REQUEST_TOKEN"])["value"]
    submission = request(endpoint, token, {
        "artifact_id": artifact_id,
        "environment": "github-pages",
        "oidc_token": oidc_token,
        "pages_build_version": version,
    })
    deployment = str(submission["id"])
    if not re.fullmatch("[A-Za-z0-9_-]{1,128}", deployment):
        raise ValueError("Invalid Pages deployment ID")
    print(f"GitHub Pages deployment {deployment} started", flush=True)
    for _ in range(45):
        result = request(f"{endpoint}/{deployment}", token)
        status = result["status"]
        if status == "succeed":
            print(f"GitHub Pages deployment {deployment} succeeded", flush=True)
            return
        if status in {"deployment_failed", "deployment_content_failed", "deployment_cancelled",
                      "deployment_lost", "purged", "canceled", "failed", "errored"}:
            raise RuntimeError(f"GitHub Pages deployment stopped with status {status}")
        time.sleep(6)
    raise TimeoutError("GitHub Pages did not complete the deployment in time")


if __name__ == "__main__":
    main()
