'use strict';
const $=q=>document.querySelector(q);
const el=(tag,html='')=>{const node=document.createElement(tag);node.innerHTML=html;return node};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const enc=path=>path.split('/').map(encodeURIComponent).join('/');
const number=n=>n.toLocaleString('en-US');
const bytes=n=>n<1024?n+' B':n<1048576?(n/1024).toFixed(1)+' KB':(n/1048576).toFixed(1)+' MB';
const repoURL=n=>'https://github.com/PUVKID/'+n;
const raw=(n,path)=>'https://raw.githubusercontent.com/PUVKID/'+n+'/main/'+enc(path);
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
const titleOf=k=>titles.get(project.id)?.[k]||fileName(k);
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
const isText=s=>isMD(s)||/\.(diff|patch|txt|json|csv|tsv|py|html|js|jsx|ts|tsx|c|h|cc|cpp|java|kt|cs|rs|dart|gradle|toml|xml|bat|ini|ps1|sh|yaml|yml|css|ino|r|sql|ipynb|cfg|properties|tex|log)$/i.test(s)||/^(LICENSE|Dockerfile|Makefile|\.gitignore)$/i.test(fileName(s));
const getJSON=async url=>{const resp=await fetch(url);if(!resp.ok)throw Error(resp.status);return resp.json()};
async function getIndex(id){
 if(privateMode)return disk.files;
 if(!cache.has(id)){
   const [tree,headings]=await Promise.all([getJSON('data/'+id+'.json'),getJSON('data/'+id+'.titles.json')]);
   titles.set(id,headings);
   cache.set(id,tree);
 }
 return cache.get(id);
}
const otherLang=(file,english=lang)=>{
 const match=file.match(/^(?:en\/docs\/levels\/level|(?:en\/)?docs\/읽기안내\/레벨|docs\/levels\/level-)([1-5])(?:\.en)?\.md$/);
 if(match){const k=match[1];const pair=english?['en/docs/levels/level'+k+'.md','en/docs/읽기안내/레벨'+k+'.md','docs/levels/level-'+k+'.en.md']:['docs/읽기안내/레벨'+k+'.md','docs/levels/level-'+k+'.md'];return pair.find(x=>Object.hasOwn(index,x))||file}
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
 $('header').innerHTML='<div class="wrap"><a class="brand" href="#">'+(disk.logo?'<img src="'+disk.logo+'" alt="">':'<picture><source media="(prefers-reduced-motion: reduce)" srcset="logo-static.svg?v=162"><img src="logo.svg?v=162" alt=""></picture>')+'Kwak Yunsuk</a>'+
 (privateMode?'':'<nav class="nav">'+nav.map(([k,title])=>'<a class="'+((k==='papers'?state.view==='papers':k==='profile'?p==='PUVKID'&&state.view!=='papers':p!=='PUVKID')?'is':'')+'" href="'+(k?link('PUVKID',k==='profile'?'doc':'papers'):'#')+'">'+title+'</a>').join('')+'</nav>')+
 '<div class="actions"><button class="lang" id="language">'+t('EN','한국어')+'</button><button id="theme" aria-label="'+t('테마 변경','Change theme')+'">'+icon(calcTheme()==='dark'?'sun':'moon')+'</button><a class="btn" href="'+(privateMode?repoURL(disk.project.id):'https://github.com/PUVKID')+'" aria-label="GitHub"><span class="gittext">GitHub</span>'+icon('ext',16)+'</a></div></div>';
 $('#theme').onclick=()=>{const next=calcTheme()==='dark'?'light':'dark';localStorage.setItem('ky-theme',next);document.documentElement.dataset.theme=next;header();$('#theme').focus({preventScroll:true});if($('#plot'))$('#metric').dispatchEvent(new Event('change'))};
 $('#language').onclick=()=>{lang=1-lang;localStorage.setItem('reader-language',t('ko','en'));history.replaceState(null,'','?lang='+t('ko','en')+location.hash);const q=params();if(q.file&&project&&isMD(q.file)&&otherLang(q.file)!==q.file){q.file=otherLang(q.file);history.replaceState(null,'','#'+new URLSearchParams(q))}render()};
 $('footer').innerHTML='<span>© Kwak Yunsuk</span><div class="foot">'+(privateMode?'': '<a href="https://orcid.org/0009-0004-0207-4000">ORCID ↗</a><a href="'+link('PUVKID','papers')+'">'+t('논문','Publications')+'</a>')+'<a href="#top" id="toplink">'+t('맨 위로 ↑','Top ↑')+'</a></div>';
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
const featuredCovers=new Set(["FlipRing-File-Converter-Project", "Hole-It-Game-Project", "Codex-Orbit", "Lung-CT-Privacy-Project", "PXE-Touch-Macro-Project"]);
function coverURL(p){
 return !privateMode&&featuredCovers.has(p.id)?'work/local/'+encodeURIComponent(p.id)+'.webp':'';
}
let featuredPosition=0;
let featuredAutoplay=null;
let portfolioView="space";
let disposeFeatured=()=>{};
const playbackIcons={
 pause:'<svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 5v10m6-10v10"/></svg>',
 play:'<svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m7 5 8 5-8 5Z"/></svg>',
};
function selectedWork(all){
 if(!all.length||privateMode)return '';
 return '<section class="cover162" data-view="'+portfolioView+'" aria-labelledby="portfolio-title">'+
  '<div class="cover-intro"><div class="cover-copy"><h1 id="portfolio-title">'+t('연구와 작업','Research & work')+'</h1>'+
  '<p>'+t('컴퓨터 비전 연구, 소프트웨어, 게임.','Computer vision, software, and games.')+'</p></div>'+
  '<div class="view-switch" role="group" aria-label="'+t('프로젝트 보기 방식','Project view')+'">'+
    '<button type="button" data-mode="space" aria-controls="feature-deck" aria-pressed="'+(portfolioView==='space')+'">'+t('공간 보기','Spatial view')+'</button>'+
    '<button type="button" data-mode="list" aria-controls="feature-deck" aria-pressed="'+(portfolioView==='list')+'">'+t('목록 보기','List view')+'</button></div></div>'+
  '<section id="feature-deck" class="feature-deck" '+(portfolioView==='list'?'hidden ':'')+'aria-roledescription="'+t('순환 갤러리','carousel')+'" aria-label="'+t('프로젝트 미리보기','Project previews')+'">'+
   '<div class="feature-controls">'+
    '<span class="feature-number" aria-hidden="true"></span><div class="feature-meter" aria-hidden="true"><span></span></div>'+
    '<div class="feature-buttons"><button class="feature-play" type="button"></button>'+
     '<button class="feature-prev" type="button" aria-label="'+t('이전 프로젝트','Previous project')+'">'+icon('back',19)+'</button>'+
     '<button class="feature-next" type="button" aria-label="'+t('다음 프로젝트','Next project')+'">'+icon('arrow',19)+'</button></div></div>'+
   '<div class="feature-window"><a class="feature-current" href="#"><img width="960" height="600" alt="" fetchpriority="high"></a>'+
    '<button class="feature-preview" type="button" tabindex="-1"><img width="960" height="600" alt="" loading="lazy"></button></div>'+
   '<div class="feature-caption"><a class="feature-title" href="#"></a><span class="feature-group"></span></div>'+
   '<p class="sr-only feature-announcement" aria-live="polite"></p>'+
  '</section></section>';
}
function startFeatured(all){
 const deck=$('.feature-deck');
 if(!deck)return;
 const stop=new AbortController(), signal=stop.signal, reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const current=deck.querySelector('.feature-current'), image=current.querySelector('img');
 const preview=deck.querySelector('.feature-preview'), previewImage=preview.querySelector('img');
 const title=deck.querySelector('.feature-title'), group=deck.querySelector('.feature-group');
 const counter=deck.querySelector('.feature-number'), meter=deck.querySelector('.feature-meter span');
 const scene=deck.closest('.cover162'), picture=deck.querySelector('.feature-window');
 const modes=[...scene.querySelectorAll('[data-mode]')];
 const play=deck.querySelector('.feature-play'), announce=deck.querySelector('.feature-announcement');
 let timer=0, meterAnimation=null, imageAnimation=null, hovered=false, focused=false, visible=true, started=false;
 let gesture=null, ignoreClick=false;
 const period=5200;
 const total=all.length;
 const canPlay=()=>Boolean((featuredAutoplay??!reduced.matches)&&portfolioView==='space'&&!document.hidden&&visible&&!hovered&&!focused&&total>1);
 const running=()=>Boolean(featuredAutoplay??!reduced.matches);
 function sync(){
  clearTimeout(timer);timer=0;
  meterAnimation?.cancel();
  meter.style.transform='scaleX(0)';
  const isRunning=running();
  const controlLabel=isRunning?t('자동 순환 일시정지','Pause autoplay'):t('자동 순환 재생','Play slideshow');
  if(play.getAttribute('aria-label')!==controlLabel){
   play.innerHTML=isRunning?playbackIcons.pause:playbackIcons.play;
   play.setAttribute('aria-label',controlLabel);
  }
  if(!canPlay())return;
  if(!reduced.matches)meterAnimation=meter.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:period,fill:'forwards'});
  timer=setTimeout(()=>display(1,false),period);
 }
 function display(step,manual){
  featuredPosition=(featuredPosition+step+total)%total;
  const p=all[featuredPosition], next=all[(featuredPosition+1)%total];
  const linkText=t('프로젝트 열기','Open project')+' · '+label(p);
  current.href=title.href=link(p.id);
  current.setAttribute('aria-label',linkText);
  imageAnimation?.cancel();
  image.src=coverURL(p);
  if(started&&!reduced.matches){
   imageAnimation=image.animate([{opacity:.45,transform:'translateX('+((step<0?-1:1)*8)+'px)'},{opacity:1,transform:'translateX(0)'}],{duration:340,easing:'cubic-bezier(.2,.75,.25,1)'});
  }
  started=true;
  previewImage.src=coverURL(next);
  preview.setAttribute('aria-label',t('다음 보기','Preview next')+' · '+label(next));
  title.textContent=label(p);
  group.textContent=groupNames()[p.g];
  counter.textContent=String(featuredPosition+1).padStart(2,'0')+' / '+String(total).padStart(2,'0');
  if(manual)announce.textContent=(featuredPosition+1)+' / '+total+' · '+label(p);
  deck.dataset.project=p.id;
  sync();
 }
 const on=(node,event,handler)=>node.addEventListener(event,handler,{signal});
 for(const button of modes)on(button,'click',()=>{
  portfolioView=button.dataset.mode;
  scene.dataset.view=portfolioView;
  deck.hidden=portfolioView==='list';
  for(const choice of modes)choice.setAttribute('aria-pressed',String(choice===button));
  sync();
 });
 function untilted(){
  picture.style.removeProperty('--tilt-x');
  picture.style.removeProperty('--tilt-y');
 }
 on(picture,'pointermove',event=>{
  if(reduced.matches||event.pointerType!=='mouse')return;
  const area=picture.getBoundingClientRect();
  const amountX=(event.clientX-area.left)/area.width-.5;
  const amountY=(event.clientY-area.top)/area.height-.5;
  picture.style.setProperty('--tilt-x',(-amountY*5).toFixed(2)+'deg');
  picture.style.setProperty('--tilt-y',(amountX*7).toFixed(2)+'deg');
 });
 on(picture,'pointerleave',untilted);
 on(deck.querySelector('.feature-prev'),'click',()=>display(-1,true));
 on(deck.querySelector('.feature-next'),'click',()=>display(1,true));
 on(preview,'click',()=>display(1,true));
 on(play,'click',()=>{featuredAutoplay=!running();sync()});
 on(deck,'pointerenter',e=>{if(e.pointerType==='mouse'){hovered=true;sync()}});
 on(deck,'pointerleave',()=>{hovered=false;sync()});
 on(deck,'focusin',()=>{focused=true;sync()});
 on(deck,'focusout',e=>{if(!deck.contains(e.relatedTarget)){focused=false;sync()}});
 on(deck,'keydown',e=>{
  if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
  e.preventDefault();display(e.key==='ArrowLeft'?-1:1,true);
 });
 on(current,'pointerdown',e=>{ignoreClick=false;if(e.pointerType==='touch')gesture=[e.clientX,e.clientY]});
 on(current,'pointercancel',()=>{gesture=null});
 on(current,'pointerup',e=>{
  if(!gesture)return;
  const dx=e.clientX-gesture[0], dy=e.clientY-gesture[1];
  gesture=null;
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.3){ignoreClick=true;display(dx<0?1:-1,true)}
 });
 on(current,'click',e=>{if(ignoreClick){e.preventDefault();ignoreClick=false}});
 on(document,'visibilitychange',sync);
 on(reduced,'change',()=>{untilted();sync()});
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:0.15});
 observer.observe(deck);
 disposeFeatured=()=>{stop.abort();observer.disconnect();clearTimeout(timer);meterAnimation?.cancel();imageAnimation?.cancel();disposeFeatured=()=>{}};
 display(0,false);
}
function projectRow(p){
 const category=groupNames()[p.g];
 return '<a class="entry" href="'+link(p.id)+'"><span class="entry-copy"><small class="project-category" data-category="'+p.g+'">'+esc(category)+'</small><strong>'+esc(label(p))+'</strong><span class="desc">'+esc(p.intro[lang])+'</span><span class="go" aria-hidden="true">'+icon('arrow',16)+'</span></span></a>';
}

function home(){
 project=null;index={};document.title='Kwak Yunsuk · Portfolio';
 const all=catalog.filter(p=>p.id!=='PUVKID');
 const groups=[t('전체','All'),...groupNames()];
 const searchView=sequence;
 const matches=makeSearch(all,p=>[p.id,...p.title,...p.intro,...p.tags].join(' '),()=>searchView===sequence);
 const featured=[...featuredCovers].map(id=>all.find(p=>p.id===id)).filter(Boolean);
 const feature=selectedWork(featured);
 const title=feature?'<h2 id="projects-title">'+t('프로젝트','Projects')+'</h2>':'<h1 id="projects-title">'+t('프로젝트','Projects')+'</h1>';
 root.innerHTML=feature+'<section class="project-index" aria-labelledby="projects-title"><div class="project-heading"><div class="project-title">'+title+'<span class="count" id="count" role="status"></span></div>'+searchBox(t('프로젝트 · 기술 검색','Search projects and technologies'))+'</div><div class="project-filters"><div class="filters" role="group" aria-label="'+t('프로젝트 분야','Project categories')+'">'+groups.map((name,i)=>'<button type="button" data-group="'+i+'" aria-pressed="'+(i===0)+'">'+esc(name)+'</button>').join('')+'</div></div><div id="results" class="list project-grid"></div></section>';
 if(feature)startFeatured(featured);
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

function levelPath(k){
 const ko=['docs/읽기안내/레벨'+k+'.md','docs/levels/level-'+k+'.md'];
 const en=['en/docs/levels/level'+k+'.md','en/docs/읽기안내/레벨'+k+'.md','docs/levels/level-'+k+'.en.md'];
 return [...(lang?en:[]),...ko,...en].find(f=>Object.hasOwn(index,f));
}
function sections(){
 const files=Object.keys(index);
 const rev=files.filter(f=>isMD(f)&&/docs\/(?:versions|revisions)\/|(?:^|\/)(?:\d+차|최종|v?\d+\.\d+\.\d+|(?:round|revision)[-_]?\d+|revisions\/\d+)(\/|$)|차수설명|REVISION_INDEX|VERSIONS\.md|CHANGELOG\.md/i.test(f));
 const pictures=files.filter(x=>isPic(x)&&!x.includes('assets/readme/')&&!x.includes('archive/objects/'));
 return {files,rev,pictures,docs:files.filter(isMD)};
}

function showShell(view,sections){
 const {files,rev,pictures,docs}=sections;
 const q=params();
 const tabs=[['','grid',t('개요','Overview')],['doc','book',t('문서','Reader')],['rounds','history',t('차수별 기록','Revisions'),rev.length],['docs','file',t('모든 문서','Documents'),docs.length],['files','folder',t('파일 탐색','Files'),files.length],['compare','compare',t('파일 비교','Compare')],['gallery','image',t('이미지','Images'),pictures.length]];
 const archive=project.id==='Lung-CT-Study-1-Archive';
 const hasLevels=levelPath(1)||archive;
 const docsView=['level','papers'].includes(view)?'doc':view;
 const title=view==='papers'?t('논문과 게재 정보','Publications'):label(project);
 const description=view==='papers'?t('학술지와 학술대회 논문, 관련 프로젝트','Journal and conference papers with their related projects'):project.intro[lang];
 const labels=['','Beginner','Explorer','Practitioner','Advanced','Expert'];
 const isLevelFile=view==='doc'&&[1,2,3,4,5].find(k=>[levelPath(k),otherLang(levelPath(k)||'',!lang)].includes(q.file));
 const selected=view==='level'?Number(q.level):isLevelFile;
 const image=!view&&!privateMode&&typeof coverURL==='function'?coverURL(project):'';
 const heroMedia=image?'<figure class="reader-cover"><img src="'+esc(image)+'" alt="" fetchpriority="high"></figure>':'';
 root.innerHTML='<div class="reader-interface"><section class="title"'+(view?' data-quiet':'')+'><div class="spread">'+(privateMode?'':'<a class="back" href="#">'+icon('back',17)+t('프로젝트 전체','All projects')+'</a>')+'<a class="btn" href="'+repoURL(project.id)+'">GitHub '+icon('ext',16)+'</a></div><div class="reader-masthead'+(image?' has-cover':'')+'"><div class="reader-title-copy"><h1>'+esc(title)+'</h1>'+(!view||view==='papers'?'<p>'+esc(description)+'</p>':'')+'</div>'+heroMedia+'</div></section>'+
 '<div class="layout"><nav class="side" aria-label="'+t('프로젝트 탐색','Project navigation')+'">'+tabs.filter(x=>x[3]!==0).map(([v,i,name,total])=>'<a class="'+(v===docsView?'sel':'')+'" '+(v===docsView?'aria-current="page"':'')+' href="'+h(v)+'">'+icon(i,17)+'<span>'+name+'</span>'+(total?'<small>'+number(total)+'</small>':'')+'</a>').join('')+
 (hasLevels?'<div class="levtitle" id="reading-level-label">'+t('읽기 수준','Reading level')+'</div><div class="level" aria-labelledby="reading-level-label" role="group">'+[1,2,3,4,5].map(k=>'<a '+(selected===k?'class="sel" aria-current="page" ':'')+'title="'+labels[k]+'" aria-label="Level '+k+' · '+labels[k]+'" href="'+link(archive?'Lung-CT-Privacy-Project':project.id,'level','',{level:k})+'">'+k+'</a>').join('')+'</div>':'')+'</nav><section id="content"></section></div></div>';
}
const catColors=['#108d80','#59b68b','#d9a341','#dc7857','#6389ab','#978ca8'];
function overview({files,docs,rev,pictures}){
 const groups=new Map();
 for(const path of files){
   const kind=isMD(path)?t('문서','Docs'):isPic(path)?t('이미지','Images'):/\.(json|csv|xlsx|tsv|parquet)$/i.test(path)?t('데이터','Data'):isText(path)?t('소스 · 텍스트','Source & text'):t('기타','Other');
   groups.set(kind,(groups.get(kind)||0)+1);
 }
 const rows=[...groups].sort((a,b)=>b[1]-a[1]);
 const stats=[['files',t('파일','Files'),number(files.length)],['docs',t('문서','Documents'),number(docs.length)],['rounds',t('차수 관련 문서','Revision docs'),number(rev.length)]];
 const shortcuts=[['doc',t('README 열기','Open README')],['rounds',t('차수 살펴보기','Revision history')],['compare',t('변경 비교','Compare files')]];
 $('#content').innerHTML='<div class="stats">'+stats.map(([k,s,v])=>'<div><a href="'+h(k)+'"><small>'+s+'</small><b>'+v+'</b></a></div>').join('')+'</div><div id="special"></div>'+
 '<div class="panel"><h2>'+t('저장소 구성','Repository contents')+'</h2><div class="bar">'+rows.map((r,i)=>'<i style="width:'+r[1]/files.length*100+'%;background:'+catColors[i]+'"></i>').join('')+'</div><div class="legend">'+rows.map((r,i)=>'<span style="--c:'+catColors[i]+'">'+r[0]+' <b>'+number(r[1])+'</b></span>').join('')+'</div></div>'+
 '<div class="row">'+shortcuts.filter(x=>x[0]!=='rounds'||rev.length).map(([v,s],i)=>'<a class="btn '+(!i?'primary':'')+'" href="'+h(v)+'">'+s+icon('arrow',16)+'</a>').join('')+'</div><div id="quick" class="section"></div>';
 const pick=[...new Set([otherLang('README.md'),'docs/REVISION_INDEX.md','docs/PAPERS.md','docs/RESEARCH_STAGES.md','CHANGELOG.md',...docs.filter(x=>/차수설명|상세설명|^history\/.+README|검증_결과/.test(x)).sort(natural).reverse()])].filter(k=>Object.hasOwn(index,k)).slice(0,7);
 $('#quick').hidden=!pick.length;
 $('#quick').innerHTML='<div class="reader-section-head"><h2>'+t('주요 문서','Key documents')+'</h2><a class="textlink" href="'+h('docs')+'">'+t('모두 보기','View all')+' '+icon('arrow',14)+'</a></div><div class="reader-quick-list">'+pick.map(k=>fileRow(k)).join('')+'</div>';
 revisionStrip(rev);
 if(!privateMode)special(project.id,sequence).catch(()=>{if($('#special'))$('#special').textContent=t('데이터 원문은 파일 탐색에서 확인할 수 있습니다.','Open Files for the source data.')});
}
function natural(a,b){return a.localeCompare(b,'ko',{numeric:true})}
function fileRow(k,folder=false){
 const name=folder?fileName(k):titleOf(k);
 return '<a class="file" href="'+h(folder?'files':'doc',k)+'">'+icon(folder?'folder':isPic(k)?'image':isMD(k)?'file':'code',18)+'<span>'+esc(name)+(name!==fileName(k)||dirName(k)?'<small>'+esc(name!==fileName(k)?k:dirName(k))+'</small>':'')+'</span><small>'+(folder?'→':bytes(index[k]))+'</small></a>';
}
function browse(view,path,sec){
 let items=view==='rounds'?sec.rev:view==='docs'?sec.docs:view==='gallery'?sec.pictures:sec.files;
 items=[...items].sort(natural);
 if(view==='rounds'){
  const numberOf=path=>Number(path.match(/(\d+)차|(?:round|pxe|lung)(\d+)\.md$/i)?.slice(1).find(Boolean)||0);
  items=[...new Set(items.map(path=>otherLang(path)))].sort((a,b)=>numberOf(b)-numberOf(a));
 }
 const crumbs=path?'<div class="crumb"><a href="'+h('files')+'">/</a> '+path.split('/').map((s,i)=>'<a href="'+h('files',path.split('/').slice(0,i+1).join('/'))+'">'+esc(s)+'</a>').join(' / ')+'</div>':'';
 const limit=view==='gallery'?18:50;
 const searchView=sequence, headings=titles.get(project.id);
 const matches=makeSearch(items,k=>k+' '+(headings?.[k]||fileName(k)),()=>searchView===sequence);
 const titlesByView={
  rounds:[t('차수별 기록','Revision history'),t('차수 문서 검색','Search revisions')],
  docs:[t('모든 문서','All documents'),t('문서 제목 · 경로 검색','Search document titles and paths')],
  gallery:[t('이미지','Images'),t('이미지 검색','Search images')],
  files:[t('파일 탐색','Browse files'),t('이름 · 폴더 검색','Search files and folders')]
 };
 const [heading,placeholder]=titlesByView[view];
 $('#content').innerHTML='<div class="reader-section-head"><h2>'+heading+'</h2></div><div class="reader-browse-toolbar">'+searchBox(placeholder)+'<span class="count" id="count" role="status" aria-live="polite"></span></div>'+crumbs+'<div id="collection"></div><nav class="controls" id="paging" aria-label="'+t('검색 결과 페이지','Search result pages')+'"></nav>';
 if(view==='rounds')revisionStrip(sec.rev);
 let page=0;
 const show=()=>{
  const query=$('#search').value.trim().toLowerCase(),prefix=path?path+'/':'';
  let found=prefix?matches(query).filter(k=>k.startsWith(prefix)):matches(query);
  const dirs=new Set();
  if(!query&&view==='files'){
   const direct=found.filter(k=>{const rest=k.slice(prefix.length);if(!rest.includes('/'))return true;dirs.add(prefix+rest.split('/')[0]);return false});
   found=[...dirs,...direct];
  }
  const slice=found.slice(page*limit,(page+1)*limit);
  $('#count').textContent=number(found.length)+t('개',' items');
  $('#collection').className=view==='gallery'?'gallery':'';
  $('#collection').innerHTML=slice.map(k=>view==='gallery'?'<a href="'+h('doc',k)+'"><img loading="lazy" alt="'+esc(fileName(k))+'" src="'+esc(imageURL(k))+'">'+esc(fileName(k))+'</a>':fileRow(k,dirs.has(k))).join('')||stateCard(t('일치하는 항목이 없습니다','No items match'),t('검색어나 폴더를 바꿔 보세요.','Try a different search term or folder.'));
  $('#paging').innerHTML=found.length>limit?'<button id="prev" '+(!page?'disabled':'')+'>'+t('이전','Previous')+'</button><span>'+(page+1)+' / '+Math.ceil(found.length/limit)+'</span><button id="next" '+((page+1)*limit>=found.length?'disabled':'')+'>'+t('다음','Next')+'</button>':'';
  for(const [id,d] of [['prev',-1],['next',1]])if($('#'+id))$('#'+id).onclick=()=>{page+=d;show();$('#search').scrollIntoView()};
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
 $('#run').onclick=async()=>{
  const result=$('#difference'),btn=$('#run');
  btn.disabled=true;result.textContent=t('비교 중…','Comparing…');
  try{
   const [a,b]=await Promise.all([contents($('#left').value),contents($('#right').value)]);
   const d=Diff.diffLines(a,b,{timeout:1500,maxEditLength:3500});
   if(!d){result.textContent=t('차이가 커서 세부 비교 한도를 넘었습니다.','The differences exceed the in-browser comparison limit.');return}
   const plus=d.filter(k=>k.added).reduce((n,k)=>n+k.count,0),minus=d.filter(k=>k.removed).reduce((n,k)=>n+k.count,0);
   result.innerHTML='<p class="hint">'+t('추가','Added')+' +'+plus+' · '+t('삭제','Removed')+' −'+minus+'</p><pre>'+d.map(x=>'<span class="'+(x.added?'ins':x.removed?'del':'')+'">'+esc(x.value)+'</span>').join('')+'</pre>';
  }catch{result.textContent=t('파일을 읽지 못했습니다. GitHub 원문을 확인하세요.','Unable to read the selected files.')}
  finally{btn.disabled=false}
 };
}


function resolveLink(value,file){
 if(!value||(!privateMode&&withheld.test(safeDecode(value))))return '';
 if(value.startsWith('#'))return h('doc',file,{anchor:safeDecode(value.slice(1))});
 let url;
 try{url=new URL(value,'https://github.com/PUVKID/'+project.id+'/blob/main/'+enc(file))}catch{return ''}
 if(!['https:','mailto:'].includes(url.protocol))return '';
 const match=url.hostname==='github.com'&&url.pathname.match(/^\/PUVKID\/([^/]+)(?:\/(tree|blob)\/(?:main|HEAD)\/?(.*))?$/);
 if(!match||!catalog.some(p=>p.id===match[1]))return url.href;
 const target=safeDecode(match[3]||'').replace(/\/$/,'');
 if(!target)return link(match[1]);
 const folder=match[2]==='tree'||(project.id===match[1]&&!Object.hasOwn(index,target)&&Object.keys(index).some(k=>k.startsWith(target+'/')));
 const anchored=safeDecode(url.hash.slice(1));
 if(match[1]===project.id&&target===file&&anchored)return h('doc',file,{anchor:anchored});
 return link(match[1],folder?'files':'doc',target,{anchor:anchored});
}
function markdown(text,file,container){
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
  if(original.endsWith('assets/ky/section.svg')){img.remove();continue}
  if(/assets\/readme\/(flow-|language-|level-|icon\.)/.test(original)){
    if(img.parentElement.tagName==='A'&&!img.parentElement.textContent.trim()&&original.includes('level-'))img.replaceWith(document.createTextNode(img.alt));
    else img.remove();
    continue;
  }
  try{
   const url=new URL(original,raw(project.id,file));
   const path=safeDecode(url.pathname.split('/').slice(4).join('/'));
   if(url.hostname!=='raw.githubusercontent.com'||!url.pathname.startsWith('/PUVKID/'+project.id+'/main/')||!Object.hasOwn(index,path)||!isPic(path)||privateMode){img.remove();continue}
   img.loading='lazy';img.src=raw(project.id,path);img.removeAttribute('height');
  }catch{img.remove()}
 }
 node.append(fragment);
 const pageTitle=container.querySelector('.doc-name');
 const firstHeading=node.querySelector('h1');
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
 });
 for(const img of node.querySelectorAll('img')){
  if(!img.closest('table')&&img.parentElement?.tagName==='P'&&img.parentElement.childElementCount===1&&!img.parentElement.textContent.trim())img.parentElement.classList.add('illustration');
 }
 for(const heading of node.querySelectorAll('h2,h3')){
  if(heading.nextElementSibling?.tagName==='P')heading.nextElementSibling.classList.add('lead');
 }

 const headings=[...node.querySelectorAll('h2,h3')].filter(item=>item.textContent.trim());
 const wrapper=el('div');wrapper.className='reader-document';
 const current=params().anchor;
 const used=new Set();
 const seen=new Set();
 const tocLinks=[];
 function move(target,anchor){
   if(!target)return;
   for(let x=target;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;
   if(anchor){
     const q=params();
     history.replaceState(history.state,'',link(project.id,q.view||'doc',q.file||'',{level:q.level,anchor}));
     for(const [slug,a] of tocLinks){if(slug===anchor)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
   }
   if(target.matches('h1,h2,h3,h4,h5,h6')){target.tabIndex=-1;target.focus({preventScroll:true})}
   target.scrollIntoView({block:'start'});
 }
 if(headings.length>2){
   wrapper.classList.add('with-toc');
   const toc=el('details','<summary>'+t('문서 목차','On this page')+' <small>'+headings.length+'</small></summary>');toc.className='toc';
   toc.open=matchMedia('(min-width:1260px)').matches;
   const nav=el('nav');nav.className='toc-nav';nav.setAttribute('aria-label',t('문서 목차','On this page'));
   for(const item of headings){
     if(seen.has(item))continue;seen.add(item);
     const title=item.textContent.trim();
     const base=title.toLowerCase().replace(/[^\p{L}\p{N} \-_]/gu,'').replace(/ /g,'-')||'section';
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
     const slug=item.textContent.trim().toLowerCase().replace(/[^\p{L}\p{N} \-_]/gu,'').replace(/ /g,'-');
     if(slug&&!anchors.has(slug))anchors.set(slug,item);
   }
 }
 wrapper.append(node);container.append(wrapper);
 if(current&&anchors.has(current)){
   for(const [slug,a] of tocLinks)if(slug===current)a.setAttribute('aria-current','location');
   requestAnimationFrame(()=>move(anchors.get(current)));
 }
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
 const title=titleOf(file);
 const levelNames=['','Beginner','Explorer','Practitioner','Advanced','Expert'];
 const levelForPath=view==='level'?level:[1,2,3,4,5].find(k=>[levelPath(k),otherLang(levelPath(k)||'',!lang)].includes(path));
 const round=path?.split('/').find(part=>/^(?:\d+차|v?\d+\.\d+\.\d+)$/.test(part));
 const type=view==='papers'?t('논문','Publications'):round?t('차수별 기록','Revisions'):isMD(file)?t('문서','Document'):t('파일','File');
 const levelLabel=levelNames[levelForPath]?' <b>Level '+levelForPath+' · '+levelNames[levelForPath]+'</b>':'';
 const koOnly=lang&&!/^en\/|\.en\.md$/i.test(file)&&(Boolean(levelForPath)||revisionSourcePath.test(file));
 target.dataset.sourceLanguage=koOnly?'ko':(/^en\/|\.en\.md$/i.test(file)?'en':t('ko','en'));
 const englishGuide=Object.hasOwn(index,'en/README.md')?'<a class="textlink" href="'+h('doc','en/README.md')+'">English project guide</a>':'';
 target.innerHTML='<div class="spread doc-toolbar"><div><div class="reader-doc-meta">'+(levelLabel||esc(type)+(round?' <b>'+esc(round)+'</b>':''))+'</div><h2 class="doc-name">'+esc(title)+'</h2><div class="crumb"><a href="'+h('files',dirName(file))+'">'+name+'</a></div></div><a class="btn" href="'+url+'">'+t('원문','GitHub')+icon('ext',15)+'</a></div>'+(koOnly?'<p class="reader-language-source" lang="en">Korean source'+(englishGuide?' · '+englishGuide:'')+'</p>':'');
 if(isPic(file)&&!privateMode){target.innerHTML+='<a href="'+esc(imageURL(file))+'"><img class="photo" src="'+esc(imageURL(file))+'" alt="'+esc(fileName(file))+'"></a>';return}
 if(!isText(file)||index[file]>4000000){
   target.innerHTML+='<div class="panel"><h2>'+esc(fileName(file))+'</h2><p>'+bytes(index[file])+'</p><a class="textlink" href="'+url+'">'+t('GitHub에서 보기 ↗','View on GitHub ↗')+'</a></div>';return
 }
 const loading=el('div',stateCard(t('문서를 불러오는 중','Loading document'),t('저장소에서 파일을 읽고 있습니다.','Reading the file from the repository.'),'loading'));loading.setAttribute('role','status');target.append(loading);
 try{
   const text=await contents(file);
   if(seq!==sequence)return;
   loading.remove();
   if(isMD(file))markdown(text,file,target);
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
async function special(id,seq){
 const air=id==='Indoor-Air-Monitor-Project',ct=id==='Lung-CT-Privacy-Project';
 if(!air&&!ct)return;
 const data=await getJSON(air?'air.json':'lung.json');if(seq!==sequence)return;
 const metrics=air?['CO₂ · ppm','PM2.5 · µg/m³','DHT · °C','DHT · %']:[t('원본 단위 정확도','Source accuracy'),t('원본 단위 AUC','Source AUC'),t('특징 프라이버시','Feature privacy'),t('영상 프라이버시','Photo privacy')];
 const modes=ct?[...new Set(data.map(r=>r.mode))]:[];
 const path=air?'코드/최종/CSV 파이썬 코드/air_log.csv':'Conv1 블러 OK-NG 실험/12차/results/summary.csv';
 const title=air?t('시간별 센서 평균','Hourly sensor means'):t('12차 · 블러 강도별 성능','Round 12 · Blur sensitivity');
 $('#special').innerHTML='<div class="panel"><div class="spread"><h2>'+title+'</h2><span class="caption">'+(air?number(data.count)+t('행',' rows'):data.length+t('개 조건',' conditions'))+'</span></div><div class="controls"><div class="row"><select id="metric" aria-label="'+t('지표','Metric')+'">'+metrics.map(m=>'<option>'+m+'</option>').join('')+'</select>'+(ct?'<select id="mode" aria-label="Training">'+modes.map(m=>'<option value="'+m+'">'+(m==='full_finetune'?t('전체 미세 조정','Full fine-tuning'):t('분리 학습','Split training'))+'</option>').join('')+'</select>':'')+'</div><output class="readout"></output></div><canvas class="chart" id="plot" role="img" aria-label="'+esc(title)+'"></canvas><input id="position" type="range" min="0" aria-label="'+t('데이터 지점','Data point')+'"><div class="spread"><small id="range"></small><a class="textlink" href="'+h('doc',path)+'">'+t('원본 데이터','Source data')+' ↗</a></div></div>';
 const plot=$('#plot'),slider=$('#position'),metric=$('#metric');
 const draw=()=>{
  const idx=metric.selectedIndex;
  const rows=air?data.rows.map(r=>[r[0]+':00',r[idx+1]]):data.filter(x=>x.mode===$('#mode').value).sort((a,b)=>+a.sigma- +b.sigma).map(r=>['σ '+r.sigma,Number(r[['source_acc','source_auc','feature_privacy','photo_privacy'][idx]])]);
  slider.max=rows.length-1;if(!slider.dataset.ready){slider.value=0;slider.dataset.ready=1}
  const cursor=Math.max(0,Math.min(+slider.value,rows.length-1));
  slider.setAttribute('aria-valuetext',rows[cursor][0]+' · '+(rows[cursor][1]??t('미측정','Unavailable')));
  $('.readout').textContent=rows[cursor][0]+'   ·   '+(rows[cursor][1]===null?'—':+rows[cursor][1].toFixed(5));
  $('#range').textContent=rows[0][0]+'  →  '+rows.at(-1)[0];
  const values=rows.map(x=>x[1]).filter(x=>x!==null);
  const min=ct?0:Math.min(...values),max=ct?Math.max(1,...values):Math.max(...values);
  const d=Math.min(window.devicePixelRatio||1,2),w=plot.clientWidth,y=plot.clientHeight;
  plot.width=w*d;plot.height=y*d;
  const ctx=plot.getContext('2d');ctx.scale(d,d);
  const style=getComputedStyle(document.documentElement);
  const xAt=i=>48+(w-60)*i/(rows.length-1);
  const yAt=v=>y-16-(y-32)*(v-min)/(max-min||1);
  const gradient=ctx.createLinearGradient(48,0,w,0);gradient.addColorStop(0,style.getPropertyValue('--accent'));gradient.addColorStop(1,calcTheme()==='dark'?'#6de2ce':'#15887c');
  for(let i=0;i<5;i++){
    const v=min+(max-min)*i/4,yy=yAt(v);
    ctx.beginPath();ctx.strokeStyle=style.getPropertyValue('--line');ctx.moveTo(48,yy);ctx.lineTo(w-8,yy);ctx.stroke();
    ctx.fillStyle=style.getPropertyValue('--muted');ctx.font='12px Studio, sans-serif';ctx.fillText(+v.toFixed(2),1,yy+4);
  }
  ctx.beginPath();ctx.lineWidth=2.6;ctx.strokeStyle=gradient;
  let connected=false;
  rows.forEach(([time,v],i)=>{
   if(v===null){connected=false;return}
   if(air&&i>0&&Date.parse(time.replace(' ','T'))-Date.parse(rows[i-1][0].replace(' ','T'))>3600000)connected=false;
   if(connected)ctx.lineTo(xAt(i),yAt(v));else ctx.moveTo(xAt(i),yAt(v));connected=true
  });ctx.stroke();
  ctx.fillStyle=style.getPropertyValue('--ink');
  if(rows[cursor][1]!==null){ctx.beginPath();ctx.arc(xAt(cursor),yAt(rows[cursor][1]),5,0,Math.PI*2);ctx.fill()}
 };
 let pendingFrame=0;
 function choosePoint(event){
   const position=Math.round((event.offsetX-48)/(plot.clientWidth-60)*Number(slider.max));
   slider.value=Math.max(0,Math.min(Number(slider.max),position));
   if(!pendingFrame)pendingFrame=requestAnimationFrame(()=>{pendingFrame=0;if(plot.isConnected)draw()});
 }
 plot.onpointerdown=choosePoint;
 plot.onpointermove=event=>{if(event.pointerType==='mouse')choosePoint(event)};
 slider.oninput=metric.onchange=draw;if(ct)$('#mode').onchange=draw;
 draw();
}
async function render(){
 disposeFeatured();
 const seq=++sequence;
 document.documentElement.lang=t('ko','en');$('.skip').textContent=t('본문으로 건너뛰기','Skip to main content');header();scrollTo(0,0);
 const q=params();
 const found=catalog.find(p=>p.id===q.project)||(privateMode?disk.project:null);
 if(!found){home();return}
 project=found;document.title=label(project)+' · Kwak Yunsuk';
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
 catalog=privateMode?[disk.project]:await getJSON('catalog.json');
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


function revisionStrip(rev){
 const revisions=new Map();
 for(const path of rev){
   if(!isMD(path)||/^(en\/|archive\/objects)|\/(source|실행결과|vendor|node_modules)\//.test(path))continue;
   const seg=path.split('/');
   const number=seg.find(x=>/^(?:\d+차|v?\d+\.\d+\.\d+)$/.test(x));
   let key=number;
   if(!key&&/^docs\/(?:versions|revisions)\/[^/]+\.md$/i.test(path))key=fileName(path).replace(/\.md$/i,'');
   if(!key)continue;
   if(number&&seg.indexOf(number)>0&&!['history','코드','소스'].includes(seg[0]))key=seg[0]+' · '+number;
   if(/(full-diff|manifest|comparisons|원본보존)/i.test(key))continue;
   const score=/차수설명|상세설명/.test(path)?6:/README\.md$/i.test(path)?5:/docs\/(?:versions|revisions)\//.test(path)?4:1;
   if(!revisions.has(key)||revisions.get(key).score<score)revisions.set(key,{score,path});
 }
 if(!revisions.size)return;
 const row=el('div');row.className='revision-strip';
 const list=[...revisions].sort(([a],[b])=>natural(b,a));
 row.innerHTML='<div class="spread"><h2>'+t('차수 바로가기','Jump to a revision')+'</h2><div class="row"><button id="older" aria-label="'+t('왼쪽으로','Scroll left')+'">'+icon('back',16)+'</button><button id="newer" aria-label="'+t('오른쪽으로','Scroll right')+'">'+icon('arrow',16)+'</button></div></div><div class="timeline">'+list.map(([name,info])=>'<a href="'+h('doc',otherLang(info.path))+'" title="'+esc(titleOf(info.path))+'">'+esc(name)+'</a>').join('')+'</div>';
 const dest=$('#special')||$('#collection');if(dest)dest.before(row);
 const rail=row.querySelector('.timeline');
 rail.setAttribute('role','list');
 for(const a of rail.children){const item=el('div');item.setAttribute('role','listitem');a.replaceWith(item);item.append(a)}
 function check(){row.querySelector('#older').disabled=rail.scrollLeft<2;row.querySelector('#newer').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2}
 const advance=direction=>rail.scrollBy({left:direction*rail.clientWidth*.7,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
 row.querySelector('#older').onclick=()=>advance(-1);
 row.querySelector('#newer').onclick=()=>advance(1);
 rail.addEventListener('scroll',check,{passive:true});check();
}

