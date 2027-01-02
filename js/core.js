/* Данные, сохранение прогресса и общие функции */
const POS = { f: 'фраза', n: 'существительное', v: 'глагол', a: 'прилагательное', d: 'наречие', p: 'предлог', c: 'союз', pr: 'местоимение', t: 'частица', r: 'артикль' };
const SHORT = { hilsen: 'Знакомство', familie: 'Семья', hus: 'Дом', mat: 'Еда', skole: 'Школа', jobb: 'Работа', fritid: 'Отдых', by: 'Город', butikk: 'Покупки', helse: 'Здоровье', natur: 'Природа', verden: 'Мир',
  folelser: 'Чувства', okonomi: 'Деньги', ferie: 'Поездка', medier: 'Новости', miljo: 'Климат', arbeidsliv: 'Карьера', samfunn: 'Общество', vitenskap: 'Наука', kunst: 'Искусство', rett: 'Закон', livsstil: 'Медицина', meninger: 'Мнения',
  akademisk: 'Теория', sprak: 'Язык', naringsliv: 'Бизнес', historie: 'История', sinn: 'Психика', etikk: 'Мораль' };
/* Уровни программы: у каждого свои темы, правила и вопросы в тесте */
const STEPS = [
  { id: 'a', name: 'A1–A2', title: 'Основа', about: 'Познакомиться, купить нужное, спросить дорогу, рассказать о себе и своём дне.' },
  { id: 'b1', name: 'B1', title: 'Уверенный разговор', about: 'Поддержать беседу, разобраться с письмом от хозяина квартиры, новостями и заявкой на работу.' },
  { id: 'b2', name: 'B2', title: 'Сложные темы', about: 'Спорить с доводами, читать статьи об обществе и науке, понимать, что сказано между строк.' },
  { id: 'c1', name: 'C1', title: 'Оттенки', about: 'Деловой и научный язык, образные выражения, точный тон.' }
];
const stepById = id => STEPS.find(s => s.id === id);
const LEVELS = ['', 'простой', 'средний', 'сложный'];

TOPICS.forEach((t, i) => {
  t.i = i; t.lvl ||= 'a'; t.k = TOPICS.filter(x => (x.lvl || 'a') === t.lvl).indexOf(t); // номер на пристани и номер внутри уровня
  t.short = SHORT[t.id] || t.ru;
  t.words = t.words.trim().split('\n').map(line => {
    const [no, ru, pos, forms, ex, exRu] = line.split('|');
    const m = no.match(/^(en|ei|et|å) (.+)$/);
    return { id: t.id + ':' + no, topic: t.id, no, ru, pos, forms, ex, exRu, art: m ? m[1] : '', base: m ? m[2] : no };
  });
  t.texts.forEach((x, k) => { x.id = t.id + ':' + k; x.tokens = parseText(x.text); });
});
const topicById = id => TOPICS.find(t => t.id === id);
const topicsOf = l => TOPICS.filter(t => t.lvl === l);
const BASE = TOPICS.flatMap(t => t.words);
const WORDS = BASE.slice(); // слова тем и собственные слова человека
const MINE = { id: 'mine', i: 9, ru: 'Мои слова', short: 'Мои слова', words: [], texts: [], own: true };
/* Собственные слова: те же поля, что у слов из тем */
function syncMine(list) {
  MINE.words = list.map(x => { const m = x.no.match(/^(en|ei|et|å) (.+)$/); return { id: 'mine:' + x.no, topic: 'mine', no: x.no, ru: x.ru, pos: x.pos, forms: '', ex: x.ex || '', exRu: '', art: m ? m[1] : '', base: m ? m[2] : x.no }; });
  WORDS.length = BASE.length; WORDS.push(...MINE.words);
}
/* Близкие по смыслу слова не должны быть вариантами ответа друг для друга */
const NEAR = {}; CLOSE.forEach(g => g.forEach(w => { (NEAR[w] ||= new Set()); g.forEach(x => NEAR[w].add(x)); }));
const isClose = (a, b) => !!NEAR[a.base]?.has(b.base);
const wordById = id => WORDS.find(w => w.id === id);
/* Формы слова с подписями; у прилагательных с четырьмя формами отдельно женский род */
function formRows(w) {
  if (!w.forms) return [];
  const f = w.forms.split(', ').map(x => x.replace(/^har /, ''));
  const names = w.pos === 'v' ? ['Настоящее', 'Прошедшее', 'После har'] : w.pos === 'n' ? ['Тот самый', 'Несколько', 'Те самые'] : f.length === 3 ? ['С ei', 'С et', 'Много'] : ['С et', 'Много'];
  const extra = (VARIANTS[w.no] || '').split('|').map(x => x ? x.split(',') : []);
  return f.map((a, i) => ({ name: names[i], a, i, ok: [...a.split(' / '), ...(extra[i] || [])] }));
}

function parseText(s) {
  return s.split(/(\{[^}]+\})/).filter(Boolean).map(p => {
    if (p[0] !== '{') return { s: p };
    const [ans, pos, d, note] = p.slice(1, -1).split('|'), [a, ...alt] = ans.split('/');
    return { gap: true, a, alt, pos, wrong: d.split(','), note: note.replace(/^~/, ''), ctx: note[0] === '~' };
  });
}

/* Делит текст на предложения, сохраняя пропуски */
function sentences(tokens) {
  const out = [[]];
  tokens.forEach((t, i) => {
    if (t.gap) { out[out.length - 1].push(t); return; }
    let s = t.s.replace(/([.!?]»?)\s+(?=[«A-ZÆØÅ])/g, '$1\u0001');
    const next = tokens[i + 1];
    if (next && next.gap && /^[A-ZÆØÅ]/.test(next.a)) s = s.replace(/([.!?]»?)\s+$/, '$1\u0001');
    s.split('\u0001').forEach((part, k) => {
      if (k) out.push([]);
      if (part) out[out.length - 1].push({ s: part });
    });
  });
  return out.filter(x => x.length);
}
const plain = toks => toks.map(t => t.gap ? t.a : t.s).join('');

/* ---------- общие функции ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, one, few, many) => { const a = n % 10, b = n % 100; return n + ' ' + (a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many); };
const nWords = n => plural(n, 'слово', 'слова', 'слов');
const dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (k, n) => { const d = fromKey(k); d.setDate(d.getDate() + n); return dayKey(d); };
const daysBetween = (a, b) => Math.round((fromKey(b) - fromKey(a)) / 864e5);
const dateRu = k => fromKey(k).toLocaleDateString('ru', { day: 'numeric', month: 'long' });

/* Сравнение ответа: регистр, артикль и å не важны; aa, ae, oe равны å, æ, ø */
const norm = s => s.normalize('NFC').toLowerCase().trim().replace(/[.,!?«»"]/g, '').replace(/\s+/g, ' ').replace(/å/g, 'aa').replace(/æ/g, 'ae').replace(/ø/g, 'oe');
const bare = s => norm(s).replace(/^(en|ei|et|aa) (?=.)/, '');
/* В букмоле слова женского рода допускают en, а эти слова на en бывают и женского рода (Bokmålsordboka) */
const ALSO_EI = new Set(['adresse', 'leilighet', 'grønnsak', 'frukt', 'potet', 'regning', 'klasse', 'lønn', 'erfaring', 'fritid', 'ski', 'helg', 'krone', 'kvittering', 'grense', 'nyhet', 'gave', 'oppgave', 'setning', 'side', 'bygning', 'vare', 'tann', 'årstid', 'historie',
  'tillit', 'sorg', 'løgn', 'husleie', 'glede', 'utgift', 'inntekt', 'gjeld', 'forsikring', 'overnatting', 'severdighet', 'mulighet', 'rute', 'ulykke', 'avis', 'overskrift', 'ferge', 'melding', 'mening', 'forurensning', 'endring', 'løsning', 'tørke', 'art', 'avling', 'stilling', 'utdanning', 'ferdighet', 'rettighet', 'fagforening', 'overtid', 'plikt', 'regjering', 'myndighet', 'velferd', 'likestilling', 'ulikhet', 'forskning', 'utvikling', 'programvare', 'celle', 'utstilling', 'forestilling', 'novelle', 'handling', 'straff', 'bot', 'klage', 'rettssak', 'behandling', 'bivirkning', 'henvisning', 'avhengighet', 'påkjenning', 'uenighet', 'enighet', 'holdning', 'ulempe', 'årsak', 'avhandling', 'problemstilling', 'forutsetning', 'drøfting', 'slutning', 'tilnærming', 'avgrensning', 'gyldighet', 'betydning', 'rettskriving', 'formulering', 'målgruppe', 'omsetning', 'investering', 'avkastning', 'råvare', 'forhandling', 'omveltning', 'rente', 'selvstendighet', 'utvandring', 'nød', 'ettertid', 'samtid', 'atferd', 'bevissthet', 'selvtillit', 'samvittighet', 'skam', 'forventning', 'tilbøyelighet', 'utholdenhet', 'nysgjerrighet', 'makt', 'ytringsfrihet', 'åpenhet', 'verdighet', 'fordeling', 'overvåking']);
/* Равноправные написания и синонимы на ту же букву: в тесте верны и они */
const ALT = { nettsted: ['en nettside', 'ei nettside'], arbeidsledig: ['arbeidsløs'], riktig: ['rett'], forfader: ['forfar'], signere: ['skrive under'], sint: ['sinna'], skje: ['skei'], bru: ['bro'], 'nærmest': ['nesten'], 'drøfte': ['diskutere'], bygning: ['et bygg'], 'rett fram': ['rett frem'], 'trøtt': ['trett'], 'hånd': ['hand'], bad: ['baderom'], mor: ['mamma'], far: ['pappa'], syk: ['sjuk'], sykehus: ['sjukehus'], sykepleier: ['sjukepleier'], melk: ['mjølk'], ren: ['rein'], 'høy': ['høg'],
  'ligne': ['likne'], 'leke': ['leike'], 'lete': ['leite'], 'vei': ['veg'], 'bein': ['ben'], 'gulv': ['golv'], 'skog': ['skau'], 'ferge': ['ferje'], 'forurensning': ['forurensing'], 'fremføre': ['framføre'], 'atferd': ['adferd'], 'antakelse': ['antagelse'], 'rettskriving': ['rettskrivning'], 'overvåking': ['overvåkning'], 'utdanning': ['utdannelse'], 'avgrensning': ['avgrensing'], 'avkastning': ['avkasting'], 'omveltning': ['omvelting'], 'forskning': ['forsking'], 'drøfting': ['drøftelse'], 'anmeldelse': ['anmelding'], 'sykdom': ['sjukdom'], 'tyv': ['tjuv'], 'steke': ['steike'], 'spill': ['spell'], 'spille': ['spelle'], 'selvstendig': ['sjølstendig'], 'leietaker': ['leietager'], 'uventet': ['uventa'], 'utmattet': ['utmatta'], 'overskudd': ['overskott'], 'underskudd': ['underskott'] };
const artOk = (w, a) => a === w.art || (w.art === 'ei' && a === 'en') || (a === 'ei' && ALSO_EI.has(w.base));
function wordMatches(w, input) {
  if (!input.trim()) return false;
  const m = norm(input).match(/^(en|ei|et|aa) (?=.)/), art = m && m[1].replace('aa', 'å'); // артикль можно не писать, но неверный не засчитываем
  return WORDS.some(x => (x === w || (x.ru === w.ru && x.pos === w.pos)) && [x.base, ...(ALT[x.base] || [])].some(b => bare(b) === bare(input) && (!art || (/^(en|ei|et) /.test(b) ? b.startsWith(art + ' ') : artOk(x, art)))));
}
/* Другое слово приложения с общим переводом: «говорить» это и å snakke, и å si */
function twinOf(w, input, full) { // full: пояснение в скобках тоже должно совпасть, kart (географическая) не заменит kort (банковская)
  const ru = x => x.ru.split(/,\s*(?![^(]*\))/).map(s => full ? s.trim() : s.replace(/\s*\(.*?\)/g, '').trim()), mine = ru(w);
  return WORDS.find(x => x !== w && x.pos === w.pos && ru(x).some(r => mine.includes(r)) && wordMatches(x, input));
}

/* ---------- прогресс ---------- */
const KEY = 'norsk-progress-v1';
const blank = () => ({ v: 1, words: {}, texts: {}, tests: [], week: null, days: {}, star: [], mine: [], got: [], miss: [], fixed: 0, rules: {}, talks: {}, best: 0, place: null, oral: {}, rem: { on: false, time: '19:00' }, opt: { theme: 'auto', dir: 'no', input: 'pick', goal: 5, deck: 10, rate: .9, size: 'm', auto: false, fx: 'buzz' } });
const GOALS = [5, 10, 20], DECKS = [10, 20, 0], RATES = [.7, .9, 1.05];
let S = blank();
/* Ошибки (js/errors.js): одно слово лежит в списке один раз, спрашивали перевод или написание */
const MISS_MAX = 300, MISS_KINDS = ['mean', 'back', 'write', 'listen', 'art', 'form', 'build', 'say', 'quiz', 'gap'];
const missKey = m => (['mean', 'back', 'write', 'listen'].includes(m.k) ? 'w' : m.k) + ':' + m.id;
/* Слово, которое добавил человек: лишние пробелы убираем, длину ограничиваем */
const tidy = (s, n) => typeof s === 'string' ? s.normalize('NFC').replace(/\s+/g, ' ').trim().slice(0, n) : '';
/* own: прогресс с этого же устройства. Если часы временно ушли назад, даты из будущего остаются на месте, в расчётах они не участвуют */
function clean(d, own) {
  if (!d || typeof d !== 'object' || d.v !== 1) return null;
  const b = blank(), obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};
  const today = dayKey(), far = addDays(today, 61), last = own ? '9999-12-31' : addDays(today, 1); // файл мог прийти из пояса, где уже завтра
  const isDay = k => typeof k === 'string' && /^\d{4}-\d\d-\d\d$/.test(k) && dayKey(fromKey(k)) === k, num = x => Number.isFinite(x) ? Math.max(0, Math.floor(x)) : 0;
  if (Array.isArray(d.mine)) d.mine.slice(0, 1000).forEach(x => { const no = tidy(obj(x).no, 60), ru = tidy(obj(x).ru, 80); if (no && ru && !b.mine.some(y => y.no === no)) b.mine.push({ no, ru, pos: ['n', 'v', 'a', 'd', 'f'].includes(x.pos) ? x.pos : 'f', ex: tidy(x.ex, 160) }); });
  const ids = [...BASE.map(w => w.id), ...b.mine.map(x => 'mine:' + x.no)];
  ids.forEach(id => { const s = obj(d.words)[id]; if (s) b.words[id] = { b: Math.min(6, num(s.b)), d: isDay(s.d) && (own || s.d <= far) ? s.d : today, ...(num(s.m) ? { m: num(s.m) } : {}) }; });
  if (Array.isArray(d.star)) b.star = [...new Set(d.star)].filter(id => ids.includes(id));
  if (Array.isArray(d.got)) b.got = [...new Set(d.got)].filter(id => GOT.some(g => g.id === id));
  if (Array.isArray(d.miss)) { const seen = new Set(); d.miss.slice(-MISS_MAX).forEach(x => {
    x = obj(x); if (!MISS_KINDS.includes(x.k) || typeof x.id !== 'string' || x.id.length > 200 || seen.has(missKey(x)) || (['mean', 'back', 'write', 'listen', 'art'].includes(x.k) && !ids.includes(x.id))) return;
    seen.add(missKey(x)); b.miss.push({ k: x.k, id: x.id, a: tidy(x.a, 160), d: isDay(x.d) && x.d <= last ? x.d : today, f: ['c', 't', 'q'].includes(x.f) ? x.f : 'c', n: num(x.n) || 1 });
  }); }
  b.fixed = num(d.fixed);
  GRAMMAR.forEach(g => { const s = obj(d.rules)[g.id]; if (s) { const n = num(s.n) || g.quiz.length; b.rules[g.id] = { s: Math.min(n, num(s.s)), n }; } });
  TOPICS.forEach(t => { const s = obj(d.talks)[t.id]; if (s && num(s.n)) b.talks[t.id] = { s: Math.min(num(s.n), num(s.s)), n: num(s.n) }; }); b.best = Math.min(999, num(d.best));
  TOPICS.forEach(t => t.texts.forEach(x => { const s = obj(d.texts)[x.id]; if (s) b.texts[x.id] = { s: Math.min(num(s.s), num(s.n)), n: num(s.n) }; }));
  if (Array.isArray(d.tests)) b.tests = d.tests.filter(x => x && topicById(x.t) && isDay(x.d)).map(x => { const n = num(x.n) || 20; return { t: x.t, d: x.d, s: Math.min(n, num(x.s)), n }; });
  if (d.week && topicById(d.week.topic) && isDay(d.week.start)) b.week = { topic: d.week.topic, start: d.week.start > (own ? far : today) ? today : d.week.start, n: num(d.week.n) || 1, passed: !!d.week.passed, today: { d: isDay(obj(d.week.today).d) ? d.week.today.d : '', c: num(obj(d.week.today).c), t: num(obj(d.week.today).t), q: num(obj(d.week.today).q) } };
  Object.entries(obj(d.days)).forEach(([k, v]) => { if (isDay(k) && k <= last) b.days[k] = { c: num(obj(v).c), t: num(obj(v).t), q: num(obj(v).q), ...(GOALS.includes(obj(v).g) && v.g !== 5 ? { g: v.g } : {}) }; });
  const level = p => { if (!p || !stepById(p.lvl) || !isDay(p.d)) return null; const r = {}; STEPS.forEach(s => { const x = obj(obj(p.r)[s.id]); if (x.n) r[s.id] = { r: num(x.r), n: num(x.n), ok: x.ok === true }; }); return { d: p.d > last ? today : p.d, lvl: p.lvl, full: p.full === true, r, ...(topicById(p.t)?.lvl === p.lvl ? { t: p.t } : {}), weak: Array.isArray(p.weak) ? [...new Set(p.weak)].filter(id => GRAMMAR.some(g => g.id === id)) : [] }; };
  b.place = level(d.place); for (const k of ['ear', 'speak']) { const o = level(obj(d.oral)[k]); if (o) b.oral[k] = o; }
  const rm = obj(d.rem); b.rem = { on: rm.on === true, time: /^([01]\d|2[0-3]):[0-5]\d$/.test(rm.time) ? rm.time : '19:00' };
  const o = obj(d.opt);
  if (['auto', 'light', 'dark'].includes(o.theme)) b.opt.theme = o.theme;
  if (['no', 'ru'].includes(o.dir)) b.opt.dir = o.dir;
  if (['pick', 'type'].includes(o.input)) b.opt.input = o.input;
  if (GOALS.includes(o.goal)) b.opt.goal = o.goal;
  if (DECKS.includes(o.deck)) b.opt.deck = o.deck;
  if (RATES.includes(o.rate)) b.opt.rate = o.rate;
  if (['m', 'l', 'xl'].includes(o.size)) b.opt.size = o.size;
  b.opt.auto = o.auto === true;
  if (['off', 'buzz', 'sound', 'all'].includes(o.fx)) b.opt.fx = o.fx;
  return b;
}
function load() {
  let raw = null, d = null; try { raw = localStorage.getItem(KEY); d = clean(JSON.parse(raw), true); } catch { /* хранилище закрыто или запись повреждена */ }
  if (raw && !d) try { localStorage.setItem(KEY + '-broken', raw); } catch { /* места нет */ } // запись не читается: не даём новой её затереть
  return d || blank();
}
let onGot = null, onLost = null; // страница покажет новую веху и предупредит, если прогресс не сохраняется
let lost = false;
function save() { const fresh = checkGot(); if (fresh.length && onGot) onGot(fresh); try { localStorage.setItem(KEY, JSON.stringify(S)); lost = false; } catch { lost = true; } if (onLost) onLost(); tellWorker(); }

const GAPS = [0, 1, 3, 7, 14, 30, 60]; // через сколько дней повторять слово
const known = w => (S.words[w.id]?.b || 0) > 0;
let horizon = ['', '']; // дальше 61 дня срок не бывает: значит, часы сбивались, и слово пора спросить
const isDue = d => { const t = dayKey(); if (horizon[0] !== t) horizon = [t, addDays(t, 61)]; return d <= t || d > horizon[1]; };
const due = w => !!S.words[w.id] && isDue(S.words[w.id].d); // забытое слово (b: 0) тоже ждёт повторения, даже если его тема уже пройдена
const knownIn = t => t.words.filter(known).length;
function mark(w, ok, repeated) {
  const cur = S.words[w.id] || { b: 0, d: dayKey() }, m = (cur.m || 0) + (ok ? 0 : 1), keep = m ? { m } : {}; // m: сколько раз слово не вспомнилось
  if (!ok) S.words[w.id] = { b: 0, d: dayKey(), ...keep };
  else if (!known(w) || due(w)) { const b = repeated ? 1 : Math.min(6, cur.b + 1); S.words[w.id] = { b, d: addDays(dayKey(), GAPS[b]), ...(b < 4 ? keep : {}) }; }
}
/* Слово знакомо до занятий: первый раз спросим через неделю */
function markKnown(w) { if (known(w)) mark(w, true); else S.words[w.id] = { b: 3, d: addDays(dayKey(), GAPS[3]) }; }
const later = w => S.words[w.id]?.b === 0; // отложено: слово встречалось, но пока не запомнилось
const hard = w => (S.words[w.id]?.m || 0) >= 2; // не вспомнилось дважды и ещё не закрепилось
const starred = w => S.star.includes(w.id);
/* Подборки, которые собираются из всех тем */
const SETS = { due: ['Пора повторить', due], later: ['Отложенные', later], hard: ['Трудные слова', hard], star: ['Избранные', starred], mine: ['Мои слова', w => w.topic === 'mine'] };
const deckById = id => topicById(id) || (SETS[id] ? { id, ru: SETS[id][0], short: SETS[id][0], words: WORDS.filter(SETS[id][1]), texts: [], set: true } : null);
const zero = () => ({ c: 0, t: 0, q: 0 });
const setGoal = d => { if (S.opt.goal === 5) delete d.g; else d.g = S.opt.goal; }; // дневная цель запоминается вместе с днём
/* Занятие за день; отдельно считаем занятия по теме недели, чтобы новая тема не начиналась с чужими галочками */
function logDay(kind, topic, n = 1) {
  const k = dayKey(), d = S.days[k] ||= zero(); if (!litDay(k)) setGoal(d); d[kind] = Math.max(0, d[kind] + n);
  if (!d.c && !d.t && !d.q) delete S.days[k];
  if (S.week?.topic === topic) { if (S.week.today?.d !== k) S.week.today = { d: k, ...zero() }; S.week.today[kind] = Math.max(0, S.week.today[kind] + n); }
}
const weekToday = () => S.week?.today?.d === dayKey() ? S.week.today : zero();

/* ---------- фонарь и туман ---------- */
const goalOf = d => d?.g || 5; // столько карточек или заданий зажигают фонарь
const goalNow = () => S.days[dayKey()] && litDay(dayKey()) ? goalOf(S.days[dayKey()]) : S.opt.goal;
const litDay = k => { const d = S.days[k]; return !!d && (d.c >= goalOf(d) || d.t > 0 || d.q > 0); };
/* Дни подряд. Сегодняшний день серию не рвёт, пока он не закончился */
function streak() { let k = dayKey(), n = 0; if (!litDay(k)) k = addDays(k, -1); while (litDay(k)) { n++; k = addDays(k, -1); } return n; }
function bestStreak() { let best = 0, n = 0, prev = ''; Object.keys(S.days).filter(litDay).sort().forEach(k => { n = prev && addDays(prev, 1) === k ? n + 1 : 1; prev = k; best = Math.max(best, n); }); return best; }
const lastLit = () => Object.keys(S.days).filter(k => k <= dayKey() && litDay(k)).sort().pop() || S.week?.start || '';
const missed = () => { const l = lastLit(); return l ? Math.max(0, daysBetween(l, dayKey()) - 1) : 0; }; // полных дней без занятий
const foggy = () => !!S.week && !S.week.passed && !litDay(dayKey()) && missed() >= 2;

/* ---------- напоминания ----------
   localStorage из sw.js не видно, поэтому кладём туда короткую сводку через Cache Storage */
const MEMO = 'norsk-memo', MEMO_URL = 'memo.json';
const memo = () => ({ on: S.rem.on, last: lastLit(), lit: litDay(dayKey()) ? dayKey() : '', topic: S.week ? topicById(S.week.topic).ru : '', passed: !!S.week?.passed,
  testDay: S.week ? addDays(S.week.start, 6) : '', due: WORDS.filter(w => S.words[w.id]).map(w => S.words[w.id].d) });
let memoTimer = 0;
async function writeMemo() {
  clearTimeout(memoTimer); memoTimer = 0;
  const n = WORDS.filter(due).length;
  if ('caches' in window) try {
    const c = await caches.open(MEMO), old = await c.match(MEMO_URL), told = old ? (await old.json()).told : '';
    await c.put(MEMO_URL, new Response(JSON.stringify({ ...memo(), told })));
  } catch { /* нет доступа к кэшу */ }
  try { S.rem.on && n ? await navigator.setAppBadge?.(n) : await navigator.clearAppBadge?.(); } catch { /* значок с числом поддерживают не все */ }
}
function tellWorker() { clearTimeout(memoTimer); memoTimer = setTimeout(writeMemo, 300); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && memoTimer) writeMemo(); }); // сводка не должна отстать, если приложение сразу закрыли
const canNotify = () => 'Notification' in window && 'serviceWorker' in navigator && location.protocol.startsWith('http') && isSecureContext;
const reminding = () => S.rem.on && canNotify() && Notification.permission === 'granted';
let background = false; // браузер согласился будить приложение сам
async function enableReminders() {
  if (await Notification.requestPermission() !== 'granted') return false;
  S.rem.on = true; save(); await registerBackground();
  return true;
}
async function registerBackground() {
  background = false;
  try { const reg = await Promise.race([navigator.serviceWorker.ready, new Promise((_, no) => setTimeout(no, 4000))]); if (reg.periodicSync) { await reg.periodicSync.register('ordhus-lantern', { minInterval: 12 * 36e5 }); background = true; } } catch { /* разрешено только установленным приложениям */ }
}
async function disableReminders() {
  S.rem.on = false; save(); background = false;
  try { const reg = await navigator.serviceWorker.getRegistration(); await reg?.periodicSync?.unregister('ordhus-lantern'); } catch { /* не было зарегистрировано */ }
}
/* Приложение открыто в фоне, наступило выбранное время, а фонарь не горит */
async function checkTime() {
  if (!reminding() || document.visibilityState === 'visible' || litDay(dayKey())) return;
  const now = new Date(), hm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  if (hm < S.rem.time) return;
  (await navigator.serviceWorker.getRegistration())?.active?.postMessage('lantern');
}
/* Событие для календаря: сработает в срок, даже когда приложение закрыто */
function calendarStart() {
  const [h, m] = S.rem.time.split(':').map(Number), d = new Date(); d.setHours(h, m, 0, 0);
  if (d <= new Date()) d.setDate(d.getDate() + 1);
  return d;
}
const stamp = d => dayKey(d).replace(/-/g, '') + 'T' + String(d.getHours()).padStart(2, '0') + String(d.getMinutes()).padStart(2, '0') + '00';
const appUrl = () => /^https:/.test(location.protocol) ? location.origin + location.pathname : '';
const EVENT = 'Зажги фонарь на пристани', EVENT_TEXT = 'Короткое занятие, один текст или тест, и в Ordhus станет светлее.';
function icsFile() {
  const s = calendarStart(), esc = t => t.replace(/[\\;,]/g, '\\$&');
  const fold = l => { const out = []; let cur = ''; for (const ch of l) { if (new TextEncoder().encode(cur + ch).length > 73) { out.push(cur); cur = ' '; } cur += ch; } return [...out, cur].join('\r\n'); };
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ordhus//RU', 'BEGIN:VEVENT', 'UID:lantern@ordhus', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d+/g, ''),
    'DTSTART:' + stamp(s), 'DURATION:PT10M', 'RRULE:FREQ=DAILY', 'SUMMARY:' + esc(EVENT), 'DESCRIPTION:' + esc(EVENT_TEXT + (appUrl() ? ' ' + appUrl() : '')), ...(appUrl() ? ['URL:' + appUrl()] : []), 'TRANSP:TRANSPARENT',
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(EVENT), 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
function googleLink() {
  const s = calendarStart(), e = new Date(s.getTime() + 6e5);
  return 'https://calendar.google.com/calendar/render?' + new URLSearchParams({ action: 'TEMPLATE', text: EVENT, details: EVENT_TEXT + (appUrl() ? ' ' + appUrl() : ''), dates: stamp(s) + '/' + stamp(e), ctz: Intl.DateTimeFormat().resolvedOptions().timeZone, recur: 'RRULE:FREQ=DAILY' });
}

function startWeek(id) { S.week = { topic: id, start: dayKey(), n: !S.week ? 1 : S.week.passed || weekDay() > 7 ? S.week.n + 1 : S.week.n, passed: false }; save(); }
/* ---------- вехи: за них на пристани что-нибудь появляется ---------- */
const passedTopics = () => TOPICS.filter(t => bestTest(t.id) >= PASS).length;
const GOT = [
  { id: 'gull', name: 'Чайка', how: 'Зажечь фонарь в первый раз', text: 'На сваю села чайка.', need: 1, have: () => bestStreak() ? 1 : 0 },
  { id: 'cat', name: 'Кот', how: 'Пройти 5 текстов', text: 'На пристань пришёл кот.', need: 5, have: () => Object.keys(S.texts).length },
  { id: 'sail', name: 'Парусник', how: 'Выучить 100 слов', text: 'К пристани подошёл парусник.', need: 100, have: () => WORDS.filter(known).length },
  { id: 'light', name: 'Маяк', how: 'Заниматься 7 дней подряд', text: 'За домиками зажёгся маяк.', need: 7, have: bestStreak },
  { id: 'flags', name: 'Флажки', how: 'Сдать 3 темы', text: 'Пристань украсили флажками.', need: 3, have: passedTopics },
  { id: 'whale', name: 'Кит', how: 'Выучить 250 слов', text: 'У пристани показался кит.', need: 250, have: () => WORDS.filter(known).length },
  { id: 'aurora', name: 'Северное сияние', how: 'Сдать 12 тем', text: 'Над пристанью северное сияние.', need: 12, have: passedTopics }
];
/* Полученное не отбираем, даже если серия прервалась. Возвращает новое */
function checkGot() { const fresh = GOT.filter(g => !S.got.includes(g.id) && g.have() >= g.need); fresh.forEach(g => S.got.push(g.id)); return fresh; }

/* Сколько новых слов в занятии дня: чтобы к тесту успеть всю тему */
const freshCount = t => { const left = t.words.length - knownIn(t); return Math.min(left, WORDS.filter(due).length > 40 ? 2 : 9,  S.week?.topic === t.id ? Math.min(7, Math.max(5, Math.ceil(left / Math.max(1, 8 - weekDay())))) : 5); };
const weekDay = () => S.week ? Math.max(1, daysBetween(S.week.start, dayKey()) + 1) : 0;
const bestTest = id => S.tests.filter(x => x.t === id).reduce((m, x) => Math.max(m, x.s / x.n), -1);
const PASS = 0.8;
/* Уровень, на котором человек сейчас: по теме недели, до неё по тесту уровня */
const levelNow = () => (S.week && topicById(S.week.topic).lvl) || S.place?.lvl || 'a';
/* Следующая тема: сначала остаток своего уровня, потом уровни выше */
function nextTopic() {
  const lv = levelNow(), list = topicsOf(lv), cur = S.week && topicById(S.week.topic), from = cur ? cur.k + 1 : 0, own = [...list.slice(from), ...list.slice(0, from)].filter(t => t !== cur);
  const up = STEPS.slice(STEPS.findIndex(s => s.id === lv) + 1).flatMap(s => topicsOf(s.id));
  return [...own, ...up].find(t => bestTest(t.id) < PASS) || own[0];
}

/* ---------- недельный тест: 20 вопросов ---------- */
function buildTest(topic) {
  const pool = shuffle(topic.words), q = [];
  const take = (n, f) => { const got = []; for (let i = 0; i < pool.length && got.length < n;) f(pool[i]) ? got.push(pool.splice(i, 1)[0]) : i++; return got; };
  take(3, w => w.pos === 'n').forEach(w => q.push({ kind: 'art', w, opts: ['en', 'ei', 'et'] }));
  take(5, () => true).forEach(w => q.push({ kind: 'write', w }));
  take(6, () => true).forEach(w => {
    const other = shuffle(topic.words.filter(x => x !== w && x.pos === w.pos && !isClose(x, w))), rest = shuffle(topic.words.filter(x => x !== w && x.pos !== w.pos));
    q.push({ kind: 'mean', w, opts: shuffle([w, ...other.concat(rest).slice(0, 3)].map(x => x.ru)) });
  });
  const gaps = topic.texts.flatMap((x, xi) => { const ss = sentences(x.tokens); return ss.flatMap((s, i) => s.filter(t => t.gap && !t.ctx).map(g => ({ kind: 'gap', key: [xi, i, s.indexOf(g)], g, s, prev: i ? ss[i - 1] : null, opts: shuffle([g.a, ...g.wrong]) }))); });
  const used = new Set();
  shuffle(gaps).forEach(g => { if (used.size < 6 && !used.has(g.s)) { used.add(g.s); q.push(g); } });
  const order = { mean: 0, art: 1, gap: 2, write: 3 };
  return q.sort((a, b) => order[a.kind] - order[b.kind]);
}
/* Начатый тест переживает и перезагрузку, и закрытое приложение */
const TKEY = 'norsk-test-v1';
function saveTest(T) {
  try {
    if (!T) localStorage.removeItem(TKEY);
    else localStorage.setItem(TKEY, JSON.stringify({ t: T.t.id, done: T.done, score: T.score, i: T.i, ans: T.ans, q: T.q.map(q => ({ kind: q.kind, w: q.w?.id, key: q.key, opts: q.opts })) }));
  } catch { /* хранилище недоступно */ }
}
function loadTest() {
  try {
    const d = JSON.parse(localStorage.getItem(TKEY)), t = topicById(d.t);
    const q = d.q.map(x => {
      if (x.kind !== 'gap') { const w = t.words.find(y => y.id === x.w); if (!w || (x.kind === 'mean' && !x.opts.includes(w.ru))) throw 0; return { ...x, w }; }
      const ss = sentences(t.texts[x.key[0]].tokens), s = ss[x.key[1]], g = s[x.key[2]];
      if (!x.opts.includes(g.a)) throw 0;
      return { kind: 'gap', key: x.key, g, s, prev: x.key[1] ? ss[x.key[1] - 1] : null, opts: x.opts };
    });
    return { t, q, i: Math.min(q.length - 1, Math.max(0, d.i | 0)), ans: d.ans, done: !!d.done, score: d.score };
  } catch { return null; }
}
/* Недописанный текст тоже: ответы хранятся до проверки */
const DKEY = 'norsk-text-v1';
const drafts = () => { try { return JSON.parse(localStorage.getItem(DKEY)) || {}; } catch { return {}; } };
function saveDraft(E) {
  try { const d = drafts(); if (!E.checked && E.ans.some(a => a)) d[E.x.id] = { ans: E.ans, opts: E.opts, at: E.at }; else delete d[E.x.id]; localStorage.setItem(DKEY, JSON.stringify(d)); } catch { /* хранилище недоступно */ }
}
function isRight(q, a) {
  if (a == null) return false;
  if (q.kind === 'mean') return a === q.w.ru;
  if (q.kind === 'art') return artOk(q.w, a);
  if (q.kind === 'gap') return a === q.g.a;
  return wordMatches(q.w, a) || (bare(a)[0] === bare(q.w.base)[0] && !!twinOf(q.w, a, true)); // синоним на ту же букву тоже верен
}

/* ---------- озвучка (если в системе есть норвежский голос) ---------- */
let voice = null, spare = null; // spare: голос с самого устройства, на случай без интернета
/* Лучше всего звучат естественные голоса Edge, но им нужен интернет. Нюношк берём, только когда нет букмола. */
const voiceRank = v => (/^nn/i.test(v.lang) ? 0 : 8) + (/natural|premium|enhanced/i.test(v.name) ? 4 : 0) + (/pernille|nora/i.test(v.name) ? 1 : 0);
function findVoice() {
  if (!('speechSynthesis' in window)) return;
  const all = speechSynthesis.getVoices().filter(x => /^(nb|no|nn)([-_]|$)/i.test(x.lang)).sort((a, b) => voiceRank(b) - voiceRank(a));
  if (!all.length) return;
  voice = all[0]; spare = all.find(v => v.localService !== false) || null;
  document.documentElement.classList.add('has-voice');
}
/* Слово, записанное человеком: имя файла в sound/ или пустая строка */
const recOf = text => { let w = String(text).trim().replace(/^(en|ei|et|å) /i, ''); if (!REC.has(w)) w = w.toLowerCase(); return REC.has(w) ? w.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').replace(/é/g, 'e').replace(/[^a-z0-9]+/g, '-') : ''; };
const haveSounds = new Set(), online = () => navigator.onLine !== false; // записи, которые уже лежат на устройстве
const canSay = text => (!!voice && (!!spare || online())) || (!!recOf(text) && (online() || haveSounds.has(recOf(text))));
const noSound = () => toast(online() ? 'Звук не загрузился. Нажми ещё раз.' : 'Без интернета это не прозвучит. Подключись и нажми ещё раз.');
let player = null, take = 0;
const hush = () => { take++; player?.pause(); if ('speechSynthesis' in window) speechSynthesis.cancel(); };
function speak(text, rate, v) {
  hush();
  const rec = v ? '' : recOf(text); if (!rec) return speakVoice(text, rate, v);
  const mine = take, back = () => { if (mine !== take) return; hush(); if (voice) speakVoice(text, rate); else noSound(); }; // файл не пришёл: читает голос устройства
  player = player || new Audio(); player.onerror = back; player.onplaying = () => haveSounds.add(rec);
  if (voice) setTimeout(() => { if (mine === take && player.readyState < 2) back(); }, 2500); // сеть висит
  player.src = `sound/${rec}.mp3`;
  player.defaultPlaybackRate = player.playbackRate = { .7: .75, .9: .9 }[rate || S.opt.rate] || 1;
  player.play()?.catch(e => { if (!['AbortError', 'NotAllowedError'].includes(e.name)) back(); });
}
function speakVoice(text, rate, v) {
  if (!voice) return;
  v = v || (!online() && spare) || voice; const mine = take;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.voice = v; u.lang = v.lang; u.rate = rate || S.opt.rate;
  u.onerror = e => { if (mine !== take || ['canceled', 'interrupted', 'not-allowed'].includes(e.error)) return; if (spare && v !== spare) speakVoice(text, rate, spare); else noSound(); };
  speechSynthesis.speak(u);
}
/* Всё объявлено: читаем сохранённый прогресс */
S = load(); syncMine(S.mine); checkGot();
findVoice();
if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', findVoice);
