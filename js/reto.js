import { todos, urlDe } from './almacen.js';
import { h, dato, fechaDia } from './util.js';
import { abrirHoja } from './hoja.js';
import { foto } from './marcas.js';
import { cuadro } from './archivo.js';

const hoy = () => new Date().toLocaleDateString('sv');

const actual = async () => (await todos('retos')).filter(x => x.id <= hoy() && hoy() <= x.hasta).sort((a, b) => b.id.localeCompare(a.id))[0];
/** Si la tarea de la semana sigue sin hacer. */
export const retoPendiente = async () => { const r = await actual(); return !!r && !(await todos('notas')).some(x => !x.borrada && x.reto === r.id); };

/** La tarea de esta semana, o nada si no hay. */
export async function reto() {
  const r = await actual();
  if (!r) return null;
  const n = (await todos('notas')).find(x => !x.borrada && x.reto === r.id);
  const abrir = () => abrirHoja(n ? { nota: n } : { titulo: '¿Cómo te fue?', texto: '', ref: { id: 'reto-' + r.id, titulo: 'el reto de la semana' }, extra: { reto: r.id, etapa: 'prueba' } });
  const a = n?.archivos?.[0], src = a && await urlDe(a.ruta);
  return h('section', { className: n ? 'reto hecho' : 'reto' }, h('h2', { className: 'oculto' }, 'Esta semana'),
    h('button', { type: 'button', className: 'hoja-blanca', onclick: abrir }, src ? (a.tipo === 'video' ? cuadro({ src }) : foto(src, n.texto || 'Lo que hiciste', a.marcas)) : h('span', {}, n ? n.texto || 'Hecho' : 'Aquí va lo tuyo')),
    h('div', { className: 'cedula' }, h('h2', {}, r.titulo), dato(n ? 'Hecho' : `Hasta el ${fechaDia(r.hasta)}`), !n && h('p', {}, r.texto),
      !n && h('ol', { className: 'pasos' }, r.pasos.map(p => h('li', {}, p)))));
}
