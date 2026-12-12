# 프로필 심벌·연락처 전체 비교

<img src="../../assets/ky/section.svg" width="46" height="5" alt=""/>


**Baseline**: `bcf4de76e90295f2f454466d256236e77e314e41`. 이 비교 파일 자체는 제외합니다.

~~~~~diff
diff --git a/assets/readme/icon.svg b/assets/readme/icon.svg
index 8beca51..760d197 100644
--- a/assets/readme/icon.svg
+++ b/assets/readme/icon.svg
@@ -1,19 +1,19 @@
 <svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112" role="img" aria-labelledby="title desc">
-<title id="title">Kwak Yunsuk · See and Build</title>
-<desc id="desc">Two curved code brackets form an open eye around a single image pixel. Blue represents analysis and teal represents making. Two light trails travel continuously around the closed lens contour.</desc>
+<title id="title">Kwak Yunsuk · Pixel Forge</title>
+<desc id="desc">Two sharp code chevrons surround a diamond pixel: computer vision meets software development. Blue and teal light trails continuously follow a straight-edged diamond perimeter.</desc>
 <defs>
-<linearGradient id="analysis" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8FAFFF"/><stop offset="1" stop-color="#4965DB"/></linearGradient>
-<linearGradient id="build" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#66E8CF"/><stop offset="1" stop-color="#1494AB"/></linearGradient>
-<linearGradient id="pixel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#86E6E7"/><stop offset="1" stop-color="#5C86EB"/></linearGradient>
-<path id="contour" pathLength="100" d="M56 11C77 11 99 35 104 56C99 77 77 101 56 101C35 101 13 77 8 56C13 35 35 11 56 11Z"/>
+<linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8BAEFF"/><stop offset=".5" stop-color="#5276EE"/><stop offset="1" stop-color="#3048C4"/></linearGradient>
+<linearGradient id="teal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#73F0CB"/><stop offset=".5" stop-color="#28C6C0"/><stop offset="1" stop-color="#087EAE"/></linearGradient>
+<linearGradient id="core" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#A1CCFF"/><stop offset="1" stop-color="#5688E8"/></linearGradient>
+<path id="perimeter" pathLength="100" d="M56 2L110 56L56 110L2 56Z"/>
 </defs>
 <style>@media(prefers-reduced-motion:reduce){.motion{display:none}}</style>
-<path d="M44 20C29 27 17 40 9 56C17 72 29 85 44 92L50 80C38 74 28 65 23 56C28 47 38 38 50 32Z" fill="url(#analysis)"/>
-<path d="M68 20C83 27 95 40 103 56C95 72 83 85 68 92L62 80C74 74 84 65 89 56C84 47 74 38 62 32Z" fill="url(#build)"/>
-<rect x="45" y="45" width="22" height="22" rx="5" transform="rotate(45 56 56)" fill="url(#pixel)"/>
-<use href="#contour" fill="none" stroke="#5B9FCA" stroke-opacity=".14" stroke-width="1.5"/>
-<g class="motion" fill="none" stroke-linecap="round">
-<use href="#contour" stroke="#55CFD6" stroke-width="2.5" stroke-dasharray="11 89"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
-<use href="#contour" stroke="#7D9DF1" stroke-width="2" stroke-dasharray="7 93"><animate attributeName="stroke-dashoffset" from="-50" to="-150" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
+<path d="M51 10L5 56L51 102V75L32 56L51 37Z" fill="url(#blue)"/>
+<path d="M61 10L107 56L61 102V75L80 56L61 37Z" fill="url(#teal)"/>
+<path d="M56 41L71 56L56 71L41 56Z" fill="url(#core)"/>
+<use href="#perimeter" fill="none" stroke="#527EAF" stroke-opacity=".16" stroke-width="1" stroke-linejoin="miter"/>
+<g class="motion" fill="none" stroke-linecap="butt" stroke-linejoin="miter">
+<use href="#perimeter" stroke="#3AC8D2" stroke-width="2" stroke-dasharray="14 86"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
+<use href="#perimeter" stroke="#799CF3" stroke-width="2" stroke-dasharray="8 92"><animate attributeName="stroke-dashoffset" from="-50" to="-150" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
 </g>
 </svg>
diff --git a/docs/changes/2026-12-02-profile-pixel-forge.md b/docs/changes/2026-12-02-profile-pixel-forge.md
new file mode 100644
index 0000000..b969184
--- /dev/null
+++ b/docs/changes/2026-12-02-profile-pixel-forge.md
@@ -0,0 +1,14 @@
+# Pixel Forge
+
+| 요소 | 의미 |
+|---|---|
+| 직선 코드 괄호 | 소프트웨어 개발을 표현하는 두 개의 굵은 각진 면 |
+| 중심 마름모 픽셀 | 컴퓨터 비전이 다루는 이미지와 시선의 중심 |
+| 마름모 외곽 | 모든 꼭짓점과 순환 경로를 직선으로 구성 |
+| 딥블루·청록 | 분석과 구현을 구분하는 두 가지 색 |
+| 순환하는 빛 | 닫힌 경로를 7초마다 도는 두 빛줄기. 같은 위치·속도로 이어지는 연속 모션 |
+
+정지 상태에서도 심벌의 전체 형태가 보입니다. 동작 줄이기를 설정한 환경에서는 순환 효과를 숨깁니다.
+언어별 명함, 기존 소개·프로젝트·LEVEL 연결과 매일 게시 설정은 유지합니다.
+
+[전체 비교](2026-12-02-profile-pixel-forge-full.md)
~~~~~
