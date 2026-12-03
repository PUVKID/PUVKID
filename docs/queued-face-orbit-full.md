# Full configuration comparison

Baseline: `d80454a87d39bcb53bbed147f10c9277c8d86af0`. This file itself is excluded.

~~~~~diff
diff --git a/.github/publication-calendar.json b/.github/publication-calendar.json
index 3f57c7c..9264437 100644
--- a/.github/publication-calendar.json
+++ b/.github/publication-calendar.json
@@ -62,6 +62,18 @@
       "date": "2026-12-04",
       "slot": 2,
       "repository": "PUVKID/CXR-Privacy-Lab"
+    },
+    {
+      "id": "face-stage1-revision3",
+      "date": "2026-12-04",
+      "slot": 3,
+      "repository": "PUVKID/Face-CT-Transfer-Project"
+    },
+    {
+      "id": "orbit42-ui-source",
+      "date": "2026-12-04",
+      "slot": 4,
+      "repository": "PUVKID/Codex-Orbit"
     }
   ]
 }
\ No newline at end of file
diff --git a/docs/queued-face-orbit.md b/docs/queued-face-orbit.md
new file mode 100644
index 0000000..1e0afa8
--- /dev/null
+++ b/docs/queued-face-orbit.md
@@ -0,0 +1,10 @@
+# 누락 개발 이력 예약 / Historical source publication queue
+
+| Project | Scope | Review branch |
+|---|---|---|
+| Face CT 1단계 3차 / Stage1 revision3 | Build204modules, Node19 and HTTP12; source/UI only, not GPU research completion. | [Source](https://github.com/PUVKID/Face-CT-Transfer-Project/tree/035c83b66e2f21c80b61682a570c8def5514bfde) |
+| Codex Orbit 42차 UI 소스 / Revision42 UI source | Historical41-based branch; current44 preserved. No installer, full-app or research-performance claim. | [Source](https://github.com/PUVKID/Codex-Orbit/tree/80ee3fcc805dcd2fac07d04cd350ccf67a6f4a91) |
+
+**2026-12-04 09:00 KST · retry10:00.** Existing allocations remain unchanged. Source preimages and payload hashes must match. Queue registration is not completed scheduled main publication. Original research and running apps remain untouched. No contribution-color guarantee.
+
+[설정 전체 비교 / Full configuration diff](queued-face-orbit-full.md)
~~~~~
