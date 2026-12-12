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
