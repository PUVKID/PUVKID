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
  const TAU = Math.PI * 2;
  const flow = Array.from({length: 125}, (_, i) => ({
    angle: i * 2.399963,
    phase: i / 125,
    speed: .19 + (i % 6) * .018,
    symbol: symbols[i % symbols.length],
  }));
  const tone = x => Math.min(4, Math.max(0, Math.floor(x / 176)));
  const clamp = x => Math.max(0, Math.min(1, x));
  let firstFrame;
  let lastSecond;
  let lastMosaic;
  let lastPaint = -Infinity;
  let city;
  let previous = '';
  let current = '';
  let flipAt = 0;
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
        const advance = cluster > .74 ? phase : 0;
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
      previous = current || digits;
      current = digits;
      flipAt = timestamp;
      lastSecond = second;
    }

    drawBackdrop(Math.floor(elapsed * 6), theme);
    ctx.drawImage(mosaic, 0, 0);
    ctx.font = '700 14px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const {angle, phase, speed, symbol} of flow) {
      const depth = 1 - (phase + elapsed * speed) % 1;
      const turn = angle + depth * 4.7;
      const x = 440 + Math.cos(turn) * depth * 474;
      const y = 154 + (Math.sin(turn) * 170 - Math.cos(turn) * 42) * depth;
      const outsideClock = clamp(Math.max(Math.abs(x - 441) - 375, Math.abs(y - 149) - 92) / 31);
      ctx.globalAlpha = Math.sin(depth * Math.PI) * (.24 + outsideClock * .76) * depth;
      if (ctx.globalAlpha < .02) continue;
      ctx.fillStyle = colors[tone(x)];
      ctx.fillText(symbol, x, y);
    }

    ctx.font = '700 20px Consolas, monospace';
    for (let digit = 0; digit < columns.length; digit++) {
      const before = flipDotDigits[previous[digit]];
      const after = flipDotDigits[current[digit]];
      ctx.fillStyle = colors[Math.floor(digit * 5 / 6)];
      for (let cell = 0; cell < 35; cell++) {
        if (before[cell] === '0' && after[cell] === '0') continue;
        const col = cell % 5;
        const row = Math.floor(cell / 5);
        const progress = motion.matches || before[cell] === after[cell] ? 1 :
          clamp((timestamp - flipAt - col * 19 - row * 12) / 190);
        if ((progress < .5 ? before : after)[cell] === '0') continue;
        const x = columns[digit] + col * 19;
        const y = 78 + row * 23;
        const symbolIndex = digit * 11 + cell * 17 + Number(current[digit]);
        const glyph = symbols[symbolIndex % symbols.length];
        const turn = Math.max(.12, Math.abs(Math.cos(progress * Math.PI)));
        // Join the bright cells into a readable numeral even when the backing grid is busy.
        ctx.globalAlpha = .23 * turn;
        ctx.fillRect(x - 9, y - 11 * turn, 18, 22 * turn);
        ctx.globalAlpha = .9 + turn * .1;
        if (turn < .99) {
          ctx.save();
          ctx.translate(x, y);
          ctx.scale(1, turn);
          ctx.fillText(glyph, 0, 0);
          ctx.restore();
        } else {
          ctx.fillText(glyph, x, y);
        }
      }
    }

    ctx.globalAlpha = 1;
    ctx.fillStyle = colors[2];
    ctx.font = '700 21px Consolas, monospace';
    for (const x of [321, 590]) {
      ctx.fillText('◆', x, 119);
      ctx.fillText('◆', x, 176);
    }
    ctx.font = '700 20px Consolas, monospace';
    ctx.fillStyle = theme === 'dark' ? '#c0d2ee' : '#3c5374';
    ctx.fillText(city.name, 446, 267);
  }

  function draw(timestamp) {
    frame = 0;
    if (!stage.isConnected) return;
    if (timestamp - lastPaint >= 15) {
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
