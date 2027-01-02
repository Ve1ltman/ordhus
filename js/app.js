/* Экраны и действия */
const $ = s => document.querySelector(s);
const main = $('#main');
const I = {
  home: '<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>', cards: '<rect x="4" y="7" width="12" height="13" rx="2"/><path d="M8 4h10a2 2 0 012 2v10"/>',
  texts: '<path d="M4 6h16M4 11h6M15 11h5M4 16h12"/><path d="M11 13h3" stroke-width="3"/>', test: '<path d="M5 4h14v16H5z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  topics: '<path d="M3 20V11l4-4 4 4v9M11 20V8l5-5 5 5v12M2 20h20"/>', gear: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  bang: '<path d="M12 6v7M12 17v.5"/><circle cx="12" cy="12" r="9"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0013 0M12 17.500V21M8.500 21h7"/>',
  say: '<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16.5 9a4 4 0 010 6"/>', back: '<path d="M14 6l-6 6 6 6"/>', ok: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', no: '<path d="M7 7l10 10M17 7L7 17"/>',
  learn: '<path d="M4 3v4M4 5h15"/><path d="M8 5v4M16 5v4M6 9h12v9l-6 3-6-3z"/>', words: '<path d="M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h11M9 8h6"/>', chart: '<path d="M4 20h16M6 20v-5M11 20V9M16 20V5"/>',
  pen: '<path d="M5 19l1-4L16 5l3 3L9 18z"/><path d="M14 7l3 3"/>', key: '<path d="M4 18l4-12 4 12M5.5 14h5"/><path d="M20 12v6M20 15a2.6 3 0 11-5 0 2.6 3 0 015 0z"/>', forms: '<path d="M5 7h7M5 12h4M5 17h7"/><path d="M15 12h5M17.500 9.500L20 12l-2.500 2.500"/>', build: '<path d="M3 7h7v4H3zM13 7h8v4h-8zM6 14h8v4H6zM17 14h4v4h-4z"/>',
  pair: '<circle cx="6" cy="7" r="2.500"/><circle cx="18" cy="17" r="2.500"/><circle cx="6" cy="17" r="2.500"/><circle cx="18" cy="7" r="2.500"/><path d="M8.500 8.500l7 7M8.500 17h1.500M14 7h1.500"/>', again: '<path d="M5 12a7 7 0 0112-5l2 2M19 5v4h-4M19 12a7 7 0 01-12 5l-2-2M5 19v-4h4"/>', peak: '<path d="M3 19L10 6l4 7 2-3 5 9z"/><path d="M8.500 9l1.500 2 1.500-2"/>',
  star: '<path d="M12 4l2.500 5.200 5.500.8-4 4 1 5.700-5-2.800-5 2.800 1-5.700-4-4 5.500-.8z"/>', plus: '<path d="M12 5v14M5 12h14"/>', chat: '<path d="M4 5h16v11H11l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/>', book: '<path d="M12 6C10 4.500 7 4 4 4.500V18c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500V4.500C17 4 14 4.500 12 6zM12 6v13.500"/>', find: '<circle cx="11" cy="11" r="6"/><path d="M15.500 15.500L20 20"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const NAV = [['', 'Главная', 'home'], ['learn', 'Занятия', 'learn'], ['topics', 'Темы', 'topics'], ['words', 'Словарь', 'words'], ['progress', 'Прогресс', 'chart']];
const PART = { cards: 'learn', texts: 'learn', test: 'learn', drill: 'learn', phrases: 'learn', errors: 'learn', quick: 'learn', level: 'topics' }; // к какому разделу относится экран
const NAMES = { cards: 'Карточки', texts: 'Тексты', test: 'Тест', phrases: 'Фразы', grammar: 'Справочник', settings: 'Настройки', about: 'О приложении', level: 'Уровни', errors: 'Работа над ошибками', quick: 'Минута на скорость' };
const starting = () => R[0] === 'start' && !S.week; // пошаговое начало, пока не выбрана первая тема

let R = []; // текущий адрес
let C = null, E = null, T = loadTest(), sel = null; // карточки, текст, тест, выбранная тема
let touched = false; // человек уже что-то нажал на этой странице
let resetArmed = 0, notice = '', incoming = null, drawnDay = '';

const topicNow = () => topicById(sel) || topicById(S.week?.topic) || topicsOf(levelNow())[0];
/* Темы в списках разложены по уровням */
const topicOptions = (cur, first = () => '') => STEPS.map(s => `<optgroup label="${s.name}">${first(s)}${topicsOf(s.id).map(t => `<option value="${t.id}"${t.id === cur ? ' selected' : ''}>${esc(t.ru)}</option>`).join('')}</optgroup>`).join('');
const go = h => { if (location.hash === '#/' + h) render(true); else location.hash = '#/' + h; };
const say = t => { $('#live').textContent = t; };
const sayBtn = (text, label = 'Прослушать: ' + text) => `<button class="say${recOf(text) ? ' rec' : ''}" data-act="say" data-v="${esc(text)}" aria-label="${esc(label)}">${ic('say')}</button>`;
const noHtml = w => (w.art ? `<span class="art ${w.pos === 'n' ? 'g-' + w.art : ''}">${w.art}</span> ` : '') + esc(w.base);
/* Формы с подписями: «navnet» без пояснения новичку ничего не говорит */
const formsLine = w => { const f = formRows(w); return f.length ? `<p class="forms named" lang="nb">${f.map(x => `<span><small lang="ru">${x.name.toLowerCase()}</small>${w.pos === 'v' && x.i === 2 ? 'har ' : ''}${esc(x.a)}</span>`).join('')}</p>` : ''; };
const topicSelect = act => `<label class="pick"><span>Тема</span><select aria-label="Тема" data-change="${act}">${topicOptions(C?.t.set && act === 'cards' ? '' : topicNow().id)}${act === 'cards' ? `<optgroup label="Из всех тем">${Object.entries(SETS).map(([k, v]) => `<option value="${k}"${C?.t.id === k ? ' selected' : ''}>${v[0]}</option>`).join('')}</optgroup>` : ''}</select></label>`;
const dirSelect = () => `<label class="pick"><select aria-label="Направление" data-change="dir">${[['no', 'С норвежского'], ['ru', 'На норвежский']].map(([v, t]) => `<option value="${v}"${v === S.opt.dir ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
const seg = (act, cur, items, label) => `<div class="seg" role="group" aria-label="${label}">${items.map(([v, t]) => `<button${t.length < 4 ? ' class="sm"' : ''} data-act="${act}" data-v="${v}" aria-pressed="${v === cur}">${t}</button>`).join('')}</div>`;
const KEYS = `<div class="letters" role="group" aria-label="Норвежские буквы">${['æ', 'ø', 'å'].map(l => `<button type="button" data-act="letter" data-v="${l}">${l}</button>`).join('')}</div>`;

/* ---------- главная ---------- */
let D = { flip: false, ans: null }, installer = null; // пробное задание на главной; кнопка установки, если браузер её даёт
const weekStrip = w => `<ol class="week">${Array.from({ length: 7 }, (_, i) => { const key = addDays(w.start, i); return `<li class="${litDay(key) ? 'on' : ''}${key === dayKey() ? ' today' : ''}"><i></i>${fromKey(key).toLocaleDateString('ru', { weekday: 'short' })}<span class="sr">${litDay(key) ? ': было занятие' : ''}</span></li>`; }).join('')}</ol>`;
function vHome() {
  const w = S.week, day = weekDay();
  let head, rest;
  if (!w) {
    const t = S.place ? adviceTopic(S.place) : TOPICS[0];
    head = `<h1>Норвежский, по&nbsp;теме в&nbsp;неделю</h1><p>${S.place ? `По тесту тебе подходит уровень ${stepById(S.place.lvl).name}. Семь дней учишь слова и тексты одной темы, потом сдаёшь тест.` : 'С нуля или с того места, где ты сейчас. Семь дней учишь слова и тексты одной темы, потом сдаёшь тест.'}</p>
      <div class="row">${S.place ? `<button class="btn" data-act="week" data-v="${t.id}">Начать с темы «${esc(t.ru)}»</button>` : '<a class="btn" href="#/start">Начать учиться</a>'}<a class="btn quiet" href="#/level">${S.place ? 'Все уровни' : 'Узнать свой уровень'}</a></div>`;
    rest = vWelcome();
  } else {
    const t = topicById(w.topic), d = weekToday(), did = litDay(dayKey()) && (d.c >= goalNow() || d.t || d.q), half = begunX('day/'), lesson = cls => `<a class="btn${cls}" href="#/drill/day">${half ? 'Продолжить занятие' : did ? 'Ещё одно занятие' : 'Начать занятие дня'}</a>`, quiz = cls => `<a class="btn${cls}" href="#/test/${t.id}">Сдать тест</a>`;
    if (w.passed) {
      const n = nextTopic(), up = n.lvl !== t.lvl;
      head = `<h1 class="wide">${up ? `Уровень ${stepById(t.lvl).name} пройден` : `Тема «${esc(t.ru)}» сдана`}</h1><p>${up ? `Дальше ${stepById(n.lvl).name}, первая тема «${esc(n.ru)}».` : `Дальше по пристани: «${esc(n.ru)}». Можно выбрать и любой другой домик.`}</p>
        <div class="row"><button class="btn" data-act="week" data-v="${n.id}">Начать «${esc(n.ru)}»</button><a class="btn quiet" href="#/topics">Все темы</a></div>`;
    } else {
      head = `<p class="when">Неделя ${w.n}, ${day < 7 ? `день ${day} из 7` : day === 7 ? 'день 7 из 7, сегодня тест' : 'пора сдавать тест'}</p><h1>${esc(t.ru)}</h1>${weekStrip(w)}<p class="lamp">${lampLine()}</p>${goalBar()}
        <div class="row">${day < 7 ? lesson('') + '<a class="btn quiet" href="#/learn">Все занятия</a>' : day > 7 || did ? quiz('') + lesson(' quiet') : lesson('') + quiz(' quiet')}</div>`;
    }
    rest = vToday(w, t, day);
  }
  return `<section class="scene"><div class="sky">${S.got.includes('aurora') ? AURORA : ''}<i class="sun"></i>${HILLS}<div class="wrap hero"><div>${head}</div>${chart(w ? w.passed ? nextTopic() : topicById(w.topic) : S.place ? adviceTopic(S.place) : TOPICS[3])}</div></div><button class="skip" data-act="past">Мимо домиков, к заданиям</button><div class="shore" tabindex="-1">${harbour(w?.topic)}</div>${fogLayer()}</section>${rest}`;
}
function vToday(w, t, day) {
  const left = t.words.length - knownIn(t), rep = t.words.filter(due).length, d = weekToday(), all = WORDS.filter(due).length, tx = t.texts.findIndex(x => !S.texts[x.id]), toTest = 7 - day, tried = S.tests.filter(x => x.t === t.id && x.d === dayKey()).pop(), n = streak(), p = phraseOfDay(), next = GOT.find(g => !S.got.includes(g.id)), lw = topicsOf(t.lvl).flatMap(x => x.words), lk = lw.filter(known).length, ak = WORDS.filter(known).length;
  const wrong = misses().length, row = (href, icon, name, sub, done) => `<li><a href="${href}">${tile(...icon)}<span><b>${name}</b><small>${sub}</small></span>${done ? `<span class="done">${ic('ok')}<span>сегодня сделано</span></span>` : ''}</a></li>`;
  return `<section class="wrap home" id="today" tabindex="-1"><div><h2>На сегодня</h2><ul class="tasks">
      ${row('#/cards/' + t.id, ['ordbok', 5], 'Карточки', left ? `Осталось выучить ${nWords(left)}` : rep ? `Пора повторить ${nWords(rep)}` : 'Все слова темы выучены', !left && !rep)}
      ${row(tx < 0 ? '#/texts/' + t.id : `#/texts/${t.id}/${tx}`, ['avis', 3], 'Текст с пропусками', tx < 0 ? 'Все тексты темы пройдены, можно улучшить результат' : esc(t.texts[tx].ru), d.t)}
      ${talkDone(t.id) ? '' : row('#/drill/dia/' + t.id, ['samtale', 6], 'Разговор', esc(TALKS[t.id].ru), false)}
      ${row('#/drill/rep', ['klokke', 0], 'Повторение', all ? `Пора вспомнить ${nWords(all)} из всех тем` : 'На сегодня всё повторено', false)}
      ${row('#/test/' + t.id, ['diplom', 4], 'Недельный тест', w.passed ? 'Сдан' : tried ? `Сегодня ${tried.s} из ${tried.n}, для зачёта нужно ${Math.ceil(PASS * tried.n)}` : toTest > 0 ? `${dateRu(addDays(w.start, 6))}, можно пройти раньше` : 'Пора проверить, что запомнилось', w.passed && d.q)}
      ${wrong ? row('#/errors', ['viskelær', 1], 'Работа над ошибками', `${wrong === 1 ? 'Ждёт' : 'Ждут'} исправления: ${nMiss(wrong)}`, false) : ''}</ul></div><aside><h2>Всего</h2><p class="total"><b>${lk}</b> из ${lw.length} слов уровня ${stepById(t.lvl).name} ты уже знаешь</p>${ak > lk ? `<p class="muted">Вместе с другими уровнями и своими словами: ${ak}.</p>` : ''}
      <p>${n > 1 ? `Фонарь горит ${plural(n, 'день', 'дня', 'дней')} подряд.` : n ? 'Фонарь зажжён один день. Завтра будет серия.' : 'Зажги фонарь, и начнётся серия дней.'}</p>
      ${next ? `<p class="muted">Дальше на пристани: ${next.name.toLowerCase()}. ${next.how}, пока ${Math.min(next.need, next.have())} из ${next.need}.</p>` : ''}
      <p class="rem-link"><a href="#/progress">Весь прогресс</a> <a href="#/level">Уровни</a> <a href="#/settings/remind">${reminding() ? `Напоминание включено, ${S.rem.time}` : 'Поставить напоминание'}</a></p></aside>
      <section class="pday"><h2>Фраза дня</h2><p class="w" lang="nb">${esc(p.no)} ${sayBtn(p.no)}</p><p>${esc(p.ru)}</p>${p.note ? `<p class="muted">${esc(p.note)}</p>` : ''}<p><a href="#/phrases/${p.topic}">Другие фразы: ${esc(topicById(p.topic).ru)}</a></p></section></section>`;
}
/* Первый вход: показываем задания сразу, их можно попробовать не уходя со страницы */
function vWelcome() {
  const w = wordById('hus:et hus') || TOPICS[2].words[0], opts = ['bor', 'bo', 'bodd'], ok = D.ans === 'bor', n = k => TOPICS.reduce((a, t) => a + t[k].length, 0);
  const item = (href, i, pic, name, sub) => `<li><a href="#/${href}">${tile(pic, i)}<span><b>${name}</b><small>${sub}</small></span></a></li>`;
  return `<section class="wrap welcome"><h2>Попробуй прямо здесь</h2><div class="demo">
      <div><button class="democard${D.flip ? ' flipped' : ''}" data-act="demoflip" aria-label="${D.flip ? `${w.no}: ${w.ru}. Перевернуть обратно` : `${w.no}. Перевернуть карточку`}">${D.flip ? `<span class="big ru">${esc(w.ru)}</span><span class="forms" lang="nb">${esc(w.forms)}</span>` : `<span class="big" lang="nb">${noHtml(w)}</span><span class="hintline">Нажми, чтобы увидеть перевод</span>`}</button><p class="muted">Карточка: слово, формы и пример. Отвечаешь «знаю» или «не знаю».</p></div>
      <div><div class="demogap"><p class="sentence" lang="nb">Jeg <span class="blank">${D.ans ? (ok ? 'bor' : esc(D.ans)) : ''}</span> i Oslo.</p><div class="opts">${opts.map(o => `<button lang="nb" data-act="demopick" data-v="${o}" aria-pressed="${D.ans === o}">${o}</button>`).join('')}</div><p class="demonote ${D.ans ? ok ? 'yes' : 'nope' : ''}" role="status">${!D.ans ? 'Я живу в Осло. Какое слово подходит?' : ok ? 'Верно. В настоящем времени одна форма на все лица: bor.' : 'Нужно настоящее время. Попробуй другое слово.'}</p></div><p class="muted">Текст с пропусками: к каждому ответу есть объяснение.</p></div></div>
    <h2>Начни со своего уровня</h2><p class="lead">Тест подстраивается под ответы и подбирает тему, с которой стоит начать. Если норвежский для тебя новый, тест не нужен.</p><ol class="gates">${STEPS.map(s => `<li><a href="#/topics/${s.id}"><b>${s.name}</b><span>${s.title}</span></a></li>`).join('')}</ol><div class="row"><a class="btn quiet" href="#/level">Узнать свой уровень</a></div>
    <h2>Как проходит неделя</h2><ol class="steps"><li><b>Каждый день</b><span>Занятие дня: несколько повторений, пять или шесть новых слов и немного грамматики. Фонарь у домика загорается.</span></li><li><b>Когда есть время</b><span>Тексты с пропусками, упражнения, фразы и справочник по той же теме.</span></li><li><b>На седьмой день</b><span>Тест из 20 вопросов. Сдашь, и из трубы домика пойдёт дым, а лодка поплывёт к следующему.</span></li></ol>
    <h2>Что внутри</h2><ul class="signs">
      ${item('words', 5, 'ordbok', nWords(BASE.length), `${TOPICS.length} тем, у каждого слова формы и пример`)}
      ${item('texts', 3, 'avis', plural(n('texts'), 'текст', 'текста', 'текстов'), 'От знакомства до научной статьи, с переводом')}
      ${item('phrases', 6, 'boble', plural(Object.values(PHRASES).flat().length, 'фраза', 'фразы', 'фраз'), 'Для магазина, врача, работы и дороги')}
      ${item('drill/dia/hilsen', 1, 'samtale', plural(Object.keys(TALKS).length, 'разговор', 'разговора', 'разговоров'), 'В кафе, у врача, на собеседовании. Отвечаешь ты')}
      ${item('drill/clock', 0, 'ur', 'Числа, часы и даты', 'Цены, расписание и знаменитое halv tre')}
      ${item('grammar', 10, 'tavle', plural(GRAMMAR.length, 'правило', 'правила', 'правил'), 'Коротко, с примерами и проверкой')}</ul>
    <p class="facts">Регистрация не нужна, рекламы нет. После первого открытия работает без интернета.</p>
    <div class="row"><a class="btn" href="#/start">Начать учиться</a>${installer ? '<button class="btn quiet" data-act="install">Установить приложение</button>' : ''}<a class="btn quiet" href="#/about">Подробнее</a></div></section>`;
}
function lampLine() {
  if (litDay(dayKey())) return 'Фонарь горит, занятие на сегодня засчитано.';
  if (foggy()) return `Над пристанью туман: ${plural(missed(), 'день', 'дня', 'дней')} без занятий. Зажги фонарь, и он рассеется.`;
  const c = S.days[dayKey()]?.c;
  if (c) return `Фонарь ещё не горит: осталось ${plural(S.opt.goal - c, 'задание', 'задания', 'заданий')}. Подойдёт и один текст или тест.`;
  return `Фонарь у домика не горит. Зажги его: хватит ${S.opt.goal} карточек или заданий, одного текста или теста.`;
}
/* Сколько сделано из дневной цели, пока фонарь не горит */
function goalBar() { const c = S.days[dayKey()]?.c || 0, g = S.opt.goal; return litDay(dayKey()) || !c ? '' : `<div class="goalbar" role="progressbar" aria-label="Сделано сегодня" aria-valuemin="0" aria-valuemax="${g}" aria-valuenow="${c}"><i style="width:${Math.min(100, c / g * 100)}%"></i></div>`; }
let hadFog = false; // чтобы туман рассеялся на глазах после занятия
function fogLayer() {
  const now = foggy(), lift = hadFog && !now; hadFog = now;
  return now || lift ? `<div class="fog${lift ? ' lift' : ''}" aria-hidden="true"><i></i><i></i></div>` : '';
}
/* ---------- темы ---------- */
function vTopics(s) {
  return band('Темы', 'Окна в домике загораются, когда ты учишь слова. Дым из трубы появится, когда сдашь тест.', { lvl: s.id }) + `<div class="wrap"><nav class="seg links" aria-label="Уровни">${STEPS.map(x => `<a href="#/topics/${x.id}"${x === s ? ' aria-current="page"' : ''}>${x.name}</a>`).join('')}</nav><p class="lead">${s.title}. ${s.about} <a href="#/level">${S.place ? 'Все уровни' : 'Узнать свой уровень'}</a></p><ul class="street">${topicsOf(s.id).map(t => {
    const b = bestTest(t.id);
    return `<li><a href="#/topics/${t.id}" style="${paintOf(t.i)}">${cluster(t)}<span class="pl-name"><b>${esc(t.ru)}</b><i lang="nb">${esc(t.no)}</i></span><span class="pl-foot">${wins(t)}<small>знаю ${knownIn(t)} из ${t.words.length}</small>${b >= 0 ? `<small>тест ${Math.round(b * 100)}%</small>` : ''}</span>${S.week?.topic === t.id ? '<em>тема недели</em>' : ''}</a></li>`;
  }).join('')}</ul></div>`;
}
/* Шесть окон домика: сколько горит, столько и выучено */
const wins = t => `<span class="wins" aria-hidden="true">${Array.from({ length: 6 }, (_, i) => `<i${i < litOf(t) ? ' class="on"' : ''}></i>`).join('')}</span>`;
function vTopic(t) {
  const now = S.week?.topic === t.id, b = bestTest(t.id), left = t.words.length - knownIn(t), prev = TOPICS[t.i - 1], next = TOPICS[t.i + 1];
  return `<div class="topicpage"><header class="topic-head"><div class="wrap"><div class="th-text"><a class="up" href="#/topics/${t.lvl}">${ic('back')}Все темы ${stepById(t.lvl).name}</a><h1>${esc(t.ru)}</h1><p class="th-no" lang="nb">${esc(t.no)}</p><p>${wins(t)}Знаю ${knownIn(t)} из ${t.words.length}${b >= 0 ? `, тест ${Math.round(b * 100)}%` : ''}</p>
    <div class="row"><a class="btn" href="#/cards/${t.id}">${left ? 'Учить карточки' : 'Повторить карточки'}</a><a class="btn quiet" href="#/test/${t.id}">Тест</a><a class="btn quiet" href="#/learn/${t.id}">Упражнения</a>
    ${now ? '<span class="tag">Тема этой недели</span>' : `<button class="btn quiet" data-act="week" data-v="${t.id}">Сделать темой недели</button>`}</div>${!now && S.week && !S.week.passed && weekDay() <= 7 ? `<p class="muted gapped">Сейчас идёт неделя «${esc(topicById(S.week.topic).ru)}». Новая тема начнёт семь дней заново, выученные слова останутся.</p>` : ''}</div>${chart(t)}</div></header>
    <div class="wrap"><div class="topic-cols"><section><h2>Слова</h2><ul class="words dict">${t.words.map(wordRow).join('')}</ul></section>
    <aside><h2>Тексты</h2>${textList(t)}<h2>Фразы</h2><ul class="words phrases">${PHRASES[t.id].slice(0, 4).map(phraseRow).join('')}</ul><p class="row"><a class="btn quiet" href="#/phrases/${t.id}">Все фразы темы</a></p><h2>Разговор</h2><ul class="textlist"><li><a href="#/drill/dia/${t.id}"><span><b>${esc(TALKS[t.id].ru)}</b><small>${esc(TALKS[t.id].about)}</small></span>${S.talks[t.id] ? `<span class="meta"><strong>${S.talks[t.id].s} из ${S.talks[t.id].n}</strong></span>` : ''}</a></li></ul></aside></div>
    <nav class="pager" aria-label="Соседние темы">${prev ? `<a href="#/topics/${prev.id}"><small>Раньше</small>${esc(prev.ru)}</a>` : '<span></span>'}${next ? `<a href="#/topics/${next.id}"><small>Дальше</small>${esc(next.ru)}</a>` : ''}</nav></div></div>`;
}

/* ---------- карточки ---------- */
/* Стопки темы: новые слова, отложенные (нажато «Не знаю»), те, которым пора на повторение, и все сразу */
const piles = t => ({ learn: t.words.filter(w => !S.words[w.id]), later: t.words.filter(later), rep: t.words.filter(t.id === 'due' ? due : w => due(w) && !later(w)), all: t.words });
function newCards(t, mode) {
  const pick = piles(t);
  mode ||= t.set ? ({ due: 'rep', later: 'later' }[t.id] || 'all') : ['learn', 'later', 'rep'].find(m => pick[m].length) || 'all';
  const q = shuffle(pick[mode]).slice(0, S.opt.deck || undefined);
  C = { t, mode, q, all: q.slice(), more: pick[mode].length - q.length, total: q.length, was: litDay(dayKey()), missed: new Set(), hist: [], flipped: false };
}
const UNDO = '<button class="link" data-act="undo">Вернуть прошлую карточку</button>';
const answerBtns = () => C.reveal ? '<button class="btn" data-act="know" data-v="0">Отложить</button>' : `<button class="btn bad" data-act="know" data-v="0">${ic('no')}Не знаю</button><button class="btn good" data-act="know" data-v="1">${ic('ok')}Знаю</button>`;
const BACK = '<button class="link undo" data-act="undo" aria-label="Вернуть прошлую карточку">Вернуть</button>'; // в шапке: под кнопками ответа по ней попадали случайно
function cardFaces(w) {
  const no = `<p class="big" lang="nb">${noHtml(w)}</p>`, ru = `<p class="big ru">${esc(w.ru)}</p>`, a = picOf(w), pic = a ? art(a, 'cardpic') : '', ghost = `<span class="ghost" lang="nb" aria-hidden="true">${esc(letterOf(w))}</span>`, fwd = S.opt.dir === 'no';
  const det = `${formsLine(w)}${w.ex ? `<div class="ex"><p lang="nb">${esc(w.ex)} ${sayBtn(w.ex, 'Прослушать пример')}</p><p>${esc(w.exRu)}</p></div>` : ''}`;
  return `<div class="face front"${C.flipped ? ' inert' : ''}>${fwd ? ghost : ''}<span class="pos">${POS[w.pos]}</span>${starBtn(w, fwd ? w.no : w.ru)}<button class="flip" data-act="flip" aria-label="Перевернуть карточку"></button>${fwd ? no + sayBtn(w.no) : pic + ru}<span class="hint">Нажми, чтобы увидеть перевод</span></div>
      <div class="face back"${C.flipped ? '' : ' inert'}><span class="pos">${POS[w.pos]}</span>${starBtn(w)}<button class="flip" data-act="flip" aria-label="Перевернуть обратно"></button>${pic}${fwd ? ru + `<p class="small" lang="nb">${noHtml(w)}</p>` : no + `<p class="small">${esc(w.ru)}</p>` + sayBtn(w.no)}${det}</div>`;
}
/* В большой колоде меряем только самые длинные карточки, иначе на слабом телефоне заметна задержка */
const tallest = q => q.length <= 60 ? q : q.map(w => [(w.ex + w.exRu + w.ru + w.no).length + (picOf(w) ? 40 : 0) + formsLine(w).length / 4, w]).sort((a, b) => b[0] - a[0]).slice(0, 60).map(x => x[1]);
/* Высота одна на всю колоду, по самой высокой карточке: кнопки ответа остаются под пальцем */
function fitCards() {
  const deck = $('.deck'); if (!deck || !C?.q.length) return;
  const key = [innerWidth, innerHeight, S.opt.dir, getComputedStyle(document.documentElement).fontSize, document.fonts?.status, !!voice].join();
  if (C.hKey !== key) {
    const m = document.createElement('div'); m.className = 'card measure'; m.inert = true; m.innerHTML = tallest(C.all).map(cardFaces).join('');
    deck.append(m); C.h = Math.ceil(m.offsetHeight); C.hKey = key; m.remove();
  }
  deck.style.setProperty('--h', C.h + 'px');
}
document.fonts?.ready.then(() => fitCards()); addEventListener('resize', () => fitCards());
if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', () => fitCards()); // с голосом на карточке больше кнопок, и она выше
function vCards() {
  const t = C.t, w = C.q[0], n = C.total - C.q.length, { learn, later: put, rep } = piles(t), know = C.total - C.missed.size;
  const some = l => Math.min(l.length, S.opt.deck || l.length), left = t.id === 'due' ? rep.filter(x => !later(x)) : rep, more = C.mode === 'learn' && learn.length ? ['learn', `Ещё ${plural(some(learn), 'новое слово', 'новых слова', 'новых слов')}`] : C.mode === 'rep' && left.length ? ['rep', `Повторить ещё ${nWords(some(left))}`] : null;
  let body;
  if (!w) {
    const lit = litDay(dayKey()), fresh = !!C.total && lit && !C.was && once(C), pic = { due: 'klokke', rep: 'klokke', learn: 'diplom' };
    body = C.total ? `<div class="finish">${fresh ? confetti() : ''}${endLamp(lit, fresh)}<h2>Колода пройдена</h2>${fresh ? '<p>Фонарь на сегодня зажжён.</p>' : ''}<p>Знаешь ${nWords(know)} из ${C.total}.${C.missed.size ? C.missed.size === 1 ? ' Одна карточка лежит в «Отложенных».' : ` ${plural(C.missed.size, 'карточка лежит', 'карточки лежат', 'карточек лежат')} в «Отложенных».` : ''}</p>
      ${C.missed.size ? `<ul class="missed">${[...C.missed].map(x => `<li><b lang="nb">${noHtml(x)}</b> ${esc(x.ru)}</li>`).join('')}</ul>` : ''}
      <div class="row mid">${more ? `<button class="btn" data-act="deck" data-v="${more[0]}">${more[1]}</button>` : ''}${put.length ? `<button class="btn${more ? ' quiet' : ''}" data-act="deck" data-v="later">Пройти отложенные: ${some(put)}</button>` : ''}${t.set ? '<a class="btn quiet" href="#/learn">К занятиям</a>' : `<a class="btn${more || put.length ? ' quiet' : ''}" href="#/texts/${t.id}">Перейти к текстам</a>`}<button class="btn quiet" data-act="deck" data-v="all">Пройти все слова</button></div>${C.hist.length ? UNDO : ''}</div>`
      : !t.words.length ? `<div class="finish plain">${art(pic[t.id] || 'ordbok', 'emptypic')}<h2>${esc(t.ru)}: пока пусто</h2><p>${{ due: 'На сегодня всё повторено.', later: 'Сюда ложатся карточки, на которых ты нажимаешь «Не знаю».', hard: 'Сюда попадают слова, которые не вспомнились дважды.', star: 'Отметь слова звёздочкой в словаре, и они соберутся здесь.', mine: 'Добавь свои слова в словаре, и они появятся здесь.' }[t.id] || ''}</p><div class="row mid"><a class="btn" href="#/words">Открыть словарь</a></div></div>`
      : `<div class="finish${C.mode === 'learn' ? '' : ' plain'}">${art(pic[C.mode] || 'ordbok', 'emptypic')}<h2>${{ learn: put.length ? 'Новых слов больше нет' : 'Все слова темы выучены', later: 'Отложенных слов нет' }[C.mode] || 'Сегодня повторять нечего'}</h2><p>${{ learn: put.length ? 'Остались только отложенные.' : 'Можно пройти всю колоду ещё раз или взять другую тему.', later: 'Сюда ложатся карточки, на которых ты нажимаешь «Не знаю».' }[C.mode] || 'Слова вернутся сюда, когда придёт срок повторения.'}</p><div class="row mid">${put.length ? `<button class="btn" data-act="deck" data-v="later">Пройти отложенные: ${some(put)}</button>` : ''}<button class="btn${put.length ? ' quiet' : ''}" data-act="deck" data-v="all">Пройти все слова</button></div></div>`;
  } else {
    body = `<div class="bar" role="progressbar" aria-label="Пройдено" aria-valuemin="0" aria-valuemax="${C.total}" aria-valuenow="${n}"><i style="width:${n / C.total * 100}%"></i></div><p class="count">${n} из ${C.total}${C.missed.size ? `, отложено ${C.missed.size}` : ''}</p>
    <div class="deck"><div class="card${C.flipped ? ' flipped' : ''}" id="card">${cardFaces(w)}</div></div>
    <div class="answer">${answerBtns()}</div>
    <p class="keys">Пробел переворачивает, стрелки влево и вправо отвечают</p><p class="swipes">Карточку можно смахнуть: вправо «знаю», влево «отложить»</p>`;
  }
  return `<div class="wrap narrow cards"><div class="xhead"><a class="xclose" href="#/${C.t.set ? 'words' : 'learn'}" aria-label="Выйти из карточек">${ic('no')}</a><h1>Карточки</h1>${w && C.hist.length ? BACK : ''}</div><div class="tools">${topicSelect('cards')}${dirSelect()}${seg('deck', C.mode, [['learn', `Новые ${learn.length}`], ['later', `Отложенные ${put.length}`], ['rep', `Повтор ${rep.length}`], ['all', 'Все']], 'Колода')}</div>${body}</div>`;
}
let cardAt = 0; // когда ответили на прошлую карточку
const hasty = () => Date.now() - cardAt < 360;
function answerCard(ok) {
  const w = C.q[0]; if (!w || C.busy) return;
  if (C.reveal) { if (Date.now() - C.reveal < 400) return; ok = false; } // перевод уже показан, это «Отложить»
  else if (!ok && !C.flipped) return reveal();
  C.reveal = 0; cardAt = Date.now(); hush();
  C.hist.push({ q: C.q.slice(), prev: S.words[w.id], missed: new Set(C.missed), w });
  mark(w, ok, C.missed.has(w)); logDay('c', w.topic); save(); if (ok) react(true);
  C.busy = true;
  const deck = C; // за время анимации можно успеть открыть другую колоду
  const done = () => {
    deck.q.shift(); if (!ok) deck.missed.add(w); // отложенная карточка в эту колоду не возвращается
    deck.flipped = false; deck.busy = false;
    if (R[0] !== 'cards' || C !== deck) return;
    render();
    if (document.activeElement?.dataset.act === 'know') focusCard();
  };
  const card = $('#card');
  if (!card || matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
  card.classList.remove('drag'); card.style.setProperty('--dx', (ok ? 1 : -1) * 130 + '%'); card.classList.add('leave');
  setTimeout(done, 200);
}
/* «Не знаю» на закрытой карточке: сначала показываем перевод */
function reveal() {
  const card = $('#card'), was = C.dragged, held = $('.answer').contains(document.activeElement);
  card.classList.remove('drag'); card.dataset.side = ''; card.style.removeProperty('--dx'); card.style.removeProperty('--rot');
  C.reveal = Date.now(); C.dragged = false; flip(); C.dragged = was;
  $('.answer').innerHTML = answerBtns(); if (held) $('.answer .btn').focus({ preventScroll: true });
}
/* После ответа мышкой пробел должен переворачивать карточку, а не нажимать ту же кнопку */
const focusCard = () => ($('.front .flip') || main).focus({ preventScroll: true });
function bindSwipe() {
  const card = $('#card'); if (!card) return;
  let x0 = null, y0 = 0, dx = 0;
  card.addEventListener('pointerdown', e => { if (e.button) return; x0 = e.clientX; y0 = e.clientY; dx = 0; });
  card.addEventListener('pointermove', e => {
    if (x0 != null && !e.buttons && !card.classList.contains('drag')) x0 = null; // кнопку отпустили за краем карточки
    if (x0 == null || C.busy) return;
    dx = e.clientX - x0;
    if (!card.classList.contains('drag')) { if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(e.clientY - y0)) return; card.classList.add('drag'); card.setPointerCapture(e.pointerId); }
    card.style.setProperty('--dx', dx + 'px'); card.style.setProperty('--rot', dx / 24 + 'deg');
    card.dataset.side = dx > 60 ? 'good' : dx < -60 ? 'bad' : '';
  });
  const end = e => {
    if (x0 == null) return; x0 = null;
    if (!card.classList.contains('drag')) return;
    C.dragged = true; setTimeout(() => { if (C) C.dragged = false; }, 50);
    if (e.type === 'pointerup' && Math.abs(dx) > 90) answerCard(dx > 0);
    else { card.classList.remove('drag'); card.dataset.side = ''; card.style.removeProperty('--dx'); card.style.removeProperty('--rot'); }
  };
  card.addEventListener('pointerup', end); card.addEventListener('pointercancel', end);
}
function flip() {
  if (!C?.q.length || C.dragged || C.busy) return;
  C.flipped = !C.flipped;
  const c = $('#card'), hadFocus = c.contains(document.activeElement);
  c.classList.toggle('flipped', C.flipped); $('.front').inert = C.flipped; $('.back').inert = !C.flipped;
  if (hadFocus) c.querySelector(C.flipped ? '.back .flip' : '.front .flip').focus({ preventScroll: true });
  if (C.flipped) say(S.opt.dir === 'no' ? C.q[0].ru : C.q[0].no);
  if (C.flipped && S.opt.auto) speak(C.q[0].no);
}

/* ---------- тексты ---------- */
const textList = t => `<ul class="textlist">${t.texts.map((x, i) => {
  const r = S.texts[x.id];
  return `<li><a href="#/texts/${t.id}/${i}"><span><b lang="nb">${esc(x.no)}</b><small>${esc(x.ru)}</small></span><span class="meta">${t.lvl === 'a' ? LEVELS[x.level] : stepById(t.lvl).name}${r ? `<strong>${r.s} из ${r.n}</strong>` : ''}</span></a></li>`;
}).join('')}</ul>`;
const vTexts = t => band('Тексты с пропусками', 'Читаешь и вставляешь слово, которое подходит.', { art: ['penn', 'avis'] }) + `<div class="wrap narrow"><div class="tools">${topicSelect('texts')}</div>${textList(t)}</div>`;
function newText(t, i) {
  const x = t.texts[i], gaps = x.tokens.filter(k => k.gap);
  E = { t, i, x, gaps, ans: gaps.map(() => ''), opts: gaps.map(g => shuffle([g.a, ...g.wrong])), at: 0, checked: false, tr: false, input: S.opt.input };
  const d = drafts()[x.id]; // ответы, начатые до перезагрузки или ухода на другой экран
  if (d?.ans?.length === gaps.length && d.opts?.length === gaps.length && gaps.every((g, k) => d.opts[k].length === g.wrong.length + 1 && [g.a, ...g.wrong].every(o => d.opts[k].includes(o)))) { E.ans = d.ans; E.opts = d.opts; E.at = Math.min(gaps.length - 1, d.at | 0); }
}
const gapOk = i => [E.gaps[i].a, ...E.gaps[i].alt].some(a => norm(a) === norm(E.ans[i]));
function vText() {
  const { x, t, gaps } = E, type = E.input === 'type'; let gi = -1;
  /* Знаки рядом с пропуском держим вместе с ним, иначе точка уезжает на новую строку */
  const tok = x.tokens, head = k => k && !k.gap && !E.checked ? k.s.match(/^[^\s]*/)[0] : '', tail = k => k && !k.gap && !E.checked && /\s/.test(k.s) ? k.s.match(/[^\s]*$/)[0] : '';
  const gap = k => {
    const i = ++gi, a = E.ans[i];
    if (E.checked) return gapOk(i) ? `<mark class="yes">${esc(k.a)}</mark>` : `<mark class="nope">${a ? `<s>${esc(a)}</s> ` : ''}${esc(k.a)}</mark>`;
    if (type) return `<input class="gap${i === E.at ? ' at' : ''}" data-gap="${i}" value="${esc(a)}" style="width:${Math.max(4, k.a.length + 2)}ch" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Пропуск ${i + 1}, ${POS[k.pos]}">`;
    return `<button class="gap${i === E.at ? ' at' : ''}${a ? ' has' : ''}" data-act="gap" data-v="${i}" aria-label="Пропуск ${i + 1}${a ? ': ' + esc(a) : ''}">${a ? esc(a) : '&nbsp;'}</button>`;
  };
  const body = tok.map((k, n) => {
    if (k.gap) return `<span class="nb">${esc(tail(tok[n - 1]))}${gap(k)}${esc(head(tok[n + 1]))}</span>`;
    const from = tok[n - 1]?.gap ? head(k).length : 0, to = tok[n + 1]?.gap ? tail(k).length : 0;
    return esc(k.s.slice(from, Math.max(from, k.s.length - to)));
  }).join('');
  const full = E.ans.every(a => a.trim()), g = gaps[E.at];
  let panel;
  if (E.checked) {
    const s = gaps.filter((_, i) => gapOk(i)).length;
    panel = `<section class="result"><h2>Верно ${s} из ${gaps.length}</h2><ul class="notes">${gaps.map((k, i) => `<li class="${gapOk(i) ? 'yes' : 'nope'}">${ic(gapOk(i) ? 'ok' : 'no')}<div><b lang="nb">${esc(k.a)}</b> <span class="muted">${POS[k.pos]}</span><p>${esc(k.note)}</p></div></li>`).join('')}</ul>${missLink('t', s < gaps.length)}${vClaims()}
      <div class="row"><button class="btn quiet" data-act="again">Ещё раз</button>${E.i < t.texts.length - 1 ? `<a class="btn" href="#/texts/${t.id}/${E.i + 1}">Следующий текст</a>` : `<a class="btn" href="#/test/${t.id}">К тесту</a>`}</div></section>`;
  } else {
    panel = `<div class="panel"><p class="ask" id="ask">${askLine()}</p>${type ? KEYS : `<div class="opts">${E.opts[E.at].map(o => `<button lang="nb" data-act="opt" data-v="${esc(o)}" aria-pressed="${E.ans[E.at] === o}">${esc(o)}</button>`).join('')}</div>`}<button class="btn check" data-act="check"${full ? '' : ' disabled'}>Проверить</button></div>`;
  }
  return `<div class="wrap narrow textpage" style="${paintOf(t.i)}"><a class="up" href="#/texts/${t.id}">${ic('back')}${esc(t.ru)}</a>${cluster(t)}<h1 lang="nb">${esc(x.no)}</h1><p class="lead">${esc(x.ru)}</p>
    ${E.checked ? '' : `<div class="tools">${seg('input', E.input, [['pick', 'Выбирать слово'], ['type', 'Вписывать']], 'Как отвечать')}</div>`}
    <button class="link trbtn" data-act="tr" aria-expanded="${E.tr}">${E.tr ? 'Скрыть перевод' : 'Показать перевод'}</button>${E.tr ? `<p class="translation">${esc(x.tr)}</p>` : ''}
    <div class="text" lang="nb">${body}</div>${E.checked ? sayBtn(plain(x.tokens), 'Прослушать текст') : ''}
    ${panel}</div>`;
}
const askLine = () => { const g = E.gaps[E.at]; return `Пропуск ${E.at + 1} из ${E.gaps.length}: <b>${POS[g.pos]}</b>${E.input === 'type' ? `, начинается на «${esc(g.a[0])}»` : ''}`; };

/* ---------- тест ---------- */
function vTest(t) {
  const w = S.week, now = w?.topic === t.id, left = now ? 7 - weekDay() : 0, hist = S.tests.slice().reverse().slice(0, 12);
  return band('Недельный тест', 'Проверка темы недели. Пересдавать можно сколько угодно.', { art: ['klokke', 'diplom'] }) + `<div class="wrap narrow"><div class="tools">${topicSelect('test')}</div>
    <section class="intro"><p>20 вопросов по теме «${esc(t.ru)}»: перевод, артикли, пропуски в предложениях и слова, которые нужно написать самому. Для зачёта хватит 16 верных ответов.</p>
    ${now && !w.passed && left > 0 ? `<p class="muted">Неделя закончится ${dateRu(addDays(w.start, 6))}. Сдать можно и раньше.</p>` : ''}
    <div class="row">${T && !T.done ? `<a class="btn" href="#/test/run">Продолжить: ${esc(T.t.ru)}, вопрос ${T.i + 1} из ${T.q.length}</a><button class="btn quiet" data-act="starttest" data-v="${t.id}">Начать новый вместо него</button><p class="muted">Прежние ответы сохранены, можно продолжить с того же места.</p>` : `<button class="btn" data-act="starttest" data-v="${t.id}">Начать тест</button>`}</div></section>
    ${hist.length ? `<h2>Прошлые тесты</h2><ul class="hist">${hist.map(h => `<li><span>${esc(topicById(h.t).ru)}</span><span class="muted">${dateRu(h.d)}</span><b class="${h.s / h.n >= PASS ? 'yes' : 'nope'}">${h.s} из ${h.n}</b></li>`).join('')}</ul>` : ''}</div>`;
}
function vRun() {
  const q = T.q[T.i], a = T.ans[T.i];
  const opts = lang => `<div class="choices">${q.opts.map((o, i) => `<button data-act="pick" data-v="${esc(o)}" aria-pressed="${a === o}"${lang ? ' lang="nb"' : ''}><kbd>${i + 1}</kbd>${esc(o)}</button>`).join('')}</div>`;
  let ask, body;
  if (q.kind === 'mean') { ask = `Что значит это слово?<span class="sr" lang="nb"> ${esc(q.w.no)}</span>`; body = `<p class="big" lang="nb">${noHtml(q.w)}</p>${opts()}`; }
  if (q.kind === 'art') { ask = `Какой артикль у слова «${esc(q.w.ru)}»?`; body = `<p class="big" lang="nb"><span class="blank"></span> ${esc(q.w.base)}</p>${opts(1)}`; }
  if (q.kind === 'gap') { ask = `Какое слово пропущено? (${POS[q.g.pos]})`; body = `${q.prev ? `<p class="prev" lang="nb">${esc(balance(q.prev.map(k => !k.gap ? k.s : T.q.some(x => x.g === k) ? '…' : k.a).join('')))}</p>` : ''}<p class="sentence" lang="nb">${q.s.map(k => !k.gap ? esc(k.s) : k === q.g ? `<span class="blank">${a ? esc(a) : ''}</span>` : esc(k.a)).join('')}</p>${opts(1)}`; }
  if (q.kind === 'write') { ask = `Напиши <span class="nb">по-норвежски</span> (${POS[q.w.pos]})`; body = `<p class="big ru">${esc(q.w.ru)}</p><p class="muted">Начинается на «${esc([...q.w.base][0])}»${q.w.pos === 'n' ? ', артикль писать не обязательно' : q.w.pos === 'v' ? ', инфинитив' : ''}</p><input class="field" id="field" lang="nb" value="${esc(a || '')}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Ответ">${KEYS}`; }
  const last = T.i === T.q.length - 1, empty = T.q.filter((_, i) => i !== T.i && !T.ans[i]?.trim()).length;
  return `<div class="wrap narrow"><div class="xhead"><a class="xclose" href="#/test/${T.t.id}" aria-label="Выйти, ответы сохранятся">${ic('no')}</a><div class="bar" role="progressbar" aria-label="Вопрос" aria-valuemin="0" aria-valuemax="${T.q.length}" aria-valuenow="${T.i + 1}"><i style="width:${(T.i + 1) / T.q.length * 100}%"></i></div><p class="count">Вопрос ${T.i + 1} из ${T.q.length}</p></div>
    <section class="question">${picOf(q.w) && q.kind !== 'mean' ? art(picOf(q.w), 'qpic') : ''}<h1>${ask}</h1>${body}</section>${last && empty ? `<p class="muted gapped">Без ответа: ${plural(empty, 'вопрос', 'вопроса', 'вопросов')}. К ${empty === 1 ? 'нему' : 'ним'} можно вернуться кнопкой «Назад».</p>` : ''}<div class="row ends tdock"><button class="btn quiet" data-act="prevq"${T.i ? '' : ' disabled'}>Назад</button><button class="btn" data-act="nextq">${last ? 'Закончить' : a ? 'Дальше' : 'Пропустить'}</button></div></div>`;
}
const balance = s => { const o = (s.match(/«/g) || []).length, c = (s.match(/»/g) || []).length; return o > c ? s + '»' : o < c ? '«' + s : s; };
function finishTest() {
  T.done = true; T.score = T.q.filter((q, i) => isRight(q, T.ans[i])).length;
  T.q.forEach((q, i) => { if (!q.w) return; if (!isRight(q, T.ans[i])) mark(q.w, false); else if (q.kind === 'write' && !known(q.w)) markKnown(q.w); }); // написал сам, значит знает
  T.q.forEach((q, i) => { const m = q.kind === 'gap' ? missGap(T.t.texts[q.key[0]], q.g) : { k: q.kind, id: q.w.id }; if (isRight(q, T.ans[i])) missFix(m); else missAdd(m, T.ans[i], 'q'); });
  S.tests.push({ t: T.t.id, d: dayKey(), s: T.score, n: T.q.length });
  if (S.week?.topic === T.t.id && T.score / T.q.length >= PASS) S.week.passed = true;
  logDay('q', T.t.id); save(); saveTest(T); go('test/result');
}
function vResult() {
  const ok = T.score / T.q.length >= PASS, bad = T.q.map((q, i) => [q, T.ans[i]]).filter(([q, a]) => !isRight(q, a)), nw = bad.filter(([q]) => q.w).length, passed = S.week?.passed && S.week.topic === T.t.id, n = passed && nextTopic();
  const right = q => q.kind === 'gap' ? q.g.a : q.kind === 'mean' ? q.w.ru : q.w.no;
  return `<div class="wrap narrow"><div class="score">${ok && once(T) ? confetti() : ''}${houseIcon(T.t)}<div><h1>${T.score} из ${T.q.length}</h1><p>${ok ? `Тема «${esc(T.t.ru)}» сдана.` : `Для зачёта нужно ${Math.ceil(PASS * T.q.length)}. ${bestTest(T.t.id) >= PASS ? 'Но тема уже сдана раньше, и это не изменится.' : 'Повтори слова и попробуй снова.'}`}</p></div></div>
    <div class="row">${ok && n ? `<button class="btn" data-act="week" data-v="${n.id}">Начать тему «${esc(n.ru)}»</button>` : ok ? `<a class="btn" href="#/topics/${T.t.lvl}">Выбрать следующую тему</a>` : `<a class="btn" href="#/cards/${T.t.id}/learn">Повторить слова</a>`}<button class="btn quiet" data-act="starttest" data-v="${T.t.id}">Пройти ещё раз</button></div>
    ${bad.length ? `<h2>Ошибки</h2>${nw ? `<p class="muted">${nw === 1 ? 'Слово из этого списка вернулось' : 'Слова из этого списка вернулись'} в карточки как «не знаю».</p>` : ''}<ul class="errors">${bad.map(([q, a]) => `<li><p${q.kind === 'gap' ? ' lang="nb"' : ''}>${q.kind === 'gap' ? esc(balance(plain(q.s))) : q.kind === 'mean' ? `<span lang="nb">${esc(q.w.no)}</span>` : esc(q.w.ru)}</p><p>${a?.trim() ? `<s>${esc(a)}</s>` : '<span class="muted">нет ответа:</span>'} <b>${esc(right(q))}</b></p>${q.kind === 'gap' ? `<p class="muted">${esc(q.g.note)}</p>` : ''}</li>`).join('')}</ul>${missLink('q')}` : '<p class="lead">Ни одной ошибки.</p>'}</div>`;
}

/* ---------- настройки ---------- */
/* Есть ли в прогрессе хоть что-то, что жалко потерять */
const hasWork = s => s.tests.length || s.mine.length || s.star.length || s.miss.length || s.fixed || s.week || s.place || ['words', 'texts', 'days', 'rules', 'oral'].some(k => Object.keys(s[k]).length);
const inside = s => `выучено слов: ${knownCount(s)}, своих слов: ${s.mine.length}, дней с занятиями: ${Object.keys(s.days).length}, тестов: ${s.tests.length}`;
const knownCount = s => Object.values(s.words).filter(w => w.b > 0).length;
function useProgress(d) { S = { ...d, rem: S.rem, opt: S.opt }; syncMine(S.mine); // напоминание и оформление у каждого устройства свои
  save(); C = E = T = X = sel = incoming = null; saveTest(null); try { localStorage.removeItem(DKEY); localStorage.removeItem(XKEY); } catch { /* хранилище недоступно */ } applyTheme(); }
function vSettings() {
  return band('Настройки', 'Действуют только на этом устройстве.', { art: ['tannhjul', 'lampe'] }) + `<div class="wrap sets"><section class="set"><h2>Оформление</h2>${seg('theme', S.opt.theme, [['auto', 'Как в системе'], ['light', 'День'], ['dark', 'Вечер']], 'Оформление')}
      <h3>Размер текста</h3>${seg('size', S.opt.size, [['m', 'Обычный'], ['l', 'Крупный'], ['xl', 'Очень крупный']], 'Размер текста')}</section>
    <section class="set"><h2>Занятия</h2><h3>Сколько заданий зажигает фонарь</h3>${seg('goal', String(S.opt.goal), [['5', '5, легко'], ['10', '10, в темпе'], ['20', '20, усердно']], 'Дневная цель')}
      <h3>Карточек в одной колоде</h3>${seg('decksize', String(S.opt.deck), [['10', '10'], ['20', '20'], ['0', 'Все сразу']], 'Карточек в колоде')}
      <h3>Отклик на ответ</h3>${seg('fx', canBuzz() ? S.opt.fx : { buzz: 'off', all: 'sound' }[S.opt.fx] || S.opt.fx, canBuzz() ? [['off', 'Нет'], ['buzz', 'Вибрация'], ['sound', 'Звук'], ['all', 'Вместе']] : [['off', 'Нет'], ['sound', 'Звук']], 'Отклик на ответ')}</section>
    <section class="set" id="remind"><h2>Напоминание</h2><p>Каждый день в это время пора зажечь фонарь на пристани.</p>
      <label class="pick time"><span>Время</span><input type="time" value="${S.rem.time}" data-change="time" required></label>
      <div class="row"><button class="btn" data-act="ics">Добавить в календарь</button><a class="btn quiet" href="${esc(googleLink())}" target="_blank" rel="noopener">Google Календарь</a></div>
      <p class="muted gapped">Календарь напомнит точно в срок, даже если приложение закрыто. Поменяешь время здесь, удали старое событие в календаре и добавь новое.</p>
      ${canNotify() ? `<div class="gapped">${S.rem.on && Notification.permission === 'granted'
        ? `<button class="btn quiet" data-act="remoff">Выключить уведомления Ordhus</button><p class="muted gapped">${background ? 'Уведомления включены. Если фонарь не горит, приложение напомнит о себе днём. Час выбирает браузер.' : `Уведомления включены, но придут только пока приложение открыто в фоне. Чтобы оно напоминало и закрытым, установи его в Chrome или Edge и включи уведомления заново. На iPhone выручит календарь.`}</p>`
        : `<button class="btn quiet" data-act="remon">Включить уведомления Ordhus</button>${Notification.permission === 'denied' ? '<p class="muted gapped">Браузер запретил уведомления для этого сайта. Разреши их в настройках сайта и нажми кнопку ещё раз.</p>' : '<p class="muted gapped">Приложение само напомнит, если фонарь ещё не горит.</p>'}`}</div>` : ''}</section>
    <section class="set"><h2>Перенос на другое устройство</h2><p>Прогресс хранится в этом браузере. Чтобы продолжить на телефоне или планшете, сохрани файл здесь и загрузи его там.</p><div class="row"><button class="btn quiet" data-act="export">Сохранить в файл</button><label class="btn quiet file">Загрузить из файла<input type="file" accept=".json,application/json" data-change="import"></label></div>${incoming ? `<div role="status"><p class="gapped">В файле ${inside(incoming)}.<br>Здесь сейчас ${inside(S)}.<br>Прогресс из файла заменит здешний.</p><div class="row"><button class="btn quiet" data-act="cancel">Отмена</button><button class="btn" data-act="replace">Заменить</button></div></div>` : notice ? `<p role="status" class="gapped">${notice}</p>` : ''}</section>
    <section class="set"><h2>Озвучка</h2><p>${nWords(REC.size)} читает живой человек, их слышно на любом устройстве. Без интернета звучат слова открытой темы и те, что ты уже слушал.</p><p class="v-on gapped">Остальное читает норвежский голос ${voice?.localService === false ? `браузера, ему нужен интернет.${spare ? ' Без интернета читает голос устройства.' : ''}` : 'этого устройства.'}</p><p class="v-off gapped">Для предложений и остальных слов нужен норвежский голос, на этом устройстве его нет. Добавь его в настройках речи системы. На компьютере проще открыть сайт в Edge: там норвежские голоса встроены.</p><div><h3>Скорость речи</h3>${seg('rate', String(S.opt.rate), [['0.7', 'Медленно'], ['0.9', 'Спокойно'], ['1.05', 'Обычно']], 'Скорость речи')}<h3>Читать слова без нажатия</h3>${seg('auto', S.opt.auto ? '1' : '0', [['0', 'Нет'], ['1', 'Да']], 'Читать слова без нажатия')}</div></section>
    <section class="set"><h2>На экран устройства</h2><p>${matchMedia('(display-mode: standalone)').matches ? 'Приложение установлено и работает без интернета.' : installer ? 'Приложение можно поставить рядом с другими. Оно откроется в своём окне и будет работать без интернета.' : 'В меню браузера выбери «Установить» или «Добавить на главный экран». В Safari это кнопка «Поделиться», затем «На экран „Домой“».'}</p>${installer ? '<button class="btn quiet" data-act="install">Установить</button>' : ''}</section>
    ${vDevice()}
    <section class="set"><h2>Начать заново</h2><p>Удалит выученные и свои слова, тексты, результаты тестов и всё, что появилось на пристани. Отменить это нельзя.</p>${resetArmed ? '<div class="row"><button class="btn quiet" data-act="cancel">Отмена</button><button class="btn bad" data-act="reset">Точно удалить весь прогресс</button></div>' : '<button class="btn bad" data-act="arm">Удалить прогресс</button>'}</section></div>`;
}

/* ---------- отрисовка ---------- */
function view() {
  const [a = '', b, c] = R;
  if (a === 'topics') return topicById(b) ? vTopic(topicById(b)) : vTopics(stepById(b) || stepById(levelNow()));
  if (a === 'level') return vLevel();
  if (a === 'learn') { if (topicById(b)) sel = b; return vLearn(); }
  if (a === 'words') { return vWords(); }
  if (a === 'progress') return vProgress();
  if (a === 'grammar') return vGrammar(GRAMMAR.find(g => g.id === b));
  if (a === 'phrases') { if (topicById(b)) sel = b; return vPhrases(topicNow()); }
  if (a === 'about') return vAbout();
  if (a === 'errors') return vErrors(b);
  if (a === 'quick') return vQuick();
  if (a === 'drill' && DRILL[b]) { const key = b + '/' + (c || ''); if (!X || X.key !== key) X = takeX(key) || makeDrill(b, c); return vDrill(); }
  if (a === 'cards') { if (topicById(b)) sel = b; const t = SETS[b] ? (C?.t.id === b ? C.t : deckById(b)) : topicNow(); if (!C || C.t.id !== t.id || (c && C.mode !== c && !C.manual)) newCards(t, ['learn', 'later', 'rep', 'all'].includes(c) ? c : undefined); return vCards(); }
  if (a === 'texts') { if (topicById(b)) sel = b; const t = topicNow(); if (b === t.id && /^\d+$/.test(c) && t.texts[c]) { if (!E || E.t !== t || E.i !== +c) newText(t, +c); return vText(); } return vTexts(t); }
  if (a === 'test') { if (b === 'run' && T && !T.done) return vRun(); if (b === 'result' && T?.done) return vResult(); if (topicById(b)) sel = b; return vTest(topicNow()); }
  if (a === 'settings') return vSettings();
  if (starting()) return vStart();
  return vHome();
}
function applyTheme() {
  const dark = S.opt.theme === 'dark' || (S.opt.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.size = S.opt.size;
  paintPage();
}
/* Каждый раздел и каждая тема окрашивают страницу в свой цвет */
const FIELD = { learn: 0, topics: 8, words: 5, progress: 4, grammar: 3, phrases: 6, settings: 8, about: 2, level: 11, start: 8, errors: 1, quick: 4 };
function paintPage() {
  const a = R[0] || '', t = a === 'cards' ? C?.t : a === 'test' && (R[1] === 'run' || R[1] === 'result') ? T?.t : a === 'drill' ? topicById(R[2]) || topicById(X?.topic) || (R[1] === 'day' || !R[2] ? topicById(S.week?.topic) : null) : ['topics', 'texts', 'test', 'phrases', 'learn'].includes(a) ? topicById(R[1]) || (a === 'texts' || a === 'test' ? topicNow() : null) : null;
  const i = $('.sky', main) ? -1 : a === 'drill' && ['level', 'ear', 'speak'].includes(R[1]) ? 11 : a === 'learn' ? 0 : R[1] === 'err' ? 1 : t && t.i >= 0 ? t.i % 12 : a === 'cards' ? 5 : R[1] === 'rule' ? 3 : R[1] === 'level' || R[1] === 'ear' || R[1] === 'speak' ? 11 : FIELD[a] ?? -1, d = document.documentElement;
  d.style.cssText = `--kb:${d.style.getPropertyValue('--kb') || '0px'};` + (i < 0 ? '' : paintOf(i));
  d.classList.toggle('at-home', i < 0);
  const dark = d.dataset.theme === 'dark'; $('meta[name=theme-color]').content = dark ? '#142330' : i < 0 ? '#a9dcea' : PAINT[i];
}
function render(moved) {
  const f = document.activeElement, act = f?.dataset?.act, val = f?.dataset?.v, inMain = main.contains(f), list = byKey && inMain && f.tagName === 'SELECT' && f.dataset.change;
  const shore = $('.shore'), sx = shore?.scrollLeft;
  main.innerHTML = view(); paintPage(); drawnDay = dayKey(); if (R[0] === 'drill' && X) saveX();
  const a = NAMES[R[0]] || NAV.some(n => n[0] === R[0]) || (R[0] === 'drill' && X) ? R[0] : '', cur = a === 'drill' && isTest(X) ? 'topics' : PART[a] || a, // незнакомый адрес открывает главную
     focus = a === 'drill' || (a === 'cards') || (a === 'test' && R[1] === 'run') || (a === 'texts' && R[2]) || a === 'quick' || starting();
  const link = on => ([h, name, icon]) => `<a href="#/${h}"${h === on ? ' aria-current="page"' : ''}>${ic(icon)}<span>${name}</span></a>`;
  $('#top').innerHTML = `<div class="wrap"><a class="brand" href="#/">${LOGO}${esc(APP_NAME)}</a><nav aria-label="Разделы">${[...NAV, ['grammar', 'Справочник', 'book']].map(link(cur)).join('')}</nav><a class="gear" href="#/settings" aria-label="Настройки"${cur === 'settings' ? ' aria-current="page"' : ''}>${ic('gear')}</a></div>`;
  $('#tabs').innerHTML = NAV.map(link(cur === 'grammar' ? 'learn' : cur)).join('');
  $('#foot').innerHTML = focus ? '' : footer(); document.documentElement.classList.toggle('focus', !!focus);
  const page = a === 'drill' && X ? X.title : a === 'topics' && topicById(R[1]) ? topicById(R[1]).ru : a === 'topics' ? `Темы ${(stepById(R[1]) || stepById(levelNow())).name}` : a === 'texts' && R[2] && E ? E.x.no : a === 'phrases' ? `Фразы: ${topicNow().ru}` : a === 'test' && T && (R[1] === 'run' || R[1] === 'result') ? `${R[1] === 'run' ? 'Тест' : 'Результат теста'}: ${T.t.ru}` : starting() ? 'Начало' : a === 'grammar' && R[1] ? GRAMMAR.find(g => g.id === R[1])?.title || NAMES.grammar : NAMES[a] || NAV.find(n => n[0] === a && a)?.[1] || '';
  document.title = page ? page + ' | ' + APP_NAME : APP_NAME + ': норвежский по темам';
  fitCards(); bindSwipe(); fitChart(); showGot();
  const s = $('.shore');
  if (s) { const h = s.querySelector('a.now'); if (!moved && sx != null) s.scrollLeft = sx; else if (h) { const r = h.getBoundingClientRect(), q = s.getBoundingClientRect(); s.scrollLeft += r.left - q.left - q.width / 2 + r.width / 2; } }
  const again = list && main.querySelector(`select[data-change="${list}"]`); // список листают стрелками: фокус остаётся в нём
  if (again) { if (moved) scrollTo(0, 0); again.focus({ preventScroll: true }); }
  else if (moved && R[1] === 'remind') { main.focus({ preventScroll: true }); $('#remind').scrollIntoView(); }
  else if (moved) { scrollTo(0, 0); if (moved !== 'first') { glide(main); if (focus) hideToast(); } if (moved !== 'first') main.focus({ preventScroll: true }); if (R[0] === 'texts') showGap(); }
  else if (inMain && act) { const m = [...main.querySelectorAll(`[data-act="${act}"]`)]; (m.find(x => x.dataset.v === val) || m[0] || main).focus({ preventScroll: true }); }
  if (R[0] === 'test' && R[1] === 'run' && $('#field')) $('#field').focus({ preventScroll: true });
}
function route(first) {
  const old = R.join('/');
  R = location.hash.replace(/^#\/?/, '').split('/').filter(x => x && !(x in {})); // «constructor» и подобное не адрес
  if (R[0] === 'texts' && old !== R.join('/')) E = null;
  if (R[0] === 'cards' && !old.startsWith('cards')) C = null;
  const fresh = R[0] === 'drill' && old !== R.join('/'); if (R[0] !== 'drill' || fresh) { X = null; stopRec(); } if (old !== R.join('/')) hush(); if (R[0] !== 'quick') { quickStop(); K = null; }
  if (R[0] === 'topics' && old !== R.join('/')) W.open = null;
  if (R[0] === 'words' && !old.startsWith('words')) W = { ...W, open: null, add: false, n: 60, form: {} };
  if (R[0] === 'words' && R[1] === 'add') { W.add = true; W.msg = ''; }
  resetArmed = 0; notice = ''; incoming = null; dev = null; devSent = '';
  pageAt = Date.now(); render(first === 'first' ? first : true); if (first !== 'first') soonSounds();
  skipSteps();
  if (fresh) startX();
}

/* Прокручивает текст, если активный пропуск закрыт панелью ответов */
function showGap() {
  const g = $('.gap.at'), p = $('.panel'); if (!g || !p) return;
  const over = g.getBoundingClientRect().bottom + 14 - p.getBoundingClientRect().top, up = g.getBoundingClientRect().top - 14;
  if (over > 0) scrollBy({ top: over }); else if (up < 0) scrollBy({ top: up });
}

function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); }

/* ---------- действия ---------- */
let lastField = null; // поле, в котором печатали последним
function insertLetter(l) {
  const last = lastField?.isConnected && lastField, f = $('#field') || $('#xfield') || (R[0] === 'texts' ? document.querySelector(`input[data-gap="${E?.at}"]`) : R[0] === 'words' ? last || $('#wq') : null); if (!f) return;
  const a = f.selectionStart ?? f.value.length; f.setRangeText(l, a, f.selectionEnd ?? a, 'end'); f.focus(); f.dispatchEvent(new Event('input', { bubbles: true }));
}
let begun = 0; // второй щелчок по «Начать тест» не должен выбрать ответ
let stepped = 0; // двойное нажатие на предпоследнем вопросе не должно закончить тест
function stepTest(d) { if (d > 0 && T.i === T.q.length - 1) { if (Date.now() - stepped > 400) finishTest(); return; } stepped = Date.now(); T.i = Math.max(0, T.i + d); saveTest(T); render(); glide($('.question'), d > 0 ? 22 : -22); if (!$('#field')) main.focus({ preventScroll: true }); scrollTo(0, 0); }
const ACT = {
  skip() { main.focus(); },
  past() { const t = $('#today') || $('.welcome'); t.tabIndex = -1; t.focus(); },
  say(v) { if (C?.dragged) return; speak(v); if (!byKey && ['cards', 'drill'].includes(R[0]) && document.activeElement?.dataset.act === 'say') document.activeElement.blur(); }, // после щелчка пробел и Enter снова про задание
  /* Предмет на плакате: нажал, и подпись сменилась на перевод */
  peek(v) { const w = wordById(v), b = [...document.querySelectorAll('[data-act=peek]')].find(x => x.dataset.v === v), l = b.querySelector('b'), ru = l.lang === 'nb'; l.lang = ru ? 'ru' : 'nb'; l.innerHTML = ru ? esc(w.ru) : noHtml(w); fitWords([l]); b.classList.toggle('seen', ru); b.querySelector('.sr').textContent = ru ? ', показать слово' : ', показать перевод'; if (ru) { say(w.ru); speak(w.no); } },
  week(v) { if (!S.week) return beginWith(v); startWeek(v); dropX('day/'); sel = v; go(''); },
  flip() { if (!hasty()) flip(); }, know(v) { if (!hasty()) answerCard(v === '1'); },
  deck(v) { newCards(SETS[C.t.id] ? deckById(C.t.id) : topicNow(), v); C.manual = true; render(); focusCard(); },
  undo() { if (C.busy || hasty()) return; const h = C.hist.pop(); if (!h) return; C.reveal = 0; if (h.prev) S.words[h.w.id] = h.prev; else delete S.words[h.w.id]; if (S.days[dayKey()]) logDay('c', h.w.topic, -1); C.q = h.q; C.missed = h.missed; C.flipped = false; save(); render(); focusCard(); },
  gap(v) { E.at = +v; render(); showGap(); },
  opt(v) { E.ans[E.at] = v; const n = E.ans.findIndex((a, i) => !a && i > E.at), m = E.ans.findIndex(a => !a); if (n >= 0) E.at = n; else if (m >= 0) E.at = m; saveDraft(E); render(); showGap(); },
  input(v) { S.opt.input = E.input = v; E.ans = E.ans.map(a => a.trim()); save(); render(); },
  tr() { E.tr = !E.tr; render(); },
  check() {
    const gap = E.ans.findIndex(a => !a.trim());
    if (gap >= 0) return document.querySelector(`[data-gap="${gap}"]`)?.focus();
    E.checked = true; saveDraft(E); const s = E.gaps.filter((_, i) => gapOk(i)).length, old = S.texts[E.x.id];
    if (!old || s > old.s) S.texts[E.x.id] = { s, n: E.gaps.length };
    E.gaps.forEach((g, i) => { const m = missGap(E.x, g); if (gapOk(i)) missFix(m); else missAdd(m, E.ans[i], 't'); });
    logDay('t', E.t.id); save(); render(); say(`Верно ${s} из ${E.gaps.length}`);
    main.focus({ preventScroll: true }); $('.text').scrollIntoView({ block: innerHeight < 600 ? 'start' : 'center' });
  },
  again() { newText(E.t, E.i); render(true); },
  letter: insertLetter,
  starttest(v) { const t = topicById(v); sel = v; T = { t, q: buildTest(t), i: 0, ans: [], done: false }; begun = Date.now(); saveTest(T); go('test/run'); },
  pick(v) { if (Date.now() - begun < 400) return; T.ans[T.i] = v; saveTest(T); render(); },
  nextq: () => stepTest(1), prevq: () => stepTest(-1),
  theme(v) { S.opt.theme = v; save(); applyTheme(); render(); },
  fx(v) { S.opt.fx = v; save(); render(); react(true); },
  size(v) { S.opt.size = v; save(); applyTheme(); render(); },
  goal(v) { S.opt.goal = +v; const d = S.days[dayKey()]; if (d && !litDay(dayKey())) setGoal(d); save(); render(); },
  decksize(v) { S.opt.deck = +v; save(); render(); },
  rate(v) { S.opt.rate = +v; save(); render(); speak(voice ? 'Hei! Hvordan går det?' : 'telefonnummer'); },
  auto(v) { S.opt.auto = v === '1'; save(); render(); },
  demoflip() { D.flip = !D.flip; render(); }, demopick(v) { D.ans = v; render(); },
  async install() { const p = installer; installer = null; await p?.prompt(); render(); },
  ...DRILL_ACT, ...PAGE_ACT, ...MISS_ACT, ...DEV_ACT, ...START_ACT, ...EXTRA_ACT,
  export: () => download(new Blob([JSON.stringify(S)], { type: 'application/json' }), `ordhus-${dayKey()}.json`),
  ics() { download(new Blob([icsFile()], { type: 'text/calendar' }), 'ordhus.ics'); say('Файл календаря сохранён. Открой его, чтобы добавить событие.'); },
  async remon() { await enableReminders(); render(); },
  async remoff() { await disableReminders(); render(); },
  arm() { resetArmed = Date.now(); render(); $('[data-act=cancel]').focus({ preventScroll: true }); $('[data-act=reset]').scrollIntoView({ block: 'center' }); },
  cancel() { if (Date.now() - resetArmed < 500) return; const armed = resetArmed; resetArmed = 0; incoming = null; render(); if (armed) $('[data-act=arm]')?.focus({ preventScroll: true }); }, // второй щелчок двойного клика не в счёт
  reset() { if (!resetArmed || Date.now() - resetArmed < 500) return; resetArmed = 0; useProgress(blank()); go(''); },
  replace() { if (!incoming) return; useProgress(incoming); notice = 'Прогресс загружен.'; render(); }
};
$('#toast').addEventListener('click', hideToast);
document.addEventListener('click', e => {
  const link = e.target.closest('a[href^="#/drill/"]'); // законченное и короткие упражнения по ссылке начинаются заново, занятие дня и проверки продолжаются
  if (link) { const [k, id = ''] = link.getAttribute('href').slice(8).split('/'), key = `${k}/${id}`; if ('fresh' in link.dataset || !begunX(key) || slotOf(key) === 'other') dropX(key); }
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  if (e.detail > 1 && ['nextq', 'prevq'].includes(b.dataset.act)) return;
  if (b.dataset.act === 'skip') e.preventDefault();
  ACT[b.dataset.act](b.dataset.v);
});
document.addEventListener('change', async e => {
  const k = e.target.dataset.change; if (!k) return;
  if (k === 'time') { if (e.target.value) { S.rem.time = e.target.value; save(); const g = $('#remind a[target=_blank]'); if (g) g.href = googleLink(); } return; } // без перерисовки: время набирают по одной цифре
  if (k === 'wt') { W.t = e.target.value; W.n = 60; W.open = null; render(); return; }
  if (k === 'dir') { S.opt.dir = e.target.value; save(); C.flipped = false; C.reveal = 0; render(); return; }
  if (k !== 'import') { if (topicById(e.target.value)) sel = e.target.value; return go(`${k}/${e.target.value}`); }
  const f = e.target.files[0]; if (!f) return;
  let d = null; try { d = clean(JSON.parse(await f.text())); } catch { /* не JSON */ }
  incoming = null;
  if (d && !hasWork(d)) notice = 'В этом файле пустой прогресс, загружать нечего.';
  else if (d && hasWork(S)) incoming = d;
  else if (d) { useProgress(d); notice = 'Прогресс загружен.'; } else notice = 'В этом файле нет прогресса. Выбери файл, который сохранило приложение.';
  render(); $('[role=status]')?.scrollIntoView({ block: 'center' });
});
document.addEventListener('input', e => {
  if (e.target.form?.id === 'addword') W.form[e.target.name] = e.target.value;
  if (e.target.id === 'xfield' && X) { X.items[X.i].ans = e.target.value; const b = $('[data-act=xcheck]'); if (b) b.disabled = !e.target.value.trim(); return; }
  if (e.target.id === 'wq') { W.q = e.target.value; W.n = 60; W.open = null; redrawWords(); return; }
  if (e.target.id === 'field') { T.ans[T.i] = e.target.value; saveTest(T); const b = document.querySelector('[data-act=nextq]'); if (T.i < T.q.length - 1) b.textContent = e.target.value.trim() ? 'Дальше' : 'Пропустить'; }
  if (e.target.dataset.gap) { E.ans[+e.target.dataset.gap] = e.target.value; saveDraft(E); $('.check').disabled = !E.ans.every(a => a.trim()); }
});
document.addEventListener('submit', e => { if (e.target.id === 'addword') { e.preventDefault(); addWord(e.target.elements); } });
document.addEventListener('focusin', e => {
  if (e.target.id === 'wq' && innerWidth < 768) setTimeout(() => { const y = e.target.getBoundingClientRect().top; if (y > 24) scrollBy(0, y - 12); }, 250);
  if (e.target.matches?.('input')) lastField = e.target;
  if (e.target.dataset?.gap === undefined) return;
  E.at = +e.target.dataset.gap; document.querySelectorAll('input.gap').forEach((x, i) => x.classList.toggle('at', i === E.at)); $('#ask').innerHTML = askLine(); requestAnimationFrame(showGap);
});
let byKey = false; // последним действием была клавиша, а не мышь или палец
document.addEventListener('pointerdown', e => { byKey = false; touched = true; if (e.target.closest('.letters')) e.preventDefault(); });
document.addEventListener('keydown', e => {
  byKey = touched = true;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.repeat && (e.key === 'Enter' || e.key === ' ') && e.target.closest?.('button, a')) return e.preventDefault(); // удержанная клавиша не должна отвечать сама
  if (e.key === 'Escape') { if (resetArmed || incoming) ACT.cancel(); else if (W.del) { W.del = null; redrawWords(); focusWord(W.open); } else if (W.open && ['words', 'topics'].includes(R[0])) ACT.wopen(W.open); return; }
  const el = e.target, onBtn = el.closest?.('button, a, select'), typing = el.matches?.('input');
  if (e.key === '/' && !typing) { e.preventDefault(); if (R[0] !== 'words') go('words'); setTimeout(() => $('#wq')?.focus(), 60); return; }
  if (R[0] === 'texts' && E && !E.checked && E.input === 'pick' && !e.repeat && !typing && E.opts[E.at][+e.key - 1]) { e.preventDefault(); return ACT.opt(E.opts[E.at][+e.key - 1]); }
  if (R[0] === 'drill') drillKeys(e, el, onBtn, typing);
  if (R[0] === 'quick' && K && !K.over && !e.repeat && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); return quickAnswer(e.key === 'ArrowRight'); }
  if (R[0] === 'cards' && C?.q.length && !el.closest?.('select') && !e.repeat) {
    if (e.key === ' ' && (!onBtn || onBtn.classList.contains('flip'))) { e.preventDefault(); flip(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); answerCard(false); }
    if (e.key === 'ArrowRight') { e.preventDefault(); answerCard(true); }
  }
  if (R[1] === 'run' && T && !T.done) {
    const q = T.q[T.i];
    if (q.opts && !typing && +e.key >= 1 && +e.key <= q.opts.length) ACT.pick(q.opts[e.key - 1]);
    else if (e.key === 'Enter' && !e.repeat && (typing || !onBtn || onBtn.dataset.act === 'pick') && T.ans[T.i]) { e.preventDefault(); stepTest(1); }
  }
  if (e.key === 'Enter' && el.dataset?.gap) { e.preventDefault(); const n = document.querySelector(`input[data-gap="${+el.dataset.gap + 1}"]`); n ? n.focus() : ACT.check(); }
});
/* iPhone не сжимает страницу под клавиатуру: поднимаем панель с буквами сами */
window.visualViewport?.addEventListener('resize', () => { const v = visualViewport, kb = innerHeight - v.height * v.scale; document.documentElement.classList.toggle('kb', kb > 120); document.documentElement.style.setProperty('--kb', (kb > 120 ? Math.round(kb) : 0) + 'px'); if (document.activeElement?.matches('input.gap')) requestAnimationFrame(showGap); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);
addEventListener('hashchange', route);
/* Другая вкладка сохранила прогресс: берём свежий, иначе затрём его старым */
const calm = () => ['', 'learn', 'topics', 'progress', 'grammar', 'phrases', 'about', 'settings', 'level'].includes(R[0] || '') && !resetArmed && !incoming;
addEventListener('storage', e => { if (e.key !== KEY) return; S = load(); syncMine(S.mine); applyTheme(); if (calm()) render(); else if (R[0] === 'words') redrawWords(); });
/* Браузер не принял запись: говорим сразу и держим полосу над страницей, пока запись не пройдёт */
onLost = () => {
  const bar = $('#lost'); if (!lost) return bar?.remove(); if (bar) return;
  main.insertAdjacentHTML('beforebegin', `<div id="lost" role="alert"><p><b>Прогресс не сохраняется.</b> Кончилось место или включён приватный режим.</p><button class="btn quiet" data-act="export">Сохранить в файл</button></div>`);
};
try { localStorage.setItem('ordhus-probe', '1'); localStorage.removeItem('ordhus-probe'); } catch { lost = true; onLost(); }
/* Новая веха: сообщаем и показываем рисунок */
var gotQ;
function showGot() { if (!gotQ?.length || (document.documentElement.classList.contains('focus') && !$('.finish'))) return; const list = gotQ, g = list[list.length - 1]; gotQ = [];
  const text = list.length > 1 ? `На пристани новое: ${list.map(x => x.name.toLowerCase()).join(', ')}.` : g.text, pic = `<svg viewBox="0 0 80 64" aria-hidden="true">${MILE[g.id]}</svg>`, row = $('.finish .row.mid');
  if (row) { row.insertAdjacentHTML('beforebegin', `<p class="gift">${pic}<span>${esc(text)}</span></p>`); say(text); } else toast(text, pic); }
onGot = list => { gotQ = [...(gotQ || []), ...list]; setTimeout(showGot, 500); };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; if (calm() && !touched) render(); });
addEventListener('appinstalled', () => { installer = null; if (calm()) render(); });
if ('speechSynthesis' in window) speechSynthesis.addEventListener?.('voiceschanged', () => { if (voice && ['learn', 'level'].includes(R[0])) render(); });
/* Приложение осталось открытым на ночь: обновляем день недели и повторения */
const wake = () => { if (document.visibilityState === 'visible' && drawnDay !== dayKey() && calm()) render(); };
document.addEventListener('visibilitychange', wake); addEventListener('focus', wake);
applyTheme(); route('first'); tellWorker();
/* Записи слов открытой темы скачиваются заранее, чтобы звучали и без интернета */
const soundsOf = new Set();
async function keepSounds() {
  const t = topicById(R[1]) || topicById(R[2]) || topicNow(); if (soundsOf.has(t.id) || !online() || navigator.connection?.saveData || !navigator.serviceWorker?.controller) return;
  soundsOf.add(t.id);
  for (const w of t.words) { const f = recOf(w.no); if (f && !haveSounds.has(f)) try { const r = await fetch(`sound/${f}.mp3`); if (r.ok) haveSounds.add(f); else soundsOf.delete(t.id); } catch { soundsOf.delete(t.id); return; } }
}
let soundsAt = 0;
const soonSounds = () => { clearTimeout(soundsAt); soundsAt = setTimeout(keepSounds, 2500); };
soonSounds(); addEventListener('online', soonSounds);
/* При первом входе шрифты приходят раньше, чем включается sw.js. Просим их ещё раз через него, чтобы остались и без интернета */
async function keepFonts() {
  const link = $('link[rel=stylesheet][href*="fonts.googleapis"]'); if (!link || !('caches' in window) || !navigator.serviceWorker?.controller || !online()) return;
  try {
    await document.fonts.ready; const files = performance.getEntriesByType('resource').map(r => r.name).filter(u => u.startsWith('https://fonts.gstatic.com/')), have = (await (await caches.open('ordhus-fonts')).keys()).map(r => r.url);
    await Promise.all([link.href, ...new Set(files)].filter(u => !have.includes(u)).map(u => fetch(u)));
  } catch { /* в другой раз */ }
}
setTimeout(keepFonts, 3000); navigator.serviceWorker?.addEventListener('controllerchange', () => setTimeout(keepFonts, 1500));
if ('caches' in window) caches.open('ordhus-lyd-3').then(c => c.keys()).then(k => { k.forEach(r => haveSounds.add(r.url.split('/').pop().replace('.mp3', ''))); if (!online()) soundsBack(); }).catch(() => {});
setInterval(() => { checkTime(); wake(); soonSounds(); }, 60000);

/* ---------- обновление сайта ----------
   sw.js скачивает новую версию целиком и ждёт. Включаем её при открытии или когда к приложению вернулись, но не посреди занятия */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
  const sw = navigator.serviceWorker; let asked = Date.now(), going = false;
  const swap = () => { if (!reg.waiting || !sw.controller || going) return; going = true; sw.addEventListener('controllerchange', () => location.reload(), { once: true }); reg.waiting.postMessage('swap'); };
  const watch = w => w?.addEventListener('statechange', () => { if (w.state === 'installed' && !touched) swap(); });
  if (reg.waiting) swap(); else watch(reg.installing);
  reg.addEventListener('updatefound', () => watch(reg.installing));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    if (reg.waiting && calm()) swap(); else if (Date.now() - asked > 36e5) { asked = Date.now(); reg.update().catch(() => {}); }
  });
  if (S.rem.on) registerBackground();
}).catch(() => {});
