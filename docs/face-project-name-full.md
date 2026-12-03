# Complete comparison

Baseline `4ba8d8a6f0f9e52bf8d8d98a2a9754bd02840921`. This generated comparison itself is excluded.

~~~~~diff
diff --git a/.github/publication-calendar.json b/.github/publication-calendar.json
index 3780537..8424548 100644
--- a/.github/publication-calendar.json
+++ b/.github/publication-calendar.json
@@ -63,12 +63,6 @@
       "slot": 2,
       "repository": "PUVKID/CXR-Privacy-Lab"
     },
-    {
-      "id": "face-stage1-revision3",
-      "date": "2026-12-04",
-      "slot": 3,
-      "repository": "PUVKID/Face-CT-Transfer-Project"
-    },
     {
       "id": "orbit42-ui-source",
       "date": "2026-12-04",
diff --git a/README.md b/README.md
index a3e8d9c..835a4b0 100644
--- a/README.md
+++ b/README.md
@@ -126,8 +126,8 @@
 <td align="left">영상 분류<br>YOLO·ViT·CNN으로 카메라 모듈 정상·불량 분류</td>
 </tr>
 <tr>
-<td align="left"><a href="https://github.com/PUVKID/Face-CT-Transfer-Project">Face CT Transfer Project</a><a id="face-ct-transfer-project"></a></td>
-<td align="left">얼굴 평가·전이학습<br>얼굴 벤치마크 평가와 폐 CT 분류 전이 연구</td>
+<td align="left"><a href="https://github.com/PUVKID/Face-Recognition-Benchmark-Project">Face Recognition Benchmark Project</a><a id="face-recognition-benchmark-project"></a></td>
+<td align="left">얼굴 평가·전이학습<br>얼굴 인식 모델 성능 평가 · 폐 CT 전이 준비</td>
 </tr>
 <tr>
 <td align="left"><a href="https://github.com/PUVKID/CXR-Privacy-Lab">CXR Privacy Lab</a><a id="cxr-privacy-lab"></a></td>
diff --git a/docs/REVISION_INDEX.md b/docs/REVISION_INDEX.md
index 3c4794e..a9c0a16 100644
--- a/docs/REVISION_INDEX.md
+++ b/docs/REVISION_INDEX.md
@@ -28,11 +28,11 @@
 
 **차수별 문서:** [전체 차수](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/REVISION_INDEX.md)
 
-### [Face CT Transfer Project](https://github.com/PUVKID/Face-CT-Transfer-Project)
+### [Face Recognition Benchmark Project](https://github.com/PUVKID/Face-Recognition-Benchmark-Project)
 
-**주요 내용:** 얼굴 벤치마크 평가와 폐 CT 분류 전이 연구
+**주요 내용:** 얼굴 인식 모델 성능 평가 · 폐 CT 전이 준비
 
-**차수별 문서:** [전체 차수](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/REVISION_INDEX.md)
+**차수별 문서:** [전체 차수](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/REVISION_INDEX.md)
 
 ### [CXR Privacy Lab](https://github.com/PUVKID/CXR-Privacy-Lab)
 
diff --git a/docs/daily.md b/docs/daily.md
index 7f9e20b..1b926c7 100644
--- a/docs/daily.md
+++ b/docs/daily.md
@@ -19,7 +19,7 @@ GitHub Actions에서 공개 저장소의 최신 커밋·루트 README·차수 
 | [CXR-Privacy-Lab](https://github.com/PUVKID/CXR-Privacy-Lab) | [982ad67](https://github.com/PUVKID/CXR-Privacy-Lab/commit/982ad676af3a12931a099d0e47287a39b742bef0) | 1차, 2차, 3차, 4차, 5차, 6차, 7차, 8차, 9차, 10차 | 있음 |
 | [Drawing-Analysis-Project](https://github.com/PUVKID/Drawing-Analysis-Project) | [8cbbe1b](https://github.com/PUVKID/Drawing-Analysis-Project/commit/8cbbe1bcb4fff1699bc98f1cdcbbf264b51ba86e) | — | 있음 |
 | [ETF-Project](https://github.com/PUVKID/ETF-Project) | [6c813c5](https://github.com/PUVKID/ETF-Project/commit/6c813c59eaf384ad37f393268cf11e9f558aa7f3) | 1차, 2차, 3차, 4차, 5차, 6차, 7차, 최종 | 있음 |
-| [Face-CT-Transfer-Project](https://github.com/PUVKID/Face-CT-Transfer-Project) | [e165ab0](https://github.com/PUVKID/Face-CT-Transfer-Project/commit/e165ab06b1601fb9dbb42f195761d92fc112ac58) | — | 있음 |
+| [Face-Recognition-Benchmark-Project](https://github.com/PUVKID/Face-Recognition-Benchmark-Project) | [e165ab0](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/commit/e165ab06b1601fb9dbb42f195761d92fc112ac58) | — | 있음 |
 | [FlipRing-File-Converter-Project](https://github.com/PUVKID/FlipRing-File-Converter-Project) | [78c3c57](https://github.com/PUVKID/FlipRing-File-Converter-Project/commit/78c3c578f6d73491c4cdce262de943cc922167c6) | — | 있음 |
 | [Hole-It-Game-Project](https://github.com/PUVKID/Hole-It-Game-Project) | [0b6151c](https://github.com/PUVKID/Hole-It-Game-Project/commit/0b6151cddd959f18421e22602af4d8cee4fd14a0) | 1차, 2차, 3차, 4차, 5차, 6차, 7차, 8차, 9차 | 있음 |
 | [Illegal-Dumping-Detection-Project](https://github.com/PUVKID/Illegal-Dumping-Detection-Project) | [af8e0de](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/commit/af8e0deaf3a76a2ae6497057bd18b44fdd43dd21) | 1차, 2차, 5차, 6차, 7차, 8차, 9차, 10차, 11차, 12차, 13차, 14차, 최종 | 있음 |
diff --git a/docs/face-project-name.md b/docs/face-project-name.md
new file mode 100644
index 0000000..5d0799a
--- /dev/null
+++ b/docs/face-project-name.md
@@ -0,0 +1,14 @@
+# Face Recognition Benchmark Project
+
+| 구분 / Item | 변경 / Change |
+|---|---|
+| 이름 / Name | Face CT Transfer Project → Face Recognition Benchmark Project |
+| 완료 범위 / Completed scope | 얼굴 모델의 LFW 평가 / Face-model LFW evaluation |
+| 구분 / Boundary | 중단된 이전 AdaFace CT 실험과 새 모델의 CT 준비를 완료 결과와 구분 / Stopped earlier AdaFace CT experiments and new-model CT preparation remain distinct |
+| 기존 기록 / History | 원본 연구·실행 기록·커밋을 보존 / Original research, run records and commits preserved |
+| 예약 / Queue | 기존 UI 3차 예약을 이름 변경에 맞춰 재검토하는 동안 잠시 보류 / UI-revision-3 publication is temporarily held while its reservation is migrated to the new name |
+
+실험을 새로 실행하지 않았습니다. 이름 변경을 연구 성과로 계산하지 않습니다.
+No new scientific run is performed or claimed by this naming correction.
+
+[전체 변경 / Complete changes](face-project-name-full.md)
diff --git a/docs/queued-face-orbit.md b/docs/queued-face-orbit.md
index 1e0afa8..a199974 100644
--- a/docs/queued-face-orbit.md
+++ b/docs/queued-face-orbit.md
@@ -2,7 +2,7 @@
 
 | Project | Scope | Review branch |
 |---|---|---|
-| Face CT 1단계 3차 / Stage1 revision3 | Build204modules, Node19 and HTTP12; source/UI only, not GPU research completion. | [Source](https://github.com/PUVKID/Face-CT-Transfer-Project/tree/035c83b66e2f21c80b61682a570c8def5514bfde) |
+| Face Recognition Benchmark 1단계 3차 / Stage1 revision3 | Build204modules, Node19 and HTTP12; source/UI only, not GPU research completion. | [Source](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/tree/035c83b66e2f21c80b61682a570c8def5514bfde) |
 | Codex Orbit 42차 UI 소스 / Revision42 UI source | Historical41-based branch; current44 preserved. No installer, full-app or research-performance claim. | [Source](https://github.com/PUVKID/Codex-Orbit/tree/80ee3fcc805dcd2fac07d04cd350ccf67a6f4a91) |
 
 **2026-12-04 09:00 KST · retry10:00.** Existing allocations remain unchanged. Source preimages and payload hashes must match. Queue registration is not completed scheduled main publication. Original research and running apps remain untouched. No contribution-color guarantee.
diff --git a/docs/읽기안내/레벨1.md b/docs/읽기안내/레벨1.md
index b7ea646..ec9a47c 100644
--- a/docs/읽기안내/레벨1.md
+++ b/docs/읽기안내/레벨1.md
@@ -51,7 +51,7 @@ Arduino는 센서를 읽는 장치이고 Unity는 게임의 장면과 동작을
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A81.md)<br>**영상 분류·프라이버시** | **입력·특징 변환에 따른 폐 CT 분류 성능 비교.** 폐 CT 사진을 흐리게 하거나 작은 조각의 자리를 바꾼 뒤, 컴퓨터가 사진의 종류를 얼마나 구분하는지 비교합니다.<br>사진을 덜 알아보게 만드는 것과 분류를 잘하는 것은 별개의 문제입니다. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A81.md)<br>**영상 분류** | YOLO·ViT·CNN으로 카메라 모듈 정상·불량 분류. 카메라 부품의 사진을 보고 정상인지 불량인지 구분하는 여러 인공지능 방법을 비교한 논문입니다.<br>잘 맞히는 정도뿐 아니라 한 장을 처리하는 시간과 모델 크기도 함께 봅니다. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A81.md)<br>**얼굴 평가·전이학습** | **얼굴 벤치마크 평가와 폐 CT 분류 전이 연구.** 얼굴 이미지에서 얻은 모델 평가 경험을 폐 CT 사진 분류 연구와 연결한 프로젝트입니다.<br>실행 준비, 실행 중 관측, 학습이 끝난 결과를 구별해서 읽습니다. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A81.md)<br>**얼굴 평가·전이학습** | **얼굴 인식 모델 성능 평가 · 폐 CT 전이 준비.** 얼굴 이미지에서 얻은 모델 평가 경험을 폐 CT 사진 분류 연구와 연결한 프로젝트입니다.<br>실행 준비, 실행 중 관측, 학습이 끝난 결과를 구별해서 읽습니다. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A81.md)<br>**환자 재식별** | **흉부 X 선의 블러·모자이크와 재식별 성능 비교.** 가슴 엑스레이 사진을 흐리거나 모자이크로 바꾸어도 같은 사람의 사진인지 구별할 수 있는지 실험합니다.<br>병을 맞히는 분류와 사람을 다시 찾는 평가는 다릅니다. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A81.md)<br>**객체 검출** | YOLOv8n과 영상 필터로 작은 볼의 위치를 검출하고 배치·개수 규칙으로 정상·불량 판정. 사진에서 작은 볼의 위치를 찾고, 정해진 구역의 배치·개수 규칙으로 정상·불량을 판정하는 연구입니다.<br>사진을 다듬는 방법을 바꾸어 볼을 찾는 결과와 판정이 어떻게 달라지는지 비교합니다. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A81.md)<br>**객체 검출** | **보행 환경 데이터 통합과 8개 클래스 탐지.** 보행 중 만나는 여러 대상을 사진에서 찾는 프로젝트입니다.<br>서로 다른 자료의 대상 이름을 맞추고, 컴퓨터가 찾은 위치와 종류를 확인합니다. |
diff --git a/docs/읽기안내/레벨2.md b/docs/읽기안내/레벨2.md
index 3e8d2b6..2b1d518 100644
--- a/docs/읽기안내/레벨2.md
+++ b/docs/읽기안내/레벨2.md
@@ -51,7 +51,7 @@ Arduino는 센서를 읽는 장치이고 Unity는 게임의 장면과 동작을
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A82.md)<br>**영상 분류·프라이버시** | **입력·특징 변환에 따른 폐 CT 분류 성능 비교.** Gaussian Blur는 영상을 부드럽게 흐리고, 블록 재배열은 구역의 위치를 바꿉니다.<br>입력 영상 변환과 신경망 내부 특징 변환을 구분해 정확도와 프라이버시 지표의 의미를 읽습니다. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A82.md)<br>**영상 분류** | YOLO·ViT·CNN으로 카메라 모듈 정상·불량 분류. YOLO·ViT·CNN이 영상 정보를 다루는 방식과 정상·불량 분류의 차이를 살펴봅니다.<br>분류 품질, 처리 시간, 저장 크기는 서로 다른 비교 기준입니다. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A82.md)<br>**얼굴 평가·전이학습** | **얼굴 벤치마크 평가와 폐 CT 분류 전이 연구.** 얼굴 벤치마크 평가와 CT 전이학습은 입력과 목적이 다릅니다.<br>원본 이미지 수와 반복 사용한 입력 수가 결과에서 무엇을 뜻하는지 확인합니다. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A82.md)<br>**얼굴 평가·전이학습** | **얼굴 인식 모델 성능 평가 · 폐 CT 전이 준비.** 얼굴 벤치마크 평가와 CT 전이학습은 입력과 목적이 다릅니다.<br>원본 이미지 수와 반복 사용한 입력 수가 결과에서 무엇을 뜻하는지 확인합니다. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A82.md)<br>**환자 재식별** | **흉부 X 선의 블러·모자이크와 재식별 성능 비교.** 원본 영상의 변형 정도와 환자 재식별 성능을 함께 봅니다.<br>화면을 고친 차수와 실제 실험 조건을 바꾼 차수를 구분합니다. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A82.md)<br>**객체 검출** | YOLOv8n과 영상 필터로 작은 볼의 위치를 검출하고 배치·개수 규칙으로 정상·불량 판정. 분류는 사진의 종류를 고르고, 객체 검출은 위치까지 찾습니다. YOLOv8n과 영상 필터를 연결한 검 출 흐름을 단계별로 살펴봅니다. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A82.md)<br>**객체 검출** | **보행 환경 데이터 통합과 8개 클래스 탐지.** 데이터를 모으는 단계와 탐지 모델을 학습하는 단계가 어떻게 이어지는지 봅니다. 8개 클래스의 정의와 평가 데이터의 역할을 구분합니다. |
diff --git a/docs/읽기안내/레벨3.md b/docs/읽기안내/레벨3.md
index c977501..02637d4 100644
--- a/docs/읽기안내/레벨3.md
+++ b/docs/읽기안내/레벨3.md
@@ -51,7 +51,7 @@ Arduino는 센서를 읽는 장치이고 Unity는 게임의 장면과 동작을
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A83.md)<br>**영상 분류·프라이버시** | **입력·특징 변환에 따른 폐 CT 분류 성능 비교.** EfficientNetV2-S 하계 연구, ResNet50 후속 원고, 특징맵 블러 코드를 나누어 입력·학습·평가·출력 파일을 확인합니다.<br>공개 자료와 별도 준비가 필요한 의료 데이터의 경계를 확인합니다. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A83.md)<br>**영상 분류** | YOLO·ViT·CNN으로 카메라 모듈 정상·불량 분류. 원고 PDF와 비교 표·그래프를 먼저 대조합니다.<br>이 저장소는 논문 중심 자료이며, 제공되지 않은 학습 코드나 외부 테스트 결과를 실행 가능한 자료로 보지 않습니다. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A83.md)<br>**얼굴 평가·전이학습** | **얼굴 벤치마크 평가와 폐 CT 분류 전이 연구.** 실행 환경·입력·재시작 기록을 따라 실제 진행 상태를 확인합니다.<br>실패 뒤 준비한 설정과 재시작 후의 학습 관측을 나누어 비교합니다. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A83.md)<br>**얼굴 평가·전이학습** | **얼굴 인식 모델 성능 평가 · 폐 CT 전이 준비.** 실행 환경·입력·재시작 기록을 따라 실제 진행 상태를 확인합니다.<br>실패 뒤 준비한 설정과 재시작 후의 학습 관측을 나누어 비교합니다. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A83.md)<br>**환자 재식별** | **흉부 X 선의 블러·모자이크와 재식별 성능 비교.** 데이터 준비·실험 조건·평가 출력·중단 기록을 순서대로 확인합니다.<br>대시보드 표시와 학습 진행 기록이 같은 실행을 가리키는지 대조합니다. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A83.md)<br>**객체 검출** | YOLOv8n과 영상 필터로 작은 볼의 위치를 검출하고 배치·개수 규칙으로 정상·불량 판정. 실험별 입력·필터·학습·결과 파일을 연결해 같은 조건끼리 비교합니다.<br>원고·발표자료와 실제 보관된 실행 결과를 구분합니다. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A83.md)<br>**객체 검출** | **보행 환경 데이터 통합과 8개 클래스 탐지.** 입력 자료·클래스 매핑·학습 설정·평가 출력을 따라 실험을 확인합니다.<br>테스트 결과를 참고해 설정을 고른 기록은 별도 한계와 함께 읽습니다. |
diff --git a/docs/읽기안내/레벨4.md b/docs/읽기안내/레벨4.md
index e1378e1..92c89e6 100644
--- a/docs/읽기안내/레벨4.md
+++ b/docs/읽기안내/레벨4.md
@@ -51,7 +51,7 @@ Arduino는 센서를 읽는 장치이고 Unity는 게임의 장면과 동작을
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md)<br>**영상 분류·프라이버시** | **입력·특징 변환에 따른 폐 CT 분류 성능 비교.** 입력 변환과 edge/cloud 분리·pool1_pool 특징 블러의 차이를 추적합니다.<br>데이터 분할, 결과 재사용 분기, 복원 평가와 미완성·대체 실행 경로가 해석에 미치는 영향을 확인합니다. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md)<br>**영상 분류** | YOLO·ViT·CNN으로 카메라 모듈 정상·불량 분류. 모델별 F1·시간·크기를 같은 표에서 읽고 본문·그래프·표의 수치 차이를 확인합니다.<br>제조 현장 적용과 원고의 분류 실험이 요구하는 검증 범위를 나눕니다. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md)<br>**얼굴 평가·전이학습** | **얼굴 벤치마크 평가와 폐 CT 분류 전이 연구.** 데이터 로더·전이학습·장치 선택·재시작 경계를 추적합니다.<br>반복 입력의 분모와 독립 표본 수가 혼동되지 않도록 집계 근거를 확인합니다. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md)<br>**얼굴 평가·전이학습** | **얼굴 인식 모델 성능 평가 · 폐 CT 전이 준비.** 데이터 로더·전이학습·장치 선택·재시작 경계를 추적합니다.<br>반복 입력의 분모와 독립 표본 수가 혼동되지 않도록 집계 근거를 확인합니다. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md)<br>**환자 재식별** | **흉부 X 선의 블러·모자이크와 재식별 성능 비교.** 환자 구분, 변형 좌표, 집계 분모와 대시보드 연결을 살펴봅니다. CUDA 중단과 화면 수정이 실험 결과의 재사용 가능성에 주는 영향을 확인합니다. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md)<br>**객체 검출** | YOLOv8n과 영상 필터로 작은 볼의 위치를 검출하고 배치·개수 규칙으로 정상·불량 판정. 영상 전처리와 작은 객체 검출의 연결, 조건별 출력 경로와 설정 차이를 추적합니다.<br>전처리 효과와 데이터·학습 조건의 효과를 혼동하지 않습니다. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A84.md)<br>**객체 검출** | **보행 환경 데이터 통합과 8개 클래스 탐지.** 여러 데이터 원천의 라벨 통합, 클래스 매핑, 학습과 평가 선택을 추적합니다.<br>서로 다른 데이터의 품질과 테스트 기반 선택이 해석에 주는 영향을 확인합니다. |
diff --git a/docs/읽기안내/레벨5.md b/docs/읽기안내/레벨5.md
index deae4db..f87867b 100644
--- a/docs/읽기안내/레벨5.md
+++ b/docs/읽기안내/레벨5.md
@@ -51,7 +51,7 @@ Arduino는 센서를 읽는 장치이고 Unity는 게임의 장면과 동작을
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md)<br>**영상 분류·프라이버시** | **입력·특징 변환에 따른 폐 CT 분류 성능 비교.** 영상 단위 분할의 한계, 의사 라벨, MS-SSIM 기반 Privacy Score와 공격 성공률의 구분을 검토합니다.<br>원고 보고값과 후속 코드·차수별 실측을 같은 결과로 합산하지 않습니다. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md)<br>**영상 분류** | YOLO·ViT·CNN으로 카메라 모듈 정상·불량 분류. 원고의 지표 정의와 표·본문·그림의 불일치를 원문에서 검토합니다.<br>외부 테스트·생산라인 검증의 부재를 포함해 성능 주장의 적용 범위를 판단합니다. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md)<br>**얼굴 평가·전이학습** | **얼굴 벤치마크 평가와 폐 CT 분류 전이 연구.** 서로 다른 도메인 평가를 하나의 성능으로 일반화하지 않고 분할·표본 독립성·실패 시점·재시작 관측을 검토합니다.<br>완료되지 않은 실행에서 최종 성능을 추정하지 않습니다. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md)<br>**얼굴 평가·전이학습** | **얼굴 인식 모델 성능 평가 · 폐 CT 전이 준비.** 서로 다른 도메인 평가를 하나의 성능으로 일반화하지 않고 분할·표본 독립성·실패 시점·재시작 관측을 검토합니다.<br>완료되지 않은 실행에서 최종 성능을 추정하지 않습니다. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md)<br>**환자 재식별** | **흉부 X 선의 블러·모자이크와 재식별 성능 비교.** 재식별 평가의 독립성·분할·변형 프로토콜과 실제 실행 증거를 검토합니다.<br>실험 차수와 화면 차수의 차이를 유지하고 확인하지 않은 일반화 성능을 주장하지 않습니다. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md)<br>**객체 검출** | YOLOv8n과 영상 필터로 작은 볼의 위치를 검출하고 배치·개수 규칙으로 정상·불량 판정. 분할·반복 실험·평가 임계값·필터 조합별 관측 근거를 확인합니다.<br>논문 보고와 개별 실행 산출물의 대응을 검토하고 근거 없는 조건 간 우열을 만들지 않습니다. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/%EC%9D%BD%EA%B8%B0%EC%95%88%EB%82%B4/%EB%A0%88%EB%B2%A85.md)<br>**객체 검출** | **보행 환경 데이터 통합과 8개 클래스 탐지.** 데이터 원천·클래스 정의·분할·테스트 선택의 독립성을 검토합니다.<br>보고된 검출 지표와 실제 현장 안전성을 동일한 증거로 취급하지 않습니다. |
diff --git a/en/README.md b/en/README.md
index 2255bc4..f422ed6 100644
--- a/en/README.md
+++ b/en/README.md
@@ -126,8 +126,8 @@ Check whether manuscript claims, public code, and actual observations describe t
 <td align="left">Image classification<br>Classify camera modules as normal or defective using YOLO, ViT, and CNN</td>
 </tr>
 <tr>
-<td align="left"><a href="https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/en/README.md">Face CT Transfer Project</a><a id="face-ct-transfer-project"></a></td>
-<td align="left">Face evaluation and transfer learning<br>Face benchmark evaluation and transfer research for lung CT classification</td>
+<td align="left"><a href="https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/en/README.md">Face Recognition Benchmark Project</a><a id="face-recognition-benchmark-project"></a></td>
+<td align="left">Face evaluation and transfer learning<br>Face benchmark evaluation and preparation for lung CT classification transfer</td>
 </tr>
 <tr>
 <td align="left"><a href="https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/en/README.md">CXR Privacy Lab</a><a id="cxr-privacy-lab"></a></td>
diff --git a/en/docs/daily.md b/en/docs/daily.md
index 234fe41..05291f5 100644
--- a/en/docs/daily.md
+++ b/en/docs/daily.md
@@ -19,7 +19,7 @@ GitHub Actions checks public repository heads, root README files and root revisi
 | [CXR-Privacy-Lab](https://github.com/PUVKID/CXR-Privacy-Lab) | [982ad67](https://github.com/PUVKID/CXR-Privacy-Lab/commit/982ad676af3a12931a099d0e47287a39b742bef0) | 1차, 2차, 3차, 4차, 5차, 6차, 7차, 8차, 9차, 10차 | Present |
 | [Drawing-Analysis-Project](https://github.com/PUVKID/Drawing-Analysis-Project) | [8cbbe1b](https://github.com/PUVKID/Drawing-Analysis-Project/commit/8cbbe1bcb4fff1699bc98f1cdcbbf264b51ba86e) | — | Present |
 | [ETF-Project](https://github.com/PUVKID/ETF-Project) | [6c813c5](https://github.com/PUVKID/ETF-Project/commit/6c813c59eaf384ad37f393268cf11e9f558aa7f3) | 1차, 2차, 3차, 4차, 5차, 6차, 7차, 최종 | Present |
-| [Face-CT-Transfer-Project](https://github.com/PUVKID/Face-CT-Transfer-Project) | [e165ab0](https://github.com/PUVKID/Face-CT-Transfer-Project/commit/e165ab06b1601fb9dbb42f195761d92fc112ac58) | — | Present |
+| [Face-Recognition-Benchmark-Project](https://github.com/PUVKID/Face-Recognition-Benchmark-Project) | [e165ab0](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/commit/e165ab06b1601fb9dbb42f195761d92fc112ac58) | — | Present |
 | [FlipRing-File-Converter-Project](https://github.com/PUVKID/FlipRing-File-Converter-Project) | [78c3c57](https://github.com/PUVKID/FlipRing-File-Converter-Project/commit/78c3c578f6d73491c4cdce262de943cc922167c6) | — | Present |
 | [Hole-It-Game-Project](https://github.com/PUVKID/Hole-It-Game-Project) | [0b6151c](https://github.com/PUVKID/Hole-It-Game-Project/commit/0b6151cddd959f18421e22602af4d8cee4fd14a0) | 1차, 2차, 3차, 4차, 5차, 6차, 7차, 8차, 9차 | Present |
 | [Illegal-Dumping-Detection-Project](https://github.com/PUVKID/Illegal-Dumping-Detection-Project) | [af8e0de](https://github.com/PUVKID/Illegal-Dumping-Detection-Project/commit/af8e0deaf3a76a2ae6497057bd18b44fdd43dd21) | 1차, 2차, 5차, 6차, 7차, 8차, 9차, 10차, 11차, 12차, 13차, 14차, 최종 | Present |
diff --git a/en/docs/읽기안내/레벨1.md b/en/docs/읽기안내/레벨1.md
index 8978cf0..deaefdc 100644
--- a/en/docs/읽기안내/레벨1.md
+++ b/en/docs/읽기안내/레벨1.md
@@ -38,7 +38,7 @@ This field helps computers distinguish **types, locations, and whether images sh
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/읽기안내/레벨1.md) (Korean source)<br>**Image classification and privacy** | **Compare lung CT classification under input and feature transformations.** Blur CT images or rearrange small blocks, then compare how well a computer distinguishes their types.<br>Making images less recognizable and classifying them well are separate problems. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/읽기안내/레벨1.md) (Korean source)<br>**Image classification** | Compare YOLO, ViT, and CNN approaches to classifying camera modules as normal or defective.<br>Compare processing time per image and model size as well as classification quality. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/읽기안내/레벨1.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face benchmark evaluation and transfer research for lung CT classification.** This connects experience evaluating face-image models with lung CT classification research.<br>Distinguish execution preparation, observations during execution, and completed training results. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/읽기안내/레벨1.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face benchmark evaluation and preparation for lung CT classification transfer.** This connects experience evaluating face-image models with lung CT classification research.<br>Distinguish execution preparation, observations during execution, and completed training results. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/읽기안내/레벨1.md) (Korean source)<br>**Patient re-identification** | **Compare chest X-ray blur and mosaic transformations and re-identification performance.** The experiment asks whether images can still be recognized as belonging to the same person after blurring or mosaicing.<br>Disease classification differs from patient re-identification. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/읽기안내/레벨1.md) (Korean source)<br>**Object detection** | Locate small balls using YOLOv8n and image filters, then judge normal versus defective using layout and count rules in specified regions.<br>Compare how image processing changes ball detection and the resulting judgment. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/읽기안내/레벨1.md) (Korean source)<br>**Object detection** | **Integrate pedestrian-environment data and detect eight classes.** Locate objects encountered while walking, align object names across datasets, and check predicted locations and classes. |
diff --git a/en/docs/읽기안내/레벨2.md b/en/docs/읽기안내/레벨2.md
index 2974d1a..568e36d 100644
--- a/en/docs/읽기안내/레벨2.md
+++ b/en/docs/읽기안내/레벨2.md
@@ -38,7 +38,7 @@ Computers distinguish **types, locations, and whether images show the same perso
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/읽기안내/레벨2.md) (Korean source)<br>**Image classification and privacy** | **Compare lung CT classification under input and feature transformations.** Gaussian blur smooths an image; block rearrangement changes region positions.<br>Distinguish transformations of input images from transformations of internal neural-network features when interpreting accuracy and privacy metrics. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/읽기안내/레벨2.md) (Korean source)<br>**Image classification** | Compare YOLO, ViT, and CNN for normal/defective camera modules, including how they handle images.<br>Classification quality, processing time, and storage size are distinct criteria. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/읽기안내/레벨2.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face benchmark evaluation and lung CT transfer research.** The two have different inputs and aims.<br>Check what the number of original images and the number of repeated inputs mean in results. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/읽기안내/레벨2.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face recognition model evaluation; lung CT transfer preparation.** The two have different inputs and aims.<br>Check what the number of original images and the number of repeated inputs mean in results. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/읽기안내/레벨2.md) (Korean source)<br>**Patient re-identification** | **Compare chest X-ray blur and mosaic transformations and re-identification performance.** Examine transformation strength together with re-identification performance.<br>Distinguish interface revisions from revisions that changed experimental conditions. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/읽기안내/레벨2.md) (Korean source)<br>**Object detection** | YOLOv8n and image filters locate small balls; layout and count rules determine normal versus defective. Classification selects an image category, while detection also locates objects. Follow the detection pipeline step by step. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/읽기안내/레벨2.md) (Korean source)<br>**Object detection** | **Integrate pedestrian-environment data and detect eight classes.** Follow the connection from data collection to detector training. Distinguish the eight class definitions from the role of evaluation data. |
diff --git a/en/docs/읽기안내/레벨3.md b/en/docs/읽기안내/레벨3.md
index 9729187..a5e2a13 100644
--- a/en/docs/읽기안내/레벨3.md
+++ b/en/docs/읽기안내/레벨3.md
@@ -38,7 +38,7 @@ Computers distinguish **types, locations, and whether images show the same perso
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/읽기안내/레벨3.md) (Korean source)<br>**Image classification and privacy** | **Compare lung CT classification under input and feature transformations.** Separately examine the EfficientNetV2-S summer research, subsequent ResNet50 manuscript, and feature-map blur code, including inputs, training, evaluation, and output files.<br>Distinguish public material from medical data requiring separate preparation. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/읽기안내/레벨3.md) (Korean source)<br>**Image classification** | Compare YOLO, ViT, and CNN for normal/defective camera modules. First compare the manuscript PDF, comparison tables, and graphs.<br>This is a paper-focused repository: unavailable training code and external test results are not executable resources. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/읽기안내/레벨3.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face benchmark evaluation and lung CT transfer research.** Follow the environment, inputs, and restart records to establish actual progress.<br>Distinguish settings prepared after a failure from training observations after restarting. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/읽기안내/레벨3.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face recognition model evaluation; lung CT transfer preparation.** Follow the environment, inputs, and restart records to establish actual progress.<br>Distinguish settings prepared after a failure from training observations after restarting. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/읽기안내/레벨3.md) (Korean source)<br>**Patient re-identification** | **Compare chest X-ray blur and mosaic transformations and re-identification performance.** Check data preparation, conditions, evaluation outputs, and interruption records in order.<br>Verify that dashboard displays and training records refer to the same run. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/읽기안내/레벨3.md) (Korean source)<br>**Object detection** | YOLOv8n and image filters locate small balls; layout and count rules determine normal versus defective. Link each experiment's inputs, filters, training, and result files and compare matching conditions.<br>Distinguish manuscripts and presentation material from actually retained run results. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/읽기안내/레벨3.md) (Korean source)<br>**Object detection** | **Integrate pedestrian-environment data and detect eight classes.** Follow input data, class mapping, training settings, and evaluation outputs.<br>Read records of settings selected using test results with their separate limitation. |
diff --git a/en/docs/읽기안내/레벨4.md b/en/docs/읽기안내/레벨4.md
index eb76c85..fdcee0a 100644
--- a/en/docs/읽기안내/레벨4.md
+++ b/en/docs/읽기안내/레벨4.md
@@ -38,7 +38,7 @@ Computers distinguish **types, locations, and whether images show the same perso
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/읽기안내/레벨4.md) (Korean source)<br>**Image classification and privacy** | **Compare lung CT classification under input and feature transformations.** Trace input transformations versus edge/cloud splitting and `pool1_pool` feature blur.<br>Consider how data splitting, result-reuse branches, reconstruction evaluation, and incomplete or alternative execution paths affect interpretation. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/읽기안내/레벨4.md) (Korean source)<br>**Image classification** | Compare YOLO, ViT, and CNN for normal/defective camera modules. Read model F1, time, and size together and examine discrepancies between text, graphs, and tables.<br>Distinguish validation for manufacturing deployment from the manuscript's classification experiment. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/읽기안내/레벨4.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face benchmark evaluation and lung CT transfer research.** Trace data loaders, transfer learning, device selection, and restart boundaries.<br>Check aggregation evidence so repeated-input denominators are not confused with independent sample counts. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/읽기안내/레벨4.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face recognition model evaluation; lung CT transfer preparation.** Trace data loaders, transfer learning, device selection, and restart boundaries.<br>Check aggregation evidence so repeated-input denominators are not confused with independent sample counts. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/읽기안내/레벨4.md) (Korean source)<br>**Patient re-identification** | **Compare chest X-ray blur and mosaic transformations and re-identification performance.** Examine patient separation, transformation coordinates, denominators, and dashboard connections. Consider the effect of CUDA interruption and interface changes on result reuse. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/읽기안내/레벨4.md) (Korean source)<br>**Object detection** | YOLOv8n and image filters locate small balls; layout and count rules determine normal versus defective. Trace preprocessing, small-object detection, condition-specific output paths, and settings.<br>Do not confuse preprocessing effects with data or training-condition effects. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/읽기안내/레벨4.md) (Korean source)<br>**Object detection** | **Integrate pedestrian-environment data and detect eight classes.** Trace labels across sources, class mapping, and training/evaluation choices.<br>Consider differences in data quality and the interpretive effect of test-based selection. |
diff --git a/en/docs/읽기안내/레벨5.md b/en/docs/읽기안내/레벨5.md
index a86c407..7ffc6f7 100644
--- a/en/docs/읽기안내/레벨5.md
+++ b/en/docs/읽기안내/레벨5.md
@@ -38,7 +38,7 @@ Computers distinguish **types, locations, and whether images show the same perso
 | --- | --- |
 | <a id="lung-ct-privacy-project"></a>[**Lung CT Privacy Project**](https://github.com/PUVKID/Lung-CT-Privacy-Project/blob/main/docs/읽기안내/레벨5.md) (Korean source)<br>**Image classification and privacy** | **Compare lung CT classification under input and feature transformations.** Review image-level split limitations, pseudo-labels, and the distinction between MS-SSIM-based Privacy Score and attack success rate.<br>Do not aggregate manuscript-reported values with later code or revision-specific observations as one result. |
 | <a id="camera-module-anomaly-project"></a>[Camera Module Anomaly Project](https://github.com/PUVKID/Camera-Module-Anomaly-Project/blob/main/docs/읽기안내/레벨5.md) (Korean source)<br>**Image classification** | Compare YOLO, ViT, and CNN for normal/defective camera modules. Review metric definitions and inconsistencies between tables, text, and figures in the manuscript.<br>Assess the scope of performance claims, including the absence of external testing and production-line validation. |
-| <a id="face-ct-transfer-project"></a>[**Face CT Transfer Project**](https://github.com/PUVKID/Face-CT-Transfer-Project/blob/main/docs/읽기안내/레벨5.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face benchmark evaluation and lung CT transfer research.** Review splits, sample independence, failure timing, and restart observations without generalizing evaluations across domains into one performance figure.<br>Do not infer final performance from an unfinished run. |
+| <a id="face-recognition-benchmark-project"></a>[**Face Recognition Benchmark Project**](https://github.com/PUVKID/Face-Recognition-Benchmark-Project/blob/main/docs/읽기안내/레벨5.md) (Korean source)<br>**Face evaluation and transfer learning** | **Face recognition model evaluation; lung CT transfer preparation.** Review splits, sample independence, failure timing, and restart observations without generalizing evaluations across domains into one performance figure.<br>Do not infer final performance from an unfinished run. |
 | <a id="cxr-privacy-lab"></a>[**CXR Privacy Lab**](https://github.com/PUVKID/CXR-Privacy-Lab/blob/main/docs/읽기안내/레벨5.md) (Korean source)<br>**Patient re-identification** | **Compare chest X-ray blur and mosaic transformations and re-identification performance.** Review evaluation independence, splits, transformation protocol, and actual execution evidence.<br>Distinguish experimental revisions from interface revisions and do not claim unverified generalization. |
 | <a id="ball-defect-detection-project"></a>[Ball Defect Detection Project](https://github.com/PUVKID/Ball-Defect-Detection-Project/blob/main/docs/읽기안내/레벨5.md) (Korean source)<br>**Object detection** | YOLOv8n and image filters locate small balls; layout and count rules determine normal versus defective. Check splits, repeated experiments, evaluation thresholds, and evidence for each filter combination.<br>Compare paper reports with individual run outputs without inventing unsupported rankings between conditions. |
 | <a id="safewalk-project"></a>[**SafeWalk Project**](https://github.com/PUVKID/SafeWalk-Object-Detection-Project/blob/main/docs/읽기안내/레벨5.md) (Korean source)<br>**Object detection** | **Integrate pedestrian-environment data and detect eight classes.** Review data sources, class definitions, splits, and independence of test selection.<br>Do not treat reported detection metrics as equivalent evidence of real-world safety. |
~~~~~
