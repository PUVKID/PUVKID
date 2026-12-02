# 전체 비교 / Full comparison

Baseline: `482977c785cd4d7c45fc942aef9a5edf33dbf1df`. Self-reference file excluded; all other added and modified bytes included.

~~~~~diff
diff --git a/.github/workflows/daily-portfolio.yml b/.github/workflows/daily-portfolio.yml
new file mode 100644
index 0000000..a732a70
--- /dev/null
+++ b/.github/workflows/daily-portfolio.yml
@@ -0,0 +1,61 @@
+name: Daily project status
+
+on:
+  schedule:
+    # 09:17 KST; 21:17 KST retries only if the day's report is missing.
+    - cron: '17 0,12 * * *'
+  workflow_dispatch:
+  push:
+    paths:
+      - '.github/workflows/daily-portfolio.yml'
+      - 'scripts/daily_portfolio.py'
+      - 'tests/test_daily_portfolio.py'
+
+permissions:
+  contents: read
+
+concurrency:
+  group: daily-portfolio
+  cancel-in-progress: false
+
+jobs:
+  test:
+    runs-on: ubuntu-latest
+    timeout-minutes: 5
+    steps:
+      - uses: actions/checkout@11d5960a326750d5838078e36cf38b85af677262 # v4
+        with:
+          persist-credentials: false
+      - name: Check reporting behavior
+        run: python3 -B -m unittest discover -s tests -v
+
+  publish:
+    if: github.event_name == 'schedule' || github.event_name == 'workflow_dispatch'
+    needs: test
+    runs-on: ubuntu-latest
+    timeout-minutes: 15
+    permissions:
+      contents: write
+    steps:
+      - uses: actions/checkout@11d5960a326750d5838078e36cf38b85af677262 # v4
+        with:
+          ref: main
+      - name: Observe public projects and render reports
+        env:
+          GITHUB_TOKEN: ${{ github.token }}
+        run: python3 -B scripts/daily_portfolio.py
+      - name: Publish one daily snapshot
+        shell: bash
+        env:
+          GIT_COMMITTER_NAME: github-actions[bot]
+          GIT_COMMITTER_EMAIL: 41898282+github-actions[bot]@users.noreply.github.com
+        run: |
+          set -euo pipefail
+          git add -- docs/status docs/daily.md en/docs/daily.md
+          if git diff --cached --quiet; then
+            echo 'No new daily snapshot; nothing to commit.'
+            exit 0
+          fi
+          git -c user.name='Kwak Yunsuk' -c user.email='lukeyun@kyonggi.ac.kr' \
+            commit -m "docs: record daily public project status $(date -u +%F)"
+          git push origin HEAD:main
diff --git a/README.md b/README.md
index fc7c2f2..9b50b64 100644
--- a/README.md
+++ b/README.md
@@ -34,8 +34,8 @@
 <tr><td align="left"><a id="reading-level-4"></a><a id="-level-4--advanced"></a><a href="docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md">LEVEL 4 - Advanced</a></td><td align="left">구현을 이해하고 확장하는 분께</td></tr>
 <tr><td align="left"><a id="reading-level-5"></a><a id="-level-5--expert"></a><a href="docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md">LEVEL 5 - Expert</a></td><td align="left">전문적으로 검토하는 분께</td></tr>
 </tbody>
-</table>
-
+</table>
+
 <!-- readme-header32:end -->
 
 컴퓨터 비전과 딥러닝을 연구하고, 소프트웨어를 만듭니다.
@@ -385,6 +385,8 @@
 
 ## GitHub 활동
 
+[매일 프로젝트 현황](docs/daily.md) · [자동 게시](docs/자동게시.md)
+
 <p>
   <a href="https://github.com/PUVKID"><picture>
     <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=PUVKID&amp;hide_longest_streak=true&amp;theme=github-dark-blue" />
diff --git a/docs/changes/2026-12-02-daily-automation.md b/docs/changes/2026-12-02-daily-automation.md
new file mode 100644
index 0000000..7bc646a
--- /dev/null
+++ b/docs/changes/2026-12-02-daily-automation.md
@@ -0,0 +1,16 @@
+# 매일 프로젝트 현황 자동 게시
+
+GitHub Actions에 매일 오전 9시 17분(한국 시간) 예약과 오후 재시도를 추가했습니다.
+Codex·OpenAI 토큰 없이 실제 공개 저장소의 최신 커밋·루트 README·차수 폴더를 기록합니다.
+
+| 구분 | 변경 |
+|---|---|
+| 추가 | 고정 checkout SHA·회귀 검사·하루 한 번 보고서 게시 workflow |
+| 추가 | 표준 Python 수집기와 실패·중복·시간대·공개 범위 회귀 검사 8개 |
+| 추가 | 한·영 운영 안내와 프로젝트 현황 페이지 |
+| 수정 | 한·영 프로필에 현황·자동 게시 연결 |
+| 보존 | 기존 프로필·LEVEL 1~5·차수·논문·이미지·비공개 로컬 자료 |
+
+**현황 수집은 코드 검사나 연구 수행이 아닙니다.** 빈 커밋·날짜 조작·기여 수 늘리기용 분할 없이 실제 날짜별 관측을 게시합니다.
+
+[동작과 범위](../자동게시.md) · [전체 비교](2026-12-02-daily-automation-full.md)
diff --git a/docs/daily.md b/docs/daily.md
new file mode 100644
index 0000000..49e011e
--- /dev/null
+++ b/docs/daily.md
@@ -0,0 +1,11 @@
+# 매일 프로젝트 현황
+
+**한국어** · [English](../en/docs/daily.md)
+
+| 항목 | 내용 |
+|---|---|
+| 예약 | 매일 오전 9시 17분, 한국 시간 |
+| 상태 | 첫 실제 실행에서 공개 프로젝트 현황으로 갱신 |
+| 범위 | 공개 저장소의 커밋·루트 README·차수 폴더 |
+
+[자동 게시의 동작과 범위](자동게시.md)
diff --git a/docs/status/README.md b/docs/status/README.md
new file mode 100644
index 0000000..da3b12a
--- /dev/null
+++ b/docs/status/README.md
@@ -0,0 +1,7 @@
+# 상태 기록
+
+GitHub Actions가 실제 실행되면 `latest.json`과 `history/YYYY-MM-DD.json`을 생성합니다.
+
+When GitHub Actions runs, it writes `latest.json` and `history/YYYY-MM-DD.json` from actual observations.
+
+[한국어 현황](../daily.md) · [English status](../../en/docs/daily.md)
diff --git "a/docs/\354\236\220\353\217\231\352\262\214\354\213\234.md" "b/docs/\354\236\220\353\217\231\352\262\214\354\213\234.md"
new file mode 100644
index 0000000..66363d2
--- /dev/null
+++ "b/docs/\354\236\220\353\217\231\352\262\214\354\213\234.md"
@@ -0,0 +1,50 @@
+# 매일 프로젝트 현황 자동 게시
+
+**한국어** · [English](../en/docs/daily-automation.md)
+
+| 항목 | 설정 |
+|---|---|
+| 실행 위치 | GitHub Actions의 Linux 실행기 |
+| 기본 예약 | 매일 **오전 9시 17분**, 한국 시간 |
+| 재시도 예약 | 오후 9시 17분. 당일 기록이 있으면 건너뜀 |
+| 사용량 | **Codex·OpenAI 토큰을 사용하지 않음** |
+| 결과 | [프로젝트 현황](daily.md), 기계 판독용 JSON, 날짜별 기록 |
+| 커밋 | 완료된 하루 기록을 한 번 게시. 본인 작성자·Actions 자동 커미터로 표시 |
+
+GitHub에 저장한 프로그램이 공개 저장소 목록을 읽고 기본 브랜치의 커밋과 루트 폴더를 확인합니다. PC를 켜 둘 필요가 없습니다. 실제 확인한 값을 표로 만들며 **새 실험을 수행하거나 코드를 AI로 수정하지 않습니다.**
+
+## 수준별로 읽기
+
+| 수준 | 동작과 범위 |
+|---|---|
+| **LEVEL 1 - Beginner** | 매일 공개 프로젝트의 상태를 확인해 날짜가 있는 기록을 남깁니다. 컴퓨터를 꺼도 실행됩니다. |
+| **LEVEL 2 - Explorer** | 공개 저장소 목록 → 최신 커밋 → 해당 커밋의 루트 README·차수 폴더 → 한·영 표와 JSON 순서로 동작합니다. |
+| **LEVEL 3 - Practitioner** | 저장소의 Actions에서 `Daily project status`를 선택해 수동 실행할 수 있습니다. 같은 날 다시 실행하면 중복 기록을 만들지 않습니다. |
+| **LEVEL 4 - Advanced** | 표준 Python과 GitHub REST만 사용합니다. 기본 브랜치 커밋의 불변 tree를 읽고, 수집이 모두 끝난 후 지정한 보고서 경로만 기록합니다. API 실패·잘린 tree·비공개 응답은 게시 전에 중단합니다. |
+| **LEVEL 5 - Expert** | 테스트 job은 읽기 전용, 게시 job만 `contents: write`입니다. 고정 SHA의 checkout과 실행별 `GITHUB_TOKEN`을 사용합니다. 동시 실행을 직렬화하고 강제 push를 사용하지 않으므로 동시 원격 변경은 덮어쓰지 않습니다. |
+
+## 기록의 의미
+
+| 확인하는 것 | 확인하지 않는 것 |
+|---|---|
+| 본인 소유의 활성 공개 저장소 | 비공개·포크·보관·비활성 저장소 |
+| 기본 브랜치의 실제 커밋 SHA | 코드의 올바름·성능·테스트 통과 |
+| 루트 README와 숫자 차수·최종 폴더 | 하위 연구 폴더 안의 모든 차수 |
+| API에서 관측한 공개 메타데이터 | D·E 드라이브 새 파일·미게재 논문·개인 자료 |
+
+Actions 실행 자체가 잔디가 되는 것은 아닙니다. 계정에 연결된 이메일로 기본 브랜치에 생성된 커밋이 기여 집계 대상입니다. **가장 진한 잔디 색은 보장하지 않으며, 빈 커밋·미래 날짜·횟수 늘리기용 분할은 사용하지 않습니다.**
+
+## 운영
+
+| 상황 | 처리 |
+|---|---|
+| API·네트워크 실패 | 보고서를 성공으로 만들지 않고 job 실패. 저녁 예약이나 수동 실행으로 재시도 |
+| 오전 실행 성공 | 저녁 실행은 당일 기록을 확인한 후 커밋 없이 종료 |
+| 동시 수정으로 push 거부 | 강제로 덮어쓰지 않음. 다음 실행에서 최신 main을 읽고 재시도 |
+| 중지 | Actions → 해당 workflow → Disable workflow |
+| GitHub 예약 지연·누락 | GitHub 예약은 정시 실행을 보장하지 않음 |
+| 공개 저장소 60일 비활동 | GitHub가 예약을 비활성화할 수 있음. Actions에서 상태 확인 |
+
+[프로그램](../scripts/daily_portfolio.py) · [회귀 검사](../tests/test_daily_portfolio.py) · [예약 정의](../.github/workflows/daily-portfolio.yml)
+
+공식 기준: [예약 실행](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule), [기여 집계 조건](https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/troubleshooting-missing-contributions).
diff --git a/en/README.md b/en/README.md
index f7709c5..e1580c5 100644
--- a/en/README.md
+++ b/en/README.md
@@ -34,8 +34,8 @@
 <tr><td align="left"><a id="reading-level-4"></a><a id="-level-4--advanced"></a><a href="docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md">LEVEL 4 - Advanced</a></td><td align="left">For those studying and extending implementations</td></tr>
 <tr><td align="left"><a id="reading-level-5"></a><a id="-level-5--expert"></a><a href="docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md">LEVEL 5 - Expert</a></td><td align="left">For expert reviewers</td></tr>
 </tbody>
-</table>
-
+</table>
+
 <!-- readme-header32:end -->
 
 I research computer vision and deep learning and build software.
@@ -385,6 +385,8 @@ In the [ICT-IndoorAD](https://github.com/ICT-IndoorAD) collaborative project, I
 
 ## GitHub activity
 
+[Daily project status](docs/daily.md) · [Automation](docs/daily-automation.md)
+
 <p>
   <a href="https://github.com/PUVKID"><picture>
     <source media="(prefers-color-scheme: dark)" srcset="https://streak-stats.demolab.com?user=PUVKID&amp;hide_longest_streak=true&amp;theme=github-dark-blue" />
diff --git a/en/docs/daily-automation.md b/en/docs/daily-automation.md
new file mode 100644
index 0000000..1e965f1
--- /dev/null
+++ b/en/docs/daily-automation.md
@@ -0,0 +1,44 @@
+# Daily Project Status Automation
+
+[한국어](../../docs/자동게시.md) · **English**
+
+| Setting | Value |
+|---|---|
+| Execution | GitHub-hosted Linux runner |
+| Primary schedule | **09:17 Asia/Seoul**, every day |
+| Retry schedule | 21:17 Asia/Seoul; skips days already recorded |
+| AI usage | **No Codex or OpenAI tokens** |
+| Output | [Project status](daily.md), JSON snapshot and dated history |
+| Attribution | Account-linked author and an Actions bot committer; one completed daily record |
+
+The saved program observes public repositories and writes a dated record. Your PC can be off. **It does not generate code, perform new experiments or upload local-drive files.**
+
+## Reading Levels
+
+| Level | What happens |
+|---|---|
+| **LEVEL 1 - Beginner** | A program checks the public projects each day and records what it sees. |
+| **LEVEL 2 - Explorer** | Public repository list → default-branch commit → immutable root tree → Korean/English tables and JSON. |
+| **LEVEL 3 - Practitioner** | Open Actions → `Daily project status` → Run workflow for a manual run. An existing valid daily record prevents another publication that day. |
+| **LEVEL 4 - Advanced** | Python standard library and GitHub REST only. All observations finish before report writes. API failures, truncated trees and non-public results stop publication. Root revision folders are listed; nested rounds are not exhaustively inspected. |
+| **LEVEL 5 - Expert** | The test job is read-only; only the publishing job has `contents: write`. Checkout is SHA-pinned. The ephemeral `GITHUB_TOKEN` supplies access. Runs are serialized; ordinary push rejects concurrent remote changes rather than overwriting them. |
+
+## Scope and Operation
+
+| Check | Limit |
+|---|---|
+| Active owned public repositories | Forks, archived/disabled repositories and the profile repository are excluded |
+| Actual default-branch commit and root README/revision folders | No assertion of code correctness, test success or research performance |
+| Daily observation | No private repositories, local documents, manuscripts or credentials are uploaded |
+| Successful morning observation | Evening retry exits without another commit |
+| API failure | Job fails; evening or manual execution retries |
+| Push conflict | No force push; next run starts from current main |
+| Stop | Actions → workflow → Disable workflow |
+
+Workflow runs alone are not contribution commits. Commits on the default branch use the account-linked author email. **The darkest contribution color is not guaranteed.** There are no empty commits, future-dated commits or count-padding splits.
+
+GitHub schedules can be delayed or dropped. Scheduled workflows in public repositories can be disabled after 60 days without repository activity.
+
+[Program](../../scripts/daily_portfolio.py) · [Regression tests](../../tests/test_daily_portfolio.py) · [Workflow](../../.github/workflows/daily-portfolio.yml)
+
+Official references: [Scheduled events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule), [Contribution conditions](https://docs.github.com/en/account-and-profile/how-tos/contribution-settings/troubleshooting-missing-contributions).
diff --git a/en/docs/daily.md b/en/docs/daily.md
new file mode 100644
index 0000000..e746164
--- /dev/null
+++ b/en/docs/daily.md
@@ -0,0 +1,11 @@
+# Daily Project Status
+
+[한국어](../../docs/daily.md) · **English**
+
+| Item | Detail |
+|---|---|
+| Schedule | Daily at 09:17 Asia/Seoul |
+| Status | The first live run replaces this page with observed public project status |
+| Scope | Commit, root README and revision folders |
+
+[Operation and limits](daily-automation.md)
diff --git a/scripts/daily_portfolio.py b/scripts/daily_portfolio.py
new file mode 100644
index 0000000..1ef2feb
--- /dev/null
+++ b/scripts/daily_portfolio.py
@@ -0,0 +1,165 @@
+"""Record real public-repository metadata once per Korean calendar day."""
+import argparse
+from datetime import datetime, timedelta, timezone
+import json
+import os
+from pathlib import Path
+import re
+import time
+import urllib.error
+import urllib.parse
+import urllib.request
+
+OWNER = 'PUVKID'
+KST = timezone(timedelta(hours=9))
+NAME = re.compile(r'^[A-Za-z0-9_.-]+$')
+SHA = re.compile(r'^[0-9a-f]{40}$')
+
+
+class GitHub:
+    def __init__(self, token=None):
+        self.token = token
+
+    def get(self, path):
+        if not path.startswith(('/users/PUVKID/repos?', '/repos/PUVKID/')):
+            raise ValueError('Only public PUVKID repository metadata is allowed')
+        headers = {'Accept': 'application/vnd.github+json',
+                   'X-GitHub-Api-Version': '2022-11-28',
+                   'User-Agent': 'PUVKID-daily-portfolio'}
+        if self.token:
+            headers['Authorization'] = 'Bearer ' + self.token
+        for attempt in range(3):
+            try:
+                request = urllib.request.Request('https://api.github.com' + path,
+                                                 headers=headers)
+                with urllib.request.urlopen(request, timeout=25) as response:
+                    return json.load(response)
+            except urllib.error.HTTPError as error:
+                if error.code not in (429, 500, 502, 503, 504) or attempt == 2:
+                    raise RuntimeError(f'GitHub HTTP {error.code}; no report published') from None
+            except (TimeoutError, urllib.error.URLError):
+                if attempt == 2:
+                    raise RuntimeError('GitHub unavailable; no report published') from None
+            time.sleep(2 ** attempt)
+
+
+def public_repositories(api):
+    found = {}
+    for page in range(1, 21):
+        batch = api.get(f'/users/{OWNER}/repos?type=owner&sort=full_name&per_page=100&page={page}')
+        if not isinstance(batch, list):
+            raise ValueError('Expected repository list')
+        for item in batch:
+            name = item['name']
+            if (item.get('private') is not False or item.get('visibility') != 'public'
+                    or item['owner']['login'] != OWNER):
+                raise ValueError('Unexpected non-public or non-owned repository')
+            if not NAME.fullmatch(name) or name in found:
+                raise ValueError('Unexpected repository name or duplicate')
+            found[name] = item
+        if len(batch) < 100:
+            return [found[name] for name in sorted(found, key=str.casefold)
+                    if name != OWNER and not found[name].get('fork')
+                    and not found[name].get('archived')
+                    and not found[name].get('disabled')]
+    raise ValueError('Repository pagination exceeded the checked limit')
+
+
+def collect(api, now):
+    projects = []
+    for repository in public_repositories(api):
+        name = repository['name']
+        branch = repository['default_branch']
+        commit = api.get(f'/repos/{OWNER}/{name}/commits/' + urllib.parse.quote(branch, safe=''))
+        head = commit['sha']
+        tree_sha = commit['commit']['tree']['sha']
+        if not SHA.fullmatch(head) or not SHA.fullmatch(tree_sha):
+            raise ValueError('Invalid immutable commit or tree')
+        tree = api.get(f'/repos/{OWNER}/{name}/git/trees/{tree_sha}')
+        if tree.get('truncated') is not False or tree.get('sha') != tree_sha:
+            raise ValueError('Incomplete root tree; no report published')
+        entries = tree['tree']
+        readmes = sorted(item['path'] for item in entries
+                         if item['type'] == 'blob'
+                         and item['path'].casefold() == 'readme.md')
+        rounds = sorted((item['path'] for item in entries
+                         if item['type'] == 'tree'
+                         and (re.fullmatch(r'\d+차', item['path'])
+                              or item['path'] in ('최종', 'final'))),
+                        key=lambda label: (0, int(label[:-1]))
+                        if re.fullmatch(r'\d+차', label) else (1, label))
+        projects.append({'repository': f'{OWNER}/{name}', 'default_branch': branch,
+                         'head': head, 'tree': tree_sha,
+                         'commit_url': f'https://github.com/{OWNER}/{name}/commit/{head}',
+                         'root_readmes': readmes, 'root_round_folders': rounds})
+    if not projects:
+        raise ValueError('No public projects found; no report published')
+    return {'schema_version': 1,
+            'date_kst': now.astimezone(KST).date().isoformat(),
+            'observed_at': now.isoformat(timespec='seconds'),
+            'method': 'GitHub REST public metadata and immutable root trees',
+            'scope': 'Active owned public repositories; forks, archived repositories and profile excluded',
+            'limits': 'Metadata observation only. No code tests, training, local-drive upload, or manuscript review.',
+            'projects': projects}
+
+
+def markdown(report, english=False):
+    date = report['date_kst']
+    rows = [('# Daily Project Status' if english else '# 매일 프로젝트 현황'), '',
+            ('[한국어](../../docs/daily.md) · **English**' if english else
+             '**한국어** · [English](../en/docs/daily.md)'), '',
+            (f'**Observed date: {date} (KST)**' if english else f'**확인 날짜: {date} (한국 시간)**'), '',
+            ('GitHub Actions checks public repository heads, root README files and root revision folders.'
+             if english else 'GitHub Actions에서 공개 저장소의 최신 커밋·루트 README·차수 폴더를 확인합니다.'), '',
+            ('| Project | Observed commit | Root revisions | README |' if english else
+             '| 프로젝트 | 확인한 커밋 | 루트 차수 | README |'), '|---|---|---|---|']
+    for item in report['projects']:
+        full = item['repository']; name = full.split('/')[1]
+        rounds = ', '.join(item['root_round_folders']) or ('—')
+        readme = ('Present' if english else '있음') if item['root_readmes'] else ('Not in root' if english else '루트에 없음')
+        rows.append(f'| [{name}](https://github.com/{full}) | [{item["head"][:7]}]({item["commit_url"]}) | {rounds} | {readme} |')
+    rows += ['', ('**This is an automated metadata check, not a code-test or research-performance result.**'
+                  if english else '**자동 현황 기록입니다. 코드 검사 통과나 연구 성과를 뜻하지 않습니다.**'), '',
+             ('Only root revision folders are listed; nested research rounds are not exhaustively inspected.'
+              if english else '루트 폴더에 있는 차수만 표시하며, 하위 연구 폴더의 모든 차수를 검사하지 않습니다.'), '',
+             ('[Operation and limits](daily-automation.md) · [Machine-readable snapshot](../../docs/status/latest.json) · [Daily history](../../docs/status/history)'
+              if english else '[동작과 범위](자동게시.md) · [원본 수치](status/latest.json) · [날짜별 기록](status/history)'), '']
+    return '\n'.join(rows)
+
+
+def run(root, api, now):
+    if now.tzinfo is None:
+        raise ValueError('A timezone-aware observation time is required')
+    date = now.astimezone(KST).date().isoformat()
+    target = root / f'docs/status/history/{date}.json'
+    if target.exists():
+        previous = json.loads(target.read_text(encoding='utf-8'))
+        if previous.get('schema_version') != 1 or previous.get('date_kst') != date or not previous.get('projects'):
+            raise ValueError('Existing daily snapshot is invalid')
+        print('Daily snapshot already exists; no duplicate publication.')
+        return False
+    report = collect(api, now)
+    data = json.dumps(report, ensure_ascii=False, indent=2) + '\n'
+    outputs = {f'docs/status/history/{date}.json': data,
+               'docs/status/latest.json': data,
+               'docs/daily.md': markdown(report),
+               'en/docs/daily.md': markdown(report, english=True)}
+    # Finish all reads and rendering before touching the report files.
+    for relative, text in outputs.items():
+        path = root / relative
+        if path.is_symlink():
+            raise ValueError('Report output must not be a symbolic link')
+    for relative, text in outputs.items():
+        path = root / relative
+        path.parent.mkdir(parents=True, exist_ok=True)
+        path.write_text(text, encoding='utf-8', newline='\n')
+    print(f'Observed {len(report["projects"])} public projects for {date}.')
+    return True
+
+
+if __name__ == '__main__':
+    parser = argparse.ArgumentParser(description=__doc__)
+    parser.add_argument('--root', type=Path, default=Path('.'))
+    args = parser.parse_args()
+    run(args.root.resolve(), GitHub(os.environ.get('GITHUB_TOKEN')),
+        datetime.now(timezone.utc))
diff --git a/tests/test_daily_portfolio.py b/tests/test_daily_portfolio.py
new file mode 100644
index 0000000..7e8f385
--- /dev/null
+++ b/tests/test_daily_portfolio.py
@@ -0,0 +1,116 @@
+import importlib.util
+from datetime import datetime, timezone
+import json
+from pathlib import Path
+import tempfile
+import unittest
+
+SPEC = importlib.util.spec_from_file_location('daily', Path(__file__).parents[1] / 'scripts/daily_portfolio.py')
+daily = importlib.util.module_from_spec(SPEC)
+SPEC.loader.exec_module(daily)
+NOW = datetime(2026, 12, 2, 16, 0, tzinfo=timezone.utc)
+HEAD = 'a' * 40
+TREE = 'b' * 40
+
+
+def repo(name='Example-Project', **extra):
+    return dict(name=name, private=False, visibility='public', owner={'login': 'PUVKID'},
+                fork=False, archived=False, disabled=False, default_branch='main', **extra)
+
+
+class FakeGitHub:
+    def __init__(self, repos=None, truncated=False, failure=False):
+        self.repos = [repo()] if repos is None else repos
+        self.truncated = truncated
+        self.failure = failure
+        self.calls = []
+
+    def get(self, path):
+        self.calls.append(path)
+        if self.failure:
+            raise RuntimeError('HTTP 503 fixture')
+        if path.startswith('/users/'):
+            return self.repos
+        if '/commits/' in path:
+            return {'sha': HEAD, 'commit': {'tree': {'sha': TREE}}}
+        if '/git/trees/' in path:
+            return {'sha': TREE, 'truncated': self.truncated,
+                    'tree': [{'path': 'README.md', 'type': 'blob'},
+                             {'path': '10차', 'type': 'tree'},
+                             {'path': '2차', 'type': 'tree'},
+                             {'path': '최종', 'type': 'tree'},
+                             {'path': 'secret.env', 'type': 'blob'}]}
+        raise AssertionError(path)
+
+
+class ReportingTests(unittest.TestCase):
+    def test_immutable_tree_korean_date_and_numeric_round_sort(self):
+        api = FakeGitHub()
+        report = daily.collect(api, NOW)
+        self.assertEqual(report['date_kst'], '2026-12-03')
+        self.assertEqual(report['projects'][0]['root_round_folders'], ['2차', '10차', '최종'])
+        self.assertEqual(report['projects'][0]['head'], HEAD)
+        self.assertTrue(api.calls[-1].endswith(TREE))
+        self.assertNotIn('secret.env', json.dumps(report))
+
+    def test_first_observation_then_same_day_is_read_only(self):
+        with tempfile.TemporaryDirectory() as tmp:
+            root = Path(tmp)
+            self.assertTrue(daily.run(root, FakeGitHub(), NOW))
+            before = {p.relative_to(root): p.read_bytes() for p in root.rglob('*') if p.is_file()}
+            api = FakeGitHub(failure=True)
+            self.assertFalse(daily.run(root, api, NOW))
+            self.assertEqual(api.calls, [])
+            self.assertEqual(before, {p.relative_to(root): p.read_bytes() for p in root.rglob('*') if p.is_file()})
+            self.assertEqual(len(before), 4)
+
+    def test_api_failure_or_truncation_writes_nothing(self):
+        for api in (FakeGitHub(failure=True), FakeGitHub(truncated=True)):
+            with self.subTest(api=api), tempfile.TemporaryDirectory() as tmp:
+                with self.assertRaises((RuntimeError, ValueError)):
+                    daily.run(Path(tmp), api, NOW)
+                self.assertEqual(list(Path(tmp).iterdir()), [])
+
+    def test_private_foreign_duplicate_names_and_empty_result_rejected(self):
+        samples = [[dict(repo(), private=True)], [dict(repo(), owner={'login': 'SomeoneElse'})],
+                   [repo(), repo()], [repo('../escape')], []]
+        for repos in samples:
+            with self.subTest(repos=repos), self.assertRaises(ValueError):
+                daily.collect(FakeGitHub(repos), NOW)
+
+    def test_profile_forks_archived_and_disabled_are_excluded(self):
+        values = [repo(), repo('PUVKID'), dict(repo('Fork'), fork=True),
+                  dict(repo('Old'), archived=True), dict(repo('Disabled'), disabled=True)]
+        self.assertEqual(len(daily.collect(FakeGitHub(values), NOW)['projects']), 1)
+
+    def test_incomplete_pagination_fails_closed(self):
+        class Pages:
+            def get(self, path):
+                number = int(path.rsplit('page=', 1)[1])
+                return [repo(f'R{number}-{n}') for n in range(100)]
+        with self.assertRaisesRegex(ValueError, 'pagination'):
+            daily.public_repositories(Pages())
+
+    def test_naive_time_and_corrupt_existing_snapshot_rejected(self):
+        with tempfile.TemporaryDirectory() as tmp:
+            root = Path(tmp)
+            with self.assertRaises(ValueError):
+                daily.run(root, FakeGitHub(), NOW.replace(tzinfo=None))
+            p = root / 'docs/status/history/2026-12-03.json'
+            p.parent.mkdir(parents=True)
+            p.write_text('{}', encoding='utf-8')
+            with self.assertRaises(ValueError):
+                daily.run(root, FakeGitHub(), NOW)
+
+    def test_rendered_languages_have_correct_relative_destinations_and_limits(self):
+        report = daily.collect(FakeGitHub(), NOW)
+        korean, english = daily.markdown(report), daily.markdown(report, english=True)
+        self.assertIn('[English](../en/docs/daily.md)', korean)
+        self.assertIn('[한국어](../../docs/daily.md)', english)
+        self.assertIn('코드 검사 통과나 연구 성과를 뜻하지 않습니다', korean)
+        self.assertIn('not a code-test or research-performance result', english)
+        self.assertIn('[' + HEAD[:7] + ']', korean)
+
+
+if __name__ == '__main__':
+    unittest.main()
~~~~~
