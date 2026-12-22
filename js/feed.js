import { todos, uno, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, mono, fechaDia, avisar } from './util.js';
import { abrirHoja } from './hoja.js';
import { reto } from './reto.js';

export const dias = async () => (await todos('dias')).sort((a, b) => b.fecha.localeCompare(a.fecha));
const enlace = (url, texto) => h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, texto);
const ficha = r => mono(`${r.autor}, ${r.anio}`);
export const minutos = p => Math.max(1, Math.round(p.lectura.flatMap(s => s.parrafos).join(' ').split(/\s+/).length / 180));

const visor = document.querySelector('#visor');
visor.onclick = () => visor.close();
/** La imagen sola, completa, a toda la pantalla. */
export function ver(src, pie) {
  visor.replaceChildren(h('img', { src, alt: pie }), h('p', {}, pie), h('button', { type: 'button', className: 'cerrar' }, 'Cerrar'));
  visor.showModal();
}

/** Imagen grande con el nombre de la obra encima. */
async function portada(r, etiqueta, ...abajo) {
  const src = await urlDe('feed/img/' + r.imagen.archivo);
  return h('div', { className: 'portada', style: `--foco:${r.imagen.foco || '50% 50%'}` }, src && h('img', { src, alt: r.imagen.pie }),
    h('div', { className: 'encima' }, etiqueta, ficha(r), h('h2', {}, r.titulo), ...abajo));
}

export async function imagen(img, clase = '') {
  const src = await urlDe('feed/img/' + img.archivo);
  const caja = h('button', { type: 'button', className: 'marco', style: `aspect-ratio:${img.ancho}/${img.alto}`, 'aria-label': 'Ver completa: ' + img.pie, onclick: () => src && ver(src, img.pie) }, src ? h('img', { src, alt: img.pie }) : null);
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
  const ir = (p.cartas ? '#ver/' : '#leer/') + p.id;
  return [
    h('h1', { className: 'oculto' }, 'Feed del ' + fechaDia(d.fecha)),
    h('a', { className: 'principal', href: ir },
      await portada(p, mono(h('b', {}, 'Nº ' + (lista.length - n)), ' ' + fechaDia(d.fecha)),
        h('p', { className: 'entrada' }, p.entrada),
        h('span', { className: 'boton' }, p.cartas ? 'Empezar, 3 min' : `Leer, ${minutos(p)} min`))),
    n === 0 && await reto(),
    ...await Promise.all(d.extras.map(async e => {
      const src = await urlDe('feed/img/' + e.imagen.archivo);
      return h('article', { className: 'extra' },
        h('button', { type: 'button', className: 'mirar', 'aria-label': 'Ver completa: ' + e.imagen.pie, onclick: () => src && ver(src, e.imagen.pie) },
          await portada(e, e.fuera && mono(h('b', {}, 'Fuera de tu zona')))),
        h('details', {}, h('summary', {}, 'Qué es esto'), h('p', {}, e.texto), h('p', {}, enlace(e.url, e.enlace))),
        await gusto(e));
    })),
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
