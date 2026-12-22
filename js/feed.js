import { todos, uno, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, mono, fechaDia, avisar } from './util.js';
import { abrirHoja } from './hoja.js';
import { reto } from './reto.js';

export const dias = async () => (await todos('dias')).sort((a, b) => b.fecha.localeCompare(a.fecha));
const enlace = (url, texto) => h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, texto);
const ficha = r => mono(`${r.autor}, ${r.anio}`);
export const minutos = p => Math.max(1, Math.round(p.lectura.flatMap(s => s.parrafos).join(' ').split(/\s+/).length / 180));

export async function imagen(img, clase = '') {
  const src = await urlDe('feed/img/' + img.archivo);
  const caja = h('div', { className: 'marco', style: `aspect-ratio:${img.ancho}/${img.alto}` }, src ? h('img', { src, alt: img.pie }) : null);
  return h('figure', { className: clase }, caja, h('figcaption', {}, img.pie));
}

/** El like y su porqué. */
export async function gusto(r) {
  const caja = h('div', { className: 'gusto' });
  const pintar = async () => {
    const g = await uno('gustos', r.id);
    const si = g && !g.borrada;
    const base = { id: r.id, titulo: r.titulo, autor: r.autor, etiquetas: r.etiquetas, sha: g?.sha, cuando: si ? g.cuando : new Date().toISOString() };
    const boton = h('button', { type: 'button', className: 'like', 'aria-pressed': String(!!si), onclick: async () => {
      if (si) {
        const antes = g;
        await anotar('gustos', { ...g, borrada: true });
        if (g.porque) avisar('Quitaste el me gusta.', { texto: 'Deshacer', hacer: async () => { await anotar('gustos', { ...antes, borrada: undefined }); pintar(); } });
        await pintar();
        caja.querySelector('.like').focus();
      } else {
        await anotar('gustos', { ...base, porque: '' });
        await pintar();
        caja.querySelector('textarea').focus();
      }
    } }, h('span', { className: 'chispa', 'aria-hidden': 'true' }), 'Me gusta');
    const robo = h('button', { type: 'button', className: 'lineal', onclick: () => abrirHoja({ ref: { id: r.id, titulo: r.titulo } }) }, 'Robarle algo');
    const nodos = [h('div', { className: 'fila' }, boton, robo)];
    if (si) {
      const campo = h('textarea', { id: 'porque-' + r.id, rows: 2, value: g.porque || '', placeholder: 'La luz, la voz, no sé…' });
      const guardar = async () => {
        const ahora = await uno('gustos', r.id);
        if (!ahora || ahora.borrada || ahora.porque === campo.value.trim()) return;
        await anotar('gustos', { ...ahora, porque: campo.value.trim() });
        avisar('Porqué guardado.');
      };
      campo.addEventListener('change', guardar);
      nodos.push(h('label', { htmlFor: campo.id }, '¿Por qué?'), campo);
    }
    caja.replaceChildren(...nodos);
  };
  await pintar();
  return caja;
}

export async function verFeed(fecha) {
  const lista = await dias();
  if (!lista.length) return null;
  const n = Math.max(0, lista.findIndex(d => d.fecha === fecha));
  const d = lista[n], p = d.principal;
  return [
    h('div', { className: 'numero mono' }, h('span', {}, h('b', {}, 'Nº ' + (lista.length - n)), ' ' + fechaDia(d.fecha)), h('a', { href: '#gustos' }, 'Lo que te gustó')),
    h('article', { className: 'principal' },
      h('a', { className: 'abrir', href: (p.cartas ? '#ver/' : '#leer/') + p.id }, await imagen(p.imagen, 'ancha')),
      ficha(p),
      h('h1', {}, p.titulo),
      h('p', { className: 'entrada' }, p.entrada),
      p.cartas ? h('a', { className: 'boton', href: '#ver/' + p.id }, 'Empezar, 3 min') : h('a', { className: 'boton', href: '#leer/' + p.id }, `Leer, ${minutos(p)} min`)),
    n === 0 && await reto(),
    ...await Promise.all(d.extras.map(async e => h('article', { className: 'extra' },
      e.fuera && mono(h('b', {}, 'Fuera de tu zona')),
      await imagen(e.imagen),
      ficha(e),
      h('h2', {}, e.titulo),
      h('p', {}, e.texto),
      h('p', {}, enlace(e.url, e.enlace)),
      await gusto(e)))),
    lista.length > 1 && h('section', { className: 'antes' }, mono('Otros días'), h('ul', {}, lista.filter(x => x !== d).map(x =>
      h('li', {}, h('a', { href: '#feed/' + x.fecha }, h('span', { className: 'mono' }, fechaDia(x.fecha)), x.principal.titulo))))),
  ];
}

export async function verLectura(id) {
  const d = (await dias()).find(x => x.principal.id === id);
  if (!d) return null;
  const p = d.principal;
  return [
    h('p', { className: 'volver' }, h('a', { href: '#feed/' + d.fecha }, 'Volver al feed')),
    h('article', { className: 'lectura' },
      await imagen(p.imagen, 'ancha'),
      ficha(p), h('h1', {}, p.titulo), mono(p.medio),
      h('p', { className: 'entrada' }, p.entrada),
      ...(await Promise.all(p.lectura.map(async s => [
        h('h2', {}, s.titulo), s.imagen && await imagen(s.imagen), ...s.parrafos.map(t => h('p', {}, t))]))).flat(),
      h('aside', { className: 'papel' }, h('p', { className: 'riso' }, 'Róbale esto'), h('p', {}, p.robar)),
      await gusto(p),
      h('section', { className: 'enlaces' }, mono('Para ver'), h('ul', {}, p.ver.map(v => h('li', {}, enlace(v.url, v.texto)))),
        mono('De dónde salió esto'), h('ul', {}, p.fuentes.map(v => h('li', {}, enlace(v.url, v.texto)))))),
  ];
}

export async function verGustos() {
  const refs = new Map((await dias()).flatMap(d => [[d.principal.id, { r: d.principal, ir: (d.principal.cartas ? '#ver/' : '#leer/') + d.principal.id }], ...d.extras.map(e => [e.id, { r: e, ir: '#feed/' + d.fecha }])]));
  const gustos = (await todos('gustos')).filter(g => !g.borrada).sort((a, b) => b.cuando.localeCompare(a.cuando));
  return [
    h('p', { className: 'volver' }, h('a', { href: '#feed' }, 'Volver al feed')),
    h('h1', {}, 'Lo que ', h('em', {}, 'te gustó')),
    gustos.length ? h('ul', { className: 'gustos' }, await Promise.all(gustos.map(async g => {
      const x = refs.get(g.id), src = x && await urlDe('feed/img/' + x.r.imagen.archivo);
      return h('li', {}, h('a', { href: x?.ir || '#feed' }, src && h('img', { src, alt: '' }),
        h('div', {}, h('strong', {}, g.titulo), mono(g.autor), g.porque && h('p', {}, g.porque))));
    }))) : h('p', { className: 'vacio' }, 'Todavía nada. Cuando algo te guste, queda aquí con tus palabras.'),
  ];
}
