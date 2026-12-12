# 프로필 심벌·연락처 전체 비교

<img src="../../assets/ky/section.svg" width="46" height="5" alt=""/>


**Baseline**: `ec0b96f9ab0af828e2c10de4e24064afb2dc2fef`. 이 비교 파일 자체는 제외합니다.

~~~~~diff
diff --git a/README.md b/README.md
index 0884d05..a94ef4f 100644
--- a/README.md
+++ b/README.md
@@ -10,7 +10,7 @@
 
 <!-- readme-header32:start -->
 <a name="kwak-yunsuk--곽윤석"></a>
-<p align="center"><img src="assets/readme/icon.svg" alt="" width="72" height="72" /></p>
+<p align="center"><img src="assets/readme/icon.svg" alt="" width="96" height="96" /></p>
 <h1 align="center" id="project-title">Kwak Yunsuk · 곽윤석</h1>
 <p align="center">컴퓨터 비전 · 딥러닝 · 소프트웨어</p>
 <p align="center">
@@ -427,9 +427,3 @@
 <p align="center">
   <a href="assets/readme/business-card-ko.svg"><img src="assets/readme/business-card-ko.svg" alt="한국어 명함" width="571" /></a>
 </p>
-<details>
-<summary>English business card</summary>
-<p align="center">
-  <a href="assets/readme/business-card-en.svg"><img src="assets/readme/business-card-en.svg" alt="English business card" width="571" /></a>
-</p>
-</details>
diff --git a/assets/readme/icon.svg b/assets/readme/icon.svg
index 57fe7d5..27be8e3 100644
--- a/assets/readme/icon.svg
+++ b/assets/readme/icon.svg
@@ -1,11 +1,20 @@
-<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" role="img" aria-labelledby="title desc">
-<title id="title">Kwak Yunsuk · YK</title>
-<desc id="desc">Y and K share a precise central stem. Four quiet framing corners suggest computer vision; a slow light trace follows the initials.</desc>
-<style>@media(prefers-reduced-motion:reduce){.trace{display:none}}</style>
-<g fill="none" stroke-linecap="round" stroke-linejoin="round">
-<path d="M17 31V19h12m38 0h12v12M79 65v12H67m-38 0H17V65" stroke="#7B8DA8" stroke-width="1.5"/>
-<path d="M28 29 47 49 47 71M47 49 62 29" stroke="#557CF5" stroke-width="4"/>
-<path d="M47 49 68 30M47 49 68 70" stroke="#23A99D" stroke-width="4"/>
-<path class="trace" d="M28 29 47 49 47 71" stroke="#B6CCFF" stroke-width="2" stroke-dasharray="4 80" stroke-dashoffset="84"><animate attributeName="stroke-dashoffset" from="84" to="0" dur="9s" repeatCount="indefinite"/></path>
+<svg xmlns="http://www.w3.org/2000/svg" width="112" height="112" viewBox="0 0 112 112" role="img" aria-labelledby="title desc">
+<title id="title">Kwak Yunsuk · Focus</title>
+<desc id="desc">Six interlocking aperture blades focus on a clear central opening. A quiet travelling highlight represents observing images and turning them into working software.</desc>
+<defs>
+<linearGradient id="blue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#829BFF"/><stop offset="1" stop-color="#4256E8"/></linearGradient>
+<linearGradient id="cyan" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#79EBE4"/><stop offset="1" stop-color="#10A4C7"/></linearGradient>
+<linearGradient id="violet" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#B9A1FF"/><stop offset="1" stop-color="#7058E6"/></linearGradient>
+<path id="blade" d="M38 8H67L84 37H62L52 20H31Z"/>
+</defs>
+<style>@media(prefers-reduced-motion:reduce){.glint{display:none}}</style>
+<g transform="translate(56 56) scale(.93) translate(-56 -56)">
+<use href="#blade" fill="url(#blue)"/>
+<use href="#blade" transform="rotate(60 56 56)" fill="url(#cyan)"/>
+<use href="#blade" transform="rotate(120 56 56)" fill="url(#blue)"/>
+<use href="#blade" transform="rotate(180 56 56)" fill="url(#violet)"/>
+<use href="#blade" transform="rotate(240 56 56)" fill="url(#blue)"/>
+<use href="#blade" transform="rotate(300 56 56)" fill="url(#cyan)"/>
+<path class="glint" d="M38 8H67L84 37" fill="none" stroke="#DBF7FF" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="5 90" stroke-dashoffset="95"><animate attributeName="stroke-dashoffset" from="95" to="0" dur="7s" repeatCount="indefinite"/></path>
 </g>
 </svg>
diff --git a/docs/changes/2026-12-02-profile-focus.md b/docs/changes/2026-12-02-profile-focus.md
new file mode 100644
index 0000000..f104363
--- /dev/null
+++ b/docs/changes/2026-12-02-profile-focus.md
@@ -0,0 +1,12 @@
+# 프로필 심벌과 언어별 연락처
+
+| 위치 | 변경 |
+|---|---|
+| 프로필 심벌 | 여섯 조리개 날개가 중심에 시선을 모으는 형태. 청록·푸른색·보라색의 면과 느린 빛의 이동 |
+| 표시 크기 | 96px. 작은 화면에서도 형태가 구별되는 굵은 면 중심 구성 |
+| 한글 연락처 | 한글 명함 한 장 |
+| English Contact | English business card only |
+
+명함 원본 이미지, 기존 단단지 배너, 소개, 프로젝트·LEVEL 연결과 매일 게시 설정은 유지합니다.
+
+[전체 비교](2026-12-02-profile-focus-full.md)
diff --git a/en/README.md b/en/README.md
index 6945412..95b7a40 100644
--- a/en/README.md
+++ b/en/README.md
@@ -10,7 +10,7 @@
 
 <!-- readme-header32:start -->
 <a name="kwak-yunsuk--곽윤석"></a>
-<p align="center"><img src="../assets/readme/icon.svg" alt="" width="72" height="72" /></p>
+<p align="center"><img src="../assets/readme/icon.svg" alt="" width="96" height="96" /></p>
 <h1 align="center" id="project-title">Kwak Yunsuk · 곽윤석</h1>
 <p align="center">Computer vision · deep learning · software</p>
 <p align="center">
@@ -427,9 +427,3 @@ In the [ICT-IndoorAD](https://github.com/ICT-IndoorAD) collaborative project, I
 <p align="center">
   <a href="../assets/readme/business-card-en.svg"><img src="../assets/readme/business-card-en.svg" alt="English business card" width="571" /></a>
 </p>
-<details>
-<summary>한국어 명함</summary>
-<p align="center">
-  <a href="../assets/readme/business-card-ko.svg"><img src="../assets/readme/business-card-ko.svg" alt="한국어 명함" width="571" /></a>
-</p>
-</details>
~~~~~
