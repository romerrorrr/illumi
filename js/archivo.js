// El Archivo: todo lo que rom guardó, con su fuente. Se ordena solo, de lo más nuevo a lo más viejo.
import { cartelito } from './cartel.js';
import { todos, uno, urlDe } from './almacen.js';
import { h, dato, sinTildes, fechaDia, medir } from './util.js';
import { dias, ver } from './feed.js';
import { foto } from './marcas.js';
import { guardada, nombre, pie } from './mirar.js';
import { verLlego } from './llego.js';
import { destacado } from './yo.js';
import { hechos, verDaruma } from './darumas.js';
import { subrayados, respuestas, tarjetaRespuesta, PARA, irA, cita } from './subrayar.js';

const formas = new Map();
const medirVideo = src => formas.has(src) ? formas.get(src) : new Promise(si => {
  const v = document.createElement('video'), dar = f => { formas.set(src, f); si(f); };
  v.muted = true; v.preload = 'metadata';
  v.onloadedmetadata = () => dar(v.videoHeight / v.videoWidth || .56);
  v.onerror = () => dar(.56);
  setTimeout(() => dar(formas.get(src) || .56), 2500);
  v.src = src;
});
const diaDe = iso => new Date(iso).toLocaleDateString('sv');

/** Un video quieto en su primer cuadro. */
export const cuadro = x => h('span', { className: 'foto quieto', style: `aspect-ratio:1/${x.forma || .56}` }, h('video', { src: x.src + '#t=0.05', muted: true, playsInline: true, preload: 'metadata', tabIndex: -1, onloadedmetadata: e => { const v = e.target; if (v.videoWidth) v.parentNode.style.aspectRatio = `${v.videoWidth}/${v.videoHeight}`; } }), h('span', { className: 'dato' }, 'Video'));

/** Las imágenes guardadas: lo que gustó, lo marcado y lo propio. También sirven para llevarlas a una mesa. */
export async function piezas() {
  const refs = new Map((await dias()).flatMap(d => [
    [d.principal.id, { r: d.principal, d, ir: (d.principal.cartas ? '#ver/' : '#leer/') + d.principal.id }],
    ...d.extras.map(e => [e.id, { r: e, d, ir: '#feed/' + d.fecha }])]));
  const lista = (await todos('gustos')).filter(g => !g.borrada && refs.get(g.id)?.r.imagen).map(g => {
    const { r, ir } = refs.get(g.id);
    return { que: 'gusto', de: g.id, cuando: g.cuando, ruta: 'feed/img/' + r.imagen.archivo, alt: r.imagen.pie, titulo: g.titulo, texto: g.porque, abrir: () => { location.hash = ir; } };
  });
  const mirar = new Map((await todos('mirar')).flatMap(g => g.imagenes.map(i => ['mirar-' + i.id, i])));
  for (const s of (await todos('senales')).filter(x => x.mirar && guardada(x) && mirar.has(x.id))) { const i = mirar.get(s.id); lista.push({ que: 'gusto', de: s.id, cuando: s.cuando, ruta: 'mirar/img/' + i.archivo, alt: `${nombre(i)}. ${pie(i)}`, titulo: nombre(i) }); }
  for (const s of (await subrayados()).filter(x => x.imagen)) lista.push({ que: 'subrayado', de: s.ref.id, para: s.para, cuando: s.creada, ruta: 'feed/img/' + s.imagen, alt: s.texto, titulo: s.ref.titulo, texto: s.porque, abrir: () => { location.hash = irA(s); } });
  for (const n of (await todos('notas')).filter(x => !x.borrada)) {
    const base = { que: 'nota', de: n.ref?.id, cuando: n.creada, alt: n.texto || 'De tu cuaderno', texto: n.texto };
    if (n.recorte?.imagen && n.recorte.marcas) lista.push({ ...base, ruta: 'feed/img/' + n.recorte.imagen, marcas: n.recorte.marcas });
    for (const a of n.archivos || []) lista.push({ ...base, ruta: a.ruta, tipo: a.tipo, marcas: a.marcas, ...(a.tipo === 'video' && { abrir: () => { location.hash = `#cuaderno/${diaDe(n.creada)}~${n.id}`; } }) });
  }
  return (await Promise.all(lista.map(async x => {
    const src = await urlDe(x.ruta), forma = src && await (x.tipo === 'video' ? medirVideo : medir)(src);
    return forma && { ...x, src, forma, abrir: x.abrir || (() => ver(src, x.alt, { marcas: x.marcas })) };
  }))).filter(Boolean).sort((a, b) => a.cuando.localeCompare(b.cuando));
}

/** Las palabras por las que se encuentra algo: autor, título, etiquetas y la pregunta de su ruta. */
async function fichas(lista) {
  const m = new Map();
  for (const d of lista) {
    const ruta = d.ruta && (await uno('rutas', d.ruta.id))?.pregunta || '';
    for (const r of [d.principal, ...d.extras]) m.set(r.id, `${r.titulo} ${r.autor} ${r.medio} ${r.etiquetas.join(' ')} ${ruta}`);
  }
  return m;
}

// Siempre los mismos cinco, en el mismo orden. Lo que tiene partes las muestra debajo, en una línea.
const GRUPOS = { '': 'Todo', gusto: 'Me gusta', subrayado: 'Subrayado', mio: 'Mío', llego: 'Historial' };
const PARTES = { subrayado: { subrayado: 'Todo', pregunta: 'Preguntas' }, mio: { mio: 'Todo', nota: 'Cuaderno', hecho: 'Lo que hice', proyecto: 'Proyectos' } };
const NADA = { gusto: 'Aquí queda lo que te gusta, de los dos feeds.', subrayado: 'Toca una frase de una tarjeta o de una historia y queda aquí.', mio: 'Aquí queda lo que anotas y lo que haces en el Taller.' };
const grupoDe = que => Object.keys(PARTES).find(g => que in PARTES[g]) || que;
const busca = { texto: '', que: '' };

export async function verArchivo(dato_) {
  // Solo al llegar de otra pantalla: si no, al bajar algo nuevo se perdería lo que escogió aquí.
  if (dato_ && grupoDe(dato_) in GRUPOS && document.body.dataset.vista !== 'pared') busca.que = dato_;
  const lista = await dias(), resp = respuestas(lista), claves = await fichas(lista), subs = (await subrayados()).filter(s => !s.pasos);
  const imagenes = await piezas(), conImagen = new Set(imagenes.filter(x => x.que === 'nota').map(x => x.cuando));
  const mios = await hechos(), proyectos = (await todos('mesas')).filter(m => !m.borrada && (m.guardada || m.terminado));
  const pide = s => s.para?.some(p => p === 'saber' || p === 'entender');
  const todo = [
    ...imagenes,
    ...subs.filter(s => !s.imagen).map(s => ({ que: 'subrayado', de: s.ref.id, para: s.para, cuando: s.creada, frase: s.texto, titulo: s.ref.titulo, texto: s.porque, abrir: () => { location.hash = irA(s); } })),
    ...(await todos('gustos')).filter(g => !g.borrada).flatMap(g => lista.flatMap(d => [d.principal, ...d.extras].filter(r => r.id === g.id && !r.imagen).map(r => ({ que: 'gusto', de: g.id, cuando: g.cuando, escrito: r.cartel.texto, cartel: r.cartel, titulo: g.titulo, texto: g.porque, abrir: () => { location.hash = r === d.principal ? (r.cartas ? '#ver/' : '#leer/') + r.id : '#feed/' + d.fecha; } })))),
    ...(await todos('notas')).filter(n => !n.borrada && n.texto && !n.subrayado && !conImagen.has(n.creada)).map(n => ({ que: 'nota', de: n.ref?.id, cuando: n.creada, escrito: n.texto, titulo: n.ref?.titulo, abrir: () => { location.hash = `#cuaderno/${diaDe(n.creada)}~${n.id}`; } })),
    ...await Promise.all(mios.map(async x => {
      const src = x.archivos?.[0] && await urlDe(x.archivos[0].ruta), forma = src && await medir(src);
      return { que: 'hecho', cuando: x.cuando, ...(forma ? { src, forma, alt: x.titulo } : {}), titulo: x.titulo, texto: x.texto, abrir: () => verDaruma(x.id) };
    })),
    ...proyectos.map(m => ({ que: 'proyecto', cuando: m.terminado || m.soltado || m.cuando || m.creada, escrito: m.nombre, titulo: m.terminado ? 'Proyecto terminado' : m.soltado ? 'Proyecto que soltaste' : 'Proyecto archivado', texto: m.quiero, abrir: () => { location.hash = '#mesa/' + m.id; } })),
  ].sort((a, b) => b.cuando.localeCompare(a.cuando));
  const llego = await verLlego(lista, claves);
  if (!todo.length && !lista.length) return [h('h1', {}, 'Archivo'), h('p', { className: 'vacio' }, 'Está vacío. Aquí queda todo lo que te guste, lo que subrayes y lo que anotes, siempre con su fuente.')];

  const muro = h('div', { className: 'muro-archivo' }), tira = h('div', { className: 'tira-taller', role: 'group', 'aria-label': 'Qué ver' }), partes = h('div', { className: 'partes', role: 'group', 'aria-label': 'Qué parte' });
  const boton = (que, texto, puesto) => h('button', { type: 'button', 'aria-pressed': String(puesto), onclick: () => { busca.que = que; filtrar(); } }, texto);
  const pieza = x => h('button', { type: 'button', className: `pieza ${x.src ? 'imagen' : x.frase ? 'frase-sub' : 'escrito'} ${x.tipo || ''}`, onclick: x.abrir },
    x.src && (x.tipo === 'video' ? cuadro(x) : foto(x.src, x.alt, x.marcas)), x.frase && h('span', { className: 'cita' }, h('mark', {}, x.frase.length > 220 ? x.frase.slice(0, 220) + '…' : x.frase)), x.cartel ? cartelito(x.cartel) : x.escrito && h('span', { className: 'cita' }, x.escrito.length > 220 ? x.escrito.slice(0, 220) + '…' : x.escrito),
    x.titulo && h('span', { className: 'dato' }, x.titulo), x.texto && h('span', { className: 'apunte' }, x.texto));
  const alto = x => (x.src ? x.forma : x.cartel ? 1.25 : 0) + ((x.frase || x.escrito || '').slice(0, 220).length / 26 * .16) + (x.titulo ? .15 : 0) + ((x.texto || '').length / 30 * .12) + .25;

  function filtrar() {
    const q = sinTildes(busca.texto.trim()).split(/\s+/).filter(Boolean), cabe = (...t) => { const s = sinTildes(t.filter(Boolean).join(' ')); return q.every(p => s.includes(p)); };
    const grupo = grupoDe(busca.que), hay = k => k === 'pregunta' ? subs.some(pide) : k in GRUPOS || todo.some(x => x.que === k);
    tira.replaceChildren(...Object.entries(GRUPOS).map(([k, t]) => boton(k, t, k === grupo)));
    const caben = Object.entries(PARTES[grupo] || {}).filter(([k]) => hay(k) || busca.que === k);
    partes.replaceChildren(...caben.map(([k, t]) => boton(k, t, k === busca.que)));
    partes.hidden = caben.length < 2;
    if (busca.que === 'llego') { muro.className = 'llego'; muro.replaceChildren(...llego(cabe, q.length > 0)); return; }
    if (busca.que === 'pregunta') {
      const ps = subs.filter(s => pide(s) && cabe(s.texto, s.porque, claves.get(s.ref.id), resp.get(s.id)?.titulo, resp.get(s.id)?.texto)).reverse();
      muro.className = 'preguntas';
      muro.replaceChildren(...(ps.length ? ps.map(s => {
        const r = resp.get(s.id);
        return !r ? h('section', { className: 'sin-responder' }, h('p', { className: 'cita' }, cita(s, 220)), s.porque && h('p', {}, s.porque), dato('De ', h('a', { href: irA(s) }, s.ref.titulo), '. Te respondo en uno o dos días.'))
          : r.llego ? h('section', { className: 'papel respuesta-tuya' }, dato(`Subrayaste: ${cita(s, 140)}`), h('h2', {}, 'Llegó ' + r.titulo), h('p', {}, h('a', { href: r.ir }, 'Verlo'), `, ${fechaDia(r.dia)}`)) : tarjetaRespuesta(s, r);
      }) : [h('p', { className: 'vacio' }, q.length ? 'Nada con esas palabras.' : 'Todavía no hay preguntas. Subraya algo y escoge “Quiero saber más”.')]));
      return;
    }
    const ven = todo.filter(x => (!busca.que || x.que === busca.que || busca.que === 'mio' && x.que in PARTES.mio) && cabe(x.titulo, x.texto, x.frase, x.escrito, x.alt, claves.get(x.de), ...(x.para || []).map(p => PARA[p])));
    // Cada cosa cae en la columna más corta. De lado caben más.
    const n = innerWidth > innerHeight && innerWidth > 640 ? 4 : 2, cols = Array.from({ length: n }, () => h('div')), fondo = cols.map((_, i) => i % 2 * .3);
    for (const x of ven) { const i = fondo.indexOf(Math.min(...fondo)); cols[i].append(pieza(x)); fondo[i] += alto(x); }
    muro.className = 'muro-archivo';
    muro.replaceChildren(...(ven.length ? cols : [h('p', { className: 'vacio' }, !q.length && NADA[grupo] || 'Nada con esas palabras.')]));
  }
  girar = filtrar;
  filtrar();
  return [h('h1', { className: 'oculto' }, 'Archivo'), await destacado(),
    h('input', { type: 'search', className: 'buscar', value: busca.texto, placeholder: 'Una palabra, un artista, una ruta', 'aria-label': 'Buscar en tu archivo', oninput: e => { busca.texto = e.target.value; filtrar(); } }), tira, partes, muro];
}
let girar = null, reloj;
addEventListener('resize', () => { clearTimeout(reloj); reloj = setTimeout(() => { if (document.querySelector('.muro-archivo')) girar?.(); }, 200); });
