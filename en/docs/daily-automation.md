# Daily Project Status Automation

[한국어](../../docs/자동게시.md) · **English**

| Setting | Value |
| :--- | :--- |
| Execution | GitHub-hosted Linux runner |
| Primary schedule | **09:00 Asia/Seoul**, every day |
| Retry schedule | 10:00 Asia/Seoul; skips days already recorded |
| AI usage | **No Codex or OpenAI tokens** |
| Output | [Project status](daily.md), JSON snapshot and dated history |
| Attribution | Account-linked author and an Actions bot committer; one completed daily record |

The saved program observes public repositories and writes a dated record. Your PC can be off. **It does not generate code, perform new experiments or upload local-drive files.**

The English report links to an English README at the observed commit when the English subtree confirms that file. If the English path cannot be confirmed, the project link leads to the repository.

09:00 and 10:00 Asia/Seoul are the scheduled trigger times. If GitHub Actions starts the run late, the report can also appear later. The observed_at field in the [latest status JSON](../../docs/status/latest.json) records the observation time.

## Reading Levels

| Level | What happens |
| :--- | :--- |
| **LEVEL 1 - Beginner** | A program checks the public projects each day and records what it sees. |
| **LEVEL 2 - Explorer** | Public repository list → default-branch commit → immutable root tree → Korean/English tables and JSON. |
| **LEVEL 3 - Practitioner** | Open Actions → `Daily project status` → Run workflow for a manual run. An existing valid daily record prevents another publication that day. |
| **LEVEL 4 - Advanced** | Python standard library and GitHub REST only.<br>All observations finish before report writes. API failures, truncated trees and non-public results stop publication. Root revision folders are listed; nested rounds are not exhaustively inspected. |
| **LEVEL 5 - Expert** | The test job is read-only; only the publishing job has `contents: write`. Checkout is SHA-pinned. The ephemeral `GITHUB_TOKEN` supplies access. Runs are serialized; ordinary push rejects concurrent remote changes rather than overwriting them. |

## Scope and Operation

| Check | Limit |
| :--- | :--- |
| Active owned public repositories | Forks, archived/disabled repositories and the profile repository are excluded |
| Actual default-branch commit and root README/revision folders | No assertion of code correctness, test success or research performance |
| Daily observation | No private repositories, local documents, manuscripts or credentials are uploaded |
| Successful morning observation | 10:00 retry exits without another commit |
| API failure | Job fails; 10:00 or manual execution retries |
| Push conflict | No force push; next run starts from current main |
| Stop | Actions → workflow → Disable workflow |

Workflow runs alone are not contribution commits. Commits on the default branch use the account-linked author email. **The darkest contribution color is not guaranteed.** There are no empty commits, future-dated commits or count-padding splits.

GitHub schedules can be delayed or dropped. Scheduled workflows in public repositories can be disabled after 60 days without repository activity.

[Program](../../scripts/daily_portfolio.py) · [Regression tests](../../tests/test_daily_portfolio.py) · [Workflow](../../.github/workflows/daily-portfolio.yml)

Official references: [Scheduled events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule), [Contribution conditions](https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/troubleshooting-missing-contributions).
