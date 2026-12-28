/* Первый запуск: четыре коротких шага по адресам #/start … #/start/4, поэтому кнопка «Назад» на телефоне работает.
   До последней кнопки ничего не меняется. Здесь же общие части экранов итога: фонарь, числа, флажки */
let Z = null; try { Z = JSON.parse(sessionStorage.getItem('ordhus-start')); } catch { /* хранилище закрыто */ }
const keepZ = () => { try { if (Z) sessionStorage.setItem('ordhus-start', JSON.stringify(Z)); else sessionStorage.removeItem('ordhus-start'); } catch { /* хранилище закрыто */ } };
let begunHere = false, steps = 0; // первый запуск пройден на этой странице; сколько шагов сделано вперёд
const FROM = [
  ['zero', 'a', 'Начинаю с нуля', 'Приветствия, знакомство, первые слова', 'boble', 0],
  ['a', 'a', 'Знаю немного', 'Отдельные слова и простые фразы', 'ordbok', 5],
  ['b1', 'b1', 'Могу поговорить', 'О себе, работе и планах', 'avis', 3],
  ['b2', 'b2', 'Говорю уверенно', 'Читаю новости и спорю', 'tavle', 10],
  ['c1', 'c1', 'Говорю свободно', 'Хочу точные и редкие слова', 'diplom', 4]
];
const PACE = [[5, 'Легко'], [10, 'В темпе'], [20, 'Усердно']];
const tasksOf = n => plural(n, 'задание', 'задания', 'заданий');
const startStep = () => Math.min(4, Math.max(1, +R[1] || 1));
function vStart() {
  Z = { from: '', topic: '', goal: S.opt.goal, ...Z };
  const n = startStep(), lvl = FROM.find(f => f[0] === Z.from)?.[1] || 'a', list = topicsOf(lvl), t = topicById(Z.topic)?.lvl === lvl ? topicById(Z.topic) : null;
  const pick = (act, v, on, pic, i, name, sub) => `<li><button data-act="${act}" data-v="${v}" aria-pressed="${on}">${tile(pic, i)}<span><b>${name}</b><small>${sub}</small></span></button></li>`;
  const page = {
    1: () => [`Сколько норвежского ты уже знаешь?`, 'Подберём слова, которые тебе по силам.',
      `<ul class="picks">${FROM.map(([v, , name, sub, pic, i]) => pick('zfrom', v, Z.from === v, pic, i, name, sub)).join('')}</ul><p class="center"><a href="#/level">Не знаю свой уровень, пройти тест</a></p>`],
    2: () => ['С какой темы начнём?', 'Она станет темой недели. Поменять можно в любой день.',
      `<ul class="picks covers">${list.map(x => `<li><button data-act="ztopic" data-v="${x.id}" aria-pressed="${Z.topic === x.id}" style="${paintOf(x.i)}">${cluster(x)}<b>${esc(x.ru)}</b></button></li>`).join('')}</ul>`],
    3: () => ['Сколько заниматься в день?', 'Столько карточек или заданий зажигает фонарь у твоего домика. Один текст или тест тоже подойдёт.',
      `<ul class="picks pace">${PACE.map(([g, name]) => `<li><button data-act="zgoal" data-v="${g}" aria-pressed="${Z.goal === g}"><span class="num">${g}</span><span><b>${name}</b><small>${tasksOf(g)} в день</small></span></button></li>`).join('')}</ul>`],
    4: () => ['Когда напоминать?', 'В это время Ordhus напомнит зажечь фонарь. Можно пропустить и включить позже в настройках.',
      `<div class="remset" id="remind"><label class="pick time"><span>Каждый день в</span><input type="time" value="${S.rem.time}" data-change="time" required></label>
        <div class="row">${!canNotify() ? '' : reminding() ? `<p class="okline" role="status">${ic('ok')}Уведомления включены</p>` : Notification.permission === 'denied' ? '<p class="muted">Уведомления для этого сайта запрещены в браузере. Календарь работает и без них.</p>' : '<button class="btn quiet" data-act="remon">Включить уведомления</button>'}<button class="btn quiet" data-act="ics">Добавить в календарь</button></div></div>
      <div class="plan"><h2>Твой план</h2><ul><li>${art('kalender')}<span>Тема недели <b>${esc((t || list[0]).ru)}</b></span></li><li>${art('lampe')}<span>Каждый день <b>${tasksOf(Z.goal)}</b></span></li><li>${art('diplom')}<span>На седьмой день <b>тест из 20 вопросов</b></span></li></ul></div>`]
  }[n]();
  return `<div class="wrap narrow startpage"><div class="xhead">${n > 1 ? `<button class="xclose" data-act="zback" aria-label="Вернуться на шаг">${ic('back')}</button>` : `<a class="xclose" href="#/" aria-label="Вернуться на главную">${ic('no')}</a>`}<div class="bar" role="progressbar" aria-label="Шаг" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${n}"><i style="width:${n * 25}%"></i></div><span class="xnum">${n} из 4</span></div>
    <h1 tabindex="-1">${page[0]}</h1><p class="lead">${page[1]}</p>${page[2]}${n === 4 ? '<div class="startgo"><button class="btn" data-act="zgo">Начать первое занятие</button></div>' : ''}</div>`;
}
const stepTo = n => { keepZ(); steps++; go('start/' + n); };
/* Тема выбрана на другом экране, например после теста уровня: остаются цель и напоминание */
function beginWith(id) { const l = topicById(id).lvl; Z = { from: FROM.find(f => f[1] === l && f[0] !== 'zero')[0], topic: id, goal: S.opt.goal }; stepTo(3); }
/* «Назад» из первого занятия проходит шаги насквозь и открывает экран, с которого всё началось */
const skipSteps = () => R[0] === 'start' && S.week && begunHere && history.back();
const START_ACT = {
  zback() { if (hurry()) return; const n = startStep(); if (steps > 0) { steps--; history.back(); } else go(n > 2 ? 'start/' + (n - 1) : 'start'); },
  zfrom(v) { if (hurry()) return; if (Z.from !== v) Z.topic = ''; Z.from = v; const l = FROM.find(f => f[0] === v)[1]; Z.topic ||= topicsOf(l)[0].id; stepTo(2); },
  ztopic(v) { if (hurry()) return; Z.topic = v; stepTo(3); },
  zgoal(v) { if (hurry()) return; Z.goal = +v; stepTo(4); },
  zgo() {
    if (hurry()) return; const id = topicById(Z.topic) ? Z.topic : topicsOf(FROM.find(f => f[0] === Z.from)?.[1] || 'a')[0].id;
    S.opt.goal = Z.goal; const d = S.days[dayKey()]; if (d && !litDay(dayKey())) setGoal(d);
    Z = null; keepZ(); begunHere = true; steps = 0; startWeek(id); dropX('day/'); sel = id; go('drill/day');
  }
};
let pageAt = 0; // второе нажатие из двойного не должно выбрать ответ на следующем шаге
const hurry = () => Date.now() - pageAt < 350;

/* ---------- итог занятия ---------- */
/* Фонарь: если зажёгся только что, он загорается на глазах */
const endLamp = (lit, fresh) => `<svg class="endlamp${lit && fresh ? ' ignite' : ''}" viewBox="-60 -136 120 146" aria-hidden="true">${lantern(0, 0, lit)}<path d="M-60 4H60" stroke="var(--pier)" stroke-width="8"/></svg>`;
const nums = list => `<ul class="nums">${list.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul>`;
const FLAGS = ['#d3402b', '#f5b52e', '#2d6db3', '#2a7a5b', '#f0978a'];
const confetti = () => `<span class="confetti" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="left:${(i * 37 + 11) % 100}%;--c:${FLAGS[i % 5]};--d:${(i * 7 % 10) * 55}ms;--r:${i % 2 ? 220 : -260}deg;--x:${(i * 13 % 9 - 4) * 9}px"></i>`).join('')}</span>`;
/* Праздник показываем один раз: перерисовка экрана его не повторяет */
const once = o => { const first = !o.cheered; o.cheered = true; return first; };

/* ---------- отклик ---------- */
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function glide(el, dx) { if (el && el.animate && !still()) el.animate([{ opacity: 0, transform: dx ? `translateX(${dx}px)` : 'none' }, { opacity: 1, transform: 'none' }], { duration: dx ? 210 : 170, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
const canBuzz = () => !!navigator.vibrate && matchMedia('(pointer: coarse)').matches;
const mayBuzz = () => canBuzz() && navigator.userActivation?.hasBeenActive !== false;
let tones = null;
function react(ok) {
  const m = S.opt.fx;
  if ((m === 'buzz' || m === 'all') && mayBuzz()) try { navigator.vibrate(ok ? 14 : [24, 50, 24]); } catch { /* браузер не разрешил */ }
  if (m === 'sound' || m === 'all') try {
    tones ||= new (window.AudioContext || window.webkitAudioContext)(); tones.resume?.();
    (ok ? [[660, 0], [880, .09]] : [[233, 0]]).forEach(([f, at]) => { const o = tones.createOscillator(), g = tones.createGain(), t = tones.currentTime + at; o.type = ok ? 'sine' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07, t + .012); g.gain.exponentialRampToValueAtTime(.0006, t + .2); o.connect(g).connect(tones.destination); o.start(t); o.stop(t + .22); });
  } catch { /* звука нет */ }
}
