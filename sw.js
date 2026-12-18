/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-mxtf1d8s';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm--frlGGMB.js","./assets/esm-4fFjUAo3.js","./assets/esm-BK8h9PDr.js","./assets/esm-BQWpjeGL.js","./assets/esm-vTIvebEt.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-CE7odYQt.js","./assets/index-BBWpXhwW.js","./assets/index-Cs_QoLtB.css","./assets/pako-CmotUJfc.js","./assets/pdf-ImoU79mD.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-CQsA6K3d.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-0-DNQBx2.js","./assets/web-BEm2jB7b.js","./assets/web-BUUtbweB.js","./assets/web-CfjQnTk7.js","./assets/web-D1M3ABjk.js","./assets/web-YF3aBxeO.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
