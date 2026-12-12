const V = 'maquetes-v1';
const ARQUIVOS = [
  "./",
  "BufferGeometryUtils.js",
  "OrbitControls.js",
  "apple-touch-icon.png",
  "cinzel-latin-600-normal.woff2",
  "cinzel-latin-700-normal.woff2",
  "cinzel-latin-800-normal.woff2",
  "cinzel-latin-ext-600-normal.woff2",
  "cinzel-latin-ext-700-normal.woff2",
  "cinzel-latin-ext-800-normal.woff2",
  "constantinopla.html",
  "fonts.css",
  "icon-192.png",
  "icon-512.png",
  "icon-maskable-512.png",
  "index.html",
  "inter-latin-400-normal.woff2",
  "inter-latin-500-normal.woff2",
  "inter-latin-600-normal.woff2",
  "inter-latin-ext-400-normal.woff2",
  "inter-latin-ext-500-normal.woff2",
  "inter-latin-ext-600-normal.woff2",
  "manifest.webmanifest",
  "rio.html",
  "roma.html",
  "three.module.min.js"
];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c => c.addAll(ARQUIVOS.map(u => new Request(u, {cache: 'reload'})))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(V);
    const guardado = await c.match(r, {ignoreSearch: true});
    const rede = fetch(r, {cache: 'no-cache'}).then(res => { if (res.ok) c.put(r, res.clone()); return res; }).catch(() => null);
    return guardado || (await rede) || (r.mode === 'navigate' ? c.match('./index.html') : Response.error());
  })());
});
