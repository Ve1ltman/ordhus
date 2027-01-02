/* Офлайн-режим и уведомления.
   Каждая версия хранится целиком в своём кэше, поэтому старые и новые файлы не смешиваются.
   VERSION и SUM ставит node tools/stamp.js, его надо запускать перед публикацией */
const VERSION = '33285f54c8';
const SUM = '59abfedc0a0f0303c1f009602b22a04e798f5141'; // сумма содержимого FILES
importScripts('js/remind.js');
const CACHE = 'ordhus-' + VERSION, FONTS = 'ordhus-fonts', SOUNDS = 'ordhus-lyd-3';
const LOCAL = location.hostname === 'localhost'; // при разработке сначала сервер, чтобы правки были видны сразу
const FILES = ['index.html', 'css/style.css', 'js/config.js', 'js/remind.js', 'js/core.js', 'js/art.js', 'js/art2.js', 'js/art3.js', 'js/scene.js', 'js/drill.js', 'js/pages.js', 'js/app.js', 'js/level.js', 'js/oral.js', 'js/extra.js', 'js/device.js', 'js/start.js', 'js/errors.js', 'js/more/phrases.js', 'js/more/phrases2.js', 'js/more/grammar.js', 'js/more/grammar2.js', 'js/more/variants.js', 'js/more/orders.js', 'js/more/sounds.js', 'js/more/claims.js', 'js/more/talks.js', 'js/more/place.js', 'js/more/ear.js', 'js/more/close.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/badge.png',
  ...['01-hilsen', '02-familie', '03-hus', '04-mat', '05-skole', '06-jobb', '07-fritid', '08-by', '09-butikk', '10-helse', '11-natur', '12-verden', '13-b1', '14-b2', '15-c1'].map(f => `js/data/${f}.js`)];
self.addEventListener('install', e => e.waitUntil((async () => {
  const got = await Promise.all(FILES.map(async f => {
    const r = await fetch(`${f}?v=${VERSION}`, { cache: 'reload' });
    if (!r.ok) throw new Error(f + ' ' + r.status); // не скачалось всё: остаётся прежняя версия
    return [f, r, new Uint8Array(await r.clone().arrayBuffer())];
  }));
  if (!LOCAL && await sumOf(got) !== SUM) throw new Error('файлы от разных версий'); // сайт обновился во время скачивания: попробуем при следующем входе
  const c = await caches.open(CACHE); await Promise.all(got.map(([f, r]) => c.put(f, r)));
})()));
/* Как в tools/stamp.js: имя и содержимое каждого файла подряд, без \r */
async function sumOf(got) {
  const parts = got.flatMap(([f, , b]) => [new TextEncoder().encode(f), b.filter(x => x !== 13)]), all = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0; for (const p of parts) { all.set(p, at); at += p.length; }
  return [...new Uint8Array(await crypto.subtle.digest('SHA-1', all))].map(x => x.toString(16).padStart(2, '0')).join('');
}
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ordhus-') && x !== CACHE && x !== FONTS && x !== SOUNDS).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  e.respondWith(url.origin !== location.origin ? font(req, url) : /\/sound\/[\w-]+\.mp3$/.test(url.pathname) ? sound(req, url) : ownFile(req, url));
});
async function ownFile(req, url) {
  const home = req.mode === 'navigate' && url.pathname.replace(/index\.html$/, '') === new URL(self.registration.scope).pathname;
  const copy = await (await caches.open(CACHE)).match(home ? 'index.html' : req, { ignoreSearch: true });
  if (copy && !LOCAL) return copy;
  return fetch(req).catch(() => copy || Response.error());
}
/* Запись слова сохраняется при первом прослушивании. Плеер просит кусок файла (Range), Safari без ответа 206 молчит */
async function sound(req, url) {
  const key = url.origin + url.pathname, good = r => r?.status === 200 && /^audio\//.test(r.headers.get('content-type') || ''); // вход в чужой Wi-Fi отвечает страницей
  const c = await caches.open(SOUNDS).catch(() => null); let r = await c?.match(key).catch(() => null);
  if (!good(r)) { r = await fetch(key); if (!good(r)) return r.ok ? new Response(null, { status: 502 }) : r; await c?.put(key, r.clone()).catch(() => {}); }
  const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || ''); if (!m) return r;
  const b = await r.arrayBuffer(), from = +m[1], to = Math.min(m[2] ? +m[2] : Infinity, b.byteLength - 1);
  if (from > to) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${b.byteLength}` } });
  return new Response(b.slice(from, to + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${from}-${to}/${b.byteLength}`, 'Content-Length': to - from + 1 } });
}
async function font(req, url) {
  if (!/(^|\.)(googleapis|gstatic)\.com$/.test(url.hostname)) return fetch(req);
  const c = await caches.open(FONTS), copy = await c.match(req); if (copy) return copy;
  const r = await fetch(req);
  if (r.ok) await c.put(req, r.clone()).catch(() => {}); // хранилище полно: обойдёмся без копии
  return r;
}

/* ---------- напоминание: фонарь на пристани ---------- */
async function lantern(asked) { // asked: открытая страница просит в час, который выбрал человек
  const c = await caches.open('norsk-memo'), r = await c.match('memo.json'); if (!r) return;
  const m = await r.json(), d = new Date(), today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  if (!m.on || m.lit === today || m.told === today || (!asked && (d.getHours() < 9 || d.getHours() >= 23))) return; // не чаще раза в день, а сам по себе не ночью
  const t = remindText(m, today);
  await self.registration.showNotification(t.title, { body: t.body, icon: 'icons/icon-192.png', badge: 'icons/badge.png', tag: 'ordhus-lantern', lang: 'ru', data: t.to });
  await c.put('memo.json', new Response(JSON.stringify({ ...m, told: today })));
}
const woke = async () => (await caches.open('norsk-memo')).put('wake.json', new Response(JSON.stringify({ at: Date.now() }))); // видно в проверке устройства
self.addEventListener('periodicsync', e => { if (e.tag === 'ordhus-lantern') e.waitUntil(Promise.all([lantern(false), woke().catch(() => {})])); });
self.addEventListener('message', e => {
  if (e.data === 'lantern') e.waitUntil(lantern(true));
  if (e.data === 'swap') self.skipWaiting();
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL('./' + (e.notification.data || ''), self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(async list => {
    if (!list.length) return self.clients.openWindow(url);
    await list[0].focus(); return list[0].navigate(url).catch(() => {});
  }));
});
