// Проверка словаря и текстов: node tools/check-data.js
const fs = require('fs'), path = require('path');
global.TOPICS = [];
const dir = path.join(__dirname, '../js/data');
for (const f of fs.readdirSync(dir).sort()) (0, eval)(fs.readFileSync(path.join(dir, f), 'utf8'));
let bad = 0, words = 0, texts = 0, gaps = 0;
const err = (...a) => { bad++; console.log('ОШИБКА', ...a); };
for (const t of TOPICS) {
  const seen = new Set();
  const list = t.words.trim().split('\n');
  if (list.length !== 36) err(t.id, 'слов', list.length);
  for (const l of list) {
    const p = l.split('|'); words++;
    if (p.length !== 6) err(t.id, 'полей', p.length, l);
    if (!'nvad'.includes(p[2])) err(t.id, 'часть речи', l);
    if (p[2] === 'n' && !/^(en|ei|et) /.test(p[0])) err(t.id, 'артикль', l);
    if (p[2] === 'v' && (!/^å /.test(p[0]) || p[3].split(', ').length !== 3)) err(t.id, 'глагол', l);
    if (p[2] !== 'd' && !p[3]) err(t.id, 'формы', l);
    if (/[а-яё]/i.test(p[0] + p[3] + p[4]) || !/[а-яё]/i.test(p[1]) || !/[а-яё]/i.test(p[5])) err(t.id, 'алфавит', l);
    if (seen.has(p[0]) || seen.has(p[1])) err(t.id, 'повтор', l);
    seen.add(p[0]); seen.add(p[1]);
  }
  if (t.texts.length !== 3) err(t.id, 'текстов', t.texts.length);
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
const [PH, GR, VA] = (0, eval)(more('phrases.js') + more('grammar.js') + more('variants.js') + ';[PHRASES, GRAMMAR, VARIANTS]');
let phrases = 0, quiz = 0;
for (const t of TOPICS) { const l = PH[t.id] || []; if (l.length !== 10) err('фразы', t.id, l.length); l.forEach(p => { phrases++; if (!p.ru || /[а-яё]/i.test(p.no) || !/[.!?]$/.test(p.no) || !/[.!?]$/.test(p.ru)) err('фраза', p.no, p.ru); }); }
for (const g of GR) { if (!g.title || !g.about || !g.body) err('правило', g.id); g.quiz.forEach(q => { quiz++; if (q.length !== 4 || q[2].includes(q[1]) || new Set(q[2]).size !== q[2].length || q[2].length < 2 || !q[3]) err('вопрос', g.id, q[0]); }); }
for (const k in VA) if (!all.some(w => w.no === k)) err('формы для незнакомого слова', k);
console.log({ phrases, rules: GR.length, quiz, topics: TOPICS.length, words, texts, gaps, bad });
process.exit(bad ? 1 : 0);
