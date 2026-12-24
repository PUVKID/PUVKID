const flipDotDigits = [
  '01110 11011 11011 11011 11011 11011 01110',
  '00110 01110 00110 00110 00110 00110 01111',
  '01110 11011 00011 00110 01100 11000 11111',
  '11110 00011 00011 01110 00011 00011 11110',
  '00011 00111 01111 11011 11111 00011 00011',
  '11111 11000 11000 11110 00011 11011 01110',
  '01110 11000 11000 11110 11011 11011 01110',
  '11111 00011 00110 00110 01100 01100 01100',
  '01110 11011 11011 01110 11011 11011 01110',
  '01110 11011 11011 01111 00011 00011 01110',
].map(pattern => pattern.replaceAll(' ', ''));

const flipDotLetters = Object.fromEntries(Object.entries({
  E: '11111 11000 11000 11110 11000 11000 11111',
  L: '11000 11000 11000 11000 11000 11000 11111',
  O: '01110 11011 11011 11011 11011 11011 01110',
  S: '01111 11000 11000 01110 00011 00011 11110',
  U: '11011 11011 11011 11011 11011 11011 01110',
}).map(([letter, pattern]) => [letter, pattern.replaceAll(' ', '')]));

function mountFlipDot(stage) {
  if (!stage) return;
  const cover = stage.closest('.cover162');
  const timeLabel=cover.querySelector('[data-seoul-time]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const image = stage.querySelector('img');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const hues = {
    dark: ['#e0cbff', '#d5e2ff', '#c0ecff', '#a7f5ff', '#9dffe1'],
    light: ['#422997', '#28468e', '#094c76', '#00565e', '#005848'],
  };
  const seoulTime = new Intl.DateTimeFormat('en-GB', {
    timeZone:'Asia/Seoul', hourCycle:'h23', hour:'2-digit', minute:'2-digit', second:'2-digit',
  });
  const columnCount = 49;
  const rowCount = 15;
  const cityColumnCount = columnCount * 2 - 1;
  const cityRowCount = 7;
  const digitColumns = [4, 10, 18, 24, 32, 38];
  const foreground = new Uint8Array(columnCount * rowCount);
  const cityForeground = new Uint8Array(cityColumnCount * cityRowCount);
  const matrix = Array.from({length:foreground.length+cityForeground.length},()=>({
    glyph:Math.floor(Math.random()*symbols.length),
    next:Math.random()*150,
  }));
  const city = 'SEOUL';

  const levels = [...cover.querySelectorAll('.level-numeral')].map(element => {
    const digit = Number(element.textContent);
    const canvas = document.createElement('canvas');
    canvas.width = 120;
    canvas.height = 140;
    const context = canvas.getContext('2d');
    element.replaceChildren(canvas);
    return {digit, canvas, context};
  });
  let firstFrame;
  let lastSecond;
  let lastPaint = -Infinity;
  let lastSequence;
  let lastTheme;
  let frame = 0;
  let timer = 0;

  function stamp(pattern, grid, stride, left, top) {
    for (let cell = 0; cell < pattern.length; cell++) {
      if (pattern[cell] === '1') {
        grid[(top + Math.floor(cell / 5)) * stride + left + cell % 5] = 1;
      }
    }
  }

  const cityLeft=Math.floor((cityColumnCount-(city.length*6-1))/2);
  for(const [i,letter] of [...city].entries()) {
    stamp(flipDotLetters[letter],cityForeground,cityColumnCount,cityLeft+i*6,0);
  }

  function updateTime(now) {
    foreground.fill(0);
    const formatted=seoulTime.format(now);
    const time=formatted.replaceAll(':','');
    timeLabel.textContent=timeLabel.dataset.seoulTime+' '+formatted;
    timeLabel.dateTime=formatted+'+09:00';
    for(const [index,digit] of [...time].entries()){
      stamp(flipDotDigits[digit],foreground,columnCount,digitColumns[index],4);
    }
    for(const separator of [16,30]){
      for(const row of [6,8]) foreground[row*columnCount+separator]=1;
    }
  }

  function matrixGlyph(index,elapsed) {
    const cell=matrix[index];
    if(!motion.matches&&elapsed>=cell.next){
      cell.glyph=(cell.glyph+1+Math.floor(Math.random()*(symbols.length-1)))%symbols.length;
      cell.next=elapsed+26+Math.random()*148;
    }
    return symbols[cell.glyph];
  }

  function drawBoard(elapsed, theme) {
    const background = theme === 'dark' ? '#ffffff' : '#000000';
    const dark=theme==='dark';
    const readout=dark?['#efd8ff','#b9f4ff','#8effc9']:['#46158d','#005276','#005837'];
    const divider=dark?'#f7fbff':'#172e4f';
    const halo=dark?'#10151c':'#f4f3ef';
    const cityInk=dark?'#ffffff':'#172b43';
    ctx.font = '900 22px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // Paint each coordinate once. Its brightness determines whether it belongs to the readout.
    for (let row = 0; row < rowCount; row++) {
      for (let col = 0; col < columnCount; col++) {
        const index = row * columnCount + col;
        const edge = Math.min(1, (col + 2) / 6, (columnCount - col + 1) / 6);
        ctx.globalAlpha = foreground[index] ? 1 : edge * (.41 + .035 * ((col * 3 + row * 5) % 5));
        const live=foreground[index]===1;
        ctx.fillStyle=live?(col===16||col===30?divider:readout[col<16?0:col<30?1:2]):background;
        const letter=matrixGlyph(index,elapsed);
        const x=8+col*18;
        const y=10+row*18;
        if(live){
          ctx.strokeStyle=halo;
          ctx.lineWidth=2.45;
          ctx.strokeText(letter,x,y);
          ctx.strokeStyle=ctx.fillStyle;
          ctx.lineWidth=1;
          ctx.strokeText(letter,x,y);
        }
        ctx.fillText(letter,x,y);
      }
    }

    // Use the lower fifth for the city, with cells at half the clock pitch.
    ctx.font = '900 11px Consolas, monospace';
    for (let row = 0; row < cityRowCount; row++) {
      for (let col = 0; col < cityColumnCount; col++) {
        const index = row * cityColumnCount + col;
        const cityCell = cityForeground[index];
        const x = 8 + col * 9;
        const y = 271 + row * 9;
        const letter = matrixGlyph(index + foreground.length, elapsed);
        const edge = Math.min(1, (col + 3) / 11, (cityColumnCount - col + 2) / 11);
        ctx.globalAlpha = cityCell ? 1 : edge * (.31 + .033 * ((col + row * 2) % 5));
        ctx.fillStyle = cityCell ? cityInk : background;
        if(cityCell){
          ctx.strokeStyle=halo;
          ctx.lineWidth=1.7;
          ctx.strokeText(letter,x,y);
          ctx.strokeStyle=cityInk;
          ctx.lineWidth=.73;
          ctx.strokeText(letter,x,y);
        }
        ctx.fillText(letter, x, y);
      }
    }
  }

  function symbolAt(index, sequence) {
    const interval = 1 + index % 3;
    return symbols[(index * 17 + Math.floor((sequence + index % 11) / interval)) % symbols.length];
  }

  function paint(timestamp) {
    firstFrame ??= timestamp;
    const elapsed = motion.matches ? 0 : (timestamp - firstFrame) / 1000;
    const pixelRatio = Math.min(devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(stage.clientWidth * pixelRatio));
    const height = Math.max(1, Math.round(stage.clientHeight * pixelRatio));
    const resized = canvas.width !== width || canvas.height !== height;
    if (resized) {
      canvas.width = width;
      canvas.height = height;
    }
    const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const colors = hues[theme];
    const now = Date.now();
    const second = Math.floor(now / 1000);
    const sequence = Math.floor(elapsed * 48);
    const timeChanged = lastSecond !== second;
    if (timeChanged) {
      updateTime(now);
      lastSecond = second;
    }
    if (!resized && !timeChanged && lastSequence === sequence && lastTheme === theme) return;
    lastSequence = sequence;
    lastTheme = theme;
    ctx.setTransform(width / 880, 0, 0, height / 330, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, 880, 330);
    drawBoard(elapsed * 1000, theme);

    for (const {digit, canvas, context} of levels) {
      context.globalAlpha = 1;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.font = '400 19px Consolas, monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = colors[digit - 1];
      drawNumeral(context, digit, 20, 13, 20, 19, sequence, digit);
    }
  }

  function drawNumeral(context, digit, left, top, stepX, stepY, phase, salt) {
    const pattern = flipDotDigits[digit];
    for (let cell = 0; cell < pattern.length; cell++) {
      if (pattern[cell] !== '1') continue;
      const x = left + (cell % 5) * stepX;
      const y = top + Math.floor(cell / 5) * stepY;
      context.fillText(symbolAt(cell + salt * 37, phase), x, y);
    }
  }

  function draw(timestamp) {
    frame = 0;
    if (!stage.isConnected) return;
    if (timestamp - lastPaint >= 16) {
      paint(timestamp);
      lastPaint = timestamp;
    }
    if (motion.matches) timer = setTimeout(refresh,1015-Date.now()%1000);
    else frame = requestAnimationFrame(draw);
  }
  function refresh() {
    clearTimeout(timer);
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const lifecycle = new MutationObserver(() => {
    if (stage.isConnected) return;
    motion.removeEventListener('change', refresh);
    size.disconnect();
    theme.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    lifecycle.disconnect();
  });
  const size = new ResizeObserver(refresh);
  const theme = new MutationObserver(refresh);
  image.style.display = 'none';
  stage.appendChild(canvas);
  motion.addEventListener('change', refresh);
  size.observe(stage);
  theme.observe(document.documentElement, {attributeFilter:['data-theme']});
  lifecycle.observe(stage.closest('main'), {childList:true});
  refresh();
}
