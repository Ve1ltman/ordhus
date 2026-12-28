/* Уровни: страница со всеми уровнями и тест, который подстраивается под ответы.
   Уровень пройден: 8 верных ответов из первых 10 или 10 из 14. Пять ошибок его останавливают.
   Пройден: вопросы труднее. Не пройден и ниже ещё не проверяли: вопросы легче. */
const NEED = 8, STOP = 5;
const stepUp = id => STEPS[STEPS.findIndex(s => s.id === id) + 1]?.id, stepDown = id => STEPS[STEPS.findIndex(s => s.id === id) - 1]?.id;

/* Вопросы одного уровня: слова из разных тем, грамматика от простой к трудной и короткий текст */
function placeBlock(l, used, extra) {
  const key = x => x.id || x[0], free = list => list.filter(x => !used.has(key(x))), take = x => { used.add(key(x)); return x; };
  const words = shuffle(topicsOf(l)).map(t => shuffle(free(t.words.filter(w => w.pos !== 'd')))[0]).slice(0, extra ? 2 : 5).map(take);
  const gaps = PLACE[l].gap, parts = extra ? 2 : 4, size = gaps.length / parts, picked = [];
  for (let i = 0; i < parts; i++) { const g = shuffle(free(gaps.slice(i * size, (i + 1) * size)))[0]; if (g) picked.push(take(g)); }
  const items = []; words.forEach((w, i) => { items.push(Q.mean(w)); if (picked[i]) items.push(Q.quiz(picked[i], { rule: picked[i][4] })); });
  if (!extra) { const r = take(shuffle(PLACE[l].read)[0]); items.splice(5, 0, { k: 'read', text: r[0], q: r[1], a: r[2], opts: shuffle([r[2], ...r[3]]) }); }
  return items.map(x => ({ ...x, lvl: l }));
}
function startPlace(id) {
  const cur = stepById(id) ? id : 'a', P = { cur, res: {}, used: new Set() };
  return { P, items: placeBlock(cur, P.used) };
}
/* После каждого ответа решаем, что спросить дальше */
function placeNext() {
  const P = X.P, l = P.cur, mine = X.items.filter(q => q.lvl === l), done = mine.filter(q => q.done), right = done.filter(q => q.ok).length, wrong = done.length - right, extra = mine.length > 10;
  const pass = right >= (extra ? NEED + 2 : NEED), fail = wrong >= STOP;
  if (!pass && !fail) { if (done.length === mine.length) X.items.push(...placeBlock(l, P.used, true)); return; }
  P.res[l] = { r: right, n: done.length, ok: pass };
  X.items.length = X.i + 1;
  const up = stepUp(l), down = stepDown(l), next = pass ? (up && !P.res[up] ? up : null) : down && !P.res[down] ? down : null;
  if (next) { P.cur = next; X.items.push(...placeBlock(next, P.used)); return; }
  const low = STEPS.find(s => P.res[s.id] && !P.res[s.id].ok); // самый простой уровень, который пока не даётся
  const lvl = low ? low.id : 'c1';
  S.place = { d: dayKey(), lvl, t: placeTopic(lvl, X.items).id, full: !low, r: P.res, weak: [...new Set(X.items.filter(q => q.rule && !q.ok).map(q => q.rule))].slice(0, 6) };
}

/* Тема, которую предложил тест, пока она не сдана */
const adviceTopic = p => { const t = topicById(p.t); return t && bestTest(t.id) < PASS ? t : placeTopic(p.lvl); };
/* С какой темы начать: первая несданная, где в тесте нашлось незнакомое слово */
function placeTopic(l, items = []) {
  const list = topicsOf(l), open = list.filter(t => bestTest(t.id) < PASS), bad = items.filter(q => q.w && !q.ok).map(q => q.w.topic), zero = l === 'a' && items.filter(q => q.ok && q.lvl === 'a').length < 4;
  return (zero ? null : open.find(t => bad.includes(t.id))) || open[0] || list[0];
}
const placeRows = p => `<ol class="ladder">${STEPS.map(s => { const r = p.r[s.id], i = STEPS.indexOf(s), at = STEPS.findIndex(x => x.id === p.lvl), here = s.id === p.lvl; return `<li class="${here ? 'here' : r?.ok || i < at ? 'ok' : ''}"><b>${s.name}</b><span>${r ? `верно ${r.r} из ${r.n}` : i < at ? 'проще, не спрашивали' : 'до него тест не дошёл'}</span><em>${here ? (p.full ? 'получается' : 'учить отсюда') : r?.ok || i < at ? 'уже знаешь' : 'впереди'}</em></li>`; }).join('')}</ol>`;
const weakRules = p => { const l = p.weak.map(id => GRAMMAR.find(g => g.id === id)).filter(g => g && STEPS.findIndex(s => s.id === (g.lvl || 'a')) <= STEPS.findIndex(s => s.id === p.lvl)); return l.length ? `<h2 class="gapped">Правила, которые стоит подтянуть</h2><ul class="textlist">${l.map(g => `<li><a href="#/grammar/${g.id}"><span><b>${esc(g.title)}</b><small>${esc(g.about)}</small></span></a></li>`).join('')}</ul>` : ''; };

function vPlaceEnd() {
  const p = S.place, s = stepById(p.lvl), t = placeTopic(p.lvl, X.items), bad = X.items.filter(q => !q.ok), sum = (n, f) => { const l = X.items.filter(f); return l.length ? `<li><span>${n}</span><b>${l.filter(q => q.ok).length} из ${l.length}</b></li>` : ''; };
  const zero = p.lvl === 'a' && p.r.a.r < 4, now = S.week && !S.week.passed && topicById(S.week.topic).lvl === p.lvl;
  return `<div class="wrap narrow drill"><div class="finish"><p class="when">Тест уровня пройден</p><h1>${p.full ? 'Уровень C1 тебе по силам' : zero ? 'Начинаем с самого начала' : `Тебе подходит уровень ${s.name}`}</h1>
      <p>${p.full ? 'Выше в приложении уровней нет. Бери темы C1 и отмечай «Уже знаю» там, где слово знакомо: останутся только новые.' : zero ? 'Первая тема научит здороваться, знакомиться и рассказывать о себе.' : p.lvl === 'a' ? `Кое-что ты уже знаешь.${now ? '' : bad.some(q => q.w?.topic === t.id) ? ' Начнём с темы, где нашлось незнакомое слово.' : ' Начнём с первой несданной темы.'}` : `Темы проще ${s.name} можно пропустить. Они остаются открытыми, если захочется вернуться.`}</p>
      ${placeRows(p)}
      <div class="row mid">${now ? `<a class="btn" href="#/">Продолжить тему «${esc(topicById(S.week.topic).ru)}»</a>` : `<button class="btn" data-act="week" data-v="${t.id}">Начать с темы «${esc(t.ru)}»</button>`}<a class="btn quiet" href="#/level">Все уровни</a></div>${!now && S.week && !S.week.passed && weekDay() <= 7 ? `<p class="muted gapped">Сейчас идёт неделя «${esc(topicById(S.week.topic).ru)}». Новая тема начнёт семь дней заново, выученные слова останутся.</p>` : ''}</div>
    <ul class="skills">${sum('Слова', q => q.k === 'mean')}${sum('Грамматика', q => q.k === 'quiz')}${sum('Чтение', q => q.k === 'read')}</ul>
    <h2 class="gapped">Слух и речь</h2><p class="muted">Этот тест смотрел на слова, грамматику и чтение. Понимать на слух и говорить обычно труднее, поэтому проверь их отдельно.</p>${oralStarts()}
    ${weakRules(p)}
    ${bad.length ? `<h2 class="gapped">Где были ошибки</h2><ul class="errors">${bad.map(q => q.k === 'mean' ? `<li><p><b lang="nb">${esc(q.w.no)}</b></p><p class="muted">${esc(q.w.ru)}</p></li>` : q.k === 'quiz' ? `<li><p><b lang="nb">${esc(q.q.replace('___', q.a))}</b></p><p class="muted">${esc(q.note)}</p></li>` : `<li><p lang="nb">${esc(q.text)}</p><p class="muted">${esc(q.q)} <b>${esc(q.a)}</b></p></li>`).join('')}</ul>` : ''}</div>`;
}

/* Страница уровней: программа, результат теста и сам тест */
function vLevel() {
  const p = S.place, now = levelNow(), done = !!S.week, half = Object.values(kept()).find(s => s.key.startsWith('level/') && !s.done);
  const start = (id, name, sub) => `<li><a href="#/drill/level/${id}" data-fresh><b>${name}</b><small>${sub}</small></a></li>`;
  return band('Уровни', 'От первых слов до C1. Начни там, где для тебя заканчивается знакомое.', { art: ['trapp', 'fjell'] }) + `<div class="wrap narrow levelpage">
    <section class="intro"><h2>${p ? 'Проверить ещё раз' : 'Узнать свой уровень'}</h2><p>${p ? `В прошлый раз, ${dateRu(p.d)}, подошёл уровень ${stepById(p.lvl).name}. ` : ''}Тест подстраивается под тебя: верные ответы ведут к вопросам труднее. Обычно это от 10 до 40 вопросов, у начинающих меньше. С чего начать?</p>${half ? `<div class="row"><a class="btn" href="#/drill/${half.key}">Продолжить тест, вопрос ${half.n}</a></div>` : ''}
      <ul class="starts${done ? ' three' : ''}">${done ? '' : `<li><button data-act="week" data-v="${topicsOf('a')[0].id}"><b>Я начинаю с нуля</b><small>Без теста, сразу первая тема</small></button></li>`}
      ${start('a', 'Знаю немного', 'Отдельные слова и простые фразы')}${start('b1', 'Могу поговорить', 'О себе, работе и планах')}${start('b2', 'Говорю уверенно', 'Читаю новости и спорю')}</ul></section>
    <h2>Слух и речь</h2><p class="muted">Две короткие проверки, в каждой не больше 20 заданий.</p>${oralStarts()}
    ${p ? `<h2 class="gapped">Последний результат</h2>${placeRows(p)}${weakRules(p)}` : ''}
    <h2 class="gapped">Программа</h2>${done && !S.week.passed && weekDay() <= 7 ? `<p class="muted">Сейчас идёт неделя «${esc(topicById(S.week.topic).ru)}». Другой уровень начнёт семь дней заново, выученные слова останутся.</p>` : ''}<ol class="program">${STEPS.map(s => { const list = topicsOf(s.id), words = list.flatMap(t => t.words), k = words.filter(known).length, ok = list.filter(t => bestTest(t.id) >= PASS).length, open = p?.lvl === s.id ? adviceTopic(p) : list.find(t => bestTest(t.id) < PASS) || list[0], here = done && s.id === now;
      return `<li class="${here ? 'here' : ''}"><h3>${s.name} <span>${s.title}</span></h3><p>${s.about}</p><p class="muted">${plural(list.length, 'тема', 'темы', 'тем')}, ${nWords(words.length)}. Сдано тем: ${ok}, знакомых слов: ${k}.</p><div class="row">${here ? '<a class="btn" href="#/">Продолжить</a>' : `<button class="btn quiet" data-act="week" data-v="${open.id}">Учить ${s.name}</button>`}<a class="btn quiet" href="#/topics/${s.id}">Темы</a></div></li>`; }).join('')}</ol>
    <p class="muted">Слова и правила разложены по сложности. Официальный экзамен это не заменяет.</p></div>`;
}
