/* Слух и речь. Два теста: ear (понять услышанное) и speak (сказать вслух), и упражнение aloud.
   Уровень пройден: 4 верных из 5. Два промаха его останавливают, дальше как в основном тесте: вверх или вниз.
   Речь слушает служба браузера, если человек согласился, иначе он оценивает себя сам. */
const ORAL_NEED = 4, ORAL_STOP = 2, HEAR_OK = .75;
const RATE = { a: .85, b1: .95, b2: 1, c1: 1.05 }, LONG = { a: [3, 6], b1: [4, 8], b2: [4, 9], c1: [4, 11] };
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
Object.assign(DRILL, { ear: ['Проверка слуха', 'Фразы вслух, от простых к трудным'], speak: ['Проверка речи', 'Повторить, прочитать, ответить'], aloud: ['Сказать вслух', 'Повторить за голосом или прочитать'] });
EMPTY.ear = 'На этом устройстве нет норвежского голоса, поэтому слух здесь не проверить. На телефоне голос обычно есть или добавляется в настройках речи, а на компьютере открой сайт в Edge: там норвежские голоса встроены.';
const isOral = X => X.kind === 'ear' || X.kind === 'speak', isTest = X => X.kind === 'level' || isOral(X);

/* Для речи годятся короткие предложения без чисел и имён: их распознаватель пишет по-разному */
const NUMS = /^(to|tre|fire|fem|seks|sju|syv|åtte|ni|ti|elleve|tolv|(?:tret|fjor|fem|seks|syt|at|nit)ten|tjue\p{L}*|tretti|førti|femti|seksti|sytti|åtti|nitti|hundre|tusen|million\p{L}*)$/iu;
const sayable = (words, l) => sentencesOf(words).filter(s => { const t = tokensOf(s.no); return t.length >= LONG[l][0] && t.length <= LONG[l][1] && !/\d/.test(s.no) && !t.some((x, i) => NUMS.test(x) || (i && /^\p{Lu}/u.test(x))); });
const TALK = ['Без долгих пауз', 'С паузами, но мысль понятна', 'Пока не получается'];
Q.ear = (e, lvl) => ({ k: 'ear', text: e[0], q: e[1], a: e[2], opts: shuffle([e[2], ...e[3]]), lvl, plays: 0 });
Q.speak = (s, mode, lvl, o) => ({ k: 'speak', mode, no: s.no, ru: s.ru, topic: s.topic, a: s.no, lvl, tries: 0, ...o });
Q.talk = (e, lvl) => ({ k: 'talk', no: e[0], ru: e[1], a: '', opts: TALK, lvl });
function oralBlock(kind, l, used) {
  const pick = (list, n, key) => { const r = shuffle(list.filter(x => !used.has(key(x)))).slice(0, n); r.forEach(x => used.add(key(x))); return r; };
  if (kind === 'ear') return pick(ORAL[l].ear, 5, x => x[0]).map(e => Q.ear(e, l));
  const s = pick(sayable(topicsOf(l).flatMap(t => t.words), l), 4, x => x.no);
  return [...s.map((x, i) => Q.speak(x, voice && i % 2 ? 'echo' : 'read', l)), ...pick(ORAL[l].talk, 1, x => x[0]).map(e => Q.talk(e, l))];
}
function startOral(kind, id, t) {
  if (kind === 'ear' && !voice) return { back: 'level', items: [] };
  if (kind === 'aloud') { const l = t.lvl || 'a', all = sayable(t.words, l); return { items: all.length ? [{ k: 'ready' }, ...shuffle(all).slice(0, 8).map((s, i) => Q.speak(s, voice && i % 2 ? 'echo' : 'read', l))] : [] }; }
  const cur = stepById(id) ? id : S.place?.lvl || 'a', P = { cur, res: {}, used: new Set() };
  return { P, back: 'level', sub: '', items: [{ k: 'ready' }, ...oralBlock(kind, cur, P.used)] };
}
function oralNext() {
  const P = X.P, l = P.cur, done = X.items.filter(q => q.lvl === l && q.done), right = done.filter(q => q.ok).length, pass = right >= ORAL_NEED && (X.kind === 'ear' || done.some(q => q.k === 'talk')); // без ответа своими словами речь не засчитываем
  if (!pass && done.length - right < ORAL_STOP) return;
  P.res[l] = { r: right, n: done.length, ok: pass }; X.items.length = X.i + 1;
  const up = stepUp(l), down = stepDown(l), next = pass ? (up && !P.res[up] ? up : null) : down && !P.res[down] ? down : null;
  if (next) { P.cur = next; X.items.push(...oralBlock(X.kind, next, P.used)); return; }
  const low = STEPS.find(s => P.res[s.id] && !P.res[s.id].ok);
  S.oral[X.kind] = { d: dayKey(), lvl: low ? low.id : 'c1', full: !low, r: P.res, weak: [] };
}

/* ---------- микрофон ---------- */
let rec = null;
function stopRec() { const r = rec; rec = null; try { r?.abort(); } catch { /* уже остановлен */ } }
const flat = s => norm(s).replace(/[^a-z0-9]/g, '');
/* Насколько услышанное похоже на образец: от 0 до 1 */
function alike(a, b) {
  a = flat(a); b = flat(b); if (!a || !b) return 0;
  let row = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; }
  return 1 - row[b.length] / Math.max(a.length, b.length);
}
const REC_MSG = { 'not-allowed': 'Микрофон закрыт для этого сайта. Дальше оценивай себя сам, а доступ можно открыть в настройках браузера.', 'audio-capture': 'Микрофон не найден. Дальше оценивай себя сам.', network: 'Служба распознавания не отвечает. Дальше оценивай себя сам.' };
function hear(it) {
  stopRec(); if ('speechSynthesis' in window) speechSynthesis.cancel();
  const r = new SR(), heard = []; let why = ''; rec = r; r.lang = 'nb-NO'; r.maxAlternatives = 5; it.msg = '';
  r.onresult = e => { for (const x of e.results) for (const y of x) if (y.transcript.trim()) heard.push(y.transcript.trim()); };
  r.onerror = e => { why = e.error; };
  r.onend = () => {
    if (rec !== r) return; rec = null; if (X?.items[X.i] !== it || it.done) return;
    const best = heard.map(h => [alike(h, it.no), h]).sort((a, b) => b[0] - a[0])[0];
    if (best) { it.heard = best[1]; if (best[0] >= HEAR_OK) return endSpeak(it, true); if (++it.tries > 1) return endSpeak(it, false); it.msg = `Послышалось: «${best[1]}». Скажи ещё раз.`; }
    else if (why && !['no-speech', 'aborted'].includes(why)) { X.mic = 'self'; it.msg = REC_MSG[why === 'service-not-allowed' ? 'not-allowed' : why] || 'Этот браузер не распознаёт норвежский. Дальше оценивай себя сам.'; }
    else it.msg = 'Ничего не слышно. Нажми ещё раз и говори сразу.';
    render(); say(it.msg); ($('[data-act=oopen]') || $('[data-act=omic]'))?.focus({ preventScroll: true });
  };
  try { r.start(); } catch { rec = null; X.mic = 'self'; it.msg = REC_MSG.network; }
  render(); if (rec) say('Говори');
}
function endSpeak(it, ok) {
  if (it.done) return; stopRec(); it.ans = it.heard || it.no; settle(it, ok);
  if (X.kind === 'speak') oralNext();
  save(); render(); say(ok ? 'Засчитано' : 'Не совпало'); $('[data-act=xnext]')?.focus({ preventScroll: true });
}
/* Что прозвучит, когда задание открылось */
const cue = it => { const s = it.k === 'ear' ? it.text : it.k === 'speak' && it.mode === 'echo' ? it.no : ''; if (s && voice && canSay(s)) speak(s, RATE[it.lvl]); };

/* ---------- экраны ---------- */
const ORAL_VIEW = {
  ready() {
    if (X.kind === 'ear') return { ask: 'Проверь звук', body: `<p class="lede">Голос прочитает фразу, а ты выберешь ответ. Прослушать можно трижды.</p><button class="btn quiet" data-act="osound">${ic('say')} Проверить звук</button>`, foot: '<button class="btn" data-act="oready" data-v="self">Начать</button>' };
    return { ask: 'Сейчас придётся говорить вслух', body: `<p class="lede">${voice ? 'Прочитай предложение или повтори его за голосом.' : 'Прочитай предложение с экрана.'}${X.kind === 'speak' ? ' В конце каждого уровня ответь на вопрос своими словами.' : ''}</p>${SR ? `<p>Слушать может браузер: он отправит звук своей службе распознавания, в Chrome это Google, в Edge Microsoft, в Safari Apple. Ordhus запись не получает и не хранит. Можно обойтись без этого и ${voice ? 'просто сравнивать себя с образцом' : 'оценивать себя самому'}.</p>` : `<p>Этот браузер не умеет распознавать речь, поэтому ${voice ? 'сравнивай себя с образцом и оценивай сам' : 'оценивай себя сам'}.</p>`}`,
      foot: SR ? '<button class="btn quiet" data-act="oready" data-v="self">Без микрофона</button><button class="btn" data-act="oready" data-v="rec">Включить микрофон</button>' : '<button class="btn" data-act="oready" data-v="self">Начать</button>' };
  },
  ear(it, opts) { return { ask: esc(it.q), body: `<div class="hear">${it.plays < 2 ? `<button class="btn quiet" data-act="oplay">${ic('say')} Прослушать ещё раз</button>` : '<p class="muted">Больше прослушать нельзя.</p>'}</div>${opts()}`, foot: '<button class="btn quiet" data-act="xskip">Не знаю</button>' }; },
  speak(it) {
    if (!it.done && !(voice && canSay(it.no)) && it.mode === 'echo') it = { ...it, mode: 'read' }; // повторять не за кем
    const show = it.mode === 'read' || it.open || it.done, on = !!rec, self = X.mic !== 'rec';
    const body = `${show ? `<p class="sentence" lang="nb">${esc(it.no)}</p>` : '<p class="sentence blankline">Текст появится после ответа</p>'}${it.done || X.kind === 'aloud' || it.open ? `<p class="muted">${esc(it.ru)}</p>` : ''}
      ${it.done ? '' : `<div class="hear">${(it.mode === 'echo' || it.open) && voice ? `<button class="btn quiet" data-act="oplay"${on ? ' disabled' : ''}>${ic('say')} Прослушать</button>` : ''}${self ? '' : `<button class="btn mic${on ? ' on' : ''}" data-act="omic" aria-pressed="${on}">${ic('mic')} ${on ? 'Слушаю, говори' : 'Говорить'}</button>`}</div>${it.msg ? `<p class="heard" role="status">${esc(it.msg)}</p>` : ''}${self ? `<p class="muted">${!voice ? (it.open ? 'Получилось прочитать без запинок?' : 'Прочитай вслух, потом оцени себя.') : it.open ? 'Похоже получилось?' : 'Скажи вслух, потом сравни с образцом.'}</p>` : ''}`}`;
    const foot = it.done ? '' : `${it.open ? `<button class="btn quiet" data-act="oself" data-v="0">${voice ? 'Не похоже' : 'Пока нет'}</button><button class="btn" data-act="oself" data-v="1">${voice ? 'Похоже' : 'Получилось'}</button>` : `<button class="btn quiet" data-act="xskip">Не получается</button>${self ? '<button class="btn" data-act="oopen">' + (voice ? 'Сравнить' : 'Оценить') + '</button>' : ''}`}`;
    return { ask: it.mode === 'echo' ? 'Послушай и повтори' : 'Прочитай вслух', body, foot };
  },
  talk(it, opts) { return { ask: 'Ответь вслух своими словами', body: `<p class="sentence" lang="nb">${esc(it.no)}</p>${sayBtn(it.no)}<p class="muted">${esc(it.ru)}</p><p class="gapped">${{ a: 'Хватит двух коротких предложений.', b1: 'Говори примерно полминуты.', b2: 'Говори около минуты, приведи довод.', c1: 'Говори около минуты, возрази сам себе.' }[it.lvl]} Как получилось?</p>${opts()}`, foot: it.done ? '' : '<button class="btn quiet" data-act="xskip">Пропустить</button>' }; }
};
const oralNote = it => it.k === 'talk' ? { head: it.ok ? 'Принято' : 'Ничего, вернёмся к этому позже', more: 'Это твоя собственная оценка.' }
  : { head: it.ok ? 'Засчитано' : it.ans == null ? 'Запомни' : 'Не совпало', more: it.heard ? `Браузер услышал: <span lang="nb">${esc(it.heard)}</span>` : '' };
Object.assign(DRILL_ACT, {
  oready(v) { if (early()) return; X.mic = v; X.items[X.i].done = true; stepX(); },
  osound() { speak('Hei! Hører du meg?', .9); },
  oplay() { const it = X.items[X.i]; if (it.k === 'ear') { if (it.plays > 1) return; it.plays++; } cue(it.k === 'speak' ? { ...it, mode: 'echo' } : it); if (it.k === 'ear') render(); },
  omic() { const it = X.items[X.i]; if (it.done || early()) return; if (rec) { try { rec.stop(); } catch { /* уже остановлен */ } } else hear(it); },
  oopen() { const it = X.items[X.i]; if (early()) return; stepAt = Date.now(); it.open = true; it.msg = ''; if (voice) speak(it.no, RATE[it.lvl]); render(); $('[data-act=oself][data-v="1"]')?.focus({ preventScroll: true }); },
  oself(v) { if (early()) return; endSpeak(X.items[X.i], v === '1'); }
});
function vOralEnd() {
  const p = S.oral[X.kind], ear = X.kind === 'ear', s = stepById(p.lvl), idx = l => STEPS.findIndex(x => x.id === l), behind = S.place && idx(p.lvl) < idx(S.place.lvl), bad = X.items.filter(q => q.k !== 'ready' && q.done && !q.ok), other = ear ? 'speak' : 'ear', t = (topicNow().lvl === p.lvl ? topicNow() : placeTopic(p.lvl)).id;
  return `<div class="wrap narrow drill"><div class="finish"><p class="when">${ear ? 'Слух проверен' : 'Речь проверена'}</p><h1>${ear ? (p.full ? 'Ты понимаешь речь на C1' : `На слух тебе подходит уровень ${s.name}`) : p.full ? 'Ты справляешься с речью на C1' : `В речи тебе подходит уровень ${s.name}`}</h1>
      <p>${behind ? `Это ниже, чем ${stepById(S.place.lvl).name} по чтению и грамматике. Так бывает часто: ${ear ? 'узнать слово на слух труднее, чем в тексте.' : 'сказать труднее, чем узнать.'}` : S.place ? 'Это не отстаёт от чтения и грамматики.' : 'Чтобы узнать общий уровень, пройди и основной тест.'}</p>
      ${placeRows(p)}
      <div class="row mid">${S.oral[other] || (other === 'ear' && !voice) ? `<a class="btn" href="#/drill/${ear ? 'listen' : 'aloud'}/${t}">${ear ? 'Потренировать слух' : 'Потренировать речь'}</a>` : `<a class="btn" href="#/drill/${other}">${ear ? 'Проверить речь' : 'Проверить слух'}</a>`}<a class="btn quiet" href="#/level">Все уровни</a></div></div>
    <p class="muted">${ear ? 'Фразы читал голос устройства. Живые люди говорят быстрее и на диалектах, поэтому результат приблизительный.' : `${X.mic === 'rec' ? 'Браузер сверял, похоже ли сказанное на образец.' : 'Оценки ты ставил себе сам.'} Произношение и беглость точнее всего оценит учитель.`}</p>
    ${bad.length ? `<h2 class="gapped">Где не получилось</h2><ul class="errors">${bad.map(q => q.k === 'ear' ? `<li><p lang="nb">${esc(q.text)} ${sayBtn(q.text)}</p><p class="muted">${esc(q.q)} <b>${esc(q.a)}</b></p></li>` : `<li><p><b lang="nb">${esc(q.no)}</b> ${sayBtn(q.no)}</p><p class="muted">${esc(q.ru)}</p></li>`).join('')}</ul>` : ''}</div>`;
}
/* Две кнопки: после основного теста и на странице уровней */
const oralStarts = () => { const x = (k, name) => `<li><a href="#/drill/${k}"><b>${name}</b><small>${begunX(k + '/') ? `Продолжить, вопрос ${begunX(k + '/').n}` : S.oral[k] ? `Было ${stepById(S.oral[k].lvl).name}, ${dateRu(S.oral[k].d)}` : k === 'ear' && !voice ? 'Нужен норвежский голос' : DRILL[k][1]}</small></a></li>`; return `<ul class="starts">${x('ear', 'Проверить слух')}${x('speak', 'Проверить речь')}</ul>`; };
/* Голоса загружаются не сразу: пустое упражнение собираем заново */
function soundsBack() { // звук появился: оживляем задание, которое его ждало
  if (!X || X.done || R[0] !== 'drill') return;
  if (['listen', 'dikt'].includes(X.kind) && !X.i && (!X.items.length || (!X.items[0].done && X.count < 10))) { X = null; render(); return startX(); }
  if ($('.question.deaf') && !isDeaf(X.items[X.i])) { render(); startX(); }
}
addEventListener('online', soundsBack);
if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', () => { soundsBack(); if (voice && X && ((!X.items.length && X.kind === 'ear') || (!X.i && X.items[0]?.k === 'ready' && ['speak', 'aloud'].includes(X.kind)))) { X = null; render(); } });
