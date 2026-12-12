const projectDiagrams = {
 pipeline: '<path class="diagram-guide" d="M66 75H434"/><path class="diagram-pulse" d="M66 75H434"/>',
 compare: '<path class="diagram-guide" d="M66 75C128 75 126 40 185 40H315C374 40 372 75 434 75M66 75C128 75 126 110 185 110H315C374 110 372 75 434 75M250 40V110"/><path class="diagram-pulse" d="M66 75C128 75 126 40 185 40H315C374 40 372 75 434 75M66 75C128 75 126 110 185 110H315C374 110 372 75 434 75"/>',
 branch: '<path class="diagram-guide" d="M66 75H250C320 75 326 48 381 48H434M250 75H434M250 75C320 75 326 102 381 102H434"/><path class="diagram-pulse" d="M66 75H250C320 75 326 48 381 48H434M250 75C320 75 326 102 381 102H434"/>',
 loop: '<path class="diagram-guide" d="M66 75H434C454 75 454 122 434 122H66C46 122 46 75 66 75"/><path class="diagram-pulse" d="M66 75H434C454 75 454 122 434 122H66C46 122 46 75 66 75"/>',
 track: '<path class="diagram-guide" d="M66 75H434M66 99C136 99 158 75 250 75S369 49 434 49"/><path class="diagram-pulse" d="M66 75H434M66 99C136 99 158 75 250 75S369 49 434 49"/>',
 measure: '<path class="diagram-guide" d="M66 75H434M182 48V102M318 48V102M182 53H318M182 97H318"/><path class="diagram-pulse" d="M66 75H434M182 53H318M182 97H318"/>',
};
const diagramSignalPaths={
 pipeline:'M66 75H434',
 compare:'M66 75C128 75 126 40 185 40H315C374 40 372 75 434 75',
 branch:'M66 75H250C320 75 326 48 381 48H434',
 loop:'M66 75H434C454 75 454 122 434 122H66C46 122 46 75 66 75',
 track:'M66 99C136 99 158 75 250 75S369 49 434 49',
 measure:'M66 75H434',
};
function diagramTraversers(model){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return '';
 const loop=model==='loop';
 const duration=loop?3.2:2.15;
 return [0,-duration/2].map(begin=>'<g class="diagram-tracer"><circle r="7" class="diagram-tracer-glow"/><circle r="3.2" class="diagram-tracer-dot"/>'+
  '<animateMotion path="'+diagramSignalPaths[model]+'" dur="'+duration+'s" begin="'+begin+'s" repeatCount="indefinite" calcMode="linear"/>'+
  (loop?'':'<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="'+duration+'s" begin="'+begin+'s" repeatCount="indefinite"/>')+
  '</g>').join('');
}
const diagramIcons = {
 image:'<rect x="-9" y="-7" width="18" height="14" rx="2"/><path d="M-8 5l5-5 4 3 4-5 3 5"/>',
 compute:'<rect x="-6" y="-6" width="12" height="12" rx="2"/><path d="M-2-9v3M2-9v3M-2 6v3M2 6v3M-9-2h3M-9 2h3M6-2h3M6 2h3"/>',
 output:'<path d="M-8 6V-7M-8 6H9M-4 3L0-2l4 1 4-6"/>',
};
function renderProjectLineArt(id) {
 const story = projectStories[id];
 if (!story) return '';
 const [model,labels] = story;
 const nodes = [[66,'image'],[250,'compute'],[434,'output']].map(([x,icon],index)=>
  '<g class="diagram-node" transform="translate('+x+' 75)" style="--step:'+index+'"><circle class="diagram-halo" r="20"/><g class="diagram-icon"><circle r="15"/>'+diagramIcons[icon]+'</g></g>').join('');
 return '<figure class="project-line-art project-process"><svg aria-hidden="true" viewBox="0 18 500 118" fill="none">'+projectDiagrams[model]+diagramTraversers(model)+nodes+'</svg><figcaption>'+
  labels.map(([ko,en],index)=>'<span><small>'+['01','02','03'][index]+'</small>'+esc(t(ko,en))+'</span>').join('')+'</figcaption></figure>';
}
