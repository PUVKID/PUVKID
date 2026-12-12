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
  D: '11100 11010 11001 11001 11001 11010 11100',
  E: '11111 11000 11000 11110 11000 11000 11111',
  K: '11001 11010 11100 11000 11100 11010 11001',
  L: '11000 11000 11000 11000 11000 11000 11111',
  N: '11001 11101 11101 11011 11011 11001 11001',
  O: '01110 11011 11011 11011 11011 11011 01110',
  R: '11110 11011 11011 11110 11100 11010 11001',
  S: '01111 11000 11000 01110 00011 00011 11110',
  U: '11011 11011 11011 11011 11011 11011 01110',
  W: '10001 10001 10001 10101 10101 11111 01010',
  Y: '11011 11011 01010 00100 00100 00100 00100',
}).map(([letter, pattern]) => [letter, pattern.replaceAll(' ', '')]));

function mountFlipDot(cover) {
  if (!cover) return;
  const stage = cover.querySelector('.wave-art');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const image = stage.querySelector('img');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const hues = {
    dark: ['#e3caff', '#ccd9ff', '#b6eaff', '#a1f5ff', '#9dffda'],
    light: ['#42219d', '#243a8e', '#00466f', '#00565e', '#005b46'],
  };
  const cities = [
    ['SEOUL', 'Asia/Seoul'], ['LONDON', 'Europe/London'], ['NEW YORK', 'America/New_York'],
  ].map(([name, timeZone]) => ({
    name,
    format: new Intl.DateTimeFormat('en-GB', {
      timeZone, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
    }),
  }));
  const columnCount = 49;
  const rowCount = 15;
  const cityColumnCount = columnCount * 2 - 1;
  const cityRowCount = 7;
  const digitColumns = [4, 10, 18, 24, 32, 38];
  const foreground = new Uint8Array(columnCount * rowCount);
  const cityForeground = new Uint8Array(cityColumnCount * cityRowCount);

  const levels = [...cover.querySelectorAll('.level-numeral')].map(element => {
    const digit = Number(element.textContent);
    const canvas = document.createElement('canvas');
    canvas.width = 120;
    canvas.height = 140;
    const context = canvas.getContext('2d');
    element.replaceChildren(canvas);
    return {digit, canvas, context};
  });
  const tone = col => Math.min(4, Math.floor(col / 10));
  let firstFrame;
  let lastSecond;
  let lastPaint = -Infinity;
  let city;
  let lastSequence;
  let lastTheme;
  let frame = 0;

  function stamp(pattern, grid, stride, left, top) {
    for (let cell = 0; cell < pattern.length; cell++) {
      if (pattern[cell] === '1') {
        grid[(top + Math.floor(cell / 5)) * stride + left + cell % 5] = 1;
      }
    }
  }

  function updateTime(now, elapsed) {
    foreground.fill(0);
    cityForeground.fill(0);
    city = cities[Math.floor(elapsed / 8) % cities.length];
    const time = city.format.format(now).replaceAll(':', '');
    for (const [index, digit] of [...time].entries()) {
      stamp(flipDotDigits[digit], foreground, columnCount, digitColumns[index], 4);
    }
    for (const separator of [16, 30]) {
      for (const row of [6, 8]) foreground[row * columnCount + separator] = 1;
    }
    const cityWidth = [...city.name].reduce((width, letter) => width + (letter === ' ' ? 3 : 6), -1);
    let left = Math.floor((cityColumnCount - cityWidth) / 2);
    for (const letter of city.name) {
      if (letter !== ' ') stamp(flipDotLetters[letter], cityForeground, cityColumnCount, left, 0);
      left += letter === ' ' ? 3 : 6;
    }
  }

  function drawBoard(colors, sequence, theme) {
    const background = theme === 'dark' ? '#ffffff' : '#000000';
    ctx.font = '700 20px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // Paint each coordinate once. Its brightness determines whether it belongs to the readout.
    for (let row = 0; row < rowCount; row++) {
      for (let col = 0; col < columnCount; col++) {
        const index = row * columnCount + col;
        const edge = Math.min(1, (col + 2) / 6, (columnCount - col + 1) / 6);
        const foregroundCell = foreground[index];
        const letter = symbolAt(index, sequence);
        const x = 8 + col * 18;
        const y = 10 + row * 18;
        ctx.globalAlpha = foregroundCell ? 1 : edge * (.32 + .025 * ((col * 3 + row * 5) % 5));
        ctx.fillStyle = foregroundCell ? colors[tone(col)] : background;
        if (foregroundCell) {
          ctx.font = '900 23px Consolas, monospace';
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = theme === 'dark' ? .75 : 1;
          ctx.strokeText(letter, x, y);
        }
        ctx.fillText(letter, x, y);
        if (foregroundCell) ctx.font = '700 20px Consolas, monospace';
      }
    }

    // Use the lower fifth for the city, with cells at half the clock pitch.
    ctx.font = '900 11px Consolas, monospace';
    ctx.strokeStyle = '#27384d';
    ctx.lineWidth = 2.6;
    for (let row = 0; row < cityRowCount; row++) {
      for (let col = 0; col < cityColumnCount; col++) {
        const index = row * cityColumnCount + col;
        const cityCell = cityForeground[index];
        const x = 8 + col * 9;
        const y = 271 + row * 9;
        const letter = symbolAt(index + foreground.length, sequence);
        const edge = Math.min(1, (col + 3) / 11, (cityColumnCount - col + 2) / 11);
        ctx.globalAlpha = cityCell ? 1 : edge * (.31 + .033 * ((col + row * 2) % 5));
        ctx.fillStyle = cityCell ? '#ffffff' : background;
        if (cityCell && theme === 'light') ctx.strokeText(letter, x, y);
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
    const sequence = Math.floor(elapsed * 24);
    const timeChanged = lastSecond !== second;
    if (timeChanged) {
      updateTime(now, elapsed);
      lastSecond = second;
    }
    if (!resized && !timeChanged && lastSequence === sequence && lastTheme === theme) return;
    lastSequence = sequence;
    lastTheme = theme;
    ctx.setTransform(width / 880, 0, 0, height / 330, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, 880, 330);
    drawBoard(colors, sequence, theme);

    for (const {digit, canvas, context} of levels) {
      context.globalAlpha = 1;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.font = '900 22px Consolas, monospace';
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
    if (timestamp - lastPaint >= 25) {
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
