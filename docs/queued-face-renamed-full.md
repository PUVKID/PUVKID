# Full configuration comparison

Baseline: `cf3ca50a697449d21bcfd001b4d58efb16de182f`. This file itself is excluded.

~~~~~diff
diff --git a/.github/publication-calendar.json b/.github/publication-calendar.json
index 8424548..7c088c7 100644
--- a/.github/publication-calendar.json
+++ b/.github/publication-calendar.json
@@ -74,6 +74,12 @@
       "date": "2026-12-05",
       "slot": 1,
       "repository": "PUVKID/Consumer-Response-Transfer-Project"
+    },
+    {
+      "id": "face-stage1-revision3",
+      "date": "2026-12-04",
+      "slot": 3,
+      "repository": "PUVKID/Face-Recognition-Benchmark-Project"
     }
   ]
 }
\ No newline at end of file
diff --git a/docs/queued-face-renamed.md b/docs/queued-face-renamed.md
new file mode 100644
index 0000000..908339b
--- /dev/null
+++ b/docs/queued-face-renamed.md
@@ -0,0 +1,9 @@
+# 누락 개발 이력 예약 / Renamed face recognition benchmark publication queue
+
+| Project | Scope | Review branch |
+|---|---|---|
+| 얼굴 인식 모델 평가 · 대시보드 3차 / Face recognition benchmark · UI revision3 | Previously reviewed UI revision under the corrected name; existing research and stopped AdaFace CT work are preserved. No new scientific run. | [Source](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/tree/741009ad8c70a5069a88890348100efe42bceff1) |
+
+**2026-12-04 09:00 KST · retry10:00.** Existing allocations remain unchanged. Source preimages and payload hashes must match. Queue registration is not completed scheduled main publication. Original research and running apps remain untouched. No contribution-color guarantee.
+
+[설정 전체 비교 / Full configuration diff](queued-face-renamed-full.md)
~~~~~
