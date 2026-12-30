/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-myakb8g7';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm-B6bggrRv.js","./assets/esm-BubjJ7mW.js","./assets/esm-CL2GVoXw.js","./assets/esm-LrczkF5I.js","./assets/esm-kp8Ir3ew.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-CNjI5JXW.js","./assets/index-DLGXUj0q.js","./assets/index-Dz_4879p.css","./assets/pako-CmotUJfc.js","./assets/pdf-B-wIe8C-.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-UzhIlpmG.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-6BC2Ki2i.js","./assets/web-CZWzVbvk.js","./assets/web-Cai2HTaW.js","./assets/web-Ct6c2BE9.js","./assets/web-D7Ye-Jkq.js","./assets/web-D94TJh42.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
