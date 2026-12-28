/* Пристань: у каждой темы свой домик, окна загораются по мере изучения слов */
const PAINT = ['#f5b52e', '#d3402b', '#ecd9ab', '#2d6db3', '#2a7a5b', '#f0978a', '#ec7b36', '#a92c49', '#b5d8e6', '#1b777c', '#a9c247', '#7a4775'];
const TINT = ['#fde2a0', '#f9c7b8', '#f6ecd2', '#bfdcf0', '#c3e2cd', '#fbd6cd', '#fbd2ae', '#f1c3cc', '#dff0f6', '#b6dedc', '#e1ecb4', '#e0c9de'];
const DARKTXT = [0, 2, 5, 6, 8, 10]; // на этих красках надписи тёмные
const SHAPE = [[86, 128, 0], [80, 156, 1], [92, 118, 0], [78, 144, 0], [90, 164, 1], [84, 132, 0], [94, 150, 0], [78, 122, 1], [86, 158, 0], [92, 136, 0], [80, 124, 1], [88, 148, 0]];
const LIGHT = i => i === 2 || i === 8;

const SNOW = [11, 0, 1].includes(new Date().getMonth()); // зимой крыши в снегу

function houseShape(i, lit, passed) {
  const [w, h, hip] = SHAPE[i % 12], c = PAINT[i % 12], roof = 34, trim = LIGHT(i) ? '#b9c3c4' : '#fbf7ee';
  const wall = hip ? `M0 0V${-h + roof}L${w * .22} ${-h + 8}H${w * .78}L${w} ${-h + roof}V0Z` : `M0 0V${-h + roof}L${w / 2} ${-h}L${w} ${-h + roof}V0Z`;
  const eave = hip ? `M-4 ${-h + roof + 4}L${w * .22 - 1} ${-h + 5}H${w * .78 + 1}L${w + 4} ${-h + roof + 4}` : `M-4 ${-h + roof + 3}L${w / 2} ${-h - 3}L${w + 4} ${-h + roof + 3}`;
  let s = passed ? `<path class="smoke" d="M${w * .76} ${-h - 4}c-6-8 6-12 0-20s4-10 2-16"/>` : '';
  s += `<rect x="${w * .7}" y="${-h - 2}" width="10" height="26" fill="#6d5a52"/><path d="${wall}" fill="${c}"/>`;
  for (let y = -h + roof + 10; y < -6; y += 9) s += `<path d="M0 ${y}H${w}" stroke="#1f3546" stroke-opacity=".07"/>`;
  s += `<path d="${eave}" fill="none" stroke="#4d5b66" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (SNOW) s += `<path d="${eave}" transform="translate(0 -4)" fill="none" stroke="#fdfefe" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M${w * .7 - 2} ${-h - 2}h14" stroke="#fdfefe" stroke-width="5" stroke-linecap="round"/>`;
  const rows = h > 140 ? 3 : 2, cols = rows === 3 ? 2 : 3, ww = cols === 3 ? 15 : 18, wh = 20;
  const top = -h + roof + 8, step = (h - roof - 34) / rows;
  let k = 0;
  for (let r = rows - 1; r >= 0; r--) for (let cc = 0; cc < cols; cc++) {
    const x = (w - cols * ww) / (cols + 1) * (cc + 1) + cc * ww, y = top + r * step, on = k++ < lit;
    s += `<rect x="${x}" y="${y}" width="${ww}" height="${wh}" rx="1.5" class="${on ? 'win on' : 'win'}" stroke="${trim}" stroke-width="2.4"/><path d="M${x + ww / 2} ${y}v${wh}M${x} ${y + wh / 2}h${ww}" stroke="${trim}" stroke-width="1.4"/>`;
  }
  s += `<rect x="${w / 2 - 8}" y="-25" width="16" height="25" rx="1.5" fill="#3f5665" stroke="${trim}" stroke-width="2"/>`;
  return s;
}
const litOf = t => { const k = knownIn(t); return k === 0 ? 0 : k === t.words.length ? 6 : Math.max(1, Math.floor(k / t.words.length * 6)); };

function houseIcon(t) {
  const [w, h] = SHAPE[t.i % 12];
  return `<svg class="house-ic" viewBox="-6 -204 106 204" aria-hidden="true"><g transform="translate(${(94 - w) / 2} 0)">${houseShape(t.i, litOf(t), bestTest(t.id) >= PASS)}</g></svg>`;
}

/* Фонарь у домика недели горит, если сегодня уже было занятие */
const lantern = (x, y, on) => `<g transform="translate(${x} ${y})" class="lantern${on ? ' on' : ''}" aria-hidden="true">${on ? '<circle class="halo" cy="-79" r="46"/><circle class="halo" cy="-79" r="26"/>' : ''}
  <path d="M0 0V-66M-6 0H6" class="iron"/><path d="M-9 -88L-6 -68H6L9 -88Z" class="glass"/><path d="M-9 -88L-6 -68H6L9 -88M-11 -88H11L0 -97Z" class="iron cap"/></g>`;

/* Вехи: рисунки 80 на 64, те же стоят на пристани */
const MILE = {
  gull: '<g transform="translate(18 12)"><path d="M20 34V44M26 34V44M16 45H31" stroke="#c98a3c" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M2 28Q8 16 24 15Q28 4 37 6Q44 8 42 17Q42 34 24 36Q12 36 2 28Z" fill="#fbfcfc"/><path d="M-2 25Q12 17 28 21Q24 32 12 31Q4 30 -2 25Z" fill="#8fa3ad"/><path d="M42 12L52 15L42 18Z" fill="#dd9a3f"/><circle cx="37" cy="12" r="1.7" fill="#1f3546"/></g>',
  cat: '<g transform="translate(22 8)" fill="#c9783f"><path d="M30 46Q46 48 43 32Q42 26 46 24" fill="none" stroke="#c9783f" stroke-width="5" stroke-linecap="round"/><path d="M8 48Q6 30 14 22H26Q36 32 34 48Z"/><path d="M8 20Q6 10 9 2L15 7H23L29 2Q32 10 30 20Q26 27 19 27Q12 27 8 20Z"/><path d="M13 48V40M22 48V40" stroke="#8d4f26" stroke-width="2" fill="none"/><circle cx="15" cy="15" r="1.7" fill="#1f3546"/><circle cx="24" cy="15" r="1.7" fill="#1f3546"/><path d="M18 19h3" stroke="#1f3546" stroke-width="2" stroke-linecap="round"/><path d="M14 30Q19 40 25 30Z" fill="#fbf1e4"/></g>',
  sail: '<path d="M10 46H70Q66 58 56 58H22Q13 57 10 46Z" fill="#3f5665"/><path d="M10 46H70" stroke="#fbf7ee" stroke-width="3" stroke-linecap="round"/><path d="M39 45V4" stroke="#6d5a52" stroke-width="3"/><path d="M42 6Q62 22 64 40H42Z" fill="#fbf7ee"/><path d="M36 12Q22 26 17 40H36Z" fill="#d8a349"/>',
  light: '<g transform="translate(26 0)"><path d="M6 20H22L26 62H2Z" fill="#fbf7ee"/><path d="M5.2 28H22.8L23.8 38H4.2ZM3.2 48H24.8L25.8 58H2.2Z" fill="#b0483f"/><rect x="7" y="9" width="14" height="11" fill="#ffd27a"/><path d="M4 20H24M9 9V20M14 9V20M19 9V20" stroke="#2f4454" stroke-width="2"/><path d="M5 9L14 1L23 9Z" fill="#2f4454"/></g>',
  flags: '<path d="M2 14Q40 40 78 14" fill="none" stroke="#6d5a52" stroke-width="2"/><path d="M8 18L22 25L12 35Z" fill="#b75c50"/><path d="M25 26L38 27L31 41Z" fill="#d8a349"/><path d="M42 27L55 26L49 41Z" fill="#6793aa"/><path d="M58 25L72 18L68 35Z" fill="#84a27b"/>',
  whale: '<path d="M24 20Q22 10 14 9M24 20Q27 9 35 9" fill="none" stroke="#dcebf1" stroke-width="3" stroke-linecap="round"/><path d="M4 46Q6 24 30 24Q50 25 58 42Q60 30 54 24Q64 25 66 31Q70 25 78 26Q76 36 68 40Q66 52 56 56H14Q4 56 4 46Z" fill="#3b5a6d"/><path d="M5 48Q16 53 34 50Q30 56 14 56Q6 56 5 48Z" fill="#dfe8ea"/><circle cx="18" cy="40" r="2" fill="#fff"/>',
  aurora: '<rect width="80" height="64" rx="6" fill="#1b2c3a"/><path d="M4 40Q18 10 34 26T76 12V26Q58 28 48 40T4 54Z" fill="#74d3a0" opacity=".75"/><path d="M4 30Q22 6 40 16T76 4V12Q58 16 44 26T4 40Z" fill="#8fb7e8" opacity=".55"/><path d="M0 64V54L16 46 30 56 48 44 64 54 80 48V64Z" fill="#0f1c26"/>'
};
const mile = (id, x, y, k, cls = '') => `<g transform="translate(${x} ${y}) scale(${k})" aria-hidden="true"><g class="${cls}">${MILE[id]}</g></g>`;
const AURORA = '<svg class="aurora" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true"><path d="M0 150Q180 20 380 90T760 60T1200 20V90Q980 90 800 130T380 150T0 210Z"/><path d="M0 90Q240 0 460 50T900 20T1200 0V40Q960 50 780 80T420 110T0 150Z"/></svg>';

/* На уровнях выше домиков шесть, между ними растёт и стоит разное */
const SPRUCE = (x, h) => `<g transform="translate(${x} 0)"><path d="M-3 0h6v-12h-6z" fill="#6d5a52"/><path d="M0 ${-h}L${h * .2} ${-h * .62}H${h * .11}L${h * .27} ${-h * .33}H${h * .15}L${h * .33} -9H${-h * .33}L${-h * .15} ${-h * .33}H${-h * .27}L${-h * .11} ${-h * .62}H${-h * .2}Z" fill="#4a7059"/>${SNOW ? `<path d="M0 ${-h}L${h * .13} ${-h * .75}Q0 ${-h * .68} ${-h * .13} ${-h * .75}Z" fill="#fdfefe"/>` : ''}</g>`;
const BIRCH = (x, h) => `<g transform="translate(${x} 0)"><path d="M-3 0L-1.500 ${-h * .8}H1.500L3 0Z" fill="#f4f1e8"/><path d="M-2 -14h3M-1 -30h3M-2 -44h2" stroke="#4d5b66" stroke-width="2"/><ellipse cy="${-h * .72}" rx="${h * .2}" ry="${h * .32}" fill="${SNOW ? '#dfe5e2' : '#9db36b'}"/></g>`;
const BETWEEN = {
  b1: SPRUCE(-22, 92) + SPRUCE(16, 124) + SPRUCE(42, 74),
  b2: `<path d="M-40 0V-32L-4 -62 32 -32V0Z" fill="#a94f47"/><path d="M-22 0V-28H14V0Z" fill="#4d3b38"/><path d="M-22 0L14 -28M14 0L-22 -28" stroke="#fbf7ee" stroke-width="2"/><path d="M-44 -29L-4 -63 36 -29" fill="none" stroke="${SNOW ? '#fdfefe' : '#4d5b66'}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` + SPRUCE(50, 66),
  c1: '<path d="M-54 0Q-44 -30 -18 -30 0 -46 22 -28 46 -24 54 0Z" fill="#8b979c"/><path d="M-54 0Q-44 -30 -18 -30L-6 0Z" fill="#77848b"/>' + `<g transform="translate(4 -34)">${BIRCH(0, 96)}</g>` + BIRCH(-34, 70)
};
function harbour(current) {
  const got = id => S.got.includes(id), H = got('sail') || got('whale') ? 344 : 300, at = []; let mid0 = 600;
  const Y = 206; let x = 26, houses = '', mirror = '', signs = '', boat = '', lamp = '', plants = '';
  const lv = current ? topicById(current).lvl : levelNow(), list = topicsOf(lv), gap = list.length === 12 ? 12.6 : (1200 - 40 - list.reduce((a, t) => a + SHAPE[t.i % 12][0], 0)) / list.length;
  list.forEach(t => {
    at.push(x); const w = SHAPE[t.i % 12][0], mid = x + w / 2, k = knownIn(t), shape = `<g transform="translate(${x} ${Y})">${houseShape(t.i, litOf(t), bestTest(t.id) >= PASS)}</g>`;
    houses += `<a href="#/topics/${t.id}" class="house${t.id === current ? ' now' : ''}" aria-label="${esc(t.ru)}, знаю ${k} из ${t.words.length}"><rect x="${x - 6}" y="20" width="${w + 12}" height="216" fill="transparent"/>${shape}</a>`;
    mirror += shape;
    signs += `<text x="${mid}" y="${Y + 19}" text-anchor="middle" class="sign${t.id === current ? ' now' : ''}">${esc(t.short)}</text>`;
    if (t.id === current) boat = `<g transform="translate(${mid} ${Y + 62})" class="boat-at"><g class="boat"><path d="M-34 0Q-28 16-16 16H18Q30 14 36-3Q0 6-34 0Z" fill="#b75c50"/><path d="M-34 0Q0 9 36-3" fill="none" stroke="#fbf7ee" stroke-width="3" stroke-linecap="round"/><path d="M-6 4L-26 22M-6 4L-10-6" stroke="#6d5a52" stroke-width="3" stroke-linecap="round"/></g></g>`;
    if (t.id === current) mid0 = mid;
    if (t.id === current) lamp = lantern(x + w + 6, Y, litDay(dayKey()));
    if (BETWEEN[lv]) { const g = `<g transform="translate(${x + w + gap / 2 + 8} ${Y})" aria-hidden="true">${BETWEEN[lv]}</g>`; plants += g; mirror += g; }
    x += w + gap;
  });
  let posts = '';
  for (let p = 20 - 78 * 7; p < 1760; p += 78) posts += `<rect x="${p}" y="${Y + 26}" width="8" height="26" class="post"/>`;
  /* Паруснику и киту место там, где не стоит лодка недели; на телефоне пристань листают, поэтому они рядом с домиком недели */
  const near = mid0 < 600 ? 1 : -1, sx = mid0 + near * 130 - 40, wx = mid0 + near * 300 - 40;
  /* Маяк встаёт за самым низким домом, иначе его не видно */
  const low = list.length === 12 ? null : list.map((t, k) => [SHAPE[t.i % 12], at[k], t.id]).filter(s => s[2] !== current).sort((a, b) => a[0][1] - b[0][1])[0];
  const back = !got('light') ? '' : low ? mile('light', low[1] + low[0][0] / 2 - 54, Y - low[0][1] - 60, 1.35, 'beacon') : mile('light', at[at.length - 2] + 4, Y - 200, 1.35, 'beacon');
  const front = (got('gull') ? mile('gull', at[1] + 16, Y - 156 + 8 - 38, .66) : '') + (got('cat') ? mile('cat', at[current ? topicById(current).k : 2] - 27, Y - 33, .58) : '');
  const sea = (got('flags') ? Array.from({ length: 29 }, (_, k) => mile('flags', (k - 7) * 80, Y + 14, 1)).join('') : '') + (got('sail') ? mile('sail', sx, Y + 58, 1.05, 'boat') : '') + (got('whale') ? mile('whale', wx, Y + 66, .95, 'boat slow') : '');
  return `<svg class="harbour" viewBox="0 0 1200 ${H}" role="group" aria-label="Домики тем, уровень ${stepById(lv).name}">
    ${back}${plants}${houses}${front}
    <g transform="translate(0 ${2 * Y + 52}) scale(1 -1)" class="mirror" aria-hidden="true">${mirror}</g>
    ${posts}<rect x="-2000" y="${Y}" width="5200" height="27" class="pier"/>${signs}${lamp}${sea}${boat}</svg>`;
}
const HILLS = `<svg class="hills" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true"><path class="h1" d="M0 170L90 110 170 140 300 40 400 110 480 80 610 150 720 60 830 120 930 70 1060 140 1200 60V260H0Z"/><path class="cap" d="M300 40L345 71 322 68 300 82 282 66 258 72ZM720 60L755 79 736 78 722 92 706 78 686 88ZM930 70L962 87 944 88 930 98 912 86 896 91Z"/><path class="h2" d="M0 210L140 160 260 190 420 130 560 190 700 165 860 200 1000 140 1200 195V260H0Z"/></svg>`;
