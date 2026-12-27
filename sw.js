/* Офлайн-режим: сначала сеть, без сети или при медленной связи берём сохранённую копию */
importScripts('js/remind.js');
const CACHE = 'ordhus-v1';
const FILES = ['./', 'index.html', 'css/style.css', 'js/config.js', 'js/remind.js', 'js/core.js', 'js/scene.js', 'js/app.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/badge.png',
  ...['01-hilsen', '02-familie', '03-hus', '04-mat', '05-skole', '06-jobb', '07-fritid', '08-by', '09-butikk', '10-helse', '11-natur', '12-verden'].map(f => `js/data/${f}.js`)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ordhus-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith('http')) return;
  const own = new URL(req.url).origin === location.origin;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), copy = await cache.match(req, { ignoreSearch: own });
    if (copy && !own) return copy; // шрифты не меняются
    const net = fetch(req, own ? { cache: 'no-cache' } : undefined).then(async r => { // no-cache: после публикации сразу приходит новая версия
      if (r.ok || r.type === 'opaque') { await cache.put(req, r.clone()); return r; }
      return copy || r;
    });
    if (!copy) return net.catch(() => Response.error());
    e.waitUntil(net.catch(() => {}));
    return Promise.race([net.catch(() => copy), new Promise(ok => setTimeout(ok, 3000, copy))]);
  })());
});

/* ---------- напоминание: фонарь на пристани ---------- */
async function lantern() {
  const c = await caches.open('norsk-memo'), r = await c.match('memo.json'); if (!r) return;
  const m = await r.json(), d = new Date(), today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  if (!m.on || m.lit === today || m.told === today || d.getHours() < 9 || d.getHours() >= 23) return; // не чаще раза в день и не ночью
  const t = remindText(m, today);
  await self.registration.showNotification(t.title, { body: t.body, icon: 'icons/icon-192.png', badge: 'icons/badge.png', tag: 'ordhus-lantern', lang: 'ru', data: t.to });
  await c.put('memo.json', new Response(JSON.stringify({ ...m, told: today })));
}
self.addEventListener('periodicsync', e => { if (e.tag === 'ordhus-lantern') e.waitUntil(lantern()); });
self.addEventListener('message', e => { if (e.data === 'lantern') e.waitUntil(lantern()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL('./' + (e.notification.data || ''), self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(async list => {
    if (!list.length) return self.clients.openWindow(url);
    await list[0].focus(); return list[0].navigate(url).catch(() => {});
  }));
});
