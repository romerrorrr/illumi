// Dibujar con el dedo o con lápiz: en una página en blanco o encima de una imagen.
import { h } from './util.js';

const TINTAS = { Negro: '#121212', Rojo: '#C5202B', Blanco: '#FFFFFF' };
const caja = document.querySelector('#dibujo');

function trazar(ctx, { color, ancho, puntos }) {
  ctx.strokeStyle = ctx.fillStyle = color;
  ctx.lineWidth = ancho;
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath();
  const [p, ...resto] = puntos;
  if (!resto.length) { ctx.arc(p[0], p[1], ancho / 2, 0, 7); ctx.fill(); return; }
  ctx.moveTo(...p);
  puntos.forEach((q, i) => { if (i) { const a = puntos[i - 1]; ctx.quadraticCurveTo(...a, (a[0] + q[0]) / 2, (a[1] + q[1]) / 2); } });
  ctx.lineTo(...puntos.at(-1));
  ctx.stroke();
}

/**
 * Abre la página para dibujar. Devuelve null si no se dibujó nada.
 * En blanco devuelve un PNG transparente; sobre una imagen, las marcas para `foto()`.
 */
export function dibujar(fondo, listoDice = 'Pegar en la nota') {
  return new Promise(si => {
    const trazos = [];
    let color = fondo ? TINTAS.Rojo : TINTAS.Negro, ancho = fondo ? 6 : 3, actual = null, listo = false, W = 0, H = 0;
    const lienzo = h('canvas', { 'aria-label': fondo ? 'Imagen para marcar' : 'Página para dibujar' });
    const debajo = fondo && h('img', { src: fondo, alt: '', onload: () => medir() });
    const ctx = lienzo.getContext('2d');
    // Dónde quedó la imagen dentro del lienzo, y a qué escala.
    const cuadro = () => {
      const e = Math.min(W / debajo.naturalWidth, H / debajo.naturalHeight), w = debajo.naturalWidth * e, a = debajo.naturalHeight * e;
      return { x: (W - w) / 2, y: (H - a) / 2, w, a };
    };
    const pintar = () => { ctx.clearRect(0, 0, W, H); trazos.forEach(t => trazar(ctx, t)); };
    const medir = () => {
      const e = Math.min(3, devicePixelRatio || 1);
      const antes = fondo && W && debajo.naturalWidth && cuadro();
      W = lienzo.clientWidth;
      H = lienzo.clientHeight;
      if (antes) {
        // Al girar el celular, las marcas siguen pegadas a la imagen.
        const c = cuadro(), k = c.w / antes.w;
        for (const t of trazos) { t.ancho *= k; t.puntos = t.puntos.map(([x, y]) => [(x - antes.x) * k + c.x, (y - antes.y) * k + c.y]); }
      }
      lienzo.width = W * e;
      lienzo.height = H * e;
      ctx.setTransform(e, 0, 0, e, 0, 0);
      pintar();
    };
    const punto = e => { const r = lienzo.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    lienzo.onpointerdown = e => {
      if (actual) return;
      lienzo.setPointerCapture(e.pointerId);
      actual = { id: e.pointerId, color, ancho, puntos: [punto(e)] };
      trazos.push(actual);
      pintar();
    };
    lienzo.onpointermove = e => {
      if (actual?.id !== e.pointerId) return;
      for (const p of e.getCoalescedEvents?.() || [e]) actual.puntos.push(punto(p));
      pintar();
    };
    lienzo.onpointerup = lienzo.onpointercancel = e => { if (actual?.id === e.pointerId) actual = null; };

    const grupo = (opciones, elegida, poner) => {
      const bs = Object.entries(opciones).map(([t, v]) => h('button', { type: 'button', 'aria-pressed': String(v === elegida), onclick: () => {
        poner(v);
        bs.forEach((b, i) => b.setAttribute('aria-pressed', String(Object.values(opciones)[i] === v)));
      } }, t));
      return bs;
    };
    const recortar = () => {
      const xs = trazos.flatMap(t => t.puntos.map(p => p[0])), ys = trazos.flatMap(t => t.puntos.map(p => p[1])), m = 14;
      const x = Math.max(0, Math.min(...xs) - m), y = Math.max(0, Math.min(...ys) - m);
      const w = Math.min(W, Math.max(...xs) + m) - x, a = Math.min(H, Math.max(...ys) + m) - y;
      const c = document.createElement('canvas');
      c.width = w * 2; c.height = a * 2;
      const k = c.getContext('2d');
      k.setTransform(2, 0, 0, 2, -x * 2, -y * 2);
      trazos.forEach(t => trazar(k, t));
      return new Promise(r => c.toBlob(r, 'image/png'));
    };
    const marcas = () => {
      const c = cuadro(), k = 1000 / c.w, r = n => Math.round(n * 10) / 10;
      return { alto: Math.round(c.a * k), lista: trazos.map(t => ({ color: t.color, ancho: r(t.ancho * k), puntos: t.puntos.map(([x, y]) => [r((x - c.x) * k), r((y - c.y) * k)]) })) };
    };
    const alGirar = () => medir();
    addEventListener('resize', alGirar);
    caja.oncancel = e => { if (trazos.length) e.preventDefault(); };
    caja.onclose = async () => {
      removeEventListener('resize', alGirar);
      si(!listo || !trazos.length ? null : fondo ? marcas() : await recortar());
      caja.replaceChildren();
    };
    caja.replaceChildren(
      h('div', { className: 'fila separada' }, h('button', { type: 'button', className: 'lineal', onclick: () => caja.close() }, 'Descartar'),
        h('button', { type: 'button', className: 'boton', onclick: () => { listo = true; caja.close(); } }, fondo ? 'Listo' : listoDice)),
      h('div', { className: 'lienzo' }, debajo, lienzo),
      h('div', { className: 'pinceles' }, grupo(fondo ? { Rojo: TINTAS.Rojo, Blanco: TINTAS.Blanco } : { Negro: TINTAS.Negro, Rojo: TINTAS.Rojo }, color, v => { color = v; }), h('i', {}), grupo(fondo ? { Fino: 6, Grueso: 14 } : { Fino: 3, Grueso: 11 }, ancho, v => { ancho = v; }), h('i', {}),
        h('button', { type: 'button', onclick: () => { trazos.pop(); pintar(); } }, 'Deshacer')));
    caja.showModal();
    medir();
  });
}
