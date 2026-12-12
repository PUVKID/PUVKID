// Each project has a different line field based on the method or interaction it shows.
const portfolioLineFields = {
  'Lung-CT-Privacy-Project': ['image', 'paired', 1.7, 0],
  'Codex-Orbit': ['software', 'orbit', 2.3, 1],
  'Ball-Defect-Detection-Project': ['image', 'circles', 2.1, 1],
  'Indoor-Air-Monitor-Project': ['sensor', 'wave', 1.8, 0],
  'CXR-Privacy-Lab': ['image', 'paired', 2.6, 2],
  'Camera-Module-Gap-Detection-Project': ['image', 'gap', 1.3, 0],
  'Camera-Module-Anomaly-Project': ['image', 'grid', 2.0, 1],
  'SafeWalk-Object-Detection-Project': ['image', 'lanes', 1.6, 0],
  'Illegal-Dumping-Detection-Project': ['image', 'paths', 2.2, 2],
  'Art-Therapy-Dialogue-Project': ['reasoning', 'branches', 1.8, 0],
  'Drawing-Analysis-Project': ['reasoning', 'contour', 1.5, 1],
  'Rating-Aware-Recommendation-Project': ['reasoning', 'graph', 2.2, 1],
  'ADHD-Play-Therapy-Project': ['reasoning', 'branches', 2.7, 2],
  'Consumer-Response-Transfer-Project': ['reasoning', 'transfer', 1.8, 1],
  'Pokemon-Brand-Analysis-Project': ['reasoning', 'wave', 2.9, 2],
  'FlipRing-File-Converter-Project': ['software', 'transfer', 2.4, 0],
  'PXE-Touch-Macro-Project': ['software', 'scan', 2.2, 0],
  'AstryxThemeEngine': ['software', 'layers', 1.4, 1],
  'Hole-It-Game-Project': ['software', 'sink', 2.0, 2],
  'Balance-Compass-Project': ['data', 'compass', 1.5, 0],
  'ETF-Project': ['data', 'chart', 1.7, 1],
  'Upbit-Paper-Trading-Project': ['data', 'chart', 3.2, 2],
  'Lung-CT-Study-1-Archive': ['image', 'layers', 1.8, 2],
  'PUVKID': ['software', 'graph', 1.3, 1],
};

const portfolioLineColors = {
  image: ['#967cf0','#7cacee','#5bd5b5'],
  software: ['#7e82f1','#59c5ec','#62dbb9'],
  reasoning: ['#bd8af0','#819df0','#5adecc'],
  sensor: ['#629af0','#52cbb7','#abdf9b'],
  data: ['#8498ed','#60d2ce','#c6db94'],
};

function projectLinePath(kind, lane, rate, variant, phase) {
  const offset = lane - 7;
  const curve = (progress, angle) => {
    const x = 15 + 490 * progress;
    const wave = Math.sin(progress * Math.PI * rate + phase);
    const envelope = Math.sin(Math.PI * progress);
    switch (kind) {
      case 'orbit': return [258 + (102 + lane * 9) * Math.cos(angle), 103 + (14 + lane * 4.5) * Math.sin(angle) + 25 * Math.cos(angle + phase * .5)];
      case 'circles': return [260 + (21 + 14 * lane) * Math.cos(angle), 103 + (11 + 5.4 * lane) * Math.sin(angle) + 8 * Math.sin(3 * angle + phase)];
      case 'paired': return [260 + (146 + lane * 6) * Math.cos(angle), 105 + (25 + lane * 4) * Math.sin(angle) * (1 - .51 * Math.cos(angle * 2 + variant)) + 9 * Math.sin(angle * rate + phase)];
      case 'sink': return [270 + (29 + lane * 14) * Math.cos(angle), 103 + (9 + lane * 4) * Math.sin(angle) + 15 * Math.sin(angle + phase) * (1 - lane / 18)];
      case 'compass': return [260 + (145 + lane * 6) * Math.cos(angle) * (.87 + .13 * Math.cos(angle * 4 + phase)), 104 + (12 + lane * 5) * Math.sin(angle) * (.88 + .12 * Math.cos(angle * 4 + phase))];
      case 'contour': return [260 + (110 + lane * 10) * Math.cos(angle) + 13 * Math.cos(angle * 3 + phase), 104 + (17 + lane * 5) * Math.sin(angle) + 9 * Math.cos(angle * 3 + phase + lane * .16)];
      case 'gap': return [x + (offset < 0 ? -1 : 1) * 11 * envelope, 104 + offset * (5 + 4 * envelope) + 12 * wave * envelope];
      case 'grid': return [x, 102 + offset * (4 + Math.abs(Math.sin(progress * 6 + phase)) * 5) + 11 * wave];
      case 'lanes': return [x, 100 + offset * (2 + progress * 9) + 24 * envelope * wave];
      case 'paths': return [x, 102 + offset * (4 + 2 * Math.cos(progress * 7)) + 24 * Math.sin(progress * 8 + lane * .48 + phase) * envelope];
      case 'branches': return [x, 102 + offset * (1 + 7 * progress ** 1.5) + 17 * wave * envelope];
      case 'graph': return [x, 101 + offset * (4 + 4 * Math.cos(progress * 12 + variant)) + 20 * Math.sin(progress * (7 + rate * 2) + lane * .23 + phase) * envelope];
      case 'transfer': return [x, 101 + offset * (8 - 7 * envelope) + 27 * wave * envelope];
      case 'layers': return [x, 103 + offset * 5 + 31 * Math.sin(progress * (3 + rate) + phase * .6 + lane * .13 + variant * .38) * envelope];
      case 'scan': return [x, 101 + offset * 7 + 24 * Math.exp(-(((progress - (.5 + .27 * Math.sin(phase))) * 10) ** 2)) * Math.sin(lane * .63)];
      case 'chart': return [x, 153 - progress * 98 + offset * 4 + 15 * (wave + .45 * Math.sin(progress * 27 + lane * .2 + phase)) * envelope];
      default: return [x, 102 + offset * 6 + 34 * (wave + .28 * Math.sin(progress * 12 + lane * .16 + phase)) * envelope];
    }
  };
  return Array.from({length:49}, (_, i) => {
    const t = i / 48;
    const [x,y] = curve(t, t * Math.PI * 2);
    return (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }).join(' ');
}

function renderProjectLineArt(id) {
  const spec = portfolioLineFields[id];
  if (!spec) return '';
  const [family, kind, rate, variant] = spec;
  const colors = portfolioLineColors[family];
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lines = Array.from({length:15}, (_, lane) => {
    const shapes = [0, Math.PI / 2, Math.PI, Math.PI * 1.5, Math.PI * 2]
      .map(phase => projectLinePath(kind, lane, rate, variant, phase));
    shapes[4] = shapes[0];
    const opacity = .38 + lane / 36;
    const duration = (6.8 + variant * .9 + lane * .03).toFixed(2);
    const animation = motion ? '<animate attributeName="d" values="'+shapes.join(';')+'" dur="'+duration+'s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.25;.5;.75;1" keySplines=".45 0 .55 1;.45 0 .55 1;.45 0 .55 1;.45 0 .55 1"/>' : '';
    return '<path d="'+shapes[0]+'" opacity="'+opacity.toFixed(2)+'">'+animation+'</path>';
  }).join('');
  return '<figure class="project-line-art" aria-hidden="true"><svg viewBox="0 0 520 208" width="520" height="208" fill="none"><defs><linearGradient id="project-spectrum"><stop stop-color="'+colors[0]+'" stop-opacity=".55"/><stop offset=".48" stop-color="'+colors[1]+'"/><stop offset="1" stop-color="'+colors[2]+'" stop-opacity=".8"/></linearGradient></defs><g stroke="url(#project-spectrum)" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">'+lines+'</g></svg></figure>';
}
