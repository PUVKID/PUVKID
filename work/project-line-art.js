const projectDiagramDetails = {
 'Lung-CT-Privacy-Project': [
  ['폐 CT 영상','Lung CT scans','image'],['블러 강도 설정','Blur levels','adjust'],['블록 재배열','Block shuffle','layers'],['CT 영상 분류','CT classification','compute'],['성능·유사도 비교','Accuracy and similarity','chart'],
 ],
 'Codex-Orbit': [
  ['Codex 관측 기록','Codex observations','log'],['모델·작업 상태 읽기','Model and job state','scan'],['사용량과 한도 조회','Usage and limits','chart'],['Windows HUD 표시','Windows HUD','screen'],['상태·재개 알림','State and resume alerts','flag'],
 ],
 'Ball-Defect-Detection-Project': [
  ['제조 영상 입력','Inspection images','image'],['원본·필터 조건','Baseline and filters','adjust'],['YOLOv8n 볼 검출','YOLOv8n detection','scan'],['정확도·속도 비교','Accuracy and latency','chart'],
 ],
 'Indoor-Air-Monitor-Project': [
  ['온습도·공기질 센서','Temperature and air sensors','signal'],['Arduino 측정','Arduino sampling','compute'],['LCD·RGB LED','LCD and RGB LED','screen'],['시리얼 데이터 수신','Serial data','transfer'],['시간과 함께 CSV 저장','Timestamped CSV','log'],
 ],
 'CXR-Privacy-Lab': [
  ['흉부 X선','Chest radiographs','image'],['블러·픽셀화 적용','Blur and pixelation','layers'],['조건별 학습·평가','Train and evaluate','compute'],['환자 재식별 비교','Re-identification results','chart'],
 ],
 'Camera-Module-Gap-Detection-Project': [
  ['카메라 모듈 영상','Camera module images','image'],['이미지 정렬','Image alignment','scan'],['관심 영역별 필터','Filters by region','adjust'],['갭 폭 측정','Gap measurement','measure'],['편차·누락률 비교','Variation and missing rate','chart'],
 ],
 'Camera-Module-Anomaly-Project': [
  ['카메라 모듈 영상','Camera module images','image'],['정상·불량 분류','Pass or defect labels','scan'],['CNN·ViT·YOLOv8 비교','CNN, ViT and YOLOv8','compute'],['정확도·처리시간 비교','Accuracy and latency','chart'],
 ],
 'SafeWalk-Object-Detection-Project': [
  ['보행환경 데이터 수집','Pedestrian datasets','image'],['라벨을 8종으로 통합','Map to eight labels','layers'],['훈련·검증·시험 분리','Train, validation and test','layers'],['YOLO 객체 탐지','YOLO object detection','scan'],['탐지 성능 평가','Detection evaluation','chart'],
 ],
 'Illegal-Dumping-Detection-Project': [
  ['영상 입력','Video input','video'],['사람·물체 탐지','Detect people and objects','scan'],['물체 위치 추적','Track object positions','track'],['물체 정지 확인','Check object dwell','timer'],['사람 이탈 확인','Check person departure','exit'],['의심 이벤트 기록','Log event for review','flag'],
 ],
 'Art-Therapy-Dialogue-Project': [
  ['그림 입력','Drawing input','image'],['그림 속 객체 검출','Detect drawn objects','scan'],['객체를 대화 단서로 사용','Build dialogue prompts','merge'],['응답을 생성·평가','Generate and assess responses','chart'],
 ],
 'Drawing-Analysis-Project': [
  ['그림 업로드','Upload a drawing','image'],['그림 속 객체 찾기','Locate drawing objects','scan'],['객체 기반 대화','Discuss detected objects','merge'],['분석 결과 PDF 저장','Export an analysis PDF','log'],
 ],
 'Rating-Aware-Recommendation-Project': [
  ['사용자 평점 입력','User ratings','log'],['평점 조건 반영','Apply rating criteria','adjust'],['그래프 필터링','Graph filtering','merge'],['후보 순위 계산','Rank candidates','compute'],['NDCG·MRR 평가','Evaluate NDCG and MRR','chart'],
 ],
 'ADHD-Play-Therapy-Project': [
  ['기존 놀이 사례','Recorded play cases','log'],['특성·게임 반응 비교','Compare traits and responses','scan'],['비슷한 사례 검색','Find similar cases','merge'],['놀이 활동 추천','Recommend play activities','flag'],
 ],
 'Consumer-Response-Transfer-Project': [
  ['국가별 응답 자료','Responses by country','log'],['측정·입력 조건 확인','Check measurement inputs','adjust'],['기준 모델과 전이 모델','Baseline and transfer models','compute'],['타국 응답 예측 비교','Evaluate across countries','chart'],
 ],
 'Pokemon-Brand-Analysis-Project': [
  ['리뷰·SNS 댓글 수집','Reviews and social comments','log'],['데이터 정리·분류','Clean and categorize','layers'],['감성·주제 분석','Sentiment and topics','compute'],['국가별 결과 비교','Compare by country','chart'],
 ],
 'FlipRing-File-Converter-Project': [
  ['파일 드래그','Drag a file','track'],['원형 메뉴 호출','Open radial menu','adjust'],['작업 형식 선택','Choose a conversion','scan'],['변환·편집·OCR','Convert, edit or OCR','compute'],['결과 파일 저장','Save the output file','log'],
 ],
 'PXE-Touch-Macro-Project': [
  ['Android 화면 캡처','Capture Android screen','screen'],['OCR로 글자 읽기','Read text with OCR','scan'],['찾을 글자·조건 비교','Match text and rules','adjust'],['터치·스크롤 실행','Tap or scroll','track'],['진행·정지 상태 표시','Show progress and controls','signal'],
 ],
 'AstryxThemeEngine': [
  ['HEX 색상 입력','HEX color inputs','adjust'],['Rust로 색상 변환','Transform colors in Rust','compute'],['공통 디자인 토큰','Shared design tokens','layers'],['웹·앱 리소스 출력','Export UI resources','log'],
 ],
 'Hole-It-Game-Project': [
  ['구멍 이동','Move the hole','track'],['물체 흡수','Absorb objects','merge'],['크기와 점수 증가','Grow and score','chart'],['다음 물체·목표 선택','Reach the next target','flag'],
 ],
 'Balance-Compass-Project': [
  ['분석 자료 준비','Prepare analysis inputs','log'],['데이터 변환','Transform data','layers'],['지표 계산','Compute metrics','compute'],['대시보드에서 대조','Inspect the dashboard','screen'],['회귀 검사','Check for regressions','flag'],
 ],
 'ETF-Project': [
  ['ETF 시계열 입력','ETF price histories','chart'],['추가 학습·무변화 비교','Fine-tuning and no change','compute'],['MAPE로 예측 평가','Evaluate MAPE','measure'],['모의 운용과 비용','Simulated trades and costs','log'],
 ],
 'Upbit-Paper-Trading-Project': [
  ['시장 가격 데이터','Market prices','chart'],['방향 예측 실행','Forecast direction','compute'],['모의 주문·체결','Simulate orders and fills','transfer'],['검증 지표·결과 확인','Inspect validation and results','log'],
 ],
 'Lung-CT-Study-1-Archive': [
  ['초기 폐 CT 자료','Earlier lung CT data','image'],['EfficientNetV2-S 평가','EfficientNetV2-S evaluation','compute'],['통합 연구 1로 연결','Read consolidated Study 1','log'],
 ],
 'PUVKID': [
  ['프로젝트 탐색','Browse projects','scan'],['읽기 수준 선택','Choose a reading level','adjust'],['차수·결과 확인','Read revisions and results','log'],
 ],
};

const diagramIcons={
 image:'<rect x="-9" y="-7" width="18" height="14" rx="2"/><path d="M-8 5l5-5 4 3 4-5 3 5"/>',
 compute:'<rect x="-6" y="-6" width="12" height="12" rx="2"/><path d="M-2-9v3M2-9v3M-2 6v3M2 6v3M-9-2h3M-9 2h3M6-2h3M6 2h3"/>',
 chart:'<path d="M-8 6V-7M-8 6H9M-4 3L0-2l4 1 4-6"/>',
 video:'<rect x="-9" y="-7" width="18" height="14" rx="2"/><path d="m-2-4 6 4-6 4z"/>',
 scan:'<path d="M-9-3v-6h6m6 0h6v6m0 6v6H3m-6 0h-6V3m5-3h8"/>',
 track:'<path d="M-8 7-4 1 2 3 8-6m-4 0h4v4"/>',
 timer:'<circle r="8"/><path d="M0-5V0l4 2M-2-10h4"/>',
 exit:'<path d="M1-7H-7V7h8m-3-7h11M5-4l4 4-4 4"/>',
 flag:'<path d="M-6 9V-8H6L3-4l3 4H-6"/>',
 log:'<path d="M-6-8H4l3 3V8H-6Zm3 4h5m-5 4h7m-7 4h7"/>',
 signal:'<path d="M-7 0q7-7 14 0M-4 3q4-4 8 0M0 7h.1M-10-3q10-9 20 0"/>',
 screen:'<rect x="-9" y="-7" width="18" height="12" rx="2"/><path d="M0 5v4m-4 0h8"/>',
 transfer:'<path d="M-8-3H8m-4-4 4 4-4 4M8 4H-8m4-4-4 4 4 4"/>',
 adjust:'<path d="M-8-5H8M-8 0H8m-16 5H8M-3-7v4m6 1v4m-5 1v4"/>',
 layers:'<path d="m-9-1 9-6 9 6-9 5zM-9 3l9 5 9-5"/>',
 measure:'<path d="M-8-6V6m16-12V6M-7 0H7m-10-3-3 3 3 3m6-6 3 3-3 3"/>',
 merge:'<path d="M-8-6h3l7 6m-10 6h3l7-6m0 0h6m-3-3 3 3-3 3"/>',
};

function diagramPosition(index,count){
 const row=index>2?1:0;
 const slot=row?5-index:index;
 return {x:90+slot*180,y:count>3?(row?132:32):35};
}
function diagramConnector(a,b){
 if(a.y===b.y){
 const sign=Math.sign(b.x-a.x);
 return 'M'+(a.x+sign*16)+' '+a.y+'H'+(b.x-sign*23);
 }
 return 'M'+(a.x+16)+' '+a.y+'H513Q526 '+a.y+' 526 '+(a.y+13)+'V'+(b.y-13)+'Q526 '+b.y+' 513 '+b.y+'H'+(b.x+23);
}
function renderProjectLineArt(id) {
 const steps=projectDiagramDetails[id];
 if(!steps)return '';
 const height=steps.length>3?210:112;
 const positions=steps.map((_,i)=>diagramPosition(i,steps.length));
 const edges=positions.slice(1).map((position,i)=>diagramConnector(positions[i],position));
 const lines=edges.map((path,i)=>'<g style="--step:'+i+'"><path class="diagram-guide" d="'+path+'" marker-end="url(#flow-arrow)"/><path class="diagram-pulse" d="'+path+'"/></g>').join('');
 const nodes=steps.map(([ko,en,icon],i)=>{
  const {x,y}=positions[i];
  return '<g class="diagram-node" transform="translate('+x+' '+y+')" style="--step:'+i+'"><circle class="diagram-halo" r="15"/><g class="diagram-icon">'+diagramIcons[icon]+'</g></g>';
 }).join('');
 return '<figure class="project-line-art project-process expanded" style="--flow-height:'+height+'"><svg aria-hidden="true" viewBox="0 0 540 '+height+'" fill="none"><defs><marker id="flow-arrow" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path fill="none" stroke="currentColor" stroke-width="1.2" d="m1 1 5 3-5 3"/></marker></defs>'+lines+nodes+'</svg><ol class="diagram-step-labels" aria-label="'+t('작업 순서','Workflow')+'">'+
  steps.map(([ko,en],i)=>{
   const {x,y}=positions[i];
   return '<li style="--step-x:'+x/540*100+'%;--step-y:'+(y+16)/height*100+'%"><small>'+String(i+1).padStart(2,'0')+'</small><span>'+esc(t(ko,en))+'</span></li>';
  }).join('')+'</ol></figure>';
}
