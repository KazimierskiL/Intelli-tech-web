/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-mxuynuy0';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm-BYTc5ezD.js","./assets/esm-BgDxvlpw.js","./assets/esm-C4OgSe5e.js","./assets/esm-CtTC_loe.js","./assets/esm-D54ih9DQ.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-CVQmmHP7.js","./assets/index-B60iYrUa.js","./assets/index-BEU53LJ0.css","./assets/pako-CmotUJfc.js","./assets/pdf-CHjbUHf1.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-CVTzaPR8.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-B5pG6NeM.js","./assets/web-BODOlObw.js","./assets/web-BadUSHqe.js","./assets/web-Bx3FU-48.js","./assets/web-CQ0XJQpn.js","./assets/web-dPRm_ra9.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
