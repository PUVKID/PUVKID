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

function mountFlipDot(stage) {
  if (!stage) return;
  const cover = stage.closest('.cover162');
  const timeLabel=cover.querySelector('[data-seoul-time]');
  const clockLabel=timeLabel.getAttribute('aria-label');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const image = stage.querySelector('img');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const seoulTime = new Intl.DateTimeFormat('en-GB', {
    timeZone:'Asia/Seoul', hourCycle:'h23', hour:'2-digit', minute:'2-digit', second:'2-digit',
  });
  if (!ctx) {
    const refresh=()=>{if(stage.isConnected){updateTime(Date.now());setTimeout(refresh,1000)}};
    refresh();
    return;
  }
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const hues = {
    dark: ['#e0cbff', '#d5e2ff', '#c0ecff', '#a7f5ff', '#9dffe1'],
    light: ['#422997', '#28468e', '#094c76', '#00565e', '#005848'],
  };
  const columnCount = 49;
  const rowCount = 15;
  const cityColumnCount = columnCount * 2 - 1;
  const cityRowCount = 7;
  const cellCount=columnCount*rowCount;
  const matrix=Array.from({length:cellCount+cityColumnCount*cityRowCount},()=>({
    glyph:Math.floor(Math.random()*symbols.length),
    next:Math.random()*150,
  }));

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

  function updateTime(now) {
    const formatted=seoulTime.format(now);
    timeLabel.textContent=formatted;
    timeLabel.dateTime=formatted+'+09:00';
    timeLabel.setAttribute('aria-label',clockLabel+' '+formatted);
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
    ctx.fillStyle=theme==='dark'?'#fff':'#000';
    ctx.textAlign='center';
    ctx.textBaseline='middle';
    ctx.font='900 22px Consolas, monospace';
    for(let row=0;row<rowCount;row++){
      for(let col=0;col<columnCount;col++){
        const edge=Math.min(1,(col+2)/6,(columnCount-col+1)/6);
        ctx.globalAlpha=edge*(.41+.035*((col*3+row*5)%5));
        ctx.fillText(matrixGlyph(row*columnCount+col,elapsed),8+col*18,10+row*18);
      }
    }
    ctx.font='900 11px Consolas, monospace';
    for(let row=0;row<cityRowCount;row++){
      for(let col=0;col<cityColumnCount;col++){
        const edge=Math.min(1,(col+3)/11,(cityColumnCount-col+2)/11);
        ctx.globalAlpha=edge*(.31+.033*((col+row*2)%5));
        ctx.fillText(matrixGlyph(cellCount+row*cityColumnCount+col,elapsed),8+col*9,271+row*9);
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
