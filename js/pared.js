// La pared del taller: lo que te gustó y lo que has hecho, todo junto en imágenes.
import { todos, urlDe } from './almacen.js';
import { h } from './util.js';
import { dias, ver } from './feed.js';

export async function verPared() {
  const refs = new Map((await dias()).flatMap(d => [
    [d.principal.id, { r: d.principal, ir: (d.principal.cartas ? '#ver/' : '#leer/') + d.principal.id }],
    ...d.extras.map(e => [e.id, { r: e, ir: '#feed/' + d.fecha }])]));
  const gustos = (await todos('gustos')).filter(g => !g.borrada).map(g => ({ cuando: g.cuando, pintar: async () => {
    const x = refs.get(g.id), src = x && await urlDe('feed/img/' + x.r.imagen.archivo);
    return h('a', { href: x?.ir || '#feed' }, src && h('img', { src, alt: x.r.imagen.pie }), h('strong', {}, g.titulo), g.porque && h('span', { className: 'mano' }, g.porque));
  } }));
  const mias = (await todos('notas')).filter(n => !n.borrada).flatMap(n => (n.archivos || []).filter(a => a.tipo !== 'video').map(a => ({ cuando: n.creada, pintar: async () => {
    const src = await urlDe(a.ruta);
    return src && h('button', { type: 'button', className: a.tipo, onclick: () => ver(src, n.texto || 'De tu cuaderno') }, h('img', { src, alt: n.texto || 'De tu cuaderno' }));
  } })));
  const todo = await Promise.all([...gustos, ...mias].sort((a, b) => b.cuando.localeCompare(a.cuando)).map(x => x.pintar()));
  if (!todo.some(Boolean)) return [h('h1', {}, 'Tu ', h('em', {}, 'pared')), h('p', { className: 'vacio' }, 'Está vacía. Aquí se cuelga cada imagen que te guste y cada foto o dibujo de tu cuaderno.')];
  return [h('h1', { className: 'oculto' }, 'Tu pared'), h('div', { className: 'pared' }, todo.filter(Boolean))];
}
