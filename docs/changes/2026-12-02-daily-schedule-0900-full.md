# 예약 시간 전체 비교

Baseline: `4758313899cdf0c8ebe2d14729a2e3b5cb6e6369`. 이 비교 파일 자체는 제외합니다.

~~~~~diff
diff --git a/.github/workflows/daily-portfolio.yml b/.github/workflows/daily-portfolio.yml
index a732a70..939a898 100644
--- a/.github/workflows/daily-portfolio.yml
+++ b/.github/workflows/daily-portfolio.yml
@@ -2,8 +2,8 @@ name: Daily project status
 
 on:
   schedule:
-    # 09:17 KST; 21:17 KST retries only if the day's report is missing.
-    - cron: '17 0,12 * * *'
+    # 09:00 KST; 10:00 KST retries only if the day's report is missing.
+    - cron: '0 0,1 * * *'
   workflow_dispatch:
   push:
     paths:
diff --git a/docs/changes/2026-12-02-daily-schedule-0900.md b/docs/changes/2026-12-02-daily-schedule-0900.md
new file mode 100644
index 0000000..95e6832
--- /dev/null
+++ b/docs/changes/2026-12-02-daily-schedule-0900.md
@@ -0,0 +1,14 @@
+# 매일 게시 시간 변경
+
+| 항목 | 현재 설정 |
+|---|---|
+| 기본 실행 | **매일 오전 9시**, 한국 시간 |
+| 실패 재시도 | **오전 10시**, 한 시간 뒤 |
+| 오전 9시 성공 | 오전 10시에 당일 기록을 확인하고 중복 커밋 없이 종료 |
+| 실행 방식 | GitHub Actions. Codex·OpenAI 토큰 없이 실행 |
+
+오전 9시 17분·오후 9시 17분 예약을 사용자 요청에 따라 변경했습니다.
+실제 수집기·공개 범위·하루 한 번 기록·작성자와 자동 커미터·기존 기록은 보존합니다.
+GitHub 예약은 정시 실행을 보장하지 않습니다.
+
+[동작과 범위](../자동게시.md) · [전체 비교](2026-12-02-daily-schedule-0900-full.md)
diff --git "a/docs/\354\236\220\353\217\231\352\262\214\354\213\234.md" "b/docs/\354\236\220\353\217\231\352\262\214\354\213\234.md"
index 66363d2..62037de 100644
--- "a/docs/\354\236\220\353\217\231\352\262\214\354\213\234.md"
+++ "b/docs/\354\236\220\353\217\231\352\262\214\354\213\234.md"
@@ -5,8 +5,8 @@
 | 항목 | 설정 |
 |---|---|
 | 실행 위치 | GitHub Actions의 Linux 실행기 |
-| 기본 예약 | 매일 **오전 9시 17분**, 한국 시간 |
-| 재시도 예약 | 오후 9시 17분. 당일 기록이 있으면 건너뜀 |
+| 기본 예약 | 매일 **오전 9시**, 한국 시간 |
+| 재시도 예약 | 오전 10시. 당일 기록이 있으면 건너뜀 |
 | 사용량 | **Codex·OpenAI 토큰을 사용하지 않음** |
 | 결과 | [프로젝트 현황](daily.md), 기계 판독용 JSON, 날짜별 기록 |
 | 커밋 | 완료된 하루 기록을 한 번 게시. 본인 작성자·Actions 자동 커미터로 표시 |
@@ -38,8 +38,8 @@ Actions 실행 자체가 잔디가 되는 것은 아닙니다. 계정에 연결
 
 | 상황 | 처리 |
 |---|---|
-| API·네트워크 실패 | 보고서를 성공으로 만들지 않고 job 실패. 저녁 예약이나 수동 실행으로 재시도 |
-| 오전 실행 성공 | 저녁 실행은 당일 기록을 확인한 후 커밋 없이 종료 |
+| API·네트워크 실패 | 보고서를 성공으로 만들지 않고 job 실패. 오전 10시 예약이나 수동 실행으로 재시도 |
+| 오전 실행 성공 | 오전 10시 실행은 당일 기록을 확인한 후 커밋 없이 종료 |
 | 동시 수정으로 push 거부 | 강제로 덮어쓰지 않음. 다음 실행에서 최신 main을 읽고 재시도 |
 | 중지 | Actions → 해당 workflow → Disable workflow |
 | GitHub 예약 지연·누락 | GitHub 예약은 정시 실행을 보장하지 않음 |
diff --git a/en/docs/daily-automation.md b/en/docs/daily-automation.md
index 1e965f1..c2302f6 100644
--- a/en/docs/daily-automation.md
+++ b/en/docs/daily-automation.md
@@ -5,8 +5,8 @@
 | Setting | Value |
 |---|---|
 | Execution | GitHub-hosted Linux runner |
-| Primary schedule | **09:17 Asia/Seoul**, every day |
-| Retry schedule | 21:17 Asia/Seoul; skips days already recorded |
+| Primary schedule | **09:00 Asia/Seoul**, every day |
+| Retry schedule | 10:00 Asia/Seoul; skips days already recorded |
 | AI usage | **No Codex or OpenAI tokens** |
 | Output | [Project status](daily.md), JSON snapshot and dated history |
 | Attribution | Account-linked author and an Actions bot committer; one completed daily record |
@@ -30,8 +30,8 @@ The saved program observes public repositories and writes a dated record. Your P
 | Active owned public repositories | Forks, archived/disabled repositories and the profile repository are excluded |
 | Actual default-branch commit and root README/revision folders | No assertion of code correctness, test success or research performance |
 | Daily observation | No private repositories, local documents, manuscripts or credentials are uploaded |
-| Successful morning observation | Evening retry exits without another commit |
-| API failure | Job fails; evening or manual execution retries |
+| Successful morning observation | 10:00 retry exits without another commit |
+| API failure | Job fails; 10:00 or manual execution retries |
 | Push conflict | No force push; next run starts from current main |
 | Stop | Actions → workflow → Disable workflow |
 
~~~~~
