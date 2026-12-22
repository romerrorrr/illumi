// Por hacer: primero la tarea de hoy. Lo demás queda detrás de "Ver más". Nada vence ni se acumula como deuda.
import { todos } from './almacen.js';
import { h, dato, avisar } from './util.js';
import { dias } from './feed.js';
import { subrayados, respuestas, cambiar, cita, irA, paraEjercicio } from './subrayar.js';
import { tareaDeHoy, hacerTarea, deRuta, delAnio, seccionAnio } from './tareas.js';
import { hechos, ponerDaruma, verDaruma } from './darumas.js';

// Antes esto quedaba como una nota; ahora queda como un daruma. Las dos cuentan.
const listos = async () => new Map([...(await todos('notas')).filter(n => !n.borrada && n.probado).map(n => [n.probado, () => { location.hash = `#cuaderno/${new Date(n.creada).toLocaleDateString('sv')}~${n.id}`; }]), ...(await hechos()).filter(d => d.de?.probado).map(d => [d.de.probado, () => verDaruma(d.id)])]);
const pendientes = async () => { const ya = await listos(); return (await subrayados()).filter(s => s.para?.includes('probar') && !s.soltado && !ya.has(s.id)); };
export const cuantoHacer = async () => (await pendientes()).length;
const pasos = l => l?.length > 0 && h('ol', { className: 'pasos' }, l.map(t => h('li', {}, t)));

async function deHoy() {
  const t = await tareaDeHoy();
  if (!t) return h('section', { className: 'tarea-hoy' }, h('p', { className: 'frase' }, [0, 6].includes(new Date().getDay()) ? 'Hoy es libre.' : 'La tarea de hoy llega con el feed.'));
  if (t.hecha) return h('section', { className: 'tarea-hoy' }, dato('Hoy'), h('p', { className: 'frase' }, 'Ya hiciste la de hoy.'), h('button', { type: 'button', className: 'lineal', onclick: () => verDaruma(t.hecha.id) }, t.hecha.titulo));
  return h('section', { className: 'tarea-hoy' }, dato(t.tipo === 'cuentamelo' ? 'Hoy, cuéntamelo' : 'Hoy, si quieres'), h('h2', {}, t.titulo), pasos(t.pasos), dato('De ', h('a', { href: '#ver/' + t.ref.id }, t.ref.titulo)),
    h('div', { className: 'fila' }, h('button', { type: 'button', className: 'boton rojo', onclick: () => hacerTarea(t) }, t.tipo === 'cuentamelo' ? 'Contarlo' : 'Ya lo hice'), h('button', { type: 'button', className: 'lineal', onclick: async () => { await t.otra(); dispatchEvent(new HashChangeEvent('hashchange')); } }, 'Otra')));
}

export async function verHacer() {
  const resp = respuestas(await dias()), lista = (await pendientes()).reverse(), ya = await listos(), hechosAntes = (await subrayados()).filter(s => ya.has(s.id)), ruta = await deRuta(), anio = await delAnio();
  const uno = async s => {
    const r = resp.get(s.id), suyos = s.pasos || r?.pasos, titulo = s.pasos ? s.texto : r?.pasos ? r.titulo : cita(s, 200);
    return h('li', {}, h('h2', {}, titulo), dato('De ', h('a', { href: irA(s) }, s.ref.titulo), !suyos && '. Pronto te llega en tres pasos.'),
      suyos && h('details', {}, h('summary', {}, 'Cómo empezar'), pasos(suyos), await paraEjercicio(`${titulo} ${suyos.join(' ')}`, s.ref.id)),
      h('div', { className: 'fila' }, h('button', { type: 'button', className: 'lineal', onclick: () => ponerDaruma({ titulo: s.pasos || r?.pasos ? titulo : s.texto.slice(0, 120), de: { tipo: 'ejercicio', probado: s.id, ref: s.ref } }) }, 'Ya lo hice'),
        h('button', { type: 'button', className: 'lineal', onclick: async () => { await cambiar(s.id, { soltado: true }); avisar('Quitado de Por hacer.', { texto: 'Deshacer', hacer: () => cambiar(s.id, { soltado: undefined }) }); } }, 'Quitar')));
  };
  const mas = [
    ruta && h('section', { className: 'anio' }, dato('Para cerrar tu ruta, una o dos horas'), h('h2', {}, ruta.titulo), ruta.texto && h('p', {}, ruta.texto), pasos(ruta.pasos), h('button', { type: 'button', className: 'boton', onclick: ruta.hacer }, 'Ya lo terminé')),
    anio && seccionAnio(anio),
    lista.length > 0 && h('ul', { className: 'por-hacer' }, await Promise.all(lista.map(uno))),
    hechosAntes.length > 0 && h('section', { className: 'antes' }, dato('Ya lo hiciste'), h('ul', {}, hechosAntes.reverse().map(s => h('li', {}, h('button', { type: 'button', className: 'lineal', onclick: ya.get(s.id) }, s.pasos ? s.texto : cita(s, 90)))))),
  ].filter(Boolean);
  return [h('p', { className: 'volver' }, h('a', { href: '#taller' }, 'Volver al taller')), h('h1', {}, 'Por hacer'), await deHoy(),
    h('details', { className: 'ver-mas' }, h('summary', {}, 'Ver más'), ...(mas.length ? mas : [h('p', { className: 'vacio' }, 'No hay nada más. Cuando subrayes algo y escojas “Quiero probarlo”, llega aquí.')]))];
}
