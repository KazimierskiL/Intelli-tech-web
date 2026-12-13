/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-mxlrb352';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm-BKrcLDXM.js","./assets/esm-Bth9x5CW.js","./assets/esm-CE6N0pF5.js","./assets/esm-C_JSYU-L.js","./assets/esm-Ck5g9QgF.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-DD3vXsvl.js","./assets/index-DV_ZIVyv.css","./assets/index-f1T3qICN.js","./assets/pako-CmotUJfc.js","./assets/pdf-DnI6z-zl.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-zkW6jS-Y.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-C6yb6w4X.js","./assets/web-COr7E553.js","./assets/web-CTiTm6mY.js","./assets/web-DZLbZjtd.js","./assets/web-DsfNhSR1.js","./assets/web-YWWcmY5b.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
