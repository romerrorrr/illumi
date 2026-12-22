// Por hacer: la tarea de la semana y los ejercicios que rom quiso probar. Nada vence ni se acumula como deuda.
import { todos } from './almacen.js';
import { h, dato, avisar } from './util.js';
import { abrirHoja } from './hoja.js';
import { dias } from './feed.js';
import { reto, retoPendiente } from './reto.js';
import { subrayados, respuestas, cambiar, cita, irA, paraEjercicio } from './subrayar.js';

const hechas = async () => new Map((await todos('notas')).filter(n => !n.borrada && n.probado).map(n => [n.probado, n]));
const pendientes = async () => { const ya = await hechas(); return (await subrayados()).filter(s => s.para?.includes('probar') && !s.soltado && !ya.has(s.id)); };
export const cuantoHacer = async () => (await pendientes()).length + await retoPendiente();

export async function verHacer() {
  const resp = respuestas(await dias()), lista = (await pendientes()).reverse(), ya = await hechas(), semana = await reto();
  const hechos = (await subrayados()).filter(s => ya.has(s.id));
  const uno = async s => {
    const r = resp.get(s.id), pasos = s.pasos || r?.pasos, titulo = s.pasos ? s.texto : r?.pasos ? r.titulo : cita(s, 200);
    return h('li', {}, h('h2', {}, titulo), dato('De ', h('a', { href: irA(s) }, s.ref.titulo), !pasos && '. Pronto te llega en tres pasos.'),
      pasos && h('details', {}, h('summary', {}, 'Empezar, 10 min'), h('ol', { className: 'pasos' }, pasos.map(t => h('li', {}, t))), await paraEjercicio(`${titulo} ${pasos.join(' ')}`, s.ref.id)),
      h('div', { className: 'fila' }, h('button', { type: 'button', className: 'lineal', onclick: () => abrirHoja({ titulo: '¿Qué salió?', texto: '', ref: { ...s.ref, ir: irA(s) }, extra: { etapa: 'prueba', probado: s.id } }) }, 'Ya lo hice'),
        h('button', { type: 'button', className: 'lineal', onclick: async () => { await cambiar(s.id, { soltado: true }); avisar('Quitado de Por hacer.', { texto: 'Deshacer', hacer: () => cambiar(s.id, { soltado: undefined }) }); } }, 'Quitar')));
  };
  return [h('p', { className: 'volver' }, h('a', { href: '#taller' }, 'Volver al estudio')), h('h1', {}, 'Por hacer'), semana,
    lista.length ? h('ul', { className: 'por-hacer' }, await Promise.all(lista.map(uno))) : h('p', { className: 'vacio' }, 'Cuando subrayes algo y escojas “Quiero probarlo”, llega aquí en tres pasos.'),
    hechos.length > 0 && h('section', { className: 'antes' }, dato('Ya lo hiciste'), h('ul', {}, hechos.reverse().map(s => { const n = ya.get(s.id); return h('li', {}, h('a', { href: `#cuaderno/${new Date(n.creada).toLocaleDateString('sv')}~${n.id}` }, s.pasos ? s.texto : cita(s, 90))); })))];
}
