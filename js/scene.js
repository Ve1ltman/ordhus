/* Пристань: у каждой темы свой домик, окна загораются по мере изучения слов */
const PAINT = ['#d8a349', '#b75c50', '#efe6d3', '#6793aa', '#84a27b', '#d08f72', '#c9b27c', '#a5545a', '#dfe5e2', '#4f7f8c', '#94a765', '#c97f5b'];
const SHAPE = [[86, 128, 0], [80, 156, 1], [92, 118, 0], [78, 144, 0], [90, 164, 1], [84, 132, 0], [94, 150, 0], [78, 122, 1], [86, 158, 0], [92, 136, 0], [80, 124, 1], [88, 148, 0]];
const LIGHT = i => i === 2 || i === 8;

function houseShape(i, lit, passed) {
  const [w, h, hip] = SHAPE[i % 12], c = PAINT[i % 12], roof = 34, trim = LIGHT(i) ? '#b9c3c4' : '#fbf7ee';
  const wall = hip ? `M0 0V${-h + roof}L${w * .22} ${-h + 8}H${w * .78}L${w} ${-h + roof}V0Z` : `M0 0V${-h + roof}L${w / 2} ${-h}L${w} ${-h + roof}V0Z`;
  const eave = hip ? `M-4 ${-h + roof + 4}L${w * .22 - 1} ${-h + 5}H${w * .78 + 1}L${w + 4} ${-h + roof + 4}` : `M-4 ${-h + roof + 3}L${w / 2} ${-h - 3}L${w + 4} ${-h + roof + 3}`;
  let s = passed ? `<path class="smoke" d="M${w * .76} ${-h - 4}c-6-8 6-12 0-20s4-10 2-16"/>` : '';
  s += `<rect x="${w * .7}" y="${-h - 2}" width="10" height="26" fill="#6d5a52"/><path d="${wall}" fill="${c}"/>`;
  for (let y = -h + roof + 10; y < -6; y += 9) s += `<path d="M0 ${y}H${w}" stroke="#1f3546" stroke-opacity=".07"/>`;
  s += `<path d="${eave}" fill="none" stroke="#4d5b66" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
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

function harbour(current) {
  const Y = 206; let x = 26, houses = '', mirror = '', signs = '', boat = '', lamp = '';
  TOPICS.forEach(t => {
    const w = SHAPE[t.i][0], mid = x + w / 2, k = knownIn(t), shape = `<g transform="translate(${x} ${Y})">${houseShape(t.i, litOf(t), bestTest(t.id) >= PASS)}</g>`;
    houses += `<a href="#/topics/${t.id}" class="house${t.id === current ? ' now' : ''}" aria-label="${esc(t.ru)}, знаю ${k} из ${t.words.length}"><rect x="${x - 6}" y="20" width="${w + 12}" height="216" fill="transparent"/>${shape}</a>`;
    mirror += shape;
    signs += `<text x="${mid}" y="${Y + 19}" text-anchor="middle" class="sign${t.id === current ? ' now' : ''}">${esc(t.short)}</text>`;
    if (t.id === current) boat = `<g transform="translate(${mid} ${Y + 62})" class="boat-at"><g class="boat"><path d="M-34 0Q-28 16-16 16H18Q30 14 36-3Q0 6-34 0Z" fill="#b75c50"/><path d="M-34 0Q0 9 36-3" fill="none" stroke="#fbf7ee" stroke-width="3" stroke-linecap="round"/><path d="M-6 4L-26 22M-6 4L-10-6" stroke="#6d5a52" stroke-width="3" stroke-linecap="round"/></g></g>`;
    if (t.id === current) lamp = lantern(x + w + 6, Y, litDay(dayKey()));
    x += w + 12.6;
  });
  let posts = '';
  for (let p = 20; p < 1210; p += 78) posts += `<rect x="${p}" y="${Y + 26}" width="8" height="26" class="post"/>`;
  return `<svg class="harbour" viewBox="0 0 1200 300" role="group" aria-label="Домики тем">
    ${houses}
    <g transform="translate(0 ${2 * Y + 52}) scale(1 -1)" class="mirror" aria-hidden="true">${mirror}</g>
    ${posts}<rect x="-2000" y="${Y}" width="5200" height="27" class="pier"/>${signs}${lamp}${boat}</svg>`;
}
const HILLS = `<svg class="hills" viewBox="0 0 1200 260" preserveAspectRatio="none" aria-hidden="true"><path class="h1" d="M0 170L90 110 170 140 300 40 400 110 480 80 610 150 720 60 830 120 930 70 1060 140 1200 60V260H0Z"/><path class="h2" d="M0 210L140 160 260 190 420 130 560 190 700 165 860 200 1000 140 1200 195V260H0Z"/></svg>`;
