// Las tareas: una diaria que se va sola, una al cerrar cada ruta y un proyecto al año. Todas opcionales; ninguna se acumula.
import { todos, uno } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, avisar } from './util.js';
import { abrirHoja } from './hoja.js';
import { panel, pedirTexto } from './panel.js';
import { crearDaruma, ponerDaruma, hechos } from './darumas.js';
import { crearProyecto, cambiarProyecto } from './mesas.js';

export const hoy = () => new Date().toLocaleDateString('sv');
const CUAL = 'illumi.tarea';
// Por si ninguna de las del día convence.
const SIEMPRE = [
  { titulo: 'Escribe en una frase qué se te quedó de la lectura', pasos: ['No la vuelvas a mirar.', 'Escribe lo primero que te acuerdes.'] },
  { titulo: 'Toma una foto que se parezca a algo de lo que viste hoy', pasos: ['Mira a tu alrededor un minuto.', 'Toma una sola foto.'] },
  { titulo: 'Dibuja de memoria una imagen de hoy', pasos: ['Dos minutos, sin borrar.', 'Tómale una foto.'] },
];

/** La tarea de hoy, o nada si es fin de semana o el día no ha llegado. */
export async function tareaDeHoy() {
  const d = await uno('dias', hoy()), p = d?.principal;
  if (!p?.prueba) return null;
  let g = {}; try { g = JSON.parse(localStorage.getItem(CUAL)) || {}; } catch { /* La primera. */ }
  const opciones = [p.prueba, ...(p.prueba.otras || []), ...SIEMPRE], n = g.dia === hoy() ? g.n % opciones.length : 0;
  return { ...opciones[n], ref: { id: p.id, titulo: p.titulo }, hecha: (await hechos()).find(x => x.de?.tarea === hoy()), otra: async () => {
    localStorage.setItem(CUAL, JSON.stringify({ dia: hoy(), n: n + 1 }));
    // Las que deja pasar dicen qué tareas no le dan ganas.
    const antes = await uno('senales', p.id);
    await anotar('senales', { ...antes, id: p.id, titulo: p.titulo, cuando: new Date().toISOString(), paso: [...new Set([...(antes?.paso || []), opciones[n].titulo])] });
  } };
}
/** Marca hecha la tarea de un día. "Cuéntamelo" se escribe en el cuaderno y se responde en el próximo feed. */
export function hacerTarea(t, dia = hoy()) {
  const de = { tipo: t.tipo === 'cuentamelo' ? 'cuentamelo' : 'diaria', tarea: dia, ref: t.ref };
  if (t.tipo !== 'cuentamelo') return ponerDaruma({ titulo: t.titulo, de });
  abrirHoja({ titulo: `Cuéntame de ${t.ref.titulo}, con tus palabras`, texto: '', ref: t.ref, extra: { cuentamelo: t.ref.id }, alGuardar: async nota => {
    await crearDaruma({ titulo: `Conté ${t.ref.titulo} con mis palabras`, de, nota: nota.id });
    avisar('Listo. Te respondo en el próximo feed.');
  } });
}

/** La de cerrar una ruta: queda disponible hasta que llegue la siguiente. */
export async function deRuta() {
  const dias = await todos('dias'), cerradas = (await todos('rutas')).map(r => { const suyos = dias.filter(d => d.ruta?.id === r.id).map(d => d.fecha).sort(); return { r, n: suyos.length, fin: suyos.at(-1) }; }).filter(x => x.n && x.n >= x.r.dias).sort((a, b) => b.fin.localeCompare(a.fin));
  const x = cerradas[0]?.r;
  if (!x || (await hechos()).some(d => d.de?.ruta === x.id)) return null;
  return { titulo: x.tarea?.titulo || `Cierra tu ruta: ${x.pregunta}`, texto: x.tarea?.texto || x.final, pasos: x.tarea?.pasos, hacer: () => ponerDaruma({ titulo: x.tarea?.titulo || x.pregunta, tam: 'm', de: { tipo: 'bimensual', ruta: x.id } }) };
}

/* ---------- el proyecto del año ---------- */
export async function delAnio() {
  const anio = hoy().slice(0, 4), a = await uno('anual', anio), dijo = await uno('hilos', 'anual-' + anio), m = (await todos('mesas')).find(x => x.anual === anio && !x.borrada);
  if (m) {
    if (m.guardada || m.terminado) return null;
    const pasos = m.pasos || (a?.propio?.mesa === m.id && a.propio.pasos) || null, n = m.paso || 0;
    return { m, pasos, n, sigue: pasos?.[n] };
  }
  return a?.opciones?.length && (!dijo || dijo.borrada) ? { opciones: a.opciones, anio } : null;
}
const escoger = async (anio, o) => {
  const m = await crearProyecto(o.titulo, { anual: anio, ...(o.pasos && { pasos: o.pasos }), paso: 0, quiero: o.quiero || '' });
  await anotar('hilos', { ...await uno('hilos', 'anual-' + anio), id: 'anual-' + anio, hilo: o.titulo, cuando: new Date().toISOString() });
  avisar(`${m.nombre} ya está en tu Taller, sin ojos.`, { texto: 'Verlo', hacer: () => { location.hash = '#taller'; } });
};
export function seccionAnio(x) {
  if (x.opciones) return h('section', { className: 'anio' }, h('h2', {}, `¿Un proyecto para ${x.anio}?`), h('p', {}, 'Escoge uno, trae el tuyo o di que no. No tiene fecha límite.'),
    h('ul', { className: 'lista-mesas' }, x.opciones.map(o => h('li', {}, h('button', { type: 'button', className: 'entrar', onclick: () => {
      const p = panel(o.titulo); p.llenar(h('p', { className: 'parrafo' }, o.porque), o.pasos?.[0] && dato('Primer paso: ', o.pasos[0]), h('button', { type: 'button', className: 'boton rojo', onclick: () => { p.cerrar(); escoger(x.anio, o); } }, 'Quiero este'));
    } }, h('strong', {}, o.titulo), h('span', { className: 'dato' }, o.porque))))),
    h('div', { className: 'fila' }, h('button', { type: 'button', className: 'boton', onclick: async () => { const t = await pedirTexto({ titulo: 'Tu proyecto', ayuda: '¿Qué quieres hacer?', corto: true, boton: 'Este es' }); if (t) escoger(x.anio, { titulo: t }); } }, 'Traigo el mío'),
      h('button', { type: 'button', className: 'lineal', onclick: async () => { const id = 'anual-' + x.anio; await anotar('hilos', { ...await uno('hilos', id), id, hilo: 'no', cuando: new Date().toISOString() }); avisar('Listo. Este año no.', { texto: 'Deshacer', hacer: async () => anotar('hilos', { ...await uno('hilos', id), id, borrada: true }) }); } }, 'Este año no')));
  return h('section', { className: 'anio' }, dato('Tu proyecto del año'), h('h2', {}, h('a', { href: '#mesa/' + x.m.id }, x.m.nombre)),
    !x.pasos ? h('p', {}, 'En el próximo feed te lo divido en pasos pequeños.') : x.sigue ? [h('p', { className: 'frase' }, x.sigue), h('button', { type: 'button', className: 'boton', onclick: async () => { await cambiarProyecto(x.m.id, { paso: x.n + 1 }); ponerDaruma({ titulo: x.sigue, de: { tipo: 'paso' }, proyecto: x.m.id }); } }, 'Ya hice este paso')] : h('p', {}, 'No quedan pasos. Cuando sientas que está, píntale el otro ojo.'));
}
