/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-mxlrv8xn';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm-5gf2NyYT.js","./assets/esm-CF-Z8yl8.js","./assets/esm-CimrY_tF.js","./assets/esm-cY6uOv6b.js","./assets/esm-pkETtAck.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-BcmhlrML.js","./assets/index-COkSfLA5.js","./assets/index-DV_ZIVyv.css","./assets/pako-CmotUJfc.js","./assets/pdf-Dt_Cak2y.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-lXEQdkZN.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-3KgHC23C.js","./assets/web-BHYB1kBa.js","./assets/web-BL0YciE4.js","./assets/web-BUwPyd0y.js","./assets/web-C3wxQp4J.js","./assets/web-DaXVSdCW.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
