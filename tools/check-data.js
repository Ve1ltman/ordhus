// Проверка словаря и текстов: node tools/check-data.js
const fs = require('fs'), path = require('path');
global.TOPICS = [];
const dir = path.join(__dirname, '../js/data');
for (const f of fs.readdirSync(dir).sort()) (0, eval)(fs.readFileSync(path.join(dir, f), 'utf8'));
/* Сколько слов, текстов и фраз в теме: на A1–A2 больше, выше меньше */
const SIZE = { a: [36, 3, 10], b1: [30, 2, 6], b2: [30, 2, 6], c1: [30, 2, 6] };
let bad = 0, words = 0, texts = 0, gaps = 0;
const err = (...a) => { bad++; console.log('ОШИБКА', ...a); };
for (const t of TOPICS) {
  const seen = new Set(); t.lvl = t.lvl || 'a'; if (!SIZE[t.lvl]) err(t.id, 'уровень', t.lvl);
  const list = t.words.trim().split('\n');
  if (list.length !== SIZE[t.lvl][0] + (t.id === 'hilsen' ? 4 : 0)) err(t.id, 'слов', list.length);
  for (const l of list) {
    const p = l.split('|'); words++;
    if (p.length !== 6) err(t.id, 'полей', p.length, l);
    if (!'nvadf'.includes(p[2])) err(t.id, 'часть речи', l);
    if (p[2] === 'n' && !/^(en|ei|et) /.test(p[0])) err(t.id, 'артикль', l);
    if (p[2] === 'v' && (!/^å /.test(p[0]) || p[3].split(', ').length !== 3)) err(t.id, 'глагол', l);
    if (!'df'.includes(p[2]) && !p[3]) err(t.id, 'формы', l);
    if (/[а-яё]/i.test(p[0] + p[3] + p[4]) || !/[а-яё]/i.test(p[1]) || !/[а-яё]/i.test(p[5])) err(t.id, 'алфавит', l);
    if (seen.has(p[0]) || seen.has(p[1])) err(t.id, 'повтор', l);
    seen.add(p[0]); seen.add(p[1]);
  }
  if (t.texts.length !== SIZE[t.lvl][1]) err(t.id, 'текстов', t.texts.length);
  for (const x of t.texts) {
    texts++;
    const g = x.text.match(/\{[^}]+\}/g) || [];
    if (g.length < 5) err(t.id, x.no, 'мало пропусков', g.length);
    for (const s of g) {
      gaps++;
      const [a, pos, d, note] = s.slice(1, -1).split('|');
      const o = d.split(',');
      if (!['v','n','a','d','p','c','pr','t','r'].includes(pos)) err(t.id, x.no, 'часть речи', s);
      if (a.split('/').some(x => o.includes(x)) || new Set(o).size !== o.length || o.length < 2 || !note) err(t.id, x.no, s);
    }
    const plain = x.text.replace(/\{([^|/]+)[^}]*\}/g, '$1');
    if (/[а-яё{}|]/i.test(plain) || /\s[.,!?]|\s\s/.test(plain)) err(t.id, x.no, 'текст', plain);
    if (process.argv[2]) console.log(plain + '\n');
  }
}
/* Одинаковые слова в разных темах: перевод должен совпадать, иначе поиск и тест запутают */
const all = TOPICS.flatMap(t => t.words.trim().split('\n').map(l => { const p = l.split('|'); return { t: t.id, no: p[0], ru: p[1], pos: p[2] }; }));
all.forEach((a, i) => all.slice(i + 1).forEach(b => { if (a.no === b.no || (a.ru === b.ru && a.pos === b.pos)) console.log('повтор в темах', a.t, b.t, a.no, '=', a.ru, '/', b.no, '=', b.ru); }));
/* Фразы, справочник, равноправные формы */
const more = f => fs.readFileSync(path.join(__dirname, '../js/more', f), 'utf8');
const [PH, GR, VA, PL] = (0, eval)(['phrases.js', 'phrases2.js', 'grammar.js', 'grammar2.js', 'variants.js', 'place.js'].map(more).join('\n') + ';[PHRASES, GRAMMAR, VARIANTS, PLACE]');
let phrases = 0, quiz = 0;
for (const t of TOPICS) { const l = PH[t.id] || []; if (l.length !== SIZE[t.lvl][2]) err('фразы', t.id, l.length); l.forEach(p => { phrases++; if (!p.ru || /[а-яё]/i.test(p.no) || !/[.!?]$/.test(p.no) || !/[.!?]$/.test(p.ru)) err('фраза', p.no, p.ru); }); }
for (const g of GR) { if (!g.title || !g.about || !g.body) err('правило', g.id); g.quiz.forEach(q => { quiz++; if (q.length !== 4 || q[2].includes(q[1]) || new Set(q[2]).size !== q[2].length || q[2].length < 2 || !q[3]) err('вопрос', g.id, q[0]); }); }
for (const k in VA) if (!all.some(w => w.no === k)) err('формы для незнакомого слова', k);
/* Близкие по смыслу слова */
const CL = (0, eval)(more('close.js') + ';CLOSE'), bases = new Set(all.map(w => w.no.replace(/^(en|ei|et|å) /, '')));
CL.flat().forEach(w => { if (!bases.has(w)) err('близкие слова, нет такого', w); });
/* Вопросы теста уровня */
let place = 0;
const OR = (0, eval)(more('ear.js') + ';ORAL');
for (const l in SIZE) {
  const o = OR[l] || { ear: [], talk: [] }; if (o.ear.length < 8 || o.talk.length < 3) err('слух и речь', l);
  o.ear.forEach(q => { place++; if (q.length !== 4 || q[3].length !== 3 || new Set([q[2], ...q[3]]).size !== 4 || /[а-яё\d]/i.test(q[0]) || !/[а-яё]/i.test(q[1])) err('слух', l, q[1]); });
  o.talk.forEach(q => { place++; if (q.length !== 2 || /[а-яё]/i.test(q[0]) || !/[а-яё]/i.test(q[1])) err('речь', l, q[0]); });
  const p = PL[l]; if (!p || p.gap.length % 4 || p.gap.length < 12 || p.read.length < 2) { err('тест уровня', l); continue; }
  p.gap.forEach(q => { place++; if (q.length !== 5 || !q[0].includes('___') || q[2].length !== 3 || new Set([q[1], ...q[2]]).size !== 4 || !q[3] || !GR.some(g => g.id === q[4])) err('вопрос уровня', l, q[0]); });
  p.read.forEach(q => { place++; if (q.length !== 4 || q[3].length !== 3 || new Set([q[2], ...q[3]]).size !== 4 || /[а-яё]/i.test(q[0]) || !/[а-яё]/i.test(q[1])) err('чтение', l, q[1]); });
}
/* Утверждения к текстам и разговоры */
const CM = (0, eval)(more('claims.js') + ';CLAIMS'), TK = (0, eval)(more('talks.js') + ';TALKS');
let claims = 0, talks = 0;
for (const t of TOPICS) {
  const c = CM[t.id] || []; if (c.length !== t.texts.length) err('утверждения', t.id, c.length);
  t.texts.forEach((x, i) => { const ss = x.text.replace(/\{([^|/]+)[^}]*\}/g, '$1').split(/(?<=[.!?]»?)\s+(?=[«A-ZÆØÅ])/); (c[i] || []).forEach(s => { claims++; const [no, key] = s.slice(1).split('|'); if (!'+-'.includes(s[0]) || /[а-яё]/i.test(s) || !key || ss.filter(y => y.includes(key)).length !== 1) err('утверждение', t.id, x.no, no); }); });
  const d = TK[t.id]; if (!d) { err('нет разговора', t.id); continue; } talks++;
  if (d.lines[d.lines.length - 1].me || d.lines.filter(l => l.me).length < 3) err('разговор', t.id);
  d.lines.forEach(l => { if (!l.no || /[а-яё]/i.test(l.no) || !/[а-яё]/i.test(l.ru) || (l.me && (l.wrong.length < 2 || new Set([l.no, ...l.wrong]).size !== l.wrong.length + 1 || !l.note))) err('реплика', t.id, l.no); });
}
const RC = (0, eval)(more('sounds.js') + ';REC');
for (const w of RC) { const f = w.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'oe').replace(/å/g, 'aa').replace(/é/g, 'e').replace(/[^a-z0-9]+/g, '-'); if (!fs.existsSync(path.join(__dirname, '../sound', f + '.mp3'))) err('нет записи', w); }
const lyd = f => (fs.readFileSync(path.join(__dirname, '..', f), 'utf8').match(/ordhus-lyd-\d+/) || [])[0];
if (lyd('sw.js') !== lyd('js/app.js')) err('разные номера ordhus-lyd в sw.js и js/app.js');
console.log({ sounds: RC.size, phrases, claims, talks, place, rules: GR.length, quiz, topics: TOPICS.length, words, texts, gaps, bad });
process.exit(bad ? 1 : 0);
