import { todos, urlDe } from './almacen.js';
import { h, dato, fechaDia } from './util.js';
import { abrirHoja } from './hoja.js';
import { foto } from './marcas.js';

const hoy = () => new Date().toLocaleDateString('sv');

/** El reto de esta semana, o nada si no hay. */
export async function reto() {
  const r = (await todos('retos')).filter(x => x.id <= hoy() && hoy() <= x.hasta).sort((a, b) => b.id.localeCompare(a.id))[0];
  if (!r) return null;
  const n = (await todos('notas')).find(x => !x.borrada && x.reto === r.id);
  const abrir = () => abrirHoja(n ? { nota: n } : { titulo: '¿Cómo te fue?', texto: '', ref: { id: 'reto-' + r.id, titulo: 'el reto de la semana' }, extra: { reto: r.id, etapa: 'prueba' } });
  const a = n?.archivos?.find(x => x.tipo !== 'video'), src = a && await urlDe(a.ruta);
  return h('section', { className: 'reto' },
    h('div', { className: 'encargo' }, dato(n ? 'Hecho' : `Esta semana, hasta el ${fechaDia(r.hasta)}`), h('h2', {}, r.titulo), h('p', {}, r.texto)),
    n ? h('button', { type: 'button', className: 'resultado', 'aria-label': 'Abrir lo que hiciste', onclick: abrir }, src && foto(src, '', a.marcas), n.texto && h('span', {}, n.texto))
      : [h('ol', { className: 'pasos' }, r.pasos.map(p => h('li', {}, p))), h('button', { type: 'button', className: 'boton', onclick: abrir }, 'Ya lo hice')]);
}
