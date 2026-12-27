// Інструкція працює без інтернету. Є мережа – береться свіжа сторінка з сайту, немає (або 3 с без відповіді) – збережена.
const C = 'kyros-guide-ee39ffcb8a3c', FILES = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-mask.png", "icon-apple.png"];
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(C);
  await c.addAll(FILES.map(u => new Request(u, {cache: 'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('kyros-guide-') && k !== C) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode !== 'navigate') {
    e.respondWith((async () => (await (await caches.open(C)).match(e.request)) || fetch(e.request))());
    return;
  }
  const net = (async () => {
    const r = await fetch('./', {cache: 'no-cache'});
    if (!r.ok) throw new Error(r.status);
    await (await caches.open(C)).put('./', r.clone());
    return r;
  })();
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await caches.open(C)).match('./');
    if (!saved) return net;
    return Promise.race([net, new Promise(ok => setTimeout(ok, 3000, saved))]).catch(() => saved);
  })());
});
