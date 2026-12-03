# Full configuration comparison

Baseline: `5cf4b616eeada9f43902b1457bc763d0074f7834`. This file itself is excluded.

~~~~~diff
diff --git a/.github/publication-calendar.json b/.github/publication-calendar.json
index 8424548..6fe7950 100644
--- a/.github/publication-calendar.json
+++ b/.github/publication-calendar.json
@@ -74,6 +74,18 @@
       "date": "2026-12-05",
       "slot": 1,
       "repository": "PUVKID/Consumer-Response-Transfer-Project"
+    },
+    {
+      "id": "lung12-13-16-records",
+      "date": "2026-12-05",
+      "slot": 2,
+      "repository": "PUVKID/Lung-CT-Privacy-Project"
+    },
+    {
+      "id": "orbit47-source",
+      "date": "2026-12-06",
+      "slot": 1,
+      "repository": "PUVKID/Codex-Orbit"
     }
   ]
 }
\ No newline at end of file
diff --git a/docs/queued-verified-research.md b/docs/queued-verified-research.md
new file mode 100644
index 0000000..91a772e
--- /dev/null
+++ b/docs/queued-verified-research.md
@@ -0,0 +1,10 @@
+# 누락 개발 이력 예약 / Verified research and development queue
+
+| Project | Scope | Review branch |
+|---|---|---|
+| 폐암 12·13·16차 · 결과·감사·조회 화면 / Lung CT rounds 12, 13 and 16 | Saved 40-condition aggregate run, authored audit-method documentation and read-only dashboard source; no new training, private images or received audit code. | [Source](https://github.com/PUVKID/Lung-CT-Privacy-Project/tree/53505a5fdcba307c38e74b17977c8d4a4ce6308b) |
+| Codex Orbit 47차 · 4.7.0 소스 보관본 / Codex Orbit revision 47 source archive | Selected source archive; held geometry recipes and assets omitted; original installed application unchanged. | [Source](https://github.com/PUVKID/Codex-Orbit/tree/ac53ffdc34af3d3231d81fa44ead892f23a5bbf4) |
+
+**Lung CT: 2026-12-05 09:00 KST; Orbit: 2026-12-06 09:00 KST. Retry 10:00 KST.** Existing allocations remain unchanged. Source preimages and payload hashes must match. Queue registration is not completed scheduled main publication. Original research and running apps remain untouched. No contribution-color guarantee.
+
+[설정 전체 비교 / Full configuration diff](queued-verified-research-full.md)
~~~~~
