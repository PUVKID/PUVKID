'use strict';
const $=q=>document.querySelector(q);
const el=(tag,html='')=>{const node=document.createElement(tag);node.innerHTML=html;return node};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=path=>path.split('/').map(encodeURIComponent).join('/');
const number=n=>n.toLocaleString('en-US');
const bytes=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(1)+' MB';
const repoURL=n=>'https://github.com/PUVKID/'+n;
const raw=(n,path)=>'https://raw.githubusercontent.com/PUVKID/'+n+'/'+(catalog.find(item=>item.id===n)?.indexedMain||'main')+'/'+enc(path);
const github=(n,path,dir=false)=>repoURL(n)+(path?'/'+(dir?'tree':'blob')+'/main/'+enc(path):'');
const safeDecode=s=>{try{return decodeURIComponent(s)}catch{return s}};
const iconPaths={
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6 6-6-6 6-6',ext:'M6 18 18 6M7 6h11v11',
 search:'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 vision:'M2 8V3h5m10 0h5v5m0 8v5h-5M7 21H2v-5M5 12q7-10 14 0-7 10-14 0Zm9 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 layers:'m2 8 10-5 10 5-10 5Zm0 5 10 5 10-5M2 17l10 5 10-5',
 code:'m7 6-6 6 6 6m10 0 6-6-6-6M14 3l-4 18',data:'M2 12h5l3-9 4 18 3-9h5',
 file:'M5 2h9l5 5v15H5Zm9 0v6h5M8 12h8m-8 4h6',folder:'M2 6h8l2 2h10v12H2ZM2 6V4h7l2 2',
 grid:'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
 history:'M3 11a9 9 0 1 1 3 8M3 5v6h6m3-4v6l4 2',
 compare:'M4 3v18M20 3v18M8 8h8l-3-3m3 11H8l3 3',
 image:'M3 4h18v16H3Zm0 12 6-6 5 5 2-2 5 5M17 8h.1',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 chip:'M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3'
};
const icon=(name,size=19)=>'<svg aria-hidden="true" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+iconPaths[name]+'"/></svg>';
const privateMode=!!window.LOCAL_PORTFOLIO;
const disk=window.LOCAL_PORTFOLIO||{};
let lang=(new URLSearchParams(location.search).get('lang')||localStorage.getItem('reader-language'))==='en'?1:0;
const t=(a,b)=>lang?b:a;
let catalog=[],project,index={},sequence=0;
const cache=new Map(),titles=new Map();
let indexReadStamp;
// Correct confirmed splits in visible prose without editing code, paths, or hrefs.
const splitTerms = [
 '조 건','정밀 도','정확 도','안 내','줄 바꿈','원 자료','런 타임','후 향','플로 팅','버 전','복제 본','원 값',
 '제 거','실 측','저 장','상 태','복 구','설치 본','회색 조','고 유','회 차','적재 량',
 '특 징','시 안','원 문','결 측','게시 물','원 복','심볼 릭','포 인터','치 명','음 수',
 '청 록','엄 격','조 회','자연 어','관 측','출력 부','인 식','순 번','빈 칸','도 표',
 '차 단','미 사용','실 거래','최 종','양 쪽','방 식','처 리','실 험',
 '비 교','결 과','대 조','만 료','보 존','상 세','사용 량','응 답','실 행','제 어','기 준',
 '화 면','문 서','문 구','분 류','기 록','작 업','검 증','검 사',
 '선 택','재기 동','역전 파','스냅 샷','비트 코인','하 단','변경 점','검 출'
];
const splitKorean = new RegExp('(?<![가-힣0-9])(?:'+splitTerms.map(pair=>pair.replace(' ','[ \t\u00a0\u202f]+')).join('|')+')','g');
function polishKorean(value){
 if(!/[가-힣]/.test(value))return value;
 return value.replace(/(\d+)[ \t\u00a0\u202f]+조[ \t\u00a0\u202f]+건(?![가-힣])/g,'$1개 조건')
  .replace(splitKorean,term=>term.replace(/[ \t\u00a0\u202f]/g,''))
  .replace(/(?<![가-힣0-9])개[ \t]+수(?=$|[ \t·,.)]|(?:가|는|를|와|의|만|도|로|에)(?![가-힣]))/g,'개수')
  .replace(/(?<![가-힣])수집[ \t]+기제어/g,'수집기 제어')
  .replace(/(?<![가-힣])수집[ \t]+기(?=$|[ \t·,.)]|(?:가|는|를|와|의|만|도|로|에)(?![가-힣]))/g,'수집기')
  .replace(/(?<![가-힣])이[ \t]+고(?=\s|[,.·)]|$)/g,'이고')
  .replace(/(?<![가-힣])비음[ \t]+수(?=$|[ \t·,.)]|[가-힣])/g,'비음수')
  .replace(/(?<![가-힣])조작[ \t]+부(?!품)/g,'조작부')
  .replace(/(?<![가-힣])과[ \t]+제(?=[ \t]+조건)/g,'과제')
  .replace(/(?<![가-힣])한[ \t]+도(?=[ \t]+응답|는[ \t]+읽기)/g,'한도')
  .replace(/(?<![가-힣])일[ \t]+시(?=[ \t]+(?:오류|노드)|적으로)/g,'일시')
  .replace(/(?<![가-힣])전체[ \t]*(\d+)[ \t]*조건(?![가-힣])/g,'전체 $1개 조건');
}
const titleOf=k=>polishKorean(titles.get(project.id)?.[k]||'')||fileName(k);

const root=$('main');
const calcTheme=()=>localStorage.getItem('ky-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
document.documentElement.dataset.theme=calcTheme();
const params=()=>Object.fromEntries(new URLSearchParams(location.hash.slice(1)));
const link=(id='',view='',path='',extra={})=>{
 const p=new URLSearchParams();
 if(id)p.set('project',id);if(view)p.set('view',view);if(path)p.set('file',path);
 for(const [k,v] of Object.entries(extra))if(v)p.set(k,v);
 return '#'+p.toString();
};
const h=(view='',path='',extra={})=>link(project.id,view,path,extra);
const label=p=>p.title[lang];
const fileName=s=>s.split('/').pop();
const dirName=s=>s.split('/').slice(0,-1).join('/');
const isMD=s=>/\.(md|mdx|markdown)$/i.test(s);
const isPic=s=>/\.(png|webp|jpe?g|gif|svg|avif)$/i.test(s);
function documentImagePath(repo,file,original,files,restricted){
 if(restricted)return null;
 const base=new URL(raw(repo,''));
 const source=new URL(original,raw(repo,file));
 if(source.origin!==base.origin||source.username||source.password)return null;
 const prefix=[base.pathname,'/PUVKID/'+repo+'/main/'].find(path=>source.pathname.startsWith(path));
 if(!prefix)return null;
 const encoded=source.pathname.slice(prefix.length);
 if(/%2f|%5c/i.test(encoded))return null;
 const path=decodeURIComponent(encoded);
 return Object.hasOwn(files,path)&&isPic(path)?path:null;
}
const isText=s=>isMD(s)||/\.(diff|patch|txt|json|csv|tsv|py|html|js|jsx|ts|tsx|c|h|cc|cpp|java|kt|cs|rs|dart|gradle|toml|xml|bat|ini|ps1|sh|yaml|yml|css|ino|r|sql|ipynb|cfg|properties|tex|log)$/i.test(s)||/^(LICENSE|Dockerfile|Makefile|\.gitignore)$/i.test(fileName(s));
const getJSON=async (url,options)=>{const resp=await fetch(url,options);if(!resp.ok)throw Error(resp.status);return resp.json()};
async function getIndex(id){
 if(privateMode)return disk.files;
 const revision=catalog.find(item=>item.id===id)?.indexedMain;
 const key=id+'@'+revision+'@'+indexReadStamp;
 if(!cache.has(key)){
   const url='data/'+id+'.bundle.json?rev='+encodeURIComponent(revision||'')+'&catalog='+indexReadStamp;
   const load=async retry=>{
     const data=await getJSON(url+(retry?'&fresh='+Date.now():''),{cache:'no-store'});
     if(data.revision!==revision||!data.files||!data.titles)throw Error('Index revision mismatch');
     return data;
   };
   const pending=load(false).catch(()=>load(true)).catch(error=>{cache.delete(key);throw error});
   cache.set(key,pending);
 }
 const {files, titles:headings}=await cache.get(key);
 titles.set(id,headings);
 return files;
}
function nestedRevisionTranslation(file,english){
 const match=file.match(/^((?:.*\/)?(\d+)차\/)(en\/)?(.+)$/i);
 if(!match)return '';
 const [,folder,round,englishFolder,tail]=match;
 if(english&&englishFolder)return file;
 let counterpart=tail;
 if(project.id==='Balance-Compass-Project'){
  const level=english?tail.match(/^docs\/levels\/level([1-5])\.md$/):tail.match(new RegExp('^round'+round+'-level([1-5])\\.md$'));
  if(level)counterpart=english?'round'+round+'-level'+level[1]+'.md':'docs/levels/level'+level[1]+'.md';
 }
 if(project.id==='ETF-Project'&&folder==='9차/'){
  const pairs=new Map([['docs/9차 상세.md','docs/reading-levels.md'],['docs/REVISION_INDEX.md','docs/revisions.md']]);
  counterpart=(english?pairs:new Map([...pairs].map(([ko,en])=>[en,ko]))).get(tail)||tail;
 }
 if(!english&&!englishFolder)return '';
 const path=folder+(english?'en/':'')+counterpart;
 return Object.hasOwn(index,path)?path:'';
}
const otherLang=(file,english=lang)=>{
 const match=file.match(/^(?:en\/docs\/levels\/level|(?:en\/)?docs\/읽기안내\/레벨|docs\/levels\/level-)([1-5])(?:\.en)?\.md$/);
 if(match){const k=match[1];const pair=english?['en/docs/levels/level'+k+'.md','en/docs/읽기안내/레벨'+k+'.md','docs/levels/level-'+k+'.en.md']:['docs/읽기안내/레벨'+k+'.md','docs/levels/level-'+k+'.md'];return pair.find(x=>Object.hasOwn(index,x))||file}
 const nested=nestedRevisionTranslation(file,english);
 if(nested)return nested;
 const ko=file.replace(/^en\//,'').replace(/\.en\.md$/,'.md');
 const options=english?['en/'+ko,ko.replace(/\.md$/,'.en.md')]:[ko];
 return options.find(k=>Object.hasOwn(index,k))||revisionTranslation(file,english)||file;
};
const revisionSourcePath=/(?:^|\/)(\d+)차\/(?:README\.md|docs\/(?:차수설명|상세설명)\.md)$/i;
function revisionTranslation(file,english){
 const local=file.match(revisionSourcePath);
 const named=file.match(/^en\/docs\/(round|pxe|lung)(\d+)\.md$/i);
 const excluded=/(?:^|\/)(?:en|source|archive|vendor|node_modules|보존자료|작업소스)\//i;
 const id=project.id;
 const accepts=path=>!excluded.test(path)&&(id!=='Lung-CT-Privacy-Project'||path.startsWith('Conv1 블러 OK-NG 실험/'));
 if(english&&local&&accepts(file)){
  const n=Number(local[1]);
  const direct=id==='Lung-CT-Privacy-Project'?'lung':id==='PXE-Touch-Macro-Project'?'pxe':'round';
  const names=[String(n),String(n).padStart(2,'0')];
  const candidates=[...names.flatMap(value=>[[direct,value],['round',value]].map(([kind,round])=>'en/docs/'+kind+round+'.md')), 'en/'+local[1]+'차/README.md'];
  return candidates.find(path=>Object.hasOwn(index,path));
 }
 if(!english&&named){
  const n=Number(named[2]);
  const matches=Object.keys(index).filter(path=>accepts(path)&&Number(path.match(revisionSourcePath)?.[1])===n);
  const docs=matches.filter(path=>/\/docs\//.test(path));
  if(docs.length===1)return docs[0];
  if(!docs.length&&matches.length===1)return matches[0];
 }
}
function header(){
 const state=params(),p=state.project;
 const nav=privateMode?'':[['',t('프로젝트','Projects')],['papers',t('논문','Publications')],['profile',t('소개','About')]];
 $('header').innerHTML='<div class="wrap"><a class="brand" href="#">'+(disk.logo?'<img src="'+disk.logo+'" alt="">':'<picture><source media="(prefers-reduced-motion: reduce)" srcset="logo-static.svg?v=188"><img src="logo.svg?v=188" alt=""></picture>')+'PUVKID</a>'+
 (privateMode?'':'<nav class="nav">'+nav.map(([k,title])=>'<a class="'+((k==='papers'?state.view==='papers':k==='profile'?p==='PUVKID'&&state.view!=='papers':p!=='PUVKID')?'is':'')+'" href="'+(k?link('PUVKID',k==='profile'?'doc':'papers'):'#')+'">'+title+'</a>').join('')+'</nav>')+
 '<div class="actions"><button class="lang" id="language">'+t('EN','한국어')+'</button><button id="theme" aria-label="'+t('테마 변경','Change theme')+'">'+icon(calcTheme()==='dark'?'sun':'moon')+'</button><a class="btn" href="'+(privateMode?repoURL(disk.project.id):'https://github.com/PUVKID')+'" aria-label="GitHub"><span class="gittext">GitHub</span>'+icon('ext',16)+'</a></div></div>';
 $('#theme').onclick=()=>{const next=calcTheme()==='dark'?'light':'dark';localStorage.setItem('ky-theme',next);document.documentElement.dataset.theme=next;header();$('#theme').focus({preventScroll:true});if($('#plot'))$('#metric').dispatchEvent(new Event('change'))};
 $('#language').onclick=()=>{
   lang=1-lang;
   localStorage.setItem('reader-language',t('ko','en'));
   const url=new URL(location.href);
   url.searchParams.set('lang',t('ko','en'));
   const q=params();
   if(q.file&&project?.id===q.project&&isMD(q.file)){
     const translated=otherLang(q.file);
     if(translated!==q.file){
       const etfGuide=q.project==='ETF-Project'&&[q.file,translated].includes('9차/en/docs/reading-levels.md');
       const anchor=etfGuide?q.anchor?.replace(/^(?:user-content-)?(?:reading-)?level-([1-5])$/,'user-content-'+(lang?'':'reading-')+'level-$1'):q.anchor;
       url.hash=link(q.project,q.view||'doc',translated,{level:q.level,anchor}).slice(1);
     }
   }
   history.replaceState(history.state,'',url);
   render();
   $('#language').focus({preventScroll:true});
 };

 $('footer').innerHTML='<span>© PUVKID</span><div class="foot">'+(privateMode?'': '<a href="https://orcid.org/0009-0004-0207-4000">ORCID ↗</a><a href="'+link('PUVKID','papers')+'">'+t('논문','Publications')+'</a>')+'<a href="#top" id="toplink">'+t('맨 위로 ↑','Top ↑')+'</a></div>';
 $('#toplink').onclick=e=>{e.preventDefault();scrollTo(0,0)};
}
function searchBox(placeholder){
 return '<div class="search-field"><label class="search">'+icon('search',18)+'<input type="search" id="search" aria-label="'+esc(placeholder)+'" placeholder="'+esc(placeholder)+'"></label><button type="button" id="clear-search" class="clear-search" hidden aria-label="'+t('검색어 지우기','Clear search')+'">×</button></div>';
}
function attachSearch(show){
 const input=$('#search'), clear=$('#clear-search');
 function update(){clear.hidden=!input.value;show()}
 input.addEventListener('input',update);
 clear.onclick=()=>{input.value='';update();input.focus()};
 input.onkeydown=event=>{if(event.key==='Escape'&&input.value){event.preventDefault();clear.click()}};
}
const groupNames=()=>[t('컴퓨터 비전','Computer vision'),t('AI · 추천','AI & ranking'),t('소프트웨어','Software'),t('센서 · 데이터','Sensors & data'),t('보관본','Archive')];
function stateCard(title,description,kind='empty'){
 return '<div class="state-card state-'+kind+'" role="'+(kind==='error'?'alert':'status')+'"><span class="state-icon">'+icon(kind==='empty'?'search':kind==='error'?'ext':'history',21)+'</span><div><strong>'+esc(title)+'</strong><p>'+esc(description)+'</p></div></div>';
}
function portfolioIntro(projects){
 if(privateMode)return '';
 const stops=projects.flatMap((_,i)=>{
  const position=i/projects.length;
  return [position+' '+(position*100)+'%',position+' '+((i+.64)/projects.length*100)+'%'];
 });
 const timing=stops.length?'linear('+[...stops,'1 100%'].join(',')+')':'linear';
 return '<section class="cover162" aria-labelledby="portfolio-title">'+
 '<h1 id="portfolio-title" class="sr-only">'+t('프로젝트','Projects')+'</h1>'+
 '<div class="flip-hero"><div class="flip-intro" lang="en">'+
 '<a class="flip-intro-window flip-project-link" href="'+link(projects[0]?.id)+'" aria-label="'+esc(projects[0]?.title[1])+'"><div class="flip-intro-track" aria-hidden="true" style="--project-count:'+projects.length+';--project-easing:'+timing+'">'+
 [...projects,...projects.slice(0,1)].map(project=>'<p data-project="'+esc(project.id)+'">'+esc(project.title[1])+'</p>').join('')+
 '</div></a></div>'+
 '<div class="seoul-panel"><div aria-hidden="true" class="wave-art"><img src="work/flip-dot.svg?v=166" alt="" width="880" height="330"></div>'+
 '<time class="sr-only" data-seoul-time="'+t('서울 시간','Seoul time')+'"></time></div></div>'+
 '<nav class="flip-levels" aria-label="'+t('읽기 수준','Reading level')+'">'+
 readingLevels.map(([en,ko],i)=>'<a href="'+link('PUVKID','level','',{level:i+1})+'" aria-label="'+t('레벨 ','LEVEL ')+(i+1)+' '+t(ko,en)+'"><small>'+t('레벨','LEVEL')+'</small><span class="level-numeral" aria-hidden="true">'+(i+1)+'</span><strong>'+t(ko,en)+'</strong></a>').join('')+
 '</nav></section>';
}

function projectRow(p){
 const category=groupNames()[p.g];
 return '<a class="entry" href="'+link(p.id)+'"><span class="entry-copy"><small class="project-category" data-category="'+p.g+'">'+esc(category)+'</small><strong>'+esc(label(p))+'</strong><span class="desc">'+esc(p.intro[lang])+'</span><span class="go" aria-hidden="true">'+icon('arrow',16)+'</span></span></a>';
}

function home(){
 project=null;index={};document.title='PUVKID · Portfolio';
 const all=catalog.filter(p=>p.id!=='PUVKID');
 const groups=[t('전체','All'),...groupNames()];
 const searchView=sequence;
 const matches=makeSearch(all,p=>[p.id,...p.title,...p.intro,...p.tags].join(' '),()=>searchView===sequence);
 const intro=portfolioIntro(all);
 const title=intro?'<h2 id="projects-title">'+t('프로젝트','Projects')+'</h2>':'<h1 id="projects-title">'+t('프로젝트','Projects')+'</h1>';
 root.innerHTML=intro+'<section class="project-index" aria-labelledby="projects-title"><div class="project-heading"><div class="project-title">'+title+'<span class="count" id="count" role="status"></span></div>'+searchBox(t('프로젝트 · 기술 검색','Search projects and technologies'))+'</div><div class="project-filters"><div class="filters" role="group" aria-label="'+t('프로젝트 분야','Project categories')+'">'+groups.map((name,i)=>'<button type="button" data-group="'+i+'" aria-pressed="'+(i===0)+'">'+esc(name)+'</button>').join('')+'</div></div><div id="results" class="list project-grid"></div></section>';
 mountFlipDot(root.querySelector('.cover162 .wave-art'));
 bindProjectLink(root.querySelector('.flip-project-link'));
 let group=0;
 function show(){
  const q=$('#search').value.trim().toLowerCase();
  const rows=matches(q).filter(p=>!group||group===p.g+1);
  $('#count').textContent=number(rows.length)+t('개',' projects');
  $('#results').innerHTML=rows.map(projectRow).join('')||stateCard(t('일치하는 프로젝트가 없습니다','No projects match'),t('검색어를 지우거나 다른 분야를 선택해 보세요.','Clear the search or select another category.'));
 }
 attachSearch(show);
 document.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{group=+b.dataset.group;document.querySelectorAll('[data-group]').forEach(item=>item.setAttribute('aria-pressed',item===b));show()});
 show();
}

function bindProjectLink(anchor){
 if(!anchor)return;
 const track=anchor.querySelector('.flip-intro-track');
 const rows=[...track.children];
 const sync=event=>{
  const box=anchor.getBoundingClientRect();
  const center=(box.top+box.bottom)/2;
  const clicked=event?.target instanceof Element?event.target.closest('[data-project]'):null;
  const active=clicked||rows.find(row=>{
   const bounds=row.getBoundingClientRect();
   return bounds.height&&center>=bounds.top&&center<bounds.bottom;
  })||rows[0];
  anchor.href=link(active.dataset.project);
  anchor.setAttribute('aria-label',active.textContent);
 };
 for(const name of ['pointerenter','pointerdown','focus','click','auxclick','contextmenu'])anchor.addEventListener(name,sync);
 let request=0;
 let last=0;
 const advance=now=>{
  if(!anchor.isConnected)return;
  if(now-last>90){sync();last=now}
  request=requestAnimationFrame(advance);
 };
 const observer=new IntersectionObserver(entries=>{
  cancelAnimationFrame(request);
  if(entries[0]?.isIntersecting&&!matchMedia('(prefers-reduced-motion: reduce)').matches)request=requestAnimationFrame(advance);
 });
 const lifecycle=new MutationObserver(()=>{
  if(anchor.isConnected)return;
  cancelAnimationFrame(request);
  observer.disconnect();
  lifecycle.disconnect();
 });
 lifecycle.observe(root,{childList:true});
 observer.observe(anchor);
}

function levelPath(k){
 const ko=['docs/읽기안내/레벨'+k+'.md','docs/levels/level-'+k+'.md'];
 const en=['en/docs/levels/level'+k+'.md','en/docs/읽기안내/레벨'+k+'.md','docs/levels/level-'+k+'.en.md'];
 return [...(lang?en:[]),...ko,...en].find(f=>Object.hasOwn(index,f));
}
const decorativeArt=(path,alt='')=>/(?:^|[\s/_.-])shuckle(?:[\s/_.-]|$)|단단지|(?:^|\/)assets\/wallpaper\/|assets\/(?:readme|ky)\/(?:hero|banner|cover|header)(?:[._/-]|$)/i.test(safeDecode(path)+' '+alt);
function sections(){
 const files=Object.keys(index);
 const rev=files.filter(f=>isMD(f)&&/docs\/(?:versions|revisions)\/|(?:^|\/)(?:\d+차|최종|v?\d+\.\d+\.\d+|(?:round|revision)[-_]?\d+|revisions\/\d+)(\/|$)|차수설명|REVISION_INDEX|VERSIONS\.md|CHANGELOG\.md/i.test(f));
 const pictures=files.filter(x=>isPic(x)&&!x.includes('assets/readme/')&&!x.includes('archive/objects/')&&!decorativeArt(x));
 return {files,pictures,docs:files.filter(isMD),revisions:groupRevisions(rev)};
}

function showShell(view,sections){
 const {files,revisions,pictures,docs}=sections;
 const q=params();
 const tabs=[['','grid',t('개요','Overview')],['doc','book',t('문서','Reader')],['rounds','history',t('차수별 기록','Revisions'),revisions.length],['docs','file',t('모든 문서','Documents'),docs.length],['files','folder',t('파일 탐색','Files'),files.length],['compare','compare',t('파일 비교','Compare')],['gallery','image',t('이미지','Images'),pictures.length]];
 const archive=project.id==='Lung-CT-Study-1-Archive';
 const hasLevels=levelPath(1)||archive;
 const docsView=['level','papers'].includes(view)?'doc':view;
 const title=view==='papers'?t('논문과 게재 정보','Publications'):label(project);
 const description=view==='papers'?t('학술지와 학술대회 논문, 관련 프로젝트','Journal and conference papers with their related projects'):project.intro[lang];
 const labels=['',...readingLevels.map(([en,ko])=>t(ko,en))];
 const isLevelFile=view==='doc'&&[1,2,3,4,5].find(k=>[levelPath(k),otherLang(levelPath(k)||'',!lang)].includes(q.file));
 const selected=view==='level'?Number(q.level):isLevelFile;
 const heroMedia=!privateMode&&(!view||['level','rounds'].includes(view))&&typeof renderProjectLineArt==='function'?renderProjectLineArt(project.id):'';
 root.innerHTML='<div class="reader-interface"><section class="title"'+(view?' data-quiet':'')+'><div class="spread">'+(privateMode?'':'<a class="back" href="#">'+icon('back',17)+t('프로젝트 전체','All projects')+'</a>')+'<a class="btn" href="'+repoURL(project.id)+'">GitHub '+icon('ext',16)+'</a></div><div class="reader-masthead'+(heroMedia?' has-art':'')+'"><div class="reader-title-copy"><h1>'+esc(title)+'</h1>'+(!view||view==='papers'?'<p>'+esc(description)+'</p>':'')+'</div>'+heroMedia+'</div></section>'+
 '<div class="layout"><nav class="side" aria-label="'+t('프로젝트 탐색','Project navigation')+'">'+tabs.filter(x=>x[3]!==0).map(([v,i,name,total])=>'<a class="'+(v===docsView?'sel':'')+'" '+(v===docsView?'aria-current="page"':'')+' href="'+h(v)+'">'+icon(i,17)+'<span>'+name+'</span>'+(total?'<small>'+number(total)+'</small>':'')+'</a>').join('')+
 (hasLevels&&view?'<div class="levtitle" id="reading-level-label">'+t('읽기 수준','Reading level')+'</div><div class="level" aria-labelledby="reading-level-label" role="group">'+[1,2,3,4,5].map(k=>'<a '+(selected===k?'class="sel" aria-current="page" ':'')+'title="'+labels[k]+'" aria-label="'+t('레벨 ','Level ')+k+' · '+labels[k]+'" href="'+link(archive?'Lung-CT-Privacy-Project':project.id,'level','',{level:k})+'">'+k+'</a>').join('')+'</div>':'')+'</nav><section id="content"></section></div></div>';
}
const catColors=['#108d80','#59b68b','#d9a341','#dc7857','#6389ab','#978ca8'];
const readingLevels=[
 ['Beginner','입문','무엇을 만들었는지','Purpose and outcome'],
 ['Explorer','초급','작동 흐름','How it works'],
 ['Practitioner','중급','실행과 결과 확인','Run and inspect'],
 ['Advanced','고급','구현과 설계 근거','Implementation and design'],
 ['Expert','전문가','실험 근거와 한계','Evidence and limitations'],
];
function readingSteps(){
 const archive=project.id==='Lung-CT-Study-1-Archive';
 const cards=readingLevels.map(([en,ko,koDesc,enDesc],i)=>({name:t(ko,en),desc:t(koDesc,enDesc),k:i+1}))
  .filter(({k})=>archive||levelPath(k));
 if(!cards.length)return '';
 return '<section class="reader-start" aria-labelledby="start-level"><h2 id="start-level">'+t('읽기 수준 선택','Choose a reading level')+'</h2><div class="reader-level-choices">'+
 cards.map(({name,desc,k})=>'<a href="'+link(archive?'Lung-CT-Privacy-Project':project.id,'level','',{level:k})+'"><small>'+t('레벨 ','LEVEL ')+k+'</small><strong>'+name+'</strong><span>'+desc+'</span>'+icon('arrow',16)+'</a>').join('')+
 '</div></section>';
}
const lungRound12Guide='Conv1 블러 OK-NG 실험/12차/docs/차수설명.md';
function isLungRound12Guide(repo,file){
 return repo==='Lung-CT-Privacy-Project'&&(file===lungRound12Guide||file==='en/docs/lung12.md');
}
function overview({files,docs,revisions}){
 const groups=new Map();
 for(const path of files){
  const kind=isMD(path)?t('문서','Docs'):isPic(path)?t('이미지','Images'):/\.(json|csv|xlsx|tsv|parquet)$/i.test(path)?t('데이터','Data'):isText(path)?t('소스 · 텍스트','Source & text'):t('기타','Other');
  groups.set(kind,(groups.get(kind)||0)+1);
 }
 const rows=[...groups].sort((a,b)=>b[1]-a[1]);
 const quick=[...new Set([otherLang('README.md'),otherLang('docs/RESEARCH_STAGES.md'),otherLang('docs/PAPERS.md')])].filter(k=>Object.hasOwn(index,k));
 $('#content').innerHTML=readingSteps()+storyOverview(revisions)+
 (quick.length?'<section class="reader-quick section"><div class="reader-section-head"><h2>'+t('프로젝트 문서','Project documentation')+'</h2><a class="textlink" href="'+h('docs')+'">'+t('모든 문서','All documents')+' '+icon('arrow',14)+'</a></div><div class="reader-quick-list">'+quick.map(k=>fileRow(k)).join('')+'</div></section>':'')+
 (project.id==='Lung-CT-Privacy-Project'&&Object.hasOwn(index,lungRound12Guide)?'<p class="story-source"><a class="textlink" href="'+h('doc',otherLang(lungRound12Guide))+'"><span>'+t('12차 블러 성능 그래프','Round 12 blur performance chart')+'</span>'+icon('arrow',14)+'</a></p>':'')+
 (project.id==='Indoor-Air-Monitor-Project'&&!privateMode?'<div id="special"></div>':'')+'<details class="reader-repository"><summary>'+t('저장소 구성','Repository contents')+' <small>'+number(files.length)+t('개 파일',' files')+'</small></summary><div class="panel"><div class="bar" aria-hidden="true">'+rows.map((r,i)=>'<i style="width:'+r[1]/files.length*100+'%;background:'+catColors[i]+'"></i>').join('')+'</div><div class="legend">'+rows.map((r,i)=>'<span style="--c:'+catColors[i]+'">'+r[0]+' <b>'+number(r[1])+'</b></span>').join('')+'</div><div class="row"><a class="btn" href="'+h('files')+'">'+t('파일 탐색','Browse files')+'</a><a class="btn" href="'+h('compare')+'">'+t('두 파일 비교','Compare files')+'</a></div></div></details>';
 mountStoryExcerpts($('#story-timeline'));
 for(const button of document.querySelectorAll('[data-story-target]')){
  button.onclick=()=>{
   const target=document.getElementById(button.dataset.storyTarget);
   target.focus({preventScroll:true});
   target.scrollIntoView({block:'start'});
  };
 }
 if($('#special'))mountProjectChart(project.id,sequence,$('#special'));
}
function storyOverview(revisions){
 const story=typeof projectStories==='undefined'?null:projectStories[project.id];
 if(!story)return '';
 const [,summaryStages,metrics,source='README.md']=story;
 const [question,method,outcome]=projectEpisodes[project.id];
 const stages=(typeof projectDiagramDetails==='undefined'?null:projectDiagramDetails[project.id])||summaryStages;
 const repo=project.id;
 const usableSource=Object.hasOwn(index,source)?otherLang(source):otherLang('README.md');
 const history=revisions.filter(item=>item.order>=-3&&item.badge!==t('참고','Reference'));
 const artifacts=revisions.filter(item=>!history.includes(item));
 const storyItems=history.length?history:artifacts.filter(item=>item.order!==-5);
 const results=metrics.length?'<section class="story-results"><div class="reader-section-head"><h3>'+t('결과와 검증','Results and verification')+'</h3><a class="textlink" href="'+h('doc',usableSource)+'">'+t('근거 문서','Source')+' '+icon('arrow',14)+'</a></div><dl class="story-metrics">'+
  metrics.map(([value,ko,en])=>'<div><dt>'+esc(t(ko,en))+'</dt><dd>'+esc(value)+'</dd></div>').join('')+'</dl>'+storyComparison(repo)+'</section>':
  '<p class="story-source"><a class="textlink" href="'+h('doc',usableSource)+'">'+t('프로젝트 문서','Project documentation')+' '+icon('arrow',14)+'</a></p>';
 const chapter=(id,heading,copy,body='')=>'<section class="story-chapter" id="'+id+'" tabindex="-1"><h3>'+heading+'</h3><p class="story-copy">'+esc(t(...copy))+'</p>'+body+'</section>';
 const renderItems=(items,start=0)=>'<ol class="story-timeline" start="'+(start+1)+'">'+items.map((item,i)=>{
   const path=item.paths[0];
   const documentTitle=titleOf(path);
   const simple=/^(?:readme|차수설명|상세설명|개요)(?:\.md)?$/i.test(documentTitle);
   const heading=simple?(item.badge||fileName(path)):documentTitle;
   return '<li><span class="story-index" aria-hidden="true">'+String(i+start+1).padStart(2,'0')+'</span><div>'+
    (item.badge&&item.badge!==heading?'<small class="story-stage">'+esc(item.badge)+'</small>':'')+
    '<h4>'+esc(heading)+'</h4><p class="story-excerpt" data-path="'+esc(path)+'"></p>'+
    '<a class="textlink story-read-link" href="'+h('doc',path)+'"><span>'+t('이 차수 읽기','Read this revision')+'</span>'+icon('arrow',14)+'</a>'+
    (item.paths.length>1?'<details class="story-related"><summary>'+t('관련 문서','Related documents')+' '+number(item.paths.length-1)+'</summary>'+item.paths.slice(1).map(k=>fileRow(k)).join('')+'</details>':'')+
    '</div></li>';
 }).join('')+'</ol>';
 const shown=5;
 const timeline=storyItems.length?'<section class="story-chronology" id="story-timeline" data-repo="'+esc(repo)+'" tabindex="-1"><div class="reader-section-head"><h3>'+t('차수별로 읽기','Read by revision')+'</h3><a class="textlink" href="'+h('rounds')+'">'+t('차수 검색','Search revisions')+' '+icon('arrow',14)+'</a></div>'+
  renderItems(storyItems.slice(0,shown))+
  (storyItems.length>shown?'<details class="story-more"><summary>'+t('이어서 읽기','Continue reading')+' <span>'+number(storyItems.length-shown)+' '+t('개','more')+'</span></summary>'+renderItems(storyItems.slice(shown),shown)+'</details>':'')+
  '</section>':'';
 const stagesList='<ol class="story-flow" aria-label="'+t('작업 흐름','Workflow')+'">'+stages.map(([ko,en],i)=>'<li><span>'+String(i+1).padStart(2,'0')+'</span><strong>'+esc(t(ko,en))+'</strong></li>').join('')+'</ol>';
 const jumpLinks=[['story-start',t('시작','Start')],['story-method',t('진행','Process')],['story-outcome',t('결과','Outcome')],...(timeline?[['story-timeline',t('차수','Revisions')]]:[])];
 return '<details class="project-story" open><summary><span><strong>'+t('전체 보기','Full story')+'</strong></span></summary><div class="story-body">'+
  '<nav class="story-jumps" aria-label="'+t('이야기 목차','Story navigation')+'">'+jumpLinks.map(([id,title])=>'<button type="button" data-story-target="'+id+'">'+title+'</button>').join('')+'</nav>'+
  chapter('story-start',t('시작','Start'),question)+chapter('story-method',t('진행','Process'),method,stagesList)+chapter('story-outcome',t('결과','Outcome'),outcome,results)+timeline+'</div></details>';

}

let projectNoteRequest;
function mountStoryExcerpts(timeline){
 if(!timeline)return;
 projectNoteRequest??=getJSON('work/revision-notes.json?v=180').catch(()=>({}));
 const repo=timeline.dataset.repo;
 const timelineLanguage=lang;
 const observer=new IntersectionObserver(entries=>{
  if(!timeline.isConnected){observer.disconnect();return}
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const block=entry.target;
   observer.unobserve(block);
   const path=block.dataset.path;
   projectNoteRequest.then(notes=>{
    const approved=notes[repo]?.[path];
    if(approved)return approved;
    return contents(path,repo).then(text=>{
     const fragment=DOMPurify.sanitize(marked.parse(text),{RETURN_DOM_FRAGMENT:true});
     const paragraphs=[...fragment.querySelectorAll('p,ul>li')].map(p=>p.textContent.trim().replace(/\s+/g,' '));
     const excerpt=paragraphs.find(p=>p.length>=30&&p.length<520&&!/^(?:README|GitHub|LEVEL|레벨|원문|이 문서는 저장소)/i.test(p)&&!withheld.test(p));
     if(timelineLanguage&&!englishDocument(path)&&excerpt&&/[가-힣]/.test(excerpt))block.lang='ko';
     return excerpt?.length>225?excerpt.slice(0,220).replace(/\s+\S*$/,'')+'…':excerpt;
    });
   }).then(excerpt=>{
    if(!block.isConnected||!excerpt)return;
    if(timelineLanguage&&/[가-힣]/.test(excerpt)){
     block.textContent='Korean source';
     block.classList.add('story-source-language');
    }else{
     block.textContent=polishKorean(excerpt);
    }
   }).catch(()=>{});
  }
 },{rootMargin:'280px'});
 for(const block of timeline.querySelectorAll('[data-path]'))observer.observe(block);
 const lifecycle=new MutationObserver(()=>{
  if(!timeline.isConnected){observer.disconnect();lifecycle.disconnect();}
 });
 lifecycle.observe(root,{childList:true});
}
function natural(a,b){return a.localeCompare(b,'ko',{numeric:true})}
function fileRow(k,folder=false){
 const name=folder?fileName(k):titleOf(k);
 return '<a class="file" href="'+h(folder?'files':'doc',k)+'">'+icon(folder?'folder':isPic(k)?'image':isMD(k)?'file':'code',18)+'<span>'+esc(name)+(name!==fileName(k)||dirName(k)?'<small>'+esc(name!==fileName(k)?k:dirName(k))+'</small>':'')+'</span><small>'+(folder?'→':bytes(index[k]))+'</small></a>';
}
function browse(view,path,sec){
 if(view==='rounds'){browseRevisions(sec.revisions);return}
 const isFiles=view==='files',prefix=path?path+'/':'';
 const items=(view==='docs'?sec.docs:view==='gallery'?sec.pictures:sec.files)
  .filter(file=>!prefix||file.startsWith(prefix)).sort(natural);
 const folders=new Set(),directFolders=new Set();
 if(isFiles){
  for(const file of items){
   let dir=dirName(file);
   while(dir&&dir!==path&&!folders.has(dir)){
    folders.add(dir);
    if(dirName(dir)===path)directFolders.add(dir);
    dir=dirName(dir);
   }
  }
 }
 const sortedFolders=[...folders].sort(natural);
 const visibleFolders=[...directFolders].sort(natural);
 const immediate=isFiles?[...visibleFolders,...items.filter(file=>dirName(file)===path)]:[];
 const crumbs=path?'<div class="crumb"><a href="'+h('files')+'">/</a> '+path.split('/').map((s,i)=>'<a href="'+h('files',path.split('/').slice(0,i+1).join('/'))+'">'+esc(s)+'</a>').join(' / ')+'</div>':'';
 const limit=view==='gallery'?18:50;
 const searchView=sequence;
 const matches=makeSearch(isFiles?[...sortedFolders,...items]:items,k=>k+' '+(folders.has(k)?fileName(k):titleOf(k)),()=>searchView===sequence);
 const titlesByView={
  rounds:[t('차수별 기록','Revision history'),t('차수 문서 검색','Search revisions')],
  docs:[t('모든 문서','All documents'),t('문서 제목 · 경로 검색','Search document titles and paths')],
  gallery:[t('이미지','Images'),t('이미지 검색','Search images')],
  files:[t('파일 탐색','Browse files'),t('이름 · 폴더 검색','Search files and folders')]
 };
 const [heading,placeholder]=titlesByView[view];
 $('#content').innerHTML='<div class="reader-section-head"><h2>'+heading+'</h2></div><div class="reader-browse-toolbar">'+searchBox(placeholder)+'<span class="count" id="count" role="status" aria-live="polite"></span></div>'+crumbs+'<div id="collection" tabindex="-1"></div><nav class="controls" id="paging" aria-label="'+t('검색 결과 페이지','Search result pages')+'"></nav>';
 const input=$('#search');
 const saved=params();
 input.value=saved.q||'';
 $('#clear-search').hidden=!input.value;
 let page=Math.max(0,Math.floor(Number(saved.page)||1)-1);
 const show=()=>{
  const query=input.value.trim();
  const found=!query&&isFiles?immediate:matches(query);
  const pages=Math.max(1,Math.ceil(found.length/limit));
  page=Math.min(page,pages-1);
  const slice=found.slice(page*limit,(page+1)*limit);
  $('#count').textContent=number(found.length)+t('개',' items');
  $('#collection').className=view==='gallery'?'gallery':'';
  $('#collection').innerHTML=slice.map(k=>view==='gallery'?'<a href="'+h('doc',k)+'"><img loading="lazy" alt="'+esc(fileName(k))+'" src="'+esc(imageURL(k))+'">'+esc(fileName(k))+'</a>':fileRow(k,folders.has(k))).join('')||stateCard(t('일치하는 항목이 없습니다','No items match'),t('검색어나 폴더를 바꿔 보세요.','Try a different search term or folder.'));
  $('#paging').innerHTML=pages>1?'<button id="prev" '+(!page?'disabled':'')+'>'+t('이전','Previous')+'</button><span aria-live="polite">'+(page+1)+' / '+pages+'</span><button id="next" '+(page+1>=pages?'disabled':'')+'>'+t('다음','Next')+'</button>':'';
  for(const [id,d] of [['prev',-1],['next',1]])if($('#'+id))$('#'+id).onclick=()=>{
   page+=d;show();
   $('#collection').focus({preventScroll:true});
   input.scrollIntoView({block:'nearest'});
  };
  const destination=h(view,path,{q:query,page:page?page+1:''});
  if(destination!==location.hash)history.replaceState(history.state,'',destination);
 };
 attachSearch(()=>{page=0;show()});show();
}
function imageURL(file){return privateMode?disk.images?.[file]||'':raw(project.id,file)}
const withheld=/face[-_ ](?:recognition[-_ ]benchmark|ct[-_ ]transfer|project-name|publication-withdrawal)|queued-face-|\brr[0-9][-_ ]project|[a-z]:[\\/]+(?:users|202[56])[\\/]+|gh[pousr]_[A-Za-z0-9]{32,}|github_pat_[A-Za-z0-9_]{30,}/i;
function safePublicText(text){
 if(privateMode||!withheld.test(text))return text;
 return text.split('\n').filter(line=>!withheld.test(line)).join('\n');
}
async function contents(file,repo=project.id){
 if(privateMode){
    if(Object.hasOwn(disk.text,file))return disk.text[file];
    throw Error('Local selection required');
 }
 const res=await fetch(raw(repo,file));
 if(!res.ok)throw Error(String(res.status));
 return safePublicText(await res.text());
}
function compare({files}){
 const textFiles=files.filter(f=>isText(f)&&index[f]<750000).sort(natural);
 const opts=textFiles.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join('');
 $('#content').innerHTML='<section class="reader-compare panel"><div class="reader-section-head"><div><h2>'+t('두 파일 비교','Compare two files')+'</h2><p class="caption">'+t('750 KB 이하 텍스트 파일을 선택하세요.','Choose text files under 750 KB.')+'</p></div></div><div class="stack"><label for="left">'+t('기준 파일','Base file')+'<select id="left">'+opts+'</select></label><label for="right">'+t('대상 파일','Comparison file')+'<select id="right">'+opts+'</select></label></div><button id="run"'+(!textFiles.length?' disabled':'')+'>'+t('차이 보기','Show changes')+'</button><div id="difference" aria-live="polite"></div></section>';
 const candidates=textFiles.filter(x=>x.endsWith('/README.md')&&/\d+차/.test(x));
 const base=candidates.at(-2)||textFiles.find(s=>s==='README.md')||textFiles[0];
 $('#left').value=base||'';$('#right').value=candidates.at(-1)||textFiles.find(s=>s!==base)||base||'';
 const left=$('#left'),right=$('#right'),btn=$('#run'),result=$('#difference');
 const repo=project.id;
 let request=0;
 const reset=()=>{
  request++;
  result.replaceChildren();
  btn.disabled=!left.value||!right.value;
 };
 left.onchange=right.onchange=reset;
 btn.onclick=async()=>{
  const source=left.value,target=right.value;
  if(!source||!target)return;
  const current=++request;
  if(source===target){result.textContent=t('같은 파일을 선택했습니다.','The same file is selected.');return}
  btn.disabled=true;result.textContent=t('비교 중…','Comparing…');
  try{
   const [a,b]=await Promise.all([contents(source,repo),contents(target,repo)]);
   if(current!==request||!result.isConnected)return;
   if(a===b){result.textContent=t('두 파일의 내용이 같습니다.','Both files have identical content.');return}
   const d=Diff.diffLines(a,b,{timeout:1500,maxEditLength:3500});
   if(!d){result.textContent=t('차이가 커서 세부 비교 한도를 넘었습니다.','The differences exceed the in-browser comparison limit.');return}
   const plus=d.filter(k=>k.added).reduce((n,k)=>n+k.count,0),minus=d.filter(k=>k.removed).reduce((n,k)=>n+k.count,0);
   result.innerHTML='<p class="hint">'+t('추가','Added')+' +'+plus+' · '+t('삭제','Removed')+' −'+minus+'</p><pre>'+d.map(x=>'<span class="'+(x.added?'ins':x.removed?'del':'')+'">'+esc(x.value)+'</span>').join('')+'</pre>';
  }catch{
   if(current===request&&result.isConnected)result.textContent=t('파일을 읽지 못했습니다. GitHub 원문을 확인하세요.','Unable to read the selected files.');
  }finally{
   if(current===request&&btn.isConnected)btn.disabled=false;
  }
 };
}


function resolveLink(value,file){
 if(!value||(!privateMode&&withheld.test(safeDecode(value))))return '';
 const route=params();
 const levelFor=anchor=>anchor.match(/^(?:user-content-)?reading-level-([1-5])$/i)?.[1]||route.level;
 const sameDocument=anchor=>h(route.view||'doc',route.file||'',{level:levelFor(anchor),anchor});
 if(value.startsWith('#'))return sameDocument(safeDecode(value.slice(1)));
 let url;
 try{url=new URL(value,'https://github.com/PUVKID/'+project.id+'/blob/main/'+enc(file))}catch{return ''}
 if(!['https:','mailto:'].includes(url.protocol))return '';
 const match=url.hostname==='github.com'&&url.pathname.match(/^\/PUVKID\/([^/]+)(?:\/(tree|blob)\/(?:main|HEAD)\/?(.*))?$/);
 if(!match||!catalog.some(p=>p.id===match[1]))return url.href;
 const target=safeDecode(match[3]||'').replace(/\/$/,'');
 if(!target)return link(match[1]);
 const folder=match[2]==='tree'||(project.id===match[1]&&!Object.hasOwn(index,target)&&Object.keys(index).some(k=>k.startsWith(target+'/')));
 const anchored=safeDecode(url.hash.slice(1));
 if(match[1]===project.id&&target===file&&anchored)return sameDocument(anchored);
 return link(match[1],folder?'files':'doc',target,{anchor:anchored,level:!folder&&isMD(target)?levelFor(anchored):''});
}
function markdown(text,file,container,{omitTitle=false}={}){
 const node=document.createElement('article');
 text=safePublicText(text).replace(/<!-- language-choice:start -->([\s\S]*?)<!-- language-choice:end -->/g,(_,x)=>x.includes('|')?x.replace(/^🔵.*$/gm,''):'').replace(/<!-- readme-header32:start -->[\s\S]*?<!-- readme-header32:end -->/g,'');
 node.className='doc';node.lang=container.dataset.sourceLanguage||document.documentElement.lang;
 const clean=DOMPurify.sanitize(marked.parse(text.replace(/<!-- ky-reader:start -->[\s\S]*?<!-- ky-reader:end -->/g,'')),{
  ALLOWED_TAGS:['h1','h2','h3','h4','h5','h6','a','p','div','span','img','details','summary','strong','b','em','i','s','code','pre','kbd','table','thead','tbody','tr','th','td','ul','ol','li','br','sup','sub','hr','blockquote','small','del','ins'],
  ALLOWED_ATTR:['href','src','alt','title','colspan','rowspan','id','name','open','width','height','start'],ALLOW_DATA_ATTR:false,RETURN_DOM_FRAGMENT:true
 });
 const fragment=clean;
 const anchors=new Map();
 for(const item of fragment.querySelectorAll('[id],[name]')){
  for(const k of ['id','name']){if(item.hasAttribute(k))anchors.set(item.getAttribute(k),item);item.removeAttribute(k)}
 }
 for(const anchor of fragment.querySelectorAll('a[href]')){
  const value=anchor.getAttribute('href');
  const dest=resolveLink(value,file);
  if(!dest){anchor.removeAttribute('href');continue}
  anchor.href=dest;
  if(dest.startsWith('https:')){anchor.target='_blank';anchor.rel='noopener noreferrer'}
 }
 for(const img of fragment.querySelectorAll('img')){
  const original=img.getAttribute('src')||'';
  if(decorativeArt(original,img.alt)||original.endsWith('assets/ky/section.svg')){img.remove();continue}
  if(/assets\/readme\/(flow-|language-|level-|icon\.)/.test(original)){
    if(img.parentElement.tagName==='A'&&!img.parentElement.textContent.trim()&&original.includes('level-'))img.replaceWith(document.createTextNode(img.alt));
    else img.remove();
    continue;
  }
  try{
   const path=documentImagePath(project.id,file,original,index,privateMode);
   if(path===null||decorativeArt(path)||path.endsWith('assets/ky/section.svg')){img.remove();continue}
   img.loading='lazy';img.src=raw(project.id,path);img.removeAttribute('height');
  }catch{img.remove()}
 }
 node.append(fragment);
 const levelDocument=/^(?:en\/)?docs\/(?:levels\/level-?|읽기안내\/레벨)[1-5](?:\.en)?\.md$/i.test(file);
 if(levelDocument){
   for(const tag of node.querySelectorAll('p,a,h2,h3')){
     const walker=document.createTreeWalker(tag,NodeFilter.SHOW_TEXT);
     while(walker.nextNode()){
       const text=walker.currentNode;
       if(project.id==='PXE-Touch-Macro-Project'){
         text.nodeValue=text.nodeValue.replace(/^현재 (?=31차 3\.1\.0은)/,'').replace(/^현재 검사$/,'31차 검증 결과');
       }
       if(project.id==='Codex-Orbit'){
         text.nodeValue=text.nodeValue.replace(/^현재 35차는 /,'35차는 ');
       }
       if(project.id==='Upbit-Paper-Trading-Project'){
         text.nodeValue=text.nodeValue.replace(/^Latest (Round)\s*(\d+)$/i,'$1 $2');
       }
     }
   }
 }
 const longRepeats=new Set([
  '아래는 기존 첫 화면의 실질 구성 전체입니다.',
  '각 항목의 개념은 이 페이지의 풀이와 연결하고, 실제 표·코드·그림·상세 조건은 원문 공통 근거에서 확인합니다.',
  '이 문서는 저장소 방문자가 원하는 깊이에서 프로젝트를 읽도록 돕습니다.'
 ]);
 for(const paragraph of node.querySelectorAll('p')){
   if(paragraph.childElementCount===0&&longRepeats.has(paragraph.textContent.trim()))paragraph.remove();
 }
 const pageTitle=container.querySelector('.doc-name');
 if(node.lang==='ko'){
   for(const heading of node.querySelectorAll('h1,h2,h3,h4,details>summary')){
     const label=/\bLEVEL\s+([1-5])\s*[·:–-]\s*(Beginner|Explorer|Practitioner|Advanced|Expert)\b/gi;
     const walker=document.createTreeWalker(heading,NodeFilter.SHOW_TEXT);
     while(walker.nextNode())walker.currentNode.nodeValue=walker.currentNode.nodeValue.replace(label,(_,k)=>'레벨 '+k+' · '+readingLevels[Number(k)-1][1]);
   }
   for(const anchor of node.querySelectorAll('a')){
     const match=anchor.textContent.trim().match(/^LEVEL\s+([1-5])(?:\s*[·:–-]\s*(?:Beginner|Explorer|Practitioner|Advanced|Expert))?$/i);
     if(match)anchor.textContent='레벨 '+match[1]+(match[0].match(/beginner|explorer|practitioner|advanced|expert/i)?' · '+readingLevels[Number(match[1])-1][1]:'');
   }
 }
 const originalHeading=new Map([...node.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(heading=>[heading,heading.textContent.trim()]));
 const textNodes=document.createTreeWalker(node,NodeFilter.SHOW_TEXT,{
   acceptNode(text){
     if(!/[가-힣]/.test(text.nodeValue)||text.parentElement.closest('code,pre,kbd,samp'))return NodeFilter.FILTER_REJECT;
     const parent=text.parentElement;
     const a=parent.closest('a');
     const visible=(a||parent).textContent.trim();
     if(/^(?:[a-z]:[\\/].*|https?:\/\/.*)$/i.test(visible))return NodeFilter.FILTER_REJECT;
     if(/\.(?:md|txt|py|csv|ts|json|png|apk|zip)$/i.test(visible)&&(a||/[/\\_]/.test(visible)))return NodeFilter.FILTER_REJECT;
     return NodeFilter.FILTER_ACCEPT;
   }
 });
 while(textNodes.nextNode()){
   const item=textNodes.currentNode;
   item.nodeValue=polishKorean(item.nodeValue);
 }
 const firstHeading=node.querySelector('h1');
 if(omitTitle&&firstHeading)firstHeading.remove();
 const headingKey=value=>value.normalize('NFC').toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
 if(pageTitle&&firstHeading&&headingKey(pageTitle.textContent)===headingKey(firstHeading.textContent))pageTitle.hidden=true;
 node.querySelectorAll('p').forEach(p=>{if(!p.textContent.trim()&&!p.querySelector('img'))p.remove()});
 node.querySelectorAll('table').forEach(table=>{
  const box=el('div');box.className='scroll';table.replaceWith(box);box.append(table);
  box.setAttribute('role','region');box.setAttribute('aria-label',t('자료 표','Data table'));box.tabIndex=0;
  const head=table.tHead?.rows[0]||table.rows[0];if(!head)return;
  const columns=[...head.cells].map(c=>c.textContent.trim());
  const rows=[...table.rows].slice(1);
  const simple=columns.length>1&&rows.length&&rows.every(r=>r.cells.length===columns.length&&[...r.cells].every(c=>c.colSpan===1&&c.rowSpan===1));
  const title=columns.join(' · ').slice(0,130);
  if(title)box.setAttribute('aria-label',title);
  if(!simple)return;
  for(const cell of head.cells)if(cell.tagName==='TH')cell.scope='col';
  const numeric=columns.map((_,i)=>rows.filter(r=>/^[+−<>≈~-]?\d[\d., ]*(?:\s?(?:%|ms|px|s|회|장|건|개|초|MB|GB))?$/.test(r.cells[i].textContent.trim())).length>=rows.length*.7);
  const compact=columns.length<=3||columns.length<=6&&numeric.filter(Boolean).length<2;
  table.classList.add(compact?'records':'matrix');
  for(const row of rows){
    for(const [i,cell] of [...row.cells].entries()){
     if(numeric[i])cell.classList.add('num');
     if(i===0)cell.classList.add('keycell');
     if(compact&&i>0)cell.setAttribute('data-label',columns[i]);
    }
  }
  if(!compact)head.cells[0].classList.add('keycell');
  if(node.querySelectorAll('.source-graph').length<2)presentMeasuredTable(box,columns,rows);
 });
 for(const img of node.querySelectorAll('img')){
  if(!img.closest('table')&&img.parentElement?.tagName==='P'&&img.parentElement.childElementCount===1&&!img.parentElement.textContent.trim())img.parentElement.classList.add('illustration');
 }
 for(const heading of node.querySelectorAll('h2,h3')){
  if(heading.nextElementSibling?.tagName==='P')heading.nextElementSibling.classList.add('lead');
 }

 const makeSlug=text=>text.toLowerCase().replace(/[^\p{L}\p{N} \-_]/gu,'').replace(/ /g,'-');
 for(const [heading,original] of originalHeading){
   const old=makeSlug(original),fixed=makeSlug(heading.textContent.trim());
   if(old!==fixed||!heading.matches('h2,h3')){
    if(old&&!anchors.has(old))anchors.set(old,heading);
    if(fixed&&!anchors.has(fixed))anchors.set(fixed,heading);
   }
 }
 const headings=[...node.querySelectorAll('h2,h3')].filter(item=>item.textContent.trim());
 const wrapper=el('div');wrapper.className='reader-document';
 const current=params().anchor;
 const findAnchor=(key='')=>anchors.get(key)||anchors.get(key.startsWith('user-content-')?key.slice(13):'user-content-'+key);
 const used=new Set();
 const seen=new Set();
 const tocLinks=[];
 function move(target,anchor){
   if(!target)return;
   for(let x=target;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;
   if(anchor){
     const q=params();
     const next=link(project.id,q.view||'doc',q.file||'',{level:q.level,anchor});
     if(next!==location.hash)history.pushState(history.state,'',next);
     for(const [slug,a] of tocLinks){if(slug===anchor)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
   }
   if(target.matches('h1,h2,h3,h4,h5,h6')){target.tabIndex=-1;target.focus({preventScroll:true})}
   target.scrollIntoView({block:'start'});
 }
 node.addEventListener('click',event=>{
   const anchor=event.target.closest('a[href^="#project="]');
   if(!anchor||event.defaultPrevented||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
   const q=params(),destination=Object.fromEntries(new URLSearchParams(anchor.hash.slice(1)));
   if(destination.project!==q.project||destination.view!==q.view||destination.level!==q.level||(destination.file||'')!==(q.file||''))return;
   const target=findAnchor(destination.anchor);
   if(!target?.isConnected)return;
   event.preventDefault();
   move(target,destination.anchor);
 });
 if(headings.length>2){
   wrapper.classList.add('with-toc');
   const toc=el('details','<summary>'+t('문서 목차','On this page')+' <small>'+headings.length+'</small></summary>');toc.className='toc';
   toc.open=matchMedia('(min-width:1260px)').matches;
   const nav=el('nav');nav.className='toc-nav';nav.setAttribute('aria-label',t('문서 목차','On this page'));
   for(const item of headings){
     if(seen.has(item))continue;seen.add(item);
     const title=item.textContent.trim();
     const base=makeSlug(title)||'section';
     let slug=base;
     for(let i=1;used.has(slug)||anchors.has(slug)&&anchors.get(slug)!==item;i++)slug=base+'-'+i;
     used.add(slug);anchors.set(slug,item);
     const a=el('a',esc(title));a.dataset.depth=item.tagName.slice(-1);
     const q=params();
     a.href=link(project.id,q.view||'doc',q.file||'',{level:q.level,anchor:slug});
     a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();move(item,slug)};
     tocLinks.push([slug,a]);nav.append(a);
   }
   toc.append(nav);wrapper.append(toc);
 }else{
   for(const item of headings){
     const slug=makeSlug(item.textContent.trim());
     if(slug&&!anchors.has(slug))anchors.set(slug,item);
   }
 }
 const wallpaperTables=project.id==='PUVKID'&&/^(?:en\/docs\/levels\/|docs\/읽기안내\/)/.test(file)?
   [...node.querySelectorAll('.scroll')].filter(box=>/Shuckle\s+Wallpaper\s+6차/i.test(box.textContent)): [];
 for(const box of wallpaperTables)box.remove();
 // Group top-level sections visually without changing the source order or anchor targets.
 let chapter;
 for(const item of [...node.children]){
   if(item.tagName==='H2'){
     chapter=el('section');chapter.className='reader-chapter';
     item.before(chapter);
   }
   if(chapter)chapter.append(item);
 }
 if(wallpaperTables.length){
   const wallpaper=el('details','<summary>'+t('배경화면 · 6차','Wallpaper · Round 6')+'</summary>');
   wallpaper.append(...wallpaperTables);node.append(wallpaper);
 }
 wrapper.append(node);container.append(wrapper);
 const incoming=current&&findAnchor(current);
 if(incoming){
   for(const [slug,a] of tocLinks)if(slug===current)a.setAttribute('aria-current','location');
   requestAnimationFrame(()=>{if(incoming.isConnected)move(incoming);});
 }
}

const englishDocument=file=>/(?:^|\/)en\/|\.en\.md$/i.test(file);
const backgroundRevision=group=>group.order<=-4||/^(?:CHANGELOG|docs\/(?:REVISION_INDEX|VERSIONS))\.md$/i.test(group.key);
const revisionLabel=group=>group.badge||titleOf(group.paths[0]);
const revisionSeries=group=>{
 const key=group.key;
 const parts=key.split('/');
 const folder=parts.findIndex(part=>/^(?:\d+차|v?\d+\.\d+\.\d+)$/.test(part));
 if(folder>=0)return parts.slice(0,folder).join('/')+'/';
 const named=key.match(/^(.*?)(?:\d+차|\d+)\.md$/i);
 return named?.[1]??null;
};

const levelFragment=/^(?:LEVEL|레벨)\s+([1-5])\b/i;

let readerFactsRequest;
function readerGuide(container,file,level,seq){
 const article=container.querySelector('article.doc');
 if(privateMode||!article)return;
 const all=sections().revisions.filter(group=>!backgroundRevision(group));
 const selected=all.findIndex(group=>group.paths.includes(file));
 const topic=selected<0?readingTopics[project.id]?.[level-1]:null;
 const projectId=project.id;
 if(!topic&&selected<0)return;
 const facts=()=>readerFactsRequest??=getJSON('work/reader-facts.json?v=194').catch(()=>({}));
 const notesFor=(notes,path)=>lang&&!englishDocument(path)?reviewedEnglishRevisions[projectId]?.[path]:notes[projectId]?.[path];
 const context=el('section');context.className='reader-journey';
 const tableFor=(groups,current='',selectedLevel=level)=>{
    const markup='<div class="journey-scroll" role="region" aria-label="'+t('차수와 근거','Revisions and evidence')+'" tabindex="0"><table><thead><tr><th scope="col">'+t('차수','Revision')+'</th><th scope="col">'+t('변경과 확인','Change and evidence')+'</th></tr></thead><tbody>'+
     groups.map(group=>{
      const path=group.paths[0],badge=polishKorean(revisionLabel(group)),heading=titleOf(path);
      const plain=/^(?:readme|차수설명|상세설명|개요)(?:\.md)?$/i.test(heading);
      const source=lang&&!englishDocument(path)?' <small>'+t('한국어 원문','Korean source')+'</small>':'';
      const active=group.key===current;
      return '<tr'+(active?' class="journey-current"':'')+'><th scope="row"><a href="'+h('doc',path,{level:selectedLevel})+'"'+(active?' aria-current="step"':'')+'>'+esc(badge)+'</a>'+source+'</th><td>'+
       (!plain&&heading!==badge?'<strong>'+esc(heading)+'</strong>':'')+'<div data-source-note="'+esc(path)+'"></div></td></tr>';
     }).join('')+'</tbody></table></div>';
    const sub=el('div',markup);
    facts().then(notes=>{
     if(seq!==sequence||!sub.isConnected)return;
     for(const slot of sub.querySelectorAll('[data-source-note]')){
      const path=slot.dataset.sourceNote;
      const record=notesFor(notes,path);
      if(!record)continue;
      for(const [i,note] of record.entries()){
       if(!note||withheld.test(note))continue;
       const content=el('p');
       if(i===1)content.append(el('b',t('확인','Evidence')),' ');
       content.append(polishKorean(note));slot.append(content);
      }
     }
    }).catch(()=>{});
    return sub;
 };
 if(topic){
    context.innerHTML='<p class="journey-focus">'+esc(t(...topic))+'</p>';
    const levels=el('nav');levels.className='journey-levels';levels.setAttribute('aria-label',t('읽기 수준','Reading levels'));
    levels.innerHTML=readingLevels.map(([en,ko],i)=>'<a href="'+h('level','',{level:i+1})+'"'+(i+1===level?' aria-current="page"':'')+'>'+esc(t(ko,en))+'</a>').join('');
    context.append(levels);
    if(all.length){
     const series=el('details');series.className='journey-series';
     series.innerHTML='<summary>'+t('첫 차수부터 읽기','Start at the first revision')+' <small>'+number(all.length)+'</small></summary>';
     const start=el('a',t('첫 차수 열기','Open first revision')+' '+icon('arrow',15));
     start.className='textlink journey-start';start.href=h('doc',all[0].paths[0],{level});
     series.append(start);
     series.addEventListener('toggle',()=>{if(series.open&&!series.querySelector('table'))series.append(tableFor(all));});
     context.append(series);
    }
 }else{
    const active=all[selected];
    const translation=lang&&!englishDocument(file)?reviewedEnglishRevisions[projectId]?.[file]:null;
    if(translation){
     const summary=el('section');summary.className='journey-translation';
     summary.append(el('h3','English summary'));
     for(const entry of translation)summary.append(el('p',esc(entry)));
     context.append(summary);
    }
    let activeLevel=level>=1&&level<=5?level:0;
    const steps=[...article.querySelectorAll('h2,h3,h4,details>summary')].filter(heading=>levelFragment.test(heading.textContent.trim()));
    const qualifying=new Map();
    for(const heading of steps){
     const number=Number(heading.textContent.trim().match(levelFragment)[1]);
     if(!qualifying.has(number))qualifying.set(number,heading);
    }
    if(qualifying.size>1){
     const levels=el('nav');levels.className='journey-levels';levels.setAttribute('aria-label',t('이 문서의 읽기 수준','Reading levels in this document'));
     function jump(heading){
      for(let parent=heading;parent;parent=parent.parentElement)if(parent.tagName==='DETAILS')parent.open=true;
      heading.tabIndex=-1;heading.focus({preventScroll:true});heading.scrollIntoView({block:'start'});
     }
     for(const [i,heading] of qualifying){
      const [en,ko]=readingLevels[i-1],button=el('button',esc(t(ko,en)));
      button.type='button';
      button.onclick=()=>{
       activeLevel=i;
       for(const other of levels.querySelectorAll('button'))other.setAttribute('aria-pressed',String(other===button));
       const route=new URL(location.href),query=new URLSearchParams(route.hash.slice(1));
       query.set('level',String(i));query.delete('anchor');route.hash=query.toString();
       history.replaceState(history.state,'',route);
       for(const a of container.querySelectorAll('.journey-pager a,.journey-selected,.journey-scroll a')){
        const href=new URLSearchParams(a.hash.slice(1));
        href.set('level',String(i));href.delete('anchor');a.hash=href.toString();
       }
       jump(heading);
      };
      button.setAttribute('aria-pressed',String(activeLevel===i));
      levels.append(button);
     }
     context.append(levels);
     if(activeLevel&&qualifying.has(activeLevel)){
      const chosen=qualifying.get(activeLevel);
      if(chosen.parentElement.tagName==='DETAILS')chosen.parentElement.open=true;
      const hint=el('a',t('선택한 수준으로 이동','Go to the selected level')+' '+icon('arrow',15));hint.href=h('doc',file,{level:activeLevel,anchor:'user-content-reading-level-'+activeLevel});
      hint.className='textlink journey-selected';
      hint.onclick=event=>{event.preventDefault();jump(qualifying.get(activeLevel));};
      context.append(hint);
     }
    }
    const scope=revisionSeries(active);
    const scoped=scope===null?[]:all.filter(entry=>revisionSeries(entry)===scope);
    const siblings=scoped.length>1?scoped:all;
    const currentIndex=siblings.indexOf(active);
    const previous=siblings.slice(0,currentIndex).reverse().find(entry=>entry.order!==active.order||!active.order);
    const next=siblings.slice(currentIndex+1).find(entry=>entry.order!==active.order||!active.order);
    const pager=el('nav');pager.className='journey-pager';pager.setAttribute('aria-label',t('이전·다음 차수','Previous and next revisions'));
    const make=(entry,ko,en)=>entry?'<a href="'+h('doc',entry.paths[0],{level:activeLevel})+'"><small>'+t(ko,en)+'</small><strong>'+esc(revisionLabel(entry))+'</strong></a>':'<span></span>';
    pager.innerHTML=make(previous,'이전 차수','Previous revision')+make(next,'다음 차수','Next revision');
    if(previous||next){
      context.append(pager);
      const end=pager.cloneNode(true);end.classList.add('journey-footer');
      article.after(end);
    }
    if(activeLevel&&levelPath(activeLevel)){
     const back=el('a',t('같은 수준의 전체 안내','Project guide at this level'));
     back.href=h('level','',{level:activeLevel});back.className='textlink journey-selected';context.append(back);
    }
    const series=el('details');series.className='journey-series';
    const shortSeries=siblings!==all;
    series.innerHTML='<summary>'+(shortSeries?t('같은 실험·개발 흐름의 차수','Revisions in this series'):t('전체 차수와 근거','All revisions and evidence'))+' <small>'+number(siblings.length)+'</small></summary>';
    series.addEventListener('toggle',()=>{if(series.open&&!series.querySelector('table'))series.append(tableFor(siblings,active.key,activeLevel));});
    context.append(series);
 }
 const wrapper=article.closest('.reader-document');
 if(wrapper)wrapper.before(context);
}

function presentMeasuredTable(box,columns,rows){
 if(rows.length<2||rows.length>8||columns.length<2)return;
 const metricIndex=columns.findIndex((column,i)=>i>0&&/^(?:accuracy|precision|recall|f1(?: score)?|(?:macro )?auc|map(?:50(?:[–-]95)?)?|missing rate|outlier rate|정확도|정밀도|재현율|누락률|이상치율)(?:\s*(?:\(%\)|%))?$/i.test(column));
 if(metricIndex<1)return;
 const values=rows.map(r=>[r.cells[0].textContent.trim(),r.cells[metricIndex].textContent.trim()]);
 const rated=value=>/^\d{1,3}(?:\.\d+)?\s*%$/.test(value)&&parseFloat(value)<=100;
 const ratio=value=>/^(?:0(?:\.\d+)?|1(?:\.0+)?)$/.test(value);
 const percentages=values.every(([,value])=>rated(value));
 if(!percentages&&!values.every(([,value])=>ratio(value)))return;
 if(values.some(([label])=>!label||label.length>60)||new Set(values.map(([label])=>label)).size!==values.length)return;
 const graphic=el('details');graphic.className='source-graph';
 const chart=el('figure');chart.className='story-chart';
 chart.append(el('figcaption',esc(columns[metricIndex])));
 const list=el('ul');
 for(const [label,value] of values){
  const item=el('li'),measure=el('meter');
  measure.max=percentages?100:1;measure.value=parseFloat(value);measure.setAttribute('aria-label',label);
  item.append(el('b',esc(label)),measure,el('span',esc(value)));list.append(item);
 }
 chart.append(list);
 graphic.append(el('summary',t('그래프로 비교','Compare in a chart')),chart);
 box.after(graphic);
}

async function reader(view,path,seq){
 const level=Number(params().level);
 let file=path||otherLang('README.md');
 if(view==='level')file=levelPath(level)||file;
 if(view==='papers')file=otherLang('docs/논문목록.md');
 const target=$('#content');
 if(!Object.hasOwn(index,file)){
   if(Object.keys(index).some(k=>k.startsWith(file+'/'))){browse('files',file,sections());return}
   target.innerHTML=stateCard(t('파일을 찾지 못했습니다','File unavailable'),t('프로젝트 파일 목록에서 경로를 확인해 주세요.','Check the project file index for the path.'))+'<a class="btn" href="'+h('files')+'">'+t('파일 탐색','Files')+'</a>';
   return;
 }
 const name=esc(file),url=github(project.id,file);
 const fileTitle=titleOf(file);
 const levelNames=['',...readingLevels.map(([en,ko])=>t(ko,en))];
 const levelForPath=view==='level'?level:[1,2,3,4,5].find(k=>[levelPath(k),otherLang(levelPath(k)||'',!lang)].includes(path));
 const title=levelForPath?label(project):fileTitle;
 const round=path?.split('/').find(part=>/^(?:\d+차|v?\d+\.\d+\.\d+)$/.test(part));
 const type=view==='papers'?t('논문','Publications'):round?t('차수별 기록','Revisions'):isMD(file)?t('문서','Document'):t('파일','File');
 const levelLabel=levelNames[levelForPath]?' <b>'+t('레벨 ','Level ')+levelForPath+' · '+levelNames[levelForPath]+'</b>':'';
 const koOnly=lang&&!englishDocument(file)&&(Boolean(levelForPath)||sections().revisions.some(group=>group.paths.includes(file)));
 target.dataset.sourceLanguage=koOnly?'ko':(englishDocument(file)?'en':t('ko','en'));
 const guide=level>=1&&level<=5?level:1;
 const englishGuide=englishDocument(levelPath(guide)||'')?'<a class="textlink" href="'+h('level','',{level:guide})+'">English guide at this level</a>':'';
 target.innerHTML='<div class="spread doc-toolbar"><div><div class="reader-doc-meta">'+(levelLabel||esc(type)+(round?' <b>'+esc(round)+'</b>':''))+'</div>'+(view==='papers'?'':'<h2 class="doc-name">'+esc(title)+'</h2>')+'<div class="crumb"><a href="'+h('files',dirName(file))+'">'+name+'</a></div></div><a class="btn" href="'+url+'">'+t('원문','GitHub')+icon('ext',15)+'</a></div>'+(koOnly?'<p class="reader-language-source" lang="en">Korean source'+(englishGuide?' · '+englishGuide:'')+'</p>':'');
 if(isPic(file)&&!privateMode&&!decorativeArt(file)){target.innerHTML+='<a href="'+esc(imageURL(file))+'"><img class="photo" src="'+esc(imageURL(file))+'" alt="'+esc(fileName(file))+'"></a>';return}
 if(!isText(file)||index[file]>4000000){
   target.innerHTML+='<div class="panel"><h2>'+esc(fileName(file))+'</h2><p>'+bytes(index[file])+'</p><a class="textlink" href="'+url+'">'+t('GitHub에서 보기 ↗','View on GitHub ↗')+'</a></div>';return
 }
 const loading=el('div',stateCard(t('문서를 불러오는 중','Loading document'),t('저장소에서 파일을 읽고 있습니다.','Reading the file from the repository.'),'loading'));loading.setAttribute('role','status');target.append(loading);
 try{
   const text=await contents(file);
   if(seq!==sequence)return;
   loading.remove();
   if(isMD(file)){
    markdown(text,file,target,{omitTitle:view==='papers'});
    readerGuide(target,file,Number(levelForPath)||level,seq);
    if(!privateMode&&levelForPath&&Number(levelForPath)<=5){
     const chart=storyComparison(project.id);
     if(chart){
      const panel=el('details');panel.className='source-graph journey-comparison';
      panel.innerHTML='<summary>'+t('대표 결과 비교','Compare key results')+'</summary>'+chart;
      target.querySelector('.reader-journey')?.append(panel);
     }
    }
    if(!privateMode&&isLungRound12Guide(project.id,file)){
     const chart=el('section');chart.className='reader-round-chart';chart.id='round-12-results';
     target.querySelector('.doc-toolbar')?.after(chart);
     mountProjectChart(project.id,seq,chart);
    }
   }
   else if(file.endsWith('.ipynb')){
    const notebook=JSON.parse(text);
    for(const cell of notebook.cells||[]){
      const raw=Array.isArray(cell.source)?cell.source.join(''):String(cell.source||'');
      if(cell.cell_type==='markdown')markdown(raw,file,target);
      else{const pre=el('pre');pre.textContent=raw;target.append(pre)}
    }
   }
   else if(/\.(diff|patch)$/.test(file)){
     const pre=el('pre');
     for(const line of text.split('\n')){
        const span=document.createElement('span');
        span.className=line.startsWith('+')?'ins':line.startsWith('-')?'del':'';
        span.textContent=line+'\n';pre.append(span)
     }
     target.append(pre)
   }
   else{
    const pre=document.createElement('pre');pre.textContent=text;target.append(pre);
   }
 }catch{
   loading.innerHTML=stateCard(t('미리보기를 열지 못했습니다','Preview unavailable'),t('연결을 다시 확인하거나 GitHub 원문을 열 수 있습니다.','Retry the request or open the source on GitHub.'),'error')+'<div class="row error-actions"><button type="button" class="retry-doc">'+t('다시 시도','Try again')+'</button><a class="btn" href="'+url+'">GitHub '+icon('ext',15)+'</a></div>';
   loading.querySelector('.retry-doc').onclick=()=>reader(view,path,seq);
 }
}
function mountProjectChart(repo,seq,slot){
 special(repo,seq,slot).catch(()=>{
  if(seq===sequence&&slot.isConnected)slot.textContent=t('결과 그래프를 불러오지 못했습니다. 문서에서 원본 데이터를 확인할 수 있습니다.','The chart could not be loaded. The source data is linked in the document.');
 });
}
const chartSelections=new Map();
async function special(id,seq,slot){
 const air=id==='Indoor-Air-Monitor-Project',ct=id==='Lung-CT-Privacy-Project';
 if(!air&&!ct)return;
 const data=await getJSON(air?'air.json':'lung.json');if(seq!==sequence||!slot.isConnected)return;
 const metrics=air?['CO₂ · ppm','PM2.5 · µg/m³','DHT · °C','DHT · %']:[t('원본 단위 정확도','Source accuracy'),t('원본 단위 AUC','Source AUC'),t('특징 프라이버시','Feature privacy'),t('영상 프라이버시','Image privacy')];
 const modes=ct?[...new Set(data.map(r=>r.mode))]:[];
 const path=air?'코드/최종/CSV 파이썬 코드/air_log.csv':'Conv1 블러 OK-NG 실험/12차/results/summary.csv';
 const title=air?t('시간별 센서 평균','Hourly sensor means'):t('12차 · 블러 강도별 성능','Round 12 · Blur sensitivity');
 slot.innerHTML='<div class="panel"><div class="spread"><h2>'+title+'</h2><span class="caption">'+(air?number(data.count)+t('행',' rows'):data.length+t('개 조건',' conditions'))+'</span></div><div class="controls"><div class="row"><select id="metric" aria-label="'+t('지표','Metric')+'">'+metrics.map(m=>'<option>'+m+'</option>').join('')+'</select>'+(ct?'<select id="mode" aria-label="'+t('학습 방식','Training mode')+'">'+modes.map(m=>'<option value="'+m+'">'+(m==='full_finetune'?t('전체 미세 조정','Full fine-tuning'):t('분리 학습','Split training'))+'</option>').join('')+'</select>':'')+'</div><output class="readout"></output></div><canvas class="chart" id="plot" role="img" aria-label="'+esc(title)+'"></canvas><input id="position" type="range" min="0" aria-label="'+t('데이터 지점','Data point')+'"><div class="spread"><small id="range"></small><a class="textlink" href="'+h('doc',path)+'">'+'<span>'+t('원본 데이터','Source data')+'</span>'+icon('ext',14)+'</a></div></div>';
 const plot=slot.querySelector('#plot'),slider=slot.querySelector('#position'),metric=slot.querySelector('#metric'),mode=slot.querySelector('#mode');
 const selection=chartSelections.get(id);
 if(selection){
  if(selection.metric<metric.options.length)metric.selectedIndex=selection.metric;
  if(mode&&modes.includes(selection.mode))mode.value=selection.mode;
 }
 const finite=value=>value===null||value===''||!Number.isFinite(Number(value))?null:Number(value);
 const format=value=>value===null?'—':(value!==0&&Math.abs(value)<.00001?value.toExponential(4):String(Number(value.toFixed(5))));
 const elapsed=label=>Date.parse(label.replace(' ','T')+'Z');
 let points=[];
 const draw=()=>{
  const idx=metric.selectedIndex;
  const rows=air?data.rows.map(r=>[r[0]+':00',finite(r[idx+1])]):data.filter(x=>x.mode===mode.value).sort((a,b)=>+a.sigma- +b.sigma).map(r=>['σ '+r.sigma,finite(r[['source_acc','source_auc','feature_privacy','photo_privacy'][idx]])]);
  if(!rows.length)throw Error('No chart rows');
  slider.max=rows.length-1;
  if(!slider.dataset.ready){slider.value=selection?.point??0;slider.dataset.ready=1}
  const cursor=Math.max(0,Math.min(+slider.value,rows.length-1));
  chartSelections.set(id,{metric:idx,mode:mode?.value,point:cursor});
  const [label,value]=rows[cursor];
  const displayed=format(value);
  slider.setAttribute('aria-valuetext',label+' · '+(value===null?t('미측정','Unavailable'):displayed));
  slot.querySelector('.readout').textContent=label+'   ·   '+displayed;
  slot.querySelector('#range').textContent=rows[0][0]+'  →  '+rows.at(-1)[0];
  const values=rows.map(x=>x[1]).filter(x=>x!==null);
  const min=ct||!values.length?0:Math.min(...values),max=ct||!values.length?Math.max(1,...values):Math.max(...values);
  const d=Math.min(window.devicePixelRatio||1,2),w=plot.clientWidth,y=plot.clientHeight;
  const axis=air?rows.map(row=>elapsed(row[0])):rows.map((_,i)=>i);
  const span=axis.at(-1)-axis[0];
  points=axis.map(point=>48+(w-60)*(span>0?(point-axis[0])/span:.5));
  if(w<=60||y<=32)return;
  plot.width=w*d;plot.height=y*d;
  const ctx=plot.getContext('2d');ctx.scale(d,d);
  const style=getComputedStyle(document.documentElement);
  const xAt=i=>points[i];
  const yAt=v=>y-16-(y-32)*(v-min)/(max-min||1);
  const gradient=ctx.createLinearGradient(48,0,w,0);gradient.addColorStop(0,style.getPropertyValue('--accent'));gradient.addColorStop(1,calcTheme()==='dark'?'#6de2ce':'#15887c');
  for(let i=0;i<5;i++){
    const v=min+(max-min)*i/4,yy=yAt(v);
    ctx.beginPath();ctx.strokeStyle=style.getPropertyValue('--line');ctx.moveTo(48,yy);ctx.lineTo(w-8,yy);ctx.stroke();
    ctx.fillStyle=style.getPropertyValue('--muted');ctx.font='12px Studio, sans-serif';ctx.fillText(+v.toFixed(2),1,yy+4);
  }
  ctx.beginPath();ctx.lineWidth=2.6;ctx.strokeStyle=gradient;
  let connected=false;
  rows.forEach(([,v],i)=>{
   if(v===null){connected=false;return}
   if(air&&i>0&&axis[i]-axis[i-1]>3600000)connected=false;
   if(connected)ctx.lineTo(xAt(i),yAt(v));else ctx.moveTo(xAt(i),yAt(v));connected=true
  });ctx.stroke();
  ctx.fillStyle=style.getPropertyValue('--ink');
  if(rows[cursor][1]!==null){ctx.beginPath();ctx.arc(xAt(cursor),yAt(rows[cursor][1]),5,0,Math.PI*2);ctx.fill()}
 };
 let pendingFrame=0;
 function choosePoint(event){
   if(!points.length)return;
   const x=event.clientX-plot.getBoundingClientRect().left-plot.clientLeft;
   const position=points.reduce((best,value,i)=>Math.abs(value-x)<Math.abs(points[best]-x)?i:best,0);
   if(Number(slider.value)===position)return;
   slider.value=position;
   if(!pendingFrame)pendingFrame=requestAnimationFrame(()=>{pendingFrame=0;if(plot.isConnected)draw()});
 }
 plot.onpointerdown=choosePoint;
 plot.onpointermove=event=>{if(event.pointerType==='mouse')choosePoint(event)};
 slider.oninput=metric.onchange=draw;if(mode)mode.onchange=draw;
 draw();
}
async function render(){
 const seq=++sequence;
 document.documentElement.lang=t('ko','en');$('.skip').textContent=t('본문으로 건너뛰기','Skip to main content');header();scrollTo(0,0);
 const q=params();
 const found=catalog.find(p=>p.id===q.project)||(privateMode?disk.project:null);
 if(!found){home();return}
 project=found;document.title=label(project)+' · PUVKID';
 root.innerHTML=stateCard(t('프로젝트를 여는 중','Opening project'),t('저장소 목록을 확인하고 있습니다.','Fetching the repository index.'),'loading');
 try{
  const result=await getIndex(found.id);
  if(seq!==sequence)return;
  index=result;
  const sec=sections(),view=q.view||'';
  showShell(view,sec);
  if(['files','docs','gallery','rounds'].includes(view))browse(view,q.file||'',sec);
  else if(view==='compare')compare(sec);
  else if(['level','doc','papers'].includes(view))await reader(view,q.file,seq);
  else overview(sec);
 }catch(e){
   if(seq===sequence){
     root.innerHTML=stateCard(t('프로젝트를 열지 못했습니다','Could not open project'),t('다시 시도하거나 GitHub 저장소를 열 수 있습니다.','Retry or open the repository on GitHub.'),'error')+'<div class="row error-actions"><button id="retry-project">'+t('다시 시도','Try again')+'</button><a class="btn" href="'+repoURL(found.id)+'">GitHub ↗</a></div>';
     $('#retry-project').onclick=render;
   }
 }
}
$('.skip').onclick=event=>{event.preventDefault();root.focus({preventScroll:false})};
window.addEventListener('hashchange',render);
document.addEventListener('keydown',event=>{
 if(event.key==='/'&&!event.altKey&&!event.ctrlKey&&!event.metaKey&& !event.target.closest('input,textarea,select,[contenteditable]')&&$('#search')){
   event.preventDefault();$('#search').focus();
 }
});
window.addEventListener('resize',()=>{if($('#plot'))$('#metric').dispatchEvent(new Event('change'))});
async function start(){
 indexReadStamp=Date.now();
 cache.clear();
 catalog=privateMode?[disk.project]:await getJSON('catalog.json?fresh='+indexReadStamp,{cache:'no-store'});
 await render();
}
function loadPortfolio(){
 document.documentElement.lang=t('ko','en');
 root.innerHTML=stateCard(t('프로젝트를 불러오는 중','Loading projects'),'','loading');
 start().catch(()=>{
  header();
  root.innerHTML=stateCard(t('프로젝트 목록을 열지 못했습니다','Could not open the project index'),t('연결을 확인하고 다시 시도하세요.','Check the connection and try again.'),'error')+
   '<div class="row error-actions"><button id="reload-portfolio">'+t('다시 시도','Try again')+'</button><a class="btn" href="https://github.com/PUVKID">GitHub ↗</a></div>';
  $('#reload-portfolio').onclick=loadPortfolio;
 });
}
loadPortfolio();


function groupRevisions(paths){
 const groups=new Map();
 const seen=new Set();
 const score=path=>{
  if(/(?:^|\/)(?:변경전 원본|보관|archive|backup|previous)(?:\/|$)/i.test(path))return -1;
  if(/^(?:en\/)?\d+차\/README\.md$/i.test(path)||/^en\/docs\/pxe\d+\.md$/i.test(path))return 6;
  return /차수설명|상세설명/.test(path)?5:/README\.md$/i.test(path)?4:/docs\/(?:versions|revisions)\//i.test(path)?3:/검증|comparison|비교/i.test(path)?0:1;
 };
 for(const original of paths){
   const path=otherLang(original);
   if(seen.has(path))continue;
   seen.add(path);
   const bare=path.replace(/^en\//,'');
   const parts=bare.split('/');
   const spot=parts.findIndex(part=>/^(?:\d+차|v?\d+\.\d+\.\d+)$/.test(part));
   const stem=fileName(bare).replace(/\.md$/i,'');
   let key=spot>=0?parts.slice(0,spot+1).join('/'):bare;
   let order=0;
   let badge='';
   if(spot>=0){
    const part=parts[spot];
    const round=part.match(/^(\d+)차$/);
    order=round?Number(round[1]):part.replace(/^v/,'').split('.').reduce((value,n)=>value*100+Number(n),0);
    badge=round?t(round[1]+'차','Round '+round[1]):part;
    const namespace=parts.slice(0,spot).filter(x=>!['history','코드','소스','archive','docs','revisions','versions'].includes(x)).join(' / ');
    if(namespace)badge=namespace+' · '+badge;
   }else{
    const round=stem.match(/(?:^|[-_])(?:round|experiment|revision|pxe|lung|step|stage|paper)[-_]?(\d+)|(\d+)차/i);
    if(round){order=Number(round[1]||round[2]);badge=t(order+'차','Round '+order);}
    else if(stem==='final-paper'){order=1000000;badge=t('논문','Paper');}
    else if(/final|최종/i.test(stem)){order=900000;badge=t('최종','Final');}
    else if(stem==='illustrated'){order=899999;badge=t('그림 포함 원고','Illustrated draft');}
    else if(/initial|초기/i.test(stem)){order=-3;badge=t('초기','Initial');}
    else if(/ref|참고/i.test(stem)){order=-4;badge=t('참고','Reference');}
    else if(/changelog|revision_index|versions/i.test(stem)){order=-5;badge=t('목차','Index');}
   }
   if(!groups.has(key))groups.set(key,{key,badge,order,paths:[]});
   groups.get(key).paths.push(path);
 }
 for(const item of groups.values())item.paths.sort((a,b)=>score(b)-score(a)||natural(a,b));
 return [...groups.values()].sort((a,b)=>a.order-b.order||natural(a.key,b.key));
}
function revisionOutline(item,all=false){
 const path=item.paths[0];
 const heading=titleOf(path).replace(/^#+\s*/,'');
 const generic=/^(?:readme|차수설명|상세설명|개요)(?:\.md)?$/i.test(heading);
 const badge=item.badge&&item.badge!==heading?'<small>'+esc(item.badge)+'</small>':'';
 const main='<a href="'+h('doc',path)+'">'+(generic?'':badge)+'<strong>'+esc(generic&&item.badge?item.badge:heading)+'</strong>'+icon('arrow',16)+'</a>';
 const rest=all&&item.paths.length>1?'<details><summary>'+t('관련 문서','Related documents')+' <small>'+number(item.paths.length-1)+'</small></summary>'+item.paths.slice(1).map(k=>fileRow(k)).join('')+'</details>':'';
 return '<li>'+main+rest+'</li>';
}
function browseRevisions(groups){
 const searchView=sequence;
 const byKey=new Map(groups.map(item=>[item.key,item]));
 const match=makeSearch([...byKey.keys()],key=>{
  const item=byKey.get(key);
  return item.badge+' '+item.paths.map(path=>titleOf(path)+' '+path).join(' ');
 },()=>searchView===sequence);
 $('#content').innerHTML='<section class="reader-revisions full"><div class="reader-section-head"><h2>'+t('차수별 기록','Revision history')+'</h2></div><div class="reader-browse-toolbar">'+searchBox(t('차수 · 문서 이름 검색','Search revisions and documents'))+'<span id="count" class="count" role="status"></span></div><ol class="revision-summary" id="revision-results"></ol></section>';
 const input=$('#search');
 input.value=params().q||'';
 $('#clear-search').hidden=!input.value;
 const show=()=>{
  const query=input.value.trim();
  const found=match(query).map(key=>byKey.get(key));
  $('#count').textContent=number(found.length)+t('개 묶음',' groups');
  $('#revision-results').innerHTML=found.map(item=>revisionOutline(item,true)).join('')||
   '<li class="revision-empty">'+esc(t('일치하는 차수가 없습니다.','No revisions match.'))+'</li>';
  const destination=h('rounds','',{q:query});
  if(destination!==location.hash)history.replaceState(history.state,'',destination);
 };
 attachSearch(show);show();
}
