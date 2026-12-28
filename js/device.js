/* Проверка устройства в настройках: что здесь работает и что сделать, если нет. Ничего никуда не отправляет, результат можно скопировать */
let dev = null, devBusy = false, devSent = '';
const isApple = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const within = (p, ms, other) => Promise.race([Promise.resolve(p).catch(() => other), new Promise(r => setTimeout(() => r(other), ms))]);
async function checkDevice() {
  const out = [], add = (name, ok, text) => out.push({ name, ok, text }), apple = isApple(), inst = installed(); // ok: 1 работает, 0 нет, -1 работает не полностью
  findVoice();
  add('Норвежский голос', voice ? 1 : 0, voice ? voice.name + (voice.localService === false ? spare ? `. Без интернета читает ${spare.name}.` : '. Ему нужен интернет.' : '') : apple ? 'Нет. Настройки, Универсальный доступ, Устный контент, Голоса: загрузи норвежский.' : /Android/.test(navigator.userAgent) ? 'Нет. В настройках телефона найди «Синтез речи» и загрузи норвежский букмол.' : 'Нет. В Edge норвежские голоса встроены, в Windows голос можно добавить в параметрах речи.');
  add('Распознавание речи', SR ? 1 : 0, SR ? 'Есть. Работу микрофона покажет проверка речи.' : 'Нет. В заданиях на речь оценивать придётся самому.');
  let kept = false, full = false; try { localStorage.setItem('ordhus-probe', '1'); kept = localStorage.getItem('ordhus-probe') === '1'; localStorage.removeItem('ordhus-probe'); } catch { try { full = localStorage.length > 0; } catch { /* хранилище закрыто */ } }
  const firm = kept && navigator.storage?.persist ? await within(navigator.storage.persist(), 3000, false) : false;
  add('Сохранение прогресса', !kept ? 0 : apple && !inst ? -1 : 1, !kept ? full ? 'Место для данных сайта кончилось. Сохрани прогресс в файл и освободи память на устройстве.' : 'Браузер ничего не сохраняет. Выключи приватный режим.' : apple && !inst ? 'Safari стирает данные сайта после семи дней без посещений. Поставь приложение на экран «Домой», и прогресс останется.' : firm ? 'Браузер пообещал не удалять данные.' : 'Работает. Если на устройстве кончится место, браузер может удалить данные, поэтому иногда сохраняй прогресс в файл.');
  const reg = 'serviceWorker' in navigator ? await within(navigator.serviceWorker.getRegistration(), 3000) : null;
  let files = 0; if (reg?.active && 'caches' in window) try { const key = (await caches.keys()).find(k => /^ordhus-[0-9a-f]{10}$/.test(k)); if (key) files = (await (await caches.open(key)).keys()).length; } catch { /* кэш закрыт */ }
  add('Без интернета', files > 30 ? 1 : 0, files > 30 ? `Работает, сохранено файлов: ${files}.` : 'Пока нет. Открой сайт ещё раз при включённом интернете.');
  add('Установка', inst ? 1 : -1, inst ? 'Приложение стоит на этом устройстве.' : 'Открыто в браузере. Установленное приложение надёжнее напоминает и хранит прогресс.');
  const p = canNotify() ? Notification.permission : 'none';
  add('Уведомления', p === 'granted' ? 1 : p === 'default' ? -1 : 0, p === 'granted' ? 'Разрешены.' : p === 'default' ? 'Ещё не разрешены. Кнопка включения выше, в разделе «Напоминание».' : p === 'denied' ? 'Запрещены в настройках браузера.' : apple && !inst ? 'Появятся, когда поставишь приложение на экран «Домой».' : 'Этот браузер их не показывает.');
  const tags = reg?.periodicSync ? await within(reg.periodicSync.getTags(), 3000, []) : null; let woke = '';
  try { const r = await (await caches.open(MEMO)).match('wake.json'); if (r) woke = new Date((await r.json()).at).toLocaleString('ru', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }); } catch { /* кэш закрыт */ }
  const wakes = tags?.includes('ordhus-lantern') && S.rem.on && p === 'granted';
  add('Напоминание, когда приложение закрыто', wakes ? 1 : -1, wakes ? `Браузер согласился будить приложение. ${woke ? `В последний раз это было ${woke}.` : 'Пока он этого не делал, первый раз бывает через день или два.'}` : tags ? 'Можно включить: установи приложение и включи уведомления. Точнее всего напоминает календарь.' : 'Этот браузер так не умеет. Поставь напоминание в календарь, он сработает в срок.');
  return out;
}
const devText = () => `Ordhus, проверка устройства ${dayKey()}\n${navigator.userAgent}\nЭкран ${innerWidth}×${innerHeight}\n` + dev.map(x => `${x.ok > 0 ? '+' : x.ok ? '~' : '-'} ${x.name}: ${x.text}`).join('\n');
const vDevice = () => `<section class="set" id="device"><h2>Проверка устройства</h2>${dev ? `<ul class="device" role="status">${dev.map(x => `<li class="${x.ok > 0 ? 'yes' : x.ok ? 'part' : 'nope'}">${ic(x.ok > 0 ? 'ok' : x.ok ? 'bang' : 'no')}<div><b>${x.name}</b><p>${esc(x.text)}</p></div></li>`).join('')}</ul>
    <div class="row">${canNotify() && Notification.permission === 'granted' ? '<button class="btn quiet" data-act="devnote">Показать уведомление</button>' : ''}${voice ? '<button class="btn quiet" data-act="osound">Проверить голос</button>' : ''}<button class="btn quiet" data-act="devcopy">Скопировать результат</button></div>${devSent ? `<p class="muted gapped" role="status">${devSent}</p>` : ''}`
  : `<p>Покажет, что работает именно здесь: голос, распознавание речи, хранение прогресса, работа без интернета и напоминания.</p><button class="btn quiet" data-act="devcheck"${devBusy ? ' disabled' : ''}>${devBusy ? 'Проверяю' : 'Проверить'}</button>`}</section>`;
const DEV_ACT = {
  async devcheck() { if (devBusy) return; devBusy = true; devSent = ''; render(); try { dev = await checkDevice(); } finally { devBusy = false; } if (R[0] === 'settings') render(); },
  async devnote() { try { const reg = await navigator.serviceWorker.ready; await reg.showNotification('Фонарь горит', { body: 'Так будет выглядеть напоминание Ordhus.', icon: 'icons/icon-192.png', badge: 'icons/badge.png', tag: 'ordhus-check', lang: 'ru' }); devSent = 'Отправлено. Если уведомления не видно, проверь режим «Не беспокоить» и настройки уведомлений браузера.'; } catch { devSent = 'Браузер не дал показать уведомление.'; } render(); },
  async devcopy() { try { await navigator.clipboard.writeText(devText()); devSent = 'Скопировано.'; } catch { devSent = 'Не получилось скопировать. Сделай снимок экрана.'; } render(); }
};
