// Subrayar: un toque marca la frase en rojo y se guarda. Después se escoge para qué se quiere.
import { todos, uno } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, avisar, escribible } from './util.js';
import { abrirHoja } from './hoja.js';
import { panel } from './panel.js';
import { soltarTeclado } from './quieta.js';
import { aMesa } from './mesas.js';

export const PARA = { saber: 'Quiero saber más', cuaderno: 'Al cuaderno', mesa: 'A una mesa', probar: 'Quiero probarlo', entender: 'No lo entiendo' };
const DICE = { saber: 'Listo. Te lo respondo en el feed, en uno o dos días.', probar: 'Listo. Quedó en Por hacer, en tu Taller.', entender: 'Listo. Te lo explico de otra manera en el próximo feed.' };
const barra = document.querySelector('#subrayado');

let lista = [];
export const subrayados = async () => (await todos('subrayados')).filter(s => !s.borrada).sort((a, b) => a.creada.localeCompare(b.creada));
export const cargar = async () => { lista = await subrayados(); };
export const cita = (s, n = 400) => `“${s.texto.length > n ? s.texto.slice(0, n) + '…' : s.texto}”`;
export const irA = s => `#${s.donde}~${s.id}`;
const deDonde = s => ({ ...s.ref, ir: irA(s) });

/* ---------- el texto que se puede subrayar ---------- */
const cortes = 'Segmenter' in Intl ? new Intl.Segmenter('es', { granularity: 'sentence' }) : null;
function frases(t) {
  const trozos = cortes ? [...cortes.segment(t)].map(x => x.segment) : t.match(/[^.!?…]+[.!?…]*["”»)]*\s*/g) || [t];
  let i = 0;
  return trozos.map(x => { const a = i; i += x.length; return [a, a + x.trimEnd().length]; }).filter(([a, b]) => b > a);
}
const datos = new WeakMap();
function dibujar(e) {
  const { texto, ref } = datos.get(e), marcas = [];
  for (const s of lista) if (s.ref?.id === ref.id && !s.imagen) { const i = texto.indexOf(s.texto); if (i >= 0) marcas.push([i, i + s.texto.length, s.id]); }
  const fs = frases(texto), puntos = [...new Set([0, texto.length, ...fs.flat(), ...marcas.flatMap(m => [m[0], m[1]])])].sort((a, b) => a - b), hijos = [];
  for (let k = 0; k < puntos.length - 1; k++) {
    const [a, b] = [puntos[k], puntos[k + 1]], m = marcas.find(x => x[0] <= a && x[1] >= b), f = fs.find(x => x[0] <= a && x[1] >= b), t = texto.slice(a, b);
    hijos.push(m ? h('mark', { 'data-sub': m[2] }, t) : f ? h('span', { 'data-frase': f.join() }, t) : t);
  }
  e.replaceChildren(...hijos);
}
/** Un párrafo que se puede subrayar. `donde` es la pantalla a la que se vuelve, como leer/id. */
export function subrayable(nombre, props, texto, ref, donde) {
  const e = h(nombre, { ...props, className: `${props.className || ''} se-subraya`.trim() });
  datos.set(e, { texto, ref: { id: ref.id, titulo: ref.titulo }, donde });
  dibujar(e);
  return e;
}
export function cambiarTexto(e, texto) { datos.get(e).texto = texto; dibujar(e); }
const redibujar = async () => { await cargar(); document.querySelectorAll('.se-subraya').forEach(e => datos.has(e) && dibujar(e)); };

const crear = async ({ texto, ref, donde, imagen, forma, para = [], pasos }) => {
  const creada = new Date().toISOString(), s = { id: creada.replace(/\D/g, '').slice(0, 17), texto, ref, donde, para, creada, ...(imagen && { imagen, forma }), ...(pasos && { pasos }) };
  await anotar('subrayados', s);
  await redibujar();
  return s;
};
export async function cambiar(id, cambio) {
  await anotar('subrayados', { ...await uno('subrayados', id), ...cambio });
  await redibujar();
}
/** Un ejercicio que se deja para después. */
export const paraDespues = (titulo, pasos, p) => crear({ texto: titulo, pasos, ref: { id: p.id, titulo: p.titulo }, donde: 'ver/' + p.id, para: ['probar'] });

document.addEventListener('click', async e => {
  const bloque = e.target.closest?.('.se-subraya');
  if (!bloque || !datos.has(bloque) || !getSelection().isCollapsed) return;
  const m = e.target.closest('[data-sub]'), f = e.target.closest('[data-frase]');
  if (m) return abrir(await uno('subrayados', m.dataset.sub), bloque);
  if (!f) return;
  const { texto, ref, donde } = datos.get(bloque), [a, b] = f.dataset.frase.split(',').map(Number);
  abrir(await crear({ texto: texto.slice(a, b), ref, donde }), bloque);
});

/* Con una selección a mano se subraya justo ese pedazo. */
let reloj;
document.addEventListener('selectionchange', () => {
  clearTimeout(reloj);
  reloj = setTimeout(() => {
    const s = getSelection(), bloque = !s.isCollapsed && s.rangeCount && s.anchorNode?.parentElement?.closest('.se-subraya');
    if (!bloque || !datos.has(bloque)) { if (barra.dataset.modo === 'escoger') cerrarBarra(); return; }
    const { texto, ref, donde } = datos.get(bloque), crudo = s.toString().split('\n')[0].trim(), en = texto.indexOf(crudo);
    if (crudo.length < 2 || en < 0) return;
    // Siempre palabras completas, aunque el dedo quede a la mitad.
    let a = en, b = en + crudo.length;
    while (a > 0 && /[\p{L}\p{N}]/u.test(texto[a - 1])) a--;
    while (b < texto.length && /[\p{L}\p{N}]/u.test(texto[b])) b++;
    const pedazo = texto.slice(a, b);
    barra.dataset.modo = 'escoger';
    barra.replaceChildren(h('button', { type: 'button', className: 'boton rojo', onclick: async () => { getSelection().removeAllRanges(); barra.dataset.modo = ''; abrir(await crear({ texto: pedazo, ref, donde }), bloque); } }, 'Subrayar esto'));
    barra.hidden = false;
  }, 250);
});

/* ---------- para qué lo quieres ---------- */
async function opciones(s, cerrar) {
  const vivo = async () => await uno('subrayados', s.id);
  const pone = async (que, si) => { const v = await vivo(); await cambiar(s.id, { para: si ? [...new Set([...(v.para || []), que])] : (v.para || []).filter(x => x !== que) }); };
  const hacer = {
    cuaderno: async () => {
      const creada = new Date().toISOString(), v = await vivo(), nota = { id: creada.replace(/\D/g, '').slice(0, 17), creada, texto: cita(v, 2000) + (v.porque ? '\n' + v.porque : ''), archivos: [], ref: deDonde(v), subrayado: v.id, ...(v.imagen && { recorte: { imagen: v.imagen } }) };
      await anotar('notas', nota);
      avisar('Está en la página de hoy.', { texto: 'Escribirle algo', hacer: async () => abrirHoja({ nota: await uno('notas', nota.id) }) });
    },
    mesa: async () => {
      const v = await vivo();
      return aMesa([v.imagen ? { tipo: 'foto', ruta: 'feed/img/' + v.imagen, w: 260, f: v.forma || .66, alto: Math.round(260 * (v.forma || .66)), texto: v.porque || v.texto, ref: deDonde(v) } : { tipo: 'nota', texto: cita(v, 2000), papel: 'blanco', t: 18, w: 260, alto: 120, ref: deDonde(v) }]);
    },
  };
  const botones = Object.entries(PARA).map(([k, t]) => {
    const b = h('button', { type: 'button', 'aria-pressed': String(!!s.para?.includes(k)), onclick: async () => {
      const si = b.getAttribute('aria-pressed') !== 'true';
      // Lo que ya entró al cuaderno o a una mesa se quita allá; otro toque aquí lo vuelve a llevar.
      if (hacer[k]) { if (k === 'mesa') cerrar(); if (await hacer[k]() === false) return; await pone(k, true); b.setAttribute('aria-pressed', 'true'); return; }
      await pone(k, si);
      b.setAttribute('aria-pressed', String(si));
      if (si) avisar(DICE[k]);
    } }, t);
    return b;
  });
  const campo = escribible({ valor: s.porque, ayuda: '¿Por qué? (si quieres)', nombre: 'Por qué lo subrayaste', guardar: porque => cambiar(s.id, { porque }) });
  return [h('div', { className: 'para' }, botones), campo, h('div', { className: 'fila separada' },
    h('button', { type: 'button', className: 'lineal', onclick: async () => {
      const v = await vivo();
      cerrar();
      await cambiar(s.id, { borrada: true });
      avisar('Subrayado quitado.', { texto: 'Deshacer', hacer: () => cambiar(s.id, { ...v, borrada: undefined }) });
    } }, 'Quitar'), h('button', { type: 'button', className: 'boton', onclick: cerrar }, 'Listo'))];
}
export function cerrarBarra() { soltarTeclado(); barra.hidden = true; barra.dataset.modo = ''; barra.replaceChildren(); document.body.classList.remove('subrayando'); }
async function abrir(s, bloque) {
  if (!s) return;
  barra.dataset.modo = 'para';
  barra.replaceChildren(dato('Subrayado. ¿Para qué lo quieres?'), ...await opciones(s, cerrarBarra));
  barra.hidden = false;
  document.body.classList.add('subrayando');
  // La frase nunca queda debajo de la barra.
  requestAnimationFrame(() => {
    const m = (bloque.isConnected ? bloque : document).querySelector(`[data-sub="${s.id}"]`)?.getBoundingClientRect(), t = barra.getBoundingClientRect().top - 16;
    if (m && m.bottom > t) (document.querySelector('.cartas') || document.querySelector('#rollo')).scrollBy({ top: m.bottom - t, behavior: 'smooth' });
  });
}
addEventListener('hashchange', cerrarBarra);

/** Una imagen también se guarda para algo. */
export async function guardarImagen(de, archivo, pie, forma) {
  const ya = lista.find(s => s.imagen === archivo && s.ref.id === de.id), s = ya || await crear({ texto: pie, imagen: archivo, forma, ref: { id: de.id, titulo: de.titulo }, donde: de.lectura ? 'leer/' + de.id : (location.hash.slice(1) || 'feed').split('~')[0] });
  const p = panel('¿Para qué la quieres?', { clase: 'para-panel' });
  p.llenar(...await opciones(s, () => p.cerrar()));
}

/** Al llegar desde el Archivo, la frase aparece en pantalla. */
export function mostrarSubrayado(id) {
  const m = document.querySelector(`[data-sub="${id}"]`);
  if (!m) return;
  const caja = m.closest('details');
  if (caja) caja.open = true;
  m.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
}

/* ---------- respuestas ---------- */
/** Qué día se contestó cada pregunta. */
export function respuestas(dias) {
  const m = new Map();
  for (const d of [...dias].reverse()) {
    for (const r of d.respuestas || []) m.set(r.de, { ...r, dia: d.fecha });
    for (const r of [d.principal, ...d.extras]) if (r.responde) m.set(r.responde, { titulo: r.titulo, ir: r === d.principal ? '#ver/' + r.id : '#feed/' + d.fecha, llego: true, dia: d.fecha });
  }
  return m;
}
const deQue = s => h('p', { className: 'dato' }, 'De ', h('a', { href: irA(s) }, s.ref.titulo));
export const tarjetaRespuesta = (s, r) => h('section', { className: 'papel respuesta-tuya' }, dato(s ? `Subrayaste: ${cita(s, 140)}` : 'Lo preguntaste'), h('h2', {}, r.titulo),
  ...(r.texto || '').split('\n').filter(Boolean).map(t => h('p', {}, t)), r.pasos && h('ol', { className: 'pasos' }, r.pasos.map(t => h('li', {}, t))),
  r.url && h('p', {}, h('a', { href: r.url, target: '_blank', rel: 'noopener noreferrer' }, r.enlace || 'Ver más')), s && deQue(s));

/** Lo que contesté ese día, arriba en el feed. */
export async function contestadas(d) {
  const mios = new Map((await subrayados()).map(s => [s.id, s]));
  return (d.respuestas || []).filter(r => mios.has(r.de)).map(r => tarjetaRespuesta(mios.get(r.de), r));
}

/* ---------- lo que vuelve ---------- */
const DIA = 864e5, ESPERA = [3, 30, 90];
const hoy = () => new Date().toLocaleDateString('sv');
// Por días del calendario: lo de anoche cuenta como ayer.
const diasDesde = iso => Math.round((new Date(hoy()) - new Date(new Date(iso).toLocaleDateString('sv'))) / DIA);
const toca = s => !s.descansa && !s.fuera && !s.imagen && !s.pasos && (s.veces || 0) < ESPERA.length && diasDesde(s.ultima || s.creada) >= ESPERA[s.veces || 0];
/** Una sola cosa al día, en forma de pregunta: a los tres días, al mes y a los tres meses. */
export async function vuelve(d) {
  const todas = await subrayados(), v = d.vuelve, s = todas.find(x => x.id === v?.de) || todas.find(x => x.visto === hoy()) || todas.filter(toca).sort((a, b) => (a.ultima || a.creada).localeCompare(b.ultima || b.creada))[0];
  if (!s || s.descansa || s.fuera) return null;
  const listo = (texto, cambio) => h('button', { type: 'button', className: 'lineal', onclick: async e => { caja.remove(); await cambiar(s.id, cambio); avisar(texto); } }, { descansa: 'Ya lo tengo', fuera: 'Ya no me interesa' }[Object.keys(cambio)[0]]);
  const caja = h('details', { className: 'repaso', ontoggle: async () => {
    // Cuenta como visto cuando se abre, una vez al día.
    const x = await uno('subrayados', s.id);
    if (caja.open && x.visto !== hoy()) await anotar('subrayados', { ...x, visto: hoy(), ultima: new Date().toISOString(), veces: (x.veces || 0) + 1 });
  } }, h('summary', {}, dato(`De ${s.ref.titulo}`), h('strong', {}, v?.de === s.id ? v.pregunta : 'Subrayaste algo de aquí. ¿Te acuerdas qué era?'), h('span', {}, 'Ver')),
  h('p', {}, h('mark', {}, s.texto)), v?.de === s.id && v.respuesta && h('p', {}, v.respuesta), s.porque && h('p', {}, 'Escribiste: ' + s.porque),
  h('div', { className: 'pedir' }, h('button', { type: 'button', className: 'lineal', onclick: () => aMesa([{ tipo: 'nota', texto: cita(s, 2000), papel: 'blanco', t: 18, w: 260, alto: 120, ref: deDonde(s) }]).then(si => si && (caja.remove(), cambiar(s.id, { descansa: true }))) }, 'Me sirve'), listo('Listo. Ya no te lo pregunto.', { descansa: true }), listo('Listo. Sigue en tu Archivo, pero no vuelve.', { fuera: true })));
  return caja;
}

const palabras = t => new Set(t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/\p{L}{5,}/gu) || []);
/** Los subrayados que más tienen que ver con un texto, del más cercano al menos. */
async function cercanos(texto, sirve = () => true) {
  const suyo = palabras(texto);
  return (await subrayados()).filter(s => !s.fuera && !s.imagen && !s.pasos && sirve(s))
    .map(s => [[...palabras(`${s.texto} ${s.porque || ''} ${s.ref.titulo}`)].filter(w => suyo.has(w)).length, s]).filter(([n]) => n > 0)
    .sort((a, b) => b[0] - a[0] || b[1].creada.localeCompare(a[1].creada)).map(([, s]) => s);
}
/** Uno solo para la mesa que se abre. Si no hay ninguno cercano, no ofrece nada. */
export async function paraMesa(M) {
  const puestas = new Set(M.piezas.map(p => p.texto));
  return (await cercanos([M.nombre, ...M.piezas.map(p => `${p.texto || ''} ${p.titulo || ''} ${p.ref?.titulo || ''}`)].join(' '), s => !s.pasadas?.includes(M.id) && !puestas.has(cita(s, 2000))))[0] || null;
}
export const notaDe = s => ({ tipo: 'nota', texto: cita(s, 2000), papel: 'blanco', t: 18, ref: deDonde(s) });
/** Lo que subrayaste y sirve para un ejercicio: primero lo de la misma lectura. */
export async function paraEjercicio(texto, id) {
  const de = (await subrayados()).filter(s => s.ref.id === id && !s.fuera && !s.imagen && !s.pasos), mas = await cercanos(texto, s => s.ref.id !== id);
  const l = [...de.reverse(), ...mas].slice(0, 2);
  return l.length ? h('aside', { className: 'te-sirve' }, dato('Subrayaste esto'), ...l.map(s => h('p', {}, h('a', { href: irA(s) }, cita(s, 160))))) : null;
}
