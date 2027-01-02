/* Работа над ошибками: вопросы, на которые человек ответил неверно, лежат в S.miss и ждут, пока на них ответят заново.
   Запись: { k: вид вопроса, id: где его искать, a: что было отвечено, d: день, f: откуда (c занятие, t текст, q тест), n: сколько раз }.
   id: слово; слово#форма; правило#вопрос; текст#пропуск; ~тема~фраза */
Object.assign(ART, (() => {
  const { r, p, l } = PEN;
  return { viskelær: r(12, 12, 66, 78, PAPER, 3) + l('M22 28H66M22 42H44M22 56H34', FOG, 4) + l('M52 42q3-5 6 0t6 0', RED, 4) + `<g transform="rotate(-38 62 66)">${r(36, 52, 30, 27, ROSE, 6) + r(56, 52, 34, 27, SEA, 4) + r(56, 52, 7, 27, PAPER)}</g>` + l('M22 76h.1M32 82h.1M38 72h.1', ROSE, 5) };
})());
const MISS_FROM = { c: 'Занятия', t: 'Тексты', q: 'Тесты' }, MISS_DECK = 20;
const missWord = k => ['mean', 'back', 'write', 'listen'].includes(k);
/* Чем вопрос можно найти снова. Проверки уровня, слуха и речи сюда не попадают: там спрашивают незнакомое */
function missRef(it) {
  if (it.m) return it.m;
  if (missWord(it.k) || it.k === 'art') return { k: it.k, id: it.w.id };
  if (it.k === 'dikt') return it.w ? { k: 'listen', id: it.w.id } : null;
  if (it.k === 'form') return { k: 'form', id: `${it.w.id}#${it.r.i}` };
  if (it.k === 'build') return { k: 'build', id: it.w ? it.w.id : `~${it.topic}~${it.no}` };
  if (it.k === 'say') return { k: 'say', id: `~${it.p.topic}~${it.p.no}` };
  if (it.k === 'quiz') for (const g of GRAMMAR) { const i = g.quiz.findIndex(q => q[0] === it.q && q[1] === it.a); if (i >= 0) return { k: 'quiz', id: `${g.id}#${i}` }; }
  return null;
}
const missGap = (x, g) => ({ k: 'gap', id: `${x.id}#${x.tokens.filter(t => t.gap).indexOf(g)}` });
/* f пустое: ошиблись снова, уже в этом разделе, запись остаётся на своём месте */
function missAdd(ref, a, f) {
  if (!ref) return;
  const i = S.miss.findIndex(m => missKey(m) === missKey(ref)), old = S.miss[i], x = { k: ref.k, id: ref.id, a: tidy(a || '', 160), d: dayKey(), f: f || old?.f || 'c', n: (old?.n || 0) + 1 };
  if (old && !f) S.miss[i] = x;
  else { if (old) S.miss.splice(i, 1); S.miss.push(x); if (S.miss.length > MISS_MAX) S.miss.shift(); }
}
/* Верный ответ с первого раза на тот же самый вопрос: ошибка исправлена, где бы его ни задали */
function missFix(ref) { const i = ref ? S.miss.findIndex(m => m.k === ref.k && m.id === ref.id) : -1; if (i >= 0) { S.miss.splice(i, 1); S.fixed++; } }
function missNote(it, ok) {
  if (it.k === 'pairs') it.miss.forEach(w => missAdd({ k: 'mean', id: w.id }, '', 'c'));
  else if (ok) missFix(missRef(it)); else missAdd(missRef(it), it.ans, X.kind === 'err' ? '' : 'c');
}

/* Ищет вопрос по записи и отдаёт функцию, которая его соберёт: варианты ответа подбираются долго и нужны не всегда.
   null: слово удалено или вопроса больше нет */
function missFind(m) {
  const cut = m.id.lastIndexOf('#'), id = cut < 0 ? m.id : m.id.slice(0, cut), n = +m.id.slice(cut + 1), o = { m: { k: m.k, id: m.id } };
  if (missWord(m.k) || m.k === 'art') { const w = wordById(m.id); return !w || (m.k === 'art' && !['en', 'ei', 'et'].includes(w.art)) ? null : () => Q[m.k === 'listen' && !canSay(w.no) ? 'back' : m.k](w, o); }
  if (m.k === 'form') { const w = wordById(id), r = w && formRows(w)[n]; return r ? () => Q.form(w, { ...o, r }) : null; }
  if (m.id[0] === '~') { const [, t, no] = m.id.split('~'), p = topicById(t) && PHRASES[t]?.find(x => x.no === no); return !p ? null : m.k === 'say' ? () => Q.say(p, o) : buildable(p.no) ? () => Q.build(p, o) : null; }
  if (m.k === 'build') { const s = sentencesOf([wordById(m.id)].filter(Boolean))[0]; return s ? () => Q.build(s, o) : null; }
  if (m.k === 'quiz') { const q = GRAMMAR.find(g => g.id === id)?.quiz[n]; return q ? () => Q.quiz(q, o) : null; }
  if (m.k === 'gap') {
    const x = TOPICS.flatMap(t => t.texts).find(y => y.id === id), g = x?.tokens.filter(t => t.gap)[n]; if (!g) return null;
    return () => { const ss = sentences(x.tokens), i = ss.findIndex(s => s.includes(g)), say = l => balance(l.map(plain).join(' ').replace(/\s+/g, ' ').trim());
      return Q.quiz([ss[i].map(t => t === g ? '___' : t.gap ? t.a : t.s).join('').trim(), g.a, g.wrong, g.note], { ...o, prev: say(ss.slice(Math.max(0, i - (g.ctx ? 3 : 1)), i)), next: g.ctx ? say(ss.slice(i + 1, i + 2)) : '', topic: id.split(':')[0] }); };
  }
  return null;
}
const missAsk = m => missFind(m)?.() || null;
/* Свежие впереди */
const misses = f => S.miss.filter(m => (!f || m.f === f) && missFind(m)).reverse();
const nMiss = n => plural(n, 'ошибка', 'ошибки', 'ошибок');
const missFrom = m => m.f === 'q' ? 'недельный тест' : m.f === 't' ? `текст «${TOPICS.flatMap(t => t.texts).find(x => x.id === m.id.slice(0, m.id.lastIndexOf('#')))?.no || ''}»` : 'занятие';
/* Ссылка под итогами занятия, текста и теста */
const missLink = (f, some = true) => some && misses(f).length ? `<p class="misslink">Ошибки сохранены, их можно пройти заново. <a href="#/errors${f ? '/' + f : ''}">Работа над ошибками</a></p>` : '';

function missRow(m) {
  const w = missWord(m.k) || m.k === 'art' ? wordById(m.id) : null, it = w ? { w, a: w.ru } : missAsk(m), nb = s => `<span lang="nb">${esc(s)}</span>`; let q, right = it.a, was = m.a, lang = ' lang="nb"', note = '';
  if (m.k === 'mean') { q = nb(w.no); lang = ''; }
  else if (['back', 'write', 'listen', 'art'].includes(m.k)) { q = esc(w.ru); right = w.no; if (m.k === 'art' && was) was += ' ' + w.base; }
  else if (m.k === 'form') { q = `${nb(it.w.no)}, ${esc(it.ask)}`; }
  else if (m.k === 'build') { q = esc(it.ru); right = it.no; }
  else if (m.k === 'say') { q = nb(it.p.no); lang = ''; }
  else { const dots = it.q.replace(/___\.?/, '…'); q = /[а-яё]/i.test(it.q.replace(/\(.*\)/, '')) ? esc(dots) : nb(dots); note = it.note; }
  return `<li><p>${q}</p><p>${was ? `<s${lang}>${esc(was)}</s>` : '<span class="muted">нет ответа:</span>'} <b${lang}>${esc(right)}</b></p>${note ? `<p class="muted">${esc(note)}</p>` : ''}<p class="muted from">${esc(missFrom(m)).replace(/^./, c => c.toUpperCase())}, ${dateRu(m.d)}${m.n > 1 ? `, ${plural(m.n, 'раз', 'раза', 'раз')}` : ''}</p></li>`;
}
let missShown = 30;
function vErrors(f) {
  if (!MISS_FROM[f]) f = '';
  const all = misses(), list = f ? all.filter(m => m.f === f) : all, n = Math.min(MISS_DECK, list.length);
  const head = band('Работа над ошибками', all.length ? 'Вопросы, на которые ты ответишь верно с первого раза, уйдут из списка.' : 'Здесь собираются неверные ответы из занятий, текстов и тестов.', { art: ['viskelær', 'blyant'] });
  if (!all.length) return head + `<div class="wrap narrow"><div class="finish plain">${art('viskelær', 'emptypic')}<h2>${S.fixed ? 'Все ошибки исправлены' : 'Ошибок пока нет'}</h2><p>${S.fixed ? `${plural(S.fixed, 'ошибка разобрана', 'ошибки разобраны', 'ошибок разобрано')} за всё время. ` : ''}Новые появятся здесь сами, как только в занятии, тексте или тесте попадётся неверный ответ.</p><div class="row mid"><a class="btn" href="#/learn">К занятиям</a></div></div></div>`;
  return head + `<div class="wrap narrow errpage"><nav class="seg links" aria-label="Откуда ошибки">${[['', 'Все'], ...Object.entries(MISS_FROM)].map(([k, name]) => `<a href="#/errors${k ? '/' + k : ''}"${k === f ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav>
    ${list.length ? `<div class="errgo">${nums([[list.length, 'ждут исправления'], ...(S.fixed ? [[S.fixed, 'уже исправлено']] : [])])}<a class="btn" href="#/drill/err${f ? '/' + f : ''}">Исправить ${plural(n, 'ошибку', 'ошибки', 'ошибок')}</a></div>
    <h2>Разбор</h2><ul class="errors">${list.slice(0, missShown).map(missRow).join('')}</ul>${list.length > missShown ? '<p class="row"><button class="btn quiet" data-act="missmore">Показать ещё</button></p>' : ''}` : `<p class="lead gapped">${{ c: 'В занятиях ошибок нет.', t: 'В текстах ошибок нет.', q: 'В тестах ошибок нет.' }[f]}</p>`}</div>`;
}
const MISS_ACT = { missmore() { const y = scrollY, at = missShown; missShown += 30; render(); scrollTo(0, y); const li = document.querySelectorAll('.errors li')[at]; if (li) { li.tabIndex = -1; li.focus({ preventScroll: true }); } } };
