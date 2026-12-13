/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-mxlqx0xc';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm-Bj0TPNC1.js","./assets/esm-CTkhYM9M.js","./assets/esm-DOYQwFOw.js","./assets/esm-RFKv3s-o.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-CRLZ4rCE.js","./assets/index-CjV-4Q5D.js","./assets/index-Da-iVKYP.css","./assets/pako-CmotUJfc.js","./assets/pdf-BXO1vXgl.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-PJ6gHUip.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-7R0eJLqX.js","./assets/web-CrbxdLlg.js","./assets/web-DdQOyy2P.js","./assets/web-Dyt0knP2.js","./assets/web-rowWLKdT.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
