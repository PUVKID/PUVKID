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

function mountFlipDot(cover) {
  if (!cover) return;
  const stage = cover.querySelector('.wave-art');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const image = stage.querySelector('img');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  const mosaic = document.createElement('canvas');
  mosaic.width = 880;
  mosaic.height = 330;
  const backdrop = mosaic.getContext('2d');
  const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const hues = {
    dark: ['#b29dff', '#a7c0ff', '#8ad3ff', '#75e2eb', '#7af4cf'],
    light: ['#5543ad', '#395aab', '#1b638e', '#087582', '#08755f'],
  };
  const cities = [
    ['SEOUL', 'Asia/Seoul'], ['LONDON', 'Europe/London'], ['NEW YORK', 'America/New_York'],
  ].map(([name, timeZone]) => ({
    name,
    format: new Intl.DateTimeFormat('en-GB', {
      timeZone, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
    }),
  }));
  const columns = [78, 200, 347, 469, 616, 738];

  const levels = [...cover.querySelectorAll('.level-numeral')].map(element => {
    const digit = Number(element.textContent);
    const canvas = document.createElement('canvas');
    canvas.width = 120;
    canvas.height = 140;
    const context = canvas.getContext('2d');
    element.replaceChildren(canvas);
    return {digit, canvas, context};
  });
  const tone = x => Math.min(4, Math.max(0, Math.floor(x / 176)));
  let firstFrame;
  let lastSecond;
  let lastMosaic;
  let lastPaint = -Infinity;
  let city;
  let current = '';
  let frame = 0;

  function drawBackdrop(phase, theme) {
    const key = phase + theme;
    if (lastMosaic === key) return;
    lastMosaic = key;
    const colors = hues[theme];
    backdrop.clearRect(0, 0, 880, 330);
    backdrop.font = '600 13px Consolas, monospace';
    backdrop.textAlign = 'center';
    backdrop.textBaseline = 'middle';
    for (let row = 0; row < 16; row++) {
      for (let col = 0; col < 43; col++) {
        const x = 20 + col * 20;
        const y = 14 + row * 20;
        const withinClock = x > 63 && x < 840 && y > 58 && y < 239;
        const edge = Math.min(1, x / 110, (880 - x) / 100, y / 58, (330 - y) / 56);
        const cluster = Math.sin((col + row * .62) * .74 - phase * .38);
        const interval = 1 + (col * 3 + row * 5) % 6;
        const advance = Math.floor((phase + col * 3 + row) / interval);
        backdrop.globalAlpha = edge * (withinClock ? .065 + cluster * .027 : .24 + cluster * .14);
        backdrop.fillStyle = colors[tone(x)];
        backdrop.fillText(symbols[(col * 13 + row * 19 + advance) % symbols.length], x, y);
      }
    }
  }

  function paint(timestamp) {
    firstFrame ??= timestamp;
    const elapsed = motion.matches ? 0 : (timestamp - firstFrame) / 1000;
    const pixelRatio = Math.min(devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(stage.clientWidth * pixelRatio));
    const height = Math.max(1, Math.round(stage.clientHeight * pixelRatio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(width / 880, 0, 0, height / 330, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, 880, 330);
    const theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
    const colors = hues[theme];
    const now = Date.now();
    const second = Math.floor(now / 1000);
    if (lastSecond !== second) {
      city = cities[Math.floor(elapsed / 12) % cities.length];
      const digits = city.format.format(now).replaceAll(':', '');
      current = digits;
      lastSecond = second;
    }

    drawBackdrop(Math.floor(elapsed * 9), theme);
    ctx.drawImage(mosaic, 0, 0);
    ctx.font = '700 20px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const sequence = Math.floor(elapsed * 8);
    for (let digit = 0; digit < columns.length; digit++) {
      ctx.fillStyle = colors[Math.floor(digit * 5 / 6)];
      drawNumeral(ctx, Number(current[digit]), columns[digit], 61, 19, 22, sequence, digit);
    }

    ctx.globalAlpha = 1;
    ctx.fillStyle = colors[2];
    ctx.font = '700 21px Consolas, monospace';
    for (const x of [321, 590]) {
      ctx.fillText('◆', x, 119);
      ctx.fillText('◆', x, 176);
    }
    ctx.font = 'bold 46px Consolas, monospace';
    const citySpacing = 31;
    const cityStart = 448 - (city.name.length - 1) * citySpacing / 2;
    for (const [i, letter] of [...city.name].entries()) {
      const x = cityStart + i * citySpacing;
      ctx.fillStyle = colors[tone(x)];
      ctx.fillText(letter, x, 272);
    }

    for (const {digit, canvas, context} of levels) {
      context.globalAlpha = 1;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.font = 'bold 16px Consolas, monospace';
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
      const interval = 1 + (cell + salt * 3) % 4;
      const index = (cell * 17 + salt * 11 + Math.floor((phase + cell) / interval)) % symbols.length;
      context.globalAlpha = .26;
      context.fillRect(x - stepX * .5, y - stepY * .5, stepX, stepY);
      context.globalAlpha = 1;
      context.fillText(symbols[index], x, y);
    }
  }

  function draw(timestamp) {
    frame = 0;
    if (!stage.isConnected) return;
    if (timestamp - lastPaint >= 32) {
      paint(timestamp);
      lastPaint = timestamp;
    }
    if (!motion.matches) frame = requestAnimationFrame(draw);
  }
  function refresh() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  const lifecycle = new MutationObserver(() => {
    if (stage.isConnected) return;
    motion.removeEventListener('change', refresh);
    size.disconnect();
    theme.disconnect();
    cancelAnimationFrame(frame);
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
