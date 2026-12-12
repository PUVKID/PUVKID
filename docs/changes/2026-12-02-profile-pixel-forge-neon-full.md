# 프로필 심벌·연락처 전체 비교

<img src="../../assets/ky/section.svg" width="46" height="5" alt=""/>


**Baseline**: `62e56d806cc4ef22b8ce391df0775ebd800a8767`. 이 비교 파일 자체는 제외합니다.

~~~~~diff
diff --git a/assets/readme/icon.svg b/assets/readme/icon.svg
index 760d197..b2df3ea 100644
--- a/assets/readme/icon.svg
+++ b/assets/readme/icon.svg
@@ -1,19 +1,22 @@
-<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112" role="img" aria-labelledby="title desc">
+<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="-2 -2 116 116" role="img" aria-labelledby="title desc">
 <title id="title">Kwak Yunsuk · Pixel Forge</title>
-<desc id="desc">Two sharp code chevrons surround a diamond pixel: computer vision meets software development. Blue and teal light trails continuously follow a straight-edged diamond perimeter.</desc>
+<desc id="desc">Sharp code chevrons surround a diamond pixel: computer vision meets software development. Electric blue and neon mint faces have precise edges; two restrained neon trails continuously follow the diamond perimeter.</desc>
 <defs>
-<linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8BAEFF"/><stop offset=".5" stop-color="#5276EE"/><stop offset="1" stop-color="#3048C4"/></linearGradient>
-<linearGradient id="teal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#73F0CB"/><stop offset=".5" stop-color="#28C6C0"/><stop offset="1" stop-color="#087EAE"/></linearGradient>
-<linearGradient id="core" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#A1CCFF"/><stop offset="1" stop-color="#5688E8"/></linearGradient>
+<linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8A9FFF"/><stop offset=".42" stop-color="#5268FF"/><stop offset="1" stop-color="#293BBC"/></linearGradient>
+<linearGradient id="teal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#66FFCE"/><stop offset=".48" stop-color="#12DDB9"/><stop offset="1" stop-color="#079CA8"/></linearGradient>
+<linearGradient id="core" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#A3FFE6"/><stop offset="1" stop-color="#4CB9EC"/></linearGradient>
+<filter id="neon" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".65" result="halo"/><feMerge><feMergeNode in="halo"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <path id="perimeter" pathLength="100" d="M56 2L110 56L56 110L2 56Z"/>
 </defs>
 <style>@media(prefers-reduced-motion:reduce){.motion{display:none}}</style>
-<path d="M51 10L5 56L51 102V75L32 56L51 37Z" fill="url(#blue)"/>
-<path d="M61 10L107 56L61 102V75L80 56L61 37Z" fill="url(#teal)"/>
-<path d="M56 41L71 56L56 71L41 56Z" fill="url(#core)"/>
-<use href="#perimeter" fill="none" stroke="#527EAF" stroke-opacity=".16" stroke-width="1" stroke-linejoin="miter"/>
-<g class="motion" fill="none" stroke-linecap="butt" stroke-linejoin="miter">
-<use href="#perimeter" stroke="#3AC8D2" stroke-width="2" stroke-dasharray="14 86"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
-<use href="#perimeter" stroke="#799CF3" stroke-width="2" stroke-dasharray="8 92"><animate attributeName="stroke-dashoffset" from="-50" to="-150" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
+<g stroke-width=".65" stroke-linejoin="miter">
+<path d="M51 10L5 56L51 102V75L32 56L51 37Z" fill="url(#blue)" stroke="#8497FF"/>
+<path d="M61 10L107 56L61 102V75L80 56L61 37Z" fill="url(#teal)" stroke="#52F7CB"/>
+<path d="M56 41L71 56L56 71L41 56Z" fill="url(#core)" stroke="#96FFE1"/>
+</g>
+<use href="#perimeter" fill="none" stroke="#36C7C2" stroke-opacity=".22" stroke-width=".7" stroke-linejoin="miter"/>
+<g class="motion" fill="none" stroke-linecap="butt" stroke-linejoin="miter" filter="url(#neon)">
+<use href="#perimeter" stroke="#38F4CF" stroke-width="1.6" stroke-dasharray="14 86"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
+<use href="#perimeter" stroke="#8198FF" stroke-width="1.6" stroke-dasharray="8 92"><animate attributeName="stroke-dashoffset" from="-50" to="-150" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
 </g>
 </svg>
diff --git a/docs/changes/2026-12-02-profile-pixel-forge-neon.md b/docs/changes/2026-12-02-profile-pixel-forge-neon.md
new file mode 100644
index 0000000..255aee7
--- /dev/null
+++ b/docs/changes/2026-12-02-profile-pixel-forge-neon.md
@@ -0,0 +1,16 @@
+# Pixel Forge · Neon
+
+| 요소 | 의미 |
+|---|---|
+| 직선 코드 괄호 | 소프트웨어 개발을 표현하는 두 개의 굵은 각진 면 |
+| 중심 마름모 픽셀 | 컴퓨터 비전이 다루는 이미지와 시선의 중심 |
+| 마름모 외곽 | 모든 꼭짓점과 순환 경로를 직선으로 구성 |
+| 일렉트릭 블루·네온 민트 | 코드와 시각 정보를 구분하는 두 계열의 선명한 색 |
+| 얇은 엣지 | 각 면의 경계를 또렷하게 정리 |
+| 절제된 네온 | 움직이는 외곽선에만 작은 빛 번짐을 더해 중심 형태를 선명하게 유지 |
+| 순환하는 빛 | 닫힌 경로를 7초마다 도는 두 빛줄기. 같은 위치·속도로 이어지는 연속 모션 |
+
+정지 상태에서도 심벌의 전체 형태가 보입니다. 동작 줄이기를 설정한 환경에서는 순환 효과를 숨깁니다.
+언어별 명함, 기존 소개·프로젝트·LEVEL 연결과 매일 게시 설정은 유지합니다.
+
+[전체 비교](2026-12-02-profile-pixel-forge-neon-full.md)
~~~~~
