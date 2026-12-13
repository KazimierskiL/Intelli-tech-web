/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-mxlog5uv';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm-BmOCEY2M.js","./assets/esm-C2tM73ee.js","./assets/esm-DgK6G89L.js","./assets/esm-DqCS8wPu.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-CDpXdoCj.js","./assets/index-DKl-Cl3j.js","./assets/index-Da-iVKYP.css","./assets/pako-CmotUJfc.js","./assets/pdf-CDoI8zwY.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-B9bqWLEz.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-B0c9hbZT.js","./assets/web-C4w60ae9.js","./assets/web-LgtbjyES.js","./assets/web-_7XkXKy_.js","./assets/web-vSCVgmRM.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
