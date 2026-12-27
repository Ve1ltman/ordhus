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
  if (list.length !== 24) err(t.id, 'слов', list.length);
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
console.log({ topics: TOPICS.length, words, texts, gaps, bad });
process.exit(bad ? 1 : 0);
