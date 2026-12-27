/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-my6bja1c';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm-C1jjiZ_T.js","./assets/esm-CEa5fK9a.js","./assets/esm-CezkvRx2.js","./assets/esm-ChdTFgac.js","./assets/esm-TIqwUeU4.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-hbP3R5U4.js","./assets/index-CPVBIbOd.js","./assets/index-DcunByhl.css","./assets/pako-CmotUJfc.js","./assets/pdf-DupUnBTv.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-C69_a052.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web-5NH3kFss.js","./assets/web-BG_wyTER.js","./assets/web-BPKsXX8h.js","./assets/web-D4pwecfI.js","./assets/web-DgbjCOFL.js","./assets/web-Dt69LOvP.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
