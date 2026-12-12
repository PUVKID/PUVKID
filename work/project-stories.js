const projectStories = {
 'Lung-CT-Privacy-Project': ['compare',[['폐 CT','Lung CT'],['블러 · 블록 재배열','Blur · Block'],['분류 · 유사도','Accuracy · Similarity']],[['98.17%','연구 2 원본 정확도','Study 2 baseline accuracy'],['98.17%','Block256 + σ0 정확도','Block256 + σ0 accuracy'],['49.65','같은 조건의 Privacy Score','Privacy Score in that condition']],'docs/RESEARCH_STAGES.md'],
 'Codex-Orbit': ['loop',[['Codex 관측 기록','Codex observations'],['잔량·모델 상태','Usage and model state'],['Windows HUD','Windows HUD']],[['133','37차 날짜별 회전 대상','Calendar animations checked in round 37'],['8','37차 도시 행사 형상','City-event shapes checked in round 37']]],
 'Ball-Defect-Detection-Project': ['compare',[['제조 영상','Inspection images'],['원본 · 감마 필터','Baseline · Gamma'],['YOLOv8n 검출','YOLOv8n detection']],[['96.53%','원본 mAP50–95 · 단일 실행','Baseline mAP50–95 · one run'],['96.70%','감마 mAP50–95 · 단일 실행','Gamma mAP50–95 · one run']]],
 'Indoor-Air-Monitor-Project': ['pipeline',[['온습도·공기질 센서','Air-quality sensors'],['Arduino · LCD','Arduino · LCD'],['Python CSV 기록','Python CSV logging']],[['7','CSV 센서 열','Sensor columns in CSV'],['≈1 s','시리얼 기록 간격','Serial logging interval'],['≈3 s','LCD 화면 전환','LCD display interval']]],
 'CXR-Privacy-Lab': ['compare',[['흉부 X선','Chest radiographs'],['블러 · 픽셀화','Blur · Pixelation'],['재식별 결과 비교','Re-identification comparison']],[['2','비교하는 영상 변환','Image transformations compared']]],
 'Camera-Module-Gap-Detection-Project': ['measure',[['카메라 모듈 영상','Camera module images'],['정렬 · 관심 영역 필터','Alignment · ROI filters'],['갭 폭 측정','Gap measurement']],[['−28.6%','갭 편차 · 원고 보고','Gap variation · manuscript'],['3.9% → 1.2%','누락률 · 원고 보고','Missing rate · manuscript'],['6.8% → 2.5%','이상치율 · 원고 보고','Outlier rate · manuscript']]],
 'Camera-Module-Anomaly-Project': ['compare',[['카메라 모듈 영상','Camera module images'],['CNN · ViT · YOLOv8','CNN · ViT · YOLOv8'],['정상 · 불량','Pass · Defect']],[['0.943 · 22 ms','CNN 정확도 · 처리시간','CNN accuracy · latency'],['0.958 · 28 ms','ViT 정확도 · 처리시간','ViT accuracy · latency'],['0.972 · 12 ms','YOLOv8 정확도 · 처리시간','YOLOv8 accuracy · latency']]],
 'SafeWalk-Object-Detection-Project': ['track',[['보행 영상 데이터셋','Pedestrian-scene datasets'],['라벨 통합 · YOLO','Label mapping · YOLO'],['보행 환경 객체','Pedestrian-scene detections']],[['8','탐지 클래스','Detection classes'],['74% · 21%','강제 테스트 배정 후 학습·검증 비율','Train · validation after test holdout']]],
 'Illegal-Dumping-Detection-Project': ['track',[['사람 · 물체 추적','Person and object tracks'],['정지 · 이탈 확인','Stationary · departure'],['검토 이벤트','Events for review']],[['63.52%','이벤트 F1','Event F1'],['61.36%','이벤트 정밀도','Event precision'],['65.83%','이벤트 재현율','Event recall']]],
 'Art-Therapy-Dialogue-Project': ['branch',[['그림 속 객체','Objects in drawings'],['대화 프롬프트','Dialogue prompts'],['응답 평가','Response evaluation']],[['33','합성 이미지 클래스','Synthetic image classes'],['330,000','원고에 기술된 합성 이미지','Synthetic images described']]],
 'Drawing-Analysis-Project': ['pipeline',[['그림 입력','Drawing input'],['객체 검출 · 대화','Detection · dialogue'],['PDF 분석 기록','PDF report']],[['33','단일 객체 생성 클래스','Single-object generation classes'],['10,000','클래스별·분할별 생성 설정','Images per class and split, configured']]],
 'Rating-Aware-Recommendation-Project': ['branch',[['사용자 평점','User ratings'],['그래프 필터','Graph filter'],['추천 순위','Recommendation ranking']],[['4','2차 원고의 평가 데이터셋','Evaluation datasets in revision 2'],['5 · 10','평가 추천 개수 K','Evaluation cutoffs K']]],
 'ADHD-Play-Therapy-Project': ['branch',[['기존 놀이 사례','Recorded play cases'],['유사 사례 검색','Similar-case retrieval'],['놀이 활동 추천','Play-activity recommendation']],[],'docs/versions/final-paper.md'],
 'Consumer-Response-Transfer-Project': ['compare',[['국가별 응답','Responses by country'],['전이 · 기준 모델','Transfer · baselines'],['외부 예측 비교','Cross-country evaluation']],[['72','1차 파일럿 전체 적합','Total fits in the round 1 pilot'],['1,140','4차 순열 대조 적합','Permutation fits in round 4']]],
 'Pokemon-Brand-Analysis-Project': ['branch',[['리뷰 · SNS 댓글','Reviews and comments'],['감성 · 주제 분류','Sentiment and topics'],['국가별 비교','Country comparisons']],[['3','2차 비교 국가','Countries compared in round 2'],['10','조건·국가별 그래프','Condition and country plots']]],
 'FlipRing-File-Converter-Project': ['loop',[['파일 드롭','File drop'],['원형 메뉴 · 변환','Radial menu · conversion'],['변환 파일 · PDF','Converted files · PDF']],[['249','문서에 기록된 회귀 검사','Regression checks documented'],['626','설치 제품 대조 파일','Installed files cross-checked']]],
 'PXE-Touch-Macro-Project': ['loop',[['Android 화면','Android screen'],['OCR · 조건 판정','OCR · rules'],['터치 · 스크롤','Taps · scrolling']],[['10.2 s → 9.1 s','Android 12 전용 환경, OCR 터치 15회 × 5구간 평균','Android 12 test environment, 15 OCR taps × 5 spans']]],
 'AstryxThemeEngine': ['branch',[['HEX 색상 · 테마','HEX colors and themes'],['Rust 토큰 처리','Rust token processing'],['UI 리소스 출력','UI resource exports']],[['6','Windows release/test 환경의 단위 검사 통과','Unit checks passed in the Windows release/test environment']]],
 'Hole-It-Game-Project': ['loop',[['이동 · 흡수','Move and absorb'],['크기 · 조작 변화','Size and control'],['다음 목표','Next goal']],[['31','누적 출석 주기 · 게임 설정','Cumulative attendance cycle · game setting'],['1,800 s','하트 회복 간격 · 게임 설정','Heart recovery interval · game setting']]],
 'Balance-Compass-Project': ['pipeline',[['분석 입력','Analysis inputs'],['변환 · 계산','Transform and compute'],['대시보드 검증','Dashboard verification']],[['184 → 188','11차 초기 vs 수리 후 회귀 검사','Round 11 regression checks before / after fix']]],
 'ETF-Project': ['compare',[['ETF 시계열','ETF time series'],['추가 학습 · 무변화','Fine-tuning · no change'],['MAPE · 모의 운용','MAPE · paper simulation']],[['0.7643%','초기 20단계 시험 · 추가 학습 MAPE','Initial 20-step test · fine-tuned MAPE'],['0.7550%','같은 시험 · 무변화 MAPE','Same test · no-change MAPE']]],
 'Upbit-Paper-Trading-Project': ['measure',[['시장 시계열','Market time series'],['방향 예측','Direction forecasts'],['모의 체결 · 평가','Simulated orders and evaluation']],[['49.136767%','TimesFM2.5 검증 가중 방향 일치율','TimesFM2.5 weighted validation direction agreement'],['28,150','같은 실험 검증 표본','Validation examples in that run']]],
 'Lung-CT-Study-1-Archive': ['pipeline',[['초기 폐 CT 실험','Early lung CT experiment'],['EfficientNetV2-S','EfficientNetV2-S'],['통합 연구 1','Study 1 in consolidated project']],[]],
 'PUVKID': ['branch',[['연구·개발 프로젝트','Research and software'],['차수별 기록','Revision records'],['읽기 수준','Reading levels']],[]],
};

const storyComparisons = {
 'Lung-CT-Privacy-Project':[['연구 2 정확도','Study 2 accuracy'],100,[['원본','Baseline',98.17],['Block256 + σ0','Block256 + σ0',98.17]],'%'],
 'Ball-Defect-Detection-Project':[['단일 실행 mAP50–95','One-run mAP50–95'],100,[['원본','Baseline',96.53],['감마','Gamma',96.7]],'%'],
 'Camera-Module-Gap-Detection-Project':[['누락률 · 필터 적용 전후','Missing rate before and after filtering'],5,[['적용 전','Before',3.9],['적용 후','After',1.2]],'%'],
 'Camera-Module-Anomaly-Project':[['모델별 처리시간','Latency by model'],30,[['CNN','CNN',22],['ViT','ViT',28],['YOLOv8','YOLOv8',12]],' ms'],
 'Illegal-Dumping-Detection-Project':[['이벤트 검출 평가','Event detection metrics'],100,[['정밀도','Precision',61.36],['재현율','Recall',65.83],['F1','F1',63.52]],'%'],
 'PXE-Touch-Macro-Project':[['Android 12 전용 환경의 OCR 터치 시간','OCR tap timing in the Android 12 test environment'],12,[['변경 전','Before',10.2],['변경 후','After',9.1]],' s'],
 'Balance-Compass-Project':[['11차 회귀 검사 통과','Round 11 regression checks passed'],200,[['수리 전','Before fixes',184],['수리 후','After fixes',188]],''],
 'ETF-Project':[['초기 20단계 시험 MAPE','MAPE in the initial 20-step test'],1,[['추가 학습','Fine-tuned',.7643],['무변화 예측','No change',.755]],'%'],
};

function storyComparison(projectId) {
 const chart=storyComparisons[projectId];
 if(!chart)return '';
 const [[ko,en],max,rows,unit]=chart;
 return '<figure class="story-chart"><figcaption>'+esc(t(ko,en))+'</figcaption><ul>'+
  rows.map(([koLabel,enLabel,value])=>'<li><b>'+esc(t(koLabel,enLabel))+'</b><meter min="0" max="'+max+'" value="'+value+'" aria-label="'+esc(t(koLabel,enLabel))+'"></meter><span>'+value+esc(unit)+'</span></li>').join('')+
  '</ul></figure>';
}

const projectEpisodes = {
 "Lung-CT-Privacy-Project": [
  [
   "폐 CT의 일부 구조를 가린 뒤에도 분류 성능을 유지할 수 있는지 살폈습니다.",
   "Could a lung CT classifier still work after some structures in the image were obscured?"
  ],
  [
   "첫 연구에서는 EfficientNetV2-S로 블러와 블록 재배열을 각각 비교했습니다. ResNet50 후속 연구에서는 두 변환의 조합을 살폈고, 별도 실험에서는 변환 위치를 중간 특징으로 옮겼습니다.",
   "The EfficientNetV2-S study compared blur and block shuffling separately. The ResNet50 study tested combinations, and a later experiment moved the transformation to intermediate features."
  ],
  [
   "연구 2에서는 정확도를 유지한 조건에서도 구조 유사도가 달라졌습니다. 분류 성능과 유사도 점수를 함께 읽고, 블러 강도별 비교는 12차 기록에서 확인할 수 있습니다.",
   "In Study 2, structural similarity changed even when accuracy held steady. Read the two measures together, and see round 12 for the blur-strength comparison."
  ]
 ],
 "Codex-Orbit": [
  [
   "Codex를 쓰는 동안 작업 상태와 사용량을 다른 창을 열지 않고 확인하고 싶었습니다.",
   "I wanted to check Codex activity and usage without switching windows."
  ],
  [
   "관측한 세션과 모델 상태를 Windows HUD로 보내고, 상태 변화와 알림을 차수별로 다듬었습니다.",
   "The Windows HUD shows observed sessions and model state. Subsequent rounds refine how it displays state changes and delivers alerts."
  ],
  [
   "차수별 기록에는 화면 동작과 확인 조건이 함께 있습니다. 아래 수치는 37차 달력과 행사 그래픽을 검증한 범위입니다.",
   "The revision notes pair observed behavior with test conditions. The figures below cover the calendar and event graphics checked in round 37."
  ]
 ],
 "Ball-Defect-Detection-Project": [
  [
   "제조 영상에서 아주 작은 볼 결함을 찾을 때 입력 보정이 도움이 되는지 살폈습니다.",
   "This experiment asks whether input correction helps a detector find small ball defects in manufacturing images."
  ],
  [
   "원본과 감마 보정 이미지를 YOLOv8n으로 비교하고, 검출 위치의 중심을 평가하는 기준도 따로 살폈습니다.",
   "I compared original and gamma-corrected images with YOLOv8n and separately examined a criterion based on the location of the detection center."
  ],
  [
   "아래 두 점수는 같은 실행 기록에서 가져왔습니다. 다른 조건의 결과는 해당 차수의 평가 설정과 함께 확인할 수 있습니다.",
   "The two scores below come from the same run record. The revision pages pair results from other conditions with their evaluation settings."
  ]
 ],
 "Indoor-Air-Monitor-Project": [
  [
   "실내 공기 상태를 눈앞에서 확인하고 나중에 데이터로 돌아볼 수 있게 만들었습니다.",
   "The monitor makes indoor air readings visible at a glance and keeps a record for later review."
  ],
  [
   "Arduino가 두 센서를 읽고 LCD와 LED에 상태를 표시합니다. PC의 Python 수집기는 시리얼 측정값을 CSV에 이어 씁니다.",
   "An Arduino reads two sensors and shows the current status on an LCD and LED. A Python logger on the PC appends the serial readings to a CSV file."
  ],
  [
   "아래 숫자는 코드의 기록 항목과 갱신 설정입니다. 실제 수신값과 빈칸 처리 흐름은 기록 파일과 수집기 문서에서 볼 수 있습니다.",
   "The figures below describe the logged fields and configured intervals. The log and collector documentation show actual readings and how missing values are handled."
  ]
 ],
 "CXR-Privacy-Lab": [
  [
   "가려진 흉부 X선에 같은 환자를 구별할 단서가 얼마나 남는지 살폈습니다.",
   "The lab examines how much information transformed chest X-rays retain for matching images to the same patient."
  ],
  [
   "블러와 픽셀화를 각각 적용한 뒤 재식별 평가를 비교했습니다.",
   "I applied blur and pixelation separately and compared the resulting re-identification evaluations."
  ],
  [
   "조건별 비교에서 반올림한 수치가 비슷해 보일 때는 평가에 포함된 표본과 원래 집계도 함께 확인할 수 있습니다.",
   "When rounded scores look similar across conditions, the underlying counts and evaluation samples give the comparison more context."
  ]
 ],
 "Camera-Module-Gap-Detection-Project": [
  [
   "촬영 위치가 조금 달라져도 카메라 모듈의 좁은 틈을 안정적으로 측정하는 것이 목표였습니다.",
   "The goal was to measure narrow gaps in camera modules reliably across small shifts in camera position."
  ],
  [
   "이미지를 정렬한 뒤 관심 영역별 필터로 경계를 찾고 틈의 폭을 계산했습니다.",
   "The pipeline aligns an image, locates edges with region-specific filters, and then measures the gap."
  ],
  [
   "아래 수치는 원고에서 선택한 측정 조건의 전후 비교입니다. 누락률과 이상치율을 함께 보면 어떤 오류가 줄었는지 이해하기 쉽습니다.",
   "The manuscript reports these before-and-after figures for its selected measurement setup. The missing and outlier rates show which errors became less frequent."
  ]
 ],
 "Camera-Module-Anomaly-Project": [
  [
   "카메라 모듈의 정상·불량 영상 분류에서 정확도와 처리 시간을 함께 비교했습니다.",
   "I compared both accuracy and processing time for classifying camera-module images as normal or defective."
  ],
  [
   "같은 문제에 CNN, ViT, YOLOv8을 적용해 원고에 정리된 지표를 나란히 살폈습니다.",
   "I applied CNN, ViT, and YOLOv8 to the same task and compared the measurements reported in the manuscript."
  ],
  [
   "비교표는 원고의 시험 조건에 해당합니다. 그래프에서 처리 시간을, 숫자에서 모델별 정확도를 확인할 수 있습니다.",
   "The comparison reflects the manuscript’s test conditions. The chart shows processing time and the figures give accuracy for each model."
  ]
 ],
 "SafeWalk-Object-Detection-Project": [
  [
   "서로 다른 보행 환경 데이터셋의 라벨을 모아 하나의 탐지 모델로 학습할 수 있게 했습니다.",
   "I brought labels from different pedestrian-scene datasets together so they could train one detector."
  ],
  [
   "라벨을 여덟 클래스로 통합하고, 지정된 테스트 이미지를 먼저 분리한 뒤 나머지를 학습과 검증에 배정했습니다.",
   "Labels were mapped into eight classes. Designated test images were held out before assigning the remaining images to training and validation."
  ],
  [
   "아래 비율은 데이터 배정 기록입니다. 클래스별 결과는 해당 클래스의 테스트 표본과 함께 읽는 편이 정확합니다.",
   "The percentages below describe the split. The test sample for each class provides context for reading its results."
  ]
 ],
 "Illegal-Dumping-Detection-Project": [
  [
   "영상에서 다시 확인할 장면을 찾기 위해 사람과 물체의 위치 변화를 함께 살폈습니다.",
   "The project looks at how people and objects move together to identify footage worth reviewing."
  ],
  [
   "추적된 물체가 멈춘 뒤 가까이 있던 사람이 자리를 떠나는 흐름을 이벤트로 묶어 검토 목록에 남깁니다.",
   "When a tracked object stops and a nearby person later moves away, the system records the sequence as a review event."
  ],
  [
   "정밀도·재현율·F1은 이 이벤트를 찾은 결과입니다. 실제 장면 판단에는 이벤트와 원본 영상을 함께 사용합니다.",
   "Precision, recall, and F1 measure event detection. Each event provides a point in the original footage for a person to review."
  ]
 ],
 "Art-Therapy-Dialogue-Project": [
  [
   "그림에서 찾은 객체 정보가 생성형 AI의 대화에 어떤 맥락을 더할 수 있는지 살폈습니다.",
   "This study explores how objects detected in drawings can give a generative dialogue system more context."
  ],
  [
   "합성 그림으로 객체 인식 실험을 구성하고, 검출 내용을 질문과 응답에 사용하는 대화 방식을 평가했습니다.",
   "The study uses synthetic drawings for object recognition and evaluates dialogue prompts and responses informed by those detections."
  ],
  [
   "아래 숫자는 원고에서 설명한 합성 데이터 규모입니다. 실험의 평가 범위는 그림을 바탕으로 한 대화입니다.",
   "The figures describe the synthetic dataset in the manuscript. The evaluation focuses on conversations grounded in drawings."
  ]
 ],
 "Drawing-Analysis-Project": [
  [
   "그림을 입력한 뒤 분석과 대화 내용을 한곳에서 확인하고 PDF로 남길 수 있게 만들었습니다.",
   "The application brings drawing analysis and dialogue into one interface and can preserve the record as a PDF."
  ],
  [
   "객체 검출 결과를 대화에 전달하고, 화면에서 확인한 분석 기록을 보고서로 내보냅니다.",
   "The detector supplies context for the dialogue. The analysis shown in the interface can then be exported as a report."
  ],
  [
   "아래 값은 객체 데이터 생성 설정입니다. 차수별 문서에서는 검출부터 보고서 출력까지 프로그램 동작을 확인할 수 있습니다.",
   "The figures below are object-generation settings. The revision notes show the application from detection through report export."
  ]
 ],
 "Rating-Aware-Recommendation-Project": [
  [
   "사용자가 매긴 평점을 이웃 관계에 반영하면 추천 순위가 달라지는지 살폈습니다.",
   "This study asks how recommendation rankings change when user ratings inform neighborhood relationships."
  ],
  [
   "평점 기반 그래프 필터를 적용하고, 상위 K개 추천의 품질을 NDCG·MRR·F1로 비교했습니다.",
   "I used a rating-aware graph filter and compared the top-K rankings with NDCG, MRR, and F1."
  ],
  [
   "2차 원고에서는 네 데이터셋과 두 추천 개수를 비교합니다. 각 점수는 같은 데이터셋과 K를 기준으로 볼 수 있습니다.",
   "Revision 2 compares four datasets at two cutoffs. The scores can be read within the same dataset and cutoff."
  ]
 ],
 "ADHD-Play-Therapy-Project": [
  [
   "기존 놀이 기록을 참고해 다음 활동을 제안하는 방식을 설계했습니다.",
   "This project proposes using past play records to suggest a next activity."
  ],
  [
   "관찰한 특징과 놀이 반응을 사례로 저장하고, 유사한 사례를 찾아 후보 활동을 추천합니다.",
   "The design stores observed traits and responses as cases, retrieves similar cases, and uses them to suggest activities."
  ],
  [
   "원고에는 사례 구성과 추천 절차가 담겨 있습니다. 이 작업의 결과물은 방법 설계입니다.",
   "The manuscript describes the case structure and recommendation procedure. The deliverable is the design of the method."
  ]
 ],
 "Consumer-Response-Transfer-Project": [
  [
   "한 국가의 응답에서 배운 모델을 다른 국가의 구매 의향 예측에 활용할 수 있는지 살폈습니다.",
   "This project investigates whether a model learned from responses in one country can predict purchase intent in another."
  ],
  [
   "전이 모델과 기준 모델을 비교한 뒤, 응답을 섞는 순열 대조를 두어 비교가 얼마나 안정적인지 살폈습니다.",
   "I compared transfer and baseline models, then used a permutation control to examine how stable the comparison was."
  ],
  [
   "아래 숫자는 각 단계에서 모델을 적합한 횟수입니다. 예측 성능과 평가는 차수별 결과에서 따로 볼 수 있습니다.",
   "The figures count model fits at each stage. Prediction metrics and their evaluation are in the corresponding revision records."
  ]
 ],
 "Pokemon-Brand-Analysis-Project": [
  [
   "한국·중국·일본의 리뷰와 댓글에서 Pokémon을 언급하는 방식이 어떻게 다른지 살폈습니다.",
   "I examined how reviews and comments in Korea, China, and Japan talk about Pokémon."
  ],
  [
   "댓글과 리뷰의 감성과 주제를 분류하고, 국가와 자료 출처에 따라 비교할 수 있게 그래프로 정리했습니다.",
   "I classified sentiment and topics, then charted comparisons across countries and source types."
  ],
  [
   "그래프는 수집 자료에서 관찰한 차이를 보여 줍니다. 비교할 때 국가와 자료 출처를 함께 확인할 수 있습니다.",
   "The plots show differences observed in the collected material. Check the country and source alongside each result."
  ]
 ],
 "FlipRing-File-Converter-Project": [
  [
   "Windows에서 파일을 끌어다 놓은 뒤 자주 쓰는 변환을 곧바로 고를 수 있게 만들었습니다.",
   "FlipRing lets you drop a file on Windows and choose a common conversion immediately."
  ],
  [
   "파일 종류에 맞는 항목을 원형 메뉴에서 보여 주고, PDF와 OCR을 포함한 변환 결과를 저장합니다.",
   "A radial menu offers actions for the dropped file type. Supported operations include PDF conversion and OCR."
  ],
  [
   "차수 기록에는 변환 회귀 검사와 설치 파일 대조가 있습니다. 아래 숫자는 해당 검사에서 확인한 범위입니다.",
   "The revision notes record conversion regression checks and comparisons of installed files. The figures give the scope of those checks."
  ]
 ],
 "PXE-Touch-Macro-Project": [
  [
   "Android 화면의 글자를 기준으로 지정한 동작이 이어지게 만들었습니다.",
   "PXE lets a user tie Android interactions to text recognized on screen."
  ],
  [
   "화면을 읽어 OCR 결과와 조건을 대조하고, 일치할 때 설정한 터치나 스크롤을 실행합니다.",
   "It reads the screen, compares recognized text with the user’s rules, and performs the configured tap or scroll when the condition is met."
  ],
  [
   "아래 시간은 Android 12 전용 환경에서 OCR 터치 15회를 반복한 구간의 평균입니다. 동작과 검사 조건은 차수별 기록에 있습니다.",
   "The timing below averages runs of 15 OCR-triggered taps in a dedicated Android 12 environment. Revision notes provide the behavior and test conditions."
  ]
 ],
 "AstryxThemeEngine": [
  [
   "같은 색을 여러 플랫폼에서 따로 맞추는 수고를 줄이고 싶었습니다.",
   "I wanted to avoid maintaining the same theme colors separately across platforms."
  ],
  [
   "HEX 색상과 테마를 받아 Rust에서 이름 있는 토큰으로 정리하고, 각 화면에서 쓰는 리소스로 내보냅니다.",
   "Rust turns HEX colors and theme definitions into named tokens, which are then exported as resources for different interfaces."
  ],
  [
   "검증 기록에서 Windows 빌드 및 시험 조건과 각 출력의 지원 범위를 확인할 수 있습니다.",
   "The verification notes document the Windows build and test conditions and the scope of each export."
  ]
 ],
 "Hole-It-Game-Project": [
  [
   "작은 구멍을 움직여 물건을 삼키고, 몸집을 키워 다음 목표에 도달하는 게임입니다.",
   "Move a small hole, swallow objects to grow, and reach targets that were previously out of reach."
  ],
  [
   "흡수에 따라 크기와 조작이 달라지고, 차수별로 목표와 진행 규칙을 조정했습니다.",
   "Absorbing objects changes size and handling. Different revisions tune objectives and progression rules."
  ],
  [
   "아래 숫자는 출석과 하트 회복에 쓰이는 게임 설정입니다. 조작과 진행의 변화는 차수별로 이어서 읽을 수 있습니다.",
   "The figures cover attendance and heart recovery settings. The revision history follows changes to controls and progression."
  ]
 ],
 "Balance-Compass-Project": [
  [
   "같은 입력으로 분석 결과를 다시 만들고, 대시보드에서도 같은 값을 확인할 수 있게 구성했습니다.",
   "Balance Compass makes it possible to rerun analysis on the same inputs and see the corresponding values in a dashboard."
  ],
  [
   "입력을 정리하고 계산하는 단계와 화면에 표시하는 단계를 연결해, 변경 때마다 결과와 동작을 대조했습니다.",
   "I connected input preparation and calculation to the display and checked both results and interface behavior after changes."
  ],
  [
   "아래 수치는 11차 초기와 수리 후의 회귀 검사 건수입니다. 어떤 동작을 확인했는지는 11차 문서에서 볼 수 있습니다.",
   "The figures count round 11 regression checks before and after the fix. That round’s documentation describes the tested behavior."
  ]
 ],
 "ETF-Project": [
  [
   "ETF 시계열에서 기존 모델을 추가 학습하는 것이 예측에 도움이 되는지 비교했습니다.",
   "I tested whether continuing training improves an existing model’s ETF time-series forecasts."
  ],
  [
   "Chronos-2의 추가 학습 조건과 그대로 사용한 조건을 비교하고, 모의 운용에는 원화 기준 비용을 반영했습니다.",
   "I compared a fine-tuned Chronos-2 model with the unchanged model and included KRW-denominated costs in the paper simulation."
  ],
  [
   "아래 초기 20단계 시험에서는 기존 모델의 MAPE가 더 낮았습니다. 이 수치는 두 예측 조건의 오차를 비교합니다.",
   "Across the initial 20 test steps, the unchanged model had lower MAPE. These figures compare forecast error under the two conditions."
  ]
 ],
 "Upbit-Paper-Trading-Project": [
  [
   "가상자산 방향 예측을 기록한 뒤 같은 조건에서 모의 주문과 결과를 비교할 수 있게 만들었습니다.",
   "The project records crypto direction forecasts and lets simulated orders and outcomes be compared under the same conditions."
  ],
  [
   "시장 시계열을 모델 입력으로 만들고, 예측을 모의 체결 및 방향 일치율 평가와 연결했습니다.",
   "The pipeline prepares market series for the model and connects forecasts to simulated fills and directional evaluation."
  ],
  [
   "아래 일치율은 TimesFM2.5 검증 실행에서 나온 가중 수치입니다. 표본 범위와 다른 실험은 차수별 기록에서 확인할 수 있습니다.",
   "The agreement rate is weighted and comes from one TimesFM2.5 validation run. See the revision history for its sample scope and other experiments."
  ]
 ],
 "Lung-CT-Study-1-Archive": [
  [
   "폐 CT의 초기 비식별화 실험을 진행한 기록입니다.",
   "This archive contains the initial experiments on obscuring information in lung CT images."
  ],
  [
   "EfficientNetV2-S 분류에 블러와 블록 재배열을 각각 적용해 조건별 분류 성능을 비교했습니다.",
   "I compared the classification performance of EfficientNetV2-S across separate blur and block-shuffling conditions."
  ],
  [
   "초기 실험의 근거는 이 기록에 있고, 후속 연구와 함께 읽으려면 통합 프로젝트의 연구 1에서 시작하면 됩니다.",
   "This archive holds the initial records. For the full sequence of follow-up studies, start with Study 1 in the consolidated project."
  ]
 ],
 "PUVKID": [
  [
   "연구와 개발 기록을 프로젝트별로 모았습니다.",
   "This index brings my research and software together by project."
  ],
  [
   "프로젝트에서 질문과 결과를 먼저 보고, 읽기 수준을 고르거나 첫 차수부터 순서대로 세부 내용을 따라갈 수 있습니다.",
   "Open a project for its question and results, or follow the details by reading level or revision order."
  ],
  [
   "논문과 검증 자료는 해당 프로젝트와 연결되어 있습니다. 출판 정보는 논문 목록에서 볼 수 있습니다.",
   "Each project links to its papers and verification records where available. Publication details are in the paper index."
  ]
 ]
};
