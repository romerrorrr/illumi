import { cartel, colorDe } from './cartel.js';
import { todos, uno, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, fechaDia, avisar, escribible } from './util.js';
import { abrirHoja } from './hoja.js';
import { dibujar } from './dibujo.js';
import { foto } from './marcas.js';
import { invitacion } from './ojo.js';
import { duda } from './duda.js';
import { rutaDe, deRuta, repaso } from './ruta.js';
import { subrayable, contestadas, vuelve, guardarImagen } from './subrayar.js';
import { semana } from './semana.js';
import { resumenNuevo } from './llego.js';
import { cuentoDe } from './darumas.js';

export const dias = async () => (await todos('dias')).sort((a, b) => b.fecha.localeCompare(a.fecha));
const enlace = (url, texto) => h('a', { href: url, target: '_blank', rel: 'noopener noreferrer' }, texto);
const ficha = r => dato(`${r.autor}, ${r.anio}`);
export const minutos = p => Math.max(1, Math.round(p.lectura.flatMap(s => s.parrafos).join(' ').split(/\s+/).length / 180));

const visor = document.querySelector('#visor');
visor.onclick = () => visor.close();
/** La imagen sola, completa, a toda la pantalla. Si es de un referente, se puede marcar y llevar al cuaderno. */
export function ver(src, pie, { marcas, de, archivo } = {}) {
  visor.replaceChildren(foto(src, pie, marcas), h('p', {}, pie),
    de && h('div', { className: 'fila' }, h('button', { type: 'button', className: 'boton', onclick: async e => {
      e.stopPropagation();
      visor.close();
      const m = await dibujar(src);
      if (m) abrirHoja({ titulo: '¿Qué viste ahí?', texto: '', ref: { id: de.id, titulo: de.titulo }, extra: { recorte: { imagen: archivo, marcas: m } } });
    } }, 'Marcar'),
    h('button', { type: 'button', className: 'boton', onclick: e => {
      e.stopPropagation();
      const i = visor.querySelector('img'), forma = i.naturalHeight / i.naturalWidth || undefined;
      visor.close();
      guardarImagen(de, archivo, pie, forma);
    } }, 'Guardar')),
    h('button', { type: 'button', className: 'cerrar' }, 'Cerrar'));
  visor.showModal();
}

/** Las otras imágenes de la obra, colgadas al lado. */
async function alrededor(p) {
  const vistas = new Set([p.imagen?.archivo]);
  const cuadros = [...(p.cartas || []), ...p.lectura].filter(c => c.imagen).map(c => c.imagen)
    .filter(i => !vistas.has(i.archivo) && vistas.add(i.archivo));
  return h('div', { className: 'alrededor' }, await Promise.all(cuadros.map(async i => {
    const src = await urlDe('feed/img/' + i.archivo);
    return src && h('button', { type: 'button', 'aria-label': 'Ver completa: ' + i.pie, onclick: () => ver(src, i.pie, { de: p, archivo: i.archivo }) }, h('img', { src, alt: '' }));
  })).then(x => x.filter(Boolean)));
}

/** Sin imagen en la pieza, un enlace para buscarla. */
export const buscarla = r => !r.imagen && h('p', { className: 'buscarla' }, enlace('https://www.google.com/search?udm=2&q=' + encodeURIComponent(`${r.autor} ${r.titulo}`), 'Buscar imágenes'));

/** Imagen grande, colgada. Sin imagen, un cartel con palabras. */
async function portada(r) {
  if (!r.imagen) return h('div', { className: 'portada', style: '--forma:4/5' }, cartel(r.cartel));
  const src = await urlDe('feed/img/' + r.imagen.archivo);
  return h('div', { className: 'portada', style: `--foco:${r.imagen.foco || '50% 50%'};--forma:${r.imagen.ancho > r.imagen.alto ? '5/4' : r.imagen.ancho + '/' + r.imagen.alto}` }, src && h('img', { src, alt: r.imagen.pie }));
}

export async function imagen(img, clase = '', de) {
  const src = await urlDe('feed/img/' + img.archivo);
  const caja = h('button', { type: 'button', className: 'marco', style: `aspect-ratio:${img.ancho}/${img.alto}`, 'aria-label': 'Ver completa: ' + img.pie, onclick: () => src && ver(src, img.pie, de && { de, archivo: img.archivo }) }, src ? h('img', { src, alt: img.pie }) : null);
  return h('figure', { className: clase }, caja, h('figcaption', {}, img.pie));
}

/** Cuando gusta una parte y la otra no. */
export const MITADES = { idea: 'La idea sí, cómo se ve no', forma: 'Cómo se ve sí, la idea no' };

/** Por qué llegó hoy, y qué decir de él: que no convence, que solo una parte, que ya se conocía o lo que sea, sin tener que marcar nada. */
export async function llegada(r) {
  const caja = h('div', { className: 'llegada' });
  let comentando = false, fila = Promise.resolve();
  // Uno detrás de otro: así un toque no borra lo que se estaba escribiendo.
  const poner = cambio => fila = fila.then(async () => anotar('senales', { ...await uno('senales', r.id), id: r.id, titulo: r.titulo, cuando: new Date().toISOString(), ...cambio }));
  const pintar = async enfocar => {
    await fila;
    const s = await uno('senales', r.id) || {}, no = s.pedido === 'menos';
    const boton = (texto, si, cambio, dice, luego) => h('button', { type: 'button', 'aria-pressed': String(si), onclick: async e => {
      const n = [...e.currentTarget.parentNode.children].indexOf(e.currentTarget);
      await poner(cambio); await pintar(!si && luego && 'no-' + r.id);
      if (!(!si && luego)) caja.querySelectorAll('.pedir button')[n].focus({ preventScroll: true });
      if (!si && dice) avisar(dice);
    } }, texto);
    const comentar = h('button', { type: 'button', 'aria-pressed': String(!!s.comentario), 'aria-expanded': String(!!(comentando || s.mitad || s.comentario)), onclick: async () => { comentando = true; await pintar('comentario-' + r.id); } }, 'Comentar');
    caja.replaceChildren(...[r.llega && dato('Llegó porque ' + r.llega), h('div', { className: 'pedir' },
      // Al quitarlo se conserva lo escrito, por si fue sin querer.
      boton('No me convence', no, { pedido: no ? null : 'menos', ...(!no && { mitad: null }) }, '', true),
      boton('Ya lo conocía', !!s.conocia, { conocia: !s.conocia }, 'Listo. Busco algo menos conocido, o algo nuevo de lo mismo.'),
      // Son una respuesta en sí. El comentario queda abierto por si hay algo que agregar.
      ...Object.entries(MITADES).map(([cual, texto]) => boton(texto, s.mitad === cual, s.mitad === cual ? { mitad: null } : { mitad: cual, pedido: null }, 'Anotado. Si quieres, cuenta por qué.')),
      comentar),
      ...(no ? [h('label', { htmlFor: 'no-' + r.id }, '¿Qué no te convence?'), escribible({ id: 'no-' + r.id, valor: s.porque, ayuda: 'El tema, cómo se ve, no sé…', guardar: porque => poner({ porque }) })] : []),
      ...(comentando || s.mitad || s.comentario ? [h('label', { htmlFor: 'comentario-' + r.id }, '¿Qué te pareció?'), escribible({ id: 'comentario-' + r.id, valor: s.comentario, ayuda: 'Qué sí, qué no, a qué te recuerda…', guardar: async comentario => { await poner({ comentario }); comentar.setAttribute('aria-pressed', String(!!comentario)); } })] : [])].filter(Boolean));
    if (enfocar) caja.querySelector('#' + enfocar).focus();
  };
  await pintar();
  return caja;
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
      const campo = escribible({ id: 'porque-' + r.id, valor: g.porque, ayuda: 'La luz, la voz, no sé…', guardar: async porque => {
        const ahora = await uno('gustos', r.id);
        if (ahora && !ahora.borrada) await anotar('gustos', { ...ahora, porque });
      } });
      nodos.push(h('label', { htmlFor: 'porque-' + r.id }, '¿Por qué?'), campo);
    }
    caja.replaceChildren(...nodos);
  };
  await pintar();
  return caja;
}

/** Lo que respondí a lo que rom contó con sus palabras. */
async function contado(d) {
  const c = d.cuentamelo, n = c && await uno('notas', c.de);
  return n && !n.borrada ? h('section', { className: 'papel respuesta-tuya' }, dato(`Me contaste de ${n.ref?.titulo || 'una lectura'}`), ...cuentoDe(c)) : null;
}

export async function verFeed(fecha) {
  const lista = await dias();
  if (!lista.length) return null;
  const n = Math.max(0, lista.findIndex(d => d.fecha === fecha));
  const d = lista[n], p = d.principal;
  const g = await uno('gustos', p.id);
  const ir = (p.cartas ? '#ver/' : '#leer/') + p.id;
  return [
    h('h1', { className: 'oculto' }, 'Feed del ' + fechaDia(d.fecha)),
    h('article', { className: 'principal' + (g && !g.borrada ? ' marcada' : '') + (p.imagen ? '' : ' sin-imagen ' + colorDe(p.cartel)) },
      h('a', { className: 'mirar', href: ir, tabIndex: -1, 'aria-hidden': 'true' }, await portada(p)),
      h('div', { className: 'encima' }, dato(`Nº ${lista.length - n}, ${fechaDia(d.fecha)}. ${p.autor}, ${p.anio}`), h('h2', {}, p.titulo), h('p', { className: 'entrada' }, p.entrada),
        h('a', { className: 'boton', href: ir }, p.cartas ? 'Empezar, 3 min' : `Leer, ${minutos(p)} min`))),
    n === 0 && await semana(d),
    n === 0 && await resumenNuevo(d, lista),
    await contado(d),
    ...await contestadas(d),
    await rutaDe(d),
    await alrededor(p),
    n === 0 && await duda(d),
    n === 0 && await invitacion(),
    ...await Promise.all(d.extras.map(async e => {
      const src = e.imagen && await urlDe('feed/img/' + e.imagen.archivo);
      return h('article', { className: 'extra' },
        !e.imagen ? h('a', { className: 'mirar', href: e.url, target: '_blank', rel: 'noopener' }, await portada(e)) : h('button', { type: 'button', className: 'mirar', 'aria-label': 'Ver completa: ' + e.imagen.pie, onclick: () => src && ver(src, e.imagen.pie, { de: e, archivo: e.imagen.archivo }) }, await portada(e)),
        h('div', { className: 'cedula' }, h('h2', {}, e.titulo), dato(`${e.autor}, ${e.anio}`), dato(e.medio), buscarla(e), e.fuera && dato('Fuera de tu zona'),
        h('details', {}, h('summary', {}, 'Qué es esto'), subrayable('p', {}, e.texto, e, 'feed/' + d.fecha), h('p', {}, enlace(e.url, e.enlace))),
        await gusto(e), await llegada(e)));
    })),
    // Una sola pregunta al día fuera de las tarjetas.
    !d.duda && (n === 0 && await vuelve(d) || repaso(d)),
    lista.length > 1 && h('section', { className: 'antes' }, dato('Otros días'), h('ul', {}, lista.filter(x => x !== d).map(x =>
      h('li', {}, h('a', { href: '#feed/' + x.fecha }, h('span', { className: 'dato' }, fechaDia(x.fecha)), x.principal.titulo))))),
  ];
}

export async function verLectura(id) {
  const d = (await dias()).find(x => x.principal.id === id);
  if (!d) return null;
  const p = d.principal;
  return [
    h('p', { className: 'volver' }, h('a', { href: '#feed/' + d.fecha }, 'Volver al feed')),
    h('article', { className: 'lectura' },
      p.imagen ? await imagen(p.imagen, 'ancha', p) : cartel(p.cartel, 'ancha'), buscarla(p),
      ficha(p), h('h1', {}, p.titulo), dato(p.medio),
      subrayable('p', { className: 'entrada' }, p.entrada, p, 'leer/' + p.id),
      ...(await Promise.all(p.lectura.map(async s => [
        h('h2', {}, s.titulo), s.imagen && await imagen(s.imagen, '', p), ...s.parrafos.map(t => subrayable('p', {}, t, p, 'leer/' + p.id))]))).flat(),
      h('aside', { className: 'papel' }, dato('Para probar'), subrayable('p', { className: 'frase' }, p.robar, p, 'leer/' + p.id)),
      await gusto(p), await llegada(p), await deRuta(d),
      h('section', { className: 'enlaces' }, dato('Para ver'), h('ul', {}, p.ver.map(v => h('li', {}, enlace(v.url, v.texto)))),
        dato('De dónde salió esto'), h('ul', {}, p.fuentes.map(v => h('li', {}, enlace(v.url, v.texto)))))),
  ];
}
