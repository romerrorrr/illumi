// Sube VERSION en cada publicación para que el celular baje los archivos nuevos.
const VERSION = 'illumi-4';
const ARCHIVOS = ['./', 'css/estilo.css', 'js/app.js', 'js/almacen.js', 'js/cartas.js', 'js/cuaderno.js', 'js/diario.js', 'js/dibujo.js', 'js/feed.js', 'js/hoja.js', 'js/pared.js', 'js/reto.js', 'js/sincro.js', 'js/util.js', 'manifest.webmanifest',
  'iconos/simbolo.svg', 'iconos/icono-64.png', 'iconos/icono-180.png', 'iconos/icono-192.png', 'iconos/icono-512.png',
  'fuentes/unbounded-800.woff2', 'fuentes/mano.woff2', 'fuentes/manrope-400.woff2', 'fuentes/manrope-700.woff2', 'fuentes/space-mono-400.woff2', 'fuentes/space-mono-700.woff2'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('illumi-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const pedido = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(VERSION).then(c => c.match(pedido, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch { /* Aviso sin contenido. */ }
  e.waitUntil(self.registration.showNotification(d.titulo || 'illumi', { body: d.texto || '', icon: 'iconos/icono-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(v => v[0] ? v[0].focus() : self.clients.openWindow('./')));
});
