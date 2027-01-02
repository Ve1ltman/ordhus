/* Ещё задания: числа, часы, даты, диктант, разговоры, игра на скорость и вопросы к прочитанному.
   Первые пять это виды упражнений из js/drill.js: EXTRA собирает вопросы, EXTRA_VIEW рисует экран */
Object.assign(DRILL, {
  num: ['Числа и цены', 'Прочитать, написать, понять на слух'],
  clock: ['Который час', 'Kvart over, halv tre и остальное'],
  date: ['Дни и даты', 'Дни недели, месяцы, завтра и вчера'],
  dikt: ['Диктант', 'Услышать и записать'],
  dia: ['Разговор', 'Собеседник говорит, ты выбираешь ответ']
});
const ONES = ['null', 'en', 'to', 'tre', 'fire', 'fem', 'seks', 'sju', 'åtte', 'ni', 'ti', 'elleve', 'tolv', 'tretten', 'fjorten', 'femten', 'seksten', 'sytten', 'atten', 'nitten'];
const TENS = ['', '', 'tjue', 'tretti', 'førti', 'femti', 'seksti', 'sytti', 'åtti', 'nitti'];
const numNo = n => n < 20 ? ONES[n] : n < 100 ? TENS[n / 10 | 0] + (n % 10 ? ONES[n % 10] : '') : n < 1000 ? (n < 200 ? '' : ONES[n / 100 | 0] + ' ') + 'hundre' + (n % 100 ? ' og ' + numNo(n % 100) : '')
  : (n < 2000 ? '' : numNo(n / 1000 | 0) + ' ') + 'tusen' + (n % 1000 ? (n % 1000 < 100 ? ' og ' : ' ') + numNo(n % 1000) : '');
const digits = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
/* syv, tyve, tredve и ett hundre тоже верны, пробелы и дефисы не важны */
const numKey = s => norm(s).replace(/é/g, 'e').replace(/syv/g, 'sju').replace(/tyve/g, 'tjue').replace(/tredve/g, 'tretti').replace(/\bett? (?=hundre|tusen)/g, '').replace(/[\s-]/g, '').replace(/(?<=ti|tjue)ett$/, 'en');
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
/* Похожие числа: 13 и 30, 24 и 42, соседние десятки */
function nearNums(n) {
  const a = n % 10, b = n / 10 | 0, step = n >= 1000 ? [100, 1000] : n >= 100 ? [10, 100] : [1, 10];
  const sly = n > 12 && n < 20 ? [a * 10] : n >= 30 && n < 100 && !a ? [10 + b] : n > 20 && n < 100 && a && a !== b ? [a * 10 + b] : n >= 100 ? [Math.floor(n / 100) * 100 + (n % 100 > 12 && n % 10 ? (n % 10) * 10 + (n % 100 / 10 | 0) : n % 100 + 7)] : [];
  return [...new Set([...sly, ...shuffle([n + step[0], n - step[0], n + step[1], n - step[1], n + 2 * step[0], n + 2 * step[1]])])].filter(x => x > 0 && x !== n && (n < 1000 || x < 10000)).slice(0, 3);
}
const numNote = n => n > 12 && n < 20 ? 'От 13 до 19 числа кончаются на -ten, а десятки на -ti: tretten 13, tretti 30.' : n >= 20 && n < 100 ? n % 10 ? 'Сначала десятки, потом единицы, слитно.' : 'Десятки кончаются на -ti, только 20 это tjue.' : n >= 1000 ? 'Перед последней частью меньше ста ставят og.' : n > 100 ? 'После сотни ставят og, десятки и единицы пишут слитно.' : '';
Q.num = o => ({ k: 'num', ...o, opts: o.opts && shuffle(o.opts) });
const byNum = {
  word: n => Q.num({ show: digits(n), a: numNo(n), no: numNo(n), opts: [n, ...nearNums(n)].map(numNo), nb: 1, note: numNote(n), ru: digits(n) }),
  digit: n => Q.num({ show: numNo(n), showNb: 1, a: digits(n), no: numNo(n), opts: [n, ...nearNums(n)].map(digits), note: numNote(n), ru: digits(n) }),
  price: n => Q.num({ ask: 'Сколько это стоит?', show: digits(n) + ' kr', a: numNo(n) + ' kroner', no: numNo(n) + ' kroner', opts: [n, ...nearNums(n)].map(x => numNo(x) + ' kroner'), nb: 1, note: numNote(n), ru: digits(n) + ' крон' }),
  hear: n => Q.num({ ask: 'Какое число прозвучало?', hear: numNo(n), a: digits(n), no: numNo(n), opts: [n, ...nearNums(n)].map(digits), note: numNote(n), ru: digits(n) }),
  type: n => Q.num({ ask: 'Напиши число словами', show: digits(n), a: numNo(n), no: numNo(n), note: numNote(n), ru: digits(n) })
};

/* ---------- часы ---------- */
const HOURS = ['', 'ett', ...ONES.slice(2, 13)], HOUR_GEN = ['', 'первого', 'второго', 'третьего', 'четвёртого', 'пятого', 'шестого', 'седьмого', 'восьмого', 'девятого', 'десятого', 'одиннадцатого', 'двенадцатого'];
const HOUR_RU = ['', 'час', 'два', 'три', 'четыре', 'пять', 'шесть', 'семь', 'восемь', 'девять', 'десять', 'одиннадцать', 'двенадцать'], MIN_RU = { 5: 'пять минут', 10: 'десять минут', 15: 'четверть', 20: 'двадцать минут', 25: 'двадцать пять минут', 35: 'без двадцати пяти', 40: 'без двадцати', 45: 'без четверти', 50: 'без десяти', 55: 'без пяти' };
const CLOCK_NO = { 0: '', 5: 'fem over ', 10: 'ti over ', 15: 'kvart over ', 20: 'ti på halv ', 25: 'fem på halv ', 30: 'halv ', 35: 'fem over halv ', 40: 'ti over halv ', 45: 'kvart på ', 50: 'ti på ', 55: 'fem på ' };
const clockNo = (h, m) => CLOCK_NO[m] + HOURS[m > 15 ? h % 12 + 1 : h], clockNum = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
const clockRu = (h, m) => { const n = h % 12 + 1; return !m ? (h === 1 ? 'час ровно' : `${HOUR_RU[h]} ровно`) : m === 30 ? `половина ${HOUR_GEN[n]}` : m < 30 ? `${MIN_RU[m]} ${HOUR_GEN[n]}` : `${MIN_RU[m]} ${HOUR_RU[n]}`; };
const clockNote = (h, m) => `${clockRu(h, m).replace(/^./, c => c.toUpperCase())}. ` + (!m ? 'Klokka er и число.' : m === 30 ? 'Как и по-русски, называют следующий час.' : m === 15 || m === 45 ? 'Kvart это четверть, over значит после, på до.' : m > 15 && m < 45 ? `Рядом с половиной считают от неё: ${m < 30 ? 'på halv до половины' : 'over halv после половины'}.` : 'Over: столько прошло, på: столько осталось.');
function nearClock(h, m) {
  const a = clockNo(h, m), n = h % 12 + 1, p = (h + 10) % 12 + 1, out = [];
  for (const [x, y] of [m === 30 ? [p, 30] : [h, (60 - m) % 60], ...shuffle([[n, m], [p, m], [h, 30], [h, (m + 15) % 60], [h, (m + 45) % 60]])]) { const s = clockNo(x, y); if (s !== a && !out.some(o => clockNo(...o) === s) && out.length < 3) out.push([x, y]); }
  return out;
}
const byClock = {
  face: (h, m) => Q.num({ ask: 'Который час?', clock: [h, m], a: clockNo(h, m), no: 'Klokka er ' + clockNo(h, m), opts: [[h, m], ...nearClock(h, m)].map(x => clockNo(...x)), nb: 1, note: clockNote(h, m), ru: clockNum(h, m) }),
  read: (h, m) => Q.num({ ask: 'Какое это время?', show: clockNo(h, m), showNb: 1, a: clockNum(h, m), no: 'Klokka er ' + clockNo(h, m), opts: [[h, m], ...nearClock(h, m)].map(x => clockNum(...x)), note: clockNote(h, m), ru: clockNum(h, m) }),
  day: (h, m) => Q.num({ ask: 'Как это скажут в разговоре?', show: clockNum(h + 12, m), a: clockNo(h, m), no: 'Klokka er ' + clockNo(h, m), opts: [[h, m], ...nearClock(h, m)].map(x => clockNo(...x)), nb: 1, note: `После полудня в разговоре считают заново: ${clockNum(h + 12, m)} это ${clockNum(h, m)}. ${clockNote(h, m)}`, ru: clockNum(h + 12, m) })
};
function clockFace(h, m) {
  const at = (deg, q) => [50 + q * Math.sin(deg * Math.PI / 180), 50 - q * Math.cos(deg * Math.PI / 180)].map(v => v.toFixed(1)).join(' '), hand = (deg, q, w, f) => `<path d="M${at(deg + 180, 7)}L${at(deg, q)}" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
  return `<svg class="clockface" viewBox="0 0 100 100" role="img" aria-label="Часы показывают ${clockNum(h, m)}"><circle cx="50" cy="50" r="48" fill="${RED}"/><circle cx="50" cy="50" r="41" fill="${PAPER}"/>${Array.from({ length: 60 }, (_, i) => i % 5 ? '' : `<path d="M${at(i * 6, 39)}L${at(i * 6, i % 15 ? 36 : 34)}" stroke="${INK}" stroke-width="${i % 15 ? 1.6 : 2.6}"/>`).join('')}${Array.from({ length: 12 }, (_, i) => { const [x, y] = at((i + 1) * 30, 28.5).split(' '); return `<text x="${x}" y="${+y + 3.1}" text-anchor="middle" font-size="8.6" fill="${INK}">${i + 1}</text>`; }).join('')}${hand((h % 12 + m / 60) * 30, 19, 5, INK)}${hand(m * 6, 32, 3.2, SEA)}<circle cx="50" cy="50" r="3.6" fill="${RED}"/></svg>`;
}

/* ---------- дни и даты ---------- */
const DAYS = [['mandag', 'понедельник'], ['tirsdag', 'вторник'], ['onsdag', 'среда'], ['torsdag', 'четверг'], ['fredag', 'пятница'], ['lørdag', 'суббота'], ['søndag', 'воскресенье']];
const MONTHS = [['januar', 'январь', 'января'], ['februar', 'февраль', 'февраля'], ['mars', 'март', 'марта'], ['april', 'апрель', 'апреля'], ['mai', 'май', 'мая'], ['juni', 'июнь', 'июня'], ['juli', 'июль', 'июля'], ['august', 'август', 'августа'], ['september', 'сентябрь', 'сентября'], ['oktober', 'октябрь', 'октября'], ['november', 'ноябрь', 'ноября'], ['desember', 'декабрь', 'декабря']];
const ORD = ['', 'første', 'andre', 'tredje', 'fjerde', 'femte', 'sjette', 'sjuende', 'åttende', 'niende', 'tiende', 'ellevte', 'tolvte', 'trettende', 'fjortende', 'femtende', 'sekstende', 'syttende', 'attende', 'nittende', 'tjuende'], ordNo = n => ORD[n] || (n === 30 ? 'trettiende' : (n < 30 ? 'tjue' : 'tretti') + ORD[n % 10]);
const WHEN = [['i dag', 'сегодня'], ['i morgen', 'завтра'], ['i overmorgen', 'послезавтра'], ['i går', 'вчера'], ['i forgårs', 'позавчера'], ['i kveld', 'сегодня вечером'], ['i morgen tidlig', 'завтра утром'], ['i fjor', 'в прошлом году'], ['neste uke', 'на следующей неделе'], ['forrige uke', 'на прошлой неделе']];
const WHEN_ASK = [['Vi sees ___ mandag.', 'på', ['i', 'om'], 'О дне недели говорят på: på mandag.'], ['Jeg har bursdag ___ mai.', 'i', ['på', 'om'], 'О месяце говорят i: i mai.'], ['Vi flyttet hit ___ 2019.', 'i', ['på', 'om'], 'О годе говорят i: i 2019.'], ['Jeg går på ski ___ vinteren.', 'om', ['i', 'av'], 'Каждую зиму: om vinteren.'], ['Jeg trener ___ lørdager.', 'på', ['i', 'av'], 'Каждую субботу: på lørdager.'], ['Filmen begynner ___ åtte.', 'klokka', ['i', 'på'], 'О времени говорят klokka, предлог не нужен.']];
const few = (list, n, but) => shuffle(list.filter(x => x !== but)).slice(0, n);
const byDate = {
  name: (list, x) => Q.num({ show: x[1], a: x[0], no: x[0], opts: [x, ...few(list, 3, x)].map(y => y[0]), nb: 1, note: list === WHEN ? '' : 'Дни недели и месяцы пишут со строчной буквы.', ru: x[1] }),
  next: (i, up) => Q.num({ ask: `Какой день идёт ${up ? 'после' : 'перед'}?`, show: DAYS[i][0], showNb: 1, a: DAYS[(i + (up ? 1 : 6)) % 7][0], no: DAYS[(i + (up ? 1 : 6)) % 7][0], opts: [DAYS[(i + 1) % 7], DAYS[(i + 6) % 7], DAYS[(i + 2) % 7], DAYS[(i + 4) % 7]].map(y => y[0]), nb: 1, note: `${DAYS[i][0]}: ${DAYS[i][1]}, ${DAYS[(i + (up ? 1 : 6)) % 7][0]}: ${DAYS[(i + (up ? 1 : 6)) % 7][1]}.`, ru: DAYS[(i + (up ? 1 : 6)) % 7][1] }),
  day: (d, m) => { const M = MONTHS[m], full = 'den ' + ordNo(d) + ' ' + M[0], o = few(nearNums(d).filter(x => x < 32).concat(d > 1 ? d - 1 : 9, d < 31 ? d + 1 : 8), 1, d)[0]; return Q.num({ ask: 'Как назвать эту дату?', show: `${d} ${M[2]}`, a: full, no: full, opts: [full, `den ${numNo(d)} ${M[0]}`, `den ${ordNo(o)} ${M[0]}`, `den ${ordNo(d)} ${few(MONTHS, 1, M)[0][0]}`], nb: 1, note: `Дату называют порядковым числом: ${ordNo(d)}. Цифрами пишут с точкой: ${d}. ${M[0]}.`, ru: `${d} ${M[2]}` }); },
  prep: q => Q.num({ ask: 'Что поставить в пропуск?', gap: q[0], a: q[1], no: q[0].replace('___', q[1]), opts: [q[1], ...q[2]], nb: 1, note: q[3], ru: q[3] })
};

/* ---------- диктант ---------- */
const dictWords = t => t.words.filter(w => canSay(w.no) && w.pos !== 'f'), dictLines = t => voice && canSay(t.words[0].ex) ? sentencesOf(t.words).filter(s => tokensOf(s.no).length <= 6) : [];
Q.dikt = (x, o) => x.base ? { k: 'dikt', w: x, no: x.no, ru: x.ru, a: x.no, ...o } : { k: 'dikt', no: x.no, ru: x.ru, topic: x.topic, a: x.no, ...o };
const diktOk = (it, v) => it.w ? [it.w.no, it.w.base].some(x => norm(x) === norm(v)) : norm(it.no) === norm(v);

/* ---------- разговор ---------- */
function talkItems(id) {
  const d = TALKS[id], out = []; let before = []; if (!d) return out;
  d.lines.forEach(l => { if (!l.me) return before.push({ no: l.no, ru: l.ru }); out.push({ k: 'dia', topic: id, before, a: l.no, no: l.no, ru: l.ru, opts: shuffle([l.no, ...l.wrong]), note: l.note }); before = []; });
  if (out.length) out[out.length - 1].after = before;
  return out;
}
/* Длинный разговор на низком экране: подводим к вариантам ответа или к последней реплике */
function seeChat() {
  const b = $('.k-dia .choices, .k-dia .said') || $('.k-dia .msg:last-child'), d = $('.xdock'); if (!b) return;
  const q = d.getBoundingClientRect(), r = b.getBoundingClientRect(), over = r.bottom - (q.left < r.right && q.top > innerHeight / 3 ? Math.min(q.top, innerHeight) : innerHeight); if (over > 0) scrollBy(0, over + 10);
}
const talkDone = id => { const r = S.talks[id]; return !!r && r.s >= r.n; };
function bubbles(list, d, tr) { return list.map(l => `<div class="msg${l.me ? ' mine' : ''}"><span class="sr">${l.me ? 'Ты' : esc(d.who)}: </span>${l.me ? '' : `<span class="pic" style="--tt:${TINT[topicById(d.id).i % 12]}">${art(d.pic)}</span>`}<div><p lang="nb">${esc(l.no)}</p>${tr ? `<p class="muted">${esc(l.ru)}</p>` : ''}</div>${l.me ? '' : sayBtn(l.no)}</div>`).join(''); }
const allLines = items => items.filter(q => q.k === 'dia' && !q.re).flatMap(q => [...q.before, { me: true, no: q.a, ru: q.ru }, ...(q.after || [])]);

const EXTRA = {
  num() { const teen = () => rnd(13, 19), ten = () => rnd(2, 9) * 10, two = () => rnd(2, 9) * 10 + rnd(1, 9), hun = () => rnd(1, 9) * 100 + rnd(1, 99), ear = voice && canSay('tjuefire');
    const first = [byNum.word(rnd(2, 12)), byNum.word(teen()), byNum.digit(ten()), byNum.word(two()), byNum.digit(two())], then = [byNum.type(two()), byNum.price(rnd(2, 9) * 100 + 49 + rnd(0, 5) * 10), byNum.digit(hun()), byNum.type(teen()), byNum.price(rnd(21, 99)), ...(ear ? [byNum.hear(two()), byNum.hear(teen())] : [byNum.word(hun())])];
    return { items: [...first, ...shuffle(then), byNum.digit(rnd(1, 9) * 1000 + rnd(1, 9) * 100 + rnd(13, 99))], sub: '' }; },
  clock() { const h = shuffle(HOURS.map((_, i) => i).slice(1)), easy = shuffle([0, 15, 30, 45]), rest = shuffle([5, 10, 20, 25, 35, 40, 50, 55]);
    return { items: [...easy.map((m, i) => byClock.face(h[i], m)), byClock.read(h[4], 30), ...shuffle([...rest.slice(0, 4).map((m, i) => byClock.face(h[5 + i], m)), byClock.read(h[9], rest[4]), byClock.read(h[10], rest[5])]), byClock.day(h[11] > 11 ? 3 : h[11], 30)], sub: '' }; },
  date() { const d = shuffle(DAYS), w = shuffle(WHEN), m = shuffle(MONTHS), p = shuffle(WHEN_ASK), i = rnd(0, 6);
    return { items: [byDate.name(DAYS, d[0]), byDate.name(DAYS, d[1]), byDate.name(WHEN, w[0]), byDate.next(i, true), byDate.name(MONTHS, m[0]), byDate.name(WHEN, w[1]), byDate.day(rnd(1, 12), rnd(0, 11)), byDate.prep(p[0]), byDate.next((i + 3) % 7, false), byDate.day(rnd(13, 31), [0, 2, 4, 6, 7, 9, 11][rnd(0, 6)]), byDate.prep(p[1]), byDate.name(WHEN, w[2])], sub: '' }; },
  dikt(t) { const s = shuffle(dictLines(t)).slice(0, 4), w = shuffle(dictWords(t)).slice(0, 10 - s.length); return { items: [...w, ...s].map(x => Q.dikt(x)) }; },
  dia(t) { return { items: talkItems(t.id), topic: t.id }; }
};
EMPTY.dikt = EMPTY.listen;
const EXTRA_VIEW = {
  num(it, opts, input) {
    const show = it.clock ? clockFace(...it.clock) : it.hear ? `<button class="loud" data-act="xhear">${ic('say')}Прослушать ещё раз</button>` : it.gap ? `<p class="sentence" lang="nb">${esc(it.gap).replace('___', `<span class="blank">${it.done ? esc(it.a) : ''}</span>`)}</p>` : `<p class="big${it.showNb ? '' : ' ru'}"${it.showNb ? ' lang="nb"' : ''}>${esc(it.show)}</p>`;
    return { ask: it.ask || (it.showNb ? 'Какое это число?' : 'Как это по-норвежски?'), body: show + (it.opts ? opts(it.nb) : input('')) };
  },
  dikt(it, opts, input) { return { ask: it.w ? `Запиши слово (${POS[it.w.pos]})` : 'Запиши предложение', body: `<button class="loud" data-act="xhear">${ic('say')}Прослушать ещё раз</button><div class="gapped">${input(it.w ? '' : 'Точка и большие буквы не важны.')}</div>` }; },
  dia(it, opts) {
    const d = TALKS[it.topic], i = X.items.findIndex(q => q.a === it.a), past = [...allLines(X.items.slice(0, i)), ...it.before], cut = X.open || past.length <= 3 ? 0 : past.length - 3;
    const list = [...past.slice(cut), ...(it.done ? [{ me: true, no: it.a, ru: it.ru }, ...(it.after || [])] : [])];
    return { ask: it.done ? esc(d.ru) : list.length ? 'Что ответишь?' : 'Начни разговор. Что скажешь?', body: `${i ? '' : `<p class="muted">${esc(d.about)}</p>`}<div class="chat">${cut ? '<button class="link" data-act="xolder">Показать начало разговора</button>' : ''}${bubbles(list, d, X.tr || it.done)}</div>${!it.done ? opts(1) : it.ok || it.ans == null ? '' : `<p class="said">Твой ответ: <s lang="nb">${esc(it.ans)}</s></p>`}${it.done || !list.length ? '' : `<button class="link trbtn" data-act="xtr">${X.tr ? 'Скрыть' : 'Показать'} перевод</button>`}` };
  }
};
const extraOk = (it, v) => it.k === 'dikt' ? diktOk(it, v) : it.opts ? v === it.a : numKey(v) === numKey(it.a);
/* Что звучит, когда задание открылось. В разговоре реплику собеседника читаем, только если включено чтение вслух */
const heardOf = it => it.k === 'dikt' ? it.no : it.hear || (it.k === 'dia' && S.opt.auto && it.before.length ? it.before[it.before.length - 1].no : '');
/* Пояснение под ответом */
const extraNote = it => it.k === 'dia' ? esc(it.note) : it.k === 'dikt' ? `${esc(it.ru)}${it.w?.ex ? `. <span lang="nb">${esc(it.w.ex)}</span>` : ''}` : esc(it.note || '') + (it.ok ? '' : ' <a href="#/grammar/tall">Правило</a>');
/* Весь разговор после последнего ответа: можно перечитать и послушать */
const talkAll = x => x.kind !== 'dia' || !TALKS[x.topic] ? '' : `<h2 class="gapped">Весь разговор</h2><div class="chat whole">${bubbles(allLines(x.items), TALKS[x.topic], true)}</div>`;
Object.assign(DRILL_ACT, {
  xhear() { const it = X.items[X.i]; speak(it.hear || it.no); $('#xfield')?.focus({ preventScroll: true }); },
  xtr() { X.tr = !X.tr; render(); }, xolder() { X.open = true; render(); }
});

/* ---------- верно или неверно: вопросы к прочитанному тексту ---------- */
const claimsOf = (t, i) => (CLAIMS[t.id]?.[i] || []).map(s => { const [no, key] = s.slice(1).split('|'); return { no, ok: s[0] === '+', key }; });
function vClaims() {
  const list = claimsOf(E.t, E.i); if (!list.length) return ''; E.cl ||= list.map(() => null);
  const ss = sentences(E.x.tokens).map(plain).map(s => s.trim()), n = E.cl.filter((v, i) => v === list[i].ok).length, left = E.cl.some(v => v === null);
  return `<section class="claims"><h2>Понят ли текст?</h2><p class="muted">${left ? `Реши, верно утверждение или нет.${list.some(c => /^Jeg-personen/.test(c.no)) ? ' <span class="nb" lang="nb">Jeg-personen</span> это рассказчик.' : ''}` : `Верно ${n} из ${list.length}.`}</p><ol>${list.map((c, i) => { const v = E.cl[i], done = v !== null, ok = v === c.ok, from = ss.find(s => s.includes(c.key)) || '';
    return `<li${done ? ` class="${ok ? 'yes' : 'nope'}"` : ''}><p lang="nb">${esc(c.no)}</p>${done ? `<p class="why" role="status">${ic(ok ? 'ok' : 'no')}<span><b>${ok ? 'Да' : 'Нет'}, это ${c.ok ? 'верно' : 'неверно'}.</b> <span lang="nb">${esc(balance(from))}</span></span></p>` : `<div class="row"><button class="btn quiet" data-act="claim" data-v="${i}1">Верно</button><button class="btn quiet" data-act="claim" data-v="${i}0">Неверно</button></div>`}</li>`; }).join('')}</ol></section>`;
}

/* ---------- минута на скорость ---------- */
let K = null, tick = 0; // K: { ms, n, ok, bad, cur, last, pool, over, best, was, fresh }
const QUICK_MS = 60000, QUICK_FINE = 3000;
const quickPool = () => { const k = WORDS.filter(w => known(w) && w.topic !== 'mine'); return k.length >= 20 ? k : topicNow().words; };
function quickNext() {
  if (!K.bag?.length) K.bag = shuffle(K.pool); const w = K.bag.pop(), ok = Math.random() < .5; K.cur = { w, ok, ru: ok ? w.ru : others(w, 1)[0].ru }; }
function quickStop() { clearInterval(tick); tick = 0; }
function quickStart() {
  quickStop(); hush(); K = { ms: QUICK_MS, n: 0, ok: 0, bad: [], pool: quickPool(), was: litDay(dayKey()), at: Date.now() }; quickNext(); render(true);
  let t = Date.now();
  tick = setInterval(() => { // вкладку свернули: часы стоят
    const now = Date.now(), d = Math.min(400, now - t); t = now; if (R[0] !== 'quick' || !K || K.over) return quickStop(); if (document.visibilityState === 'hidden') return;
    K.ms -= d; if (K.ms <= 0) return quickEnd(); const b = $('.quick .bar i'); if (b) { b.style.width = K.ms / QUICK_MS * 100 + '%'; $('.quick .xnum').textContent = Math.ceil(K.ms / 1000) + ' с'; } }, 100);
}
function quickEnd() {
  quickStop(); K.over = true; K.at = Date.now(); K.fresh = K.ok > S.best && K.ok > 0; K.prev = S.best; if (K.fresh) S.best = K.ok; if (K.ok) logDay('c', topicNow().id, K.ok); save(); render(true); say(`Время вышло. Верно ${K.ok}.`);
}
function quickAnswer(yes) {
  if (!K || K.over || Date.now() - K.at < 250) return; K.at = Date.now(); const { w, ok } = K.cur, right = yes === ok; K.n++; K.last = { w, right };
  if (right) K.ok++; else { K.ms -= QUICK_FINE; if (!K.bad.includes(w)) K.bad.push(w); } react(right);
  if (K.ms <= 0) return quickEnd(); quickNext(); render(); }
function vQuick() {
  const head = bar => `<div class="xhead"><a class="xclose" href="#/learn" aria-label="Закончить и выйти">${ic('no')}</a>${bar || '<h1>Минута на скорость</h1>'}</div>`;
  if (!K) { const own = quickPool(), mine = WORDS.filter(w => known(w) && w.topic !== 'mine').length >= 20; return `<div class="wrap narrow drill quick">${head()}<div class="finish plain">${art('stoppeklokke', 'emptypic')}<h2>Верный ли это перевод?</h2><p>На экране слово и перевод. Ответь «верно» или «неверно» как можно больше раз за 60 секунд. Ошибка отнимает три секунды.</p><p class="muted">${mine ? `Играем словами, которые ты знаешь: ${own.length}.` : `Играем словами темы «${esc(topicNow().ru)}».`} ${S.best ? `Твой рекорд: ${S.best}.` : ''}</p><div class="row mid"><button class="btn" data-act="qstart">Начать</button></div></div></div>`; }
  if (K.over) { const lit = litDay(dayKey()), cheer = (K.fresh || (lit && !K.was)) && once(K); return `<div class="wrap narrow drill quick"><div class="finish">${cheer ? confetti() : ''}${endLamp(lit, cheer && !K.was)}<h1>${K.fresh && K.prev ? 'Новый рекорд' : 'Время вышло'}</h1><p>${lit ? K.was ? 'Фонарь сегодня уже горит.' : 'Фонарь на сегодня зажжён.' : `До фонаря осталось ${tasksOf(Math.max(1, goalOf(S.days[dayKey()]) - (S.days[dayKey()]?.c || 0)))}.`}</p>${nums([[K.ok, plural(K.ok, 'верный ответ', 'верных ответа', 'верных ответов').replace(/^\d+ /, '')], [K.n - K.ok, plural(K.n - K.ok, 'ошибка', 'ошибки', 'ошибок').replace(/^\d+ /, '')], [S.best, 'рекорд']])}<div class="row mid"><button class="btn" data-act="qstart">Ещё минуту</button><a class="btn quiet" href="#/learn">К занятиям</a></div></div>
    ${K.bad.length ? `<h2 class="gapped">Стоит повторить</h2><ul class="errors">${K.bad.map(w => `<li><p><b lang="nb">${esc(w.no)}</b> ${sayBtn(w.no)}</p><p class="muted">${esc(w.ru)}</p></li>`).join('')}</ul>` : ''}</div>`; }
  const { w, ru } = K.cur, l = K.last;
  return `<div class="wrap narrow drill quick">${head(`<div class="bar" aria-hidden="true"><i style="width:${K.ms / QUICK_MS * 100}%"></i></div><span class="xnum">${Math.ceil(K.ms / 1000)} с</span>`)}
    <section class="question"><h1 tabindex="-1">Это верный перевод?</h1><p class="big" lang="nb">${noHtml(w)}</p><p class="big ru">${esc(ru)}</p><p class="qlast${l ? l.right ? ' yes' : ' nope' : ''}">${l ? `${ic(l.right ? 'ok' : 'no')}<span><b lang="nb">${esc(l.w.no)}</b> ${esc(l.w.ru)}</span>` : 'Можно отвечать стрелками: влево «неверно», вправо «верно».'}</p></section>
    <div class="xdock"><p class="qscore"><b>${K.ok}</b> верно</p><div class="xfoot row ends"><button class="btn bad" data-act="qno">${ic('no')}Неверно</button><button class="btn good" data-act="qyes">${ic('ok')}Верно</button></div></div></div>`;
}
const EXTRA_ACT = {
  qstart() { if (K?.over && Date.now() - K.at < 500) return; quickStart(); }, qyes: () => quickAnswer(true), qno: () => quickAnswer(false),
  claim(v) { const i = +v[0]; if (!E?.checked || E.cl?.[i] !== null) return; E.cl[i] = v[1] === '1'; const ok = E.cl[i] === claimsOf(E.t, E.i)[i].ok; logDay('c', E.t.id); save(); react(ok); const y = scrollY; render(); scrollTo(0, y); say(ok ? 'Верный ответ' : 'Неверный ответ'); $('[data-act=claim]')?.focus({ preventScroll: true }); }
};
