// Una ruta: una sola pregunta que guía dos o tres semanas, con una pieza al día.
import { todos, uno } from './almacen.js';
import { h, dato, fechaDia } from './util.js';

const deLaRuta = async id => (await todos('dias')).filter(d => d.ruta?.id === id).sort((a, b) => a.fecha.localeCompare(b.fecha));

/** La línea bajo la portada que dice en qué pregunta vamos. */
export async function rutaDe(d) {
  const r = d.ruta && await uno('rutas', d.ruta.id);
  return r ? h('a', { className: 'linea-ruta', href: '#ruta/' + r.id }, dato(`Tu ruta, día ${d.ruta.paso} de ${r.dias}`), h('strong', {}, r.pregunta)) : null;
}

/** Una pregunta corta sobre algo de hace semanas. */
export function repaso(d) {
  const r = d.repaso;
  return r ? h('details', { className: 'repaso' }, h('summary', {}, dato('De hace unas semanas'), h('strong', {}, r.pregunta), h('span', {}, 'Ver')),
    h('p', {}, r.respuesta), h('p', {}, h('a', { href: '#leer/' + r.de }, 'Volver a verlo'))) : null;
}

/** Al final de la lectura: qué le agrega este día a la pregunta. */
export async function deRuta(d) {
  const r = d.ruta && await uno('rutas', d.ruta.id);
  return r && d.ruta.aporta ? h('aside', { className: 'papel' }, dato(r.pregunta), h('p', { className: 'frase' }, d.ruta.aporta)) : null;
}

export async function verRuta(id) {
  const r = await uno('rutas', id);
  if (!r) return null;
  const pasos = await deLaRuta(id);
  return [
    h('p', { className: 'volver' }, h('a', { href: '#feed' }, 'Volver al feed')),
    h('h1', {}, r.pregunta),
    ...r.texto.map(t => h('p', { className: 'parrafo' }, t)),
    h('section', { className: 'camino' }, h('h2', {}, pasos.length ? 'Lo que llevas' : `Empieza el ${fechaDia(r.desde)}`),
      h('ol', {}, pasos.map(d => h('li', {}, h('a', { href: '#ver/' + d.principal.id }, dato(`Día ${d.ruta.paso}`), h('strong', {}, d.principal.titulo), d.ruta.aporta && h('span', {}, d.ruta.aporta)))))),
    h('section', { className: 'camino' }, h('h2', {}, 'Al final'), h('p', { className: 'parrafo' }, r.final)),
  ];
}
