# Full configuration comparison

Baseline: `5e16361cf97b79a6e10cfe4961a4f9af6f6b3972`. This file itself is excluded.

~~~~~diff
diff --git a/.github/publication-calendar.json b/.github/publication-calendar.json
index 3d34ebc..3f57c7c 100644
--- a/.github/publication-calendar.json
+++ b/.github/publication-calendar.json
@@ -56,6 +56,12 @@
       "date": "2026-12-04",
       "slot": 1,
       "repository": "PUVKID/Balance-Compass-Project"
+    },
+    {
+      "id": "cxr13-14-source-and-viewer",
+      "date": "2026-12-04",
+      "slot": 2,
+      "repository": "PUVKID/CXR-Privacy-Lab"
     }
   ]
 }
\ No newline at end of file
diff --git a/docs/queued-cxr13-14.md b/docs/queued-cxr13-14.md
new file mode 100644
index 0000000..3237844
--- /dev/null
+++ b/docs/queued-cxr13-14.md
@@ -0,0 +1,15 @@
+# CXR 13·14차 예약 / Source and viewer publication queue
+
+| 항목 / Item | 내용 / Detail |
+|---|---|
+| 배정 / Allocation | 2026-12-04 · slot 2 |
+| 일정 / Schedule | 한국 시간09:00, 실패 시10:00 / KST09:00; retry10:00 |
+| 연구 / Research | 41조건 독립 학습 저장 소스와 조회 전용 화면 / Saved41-condition source and read-only viewer |
+| 검사 / Checks | 소스·CPU 범위와 현재 Node 조회 검사 / Source/CPU scope and current Node viewer checks |
+| 한계 / Limits | 신규 GPU 전체 학습·의료영상 성능 검증 아님 / Not newly completed full-GPU or medical-image performance |
+| 제외 / Excluded | 의료영상·원목록·가중치·사적 운영 기록 / Medical images, source lists, weights and private operations |
+
+[한국어](https://github.com/PUVKID/CXR-Privacy-Lab/blob/review/13-14-publication-v2/README.md) · [English](https://github.com/PUVKID/CXR-Privacy-Lab/blob/review/13-14-publication-v2/en/README.md) · [설정 비교 / Configuration diff](queued-cxr13-14-full.md)
+
+원문 해시가 같은 경우에만 게시합니다. 예약 등록과 예정일 실제 main 게시는 다릅니다. 가장 진한 기여 색상을 보장하지 않습니다.
+Publication requires matching preimages. Registration is distinct from scheduled main publication; contribution color is not guaranteed.
~~~~~
