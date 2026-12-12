const flipDotDigits = [
  '01110 11011 11011 11011 11011 11011 01110',
  '00100 01100 00100 00100 00100 00100 01110',
  '01110 11011 00011 00110 01100 11000 11111',
  '11110 00011 00011 01110 00011 00011 11110',
  '00011 00111 01111 11011 11111 00011 00011',
  '11111 11000 11000 11110 00011 11011 01110',
  '01110 11000 11000 11110 11011 11011 01110',
  '11111 00011 00110 00110 01100 01100 01100',
  '01110 11011 11011 01110 11011 11011 01110',
  '01110 11011 11011 01111 00011 00011 01110',
].map(pattern => pattern.replaceAll(' ', ''));

const flipDotCompactDigits = [
  '111 101 101 101 111',
  '010 110 010 010 111',
  '111 001 111 100 111',
  '111 001 111 001 111',
  '101 101 111 001 001',
  '111 100 111 001 111',
  '111 100 111 101 111',
  '111 001 010 010 010',
  '111 101 111 101 111',
  '111 101 111 001 111',
].map(pattern => pattern.replaceAll(' ', ''));

function mountFlipDot(cover) {
  if (!cover) return;
  const stage = cover.querySelector('.wave-art');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const image = stage.querySelector('img');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const details = cover.querySelector('[data-seoul-details]');
  const source = cover.querySelector('.seoul-source');
  const day = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Seoul', weekday: 'long',
  });
  const seoulDate = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Seoul', year: '2-digit', month: '2-digit', day: '2-digit',
  });
  const number = new Intl.NumberFormat('en', {maximumFractionDigits: 1});
  const valueLayer = document.createElement('canvas');
  valueLayer.width = 880;
  valueLayer.height = 260;
  const valueContext = valueLayer.getContext('2d');
  const sample = document.createElement('canvas');
  const sampleContext = sample.getContext('2d', {willReadFrequently: true});
  let weather;
  let weatherReady = false;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const readoutSymbols = 'HMONW8B406';
  const hues = {
    dark: ['#f4e2ff', '#e4edff', '#d7f2ff', '#caffff', '#baffea'],
    light: ['#341580', '#213075', '#003965', '#004752', '#004b3c'],
  };
  const seoulTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Seoul', hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
  const columnCount = 49;
  const rowCount = 15;
  const cityColumnCount = (columnCount - 1) * 3 + 1;
  const cityRowCount = 11;
  const digitColumns = [10, 14, 21, 25, 32, 36];
  const foreground = new Uint8Array(columnCount * rowCount);
  const cityForeground = new Uint8Array(cityColumnCount * cityRowCount);
  const neighbors = new Uint8Array(foreground.length);
  const captionNeighbors = new Uint8Array(cityForeground.length);
  const cells = Array.from({length: foreground.length + cityForeground.length}, ()=>({
    character: Math.floor(Math.random() * symbols.length),
    next: Math.random() * 240,
    opacity: .29 + Math.random() * .25,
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
  const tone = col => Math.min(4, Math.floor(col / 10));
  let firstFrame;
  let lastPaint = -Infinity;
  let lastSequence;
  let lastTheme;
  let frame = 0;
  let timer = 0;
  let lastContent = '';
  let currentValue = '';
  let currentKind = '';

  function rasterize(text, grid, columns, rows, top, height, maxColumns=columns) {
    const scale = 4;
    sample.width = columns * scale;
    sample.height = height * scale;
    sampleContext.textBaseline = 'middle';
    sampleContext.textAlign = 'center';
    sampleContext.font = '400 ' + (height - .5) * scale + 'px Galmuri, "Segoe UI Emoji", sans-serif';
    sampleContext.fillText(text, sample.width / 2, sample.height * .53, (maxColumns - 3) * scale);
    const pixels = sampleContext.getImageData(0, 0, sample.width, sample.height).data;
    for (let y = 0; y < Math.min(height, rows - top); y++) {
      for (let x = 0; x < columns; x++) {
        let alpha = 0;
        for (let dy = 0; dy < scale; dy++) {
          for (let dx = 0; dx < scale; dx++) {
            alpha += pixels[((y * scale + dy) * sample.width + x * scale + dx) * 4 + 3];
          }
        }
        if (alpha >= 1250) grid[(top + y) * columns + x] = 1;
      }
    }
  }

  function updateReadout(now, elapsed) {
    const time = seoulTime.format(now);
    const date = seoulDate.format(now).replaceAll('-', '/');
    const modes = [
      [time, '🕒 SEOUL', 'time'],
      [weather ? number.format(weather.temperature_2m) + '°C' : '—', '☁ ' + (weather?.condition || (weatherReady ? 'WEATHER UNAVAILABLE' : 'GETTING WEATHER')), 'weather'],
      [date, '📅 ' + day.format(now).toUpperCase(), 'date'],
    ];
    for (const [key, label, unit, emoji] of [
      ['apparent_temperature', 'FEELS LIKE', '°C', '🌡'],
      ['relative_humidity_2m', 'HUMIDITY', '%', '💧'],
      ['wind_speed_10m', 'WIND', ' M/S', '💨'],
    ]) {
      if (Number.isFinite(weather?.[key])) modes.push([number.format(weather[key]) + unit, emoji + ' ' + label, key]);
    }
    const [value, caption, kind] = modes[Math.floor(elapsed / 4) % modes.length];
    const key = value + caption;
    if (key === lastContent) return false;
    lastContent = key;
    currentValue = value;
    currentKind = kind;
    foreground.fill(0);
    cityForeground.fill(0);
    const stampSmallDigit=(character,left)=>{
      const pattern = flipDotCompactDigits[Number(character)];
      for (const [cell,bit] of [...pattern].entries()) {
        if(bit==='1')foreground[(5+Math.floor(cell/3))*columnCount+left+cell%3]=1;
      }
    };
    if (kind === 'time') {
      const digits = time.replaceAll(':', '');
      for (const [index, digit] of [...digits].entries()) stampSmallDigit(digit,digitColumns[index]);
      for (const separator of [18, 29]) {
        for (const row of [6, 8]) foreground[row * columnCount + separator] = 1;
      }
    } else if (kind === 'date') {
      const dateWidth = value.length * 4 - 1;
      let column = Math.floor((columnCount-dateWidth)/2);
      for (const character of value) {
        if (character === '/') {
          for (let row = 0; row < 5; row++) {
            foreground[(5 + row) * columnCount + column + (2-Math.floor(row/2))] = 1;
          }
        } else {
          stampSmallDigit(character,column);
        }
        column += 4;
      }
    } else {
      rasterize(value, foreground, columnCount, rowCount, 4, 8, 36);
    }
    rasterize(caption, cityForeground, cityColumnCount, cityRowCount, 0, cityRowCount);
    softenNeighbors(foreground, neighbors, columnCount);
    softenNeighbors(cityForeground, captionNeighbors, cityColumnCount);
    details.textContent = value + ' · ' + caption;
    stage.dataset.readout = kind;
    return true;
  }

  function softenNeighbors(mask, output, stride) {
    output.fill(0);
    for(let i=0;i<mask.length;i++){
      if(!mask[i])continue;
      const col=i%stride;
      if(col)output[i-1]=1;
      if(col+1<stride)output[i+1]=1;
      if(i>=stride)output[i-stride]=1;
      if(i+stride<output.length)output[i+stride]=1;
    }
  }

  function randomCell(index, elapsed) {
    const cell=cells[index];
    if(!motion.matches && elapsed>=cell.next){
      cell.next=elapsed+26+Math.random()*204;
      cell.character=(cell.character+1+Math.floor(Math.random()*(symbols.length-1)))%symbols.length;
    }
    return cell;
  }

  function drawValueTexture(colors) {
    const c=valueContext;
    c.globalCompositeOperation='source-over';
    c.globalAlpha=1;
    c.clearRect(0,0,880,260);
    c.textAlign='center';
    c.textBaseline='middle';
    const fontSize=currentKind==='date'?129:153;
    c.font='400 '+fontSize+'px Galmuri, monospace';
    const gradient=c.createLinearGradient(100,0,780,0);
    colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));
    c.fillStyle=gradient;
    c.fillText(currentValue,440,133,690);

    // Keep the fast matrix texture inside the readable silhouette.
    c.globalCompositeOperation='destination-out';
    c.globalAlpha=.26;
    c.fillStyle='#000';
    c.font='400 14px Galmuri, monospace';
    for(let row=3;row<13;row++){
      for(let col=5;col<44;col++){
        const cell=cells[row*columnCount+col];
        c.fillText(symbols[cell.character],8+col*18,10+row*18);
      }
    }
    c.globalAlpha=1;
    c.globalCompositeOperation='source-over';
    ctx.globalAlpha=1;
    ctx.drawImage(valueLayer,0,0);
  }

  function drawBoard(colors, elapsed, theme) {
    const background = theme === 'dark' ? '#ffffff' : '#000000';
    ctx.font = '700 20px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    // Paint each coordinate once. Its brightness determines whether it belongs to the readout.
    for (let row = 0; row < rowCount; row++) {
      for (let col = 0; col < columnCount; col++) {
        const index = row * columnCount + col;
        const edge = Math.min(1, (col + 2) / 6, (columnCount - col + 1) / 6);
        const cell = randomCell(index,elapsed);
        const letter = symbols[cell.character];
        const x = 8 + col * 18;
        const y = 10 + row * 18;
        ctx.globalAlpha = edge * cell.opacity * (neighbors[index] ? .22 : .87);
        ctx.fillStyle = background;
        ctx.fillText(letter,x,y);
      }
    }

    drawValueTexture(colors);

    // Use the lower fifth for the city, with cells at half the clock pitch.
    ctx.font = '900 7px Consolas, monospace';
    ctx.strokeStyle = '#27384d';
    ctx.lineWidth = .85;
    for (let row = 0; row < cityRowCount; row++) {
      for (let col = 0; col < cityColumnCount; col++) {
        const index = row * cityColumnCount + col;
        const cityCell = cityForeground[index];
        const x = 8 + col * 6;
        const y = 268 + row * 6;
        const cell = randomCell(index + foreground.length,elapsed);
        const letter = cityCell ? readoutSymbols[cell.character % readoutSymbols.length] : symbols[cell.character];
        const edge = Math.min(1, (col + 3) / 11, (cityColumnCount - col + 2) / 11);
        ctx.globalAlpha = cityCell ? 1 : edge * cell.opacity * (captionNeighbors[index] ? .12 : .62);
        ctx.fillStyle = cityCell ? '#ffffff' : background;
        if (cityCell) {
          ctx.font = '400 6px Galmuri, monospace';
          if (theme === 'light') ctx.strokeText(letter,x,y);
        }
        ctx.fillText(letter,x,y);
        if (cityCell)ctx.font = '900 7px Consolas, monospace';
      }
    }
  }

  function symbolAt(index, sequence) {
    const interval = 1 + index % 3;
    return symbols[(index * 17 + Math.floor((sequence + index % 11) / interval)) % symbols.length];
  }

  function paint(timestamp) {
    firstFrame ??= timestamp;
    const elapsed = (timestamp - firstFrame) / 1000;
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
    const sequence = motion.matches ? 0 : Math.floor(elapsed * 48);
    const changed = updateReadout(now, elapsed);
    if (!resized && !changed && lastSequence === sequence && lastTheme === theme) return;
    lastSequence = sequence;
    lastTheme = theme;
    ctx.setTransform(width / 880, 0, 0, height / 330, 0, 0);
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, 880, 330);
    drawBoard(colors, elapsed * 1000, theme);

    for (const {digit, canvas, context} of levels) {
      context.globalAlpha = 1;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.font = '400 19px Galmuri, monospace';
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
    if (timestamp - lastPaint >= 15) {
      paint(timestamp);
      lastPaint = timestamp;
    }
    if (motion.matches) timer = setTimeout(refresh, 1000);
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
  document.fonts.load('400 17px Galmuri').then(()=>{
    if(!stage.isConnected)return;
    lastContent='';
    lastTheme=undefined;
    refresh();
  }).catch(()=>{});
  size.observe(stage);
  theme.observe(document.documentElement, {attributeFilter:['data-theme']});
  lifecycle.observe(stage.closest('main'), {childList:true});
  refresh();
  readSeoulWeather().then(current => {
    if (!stage.isConnected) return;
    const condition = seoulConditions.find(([codes]) => codes.includes(current.weather_code));
    weather = {...current, condition: condition?.[1]};
    weatherReady = true;
    source.hidden = false;
    source.title = 'Open-Meteo · CC BY 4.0 · ' + (current.time || '').replace('T', ' ');
    refresh();
  }).catch(() => {
    if (!stage.isConnected) return;
    weatherReady = true;
    refresh();
  });
}

const seoulWeatherURL = 'https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.9780&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m&timezone=Asia%2FSeoul&wind_speed_unit=ms';
const seoulConditions = [
  [[0], 'CLEAR'],
  [[1], 'MAINLY CLEAR'],
  [[2], 'PARTLY CLOUDY'],
  [[3], 'OVERCAST'],
  [[45, 48], 'FOG'],
  [[51, 53, 55, 56, 57], 'DRIZZLE'],
  [[61, 63, 65, 66, 67, 80, 81, 82], 'RAIN'],
  [[71, 73, 75, 77, 85, 86], 'SNOW'],
  [[95, 96, 99], 'THUNDERSTORMS'],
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
