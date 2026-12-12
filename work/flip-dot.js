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
  const seoulTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Seoul', hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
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

  function updateTime(now) {
    foreground.fill(0);
    cityForeground.fill(0);
    const time = seoulTime.format(now).replaceAll(':', '');
    for (const [index, digit] of [...time].entries()) {
      stamp(flipDotDigits[digit], foreground, columnCount, digitColumns[index], 4);
    }
    for (const separator of [16, 30]) {
      for (const row of [6, 8]) foreground[row * columnCount + separator] = 1;
    }
    const city = 'SEOUL';
    const left = Math.floor((cityColumnCount - (city.length * 6 - 1)) / 2);
    for (const [index, letter] of [...city].entries()) {
      stamp(flipDotLetters[letter], cityForeground, cityColumnCount, left + index * 6, 0);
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
      updateTime(now);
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

const seoulWeatherURL = 'https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.9780&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FSeoul&wind_speed_unit=ms';
const seoulConditions = [
  [[0], '맑음', 'Clear'],
  [[1], '대체로 맑음', 'Mainly clear'],
  [[2], '구름 조금', 'Partly cloudy'],
  [[3], '흐림', 'Overcast'],
  [[45, 48], '안개', 'Fog'],
  [[51, 53, 55, 56, 57], '이슬비', 'Drizzle'],
  [[61, 63, 65, 66, 67, 80, 81, 82], '비', 'Rain'],
  [[71, 73, 75, 77, 85, 86], '눈', 'Snow'],
  [[95, 96, 99], '뇌우', 'Thunderstorms'],
];
let seoulWeatherRequest;
let seoulWeatherExpires = 0;

function readSeoulWeather() {
  if (seoulWeatherRequest && Date.now() < seoulWeatherExpires) return seoulWeatherRequest;
  seoulWeatherExpires = Date.now() + 15 * 60 * 1000;
  seoulWeatherRequest = fetch(seoulWeatherURL, {signal: AbortSignal.timeout(7000)})
    .then(async response => {
      if (!response.ok) throw Error(response.status);
      const {current} = await response.json();
      if (!current || !Number.isFinite(current.temperature_2m)) throw Error('Missing current conditions');
      return current;
    })
    .catch(error => {
      seoulWeatherExpires = Date.now() + 60 * 1000;
      throw error;
    });
  return seoulWeatherRequest;
}

function mountSeoulWeather(panel, language) {
  if (!panel) return;
  const korean = language === 'ko';
  const formatDate = new Intl.DateTimeFormat(korean ? 'ko-KR' : 'en-GB', {
    timeZone: 'Asia/Seoul', month: 'short', day: 'numeric', weekday: 'short',
  });
  const readings = panel.querySelector('.seoul-readings');
  const weatherSource = panel.querySelector('.seoul-source');
  const date = panel.querySelector('time');
  const number = new Intl.NumberFormat(language, {maximumFractionDigits: 1});
  const now = new Date();
  date.dateTime = now.toLocaleDateString('sv-SE', {timeZone: 'Asia/Seoul'});
  date.textContent = formatDate.format(now);
  readings.textContent = korean ? '날씨 확인 중' : 'Getting weather';
  readSeoulWeather().then(current => {
    if (!panel.isConnected) return;
    const condition = seoulConditions.find(([codes]) => codes.includes(current.weather_code));
    const labels = [number.format(current.temperature_2m) + '°C'];
    if (condition) labels.unshift(condition[korean ? 1 : 2]);
    for (const [key, label, unit] of [
      ['apparent_temperature', korean ? '체감' : 'Feels like', '°C'],
      ['relative_humidity_2m', korean ? '습도' : 'Humidity', '%'],
      ['wind_speed_10m', korean ? '바람' : 'Wind', ' m/s'],
    ]) {
      if (Number.isFinite(current[key])) labels.push(label + ' ' + number.format(current[key]) + unit);
    }
    readings.replaceChildren(...labels.map(label => {
      const span = document.createElement('span');
      span.textContent = label;
      return span;
    }));
    if (current.time) readings.title = (korean ? '서울 기준 ' : 'Seoul time ') + current.time.replace('T', ' ');
    weatherSource.hidden = false;
  }).catch(() => {
    if (!panel.isConnected) return;
    readings.textContent = korean ? '날씨를 불러올 수 없습니다' : 'Weather unavailable';
  });
}
