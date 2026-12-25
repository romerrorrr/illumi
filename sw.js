// Sube VERSION en cada publicación para que el celular baje los archivos nuevos.
const VERSION = 'illumi-44';
// El taller en 3D pesa unos 9 MB: se guarda la primera vez que se abre y solo se vuelve a bajar si cambia este nombre.
const ESTUDIO = 'taller-3';
const ARCHIVOS = ['./', 'css/estilo.css', 'css/taller.css', 'cuarto/cuarto.js', 'js/app.js', 'js/almacen.js', 'js/archivo.js', 'js/ayuda.js', 'js/cartas.js', 'js/cartel.js', 'js/cuaderno.js', 'js/darumas.js', 'js/diario.js', 'js/dibujo.js', 'js/duda.js', 'js/estudio.js', 'js/fantasma.js', 'js/feed.js', 'js/hacer.js', 'js/hoja.js', 'js/llego.js', 'js/marcas.js', 'js/mesa.js', 'js/mesas.js', 'js/mirar.js', 'js/muro.js', 'js/ojo.js', 'js/ordenar.js', 'js/panel.js', 'js/quieta.js', 'js/ruta.js', 'js/semana.js', 'js/sincro.js', 'js/subrayar.js', 'js/tareas.js', 'js/util.js', 'js/yo.js', 'manifest.webmanifest',
  'iconos/simbolo.svg', 'iconos/ajustes.svg', 'iconos/logo-64.png', 'iconos/logo-180.png', 'iconos/logo-192.png', 'iconos/logo-512.png',
  'fuentes/unbounded-800.woff2', 'fuentes/manrope-400.woff2', 'fuentes/manrope-700.woff2'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => /^(illumi|estudio|taller)-/.test(k) && k !== VERSION && k !== ESTUDIO).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('/cuarto/')) return;
  if (/\/cuarto\/(modelo|afiches)\//.test(u.pathname)) {
    e.respondWith(caches.open(ESTUDIO).then(async c => {
      const g = await c.match(e.request);
      if (g) return g;
      const r = await fetch(e.request, { cache: 'no-cache' });
      if (r.ok) await c.put(e.request, r.clone());
      return r;
    }));
    return;
  }
  const pedido = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(VERSION).then(c => c.match(pedido, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});

self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch { /* Aviso sin contenido. */ }
  e.waitUntil(self.registration.showNotification(d.titulo || 'illumi', { body: d.texto || '', icon: 'iconos/logo-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window' }).then(v => v[0] ? v[0].focus() : self.clients.openWindow('./')));
});
