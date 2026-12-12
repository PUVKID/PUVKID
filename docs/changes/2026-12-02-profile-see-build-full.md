# 프로필 심벌·연락처 전체 비교

<img src="../../assets/ky/section.svg" width="46" height="5" alt=""/>


**Baseline**: `6c9c6ee29008faf3ac7dec83026580ccb9818f45`. 이 비교 파일 자체는 제외합니다.

~~~~~diff
diff --git a/assets/readme/icon.svg b/assets/readme/icon.svg
index 27be8e3..8beca51 100644
--- a/assets/readme/icon.svg
+++ b/assets/readme/icon.svg
@@ -1,20 +1,19 @@
 <svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112" role="img" aria-labelledby="title desc">
-<title id="title">Kwak Yunsuk · Focus</title>
-<desc id="desc">Six interlocking aperture blades focus on a clear central opening. A quiet travelling highlight represents observing images and turning them into working software.</desc>
+<title id="title">Kwak Yunsuk · See and Build</title>
+<desc id="desc">Two curved code brackets form an open eye around a single image pixel. Blue represents analysis and teal represents making. Two light trails travel continuously around the closed lens contour.</desc>
 <defs>
-<linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#829BFF"/><stop offset="1" stop-color="#4256E8"/></linearGradient>
-<linearGradient id="cyan" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#79EBE4"/><stop offset="1" stop-color="#10A4C7"/></linearGradient>
-<linearGradient id="violet" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#B9A1FF"/><stop offset="1" stop-color="#7058E6"/></linearGradient>
-<path id="blade" d="M38 8H67L84 37H62L52 20H31Z"/>
+<linearGradient id="analysis" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#8FAFFF"/><stop offset="1" stop-color="#4965DB"/></linearGradient>
+<linearGradient id="build" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#66E8CF"/><stop offset="1" stop-color="#1494AB"/></linearGradient>
+<linearGradient id="pixel" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#86E6E7"/><stop offset="1" stop-color="#5C86EB"/></linearGradient>
+<path id="contour" pathLength="100" d="M56 11C77 11 99 35 104 56C99 77 77 101 56 101C35 101 13 77 8 56C13 35 35 11 56 11Z"/>
 </defs>
-<style>@media(prefers-reduced-motion:reduce){.glint{display:none}}</style>
-<g transform="translate(56 56) scale(.93) translate(-56 -56)">
-<use href="#blade" fill="url(#blue)"/>
-<use href="#blade" transform="rotate(60 56 56)" fill="url(#cyan)"/>
-<use href="#blade" transform="rotate(120 56 56)" fill="url(#blue)"/>
-<use href="#blade" transform="rotate(180 56 56)" fill="url(#violet)"/>
-<use href="#blade" transform="rotate(240 56 56)" fill="url(#blue)"/>
-<use href="#blade" transform="rotate(300 56 56)" fill="url(#cyan)"/>
-<path class="glint" d="M38 8H67L84 37" fill="none" stroke="#DBF7FF" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="5 90" stroke-dashoffset="95"><animate attributeName="stroke-dashoffset" from="95" to="0" dur="7s" repeatCount="indefinite"/></path>
+<style>@media(prefers-reduced-motion:reduce){.motion{display:none}}</style>
+<path d="M44 20C29 27 17 40 9 56C17 72 29 85 44 92L50 80C38 74 28 65 23 56C28 47 38 38 50 32Z" fill="url(#analysis)"/>
+<path d="M68 20C83 27 95 40 103 56C95 72 83 85 68 92L62 80C74 74 84 65 89 56C84 47 74 38 62 32Z" fill="url(#build)"/>
+<rect x="45" y="45" width="22" height="22" rx="5" transform="rotate(45 56 56)" fill="url(#pixel)"/>
+<use href="#contour" fill="none" stroke="#5B9FCA" stroke-opacity=".14" stroke-width="1.5"/>
+<g class="motion" fill="none" stroke-linecap="round">
+<use href="#contour" stroke="#55CFD6" stroke-width="2.5" stroke-dasharray="11 89"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
+<use href="#contour" stroke="#7D9DF1" stroke-width="2" stroke-dasharray="7 93"><animate attributeName="stroke-dashoffset" from="-50" to="-150" dur="7s" calcMode="linear" repeatCount="indefinite"/></use>
 </g>
 </svg>
diff --git a/docs/changes/2026-12-02-profile-see-build.md b/docs/changes/2026-12-02-profile-see-build.md
new file mode 100644
index 0000000..86851a3
--- /dev/null
+++ b/docs/changes/2026-12-02-profile-see-build.md
@@ -0,0 +1,14 @@
+# See and Build
+
+| 요소 | 의미 |
+|---|---|
+| 열린 눈 형태 | 이미지를 관찰하고 분석하는 컴퓨터 비전 |
+| 양쪽 코드 괄호 | 분석한 아이디어를 소프트웨어로 구현하는 과정 |
+| 중심 픽셀 | 이미지와 코드가 만나는 지점 |
+| 딥블루·청록 | 분석과 구현을 구분하는 두 가지 색 |
+| 순환하는 빛 | 닫힌 경로를 7초마다 도는 두 빛줄기. 같은 위치·속도로 이어지는 연속 모션 |
+
+정지 상태에서도 심벌의 전체 형태가 보입니다. 동작 줄이기를 설정한 환경에서는 순환 효과를 숨깁니다.
+언어별 명함, 기존 소개·프로젝트·LEVEL 연결과 매일 게시 설정은 유지합니다.
+
+[전체 비교](2026-12-02-profile-see-build-full.md)
~~~~~
