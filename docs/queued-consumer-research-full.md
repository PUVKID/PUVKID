# Full configuration comparison

Baseline: `506132ca8c74cbf421614a4be6c62ad7e5d39c6f`. This file itself is excluded.

~~~~~diff
diff --git a/.github/publication-calendar.json b/.github/publication-calendar.json
index 9264437..3780537 100644
--- a/.github/publication-calendar.json
+++ b/.github/publication-calendar.json
@@ -74,6 +74,12 @@
       "date": "2026-12-04",
       "slot": 4,
       "repository": "PUVKID/Codex-Orbit"
+    },
+    {
+      "id": "consumer-response-rounds1-15",
+      "date": "2026-12-05",
+      "slot": 1,
+      "repository": "PUVKID/Consumer-Response-Transfer-Project"
     }
   ]
 }
\ No newline at end of file
diff --git a/README.md b/README.md
index 2cecab9..a3e8d9c 100644
--- a/README.md
+++ b/README.md
@@ -92,6 +92,17 @@
 <a name="-딥러닝-객체-검출"></a>
 <a name="-객체-검출추적"></a>
 <a name="-기하-정렬영상-처리"></a>
+
+<div align="center">
+
+## 통계학습 · 측정 검증
+
+</div>
+
+| 프로젝트 | 연구 내용 |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project) | 공개 응답 자료의 지역 간 예측·소량 보정·공유 의향·순서형 측정 검증 |
+
 <a name="computer-vision"></a>
 
 <div align="center">
diff --git a/docs/queued-consumer-research.md b/docs/queued-consumer-research.md
new file mode 100644
index 0000000..d339616
--- /dev/null
+++ b/docs/queued-consumer-research.md
@@ -0,0 +1,9 @@
+# 누락 개발 이력 예약 / Consumer response research publication queue
+
+| Project | Scope | Review branch |
+|---|---|---|
+| 소비자 반응 전이 연구 1~15차 / Research rounds 1–15 | Owned code and aggregate-only evidence; no respondent records, weights or unpublished manuscripts; failed measurement criteria preserved. | [Source](https://github.com/PUVKID/Consumer-Response-Transfer-Project/tree/2df90cab27a19e2f0e2d16c9c2977ff078215408) |
+
+**2026-12-05 09:00 KST · retry10:00.** Existing allocations remain unchanged. Source preimages and payload hashes must match. Queue registration is not completed scheduled main publication. Original research and running apps remain untouched. No contribution-color guarantee.
+
+[설정 전체 비교 / Full configuration diff](queued-consumer-research-full.md)
diff --git a/docs/읽기안내/레벨1.md b/docs/읽기안내/레벨1.md
index 9f40fe7..b7ea646 100644
--- a/docs/읽기안내/레벨1.md
+++ b/docs/읽기안내/레벨1.md
@@ -153,3 +153,15 @@ Windows에서 **작업 상태를 보여 주거나 문서 변환을 돕는 도구
 원고에 실린 수치와 후속 실험의 결과를 합치지 않으며, 요약 표시와 저장 원값을 구분합니다.
 
 LEVEL 1 - Beginner · [LEVEL 2 - Explorer](%EB%A0%88%EB%B2%A82.md) · [LEVEL 3 - Practitioner](%EB%A0%88%EB%B2%A83.md) · [LEVEL 4 - Advanced](%EB%A0%88%EB%B2%A84.md) · [LEVEL 5 - Expert](%EB%A0%88%EB%B2%A85.md)
+
+
+<div align="center">
+
+## 통계학습 · 측정 검증
+
+</div>
+
+| 프로젝트 | 연구 내용 |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/docs/읽기안내/레벨1.md) | 응답 예측의 개선과 검증 실패를 함께 확인합니다. |
+
diff --git a/docs/읽기안내/레벨2.md b/docs/읽기안내/레벨2.md
index 19fe6a9..3e8d2b6 100644
--- a/docs/읽기안내/레벨2.md
+++ b/docs/읽기안내/레벨2.md
@@ -153,3 +153,15 @@ Windows에서 **작업 상태를 보여 주거나 문서 변환을 돕는 도구
 원고에 실린 수치와 후속 실험의 결과를 합치지 않으며, 요약 표시와 저장 원값을 구분합니다.
 
 [LEVEL 1 - Beginner](%EB%A0%88%EB%B2%A81.md) · LEVEL 2 - Explorer · [LEVEL 3 - Practitioner](%EB%A0%88%EB%B2%A83.md) · [LEVEL 4 - Advanced](%EB%A0%88%EB%B2%A84.md) · [LEVEL 5 - Expert](%EB%A0%88%EB%B2%A85.md)
+
+
+<div align="center">
+
+## 통계학습 · 측정 검증
+
+</div>
+
+| 프로젝트 | 연구 내용 |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/docs/읽기안내/레벨2.md) | 응답 단위·위치별 분할·보정·공유 분모를 따라 읽습니다. |
+
diff --git a/docs/읽기안내/레벨3.md b/docs/읽기안내/레벨3.md
index 68f1f73..c977501 100644
--- a/docs/읽기안내/레벨3.md
+++ b/docs/읽기안내/레벨3.md
@@ -153,3 +153,15 @@ Windows에서 **작업 상태를 보여 주거나 문서 변환을 돕는 도구
 원고에 실린 수치와 후속 실험의 결과를 합치지 않으며, 요약 표시와 저장 원값을 구분합니다.
 
 [LEVEL 1 - Beginner](%EB%A0%88%EB%B2%A81.md) · [LEVEL 2 - Explorer](%EB%A0%88%EB%B2%A82.md) · LEVEL 3 - Practitioner · [LEVEL 4 - Advanced](%EB%A0%88%EB%B2%A84.md) · [LEVEL 5 - Expert](%EB%A0%88%EB%B2%A85.md)
+
+
+<div align="center">
+
+## 통계학습 · 측정 검증
+
+</div>
+
+| 프로젝트 | 연구 내용 |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/docs/읽기안내/레벨3.md) | Python·R 모듈, 원 집계와 실행 입력을 대조합니다. |
+
diff --git a/docs/읽기안내/레벨4.md b/docs/읽기안내/레벨4.md
index 6747ba7..e1378e1 100644
--- a/docs/읽기안내/레벨4.md
+++ b/docs/읽기안내/레벨4.md
@@ -153,3 +153,15 @@ Windows에서 **작업 상태를 보여 주거나 문서 변환을 돕는 도구
 원고에 실린 수치와 후속 실험의 결과를 합치지 않으며, 요약 표시와 저장 원값을 구분합니다.
 
 [LEVEL 1 - Beginner](%EB%A0%88%EB%B2%A81.md) · [LEVEL 2 - Explorer](%EB%A0%88%EB%B2%A82.md) · [LEVEL 3 - Practitioner](%EB%A0%88%EB%B2%A83.md) · LEVEL 4 - Advanced · [LEVEL 5 - Expert](%EB%A0%88%EB%B2%A85.md)
+
+
+<div align="center">
+
+## 통계학습 · 측정 검증
+
+</div>
+
+| 프로젝트 | 연구 내용 |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/docs/읽기안내/레벨4.md) | 제외 범위 민감도·조건부 추정·측정 실패를 비교합니다. |
+
diff --git a/docs/읽기안내/레벨5.md b/docs/읽기안내/레벨5.md
index e1d8e8e..deae4db 100644
--- a/docs/읽기안내/레벨5.md
+++ b/docs/읽기안내/레벨5.md
@@ -153,3 +153,15 @@ Windows에서 **작업 상태를 보여 주거나 문서 변환을 돕는 도구
 원고에 실린 수치와 후속 실험의 결과를 합치지 않으며, 요약 표시와 저장 원값을 구분합니다.
 
 [LEVEL 1 - Beginner](%EB%A0%88%EB%B2%A81.md) · [LEVEL 2 - Explorer](%EB%A0%88%EB%B2%A82.md) · [LEVEL 3 - Practitioner](%EB%A0%88%EB%B2%A83.md) · [LEVEL 4 - Advanced](%EB%A0%88%EB%B2%A84.md) · LEVEL 5 - Expert
+
+
+<div align="center">
+
+## 통계학습 · 측정 검증
+
+</div>
+
+| 프로젝트 | 연구 내용 |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/docs/읽기안내/레벨5.md) | 정밀 지표·고정 모델 구간·순서형 형태동일성 한계를 검토합니다. |
+
diff --git a/en/README.md b/en/README.md
index f26cc4b..2255bc4 100644
--- a/en/README.md
+++ b/en/README.md
@@ -92,6 +92,17 @@ Check whether manuscript claims, public code, and actual observations describe t
 <a name="-딥러닝-객체-검출"></a>
 <a name="-객체-검출추적"></a>
 <a name="-기하-정렬영상-처리"></a>
+
+<div align="center">
+
+## Statistical Learning · Measurement Checks
+
+</div>
+
+| Project | Focus |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project) | Cross-location prediction, calibration, sharing intentions and ordinal measurement checks on public response data. |
+
 <a name="computer-vision"></a>
 
 <div align="center">
diff --git a/en/docs/읽기안내/레벨1.md b/en/docs/읽기안내/레벨1.md
index 223b877..8978cf0 100644
--- a/en/docs/읽기안내/레벨1.md
+++ b/en/docs/읽기안내/레벨1.md
@@ -127,3 +127,15 @@ Implement flows where **game state, rewards, and screens change** in response to
 **When reading numbers:** Check conditions and units alongside accuracy, time, and sample counts. Do not combine manuscript values with later experimental results; distinguish rounded summaries from stored original values.
 
 LEVEL 1 - Beginner · [LEVEL 2 - Explorer](레벨2.md) · [LEVEL 3 - Practitioner](레벨3.md) · [LEVEL 4 - Advanced](레벨4.md) · [LEVEL 5 - Expert](레벨5.md)
+
+
+<div align="center">
+
+## Statistical Learning · Measurement Checks
+
+</div>
+
+| Project | Focus |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/en/docs/levels/level1.md) | Predict responses and report both gains and failed checks. |
+
diff --git a/en/docs/읽기안내/레벨2.md b/en/docs/읽기안내/레벨2.md
index 54776ac..2974d1a 100644
--- a/en/docs/읽기안내/레벨2.md
+++ b/en/docs/읽기안내/레벨2.md
@@ -127,3 +127,15 @@ Implement flows where **game state, rewards, and screens change** in response to
 **When reading numbers:** Check conditions and units with accuracy, time, and sample counts. Do not combine manuscript values with later experimental results; distinguish rounded summaries from stored original values.
 
 [LEVEL 1 - Beginner](레벨1.md) · LEVEL 2 - Explorer · [LEVEL 3 - Practitioner](레벨3.md) · [LEVEL 4 - Advanced](레벨4.md) · [LEVEL 5 - Expert](레벨5.md)
+
+
+<div align="center">
+
+## Statistical Learning · Measurement Checks
+
+</div>
+
+| Project | Focus |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/en/docs/levels/level2.md) | Follow response units, location splits, calibration and sharing denominators. |
+
diff --git a/en/docs/읽기안내/레벨3.md b/en/docs/읽기안내/레벨3.md
index 1b56fb0..9729187 100644
--- a/en/docs/읽기안내/레벨3.md
+++ b/en/docs/읽기안내/레벨3.md
@@ -127,3 +127,15 @@ Implement flows where **game state, rewards, and screens change** in response to
 **When reading numbers:** Check conditions and units with accuracy, time, and sample counts. Do not combine manuscript values with later experimental results; distinguish rounded summaries from stored original values.
 
 [LEVEL 1 - Beginner](레벨1.md) · [LEVEL 2 - Explorer](레벨2.md) · LEVEL 3 - Practitioner · [LEVEL 4 - Advanced](레벨4.md) · [LEVEL 5 - Expert](레벨5.md)
+
+
+<div align="center">
+
+## Statistical Learning · Measurement Checks
+
+</div>
+
+| Project | Focus |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/en/docs/levels/level3.md) | Inspect Python/R modules, original aggregate files and input prerequisites. |
+
diff --git a/en/docs/읽기안내/레벨4.md b/en/docs/읽기안내/레벨4.md
index 62f512b..eb76c85 100644
--- a/en/docs/읽기안내/레벨4.md
+++ b/en/docs/읽기안내/레벨4.md
@@ -127,3 +127,15 @@ Implement flows where **game state, rewards, and screens change** in response to
 **When reading numbers:** Check conditions and units with accuracy, time, and sample counts. Do not combine manuscript values with later experimental results; distinguish rounded summaries from stored original values.
 
 [LEVEL 1 - Beginner](레벨1.md) · [LEVEL 2 - Explorer](레벨2.md) · [LEVEL 3 - Practitioner](레벨3.md) · LEVEL 4 - Advanced · [LEVEL 5 - Expert](레벨5.md)
+
+
+<div align="center">
+
+## Statistical Learning · Measurement Checks
+
+</div>
+
+| Project | Focus |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/en/docs/levels/level4.md) | Compare exclusion sensitivity, conditional estimates and failed measurement criteria. |
+
diff --git a/en/docs/읽기안내/레벨5.md b/en/docs/읽기안내/레벨5.md
index 28c792b..a86c407 100644
--- a/en/docs/읽기안내/레벨5.md
+++ b/en/docs/읽기안내/레벨5.md
@@ -127,3 +127,15 @@ Implement flows where **game state, rewards, and screens change** in response to
 **When reading numbers:** Check conditions and units with accuracy, time, and sample counts. Do not combine manuscript values with later experimental results; distinguish rounded summaries from stored original values.
 
 [LEVEL 1 - Beginner](레벨1.md) · [LEVEL 2 - Explorer](레벨2.md) · [LEVEL 3 - Practitioner](레벨3.md) · [LEVEL 4 - Advanced](레벨4.md) · LEVEL 5 - Expert
+
+
+<div align="center">
+
+## Statistical Learning · Measurement Checks
+
+</div>
+
+| Project | Focus |
+|---|---|
+| [**Consumer Response Transfer Project**](https://github.com/PUVKID/Consumer-Response-Transfer-Project/blob/main/en/docs/levels/level5.md) | Check exact metrics, fixed-model intervals and ordinal configural-fit limits. |
+
~~~~~
