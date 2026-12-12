# Full comparison

<img src="../../assets/ky/section.svg" width="46" height="5" alt=""/>


**Baseline**: `b64f282ff6987937ead21842263f7361ae8fa157`. Self excluded.

~~~~~diff
diff --git a/.github/publication-calendar.json b/.github/publication-calendar.json
new file mode 100644
index 0000000..3a7c2ef
--- /dev/null
+++ b/.github/publication-calendar.json
@@ -0,0 +1,31 @@
+{
+  "schema_version": 1,
+  "daily_limit": 138,
+  "target_basis": {
+    "method": "minimum observed FOURTH_QUARTILE contribution count",
+    "observed_on": "2026-12-03",
+    "observed_darkest_counts": [
+      138,
+      170
+    ],
+    "fixed_threshold_or_color_guarantee": false,
+    "note": "Count real reviewed changes; no empty commits, backdating, or artificial file splitting."
+  },
+  "timezone": "Asia/Seoul",
+  "publication_time": "09:00",
+  "retry_time": "10:00",
+  "entries": [
+    {
+      "id": "etf8-resume-boundary",
+      "date": "2026-12-03",
+      "slot": 1,
+      "repository": "PUVKID/ETF-Project"
+    },
+    {
+      "id": "balance13-readable-commands",
+      "date": "2026-12-03",
+      "slot": 2,
+      "repository": "PUVKID/Balance-Compass-Project"
+    }
+  ]
+}
\ No newline at end of file
diff --git a/README.md b/README.md
index a94ef4f..2cecab9 100644
--- a/README.md
+++ b/README.md
@@ -427,3 +427,6 @@
 <p align="center">
   <a href="assets/readme/business-card-ko.svg"><img src="assets/readme/business-card-ko.svg" alt="한국어 명함" width="571" /></a>
 </p>
+
+
+[게시 대기열 · Scheduled publication](docs/queued-publication.md)
diff --git a/docs/changes/2026-12-03-reviewed-publication-queue.md b/docs/changes/2026-12-03-reviewed-publication-queue.md
new file mode 100644
index 0000000..5ab2308
--- /dev/null
+++ b/docs/changes/2026-12-03-reviewed-publication-queue.md
@@ -0,0 +1,5 @@
+# 검증된 변경의 예약 게시
+
+즉시 게시와 별도로 날짜별 대기열을 구성했습니다. 일일 목표는 계정에서 가장 진한 색으로 관측된 최소 138건을 참고하며, 실제 변경 부족·색상 기준 변화·반영 지연을 보장하지 않습니다. 기존 코드·실험 결과는 이 설정 변경에서 보존합니다.
+
+[게시 안내](../queued-publication.md) · [전체 비교](2026-12-03-reviewed-publication-queue-full.md)
diff --git a/docs/queued-publication.md b/docs/queued-publication.md
new file mode 100644
index 0000000..5982822
--- /dev/null
+++ b/docs/queued-publication.md
@@ -0,0 +1,15 @@
+# Reviewed publication queue · 검증된 변경의 날짜별 게시
+
+| 항목 / Item | 동작 / Behavior |
+|---|---|
+| 일일 목표 / Daily target | 현재 가장 진한 색으로 관측된 최소 138건을 배정 목표로 사용. 고정 임계값·색 보장 아님 / An observed target, not a guaranteed color threshold |
+| 단위 / Unit | 실제로 검증된 변경 묶음. 파일·공백을 기여 수 목적으로 쪼개지 않음 / Real reviewed change sets |
+| 시간 / Schedule | 한국 시간 09:00, 실패 시 10:00 재시도 / KST 09:00, retry 10:00 |
+| 대기 / Waiting | 한도 초과분은 다음 날짜 슬롯으로 예약. 예정 시각 전 기본 브랜치에 적용하지 않음 / Excess is assigned to the next date |
+| 재시도 / Retry | 성공한 묶음과 이미 반영된 변경은 중복·빈 커밋을 만들지 않음 / No duplicate or empty commits |
+| 충돌 / Conflict | 원래 파일 해시와 다르면 중단하고 재검토 / Concurrent changes are preserved |
+| 실행 / Runtime | GitHub Actions에서 저장된 코드만 실행. Codex·OpenAI 호출 없음 / No Codex or OpenAI tokens |
+| 한계 / Limits | 게시할 실제 변경이 부족하면 목표 기여 수를 채우지 못함. GitHub 반영 지연·실패 가능 / Availability and scheduling are not guaranteed |
+
+Daily allocation: [calendar](https://github.com/PUVKID/PUVKID/blob/main/.github/publication-calendar.json).
+Queued payload branches are public staging data; their changes enter the default branch only when due. The existing daily status report is separate from this publication queue.
diff --git a/en/README.md b/en/README.md
index 95b7a40..f26cc4b 100644
--- a/en/README.md
+++ b/en/README.md
@@ -427,3 +427,6 @@ In the [ICT-IndoorAD](https://github.com/ICT-IndoorAD) collaborative project, I
 <p align="center">
   <a href="../assets/readme/business-card-en.svg"><img src="../assets/readme/business-card-en.svg" alt="English business card" width="571" /></a>
 </p>
+
+
+[게시 대기열 · Scheduled publication](../docs/queued-publication.md)
~~~~~
