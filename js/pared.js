// La pared del taller: un lienzo libre con lo que te gustó y lo que has hecho.
// Cada imagen se mueve y cambia de tamaño. Todo cae en una rejilla fina para que no se vea torcido.
import { todos, uno, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, avisar } from './util.js';
import { dias, ver } from './feed.js';
import { foto } from './marcas.js';

const PASO = 12, ANCHO = 756, MIN = 84, MAX = 540;
const COLUMNAS = [[24, 228], [276, 168], [468, 264]];
const cuadrar = n => Math.round(n / PASO) * PASO;
let moviendo = false;

const medir = src => new Promise(si => { const i = new Image(); i.onload = () => si(i.naturalHeight / i.naturalWidth); i.onerror = () => si(null); i.src = src; });

/** Todo lo que cuelga de la pared, con cómo guardar su lugar. */
export async function piezas() {
  const refs = new Map((await dias()).flatMap(d => [
    [d.principal.id, { r: d.principal, ir: (d.principal.cartas ? '#ver/' : '#leer/') + d.principal.id }],
    ...d.extras.map(e => [e.id, { r: e, ir: '#feed/' + d.fecha }])]));
  const guardarEn = (tabla, id, cambio) => async lugar => { const x = await uno(tabla, id); if (x && !x.borrada) await anotar(tabla, cambio(x, lugar)); };
  const lista = (await todos('gustos')).filter(g => !g.borrada && refs.has(g.id)).map(g => {
    const { r, ir } = refs.get(g.id);
    return { cuando: g.cuando, ruta: 'feed/img/' + r.imagen.archivo, alt: r.imagen.pie, titulo: g.titulo, texto: g.porque, lugar: g.lugar,
      abrir: () => { location.hash = ir; }, guardar: guardarEn('gustos', g.id, (x, lugar) => ({ ...x, lugar })) };
  });
  for (const n of (await todos('notas')).filter(x => !x.borrada)) {
    const base = { cuando: n.creada, alt: n.texto || 'De tu cuaderno', texto: n.texto };
    if (n.recorte?.imagen && n.recorte.marcas) lista.push({ ...base, ruta: 'feed/img/' + n.recorte.imagen, marcas: n.recorte.marcas, lugar: n.recorte.lugar,
      guardar: guardarEn('notas', n.id, (x, lugar) => ({ ...x, recorte: { ...x.recorte, lugar } })) });
    for (const a of (n.archivos || []).filter(x => x.tipo !== 'video')) lista.push({ ...base, ruta: a.ruta, tipo: a.tipo, marcas: a.marcas, lugar: a.lugar,
      guardar: guardarEn('notas', n.id, (x, lugar) => ({ ...x, archivos: x.archivos.map(b => b.ruta === a.ruta ? { ...b, lugar } : b) })) });
  }
  return (await Promise.all(lista.map(async x => {
    const src = await urlDe(x.ruta), forma = src && await medir(src);
    return forma && { ...x, src, forma, abrir: x.abrir || (() => ver(src, x.alt, { marcas: x.marcas })) };
  }))).filter(Boolean).sort((a, b) => a.cuando.localeCompare(b.cuando));
}

/** Cuelga lo que todavía no tiene lugar: en columnas de distinto ancho, por debajo de lo que ya está puesto. */
function colgar(lista) {
  const fondo = COLUMNAS.map((_, i) => 24 + [0, 72, 36][i]);
  for (const x of lista.filter(y => y.lugar)) COLUMNAS.forEach(([cx, w], i) => {
    if (x.lugar.x < cx + w && x.lugar.x + x.lugar.w > cx) fondo[i] = Math.max(fondo[i], x.lugar.y + x.lugar.w * x.forma + 84);
  });
  for (const x of lista) {
    if (x.lugar) { x.sitio = { ...x.lugar }; continue; }
    const i = fondo.indexOf(Math.min(...fondo)), [cx, w] = COLUMNAS[i];
    x.sitio = { x: cx, y: cuadrar(fondo[i]), w, z: 0 };
    fondo[i] += w * x.forma + 84;
  }
}

export async function verPared() {
  const lista = await piezas();
  if (!lista.length) return [h('h1', {}, 'Tu ', h('em', {}, 'pared')), h('p', { className: 'vacio' }, 'Está vacía. Aquí se cuelga cada imagen que te guste y cada foto o dibujo de tu cuaderno. Después la acomodas como quieras.')];
  colgar(lista);
  const lienzo = h('div', { className: 'lienzo-pared' });
  const pared = h('div', { className: moviendo ? 'pared moviendo' : 'pared', tabIndex: 0, 'aria-label': 'Tu pared' }, lienzo);
  const crecer = () => { lienzo.style.height = Math.max(...lista.map(x => x.sitio.y + x.sitio.w * x.forma)) + 140 + 'px'; };

  for (const x of lista) {
    const poner = () => { e.style.cssText = `left:${x.sitio.x}px;top:${x.sitio.y}px;width:${x.sitio.w}px;z-index:${x.sitio.z || 0}`; };
    const asa = h('span', { className: 'asa', 'aria-hidden': 'true' });
    const e = h('button', { type: 'button', className: 'pieza ' + (x.tipo || ''), 'aria-label': (x.titulo || x.alt) + (moviendo ? '. Flechas para mover, más y menos para el tamaño' : ''), onclick: () => { if (!moviendo) x.abrir(); } },
      foto(x.src, x.alt, x.marcas), x.titulo && h('strong', {}, x.titulo), x.texto && h('span', { className: 'apunte' }, x.texto), asa);
    const soltar = () => { crecer(); x.guardar(x.sitio); };
    let inicio = null;
    e.onpointerdown = ev => {
      if (!moviendo || inicio) return;
      ev.preventDefault();
      e.setPointerCapture(ev.pointerId);
      x.sitio.z = Math.max(...lista.map(y => y.sitio.z || 0)) + 1;
      inicio = { id: ev.pointerId, x: ev.clientX + pared.scrollLeft, y: ev.clientY + pared.scrollTop, de: { ...x.sitio }, talla: ev.target === asa };
      e.classList.add('en-mano');
      poner();
    };
    e.onpointermove = ev => {
      if (inicio?.id !== ev.pointerId) return;
      const dx = ev.clientX + pared.scrollLeft - inicio.x, dy = ev.clientY + pared.scrollTop - inicio.y, de = inicio.de;
      if (inicio.talla) x.sitio.w = Math.max(MIN, Math.min(MAX, ANCHO - de.x, cuadrar(de.w + dx)));
      else { x.sitio.x = Math.max(0, Math.min(ANCHO - de.w, cuadrar(de.x + dx))); x.sitio.y = Math.max(0, cuadrar(de.y + dy)); }
      poner();
    };
    e.onpointerup = e.onpointercancel = ev => {
      if (inicio?.id !== ev.pointerId) return;
      const de = inicio.de;
      inicio = null;
      e.classList.remove('en-mano');
      if (de.x !== x.sitio.x || de.y !== x.sitio.y || de.w !== x.sitio.w) soltar();
    };
    e.onkeydown = ev => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[ev.key], t = { '+': 1, '-': -1 }[ev.key];
      if (!moviendo || (!d && !t)) return;
      ev.preventDefault();
      if (t) x.sitio.w = Math.max(MIN, Math.min(MAX, ANCHO - x.sitio.x, x.sitio.w + t * PASO));
      else { x.sitio.x = Math.max(0, Math.min(ANCHO - x.sitio.w, x.sitio.x + d[0] * PASO)); x.sitio.y = Math.max(0, x.sitio.y + d[1] * PASO); }
      poner();
      soltar();
    };
    poner();
    lienzo.append(e);
  }
  crecer();

  const ordenar = h('button', { type: 'button', className: 'lineal', hidden: !moviendo, onclick: async () => {
    const antes = lista.filter(x => x.lugar || x.sitio.z).map(x => [x, { ...x.sitio }]);
    for (const [x] of antes) await x.guardar(undefined);
    avisar('Pared ordenada.', { texto: 'Deshacer', hacer: async () => { for (const [x, s] of antes) await x.guardar(s); } });
  } }, 'Ordenar');
  const mover = h('button', { type: 'button', className: 'boton', onclick: () => {
    moviendo = !moviendo;
    pared.classList.toggle('moviendo', moviendo);
    ordenar.hidden = !moviendo;
    mover.textContent = moviendo ? 'Listo' : 'Acomodar';
  } }, moviendo ? 'Listo' : 'Acomodar');
  pared.addEventListener('scroll', () => { vista = [pared.scrollLeft, pared.scrollTop]; }, { passive: true });
  return [h('h1', { className: 'oculto' }, 'Tu pared'), pared, h('div', { className: 'mandos' }, h('a', { className: 'lineal', href: '#indice' }, 'Buscar'), ordenar, mover)];
}

// Al volver o al guardarse un cambio, la pared queda donde la estabas mirando.
let vista = [0, 0];
export const alColgar = () => document.querySelector('.pared')?.scrollTo({ left: vista[0], top: vista[1], behavior: 'instant' });
/** Mientras hay una imagen en la mano no se vuelve a pintar. */
export const enMano = () => !!document.querySelector('.en-mano');
