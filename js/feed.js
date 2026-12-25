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
import { aMesa } from './mesas.js';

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
export const MITADES = { idea: 'La idea sí, cómo se ve no', forma: 'Cómo se ve sí, la idea no', medias: 'A medias' };

/** Qué dice de una pieza: una sola respuesta, un solo sitio para escribir y a dónde llevarla. Todo es opcional. */
export async function opinar(r) {
  const leer = async () => {
    const g = await uno('gustos', r.id), s = await uno('senales', r.id) || {}, si = !!g && !g.borrada;
    const dice = si ? 'si' : s.pedido === 'menos' ? 'no' : s.mitad ? 'medias' : null;
    // Lo de antes podía estar repartido entre el porqué y el comentario: se junta sin perder nada.
    return { g, s, si, dice, texto: [...new Set([si && g.porque, dice === 'no' && s.porque, s.comentario].filter(Boolean))].join('\n') };
  };
  let fila = Promise.resolve();
  // Uno detrás de otro: así un toque no borra lo que se estaba escribiendo.
  const cambiar = que => fila = fila.then(async () => {
    const antes = await leer(), { dice, texto, mitad = antes.s.mitad, ...mas } = { dice: antes.dice, texto: antes.texto, ...que(antes) };
    const cuando = new Date().toISOString(), si = dice === 'si';
    // El porqué de un "Me gusta" vive con él. Si cambia de respuesta, lo escrito se va con ella.
    if (si) await anotar('gustos', { id: r.id, titulo: r.titulo, autor: r.autor, etiquetas: r.etiquetas, ...antes.g, borrada: undefined, cuando: antes.si ? antes.g.cuando : cuando, porque: texto });
    else if (antes.si) await anotar('gustos', { ...antes.g, borrada: true });
    const s = { pedido: dice === 'no' ? 'menos' : null, mitad: dice === 'medias' ? mitad || 'medias' : null, porque: dice === 'no' ? texto : null, comentario: si || dice === 'no' ? null : texto || null, ...mas };
    if (Object.entries(s).some(([k, v]) => (antes.s[k] ?? null) !== v)) await anotar('senales', { ...antes.s, id: r.id, titulo: r.titulo, cuando, ...s });
  });

  const inicio = await leer();
  let visto = inicio.texto;
  const campo = escribible({ id: 'dice-' + r.id, valor: inicio.texto, nombre: 'Qué te dejó', guardar: texto => cambiar(a => {
    // Si mientras tanto llegó algo escrito en otro celular, quedan los dos.
    visto = a.texto && a.texto !== visto && a.texto !== texto ? a.texto + '\n' + texto : texto;
    return { texto: visto };
  }) });
  const escribir = campo.querySelector('textarea');
  const respuesta = (cual, ...dentro) => h('button', { type: 'button', className: cual === 'si' ? 'like' : '', onclick: async () => {
    await cambiar(a => ({ dice: a.dice === cual ? null : cual, mitad: null }));
    if ((await pintar()).dice === cual && cual !== 'medias') escribir.focus();
  } }, ...dentro);
  const botones = { si: respuesta('si', h('span', { className: 'chispa', 'aria-hidden': 'true' }), 'Me gusta'), medias: respuesta('medias', 'A medias'), no: respuesta('no', 'No me convence') };
  const mitades = Object.fromEntries(['idea', 'forma'].map(cual => [cual, h('button', { type: 'button', onclick: async () => {
    await cambiar(a => ({ dice: 'medias', mitad: a.s.mitad === cual ? 'medias' : cual }));
    pintar();
  } }, MITADES[cual])]));
  const partes = h('div', { className: 'mitades' }, Object.values(mitades));
  const conocia = h('button', { type: 'button', onclick: async () => {
    await cambiar(a => ({ conocia: !a.s.conocia }));
    if ((await pintar()).s.conocia) avisar('Listo. Busco algo menos conocido, o algo nuevo de lo mismo.');
  } }, 'Ya lo conocía');
  const pintar = async () => {
    const a = await leer();
    for (const [cual, b] of Object.entries(botones)) b.setAttribute('aria-pressed', String(a.dice === cual));
    for (const [cual, b] of Object.entries(mitades)) b.setAttribute('aria-pressed', String(a.s.mitad === cual));
    conocia.setAttribute('aria-pressed', String(!!a.s.conocia));
    partes.hidden = a.dice !== 'medias';
    escribir.placeholder = { si: '¿Por qué? La luz, la voz, no sé…', no: '¿Qué no te convence?', medias: '¿Qué sí y qué no?' }[a.dice] || 'Escribe algo, si quieres…';
    return a;
  };
  await pintar();
  return h('div', { className: 'opinar' }, r.llega && dato('Llegó porque ' + r.llega), h('div', { className: 'respuestas', role: 'group', 'aria-label': '¿Qué te pareció?' }, Object.values(botones)), partes, campo,
    h('div', { className: 'respuestas' }, h('button', { type: 'button', className: 'lineal', onclick: () => usar(r) }, 'Usar en un proyecto'), conocia));
}

/** Lo que se lleva para algo propio: queda en el cuaderno y, con la imagen, en la mesa del proyecto que escoja. */
function usar(r) {
  const img = r.imagen, ref = { id: r.id, titulo: r.titulo };
  abrirHoja({ ref, titulo: `¿Qué usarías de ${r.titulo}?`, extra: img && { recorte: { imagen: img.archivo } }, alGuardar: nota => {
    const f = img && img.alto / img.ancho, alto = img ? Math.round(260 * f) : 0;
    aMesa([img && { tipo: 'foto', ruta: 'feed/img/' + img.archivo, w: 260, f, alto, texto: r.titulo, ref },
      nota.texto && { tipo: 'nota', texto: nota.texto, papel: 'blanco', t: 18, w: 260, alto: 60 + Math.ceil(nota.texto.length / 26) * 25, x: img ? 284 : 0, ref }].filter(Boolean));
  } });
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
      h('div', { className: 'encima' }, dato(`Nº ${lista.length - n}, ${fechaDia(d.fecha)}. ${p.autor}, ${p.anio}`), h('h2', { className: p.titulo.length > 22 ? 'largo' : '' }, p.titulo), h('p', { className: 'entrada' }, p.entrada),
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
        await opinar(e)));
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
      await opinar(p), await deRuta(d),
      h('section', { className: 'enlaces' }, dato('Para ver'), h('ul', {}, p.ver.map(v => h('li', {}, enlace(v.url, v.texto)))),
        dato('De dónde salió esto'), h('ul', {}, p.fuentes.map(v => h('li', {}, enlace(v.url, v.texto)))))),
  ];
}
