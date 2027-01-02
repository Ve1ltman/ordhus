/* Упражнения. Один экран для всех видов: вопрос, сразу ответ, ошибки возвращаются в конце.
   X: { key, kind, id, title, back, items, i, total, right, bad, done, was } */
let X = null;
const DRILL = {
  day: ['Занятие дня', 'Повторение, новые слова и немного грамматики'],
  rep: ['Повторение', 'Слова из всех тем, которым пришёл срок'],
  hard: ['Трудные слова', 'Те, что не вспомнились хотя бы дважды'],
  write: ['Ответ с клавиатуры', 'Русское слово, норвежское пишешь целиком'],
  art: ['En, ei или et', 'Род существительных'],
  form: ['Формы слов', 'Прошедшее время, множественное число и другие'],
  build: ['Собрать предложение', 'Слова перемешаны, порядок за тобой'],
  listen: ['На слух', 'Услышать слово и узнать его'],
  pairs: ['Найти пару', 'Пять слов, пять переводов'],
  phr: ['Фразы', 'Готовые реплики для разговора'],
  rule: ['Проверка правила', ''],
  err: ['Работа над ошибками', 'Вопросы, на которые был неверный ответ'],
  level: ['Тест уровня', 'Слова, грамматика и чтение от A1 до C1']
};
const FORM_ASK = { n: ['определённая форма, «тот самый»', 'множественное число', 'определённая форма множественного числа, «те самые»'], v: ['настоящее время', 'прошедшее время', 'форма после har'], a2: ['форма для слов с et', 'множественное число'], a3: ['форма для слов с ei', 'форма для слов с et', 'множественное число'] };

const parts = w => w.ru.split(/,\s*/).map(s => s.replace(/\s*\(.*?\)/g, '').trim());
/* Неверные варианты: та же часть речи и тема, но без общих переводов с верным словом */
function others(w, n) {
  const fit = x => x !== w && x.no !== w.no && !isClose(x, w) && !parts(x).some(p => parts(w).includes(p));
  const near = shuffle(WORDS.filter(x => fit(x) && x.pos === w.pos && x.topic === w.topic)), lv = topicById(w.topic)?.lvl, peers = new Set(topicsOf(lv).map(t => t.id)), rest = shuffle(WORDS.filter(x => fit(x) && x.pos === w.pos && x.topic !== w.topic)), far = [...rest.filter(x => peers.has(x.topic)), ...rest.filter(x => !peers.has(x.topic))], any = shuffle(WORDS.filter(x => fit(x) && x.pos !== w.pos));
  const out = [];
  for (const x of [...near, ...far, ...any]) { if (out.length === n) break; if (!out.some(y => y.ru === x.ru || y.no === x.no)) out.push(x); }
  return out;
}
const Q = {
  intro: w => ({ k: 'intro', w }),
  mean: (w, o) => ({ k: 'mean', w, a: w.ru, opts: shuffle([w.ru, ...others(w, 3).map(x => x.ru)]), ...o }),
  back: (w, o) => ({ k: 'back', w, a: w.no, opts: shuffle([w.no, ...others(w, 3).map(x => x.no)]), ...o }),
  listen: (w, o) => ({ k: 'listen', w, a: w.no, opts: shuffle([w.no, ...others(w, 3).map(x => x.no)]), ...o }),
  write: (w, o) => ({ k: 'write', w, a: w.no, ...o }),
  art: (w, o) => ({ k: 'art', w, a: w.art, opts: ['en', 'ei', 'et'], ...o }),
  form: (w, o) => { const f = formRows(w), r = o?.r || shuffle(f)[0], ask = FORM_ASK[w.pos === 'a' ? 'a' + f.length : w.pos][r.i]; return { k: 'form', w, r, ask, a: r.a, ...o }; },
  build: (s, o) => { const t = tokensOf(s.no); return { k: 'build', no: s.no, ru: s.ru, w: s.w, topic: s.topic, end: s.no.match(/[.!?]$/)?.[0] || '', first: t[0], bank: shuffle(t.slice(1)), put: [], a: t.join(' '), ...o }; },
  quiz: (q, o) => ({ k: 'quiz', q: q[0], a: q[1], opts: shuffle([q[1], ...q[2]]), note: q[3], ...o }),
  say: (p, o) => ({ k: 'say', p, topic: p.topic, a: p.ru, opts: shuffle([p.ru, ...shuffle(PHRASES[p.topic].filter(x => x !== p)).slice(0, 2).map(x => x.ru)]), ...o }),
  pairs: ws => ({ k: 'pairs', ws, left: shuffle(ws), right: shuffle(ws), got: [], miss: [], cur: null })
};
const tokensOf = no => no.replace(/[.!?]$/, '').split(' ');
const buildable = no => { const n = tokensOf(no).length; return n >= 4 && n <= 9 && !/[.!?«»]/.test(no.slice(0, -1)); };
const sentencesOf = words => words.filter(w => w.ex && w.exRu && buildable(w.ex)).map(w => ({ no: w.ex, ru: w.exRu, w, topic: w.topic }));
const phrasesOf = id => (PHRASES[id] || []).filter(p => buildable(p.no));

/* Чем лучше слово запомнилось, тем труднее вопрос */
const dayRep = n => Math.min(n, Math.min(16, Math.max(8, Math.ceil(n / 2)))); // накопилось много: берём в занятие дня больше
const byStage = w => { const b = S.words[w.id]?.b || 0; return !b ? Q.mean(w) : b === 1 || w.pos === 'f' ? Q.back(w) : Q.write(w); };
/* Новые слова вперемешку: фраза, глагол, существительное, прилагательное, а не десять существительных подряд */
function freshOf(t, skip = []) {
  const box = ['f', 'v', 'n', 'a', 'd'].map(p => t.words.filter(w => w.pos === p && !known(w) && !skip.includes(w))), out = [];
  while (box.some(b => b.length)) box.forEach(b => { if (b.length) out.push(b.shift()); });
  return out.slice(0, freshCount(t));
}
function makeDrill(kind, id) {
  const t = topicById(id) || null, d = { kind, id, title: DRILL[kind][0], back: 'learn', items: [] };
  const pool = t ? t.words : WORDS.filter(known).length >= 20 ? WORDS.filter(known) : topicNow().words;
  const some = (list, n) => shuffle(list).slice(0, n);
  if (t) d.sub = t.ru;
  if (kind === 'day') {
    const w = t || topicById(S.week?.topic) || topicsOf(levelNow())[0], all = shuffle(WORDS.filter(due)).sort((a, b) => S.words[a.id].d < S.words[b.id].d ? -1 : 1), rep = all.slice(0, dayRep(all.length)), fresh = freshOf(w, rep);
    const a = rep.map(byStage), b = [];
    fresh.forEach((x, i) => { b.push(Q.intro(x)); if (i) b.push(Q.mean(fresh[i - 1], { soft: true })); });
    if (fresh.length) b.push(Q.mean(fresh[fresh.length - 1], { soft: true }));
    const base = w.words.filter(x => known(x) || fresh.includes(x)), c = // спрашиваем только то, что уже показали
      [...some(knownIn(w) >= 10 ? phrasesOf(w.id) : [], 1), ...some(sentencesOf(base), 1)].map(s => Q.build(s));
    c.push(...some(base.filter(x => x.pos === 'v'), 1).map(x => Q.form(x)), ...some(base.filter(x => x.pos === 'n' && formRows(x).length === 3), 1).map(x => Q.form(x)), ...some(base.filter(x => x.pos === 'n'), 2).map(x => Q.art(x)));
    d.items = [...a, ...b, ...shuffle([...fresh.map(x => Q.back(x)), ...c])]; d.sub = w.ru; d.topic = w.id; d.back = '';
  }
  if (kind === 'rep') d.items = some(WORDS.filter(due), 20).map(byStage);
  if (kind === 'hard') d.items = some(WORDS.filter(hard), 12).flatMap(w => [Q.mean(w, { soft: true }), Q.back(w)]);
  if (kind === 'write') d.items = some(pool.filter(w => w.pos !== 'f'), 12).map(w => Q.write(w));
  if (kind === 'art') d.items = some(pool.filter(w => w.pos === 'n'), 12).map(w => Q.art(w));
  if (kind === 'form') d.items = some(pool.filter(w => formRows(w).length), 10).map(w => Q.form(w));
  if (kind === 'build') d.items = some([...sentencesOf(pool), ...(t ? phrasesOf(t.id) : [])], 8).map(s => Q.build(s));
  if (kind === 'listen') d.items = some(pool.filter(w => canSay(w.no)), 10).map(w => Q.listen(w));
  if (kind === 'pairs') { const ws = shuffle(pool), groups = [[], [], []]; for (const w of ws) { const g = groups.find(x => x.length < 5 && !x.some(y => parts(y).some(p => parts(w).includes(p)) || y.no === w.no)); if (g) g.push(w); } d.items = groups.filter(g => g.length === 5).map(Q.pairs); }
  if (kind === 'phr') { const p = PHRASES[t ? t.id : topicNow().id]; d.items = shuffle(p).slice(0, 8).map(x => buildable(x.no) ? Q.build(x) : Q.say(x)); d.back = 'phrases/' + (t ? t.id : topicNow().id); }
  if (kind === 'rule') { const g = GRAMMAR.find(x => x.id === id); if (g) { d.items = g.quiz.map(q => Q.quiz(q)); d.sub = g.title; d.back = 'grammar/' + id; } }
  if (kind === 'err') { d.items = shuffle(misses(MISS_FROM[id] ? id : '').slice(0, MISS_DECK).map(missAsk)); d.back = 'errors' + (MISS_FROM[id] ? '/' + id : ''); }
  if (['ear', 'speak', 'aloud'].includes(kind)) Object.assign(d, startOral(kind, id, t || topicNow()));
  if (EXTRA[kind]) Object.assign(d, EXTRA[kind](t || topicNow()));
  if (kind === 'level') { Object.assign(d, startPlace(id)); d.sub = ''; d.back = 'level'; }
  return { ...d, key: kind + '/' + (id || ''), i: 0, right: 0, bad: [], count: d.items.filter(x => x.k !== 'intro' && x.k !== 'ready').length, was: litDay(dayKey()), done: false };
}

const EMPTY = { rep: 'Сегодня повторять нечего. Слова вернутся, когда придёт их срок.', hard: 'Трудных слов пока нет. Сюда попадают слова, которые не вспомнились дважды.', listen: 'Сейчас эти слова не прозвучат. Подключись к интернету или добавь норвежский голос в настройках речи системы.', rule: 'Такого правила в справочнике нет.', err: 'Исправлять пока нечего. Неверные ответы из занятий, текстов и тестов появятся здесь сами.' };
const again = it => { const o = { re: true }; return EXTRA_VIEW[it.k] ? { ...it, re: true, done: false, ok: false, ans: null, opts: it.opts && shuffle(it.opts) } : it.k === 'build' ? Q.build({ no: it.no, ru: it.ru, w: it.w, topic: it.topic }, o) : it.k === 'quiz' ? Q.quiz([it.q, it.a, it.opts.filter(x => x !== it.a), it.note], { ...o, prev: it.prev, next: it.next, topic: it.topic }) : it.k === 'say' ? Q.say(it.p, o) : it.k === 'form' ? Q.form(it.w, { ...o, r: it.r }) : it.k === 'speak' ? Q.speak(it, it.mode, it.lvl, o) : Q[it.k](it.w, { ...o, soft: it.soft }); };

/* Ответ принят: считаем, запоминаем, показываем разбор */
function settle(it, ok) {
  it.done = true; it.ok = ok; if (it.k !== 'ready' && it.k !== 'talk' && !isTest(X)) react(ok); // в проверках уровня ответ не выдаём
  const w = it.w, words = ['mean', 'back', 'write', 'listen'].includes(it.k) || (it.k === 'dikt' && !!w);
  if (X.kind === 'level') { if (ok && w) markKnown(w); }
  else if (words && !it.soft && (ok || !it.re)) mark(w, ok, it.re);
  if (!it.re && !isTest(X)) missNote(it, ok);
  if (!it.re) { if (ok) X.right++; else X.bad.push(it); logDay('c', w?.topic || it.topic || '', it.k === 'pairs' ? 5 : 1); }
  if (!ok && !it.re && it.k !== 'pairs' && !isTest(X)) X.items.push(again(it));
  save();
}
const noOf = it => it.w && it.k !== 'build' && it.k !== 'form' ? it.w.no : it.k === 'form' ? it.a : it.no || it.p?.no || '';
/* Начатое упражнение хранится до конца дня: перезагрузка и «назад» возвращают на тот же вопрос */
const XKEY = 'norsk-drill-v1';
const kept = () => { try { const a = JSON.parse(localStorage.getItem(XKEY)) || {}; return Object.fromEntries(Object.entries(a).filter(([, s]) => s && s.day === dayKey())); } catch { return {}; } };
const putKept = a => { try { if (Object.keys(a).length) localStorage.setItem(XKEY, JSON.stringify(a)); else localStorage.removeItem(XKEY); } catch { /* хранилище недоступно */ } };
const slotOf = key => /^(day|level|ear|speak)\//.test(key) ? key : 'other';
const begunX = key => { const s = kept()[slotOf(key)]; return s && s.key === key && !s.done ? s : null; };
function dropX(key) { const a = kept(); delete a[slotOf(key)]; putKept(a); }
function saveX() {
  const a = kept(), slot = slotOf(X.key); if (X.kind === 'level') Object.keys(a).forEach(k => { if (k.startsWith('level/')) delete a[k]; });
  if (!X.items.length || (!X.i && !X.items[0].done)) delete a[slot];
  else a[slot] = { day: dayKey(), key: X.key, done: X.done, n: X.i + 1 - (X.items[0].k === 'ready' ? 1 : 0), x: JSON.stringify(X, (k, v) => v instanceof Set ? { $s: [...v] } : v && v.id && v.topic && wordById(v.id) === v ? { $w: v.id } : v) };
  putKept(a);
}
function takeX(key) {
  const s = kept()[slotOf(key)]; if (!s || s.key !== key) return null;
  try { return JSON.parse(s.x, (k, v) => { if (v?.$w) { const w = wordById(v.$w); if (!w) throw 0; return w; } return v?.$s ? new Set(v.$s) : v; }); } catch { return null; }
}
function answerX(v) {
  const it = X.items[X.i]; if (!it || it.done) return;
  if (v && it.k === 'write' && !wordMatches(it.w, v) && twinOf(it.w, v)) { it.ans = v; const x = twinOf(it.w, v, true) || twinOf(it.w, v); it.twin = x.no; it.twinRu = twinOf(it.w, v, true) ? '' : x.ru; render(); say($('.twin').textContent); const f = $('#xfield'); f.focus({ preventScroll: true }); f.select(); return; }
  it.ans = v;
  const ok = v != null && (EXTRA_VIEW[it.k] ? extraOk(it, v) : it.k === 'write' ? wordMatches(it.w, v) : it.k === 'form' ? it.r.ok.some(a => norm(a) === (it.r.i === 2 ? norm(v).replace(/^har /, '') : norm(v))) : it.k === 'art' ? artOk(it.w, v) : it.k === 'talk' ? v !== TALK[2] : v === it.a || (it.k === 'build' && !!ORDERS[it.no]?.includes(v)));
  if (it.k === 'talk') it.a = v || '';
  stopRec(); settle(it, ok);
  if (X.kind === 'level') { placeNext(); save(); return stepX(); }
  if (isOral(X)) { oralNext(); save(); if (X.kind === 'ear') return stepX(); }
  if (S.opt.auto && noOf(it) && it.k !== 'talk' && canSay(noOf(it))) speak(noOf(it));
  stepAt = Date.now() + (ok ? 0 : 150); // второй быстрый Enter не должен закрыть разбор
  render(); say(ORAL_VIEW[it.k] ? oralNote(it).head : ok ? 'Верно' : (v == null ? 'Правильно: ' : 'Неверно. Правильно: ') + it.a); $('[data-act=xnext]')?.focus({ preventScroll: true }); if (X.kind === 'dia') seeChat();
}
let stepAt = 0; // второй щелчок двойного нажатия не должен отвечать на следующий вопрос
const early = () => Date.now() - stepAt < 350;
/* Второе нажатие из двойного не должно сразу закрыть экран итога */
addEventListener('click', e => { if (X?.done && early() && e.target.closest?.('.drill')) { e.preventDefault(); e.stopPropagation(); } }, true);
function stepX() {
  stepAt = Date.now(); stopRec(); hush();
  X.i++;
  if (X.i >= X.items.length) {
    X.done = true;
    if (X.kind === 'rule') { const old = S.rules[X.id]; if (!old || X.right >= old.s) S.rules[X.id] = { s: X.right, n: X.count }; save(); }
    if (X.kind === 'dia') { const old = S.talks[X.topic]; if (!old || X.right >= old.s) S.talks[X.topic] = { s: X.right, n: X.count }; save(); }
  } else { const it = X.items[X.i]; if (it.k === 'listen' || (it.k === 'intro' && S.opt.auto)) setTimeout(() => { if (X?.items[X.i] === it && canSay(it.w.no)) speak(it.w.no); }, 250); else if (it.k === 'ear' || it.k === 'speak') setTimeout(() => { if (X?.items[X.i] === it) cue(it); }, 350); else soundX(it); }
  render(); scrollTo(0, 0); glide($('.drill .question') || $('.drill .finish'), 22); if (X.kind === 'dia') seeChat();
  const f = $('#xfield'); if (f) f.focus({ preventScroll: true }); else (X.done ? main : $('.question h1') || main).focus({ preventScroll: true });
}
const soundX = it => { const s = heardOf(it); if (s) setTimeout(() => { if (X?.items[X.i] === it && canSay(s)) speak(s); }, 300); };
/* Одна буква мимо: подсказываем, что ответ почти верный */
function near1(a, b) {
  a = norm(a); b = norm(b); if (a === b || Math.abs(a.length - b.length) > 1 || b.length < 4) return false;
  let i = 0; while (i < a.length && a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}

/* Задание на слух, которое сейчас нечем прочитать: голос пропал или нет сети */
const isDeaf = it => !!it && !it.done && ((it.k === 'listen' && !canSay(it.w.no)) || (it.k === 'ear' && !canSay(it.text)) || ((it.k === 'dikt' || !!it.hear) && !canSay(it.hear || it.no)));
function vDrill() {
  const head = `<div class="xhead"><a class="xclose" href="#/${X.back}" aria-label="Закончить и выйти">${ic('no')}</a>`;
  if (!X.items.length) return `<div class="wrap narrow drill">${head}</div><div class="finish plain">${art(X.kind === 'listen' || X.kind === 'dikt' ? 'boble' : X.kind === 'err' ? 'viskelær' : 'klokke', 'emptypic')}<h1>${X.title}</h1><p>${EMPTY[X.kind] || 'Для этого упражнения пока мало слов.'}</p><div class="row mid"><a class="btn" href="#/${X.back}">${X.back === 'level' ? 'К уровням' : X.kind === 'err' ? 'К списку' : X.back ? 'К занятиям' : 'На пристань'}</a></div></div></div>`;
  if (X.done) return vDrillEnd();
  const it = X.items[X.i], lvl = isTest(X), at = lvl && STEPS.findIndex(s => s.id === (it.lvl || X.P.cur)), off = X.items[0].k === 'ready' ? 1 : 0;
  const opt = (o, i, lang) => { const cls = !it.done ? '' : o === it.a || (it.k === 'art' && artOk(it.w, o) && o === it.ans) ? ' class="yes"' : o === it.ans ? ' class="nope"' : ' class="rest"'; return `<button data-act="xpick" data-v="${esc(o)}"${cls}${it.done ? ' disabled' : ''}${lang ? ' lang="nb"' : ''}><kbd>${i + 1}</kbd><span>${esc(o)}</span>${it.done && cls !== ' class="rest"' ? ic(cls === ' class="yes"' ? 'ok' : 'no') : ''}</button>`; };
  const opts = (lang, cls = '') => `<div class="choices ${cls}">${it.opts.map((o, i) => opt(o, i, lang)).join('')}</div>`;
  const input = hint => `${hint ? `<p class="muted">${hint}</p>` : ''}<input class="field" id="xfield" lang="nb" value="${esc(it.ans || '')}"${it.done ? ' readonly' : ''} autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Ответ">${it.done ? '' : KEYS}`;
  let ask, body, w = it.w;
  if (it.k === 'intro') { ask = 'Новое слово'; body = `<p class="big" lang="nb">${noHtml(w)}</p>${sayBtn(w.no)}<p class="big ru">${esc(w.ru)}</p>${formsLine(w)}${w.ex ? `<div class="ex"><p lang="nb">${esc(w.ex)} ${sayBtn(w.ex, 'Прослушать пример')}</p><p>${esc(w.exRu)}</p></div>` : ''}`; }
  if (it.k === 'mean') { ask = `Что значит это слово?<span class="sr" lang="nb"> ${esc(w.no)}</span>`; body = `<p class="big" lang="nb">${noHtml(w)}</p>${sayBtn(w.no)}${opts()}`; }
  if (it.k === 'back') { ask = 'Как это по-норвежски?'; body = `<p class="big ru">${esc(w.ru)}</p>${opts(1)}`; }
  if (it.k === 'listen') { ask = 'Какое слово прозвучало?'; body = `<button class="loud" data-act="say" data-v="${esc(w.no)}">${ic('say')}Прослушать ещё раз</button>${opts(1)}`; }
  if (it.k === 'art') { ask = `Какой артикль у слова «${esc(w.ru)}»?`; body = `<p class="big" lang="nb"><span class="blank">${it.done ? esc(it.ok ? it.ans : it.a) : ''}</span> ${esc(w.base)}</p>${opts(1, 'three')}`; }
  if (it.k === 'write') { ask = `Напиши <span class="nb">по-норвежски</span> (${POS[w.pos]})`; body = `<p class="big ru">${esc(w.ru)}</p>${input(`Начинается на «${esc([...w.base][0])}»${w.pos === 'n' ? ', артикль писать не обязательно' : w.pos === 'v' ? ', инфинитив' : ''}`)}${it.twin && !it.done ? `<p class="twin" role="status"><b lang="nb">${esc(it.twin)}</b> ${it.twinRu ? `это «${esc(it.twinRu)}», а здесь нужно другое слово` : 'тоже подходит, но здесь нужно другое слово'}. Попробуй ещё раз, это не ошибка.</p>` : ''}`; }
  if (it.k === 'form') { ask = `Нужна ${it.ask}`; body = `<p class="big" lang="nb">${noHtml(w)}</p><p class="muted">${esc(w.ru)}</p>${input('')}`; if (it.ask[0] === 'м' || it.ask[0] === 'н' || it.ask.startsWith('прош')) ask = `Нужно ${it.ask}`; }
  if (it.k === 'quiz') { const code = /___/.test(it.q), latin = /[a-zæøå]/i.test(it.q.replace(/\(.*\)/, '')) && !/[а-я]/i.test(it.q.replace(/\(.*\)/, '')); ask = latin ? 'Что поставить в пропуск?' : 'Выбери ответ'; body = `${it.prev ? `<p class="prev" lang="nb">${esc(it.prev)}</p>` : ''}<p class="sentence"${latin ? ' lang="nb"' : ''}>${code ? esc(it.q).replace('___', `<span class="blank">${it.done ? esc(it.a) : ''}</span>`) : esc(it.q)}</p>${it.next ? `<p class="prev next" lang="nb">${esc(it.next)}</p>` : ''}${opts(1)}`; }
  if (it.k === 'read') { ask = esc(it.q); body = `<p class="reading" lang="nb">${esc(it.text)}</p>${opts()}`; }
  if (it.k === 'say') { ask = 'Что значит эта фраза?'; body = `<p class="sentence" lang="nb">${esc(it.p.no)}</p>${sayBtn(it.p.no)}${opts()}`; }
  if (it.k === 'build') {
    ask = 'Собери предложение';
    const line = [it.first, ...it.put.map(i => it.bank[i])];
    body = `<p class="sentence plain">${esc(it.ru)}</p><div class="line${it.done ? it.ok ? ' yes' : ' nope' : ''}" lang="nb"><span class="tile fixed">${esc(line[0])}</span>${it.put.map((b, k) => `<button class="tile" data-act="xback" data-v="${k}"${it.done ? ' disabled' : ''} aria-label="Убрать: ${esc(it.bank[b])}">${esc(it.bank[b])}</button>`).join('')}<span class="end">${it.end}</span></div>
      ${it.done ? '' : `<div class="bank" lang="nb">${it.bank.map((b, i) => `<button class="tile" data-act="xtile" data-v="${i}"${it.put.includes(i) ? ' disabled' : ''}>${esc(b)}</button>`).join('')}</div>`}`;
  }
  if (it.k === 'pairs') {
    ask = 'Найди пары'; const col = (side, list, f, lang) => `<div class="col"${lang ? ' lang="nb"' : ''}>${list.map((x, i) => { const g = it.got.includes(x); return `<button data-act="xpair" data-v="${side}${i}" aria-pressed="${it.cur?.side === side && it.cur.x === x}"${g ? ' disabled class="got"' : ''}>${f(x)}</button>`; }).join('')}</div>`;
    body = `<div class="pairs">${col('l', it.left, x => esc(x.no), 1)}${col('r', it.right, x => esc(x.ru))}</div>${it.done ? '' : `<p class="muted" id="pairmsg" role="status">${it.msg || 'Сначала слово, потом его перевод.'}</p>`}`;
  }
  const oral = ORAL_VIEW[it.k]?.(it, opts); if (oral) ({ ask, body } = oral); const extra = EXTRA_VIEW[it.k]?.(it, opts, input); if (extra) ({ ask, body } = extra);
  let note = ''; const typed = ['write', 'form', 'dikt'].includes(it.k) || (it.k === 'num' && !it.opts);
  if (it.done && oral && it.k !== 'ready') { const o = oralNote(it); note = `<div class="verdict ${it.ok ? 'yes' : 'nope'}" role="status">${ic(it.ok ? 'ok' : 'no')}<div><p><b>${o.head}</b></p>${o.more ? `<p class="why">${o.more}</p>` : ''}</div>${it.k === 'speak' ? sayBtn(it.no) : ''}</div>`; }
  else if (it.done && it.k !== 'intro') {
    const right = it.k === 'build' ? it.no : it.k === 'form' ? it.a : it.k === 'art' ? w.no : it.a;
    const almost = !it.ok && typed && it.ans && near1(bare(it.ans), bare(it.a));
    const other = it.ok && it.k === 'num' && typed && norm(it.ans) !== norm(it.a) ? `Можно и так. Чаще: <b lang="nb">${esc(it.a)}</b>` : it.ok && it.k === 'write' && bare(it.ans) !== bare(it.a) ? `Можно и так. Основной вариант: <b lang="nb">${esc(it.a)}</b>` : it.ok && it.k === 'form' && !it.a.split(' / ').some(a => norm(a) === norm(it.ans).replace(/^har /, '')) ? `Можно и так. Чаще: <b lang="nb">${esc(it.a)}</b>` : it.ok && it.k === 'build' && it.ans !== it.a ? `Можно и так. В примере: <b lang="nb">${esc(it.no)}</b>` : it.ok && it.k === 'art' && it.ans !== it.a ? `Можно и так. В словаре приложения: <b lang="nb">${esc(w.no)}</b>` : '';
    const more = extra ? extraNote(it) : it.k === 'quiz' ? esc(it.note) : it.k === 'say' || it.k === 'build' ? esc(it.k === 'say' ? it.p.note : '') : it.k === 'form' ? `<span lang="nb">${esc(w.forms)}</span>${it.ok ? '' : `. <a href="#/grammar/${w.pos === 'n' ? (it.r.i ? 'flertall' : 'bestemt') : w.pos === 'v' ? (it.r.i ? 'fortid' : 'presens') : 'adjektiv'}">Правило</a>`}` : it.k === 'pairs' ? (it.miss.length ? 'Перепутались: ' + it.miss.map(x => `<span lang="nb">${esc(x.no)}</span> (${esc(x.ru)})`).join(', ') : '') : w.ex ? `<span lang="nb">${esc(w.ex)}</span> ${esc(w.exRu)}` : '';
    note = `<div class="verdict ${it.ok ? 'yes' : it.k === 'pairs' ? 'part' : 'nope'}" role="status">${ic(it.ok || it.k === 'pairs' ? 'ok' : 'no')}<div><p><b>${it.ok ? 'Верно' : almost ? 'Почти, ошибка в одной букве' : it.k === 'pairs' ? 'Все пары найдены, но не сразу' : it.ans == null ? 'Запомни' : 'Неверно'}</b>${it.ok || it.k === 'pairs' ? (other ? '. ' + other : '') : `<span class="was">Правильно: <b${it.k === 'mean' || it.k === 'say' ? '' : ' lang="nb"'}>${esc(right)}</b></span>`}</p>${more ? `<p class="why">${more}</p>` : ''}</div>${noOf(it) ? sayBtn(noOf(it)) : ''}</div>`;
  }
  const deaf = isDeaf(it);
  if (deaf) { ask = 'Звука пока нет'; body = `<p class="lede">${it.k === 'ear' ? voice ? 'Без интернета голос не прочитает фразу. Ответы сохранены, проверку можно продолжить позже.' : 'На этом устройстве не нашёлся норвежский голос, а без него слух не проверить. Ответы сохранены, проверку можно продолжить позже.' : online() ? it.k === 'num' ? 'Норвежский голос на этом устройстве пропал.' : 'Норвежский голос на этом устройстве пропал, а записи этого слова нет.' : 'Без интернета это не прозвучит.'}</p>`; }
  const full = it.k === 'build' && it.put.length === it.bank.length;
  const foot = deaf ? (it.k === 'ear' ? '<a class="btn" href="#/level">К уровням</a>' : '<button class="btn" data-act="xdrop">Пропустить</button>') : it.k === 'intro' ? '<button class="btn quiet" data-act="xknow">Уже знаю</button><button class="btn" data-act="xnext">Понятно</button>' : it.done ? `<button class="btn" data-act="xnext">${X.i === X.items.length - 1 ? 'Закончить' : 'Дальше'}</button>`
    : oral ? oral.foot : it.k === 'pairs' ? '' : `<button class="btn quiet" data-act="xskip">Не знаю</button>${typed || it.k === 'build' ? `<button class="btn" data-act="xcheck"${typed ? (it.ans?.trim() ? '' : ' disabled') : full ? '' : ' disabled'}>Проверить</button>` : ''}`;
  return `<div class="wrap narrow drill">${head}${lvl ? `<ol class="climb" aria-label="Сейчас вопросы уровня ${STEPS[at].name}">${STEPS.map((s, i) => `<li class="${i === at ? 'now' : X.P.res[s.id]?.ok ? 'ok' : ''}">${s.name}</li>`).join('')}</ol><span class="xnum">${it.k === 'ready' ? '' : `Вопрос ${X.i + 1 - off}`}</span>` : `<div class="bar" role="progressbar" aria-label="Пройдено" aria-valuemin="0" aria-valuemax="${X.items.length - off}" aria-valuenow="${Math.max(0, X.i - off)}"><i style="width:${Math.max(0, X.i - off + (it.done ? 1 : 0)) / (X.items.length - off) * 100}%"></i></div><span class="xnum">${it.k === 'ready' ? '' : `${X.i + 1 - off} из ${X.items.length - off}`}</span>`}</div>${X.kind === 'day' ? `<p class="xsub">Тема «${esc(X.sub)}»</p>` : ''}
    <section class="question k-${it.k}${deaf ? ' deaf' : ''}">${picOf(w) && (it.k !== 'dikt' || it.done) ? art(picOf(w), it.done || !['mean', 'back', 'listen'].includes(it.k) ? 'qpic' : 'qpic wait') : ''}<h1 tabindex="-1">${ask}${it.re ? ' <span class="re">ещё раз</span>' : ''}</h1>${body}</section><div class="xdock${note ? ' has' : ''}">${note}<div class="xfoot row${/xskip|xknow|oself|btn quiet" data-act="oready/.test(foot) ? ' ends' : ''}">${foot}</div></div>${X.kind === 'level' || it.k === 'ear' ? '<p class="muted">Не угадывай: если не знаешь, так и отвечай, и уровень получится точнее.</p>' : ''}</div>`;
}
function vDrillEnd() {
  if (X.kind === 'level') return vPlaceEnd();
  if (isOral(X)) return vOralEnd();
  const lit = litDay(dayKey()), d = S.days[dayKey()], left = goalOf(d) - (d?.c || 0), n = streak();
  const fresh = lit && !X.was && once(X), lamp = endLamp(lit, fresh), intro = X.items.filter(q => q.k === 'intro').length;
  const seen = new Set(), rest = X.kind === 'day' || X.kind === 'rep' ? WORDS.filter(due).length : 0, more = rest ? `<button class="btn${X.kind === 'rep' ? '' : ' quiet'}" data-act="xrep">Повторить ещё ${nWords(Math.min(20, rest))}</button>` : '';
  const bad = X.bad.filter(q => { const id = q.k + (q.w?.id || q.no || q.q || q.p?.no), key = ['mean', 'back', 'write', 'listen', 'art'].includes(q.k) ? q.w.id : id; if (q.k === 'pairs' || seen.has(key)) return false; seen.add(key); return true; }), dt = topicById(X.topic) || topicNow(), next = X.kind === 'day' && dt.texts.findIndex(x => !S.texts[x.id]);
  const rem = X.kind === 'err' ? misses(MISS_FROM[X.id] ? X.id : '').length : 0;
  return `<div class="wrap narrow drill"><div class="finish">${fresh ? confetti() : ''}${lamp}<h1>${X.kind === 'err' && !misses().length ? 'Все ошибки исправлены' : X.kind === 'rule' && X.right === X.count ? 'Правило усвоено' : X.kind === 'dia' && X.right === X.count ? 'Разговор удался' : X.kind === 'day' ? 'Занятие дня пройдено' : 'Готово'}</h1><p>${X.kind === 'day' ? `Тема «${esc(X.sub)}». ` : X.title + '. '}${lit ? `${X.was ? 'Фонарь сегодня уже горит' : 'Фонарь на сегодня зажжён'}.` : `До фонаря осталось ${plural(left, 'задание', 'задания', 'заданий')}.`}</p>
    ${nums([[`${X.right} из ${X.count}`, X.kind === 'err' ? 'исправлено' : 'с первого раза'], ...(X.kind === 'err' && rem ? [[rem, plural(rem, 'осталась', 'осталось', 'осталось').replace(/^\d+ /, '')]] : []), ...(intro ? [[intro, plural(intro, 'новое слово', 'новых слова', 'новых слов').replace(/^\d+ /, '')]] : []), ...(n ? [[n, plural(n, 'день', 'дня', 'дней').replace(/^\d+ /, '') + ' подряд']] : [])])}
    <div class="row mid">${X.kind === 'day' && next >= 0 ? `<a class="btn" href="#/texts/${dt.id}/${next}">Прочитать текст</a>` : X.kind === 'rule' ? `<a class="btn" href="#/grammar">К справочнику</a>` : X.kind === 'rep' ? '' : X.kind === 'err' ? (rem ? `<button class="btn" data-act="xagain">Исправить ещё ${plural(Math.min(MISS_DECK, rem), 'ошибку', 'ошибки', 'ошибок')}</button><a class="btn quiet" href="#/${X.back}">К списку</a>` : misses().length ? '<a class="btn" href="#/errors">Остальные ошибки</a>' : '') : `<button class="btn" data-act="xagain">${X.kind === 'day' ? 'Ещё одно занятие' : 'Ещё раз'}</button>`}${more}<a class="btn quiet" href="#/${X.kind === 'day' ? '' : X.kind === 'phr' ? 'phrases/' + X.id : 'learn'}">${X.kind === 'day' ? 'На пристань' : X.kind === 'phr' ? 'К фразам' : 'К занятиям'}</a></div></div>
    ${bad.length ? `<h2 class="gapped">${X.kind === 'err' ? 'Ещё раз про эти' : 'Стоит повторить'}</h2><ul class="errors">${bad.map(q => { const no = EXTRA_VIEW[q.k] ? q.no : q.k === 'form' ? q.a : q.k === 'build' || q.k === 'speak' ? q.no : q.k === 'quiz' ? q.q.replace('___', q.a) : q.k === 'say' ? q.p.no : q.w.no, ru = EXTRA_VIEW[q.k] || q.k === 'build' || q.k === 'speak' ? q.ru : q.k === 'quiz' ? q.note : q.k === 'say' ? q.p.ru : q.k === 'form' ? `${q.w.no}: ${q.ask}` : q.w.ru; return `<li><p><b lang="nb">${esc(no)}</b></p><p class="muted">${esc(ru)}</p></li>`; }).join('')}</ul>` : ''}${X.kind === 'err' ? '' : missLink('c', X.bad.some(q => q.k === 'pairs' || missRef(q)))}${talkAll(X)}</div>`;
}

let pairTimer = 0;
const DRILL_ACT = {
  xpick: v => { if (!early()) answerX(v); }, xskip: () => { if (!early()) answerX(null); },
  xcheck() { const it = X.items[X.i]; if (it.k === 'build') { if (it.put.length === it.bank.length) answerX([it.first, ...it.put.map(i => it.bank[i])].join(' ')); } else { const v = $('#xfield').value; if (v.trim()) answerX(v); } },
  xnext() { if (early()) return; const it = X?.items[X.i]; if (it && (it.done || it.k === 'intro')) stepX(); },
  /* Слово знакомо: отмечаем, убираем вопросы о нём и берём вместо него следующее новое */
  xknow() {
    if (early()) return; const it = X.items[X.i], t = topicById(it.w.topic); if (it.k !== 'intro') return;
    markKnown(it.w); const rest = X.items.slice(X.i + 1).filter(q => q.w !== it.w), n = t.words.find(w => !known(w) && !X.items.some(q => q.w === w));
    X.items = [...X.items.slice(0, X.i), ...(n ? [Q.intro(n), Q.mean(n, { soft: true })] : []), ...rest, ...(n ? [Q.back(n)] : [])]; X.count = X.items.filter(q => q.k !== 'intro' && !q.re).length;
    save(); X.i--; stepX();
  },
  xshow() { const b = $('.bank .tile:not(:disabled)') && $('.bank'), d = $('.xdock'); if (b && d) { const over = b.getBoundingClientRect().bottom - d.getBoundingClientRect().top; if (over > 0) scrollBy(0, over + 8); } },
  xtile(v) { const it = X.items[X.i]; if (it.done || it.put.includes(+v)) return; it.put.push(+v); render(); DRILL_ACT.xshow(); if (it.put.length === it.bank.length) $('[data-act=xcheck]').focus({ preventScroll: true }); else if (byKey) $('.bank .tile:not(:disabled)')?.focus({ preventScroll: true }); },
  xback(v) { const it = X.items[X.i]; if (it.done) return; it.put.splice(+v, 1); render(); DRILL_ACT.xshow(); },
  xpair(v) {
    const it = X.items[X.i], side = v[0], x = (side === 'l' ? it.left : it.right)[+v.slice(1)]; if (it.done || it.got.includes(x)) return;
    if (!it.cur || it.cur.side === side) { it.cur = it.cur?.x === x ? null : { side, x }; if (side === 'l' && it.cur) speak(x.no); it.msg = ''; return render(); }
    const a = it.cur.x; it.cur = null;
    if (a === x) { it.got.push(x); it.msg = `Верно: ${esc(x.no)}, ${esc(x.ru)}.`; if (it.got.length === it.ws.length) { settle(it, !it.miss.length); render(); $('[data-act=xnext]')?.focus({ preventScroll: true }); return; } }
    else { const l = side === 'r' ? a : x; if (!it.miss.includes(l)) it.miss.push(l); it.msg = 'Это не пара, попробуй ещё.'; }
    render(); if (it.msg[0] === 'Э') { const p = $('.pairs'); p.classList.add('no'); clearTimeout(pairTimer); pairTimer = setTimeout(() => p.classList.remove('no'), 350); }
    if (byKey && !main.contains(document.activeElement)) $('.pairs button:not(:disabled)')?.focus({ preventScroll: true });
  },
  xdrop() { if (early()) return; const it = X.items[X.i]; X.items.splice(X.i, 1); if (!it.re) X.count--; X.i--; if (!X.items.length) { dropX(X.key); return go(X.back); } stepX(); },
  xrep() { dropX('rep/'); if (R[1] !== 'rep') return go('drill/rep'); X = makeDrill('rep', ''); render(true); startX(); },
  xagain() { X = makeDrill(X.kind, X.id); render(true); startX(); }
};
/* Первое задание тоже может звучать */
function startX() { const it = X?.items[X.i]; stepAt = Date.now(); if (it && !it.done && !X.done && ['ear', 'speak'].includes(it.k)) setTimeout(() => { if (X?.items[X.i] === it) cue(it); }, 350); if (it && !it.done && !X.done && (it.k === 'listen' || (it.k === 'intro' && S.opt.auto))) setTimeout(() => { if (X?.items[X.i] === it && canSay(it.w.no)) speak(it.w.no); }, 300); if (it && !it.done && !X.done) soundX(it); if (it && !X.done) ($('#xfield') || $('.question h1'))?.focus({ preventScroll: true }); }
function drillKeys(e, el, onBtn, typing) {
  if (!X || X.done || !X.items.length) return;
  const it = X.items[X.i];
  if (isDeaf(it)) { if (e.key === 'Enter' && !onBtn && !e.repeat && it.k !== 'ear') DRILL_ACT.xdrop(); return; }
  if (!typing && it.opts && !it.done && +e.key >= 1 && +e.key <= it.opts.length) { e.preventDefault(); if (e.repeat || early()) return; return answerX(it.opts[e.key - 1]); }
  if (e.key === 'Enter' && !e.repeat) {
    if (typing && !it.done) { e.preventDefault(); DRILL_ACT.xcheck(); }
    else if ((it.done || it.k === 'intro') && !onBtn) { e.preventDefault(); DRILL_ACT.xnext(); }
  }
  if (e.key === 'Backspace' && it.k === 'build' && !it.done && it.put.length) { e.preventDefault(); it.put.pop(); render(); }
}
