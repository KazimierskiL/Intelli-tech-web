/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-mxsowqdp';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm-B7fZwfAS.js","./assets/esm-BF16W1r9.js","./assets/esm-BVe32qWb.js","./assets/esm-CF06lnfa.js","./assets/esm-D84GeFcZ.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-BUKe_7_O.js","./assets/index-BDrfZ5N7.js","./assets/index-D9YxHUmu.css","./assets/pako-CmotUJfc.js","./assets/pdf--Sq_1y7d.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-CGsbJcGX.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-4zrA1AGp.js","./assets/web-Bf1rlq5e.js","./assets/web-CuOgHcX-.js","./assets/web-Cv6AOnGx.js","./assets/web-D65dOxq2.js","./assets/web-DHzAPLN8.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
