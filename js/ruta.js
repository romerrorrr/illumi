// Una ruta: una sola pregunta que guía dos o tres semanas, con una pieza al día.
import { todos, uno } from './almacen.js';
import { h, dato, fechaDia, avisar } from './util.js';
import { anotar } from './sincro.js';
import { mesaCon } from './mesas.js';
import { subrayados, notaDe } from './subrayar.js';

const deLaRuta = async id => (await todos('dias')).filter(d => d.ruta?.id === id).sort((a, b) => a.fecha.localeCompare(b.fecha));

/** La línea bajo la portada que dice en qué pregunta vamos. */
export async function rutaDe(d) {
  const r = d.ruta && await uno('rutas', d.ruta.id);
  return r ? h('a', { className: 'linea-ruta', href: '#ruta/' + r.id }, dato(`Tu ruta, pieza ${d.ruta.paso} de ${r.dias}`), h('strong', {}, r.pregunta)) : null;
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

/** Cuando la ruta termina: lo subrayado se junta en una mesa y se escoge la pregunta que sigue. */
async function cierre(r, pasos) {
  const ids = new Set(pasos.flatMap(d => [d.principal.id, ...d.extras.map(e => e.id)])), mios = (await subrayados()).filter(s => ids.has(s.ref.id) && !s.imagen && !s.pasos);
  const clave = 'ruta-' + r.id, ya = await uno('hilos', clave);
  const botones = (r.siguientes || []).map(t => h('button', { type: 'button', 'aria-pressed': String(ya?.hilo === t), onclick: async () => {
    await anotar('hilos', { ...await uno('hilos', clave), id: clave, hilo: t, cuando: new Date().toISOString() });
    botones.forEach(b => b.setAttribute('aria-pressed', String(b.textContent === t)));
    avisar('Listo. Tu próxima ruta sigue esa pregunta.');
  } }, t));
  return [
    mios.length > 0 && h('section', { className: 'camino' }, h('h2', {}, `Subrayaste ${mios.length === 1 ? '1 cosa' : mios.length + ' cosas'}`),
      h('p', { className: 'parrafo' }, 'Ponlo todo sobre una mesa y mira qué se repite.'),
      h('button', { type: 'button', className: 'boton', onclick: () => mesaCon(r.pregunta, mios.map(notaDe)) }, 'Juntarlo en una mesa')),
    botones.length > 0 && h('section', { className: 'camino' }, h('h2', {}, '¿Qué pregunta sigue?'), h('div', { className: 'opciones' }, botones)),
  ];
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
      h('ol', {}, pasos.map(d => h('li', {}, h('a', { href: '#ver/' + d.principal.id }, dato(`Pieza ${d.ruta.paso}`), h('strong', {}, d.principal.titulo), d.ruta.aporta && h('span', {}, d.ruta.aporta)))))),
    h('section', { className: 'camino' }, h('h2', {}, 'Al final'), h('p', { className: 'parrafo' }, r.final)),
    ...pasos.length >= r.dias || r.siguientes ? await cierre(r, pasos) : [],
  ];
}
