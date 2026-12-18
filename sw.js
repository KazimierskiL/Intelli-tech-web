/* INTELLI-TECH Offline Service Worker – automatisch generiert */
const CACHE = 'intellitech-mxsplsdl';
const ASSETS = ["./","./assets/es-B9MZXooq.js","./assets/esm-1CXNuoUi.js","./assets/esm-4vrZD6y6.js","./assets/esm-5w0FBnlX.js","./assets/esm-CUBiul6J.js","./assets/esm-DPgWzBqA.js","./assets/fontkit.es-VHQqhgIw.js","./assets/handsFree-CLOWUqyl.js","./assets/index-FxkftkvV.js","./assets/index-bzX4obSP.css","./assets/pako-CmotUJfc.js","./assets/pdf-DY5mXJCp.js","./assets/pdf.worker.min-B5Yc7dP4.mjs","./assets/pdf.worker.min-KjUCs6t_.js","./assets/quickSync-DvzgFSxc.js","./assets/rolldown-runtime-BLXQ4ufn.js","./assets/web--_3-DThT.js","./assets/web-BRepjWVe.js","./assets/web-B_QbZI5x.js","./assets/web-Bi8rt_mr.js","./assets/web-BjrFfZKt.js","./assets/web-D4rG2O6h.js","./brand/logo-dark.png","./brand/logo-light.png","./brand/logo-mark.png","./einvoice/LICENSE-LiberationFonts.txt","./einvoice/LiberationSans-Bold.ttf","./einvoice/LiberationSans-Regular.ttf","./einvoice/README.txt","./einvoice/srgb.icc","./icons/icon-192.png","./icons/icon-512.png","./index.html","./manifest.webmanifest","./seed/katalog_materialow.csv","./seed/katalog_materialow_ergaenzung.csv","./seed/katalog_robocizny.csv","./seed/katalog_robocizny_ergaenzung.csv"];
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
