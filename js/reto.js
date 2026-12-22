import { todos } from './almacen.js';
import { h, mono, fechaDia } from './util.js';
import { abrirHoja } from './hoja.js';

const hoy = () => new Date().toLocaleDateString('sv');

/** El reto de esta semana, o nada si no hay. */
export async function reto() {
  const r = (await todos('retos')).filter(x => x.id <= hoy() && hoy() <= x.hasta).sort((a, b) => b.id.localeCompare(a.id))[0];
  if (!r) return null;
  const hecho = (await todos('notas')).some(n => !n.borrada && n.reto === r.id);
  return h('section', { className: 'papel reto' },
    h('p', { className: 'riso' }, r.titulo), h('p', {}, r.texto),
    h('ol', {}, r.pasos.map(p => h('li', {}, p))),
    hecho ? h('p', { className: 'sello' }, 'Hecho') : h('button', { type: 'button', className: 'boton', onclick: () =>
      abrirHoja({ titulo: '¿Cómo te fue?', texto: '', ref: { id: 'reto-' + r.id, titulo: r.titulo }, extra: { reto: r.id, etapa: 'prueba' } }) }, 'Ya lo hice'),
    mono(`Reto de la semana, hasta el ${fechaDia(r.hasta)}`));
}
