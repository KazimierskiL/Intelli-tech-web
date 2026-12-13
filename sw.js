/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-mxlsnuwg';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm--Vw8pe5v.js","./assets/esm-CWlh1Tn8.js","./assets/esm-CmxX-Zxx.js","./assets/esm-DrZGN1mq.js","./assets/esm-xLgEH-6S.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-JtVCuWrW.js","./assets/index-DV_ZIVyv.css","./assets/index-Dp9T9u3c.js","./assets/pako-CmotUJfc.js","./assets/pdf-BpYByKOG.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-D0bqfSD5.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-BdQ7cC74.js","./assets/web-BvZt5reK.js","./assets/web-C91asWtQ.js","./assets/web-So-xZyTF.js","./assets/web-aJBOLmVv.js","./assets/web-cbdzjsg7.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
