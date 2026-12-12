# 프로필 심벌·연락처 전체 비교

<img src="../../assets/ky/section.svg" width="46" height="5" alt=""/>


**Baseline**: `9ba0f1e39c71f2144caf73e798fbe922747bcc64`. 이 비교 파일 자체는 제외합니다.

~~~~~diff
diff --git a/assets/readme/icon.svg b/assets/readme/icon.svg
index b7d3047..f4872b1 100644
--- a/assets/readme/icon.svg
+++ b/assets/readme/icon.svg
@@ -1,26 +1,20 @@
-<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="-2 -2 116 116" role="img" aria-labelledby="title desc">
-<title id="title">Kwak Yunsuk · Pixel Forge</title>
-<desc id="desc">Sharp code chevrons enclose an image pixel. Recessed blue and teal faces contrast with crisp neon edges and four shallow cut facets; two light trails continuously follow the diamond perimeter.</desc>
+<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="-4 -4 120 120" role="img" aria-labelledby="title desc">
+<title id="title">Kwak Yunsuk · Code / Vision</title>
+<desc id="desc">Two sharp code brackets frame one image pixel. Electric blue and ice cyan define the solid silhouette; two fine lights travel continuously around a diamond.</desc>
 <defs>
-<linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#3C63DC"/><stop offset=".5" stop-color="#203C99"/><stop offset="1" stop-color="#0C1C43"/></linearGradient>
-<linearGradient id="teal" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#20BFA9"/><stop offset=".5" stop-color="#0B7D83"/><stop offset="1" stop-color="#062C40"/></linearGradient>
-<linearGradient id="core" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8BFFE0"/><stop offset="1" stop-color="#29BFD4"/></linearGradient>
-<filter id="neon" x="-30%" y="-30%" width="160%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation=".55" result="halo"/><feMerge><feMergeNode in="halo"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
+<linearGradient id="blue" x1="12" y1="22" x2="49" y2="96" gradientUnits="userSpaceOnUse"><stop stop-color="#619AFF"/><stop offset="1" stop-color="#2453D8"/></linearGradient>
+<linearGradient id="cyan" x1="64" y1="16" x2="96" y2="94" gradientUnits="userSpaceOnUse"><stop stop-color="#66F4EF"/><stop offset="1" stop-color="#0CABC5"/></linearGradient>
+<linearGradient id="core" x1="47" y1="47" x2="65" y2="65" gradientUnits="userSpaceOnUse"><stop stop-color="#B2FFFA"/><stop offset="1" stop-color="#36DBE4"/></linearGradient>
 <path id="perimeter" pathLength="100" d="M56 2L110 56L56 110L2 56Z"/>
 </defs>
 <style>@media(prefers-reduced-motion:reduce){.motion{display:none}}</style>
-<g stroke-width=".9" stroke-linejoin="miter">
-<path d="M51 10L5 56L51 102V75L32 56L51 37Z" fill="url(#blue)" stroke="#6E99FF"/>
-<path d="M61 10L107 56L61 102V75L80 56L61 37Z" fill="url(#teal)" stroke="#36F7CB"/>
-</g>
-<path d="M49.7 12.5L7 55.2H17.5L49.7 23Z" fill="#7A9FFF"/>
-<path d="M7 56.8L49.7 99.5V90L17.5 56.8Z" fill="#132F75"/>
-<path d="M62.3 12.5L105 55.2H94.5L62.3 23Z" fill="#59FFD5"/>
-<path d="M105 56.8L62.3 99.5V90L94.5 56.8Z" fill="#073E50"/>
-<path d="M56 41L71 56L56 71L41 56Z" fill="url(#core)" stroke="#6FFFE0" stroke-width=".8" stroke-linejoin="miter"/>
-<use href="#perimeter" fill="none" stroke="#3E9FB5" stroke-opacity=".18" stroke-width=".6" stroke-linejoin="miter"/>
-<g class="motion" fill="none" stroke-linecap="butt" stroke-linejoin="miter" filter="url(#neon)">
-<use href="#perimeter" stroke="#36EACB" stroke-width="1.4" stroke-dasharray="14 86"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
-<use href="#perimeter" stroke="#789FFF" stroke-width="1.4" stroke-dasharray="8 92"><animate attributeName="stroke-dashoffset" from="-50" to="-150" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
+<path d="M48 15L7 56L48 97V76L28 56L48 36Z" fill="url(#blue)"/>
+<path d="M64 15L105 56L64 97V76L84 56L64 36Z" fill="url(#cyan)"/>
+<path d="M48 15L7 56H15L48 23Z" fill="#91B8FF"/>
+<path d="M64 15L105 56H97L64 23Z" fill="#A1FFFA"/>
+<path d="M56 44L68 56L56 68L44 56Z" fill="url(#core)"/>
+<g class="motion" fill="none" stroke-width="1.25" stroke-linecap="butt" stroke-linejoin="miter">
+<use href="#perimeter" stroke="#42E3EA" stroke-dasharray="11 89"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
+<use href="#perimeter" stroke="#6098FF" stroke-dasharray="7 93"><animate attributeName="stroke-dashoffset" from="-50" to="-150" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
 </g>
 </svg>
diff --git a/docs/changes/2026-12-02-profile-code-vision-clean.md b/docs/changes/2026-12-02-profile-code-vision-clean.md
new file mode 100644
index 0000000..36507c9
--- /dev/null
+++ b/docs/changes/2026-12-02-profile-code-vision-clean.md
@@ -0,0 +1,17 @@
+# Code / Vision
+
+두 개의 **코드 괄호** 안에 하나의 **이미지 픽셀**을 배치했습니다.
+소프트웨어를 만들고 영상을 연구하는 일을 간결한 직선으로 표현합니다.
+
+| 요소 | 표현 |
+|---|---|
+| 형태 | 굵은 각진 괄호와 중심 마름모. 면 사이 여백을 넓혀 작은 크기에서도 구분 |
+| 색 | 일렉트릭 블루와 아이스 시안 두 계열 |
+| 빛 | 상단의 얇은 단면과 외곽을 도는 두 개의 짧은 선 |
+| 움직임 | 7초마다 같은 위치·속도로 이어지는 연속 순환 |
+| 동작 줄이기 | 움직이는 선을 숨기고 본체를 표시 |
+
+여러 겹의 커팅, 면 테두리, 흐린 광무리와 상시 외곽선을 덜어냈습니다.
+명함과 소개, 프로젝트·LEVEL 연결, 매일 게시 설정은 유지합니다.
+
+[전체 비교](2026-12-02-profile-code-vision-clean-full.md)
~~~~~
