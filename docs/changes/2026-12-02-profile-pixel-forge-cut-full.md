# 프로필 심벌·연락처 전체 비교

<img src="../../assets/ky/section.svg" width="46" height="5" alt=""/>


**Baseline**: `be70b11ef754ba2fbffefb1f76b0eed0b355c521`. 이 비교 파일 자체는 제외합니다.

~~~~~diff
diff --git a/assets/readme/icon.svg b/assets/readme/icon.svg
index b2df3ea..b7d3047 100644
--- a/assets/readme/icon.svg
+++ b/assets/readme/icon.svg
@@ -1,22 +1,26 @@
 <svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="-2 -2 116 116" role="img" aria-labelledby="title desc">
 <title id="title">Kwak Yunsuk · Pixel Forge</title>
-<desc id="desc">Sharp code chevrons surround a diamond pixel: computer vision meets software development. Electric blue and neon mint faces have precise edges; two restrained neon trails continuously follow the diamond perimeter.</desc>
+<desc id="desc">Sharp code chevrons enclose an image pixel. Recessed blue and teal faces contrast with crisp neon edges and four shallow cut facets; two light trails continuously follow the diamond perimeter.</desc>
 <defs>
-<linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8A9FFF"/><stop offset=".42" stop-color="#5268FF"/><stop offset="1" stop-color="#293BBC"/></linearGradient>
-<linearGradient id="teal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#66FFCE"/><stop offset=".48" stop-color="#12DDB9"/><stop offset="1" stop-color="#079CA8"/></linearGradient>
-<linearGradient id="core" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#A3FFE6"/><stop offset="1" stop-color="#4CB9EC"/></linearGradient>
-<filter id="neon" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".65" result="halo"/><feMerge><feMergeNode in="halo"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
+<linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3C63DC"/><stop offset=".5" stop-color="#203C99"/><stop offset="1" stop-color="#0C1C43"/></linearGradient>
+<linearGradient id="teal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#20BFA9"/><stop offset=".5" stop-color="#0B7D83"/><stop offset="1" stop-color="#062C40"/></linearGradient>
+<linearGradient id="core" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8BFFE0"/><stop offset="1" stop-color="#29BFD4"/></linearGradient>
+<filter id="neon" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".55" result="halo"/><feMerge><feMergeNode in="halo"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <path id="perimeter" pathLength="100" d="M56 2L110 56L56 110L2 56Z"/>
 </defs>
 <style>@media(prefers-reduced-motion:reduce){.motion{display:none}}</style>
-<g stroke-width=".65" stroke-linejoin="miter">
-<path d="M51 10L5 56L51 102V75L32 56L51 37Z" fill="url(#blue)" stroke="#8497FF"/>
-<path d="M61 10L107 56L61 102V75L80 56L61 37Z" fill="url(#teal)" stroke="#52F7CB"/>
-<path d="M56 41L71 56L56 71L41 56Z" fill="url(#core)" stroke="#96FFE1"/>
+<g stroke-width=".9" stroke-linejoin="miter">
+<path d="M51 10L5 56L51 102V75L32 56L51 37Z" fill="url(#blue)" stroke="#6E99FF"/>
+<path d="M61 10L107 56L61 102V75L80 56L61 37Z" fill="url(#teal)" stroke="#36F7CB"/>
 </g>
-<use href="#perimeter" fill="none" stroke="#36C7C2" stroke-opacity=".22" stroke-width=".7" stroke-linejoin="miter"/>
+<path d="M49.7 12.5L7 55.2H17.5L49.7 23Z" fill="#7A9FFF"/>
+<path d="M7 56.8L49.7 99.5V90L17.5 56.8Z" fill="#132F75"/>
+<path d="M62.3 12.5L105 55.2H94.5L62.3 23Z" fill="#59FFD5"/>
+<path d="M105 56.8L62.3 99.5V90L94.5 56.8Z" fill="#073E50"/>
+<path d="M56 41L71 56L56 71L41 56Z" fill="url(#core)" stroke="#6FFFE0" stroke-width=".8" stroke-linejoin="miter"/>
+<use href="#perimeter" fill="none" stroke="#3E9FB5" stroke-opacity=".18" stroke-width=".6" stroke-linejoin="miter"/>
 <g class="motion" fill="none" stroke-linecap="butt" stroke-linejoin="miter" filter="url(#neon)">
-<use href="#perimeter" stroke="#38F4CF" stroke-width="1.6" stroke-dasharray="14 86"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
-<use href="#perimeter" stroke="#8198FF" stroke-width="1.6" stroke-dasharray="8 92"><animate attributeName="stroke-dashoffset" from="-50" to="-150" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
+<use href="#perimeter" stroke="#36EACB" stroke-width="1.4" stroke-dasharray="14 86"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
+<use href="#perimeter" stroke="#789FFF" stroke-width="1.4" stroke-dasharray="8 92"><animate attributeName="stroke-dashoffset" from="-50" to="-150" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
 </g>
 </svg>
diff --git a/docs/changes/2026-12-02-profile-pixel-forge-cut.md b/docs/changes/2026-12-02-profile-pixel-forge-cut.md
new file mode 100644
index 0000000..21ee7b4
--- /dev/null
+++ b/docs/changes/2026-12-02-profile-pixel-forge-cut.md
@@ -0,0 +1,17 @@
+# Pixel Forge · Cut
+
+| 요소 | 의미 |
+|---|---|
+| 직선 코드 괄호 | 소프트웨어 개발을 표현하는 두 개의 굵은 각진 면 |
+| 중심 마름모 픽셀 | 컴퓨터 비전이 다루는 이미지와 시선의 중심 |
+| 마름모 외곽 | 모든 꼭짓점과 순환 경로를 직선으로 구성 |
+| 일렉트릭 블루·네온 민트 | 코드와 시각 정보를 구분하는 두 계열의 선명한 색 |
+| 깊이 있는 면 | 짙은 블루·청록 면에 밝은 네온 엣지를 대비 |
+| 얕은 커팅 | 네 곳의 직선 단면으로 형태에 깊이감을 부여 |
+| 절제된 네온 | 움직이는 외곽선에만 작은 빛 번짐을 더해 중심 형태를 선명하게 유지 |
+| 순환하는 빛 | 닫힌 경로를 7초마다 도는 두 빛줄기. 같은 위치·속도로 이어지는 연속 모션 |
+
+정지 상태에서도 심벌의 전체 형태가 보입니다. 동작 줄이기를 설정한 환경에서는 순환 효과를 숨깁니다.
+언어별 명함, 기존 소개·프로젝트·LEVEL 연결과 매일 게시 설정은 유지합니다.
+
+[전체 비교](2026-12-02-profile-pixel-forge-cut-full.md)
~~~~~
