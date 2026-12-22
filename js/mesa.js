// Una mesa de trabajo: un lienzo sin bordes. Se pone cualquier cosa, donde sea, del tamaño y con el giro que sea.
import { poner, urlDe, uno, todos } from './almacen.js';
import { alCambiar, sincronizar } from './sincro.js';
import { h, avisar, dato, fechaDia } from './util.js';
import { achicar, MAX_VIDEO } from './hoja.js';
import { dibujar } from './dibujo.js';
import { foto } from './marcas.js';
import { ver } from './feed.js';
import { piezas as deLaPared, cuadro } from './archivo.js';
import { panel, pedirTexto } from './panel.js';
import { leerMesa, guardarMesa, cerrarMesa, ultima, faltaBajar, mesas, llevar } from './mesas.js';
import { paraMesa, notaDe, cambiar as cambiarSubrayado } from './subrayar.js';
import { ordenar, limites, dentroDe } from './ordenar.js';

const PAPELES = { blanco: 'Blanco', negro: 'Negro', rojo: 'Rojo', sin: 'Sin papel' };
const CONTEXTO = { image: 'foto', video: 'video', audio: 'sonido' };
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'video/mp4': 'mp4', 'video/quicktime': 'mov', 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a', 'audio/mpeg': 'mp3', 'audio/wav': 'wav', 'audio/webm': 'webm', 'application/pdf': 'pdf' };
const conPapel = p => p.tipo === 'nota' || p.tipo === 'dibujo';
const tieneAlto = p => p.tipo === 'zona';
const acotar = (n, a, b) => Math.min(b, Math.max(a, n));
const nuevoId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ---------- miniaturas: el celular no aguanta cincuenta fotos completas a la vez ---------- */
const chicas = new Map();
let fila = Promise.resolve();
function miniatura(ruta) {
  if (!chicas.has(ruta)) {
    const p = fila.then(async () => {
      const src = await urlDe(ruta);
      if (!src) { chicas.delete(ruta); return null; }
      const i = new Image(); i.src = src;
      try { await i.decode(); } catch { return { src, f: 1 }; }
      const f = i.naturalHeight / i.naturalWidth, e = 900 / Math.max(i.naturalWidth, i.naturalHeight);
      const c = document.createElement('canvas'), k = c.getContext('2d', { willReadFrequently: true });
      c.width = c.height = 12; k.drawImage(i, 0, 0, 12, 12);
      const tono = tonoDe(k.getImageData(0, 0, 12, 12).data);
      if (e >= 1 || ruta.endsWith('.gif')) return { src, f, tono };
      c.width = Math.round(i.naturalWidth * e); c.height = Math.round(i.naturalHeight * e);
      c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
      const b = await new Promise(si => c.toBlob(si, /png|webp/.test(ruta) ? 'image/png' : 'image/jpeg', .85));
      return { src: b ? URL.createObjectURL(b) : src, f, tono };
    });
    fila = p.catch(() => {});
    chicas.set(ruta, p);
  }
  return chicas.get(ruta);
}
/** Un número para ordenar por color: primero los grises, de claro a oscuro; luego la rueda, desde el rojo. */
function tonoDe(d) {
  let r = 0, g = 0, b = 0;
  for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; }
  const n = d.length / 4; r /= n; g /= n; b /= n;
  const M = Math.max(r, g, b), m = Math.min(r, g, b), c = M - m;
  if (c < 26) return Math.round(300 - (M + m) / 2);
  const q = M === r ? ((g - b) / c + 6) % 6 : M === g ? (b - r) / c + 2 : (r - g) / c + 4;
  return Math.round(1000 + (q * 60 + 20) % 360);
}

/* ---------- la mesa abierta ---------- */
let A = null;   // todo lo de la mesa abierta; null si no hay ninguna

export async function verMesa(id) {
  if (A?.M.id === id) return A.nodos;
  const mesa = await leerMesa(id);
  if (!mesa) return [h('h1', {}, 'Ese proyecto ya no está'), h('p', {}, h('a', { href: '#taller' }, 'Volver al taller'))];
  if (faltaBajar()) return [h('h1', {}, mesa.nombre), h('p', { className: 'vacio' }, 'Estoy bajando tus mesas. En un momento se abre.')];
  soltarMesa(); // Al pasar de una mesa a otra se cierra la anterior.
  ultima.poner(id);
  A = armar(mesa);
  return A.nodos;
}
/** Al cambiar de pantalla: guarda, sube y suelta lo que sobra. */
export function soltarMesa() { const a = A; A = null; a?.cerrar(); }

function armar(guardada) {
  const M = { id: guardada.id, nombre: guardada.nombre, creada: guardada.creada, piezas: structuredClone(guardada.piezas || []), archivos: [...(guardada.archivos || [])], libre: guardada.libre || null, ordenada: !!guardada.ordenada, iman: !!guardada.iman };
  const hechos = [], rehechos = [], dom = new Map(), sel = new Set();
  const LUGAR = 'illumi.vista.' + M.id;
  let vista = null, varias = false, vivo = true, primera = true;
  try { vista = JSON.parse(localStorage.getItem(LUGAR)); } catch { /* Empieza de cero. */ }

  const mundo = h('div', { className: 'mundo' }), marco = h('div', { className: 'marco-sel', hidden: true },
    h('span', { className: 'asa-giro', 'data-asa': 'giro' }), h('span', { className: 'asa-talla', 'data-asa': 'talla' }));
  const lazo = h('div', { className: 'lazo', hidden: true }), guiaX = h('i', { className: 'guia x', hidden: true }), guiaY = h('i', { className: 'guia y', hidden: true });
  const vacia = h('p', { className: 'mesa-vacia' }, 'La mesa está vacía. Toca Agregar, o arrastra algo hasta aquí.');
  const campo = h('div', { className: 'campo', tabIndex: 0, 'aria-label': 'Mesa ' + M.nombre }, mundo, vacia, guiaX, guiaY, lazo, marco);
  const nombre = h('button', { type: 'button', className: 'nombre', onclick: async () => {
    const n = await pedirTexto({ titulo: 'Nombre del proyecto', valor: M.nombre, corto: true });
    if (n && vivo) { M.nombre = n; nombre.textContent = n; guardar(); }
  } }, M.nombre);
  const barra = h('div', { className: 'barra-mesa' });
  const atras = h('button', { type: 'button', className: 'signo', 'aria-label': 'Deshacer', onclick: () => pasar(hechos, rehechos) }, '↶'), otraVez = h('button', { type: 'button', className: 'signo', 'aria-label': 'Rehacer', onclick: () => pasar(rehechos, hechos) }, '↷');
  const vuelta = h('span', { className: 'vuelta' }, atras, otraVez);
  const nodo = h('section', { className: 'mesa' }, campo,
    h('header', { className: 'techo-mesa' }, h('a', { href: '#taller', className: 'lineal' }, 'Taller'), nombre, vuelta, h('button', { type: 'button', className: 'lineal', onclick: () => verTodo() }, 'Ver todo')), barra);

  /* ---------- guardar y deshacer ---------- */
  const foto_ = () => JSON.stringify({ piezas: M.piezas, libre: M.libre, ordenada: M.ordenada });
  const guardar = () => { for (const p of M.piezas) p.alto = altoDe(p); return guardarMesa(M); };
  const recordar = () => { hechos.push(foto_()); if (hechos.length > 80) hechos.shift(); rehechos.length = 0; };
  function cambiar(f, { ordena } = {}) { recordar(); f(); if (!ordena) M.ordenada = false; pintar(); guardar(); }
  function pasar(de, a) {
    if (!de.length) return;
    a.push(foto_());
    Object.assign(M, JSON.parse(de.pop()));
    for (const id of sel) if (!pieza(id)) sel.delete(id);
    deslizar(); pintar(); guardar();
  }
  const pieza = id => M.piezas.find(p => p.id === id);
  const elegidas = () => M.piezas.filter(p => sel.has(p.id));
  const altoDe = p => tieneAlto(p) ? p.h : dom.get(p.id)?.e.offsetHeight || p.alto || p.w;
  const alturas = lista => { for (const p of lista) p.alto = altoDe(p); return lista; };
  const arriba = () => Math.max(0, ...M.piezas.map(p => p.z || 0)) + 1;

  /* ---------- pintar ---------- */
  function deslizar() { mundo.classList.add('desliza'); setTimeout(() => mundo.classList.remove('desliza'), 380); }
  const firma = p => JSON.stringify([p.tipo, p.ruta, p.texto, p.titulo, p.url, p.papel, p.marcas]);
  function hacer(p) {
    const e = h('div', { className: 'cosa ' + p.tipo, tabIndex: 0, role: 'group', 'data-id': p.id });
    e.onkeydown = ev => tecla(ev, p.id);
    return { e, firma: '' };
  }
  const falta = () => h('span', { className: 'bajando' }, 'Bajando…');
  async function llenar(p, d) {
    const { e } = d, pie = p.texto && h('span', { className: 'apunte' }, p.texto);
    e.className = `cosa ${p.tipo}${conPapel(p) ? ' papel-' + (p.papel || (p.tipo === 'nota' ? 'blanco' : 'sin')) : ''}`;
    e.setAttribute('aria-label', { foto: 'Imagen', dibujo: 'Dibujo', video: 'Video', sonido: 'Sonido', nota: 'Nota', enlace: 'Enlace', archivo: 'Archivo', zona: 'Zona' }[p.tipo] + ': ' + (p.titulo || p.texto || 'sin texto'));
    if (p.tipo === 'nota') return e.replaceChildren(h('span', { className: 'letra' }, p.texto || 'Nota vacía'));
    if (p.tipo === 'zona') return e.replaceChildren(h('span', { className: 'letra' }, p.titulo));
    if (p.tipo === 'enlace') return e.replaceChildren(h('strong', {}, p.titulo), h('span', { className: 'apunte' }, p.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]));
    if (p.tipo === 'archivo') return e.replaceChildren(h('strong', {}, p.titulo), h('span', { className: 'apunte' }, p.texto || p.ruta.split('.').pop().toUpperCase()));
    if (p.tipo === 'sonido') return e.replaceChildren(h('span', { className: 'tocar', 'data-tocar': '' }, 'Oír'), h('strong', {}, p.titulo || 'Sonido'), ...(pie ? [pie] : []));
    if (p.tipo === 'video') {
      const src = await urlDe(p.ruta);
      const v = src && h('video', { src: src + '#t=0.05', playsInline: true, preload: 'metadata', loop: true });
      return e.replaceChildren(h('span', { className: 'foto', style: `aspect-ratio:1/${p.f || .56}` }, v || falta()), h('span', { className: 'tocar', 'data-tocar': '' }, 'Ver'), ...(pie ? [pie] : []));
    }
    const m = await miniatura(p.ruta);
    d.falta = !m;
    if (m) p.tono = m.tono;
    const cuadro = m ? foto(m.src, p.texto || '', p.marcas) : h('span', { className: 'foto' }, falta());
    cuadro.style.aspectRatio = `1/${p.f || m?.f || 1}`;
    e.replaceChildren(cuadro, ...(pie ? [pie] : []));
  }
  function pintar() {
    const vivos = new Set(M.piezas.map(p => p.id));
    for (const [id, d] of dom) if (!vivos.has(id)) { d.e.remove(); dom.delete(id); sel.delete(id); }
    for (const p of M.piezas) {
      let d = dom.get(p.id);
      if (!d) { d = hacer(p); dom.set(p.id, d); mundo.append(d.e); }
      const f = firma(p);
      if (d.firma !== f || d.falta) { d.firma = f; d.falta = false; llenar(p, d).then?.(() => vivo && enmarcar()); }
      const s = d.e.style;
      s.left = p.x + 'px'; s.top = p.y + 'px'; s.width = p.w + 'px'; s.height = tieneAlto(p) ? p.h + 'px' : '';
      s.rotate = p.g ? p.g + 'deg' : ''; s.zIndex = p.tipo === 'zona' ? 0 : 1 + (p.z || 0);
      s.fontSize = p.t ? p.t + 'px' : '';
      d.e.classList.toggle('elegida', sel.has(p.id));
      d.e.classList.toggle('fija', !!p.fija);
    }
    vacia.hidden = M.piezas.length > 0;
    mover();
    mandos();
  }
  function mover() {
    if (!vista) return;
    mundo.style.transform = `translate(${vista.x}px,${vista.y}px) scale(${vista.z})`;
    campo.classList.toggle('con-iman', M.iman);
    campo.style.setProperty('--paso', 48 * vista.z + 'px'); campo.style.setProperty('--x', vista.x + 'px'); campo.style.setProperty('--y', vista.y + 'px');
    enmarcar();
    clearTimeout(mover.r); mover.r = setTimeout(() => localStorage.setItem(LUGAR, JSON.stringify(vista)), 300);
  }
  /** El marco rojo y sus asas viven fuera del mundo: siempre del mismo tamaño para el dedo. */
  function enmarcar() {
    const l = elegidas();
    marco.hidden = !l.length || !vista;
    if (marco.hidden) return;
    alturas(l);
    const una = l.length === 1 && l[0], c = una ? { x: una.x, y: una.y, w: una.w, h: una.alto } : limites(l);
    marco.style.cssText = `left:${c.x * vista.z + vista.x}px;top:${c.y * vista.z + vista.y}px;width:${c.w * vista.z}px;height:${c.h * vista.z}px;rotate:${una ? una.g || 0 : 0}deg`;
    marco.classList.toggle('sin-asas', !una || !!una.fija);
    marco.classList.toggle('sin-giro', !!una && una.tipo === 'zona');
  }

  /* ---------- ver ---------- */
  const alMundo = (x, y) => { const r = campo.getBoundingClientRect(); return [(x - r.left - vista.x) / vista.z, (y - r.top - vista.y) / vista.z]; };
  const libreDe = () => { const L = campo.clientWidth > campo.clientHeight && campo.clientHeight < 540; return { a: L ? 52 : 64 + salida('--techo'), b: L ? 62 : 84 }; };
  const salida = v => parseFloat(getComputedStyle(nodo).getPropertyValue(v)) || 0;
  function encuadrar(c, max = 1.2, desdeArriba) {
    const { a, b } = libreDe(), W = campo.clientWidth, H = campo.clientHeight, m = 20;
    const z = acotar(Math.min((W - m * 2) / c.w, desdeArriba ? 9 : (H - a - b) / c.h), .08, max);
    vista = { z, x: (W - c.w * z) / 2 - c.x * z, y: (desdeArriba && c.h * z > H - a - b ? a : a + (H - a - b - c.h * z) / 2) - c.y * z };
    deslizar(); mover();
  }
  function verTodo(desdeArriba) { if (M.piezas.length) encuadrar(limites(alturas(M.piezas)), 1.2, desdeArriba); else { vista = { x: 0, y: 0, z: 1 }; mover(); } }
  const acercar = (k, px, py) => {
    const r = campo.getBoundingClientRect(), z = acotar(vista.z * k, .08, 5), q = z / vista.z, x = px - r.left, y = py - r.top;
    vista = { z, x: x - (x - vista.x) * q, y: y - (y - vista.y) * q };
    mover();
  };

  /* ---------- escoger ---------- */
  const conGrupo = id => { const g = pieza(id)?.grupo; return g ? M.piezas.filter(p => p.grupo === g).map(p => p.id) : [id]; };
  function escoger(ids, sumar) {
    if (!sumar) sel.clear();
    for (const id of ids) conGrupo(id).forEach(x => sel.add(x));
    pintar();
  }
  const soltarSel = () => { sel.clear(); varias = false; pintar(); };
  /** Lo que se mueve junto: lo escogido y, si hay zonas, lo que tienen adentro. */
  const conAdentro = lista => { alturas(M.piezas); const s = new Set(lista); for (const z of lista) if (z.tipo === 'zona') dentroDe(z, M.piezas).forEach(p => { if (!p.fija) s.add(p); }); return [...s]; };

  /* ---------- manos ---------- */
  const dedos = new Map();
  let gesto = null, ultimoToque = { id: null, t: 0 };
  const dos = () => { const [a, b] = [...dedos.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1, g: Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI }; };
  const copia = lista => lista.map(p => ({ p, x: p.x, y: p.y, w: p.w, h: p.h, g: p.g || 0, t: p.t, alto: p.alto }));
  const empezar = g => { gesto = { ...g, antes: foto_(), movio: false }; };
  const movio = () => { if (!gesto.movio) { gesto.movio = true; hechos.push(gesto.antes); if (hechos.length > 80) hechos.shift(); rehechos.length = 0; } };

  campo.addEventListener('pointerdown', e => {
    if (e.button > 0 || !vista) return;
    campo.focus({ preventScroll: true });
    mundo.classList.remove('desliza');
    campo.setPointerCapture(e.pointerId);
    dedos.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (dedos.size > 2) return;
    if (dedos.size === 2) {
      const una = elegidas(), agarra = gesto?.que === 'mover' && una.length === 1 && !una[0].fija && una[0].tipo !== 'zona';
      if (gesto?.movio) terminar();
      const c = dos();
      if (agarra) { alturas(una); empezar({ que: 'pellizco', c, o: copia(una)[0] }); } else empezar({ que: 'vista', c, v: { ...vista } });
      return;
    }
    const asa = e.target.dataset?.asa, el = e.target.closest?.('.cosa'), p = el && pieza(el.dataset.id);
    const [mx, my] = alMundo(e.clientX, e.clientY), base = { x0: e.clientX, y0: e.clientY, mx, my, id: p?.id, tocar: !!e.target.closest?.('[data-tocar]') };
    if (asa) { const una = alturas(elegidas())[0]; empezar({ ...base, que: asa, o: copia([una])[0], cx: una.x + una.w / 2, cy: una.y + una.alto / 2 }); }
    else if (p && !p.fija && (!varias || sel.has(p.id))) empezar({ ...base, que: 'mover' });
    else if (varias && !p) empezar({ ...base, que: 'lazo' });
    else empezar({ ...base, que: 'pasear', v: { ...vista } });
  });

  campo.addEventListener('pointermove', e => {
    const q = dedos.get(e.pointerId);
    if (!q || !gesto) return;
    q.x = e.clientX; q.y = e.clientY;
    const g = gesto;
    if (dedos.size >= 2) {
      const c = dos(), k = c.d / g.c.d;
      if (g.que === 'vista') {
        const r = campo.getBoundingClientRect(), z = acotar(g.v.z * k, .08, 5), r_ = z / g.v.z;
        vista = { z, x: c.x - r.left - (g.c.x - r.left - g.v.x) * r_, y: c.y - r.top - (g.c.y - r.top - g.v.y) * r_ };
        mover();
      } else if (g.que === 'pellizco') {
        movio();
        const { p, ...o } = g.o, w = acotar(o.w * k, 40, 4000), k_ = w / o.w;
        p.w = w; p.g = derecho(o.g + c.g - g.c.g);
        if (o.t || p.tipo === 'nota') p.t = acotar((o.t || 18) * k_, 8, 400);
        p.x = o.x + o.w / 2 - w / 2 + (c.x - g.c.x) / vista.z; p.y = o.y + o.alto / 2 - o.alto * k_ / 2 + (c.y - g.c.y) / vista.z;
        pintar();
      }
      return;
    }
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (!g.lejos && Math.hypot(dx, dy) < 6) return;
    g.lejos = true;
    if (g.que === 'pasear') { vista = { ...g.v, x: g.v.x + dx, y: g.v.y + dy }; mover(); return; }
    const [mx, my] = alMundo(e.clientX, e.clientY);
    if (g.que === 'lazo') {
      const r = campo.getBoundingClientRect();
      lazo.hidden = false;
      lazo.style.cssText = `left:${Math.min(g.x0, e.clientX) - r.left}px;top:${Math.min(g.y0, e.clientY) - r.top}px;width:${Math.abs(dx)}px;height:${Math.abs(dy)}px`;
      g.hasta = [mx, my];
      return;
    }
    if (g.que === 'mover') {
      if (!g.lista) {
        if (!sel.has(g.id)) escoger([g.id]);
        movio();
        const l = elegidas().filter(p => !p.fija), z = arriba();
        l.filter(p => p.tipo !== 'zona').sort((a, b) => (a.z || 0) - (b.z || 0)).forEach((p, i) => { p.z = z + i; });
        g.lista = copia(conAdentro(l)); g.caja = limites(alturas(l));
        g.otras = M.iman ? alturas(M.piezas).filter(p => !g.lista.some(o => o.p === p)).map(p => limites([p])) : [];
      }
      let ax = mx - g.mx, ay = my - g.my;
      if (M.iman) [ax, ay] = pegar(g.caja, ax, ay, g.otras);
      for (const o of g.lista) { o.p.x = o.x + ax; o.p.y = o.y + ay; }
    } else {
      movio();
      const { p, ...o } = g.o;
      if (g.que === 'giro') p.g = derecho(Math.atan2(my - g.cy, mx - g.cx) * 180 / Math.PI + 90);
      else if (p.tipo === 'zona') { p.w = Math.max(120, o.w + mx - g.mx); p.h = Math.max(90, o.h + my - g.my); }
      else {
        const k = Math.hypot(mx - g.cx, my - g.cy) / (Math.hypot(g.mx - g.cx, g.my - g.cy) || 1);
        p.w = acotar(o.w * k, 40, 4000);
        p.x = g.cx - p.w / 2; dom.get(p.id).e.style.width = p.w + 'px'; p.y = g.cy - altoDe(p) / 2;
      }
    }
    pintar();
  });

  const derecho = g => { g = ((g + 180) % 360 + 360) % 360 - 180; const r = Math.round(g / 90) * 90; return Math.abs(g - r) < 3 ? r % 360 : Math.round(g * 10) / 10; };
  /** Con el imán, los bordes y los centros se buscan entre sí. Una línea roja dice con qué se alineó. */
  function pegar(c, ax, ay, otras) {
    const cerca = 8 / vista.z, lineas = (x, w) => [x, x + w / 2, x + w];
    const busca = (mio, t, eje, ancho) => {
      let m = { d: cerca };
      for (const o of otras) for (const a of lineas(o[eje], o[ancho])) for (const b of lineas(mio + t, c[ancho])) if (Math.abs(a - b) < Math.abs(m.d)) m = { d: a - b, a };
      return m;
    };
    const X = busca(c.x, ax, 'x', 'w'), Y = busca(c.y, ay, 'y', 'h');
    guiaX.hidden = X.a === undefined; guiaY.hidden = Y.a === undefined;
    guiaX.style.left = X.a * vista.z + vista.x + 'px'; guiaY.style.top = Y.a * vista.z + vista.y + 'px';
    return [ax + (X.a === undefined ? 0 : X.d), ay + (Y.a === undefined ? 0 : Y.d)];
  }
  function terminar() {
    if (gesto?.movio) { M.ordenada = false; for (const p of M.piezas) { p.x = Math.round(p.x * 10) / 10; p.y = Math.round(p.y * 10) / 10; p.w = Math.round(p.w * 10) / 10; } guardar(); }
    gesto = null; guiaX.hidden = guiaY.hidden = lazo.hidden = true;
    pintar();
  }
  const soltar = e => {
    if (!dedos.delete(e.pointerId) || !gesto) return;
    const g = gesto;
    if (dedos.size) {
      // Queda un dedo: sigue paseando desde donde está, sin brincos.
      terminar();
      const q = [...dedos.values()][0];
      empezar({ que: 'pasear', x0: q.x, y0: q.y, v: { ...vista }, lejos: true });
      return;
    }
    if (g.que === 'lazo' && g.hasta) {
      const [a, b] = [Math.min(g.mx, g.hasta[0]), Math.max(g.mx, g.hasta[0])], [c, d] = [Math.min(g.my, g.hasta[1]), Math.max(g.my, g.hasta[1])];
      escoger(alturas(M.piezas).filter(p => p.tipo !== 'zona' && p.x < b && p.x + p.w > a && p.y < d && p.y + p.alto > c).map(p => p.id), true);
    }
    terminar();
    if (!g.lejos && e.type === 'pointerup' && ['mover', 'pasear', 'lazo'].includes(g.que)) tocar(g);
  };
  campo.addEventListener('pointerup', soltar);
  campo.addEventListener('pointercancel', soltar);
  function tocar(g) {
    if (!g.id) { if (!varias) soltarSel(); return; }
    if (varias) { const ids = conGrupo(g.id); if (sel.has(g.id)) { ids.forEach(i => sel.delete(i)); pintar(); } else escoger([g.id], true); return; }
    if (g.tocar) return reproducir(pieza(g.id));
    const ahora = performance.now(), doble = ultimoToque.id === g.id && ahora - ultimoToque.t < 380;
    ultimoToque = { id: doble ? null : g.id, t: ahora };
    if (doble) abrirPieza(pieza(g.id)); else escoger([g.id]);
  }
  campo.addEventListener('wheel', e => { e.preventDefault(); if (e.ctrlKey || e.metaKey) acercar(Math.exp(-e.deltaY * .01), e.clientX, e.clientY); else { vista = { ...vista, x: vista.x - e.deltaX, y: vista.y - e.deltaY }; mover(); } }, { passive: false });

  /* ---------- teclado, pegar y arrastrar desde la computadora ---------- */
  function tecla(e, id) {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); return sel.has(id) ? abrirPieza(pieza(id)) : escoger([id]); }
    if (d) { e.preventDefault(); e.stopPropagation(); if (!sel.has(id)) escoger([id]); const n = e.shiftKey ? 48 : 8; cambiar(() => conAdentro(elegidas()).filter(p => !p.fija).forEach(p => { p.x += d[0] * n; p.y += d[1] * n; })); }
  }
  const alTeclear = e => {
    if (document.querySelector('dialog[open]')) return;
    const m = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
    if (m && k === 'z') { e.preventDefault(); e.shiftKey ? pasar(rehechos, hechos) : pasar(hechos, rehechos); }
    else if (m && k === 'y') { e.preventDefault(); pasar(rehechos, hechos); }
    else if (m && k === 'a') { e.preventDefault(); escoger(M.piezas.map(p => p.id)); }
    else if (m && k === 'd' && sel.size) { e.preventDefault(); duplicar(); }
    else if ((k === 'delete' || k === 'backspace') && sel.size) { e.preventDefault(); borrar(); }
    else if (k === 'escape') soltarSel();
  };
  const alPegar = async e => {
    if (document.querySelector('dialog[open]')) return;
    const fs = [...(e.clipboardData?.files || [])], t = e.clipboardData?.getData('text/plain')?.trim();
    if (fs.length) { e.preventDefault(); await agregarArchivos(fs); } else if (t) { e.preventDefault(); ponerTexto(t); }
  };
  const encima = e => { e.preventDefault(); };
  const alSoltar = async e => {
    e.preventDefault();
    const en = alMundo(e.clientX, e.clientY), fs = [...e.dataTransfer.files], t = (e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain')).trim();
    if (fs.length) await agregarArchivos(fs, en); else if (t) ponerTexto(t, en);
  };
  document.addEventListener('keydown', alTeclear); document.addEventListener('paste', alPegar);
  campo.addEventListener('dragover', encima); campo.addEventListener('drop', alSoltar);

  /* ---------- agregar ---------- */
  /** Un hueco libre cerca de donde se está mirando. */
  function hueco(w, alto, en) {
    if (en) return [en[0] - w / 2, en[1] - alto / 2];
    const { a, b } = libreDe(), r = campo.getBoundingClientRect(), [cx, cy] = alMundo(r.left + r.width / 2, r.top + (a + r.height - b) / 2);
    const x0 = cx - w / 2, y0 = cy - alto / 2, otras = alturas(M.piezas).filter(p => p.tipo !== 'zona').map(p => limites([p]));
    const libre = (x, y) => otras.every(o => x + w + 12 < o.x || x > o.x + o.w + 12 || y + alto + 12 < o.y || y > o.y + o.h + 12);
    for (let r_ = 0; r_ < 900; r_ += 30) for (let k = 0; k < (r_ ? 16 : 1); k++) { const g = k / 16 * Math.PI * 2, x = x0 + Math.cos(g) * r_, y = y0 + Math.sin(g) * r_; if (libre(x, y)) return [x, y]; }
    return [x0 + 24, y0 + 24];
  }
  const talla = () => Math.round(Math.min(260, campo.clientWidth * .55) / Math.max(.35, Math.min(vista.z, 1.5)));
  /** Pone piezas nuevas en la mesa, sin tapar nada, y las deja escogidas. */
  function ponerPiezas(nuevas, en) {
    if (!vivo || !nuevas.length) return;
    recordar();
    sel.clear();
    for (const n of nuevas) {
      const w = n.w || talla(), alto = n.h || w * (n.f || .6), [x, y] = hueco(w, alto, en);
      const p = { id: nuevoId(), cuando: new Date().toISOString(), z: arriba(), ...n, w, x: Math.round(x), y: Math.round(y), alto };
      M.piezas.push(p); sel.add(p.id);
      en &&= [en[0] + 30, en[1] + 30];
    }
    M.ordenada = false;
    pintar(); guardar(); asomar();
    // Si entraron varias, quedan sueltas: así cada una se mueve sola.
    if (nuevas.length > 1) { sel.clear(); pintar(); }
  }
  /** Si lo nuevo cayó fuera de la vista, la mesa se corre para mostrarlo. */
  function asomar() {
    const c = limites(alturas(elegidas())), { a, b } = libreDe(), W = campo.clientWidth, H = campo.clientHeight;
    const x = c.x * vista.z + vista.x, y = c.y * vista.z + vista.y, w = c.w * vista.z, al = c.h * vista.z;
    if (x >= 0 && y >= a && x + w <= W && y + al <= H - b) return;
    if (w > W - 40 || al > H - a - b - 20) return encuadrar(c, vista.z);
    vista = { ...vista, x: vista.x + acotar(x, 20, W - w - 20) - x, y: vista.y + acotar(y, a + 10, H - b - al - 10) - y };
    deslizar(); mover();
  }
  const ponerTexto = (t, en) => /^https?:\/\/\S+$/.test(t) ? ponerPiezas([{ tipo: 'enlace', url: t, titulo: t.replace(/^https?:\/\/(www\.)?/, '').slice(0, 60) }], en) : ponerPiezas([{ tipo: 'nota', texto: t, papel: 'blanco', t: 18 }], en);
  async function guardarArchivo(blob, tipo, mime) {
    const ruta = `archivos/${M.id}-${nuevoId()}.${EXT[mime] || (blob.name?.match(/\.([a-z0-9]{1,6})$/i)?.[1] || 'bin').toLowerCase()}`;
    await poner('archivos', { ruta, tipo: mime || 'application/octet-stream', datos: await blob.arrayBuffer(), subido: false });
    M.archivos.push({ ruta, tipo });
    return ruta;
  }
  const formaVideo = src => new Promise(si => { const v = document.createElement('video'); v.preload = 'metadata'; v.muted = true; v.onloadedmetadata = () => si(v.videoHeight / v.videoWidth || .56); v.onerror = () => si(.56); setTimeout(() => si(.56), 4000); v.src = src; });
  async function agregarArchivos(fs, en) {
    avisar(fs.length > 1 ? `Poniendo ${fs.length} cosas…` : 'Poniendo…');
    const nuevas = []; let problema = '';
    for (const f of fs) {
      try {
        const mime = f.type.split(';')[0], tipo = CONTEXTO[mime.split('/')[0]] || 'archivo';
        if (tipo !== 'foto' && f.size > MAX_VIDEO) { problema = `${f.name || 'Ese archivo'} pesa más de 25 MB.`; continue; }
        if (tipo === 'foto') {
          // Los PNG, WebP y GIF livianos se quedan como están, por la transparencia y el movimiento.
          const igual = /png|webp|gif/.test(mime) && f.size < 4e6, b = igual ? f : await achicar(f), ruta = await guardarArchivo(b, tipo, igual ? mime : 'image/jpeg');
          nuevas.push({ tipo, ruta, f: (await miniatura(ruta)).f });
        } else {
          const ruta = await guardarArchivo(f, tipo, mime), titulo = (f.name || '').replace(/\.[^.]+$/, '');
          nuevas.push({ tipo, ruta, ...(tipo === 'video' ? { f: await formaVideo(await urlDe(ruta)) } : { titulo: titulo || 'Archivo', w: 220, h: undefined, ...(tipo === 'archivo' && { texto: `${(f.name || '').split('.').pop().toUpperCase()}, ${Math.max(1, Math.round(f.size / 1024))} KB` }) }) });
        }
      } catch (e) { console.warn(e); problema = `No pude abrir ${f.name || 'ese archivo'}.`; }
    }
    avisar(problema || (nuevas.length > 1 ? 'Listo.' : ''));
    ponerPiezas(nuevas, en);
  }

  function agregar() {
    const p = panel('Agregar a la mesa');
    const entra = (accept, texto) => h('label', { className: 'opcion' }, h('input', { type: 'file', accept, multiple: true, onchange: e => { const fs = [...e.target.files]; p.cerrar(); if (fs.length) agregarArchivos(fs); } }), texto);
    const op = (texto, f) => h('button', { type: 'button', className: 'opcion', onclick: () => { p.cerrar(); f(); } }, texto);
    p.llenar(h('div', { className: 'opciones-mesa' },
      entra('image/*,video/*', 'Foto o video'),
      op('Nota', async () => { const t = await pedirTexto({ titulo: 'Nota', ayuda: 'Aunque sea mala…', boton: 'Poner en la mesa' }); if (t) ponerPiezas([{ tipo: 'nota', texto: t, papel: 'blanco', t: 18 }]); }),
      op('Dibujo', async () => { const b = await dibujar(null, 'Poner en la mesa'); if (b) { const ruta = await guardarArchivo(b, 'dibujo', 'image/png'); ponerPiezas([{ tipo: 'dibujo', ruta, papel: 'sin', f: (await miniatura(ruta)).f }]); } }),
      op('Grabar sonido', grabar),
      op('Enlace', async () => {
        let url = await pedirTexto({ titulo: 'Enlace', ayuda: 'https://', corto: true, tipo: 'text', boton: 'Seguir' });
        if (!url) return;
        if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
        try { new URL(url); } catch { return avisar('Ese enlace no se entiende.'); }
        const titulo = await pedirTexto({ titulo: '¿Qué es?', ayuda: 'Un nombre para reconocerlo', corto: true, boton: 'Poner en la mesa' });
        ponerPiezas([{ tipo: 'enlace', url, titulo: titulo || new URL(url).hostname, w: 220 }]);
      }),
      op('De tu archivo', delArchivo),
      op('Zona', async () => { const t = await pedirTexto({ titulo: 'Nombre de la zona', ayuda: 'Portada, referencias, por hacer…', corto: true, boton: 'Poner en la mesa' });
        if (!t) return;
        // Debajo de todo lo demás, para que nazca vacía y con el nombre a la vista.
        const w = 560, al = 420, c = M.piezas.length ? limites(alturas(M.piezas)) : null;
        ponerPiezas([{ tipo: 'zona', titulo: t, w, h: al }], c ? [c.x + w / 2, c.y + c.h + 60 + al / 2] : alMundo(campo.clientWidth / 2, campo.clientHeight / 2)); }),
      entra('', 'Otro archivo')));
  }

  async function grabar() {
    if (!navigator.mediaDevices || !window.MediaRecorder) return avisar('Este navegador no puede grabar. Agrega el sonido como archivo.');
    let flujo;
    try { flujo = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return avisar('No tengo permiso para usar el micrófono.'); }
    const mime = ['audio/mp4', 'audio/webm'].find(m => MediaRecorder.isTypeSupported(m)), g = new MediaRecorder(flujo, mime ? { mimeType: mime } : {}), trozos = [];
    let guarda = false, seg = 0;
    const reloj = h('p', { className: 'reloj', role: 'timer' }, '0:00');
    const tic = setInterval(() => { seg++; reloj.textContent = `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`; if (seg >= 1200) p.cerrar(); }, 1000);
    const p = panel('Grabando', { alCerrar: () => { clearInterval(tic); if (seg >= 1200) guarda = true; g.stop(); } });
    g.ondataavailable = e => { if (e.data.size) trozos.push(e.data); };
    g.onstop = async () => {
      flujo.getTracks().forEach(t => t.stop());
      if (!guarda || !trozos.length) return;
      const tipo = (g.mimeType || mime).split(';')[0], ruta = await guardarArchivo(new Blob(trozos, { type: tipo }), 'sonido', tipo);
      ponerPiezas([{ tipo: 'sonido', ruta, titulo: 'Sonido ' + reloj.textContent, w: 220 }]);
    };
    p.llenar(reloj, h('button', { type: 'button', className: 'boton rojo', onclick: () => { guarda = true; p.cerrar(); } }, 'Parar y poner en la mesa'));
    g.start(1000);
  }

  /** Lo que ya está en el Archivo: lo que te gustó, tus fotos, tus dibujos y tus notas. Entra una copia. */
  async function delArchivo() {
    const p = panel('De tu archivo', { clase: 'alto' }), marcadas = new Set();
    const imgs = (await deLaPared()).reverse(), notas = (await todos('notas')).filter(n => !n.borrada && n.texto).sort((a, b) => b.creada.localeCompare(a.creada));
    if (!imgs.length && !notas.length) return p.llenar(h('p', { className: 'vacio' }, 'Todavía está vacío. Aquí aparece lo que te guste en Inspiración y lo que anotes.'));
    const listo = h('button', { type: 'button', className: 'boton rojo', disabled: true, onclick: async () => {
      const nuevas = [];
      for (const x of marcadas) {
        if (x.creada) { nuevas.push({ tipo: 'nota', texto: x.texto, papel: 'blanco', t: 18, cuando: x.creada }); continue; }
        let ruta = x.ruta;
        if (!ruta.startsWith('feed/')) { const a = await uno('archivos', ruta); ruta = await guardarArchivo(new Blob([a.datos], { type: a.tipo }), x.tipo === 'dibujo' || x.tipo === 'video' ? x.tipo : 'foto', a.tipo); }
        nuevas.push({ tipo: x.tipo === 'dibujo' || x.tipo === 'video' ? x.tipo : 'foto', ruta, f: x.forma, marcas: x.marcas, cuando: x.cuando, ...(x.titulo && { texto: x.titulo }) });
      }
      p.cerrar(); ponerPiezas(nuevas);
    } }, 'Poner en la mesa');
    const boton = (x, ...n) => h('button', { type: 'button', 'aria-pressed': 'false', onclick: e => { const b = e.currentTarget, si = !marcadas.has(x); si ? marcadas.add(x) : marcadas.delete(x); b.setAttribute('aria-pressed', String(si)); listo.disabled = !marcadas.size; listo.textContent = marcadas.size > 1 ? `Poner ${marcadas.size} en la mesa` : 'Poner en la mesa'; } }, ...n);
    p.llenar(h('div', { className: 'escoger' }, imgs.map(x => boton(x, x.tipo === 'video' ? cuadro(x) : h('img', { src: x.src, alt: x.titulo || x.alt, loading: 'lazy' })))), notas.length > 0 && dato('Notas'),
      h('div', { className: 'escoger-notas' }, notas.map(n => boton(n, n.texto.slice(0, 140)))), h('div', { className: 'fija-abajo' }, listo));
  }

  /* ---------- lo que se hace con una pieza ---------- */
  let sonando = null;
  async function reproducir(p) {
    const el = dom.get(p.id)?.e, b = el?.querySelector('.tocar');
    if (sonando) { const s = sonando; sonando = null; s.m.pause(); s.b.textContent = s.dice; if (s.id === p.id) return; }
    const src = await urlDe(p.ruta);
    if (!src) return avisar('Todavía está bajando.');
    const m = p.tipo === 'video' ? el.querySelector('video') : new Audio(src);
    sonando = { m, b, id: p.id, dice: p.tipo === 'video' ? 'Ver' : 'Oír' };
    b.textContent = 'Parar';
    m.onended = () => { if (sonando?.m === m) { b.textContent = sonando.dice; sonando = null; } };
    try { await m.play(); } catch { b.textContent = sonando?.dice || 'Oír'; sonando = null; avisar('No se pudo reproducir aquí.'); }
  }
  async function abrirArchivo(p) {
    const a = await uno('archivos', p.ruta);
    if (!a) return avisar('Todavía está bajando.');
    const f = new File([a.datos], `${p.titulo || 'archivo'}.${p.ruta.split('.').pop()}`, { type: a.tipo });
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }).catch(() => {});
    h('a', { href: URL.createObjectURL(f), download: f.name }).click();
  }
  async function abrirPieza(p) {
    if (p.tipo === 'foto' || p.tipo === 'dibujo') { const s = await urlDe(p.ruta); return s && ver(s, p.texto || '', { marcas: p.marcas }); }
    if (p.tipo === 'video' || p.tipo === 'sonido') return reproducir(p);
    if (p.tipo === 'enlace') return window.open(p.url, '_blank', 'noopener');
    if (p.tipo === 'archivo') return abrirArchivo(p);
    return escribir(p);
  }
  async function escribir(p) {
    const conTitulo = ['zona', 'sonido', 'enlace', 'archivo'].includes(p.tipo);
    const t = await pedirTexto({ titulo: p.tipo === 'nota' ? 'Nota' : conTitulo ? 'Nombre' : 'Texto al pie', valor: conTitulo ? p.titulo : p.texto, corto: conTitulo });
    const q = pieza(p.id);
    if (t === null || !vivo || !q) return;
    if (p.tipo === 'nota' && !t) return borrar();
    cambiar(() => { q[conTitulo ? 'titulo' : 'texto'] = t; if (q.tipo === 'zona') delete q.auto; });
  }
  function duplicar() {
    cambiar(() => {
      const z = arriba(), g = new Map(), n = conAdentro(elegidas()).map((p, i) => ({ ...structuredClone(p), id: nuevoId(), x: p.x + 28, y: p.y + 28, z: z + i, fija: false, ...(p.grupo && { grupo: g.get(p.grupo) || g.set(p.grupo, nuevoId()).get(p.grupo) }) }));
      M.piezas.push(...n); sel.clear(); n.forEach(p => sel.add(p.id));
    });
  }
  function borrar() {
    const n = sel.size;
    cambiar(() => { M.piezas = M.piezas.filter(p => !sel.has(p.id)); sel.clear(); });
    avisar(n > 1 ? `Quitaste ${n} cosas.` : 'La quitaste de la mesa.', { texto: 'Deshacer', hacer: () => pasar(hechos, rehechos) });
  }
  async function llevarA() {
    const otras = (await mesas()).filter(m => m.id !== M.id), p = panel('Llevar a otra mesa');
    p.llenar(otras.length ? h('ul', { className: 'lista-mesas' }, otras.map(m => h('li', {}, h('button', { type: 'button', className: 'entrar', onclick: async () => {
      p.cerrar();
      const van = conAdentro(elegidas());
      const donde = await llevar(m.id, structuredClone(van), M.archivos);
      cambiar(() => { M.piezas = M.piezas.filter(x => !van.includes(x)); sel.clear(); });
      avisar(`Ya está en ${donde}.`);
    } }, h('strong', {}, m.nombre))))) : h('p', { className: 'vacio' }, 'No hay otra mesa. Crea otro proyecto desde el Taller.'));
  }
  const papel = l => { const ks = Object.keys(PAPELES), k = ks[(ks.indexOf(l[0].papel || 'blanco') + 1) % ks.length]; cambiar(() => l.forEach(p => { p.papel = k; })); };
  const letra = (l, k) => cambiar(() => l.forEach(p => { p.t = acotar(Math.round((p.t || 18) * k), 8, 400); }));

  /* ---------- ordenar ---------- */
  function acomodarTodo(como) {
    const lista = (sel.size > 1 ? conAdentro(elegidas()) : M.piezas).filter(p => !p.fija);
    if (!lista.length) return;
    const todo = sel.size < 2;
    recordar();
    alturas(M.piezas);
    // La primera vez se guarda cómo estaba, para poder volver aunque pasen días.
    if (!M.ordenada) M.libre = M.piezas.map(({ id, x, y, w, h: al, g, tipo, titulo, z }) => ({ id, x, y, w, h: al, g, ...(tipo === 'zona' && { tipo, titulo, z }) }));
    if (como === 'enderezar') lista.forEach(p => { p.g = 0; });
    else {
      const viejas = new Set(lista.filter(p => p.auto)); // Las zonas que hizo la app se rehacen; las de rom se quedan.
      M.piezas = M.piezas.filter(p => !viejas.has(p));
      const mias = lista.filter(p => !viejas.has(p)), fijas = todo ? M.piezas.filter(p => p.fija) : [], c = limites(mias.length ? mias : lista);
      const f = fijas.length && limites(fijas), W = campo.clientWidth, H = campo.clientHeight;
      const n = todo ? (W > H ? 5 : 3) : Math.ceil(Math.sqrt(mias.length));
      const medir = p => { const e = dom.get(p.id)?.e; if (!e || tieneAlto(p)) return p.alto; e.style.width = p.w + 'px'; return e.offsetHeight; };
      const nuevas = ordenar(como, mias, { x: Math.round(f ? f.x : c.x), y: Math.round(f ? f.y + f.h + 60 : c.y), cabe: n, medir, nombreDia: fechaDia, nuevaZona: titulo => ({ id: nuevoId(), tipo: 'zona', titulo, auto: true, x: 0, y: 0, w: 0, h: 0, cuando: new Date().toISOString() }) });
      M.piezas.push(...nuevas);
    }
    M.ordenada = true;
    deslizar(); pintar(); guardar();
    if (como !== 'enderezar') verTodo(true);
    avisar('Ordenada.', { texto: 'Deshacer', hacer: () => { pasar(hechos, rehechos); verTodo(); } });
  }
  function volverLibre() {
    recordar();
    const era = new Map(M.libre.map(o => [o.id, o]));
    M.piezas = M.piezas.filter(p => !p.auto || era.has(p.id));
    for (const o of M.libre) { const p = pieza(o.id); if (p) Object.assign(p, o, { g: o.g || 0 }); }
    M.libre = null; M.ordenada = false;
    deslizar(); pintar(); guardar(); verTodo();
  }
  function abrirOrdenar() {
    const p = panel(sel.size > 1 ? `Ordenar ${sel.size} cosas` : 'Ordenar la mesa'), op = (texto, dice, f) => h('button', { type: 'button', className: 'opcion', onclick: () => { p.cerrar(); f(); } }, h('strong', {}, texto), h('span', { className: 'dato' }, dice));
    p.llenar(h('div', { className: 'opciones-orden' },
      op('En columnas', 'Todo parejo, sin tapar nada', () => acomodarTodo('filas')),
      op('Por tipo', 'Imágenes, notas, sonido…', () => acomodarTodo('tipo')),
      op('Por fecha', 'Un grupo por día', () => acomodarTodo('fecha')),
      op('Por color', 'De los grises al rojo', () => acomodarTodo('color')),
      op('Enderezar', 'Quita los giros, nada más', () => acomodarTodo('enderezar')),
      M.libre && op('Volver a como estaba', 'Antes de ordenar', volverLibre)),
      h('button', { type: 'button', className: 'opcion iman', role: 'switch', 'aria-checked': String(M.iman), onclick: e => { M.iman = !M.iman; e.currentTarget.setAttribute('aria-checked', String(M.iman)); mover(); guardar(); } }, h('strong', {}, 'Imán'), h('span', { className: 'dato' }, 'Al mover, los bordes se alinean solos')),
      dato('Lo que esté fijo no se mueve. Lo que esté en una zona se queda en ella.'));
  }

  /* ---------- barra de abajo ---------- */
  function mandos() {
    const l = elegidas(), una = l.length === 1 && l[0], b = (texto, f, x = {}) => h('button', { type: 'button', onclick: f, ...x }, texto);
    atras.disabled = !hechos.length; otraVez.disabled = !rehechos.length;
    const clave = JSON.stringify([l.map(p => [p.id, p.fija, p.grupo, p.tipo]), varias]);
    if (mandos.clave === clave && !primera) return;
    const corrida = barra.querySelector('.tira-mandos')?.scrollLeft || 0, mismas = mandos.sel === [...sel].join();
    mandos.clave = clave; mandos.sel = [...sel].join(); primera = false;
    if (!l.length) return barra.replaceChildren(b('Agregar', agregar, { className: 'rojo' }), b('Ordenar', abrirOrdenar), b(varias ? 'Listo' : 'Varias', () => { varias = !varias; pintar(); if (varias) avisar('Toca varias cosas, o rodéalas con el dedo.'); }, { 'aria-pressed': String(varias) }));
    const son = f => l.every(f), z = p => p.tipo === 'zona';
    const tira = h('div', { className: 'tira-mandos' },
      varias && b('Listo', soltarSel),
      una && !z(una) && una.tipo !== 'nota' && b({ foto: 'Ver', dibujo: 'Ver', video: 'Ver', sonido: 'Oír' }[una.tipo] || 'Abrir', () => abrirPieza(una)),
      una && b(z(una) || ['sonido', 'enlace', 'archivo'].includes(una.tipo) ? 'Nombre' : 'Escribir', () => escribir(una)),
      una && una.ref?.ir && b('Ir a la lectura', () => { location.hash = una.ref.ir; }),
      son(conPapel) && b('Papel', () => papel(elegidas())),
      son(p => p.tipo === 'nota') && [b('A−', () => letra(elegidas(), 1 / 1.25), { 'aria-label': 'Letra más chica' }), b('A+', () => letra(elegidas(), 1.25), { 'aria-label': 'Letra más grande' })],
      una && una.tipo === 'foto' && b('Marcar', async () => { const m = await dibujar(await urlDe(una.ruta)), q = pieza(una.id); if (m && q) cambiar(() => { q.marcas = m; }); }),
      l.length > 1 && b('Ordenar', abrirOrdenar),
      l.length > 1 && (son(p => p.grupo && p.grupo === l[0].grupo) ? b('Separar', () => cambiar(() => elegidas().forEach(p => { delete p.grupo; }))) : b('Juntar', () => cambiar(() => { const g = nuevoId(); elegidas().forEach(p => { p.grupo = g; }); }))),
      b('Duplicar', duplicar),
      !son(z) && [b('Al frente', () => cambiar(() => { const n = arriba(); elegidas().forEach((p, i) => { p.z = n + i; }); })),
        b('Atrás', () => cambiar(() => { const s = new Set(elegidas()), n = s.size; M.piezas.forEach(p => { if (!s.has(p)) p.z = (p.z || 0) + n; }); [...s].forEach((p, i) => { p.z = i; }); }))],
      b(son(p => p.fija) ? 'Soltar' : 'Fijar', () => cambiar(() => { const f = !elegidas().every(p => p.fija); elegidas().forEach(p => { p.fija = f; }); })),
      b('Llevar a…', llevarA));
    barra.replaceChildren(tira, b('Quitar', borrar, { className: 'rojo' }));
    if (mismas) tira.scrollLeft = corrida;
  }

  /* ---------- vida ---------- */
  const quitarOyente = alCambiar(() => { if (vivo && [...dom.values()].some(d => d.falta)) pintar(); });
  const alEsconder = () => { if (document.hidden) sincronizar(); };
  document.addEventListener('visibilitychange', alEsconder);
  const tam = new ResizeObserver(() => { if (!campo.clientWidth) return; if (!vista) { pintar(); requestAnimationFrame(() => { if (vivo) { verTodo(true); mundo.classList.remove('desliza'); } }); } else mover(); });
  tam.observe(campo);
  pintar();
  // Al abrir, un solo subrayado que puede servir aquí. Se pone o se deja pasar.
  paraMesa(M).then(s => {
    if (!s || !vivo) return;
    const pasar = async () => { oferta.remove(); await cambiarSubrayado(s.id, { pasadas: [...(s.pasadas || []), M.id] }); };
    const oferta = h('aside', { className: 'oferta' }, dato(`Lo subrayaste en ${s.ref.titulo}. ¿Sirve aquí?`), h('p', {}, s.texto.length > 150 ? s.texto.slice(0, 150) + '…' : s.texto),
      h('div', { className: 'fila' }, h('button', { type: 'button', className: 'lineal', onclick: () => { pasar(); ponerPiezas([notaDe(s)]); } }, 'Ponerlo'), h('button', { type: 'button', className: 'lineal', onclick: pasar }, 'Ahora no')));
    nodo.append(oferta);
  });
  return { M, nodos: [h('h1', { className: 'oculto' }, 'Mesa ' + M.nombre), nodo], cerrar() {
    vivo = false;
    sonando?.m.pause();
    tam.disconnect(); quitarOyente();
    document.removeEventListener('keydown', alTeclear); document.removeEventListener('paste', alPegar); document.removeEventListener('visibilitychange', alEsconder);
    cerrarMesa(M).then(sincronizar);
  } };
}
