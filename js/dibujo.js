// Dibujar con el dedo o con lápiz sobre la página.
import { h } from './util.js';

const TINTAS = { Negro: '#161311', Rojo: '#C5202B' };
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

/** Abre la página para dibujar. Devuelve un PNG transparente, o null si no se dibujó nada. */
export function dibujar() {
  return new Promise(si => {
    const trazos = [];
    let color = TINTAS.Negro, ancho = 3, actual = null, listo = false, W = 0, H = 0;
    const lienzo = h('canvas', { 'aria-label': 'Página para dibujar' });
    const ctx = lienzo.getContext('2d');
    const pintar = () => { ctx.clearRect(0, 0, lienzo.width, lienzo.height); trazos.forEach(t => trazar(ctx, t)); };
    const medir = () => {
      const e = Math.min(3, devicePixelRatio || 1);
      W = lienzo.clientWidth;
      H = lienzo.clientHeight;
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
    const alGirar = () => medir();
    addEventListener('resize', alGirar);
    caja.oncancel = e => { if (trazos.length) e.preventDefault(); };
    caja.onclose = async () => {
      removeEventListener('resize', alGirar);
      si(listo && trazos.length ? await recortar() : null);
      caja.replaceChildren();
    };
    caja.replaceChildren(
      h('div', { className: 'fila separada' }, h('button', { type: 'button', className: 'lineal', onclick: () => caja.close() }, 'Descartar'),
        h('button', { type: 'button', className: 'boton', onclick: () => { listo = true; caja.close(); } }, 'Pegar en la nota')),
      lienzo,
      h('div', { className: 'pinceles' }, grupo(TINTAS, color, v => { color = v; }), h('i', {}), grupo({ Fino: 3, Grueso: 11 }, ancho, v => { ancho = v; }), h('i', {}),
        h('button', { type: 'button', onclick: () => { trazos.pop(); pintar(); } }, 'Deshacer')));
    caja.showModal();
    medir();
  });
}
