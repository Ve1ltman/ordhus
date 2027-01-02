/* Страницы: занятия, словарь, прогресс, справочник, фразы, о приложении */

/* Шапка внутренних страниц: то же небо и та же улица, что на главной, окна в домиках настоящие */
function band(title, lead = '', o = {}) {
  if (o.art) return `<header class="band"><div class="wrap"><div class="band-text">${o.up || ''}<h1${o.lang ? ` lang="${o.lang}"` : ''}>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${o.extra || ''}</div><div class="band-art" aria-hidden="true">${o.art.map(a => a.length < 2 ? `<b>${a}</b>` : art(a)).join('')}</div></div></header>`;
  let x = 0;
  const row = topicsOf(o.lvl || levelNow()).map(t => { const g = `<g transform="translate(${x} 170)">${houseShape(t.i, litOf(t), bestTest(t.id) >= PASS)}</g>`; x += SHAPE[t.i % 12][0] + 12; return g; }).join('');
  return `<header class="band houses"><div class="wrap"><div class="band-text">${o.up || ''}<h1${o.lang ? ` lang="${o.lang}"` : ''}>${title}</h1>${lead ? `<p class="lead">${lead}</p>` : ''}${o.extra || ''}</div></div><svg class="row-houses" viewBox="0 0 ${x - 12} 170" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">${row}</svg></header>`;
}
const footer = () => `<div class="foot-pier" aria-hidden="true">${'<i></i>'.repeat(14)}</div><div class="wrap"><nav aria-label="Ещё"><a href="#/grammar">Справочник</a><a href="#/phrases">Фразы</a><a href="#/level">Уровни</a><a href="#/settings/remind">Напоминание</a><a href="#/settings">Настройки</a><a href="#/about">О&nbsp;приложении</a></nav><p>${esc(APP_NAME)}. Прогресс хранится только на этом устройстве.</p></div>`;

/* ---------- занятия ---------- */
function vLearn() {
  const t = topicNow(), wrong = misses().length, rep = WORDS.filter(due).length, hd = WORDS.filter(hard).length, put = WORDS.filter(later).length, st = S.star.length, mine = MINE.words.length, fresh = freshCount(t), day = 'day/' + (t.id === S.week?.topic ? '' : t.id), left = t.words.length - knownIn(t), tx = t.texts.filter(x => S.texts[x.id]).length, b = bestTest(t.id);
  const item = (i, href, pic, name, sub) => `<li><a href="#/${href}">${tile(pic, i)}<span><b>${name}</b><small>${sub}</small></span></a></li>`;
  return band('Занятия', 'Выбери тему и то, чем хочется заняться. Фонарь зажжёт любое занятие.', { art: ['blyant', 'sekk', 'bok'] }) + `<div class="wrap learn"><div class="tools">${topicSelect('learn')}</div>
    <a class="lesson" style="${paintOf(t.i)}" href="#/drill/${day}"><span class="lesson-lamp"><svg viewBox="-40 -112 80 116" aria-hidden="true">${lantern(0, 0, litDay(dayKey()))}</svg></span><span><b>Занятие дня</b><small>${[rep ? `повторить ${nWords(dayRep(rep))}` : '', fresh ? `новых слов: ${fresh}` : '', 'предложения и формы'].filter(Boolean).join(', ').replace(/^./, c => c.toUpperCase())}</small></span>${cluster(t, 'lesson-art')}<span class="btn">${begunX(day) ? 'Продолжить' : 'Начать'}</span></a>
    <h2>Слова и тексты</h2><ul class="signs trio">
      ${item(5, 'cards/' + t.id, 'ordbok', 'Карточки', left ? `Осталось выучить ${nWords(left)}` : 'Все слова темы выучены')}
      ${item(3, 'texts/' + t.id, 'avis', 'Тексты с пропусками', `Пройдено ${tx} из ${t.texts.length}`)}
      ${item(4, 'test/' + t.id, 'diplom', 'Недельный тест', b >= 0 ? `Лучший результат ${Math.round(b * 100)}%` : '20 вопросов по теме')}</ul>
    <h2>Упражнения</h2><ul class="signs">
      ${item(1, 'drill/dia/' + t.id, 'samtale', 'Разговор', S.talks[t.id] ? `${esc(TALKS[t.id].ru)}, верно ${S.talks[t.id].s} из ${S.talks[t.id].n}` : esc(TALKS[t.id].ru))}
      ${item(0, 'drill/write/' + t.id, 'blyant', ...DRILL.write)}
      ${item(8, 'drill/art/' + t.id, 'nøkkel', ...DRILL.art)}
      ${item(5, 'drill/form/' + t.id, 'tannhjul', ...DRILL.form)}
      ${item(10, 'drill/build/' + t.id, 'brikker', ...DRILL.build)}
      ${item(3, 'drill/pairs/' + t.id, 'ski', ...DRILL.pairs)}
      ${t.words.filter(w => canSay(w.no)).length >= 4 ? item(4, 'drill/listen/' + t.id, 'øre', ...DRILL.listen) : ''}
      ${dictWords(t).length >= 4 ? item(9, 'drill/dikt/' + t.id, 'hodetelefoner', ...DRILL.dikt) : ''}
      ${item(6, 'drill/aloud/' + t.id, 'ropert', ...DRILL.aloud)}
      ${item(7, 'quick', 'stoppeklokke', 'Минута на скорость', S.best ? `Твой рекорд: ${S.best}` : 'Верный ли это перевод? 60 секунд')}</ul>
    <h2>Числа и время</h2><ul class="signs">
      ${item(3, 'drill/num', 'sifre', ...DRILL.num)}
      ${item(0, 'drill/clock', 'ur', ...DRILL.clock)}
      ${item(8, 'drill/date', 'kalender', ...DRILL.date)}</ul>
    <h2>Повторение по всем темам</h2><ul class="signs">
      ${item(0, 'drill/rep', 'klokke', 'Повторение', rep ? `Пора вспомнить ${nWords(rep)}` : 'На сегодня всё повторено')}
      ${item(1, 'errors', 'viskelær', 'Работа над ошибками', wrong ? `${wrong === 1 ? 'Ждёт' : 'Ждут'} исправления: ${nMiss(wrong)}` : 'Неверные ответы из занятий, текстов и тестов')}
      ${item(8, put ? 'cards/later' : 'cards/' + t.id, 'sekk', 'Отложенные', put ? nWords(put) : 'Сюда ложатся карточки с ответом «Не знаю»')}
      ${item(5, 'drill/hard', 'fjell', 'Трудные слова', hd ? nWords(hd) : 'Пока таких нет')}
      ${item(3, st ? 'cards/star' : 'words', 'stjerne', 'Избранные', st ? nWords(st) : 'Отметь слова звёздочкой в словаре')}</ul>
    <h2>Ещё</h2><ul class="signs">
      ${item(4, mine ? 'cards/mine' : 'words/add', 'penn', 'Мои слова', mine ? nWords(mine) : 'Добавь слова, которые встретились тебе')}
      ${item(6, 'phrases/' + t.id, 'boble', 'Фразы', 'Готовые реплики по теме')}
      ${item(11, 'level', 'trapp', 'Твой уровень', S.place ? `По тесту ${stepById(S.place.lvl).name}, можно проверить ещё раз` : 'Тест от A1 до C1')}
      ${item(10, 'grammar', 'tavle', 'Справочник', `Правил изучено: ${GRAMMAR.filter(g => S.rules[g.id]?.s === S.rules[g.id]?.n && S.rules[g.id]).length} из ${GRAMMAR.length}`)}</ul></div>`;
}

/* ---------- словарь ---------- */
let W = { q: '', f: 'all', t: 'all', open: null, n: 60, add: false, msg: '', form: {} };
const starBtn = (w, name = w.no) => `<button class="star" data-act="star" data-v="${esc(w.id)}" data-n="${esc(name)}" aria-pressed="${starred(w)}" aria-label="${starred(w) ? 'Убрать из избранных' : 'В избранные'}: ${esc(name)}">${ic('star')}</button>`;
const stageOf = w => { const s = S.words[w.id]; return !s ? 'Новое слово' : !s.b ? 'Пока не запомнилось' : isDue(s.d) ? 'Пора повторить' : `Повторение ${dateRu(s.d)}`; };
const dot = w => `<span class="dot ${known(w) ? 'on' : S.words[w.id] ? 'off' : ''}"><span class="sr">${known(w) ? 'знаю' : S.words[w.id] ? 'не знаю' : 'новое'}</span></span>`;
/* Одна строка словаря; раскрывается в карточку слова */
function wordRow(w) {
  const open = W.open === w.id, f = open ? formRows(w) : [];
  return `<li class="${open ? 'open' : ''}"><span class="mark">${thumb(w)}${dot(w)}</span><button class="wopen" data-act="wopen" data-v="${esc(w.id)}" aria-expanded="${open}"><span class="w" lang="nb">${noHtml(w)}</span><span class="tr">${esc(w.ru)}</span></button>${sayBtn(w.no)}${starBtn(w)}
    ${open ? `<div class="wmore">${f.length ? `<dl class="ftable">${f.map(x => `<div><dt>${x.name}</dt><dd lang="nb">${w.pos === 'v' && x.i === 2 ? 'har ' : ''}${esc(x.a)}</dd></div>`).join('')}</dl>` : ''}
      ${w.ex ? `<div class="wex"><p lang="nb">${esc(w.ex)} ${sayBtn(w.ex, 'Прослушать пример')}</p><p class="muted">${esc(w.exRu)}</p></div>` : ''}
      <p class="muted">${POS[w.pos][0].toUpperCase() + POS[w.pos].slice(1)}, ${w.topic === 'mine' ? 'добавлено тобой' : `тема <a href="#/topics/${w.topic}">«${esc(topicById(w.topic).ru)}»</a>`}. ${stageOf(w)}.</p>
      <div class="row">${known(w) ? `<button class="btn quiet" data-act="wforget" data-v="${esc(w.id)}">Учить заново</button>` : `<button class="btn quiet" data-act="wknow" data-v="${esc(w.id)}">Уже знаю</button>`}${w.topic === 'mine' ? `<button class="btn bad" data-act="wdel" data-v="${esc(w.id)}">${W.del === w.id ? 'Точно удалить' : 'Удалить'}</button>` : ''}</div></div>` : ''}</li>`;
}
const WF = { all: ['Все', () => true], new: ['Новые', w => !known(w)], known: ['Знаю', known], later: ['Отложенные', later], due: ['Повторить', due], hard: ['Трудные', hard], star: ['Избранные', starred], mine: ['Мои', w => w.topic === 'mine'] };
const latin = (s, ae = 'a') => s.normalize('NFC').toLowerCase().trim().replace(/\s+/g, ' ').replace(/å/g, 'a').replace(/ø/g, 'o').replace(/æ/g, ae);
function findWords() {
  const q = norm(W.q), easy = /[æøå]/i.test(W.q) ? '' : latin(W.q).replace(/^(en|ei|et|a) (?=.)/, ''), rq = W.q.trim().toLowerCase().replace(/ё/g, 'е'), ru = /[а-яё]/i.test(W.q);
  const list = WORDS.filter(w => (W.t === 'all' || w.topic === W.t || topicById(w.topic)?.lvl === W.t) && WF[W.f][1](w));
  if (!q) return list.slice().sort((a, b) => a.base.localeCompare(b.base, 'nb'));
  const rank = w => {
    if (ru) { const r = w.ru.toLowerCase().replace(/ё/g, 'е'); return r === rq || r.split(/,\s*/).includes(rq) ? 0 : r.startsWith(rq) ? 1 : r.split(/[\s,(]+/).some(p => p.startsWith(rq)) ? 2 : r.includes(rq) ? 3 : 9; }
    const b = norm(w.base), qq = q.replace(/^(en|ei|et|aa) (?=.)/, ''), forms = formRows(w).flatMap(f => f.ok).map(norm);
    const p = easy && [latin(w.base), latin(w.base, 'e')], near = f => p && p.some(f); // без норвежской раскладки пишут brod, ga, laerer
    return b === qq ? 0 : forms.includes(qq) ? 1 : near(x => x === easy) ? 1.5 : b.startsWith(qq) ? 2 : near(x => x.startsWith(easy)) ? 2.5 : forms.some(x => x.startsWith(qq)) ? 3 : b.includes(qq) ? 4 : near(x => x.includes(easy)) ? 5 : 9;
  };
  return list.map(w => [rank(w), w]).filter(x => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].base.localeCompare(b[1].base, 'nb')).map(x => x[1]);
}
function wordList() {
  const l = findWords(), none = W.f === 'mine' && !MINE.words.length ? 'Своих слов пока нет. Добавь первое кнопкой выше.' : W.f === 'star' && !S.star.length ? 'Избранных пока нет. Нажми звёздочку рядом со словом.' : W.f === 'hard' ? 'Трудных слов нет. Они появятся, если слово дважды не вспомнится.' : W.f === 'due' ? 'Сегодня повторять нечего.' : W.f === 'later' ? 'Отложенных слов нет. Они появятся, если нажать «Не знаю» на карточке.' : W.f === 'known' ? 'Здесь появятся слова, которые ты выучишь.' : W.q ? 'Ничего не нашлось. Проверь написание или добавь слово в свои.' : 'Все слова выучены.';
  return `<p class="count" role="status">${l.length ? nWords(l.length) : ''}</p>${l.length ? `<ul class="words dict">${l.slice(0, W.n).map(wordRow).join('')}</ul>${l.length > W.n ? `<div class="row mid"><button class="btn quiet" data-act="wmore">Показать ещё ${Math.min(60, l.length - W.n)}</button></div>` : ''}` : `<div class="finish plain">${art('ordbok', 'emptypic')}<p>${none}</p></div>`}`;
}
function vWords() {
  const cards = { star: S.star.length, hard: WORDS.filter(hard).length, due: WORDS.filter(due).length, later: WORDS.filter(later).length, mine: MINE.words.length }[W.f];
  return band('Словарь', `${nWords(BASE.length)} из ${TOPICS.length} тем${MINE.words.length ? ` и ${MINE.words.length} ${MINE.words.length % 10 === 1 && MINE.words.length % 100 !== 11 ? 'своё' : 'своих'}` : ''}, с формами и примерами.`, { art: ['Æ', 'Ø', 'Å'] }) + `<div class="wrap narrow dictpage">
    <div class="find"><label class="search">${ic('find')}<input type="search" id="wq" value="${esc(W.q)}" placeholder="Норвежское или русское слово" aria-label="Поиск по словарю" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search"></label>${KEYS}</div>
    <div class="chips" role="group" aria-label="Какие слова показать">${Object.entries(WF).map(([k, v]) => `<button data-act="wf" data-v="${k}" aria-pressed="${W.f === k}">${v[0]}</button>`).join('')}</div>
    <div class="tools"><label class="pick"><span>Тема</span><select aria-label="Тема" data-change="wt"><option value="all">Все</option>${topicOptions(W.t, s => `<option value="${s.id}"${s.id === W.t ? ' selected' : ''}>Весь уровень ${s.name}</option>`)}</select></label>
      ${cards ? `<a class="btn quiet" href="#/cards/${W.f}">Учить карточками</a>` : ''}<button class="btn quiet" data-act="wadd" aria-expanded="${W.add}">${ic('plus')}Добавить слово</button></div>
    ${W.add ? `<form class="addword" id="addword"><h2>Своё слово</h2><p class="muted">Существительные пиши с артиклем: en, ei или et. Глаголы с å.</p>
      <label>По-норвежски<input name="no" value="${esc(W.form.no || '')}" lang="nb" maxlength="60" required autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="en brygge"></label>${KEYS}<label>Перевод<input name="ru" value="${esc(W.form.ru || '')}" maxlength="80" required autocomplete="off" placeholder="причал"></label>
      <label>Пример, если есть<input name="ex" value="${esc(W.form.ex || '')}" lang="nb" maxlength="160" autocomplete="off" spellcheck="false" placeholder="Båten ligger ved brygga."></label>${W.msg ? `<p class="warn" role="alert">${W.msg}</p>` : ''}<div class="row"><button class="btn" type="submit">Сохранить слово</button><button class="btn quiet" type="button" data-act="wadd">Закрыть</button></div></form>` : ''}
    <div id="wlist">${wordList()}</div></div>`;
}
const redrawWords = () => { $('#wlist').innerHTML = wordList(); };
function addWord(f) {
  const no = tidy(f.no.value, 60).replace(/^(En|Ei|Et|Å) /, m => m.toLowerCase()), ru = tidy(f.ru.value, 80), ex = tidy(f.ex.value, 160);
  if (!no || !ru) return;
  W.msg = /[а-яё]/i.test(no) ? 'В первой строке нужно норвежское слово.' : S.mine.some(x => norm(x.no) === norm(no)) ? 'Такое слово у тебя уже есть.' : S.mine.length >= 1000 ? 'Поместится не больше 1000 своих слов.' : '';
  if (W.msg) { render(); $('#addword input').focus(); return; }
  const pos = /^(en|ei|et) \S+$/.test(no) ? 'n' : /^å \S/.test(no) ? 'v' : 'f';
  S.mine.push({ no, ru, pos, ex }); syncMine(S.mine); save(); W.f = 'mine'; W.t = 'all'; W.q = ''; W.open = null; W.form = {};
  render(); toast(lost ? `Слово «${no}» добавлено, но браузер его не сохранил.` : `Слово «${no}» сохранено.`); const i = $('#addword input'); i?.focus();
}

/* ---------- прогресс ---------- */
/* Календарь занятий: длинный дом, окно на каждый день, 16 недель */
function calendar() {
  const N = innerWidth < 520 ? 13 : 20, today = dayKey(), wd = (fromKey(today).getDay() + 6) % 7, start = addDays(today, -wd - (N - 1) * 7), s = 15, g = 6, W0 = N * (s + g) + 20, H0 = 7 * (s + g) + 14;
  let win = '', months = '', lit = 0, last = -1, lx = -99;
  for (let c = 0; c < N; c++) for (let r = 0; r < 7; r++) {
    const k = addDays(start, c * 7 + r); if (k > today) continue;
    const on = litDay(k), x = 13 + c * (s + g), y = 46 + r * (s + g); if (on) lit++;
    win += `<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="1.5" class="win${on ? ' on' : ''}${k === today ? ' now' : ''}"><title>${dateRu(k)}: ${on ? 'занятие было' : k === today ? 'фонарь ещё не горит' : 'без занятия'}</title></rect>`;
    const m = fromKey(k).getMonth(); if (r === 0 && m !== last) { last = m; if (x - lx > 34) { months += `<text x="${x}" y="${46 + H0 + 12}">${fromKey(k).toLocaleDateString('ru', { month: 'short' }).replace('.', '')}</text>`; lx = x; } }
  }
  const days = ['пн', '', 'ср', '', 'пт', '', 'вс'].map((d, r) => d ? `<text x="-8" y="${58 + r * (s + g)}" text-anchor="end">${d}</text>` : '').join('');
  return { lit, weeks: N, svg: `<svg class="longhouse" viewBox="-30 0 ${W0 + 38} ${H0 + 64}" role="img" aria-label="За ${plural(N, 'неделю', 'недели', 'недель')} занятия были ${plural(lit, 'день', 'дня', 'дней')}"><rect x="${W0 * .78}" y="4" width="14" height="30" fill="#6d5a52"/><path d="M4 ${40}V${46 + H0 - 6}H${W0 + 2}V40Z" class="wall"/><path d="M-4 42L26 12H${W0 - 20}L${W0 + 8} 42Z" class="roof"/>${win}<rect x="-30" y="${46 + H0 - 6}" width="${W0 + 60}" height="6" class="pier"/><g class="lbl">${months}${days}</g></svg>` };
}
function vProgress() {
  const k = WORDS.filter(known), st = [['Новые', w => !known(w)], ['Знакомые', w => { const b = S.words[w.id]?.b || 0; return b > 0 && b < 3; }], ['Закрепляются', w => { const b = S.words[w.id]?.b; return b === 3 || b === 4; }], ['Надолго', w => S.words[w.id]?.b >= 5]].map(([n, f]) => [n, WORDS.filter(f).length]);
  const cal = calendar(), now = streak(), best = bestStreak(), today = dayKey();
  const soon = Array.from({ length: 7 }, (_, i) => { const d = addDays(today, i); return [i ? fromKey(d).toLocaleDateString('ru', { weekday: 'short' }) : 'сегодня', (i ? k.filter(w => S.words[w.id].d === d) : WORDS.filter(due)).length, d]; }), top = Math.max(1, ...soon.map(x => x[1]));
  const hist = S.tests.slice().reverse().slice(0, 8), total = Object.values(S.days).reduce((a, d) => a + d.c, 0);
  if (!Object.keys(S.words).length && !S.tests.length && !Object.keys(S.days).length) return band('Прогресс', 'Здесь появятся дни занятий, выученные слова и результаты тестов.', { art: ['graf', 'diplom', 'krone'] }) + `<div class="wrap"><div class="finish plain"><h2>Пока пусто</h2><p>Пройди первое занятие, и в этом доме загорится окно.</p>${cal.svg}<div class="row mid"><a class="btn" href="#/drill/day">Начать занятие</a><a class="btn quiet" href="#/level">Узнать свой уровень</a></div></div>${milestones()}</div>`;
  return band('Прогресс', now > 1 ? `${plural(now, 'день', 'дня', 'дней')} подряд${best > now ? `, лучшая серия ${best}` : ', это твоя лучшая серия'}.` : best > 1 ? `Лучшая серия: ${plural(best, 'день', 'дня', 'дней')} подряд.` : 'Дни занятий, слова и тесты.', { art: ['graf', 'diplom', 'krone'] }) + `<div class="wrap prog">
    <section><h2>Дни занятий</h2><p class="muted">Окно горит, если в этот день было занятие. За ${plural(cal.weeks, 'неделю', 'недели', 'недель')}: ${plural(cal.lit, 'день', 'дня', 'дней')}.</p><div class="calrow">${cal.svg}<dl><div><dt>Сейчас подряд</dt><dd>${plural(now, 'день', 'дня', 'дней')}</dd></div><div><dt>Лучшая серия</dt><dd>${plural(best, 'день', 'дня', 'дней')}</dd></div><div><dt>Всего дней с занятиями</dt><dd>${Object.keys(S.days).filter(litDay).length}</dd></div><div><dt>Всего ответов</dt><dd>${total}</dd></div></dl></div></section>
    <section class="two"><div><h2>Слова</h2><p class="total"><b>${k.length}</b> из ${WORDS.length} ты уже знаешь</p>
      <div class="stages" aria-hidden="true">${st.map(([, n], i) => n ? `<i class="s${i}" style="flex-grow:${n}"></i>` : '').join('')}</div><ul class="legend">${st.map(([n, c], i) => `<li><i class="s${i}"></i>${n}<b>${c}</b></li>`).join('')}</ul>
      <p class="muted">Слово становится прочнее каждый раз, когда вспоминается в срок.</p></div>
    <div><h2>Повторения на неделю</h2><ul class="soon">${soon.map(([n, c, d]) => `<li title="${dateRu(d)}: ${nWords(c)}"><b>${c || ''}</b><i style="height:${c ? Math.max(6, c / top * 90) : 2}px"></i><span>${n}</span></li>`).join('')}</ul>${soon[0][1] ? `<a class="btn quiet" href="#/drill/rep">Повторить сегодняшние</a>` : '<p class="muted">На сегодня всё повторено.</p>'}</div></section>
    <section><h2>Темы</h2>${STEPS.map(s => { const list = topicsOf(s.id), ws = list.flatMap(t => t.words); return `<details class="lvprog"${s.id === levelNow() ? ' open' : ''}><summary><b>${s.name}</b> <span>${ws.filter(known).length} из ${ws.length} слов, сдано тем: ${list.filter(t => bestTest(t.id) >= PASS).length} из ${list.length}</span></summary><ul class="tprog">${list.map(t => { const n = knownIn(t), b = bestTest(t.id), tx = t.texts.filter(x => S.texts[x.id]).length; return `<li><a href="#/topics/${t.id}"><b>${esc(t.ru)}</b><span class="bar"><i style="width:${n / t.words.length * 100}%"></i></span><small>${n} из ${t.words.length} слов, тексты ${tx} из ${t.texts.length}${b >= 0 ? `, тест ${Math.round(b * 100)}%` : ''}</small></a></li>`; }).join('')}</ul></details>`; }).join('')}</section>
    ${milestones()}
    ${hist.length ? `<section><h2>Тесты</h2><ul class="hist">${hist.map(h => `<li><span>${esc(topicById(h.t).ru)}</span><span class="muted">${dateRu(h.d)}</span><b class="${h.s / h.n >= PASS ? 'yes' : 'nope'}">${h.s} из ${h.n}</b></li>`).join('')}</ul></section>` : ''}</div>`;
}
const milestones = () => `<section><h2>Что появляется на пристани</h2><p class="muted">Пристань меняется вместе с тобой. Полученное остаётся навсегда.</p><ul class="miles">${GOT.map(g => { const on = S.got.includes(g.id), v = Math.min(g.need, g.have()); return `<li class="${on ? 'on' : ''}"><svg viewBox="0 0 80 64" aria-hidden="true">${MILE[g.id]}</svg><div><b>${g.name}</b><small>${g.how}</small><small>${on ? 'Уже на пристани' : g.need > 1 ? `${v} из ${g.need}` : 'Ещё впереди'}</small></div></li>`; }).join('')}</ul></section>`;

/* ---------- справочник ---------- */
const nbText = s => esc(s).replace(/\*([^*]+)\*/g, '<i lang="nb">$1</i>');
const cell = s => { const ru = /[а-яё]/i.test(s); return ru || !s ? nbText(s) : `<span lang="nb">${esc(s)}</span>`; };
function ruleHtml(src) {
  const out = []; let tab = [];
  const flush = () => { if (!tab.length) return; const rows = tab.map(l => l.slice(1, l.endsWith('|') ? -1 : undefined).split('|').map(c => c.trim())); const head = rows[0].every(c => !c || /[а-яё]/i.test(c)) && rows.length > 2 && !rows[0].some(c => /[æøå]/.test(c)); out.push(`<div class="tablebox"><table>${head ? `<thead><tr>${rows[0].map(c => `<th scope="col">${cell(c)}</th>`).join('')}</tr></thead>` : ''}<tbody>${rows.slice(head ? 1 : 0).map(r => `<tr>${r.map(c => `<td>${cell(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); tab = []; };
  src.trim().split('\n').forEach(l => {
    if (l[0] === '|') return tab.push(l); flush();
    if (l.startsWith('## ')) out.push(`<h2>${esc(l.slice(3))}</h2>`);
    else if (l.startsWith('- ')) { const [a, b] = l.slice(2).split(' = '); out.push(`<p class="rex"><span lang="nb">${esc(a)}</span>${sayBtn(a)}<span class="muted">${esc(b)}</span></p>`); }
    else if (l.startsWith('! ')) out.push(`<p class="trap"><b>Обрати внимание</b>${nbText(l.slice(2))}</p>`);
    else out.push(`<p>${nbText(l)}</p>`);
  }); flush();
  return out.join('');
}
function vGrammar(g) {
  if (g) {
    const i = GRAMMAR.indexOf(g), r = S.rules[g.id], prev = GRAMMAR[i - 1], next = GRAMMAR[i + 1];
    return band(esc(g.title), esc(g.about), { up: `<a class="up" href="#/grammar">${ic('back')}Справочник</a>`, art: ['tavle'] }) + `<div class="wrap narrow"><article class="rule">${ruleHtml(g.body)}</article>
      <section class="intro ruletest"><h2>Проверь себя</h2><p>${plural(g.quiz.length, 'вопрос', 'вопроса', 'вопросов')} по этому правилу.${r ? ` Лучший результат: ${r.s} из ${r.n}.` : ''}</p><div class="row"><a class="btn" href="#/drill/rule/${g.id}">${r ? 'Пройти ещё раз' : 'Начать проверку'}</a></div></section>
      <nav class="pager" aria-label="Соседние правила">${prev ? `<a href="#/grammar/${prev.id}"><small>Раньше</small>${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="#/grammar/${next.id}"><small>Дальше</small>${esc(next.title)}</a>` : ''}</nav></div>`;
  }
  const groups = [...new Set(GRAMMAR.map(x => x.group))];
  return band('Справочник', `${plural(GRAMMAR.length, 'правило', 'правила', 'правил')} с примерами. После каждого короткая проверка.`, { art: ['brikker', 'tavle', 'penn'] }) + `<div class="wrap gram">${groups.map(n => `<section><h2>${esc(n)}</h2><ul class="textlist">${GRAMMAR.filter(x => x.group === n).map(x => { const r = S.rules[x.id]; return `<li><a href="#/grammar/${x.id}"><span><b>${esc(x.title)}</b><small>${esc(x.about)}</small></span><span class="meta">${stepById(x.lvl || 'a').name}${r ? `<strong>${r.s} из ${r.n}</strong>` : ''}</span></a></li>`; }).join('')}</ul></section>`).join('')}</div>`;
}

/* ---------- фразы ---------- */
const phraseRow = p => `<li><div><p class="w" lang="nb">${esc(p.no)}</p><p class="tr">${esc(p.ru)}</p>${p.note ? `<p class="muted">${esc(p.note)}</p>` : ''}</div>${sayBtn(p.no)}</li>`;
function vPhrases(t) {
  return band('Фразы', 'Реплики, которые пригодятся целиком: их проще запомнить готовыми.', { art: ['snakk', 'boble', 'ropert'] }) + `<div class="wrap narrow"><div class="tools">${topicSelect('phrases')}<a class="btn" href="#/drill/phr/${t.id}">Потренировать</a></div><ul class="words phrases">${PHRASES[t.id].map(phraseRow).join('')}</ul></div>`;
}
/* Фраза дня одна и та же весь день, из тем своего уровня */
const phraseOfDay = () => { const all = topicsOf(levelNow()).flatMap(t => PHRASES[t.id]), n = daysBetween('2026-01-01', dayKey()); return all[((n * 37) % all.length + all.length) % all.length]; };

/* ---------- о приложении ---------- */
const NEWS = [
  ['Январь 2027', ['Разговоры: 30 сценок, по одной на тему. Собеседник говорит, ты выбираешь ответ.', 'Числа и цены, который час, дни и даты.', 'Диктант: услышать слово или предложение и записать.', 'Минута на скорость с рекордом.', 'После каждого текста три утверждения: верно или неверно.', 'Новые рисунки: у слов внутри одной темы картинки почти не повторяются.']],
  ['Декабрь 2026', ['Работа над ошибками: неверные ответы из занятий, текстов и тестов собираются в одном месте, и их можно пройти заново.', 'Больше половины слов теперь читает живой человек. Их слышно на любом устройстве, даже если в нём нет норвежского голоса.', 'В браузере Edge слова теперь читает более естественный норвежский голос. Без интернета остаётся голос с устройства.', 'Забытое слово из пройденной темы теперь само возвращается в повторение. Если повторений накопилось много, занятие дня берёт их больше.', 'Новый вид: у каждой темы свой цвет и плакат с подписанными предметами. Нажми на предмет, и увидишь перевод.', 'Рисунки у 369 слов: на обороте карточек, в словаре и в упражнениях.', 'Начатые занятие, тест и текст ждут тебя, даже если приложение закрыть.', '«Не знаю» сначала показывает перевод и только потом убирает карточку.', 'В первой теме появились «hei», «takk» и другие слова, с которых начинают.', 'Поиск понимает слова без æ, ø и å: brod найдёт brød.', 'Проверка слуха и речи с отдельным уровнем для каждого и упражнение «Сказать вслух».', 'Проверка устройства в настройках: голос, уведомления, работа без интернета.', 'Тест уровня от A1 до C1. После него приложение предлагает тему, с которой стоит начать.', 'Программа для B1, B2 и C1: 18 тем, 540 слов, 36 текстов, 108 фраз и 12 правил.', 'Кнопка «Уже знаю» в занятии дня: знакомое слово сразу сменяется следующим.', 'Занятие дня, упражнения на артикли, формы, порядок слов и слух.', 'Словарь с поиском и формами, свои слова и избранное.', 'Справочник и готовые фразы по темам.', 'Страница прогресса: дни подряд, календарь, повторения на неделю.', 'На пристани появляются чайка, кот, маяк и другие вещи за успехи.', 'В темах A1–A2 теперь 36 слов вместо 24.']],
  ['Первая версия', ['12 тем с карточками, текстами с пропусками и недельным тестом.', 'Напоминания: фонарь на пристани и событие в календаре.']]
];
function vAbout() {
  return band('О приложении', 'Название сложено из двух слов: ord, «слово», и hus, «дом».', { art: ['ordbok', 'hus'] }) + `<div class="wrap narrow about">
    <h2>Как здесь учатся</h2><p>На неделю выбирается одна тема. Каждый день понемногу: занятие дня, карточки или текст. В конце недели тест, для зачёта нужно 16 верных ответов из 20.</p>
    <h2>Уровни</h2><p>Темы разложены по четырём ступеням: A1–A2, B1, B2 и C1. <a href="#/level">Тест уровня</a> подбирает, с какой начать: чем больше верных ответов, тем труднее вопросы. Основная часть проверяет слова, грамматику и чтение, а слух и речь можно проверить отдельно. Результат приблизительный, экзамен он не заменяет. Перейти на другую ступень можно в любой день.</p>
    <h2>Когда возвращаются слова</h2><p>Слово, которое ты вспоминаешь, приходит на повторение всё реже: через 1, 3, 7, 14, 30 и 60 дней. Если не вспомнилось, путь начинается сначала, а карточка ложится в «Отложенные»: пройти их можно, когда захочешь.</p><ol class="gaps" aria-label="Дни между повторениями">${GAPS.slice(1).map(g => `<li><i style="height:${14 + Math.sqrt(g) * 6}px"></i>${g}</li>`).join('')}</ol>
    <h2>Что делать с ошибками</h2><p>Неверные ответы из занятий, текстов и недельных тестов собираются в разделе <a href="#/errors">«Работа над ошибками»</a>. Когда ответишь на такой вопрос верно с первого раза, он уйдёт из списка.</p>
    <h2>Откуда слова</h2><p>Все слова из норвежского букмола. Формы сверены со словарём <a href="https://ordbokene.no/" target="_blank" rel="noopener">ordbokene.no</a>. Равноправные варианты вроде «boka» и «boken» упражнения принимают оба.</p>
    <h2>Кто читает слова</h2><p>${nWords(REC.size)} прочитал Telaneo для проекта <a href="https://lingualibre.org/" target="_blank" rel="noopener">Lingua Libre</a>. Записи лежат на <a href="https://commons.wikimedia.org/wiki/Category:Lingua_Libre_pronunciation-nor" target="_blank" rel="noopener">Викискладе</a> с лицензией CC0. Остальные слова и предложения читает голос твоего устройства.</p>
    <h2>Что хранится и где</h2><p>Прогресс лежит только в этом браузере. Регистрации нет, статистика никуда не отправляется. Шрифты приходят с серверов Google. Микрофон включается только в заданиях на речь и только с твоего согласия: звук разбирает служба браузера (в Chrome это Google, в Edge Microsoft, в Safari Apple), Ordhus его не получает и не хранит. Если очистить данные браузера, прогресс пропадёт, поэтому время от времени <a href="#/settings">сохраняй его в файл</a>.</p>
    <h2>Без интернета</h2><p>После первого открытия приложение работает без сети. Без неё звучат записи открытой темы и слова, которые ты уже слушал. Его можно поставить на экран телефона: в браузере выбери «Установить» или «На экран „Домой“».</p>
    <h2>Клавиши</h2><dl class="keysheet"><div><dt><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> <kbd>4</kbd></dt><dd>выбрать ответ</dd></div><div><dt><kbd>Enter</kbd></dt><dd>проверить и дальше</dd></div><div><dt><kbd>Пробел</kbd></dt><dd>перевернуть карточку</dd></div><div><dt><kbd>←</kbd> <kbd>→</kbd></dt><dd>не знаю, знаю; неверно, верно</dd></div><div><dt><kbd>/</kbd></dt><dd>поиск по словарю</dd></div><div><dt><kbd>Esc</kbd></dt><dd>свернуть слово, отменить удаление</dd></div></dl>
    <h2>Что нового</h2>${NEWS.map(([d, l]) => `<h3>${d}</h3><ul class="news">${l.map(x => `<li>${x}</li>`).join('')}</ul>`).join('')}
    <h2>Нашлась ошибка</h2><p>Напиши о ней <a href="https://github.com/Ve1ltman/ordhus/issues" target="_blank" rel="noopener">на странице проекта в GitHub</a>. Нужна учётная запись GitHub.</p></div>`;
}

/* Короткое сообщение внизу экрана */
let toastTimer = 0;
function toast(text, pic = '') { const t = $('#toast'); t.innerHTML = `${pic}<span>${esc(text)}</span>`; t.className = 'show'; clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, pic ? 4500 : 3200); say(text); }
function hideToast() { clearTimeout(toastTimer); $('#toast').className = ''; }

const focusWord = v => [...document.querySelectorAll('.wopen')].find(b => b.dataset.v === v)?.focus({ preventScroll: true });
const PAGE_ACT = {
  star(v) { if (!wordById(v)) return; const i = S.star.indexOf(v); if (i < 0) S.star.push(v); else S.star.splice(i, 1); save(); const on = i < 0; document.querySelectorAll('.star').forEach(b => { if (b.dataset.v === v) { b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', (on ? 'Убрать из избранных' : 'В избранные') + ': ' + b.dataset.n); } }); say(on ? 'Добавлено в избранные' : 'Убрано из избранных'); },
  wopen(v) { W.open = W.open === v ? null : v; W.del = null; if ($('#wlist')) redrawWords(); else { const y = scrollY; render(); scrollTo(0, y); } focusWord(v); },
  wf(v) { W.f = v; W.n = 60; W.open = null; render(); },
  wmore() { const n = W.n; W.n += 60; redrawWords(); document.querySelectorAll('.wopen')[n]?.focus({ preventScroll: true }); },
  wadd() { W.add = !W.add; W.msg = ''; W.form = {}; render(); if (W.add) $('#addword input').focus(); },
  wknow(v) { if (!wordById(v)) return; markKnown(wordById(v)); save(); W.open = v; ($('#wlist') ? redrawWords : render)(); focusWord(v); toast('Отмечено. Слово вернётся на повторение через неделю.'); },
  wforget(v) { delete S.words[v]; save(); ($('#wlist') ? redrawWords : render)(); focusWord(v); toast('Слово снова среди новых.'); },
  wdel(v) { if (W.del !== v) { W.del = v; W.delAt = Date.now(); redrawWords(); [...document.querySelectorAll('[data-act=wdel]')][0]?.focus(); return; } if (Date.now() - W.delAt < 500) return; W.del = W.open = null; S.mine = S.mine.filter(x => 'mine:' + x.no !== v); S.star = S.star.filter(x => x !== v); delete S.words[v]; syncMine(S.mine); save(); render(); toast('Слово удалено.'); }
};
