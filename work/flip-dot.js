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

function mountFlipDot(picture) {
  if (!picture) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const stage = picture.closest('.flip-hero');
  const timeLabel = stage.querySelector('[data-seoul-time]');
  const image = picture.querySelector('img');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  canvas.width = 880;
  canvas.height = 330;

  const seoulTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Seoul', hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const tracks = Array.from({length: 13}, (_, track) => (
    Array.from({length: 26}, (_, point) => ({
      offset: (point + (track % 3) / 3) / 26,
      angle: track * (Math.PI * 2 / 13),
      glyph: (point + track * 3) % 13 === 0 ? String(point % 2) : '',
    }))
  )).flat();
  const palette = ['#755de1', '#7798f0', '#6eb6ee', '#5ccbd6', '#62d9bb'];
  const lightPalette = ['#6554cc', '#5c73c3', '#3687b5', '#268a9e', '#218775'];
  const digitsX = [217, 289, 385, 457, 553, 625];
  const levels = [...stage.closest('.cover162').querySelectorAll('.level-numeral')].map(label => {
    const digit = Number(label.textContent);
    const canvas = document.createElement('canvas');
    canvas.width = 120;
    canvas.height = 140;
    const context = canvas.getContext('2d');
    label.replaceChildren(canvas);
    return {digit,canvas,context};
  });
  const clamp = value => Math.min(1, Math.max(0, value));
  let start;
  let lastPaint = -Infinity;
  let lastSecond;
  let previous = '';
  let current = '';
  let flipAt = 0;

  function paint(timestamp) {
    start ??= timestamp;
    const elapsed = reducedMotion.matches ? 0 : (timestamp - start) / 1000;
    const pixelRatio = Math.min(devicePixelRatio || 1, 2);
    const bounds = picture.getBoundingClientRect();
    const width = Math.max(1, Math.round(bounds.width * pixelRatio));
    const height = Math.max(1, Math.round(bounds.height * pixelRatio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(width / 880, 0, 0, height / 330, 0, 0);
    ctx.clearRect(0, 0, 880, 330);
    const dark = document.documentElement.dataset.theme === 'dark';
    const colors = dark ? palette : lightPalette;
    const now = Date.now();
    const second = Math.floor(now / 1000);
    if (lastSecond !== second) {
      const time = seoulTime.format(now);
      const digits = time.replaceAll(':', '');
      timeLabel.textContent = timeLabel.dataset.seoulTime + ' ' + time;
      timeLabel.dateTime = time + '+09:00';
      previous = current || digits;
      current = digits;
      flipAt = timestamp;
      lastSecond = second;
    }

    // Phase advances inward along curved tracks with a smooth fade at both ends.
    ctx.font = '12px Consolas, monospace';
    for (const {offset, angle, glyph} of tracks) {
      const depth = 1 - (offset + elapsed * .18) % 1;
      const turn = angle + depth * 3.4;
      const x = 440 + Math.cos(turn) * 438 * depth;
      const y = 158 + (Math.sin(turn) * 150 - Math.cos(turn) * 51) * depth;
      const centerFade = clamp(Math.max(Math.abs(x - 440) - 232, Math.abs(y - 157) - 68) / 25);
      const trailFade = Math.sin(depth * Math.PI);
      ctx.globalAlpha = centerFade * trailFade * (.23 + depth * .53);
      if (ctx.globalAlpha < .016) continue;
      ctx.fillStyle = colors[Math.min(4, Math.floor(x / 176))];
      if (glyph && depth > .64) {
        ctx.fillText(glyph, x, y);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, .58 + depth * 1.59, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let digit = 0; digit < digitsX.length; digit++) {
      ctx.fillStyle = colors[Math.floor(digit * 5 / 6)];
      for (let dot = 0; dot < 35; dot++) {
        const column = dot % 5;
        const row = Math.floor(dot / 5);
        const before = flipDotDigits[previous[digit]][dot];
        const after = flipDotDigits[current[digit]][dot];
        const progress = reducedMotion.matches || before === after ? 1 : clamp((timestamp - flipAt - column * 17 - row * 9) / 175);
        const visible = progress < .5 ? before : after;
        const turn = Math.max(.1, Math.abs(Math.cos(progress * Math.PI)));
        ctx.globalAlpha = visible === '1' ? 1 : .15;
        ctx.beginPath();
        ctx.ellipse(digitsX[digit] + column * 11, 118 + row * 11, 3.55, 3.55 * turn, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.globalAlpha = .82;
    ctx.fillStyle = colors[2];
    for (const x of [357, 525]) {
      for (const y of [137, 165]) {
        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    ctx.font = '600 18px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = dark ? '#9baed0' : '#456181';
    ctx.fillText('SEOUL', 442, 224);
    ctx.textAlign = 'start';
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    const phase = Math.floor(elapsed * 48);
    for (const {digit,canvas,context} of levels) {
      context.clearRect(0,0,canvas.width,canvas.height);
      context.font = '400 19px Consolas, monospace';
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.fillStyle = colors[digit-1];
      for (let cell=0;cell<35;cell++) {
        if (flipDotDigits[digit][cell] !== '1') continue;
        const seed = cell + digit*37;
        const interval = 1 + seed%3;
        const glyph = glyphs[(seed*17+Math.floor((phase+seed%11)/interval))%glyphs.length];
        context.fillText(glyph,20+(cell%5)*20,13+Math.floor(cell/5)*19);
      }
    }
  }

  let animationFrame = 0;
  let timer = 0;
  function draw(timestamp) {
    animationFrame = 0;
    if (!picture.isConnected) return;
    if (timestamp - lastPaint >= 1000 / 60 - 1) {
      paint(timestamp);
      lastPaint = timestamp;
    }
    if (reducedMotion.matches) {
      timer = setTimeout(updateMotion, 1015 - Date.now() % 1000);
    } else {
      animationFrame = requestAnimationFrame(draw);
    }
  }

  function updateMotion() {
    clearTimeout(timer);
    cancelAnimationFrame(animationFrame);
    lastPaint = -Infinity;
    animationFrame = requestAnimationFrame(draw);
  }

  const size = new ResizeObserver(updateMotion);
  const theme = new MutationObserver(updateMotion);
  const lifecycle = new MutationObserver(() => {
    if (stage.isConnected) return;
    reducedMotion.removeEventListener('change', updateMotion);
    size.disconnect();
    theme.disconnect();
    clearTimeout(timer);
    cancelAnimationFrame(animationFrame);
    lifecycle.disconnect();
  });
  picture.appendChild(canvas);
  image.style.display = 'none';
  reducedMotion.addEventListener('change', updateMotion);
  size.observe(picture);
  theme.observe(document.documentElement,{attributeFilter:['data-theme']});
  lifecycle.observe(stage.closest('main'), {childList: true});
  updateMotion();
}
