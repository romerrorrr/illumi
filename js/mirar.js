// El segundo feed: un muro de imágenes escogidas solo por cómo se ven. Se mira; si algo gusta o no, se dice con un toque.
import { todos, uno, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, fechaDia } from './util.js';
import { festeja, niega } from './fantasma.js';

const hoy = () => new Date().toLocaleDateString('sv');
const senal = i => 'mirar-' + i.id;
/** Sin título conocido, el nombre es el de quien la hizo. */
export const nombre = i => i.titulo || i.autor;
export const pie = i => `${[i.titulo && i.autor, i.anio].filter(Boolean).join(', ')}${i.titulo || i.anio ? '. ' : ''}${i.medio}`;
const completo = i => i.titulo ? `${i.titulo}, ${i.autor}` : i.autor;

/** Los grupos que ya llegaron, del más nuevo al más viejo. */
export const grupos = async () => (await todos('mirar')).filter(g => g.id <= hoy()).sort((a, b) => b.id.localeCompare(a.id));
const respuestas = async () => new Map((await todos('senales')).filter(s => s.mirar && !s.borrada).map(s => [s.id, s.reaccion]));

async function responder(i, reaccion) {
  const id = senal(i), antes = await uno('senales', id);
  // Sin respuesta otra vez: se quita, como si no hubiera tocado nada.
  await anotar('senales', { ...antes, id, borrada: reaccion ? undefined : true, mirar: true, reaccion, titulo: nombre(i), autor: i.autor, rasgos: i.rasgos, cuando: new Date().toISOString() });
}

/** Filas que llenan el ancho sin recortar nada. En vertical, lo ancho va solo y lo alto se junta. */
function filas(lista) {
  const ar = i => i.ancho / i.alto, r = [], angosto = innerWidth < 600;
  let fila = [], suma = 0;
  for (const i of lista) {
    if (angosto && ar(i) >= 1.6) { r.push([i]); continue; }
    fila.push(i); suma += ar(i); if (suma >= total()) { r.push(fila); fila = []; suma = 0; }
  }
  if (fila.length) r.push(fila);
  return r;
}

const mirador = document.querySelector('#mirador');
/** Una por una, a toda la pantalla. Se pasa con el dedo o con las flechas. */
async function abrir(lista, desde) {
  const dijo = await respuestas(), rollo = h('div', { className: 'rollo', tabIndex: -1 });
  rollo.append(...lista.map(({ i, src }) => {
    const like = h('button', { type: 'button', className: 'like' }, h('span', { className: 'chispa', 'aria-hidden': 'true' }), 'Me gusta'), no = h('button', { type: 'button' }, 'No'), dice = h('p', { className: 'dato', role: 'status' });
    let va = dijo.get(senal(i)) || null;
    const pintar = () => {
      like.setAttribute('aria-pressed', String(va === 'si'));
      no.setAttribute('aria-pressed', String(va === 'no'));
      dice.textContent = va === 'si' ? 'Queda en tu Archivo' : va === 'no' ? 'Sale del muro' : '';
    };
    for (const [b, cual] of [[like, 'si'], [no, 'no']]) b.onclick = async () => { va = va === cual ? null : cual; pintar(); if (va) setTimeout(va === 'si' ? festeja : niega, 200); await responder(i, va); };
    pintar();
    return h('article', {}, h('img', { src, alt: completo(i), decoding: 'async' }),
      h('div', { className: 'cedula' }, h('h2', {}, h('a', { href: i.url, target: '_blank', rel: 'noopener noreferrer' }, nombre(i))), dato(pie(i)), h('div', { className: 'respuestas' }, like, no, dice)));
  }));
  const paso = () => rollo.children[1] ? rollo.children[1].offsetLeft - rollo.children[0].offsetLeft : 1;
  const pasar = n => rollo.scrollBy({ left: n * paso(), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth' });
  mirador.replaceChildren(rollo,
    h('button', { type: 'button', className: 'pasa antes-de', 'aria-label': 'Anterior', onclick: () => pasar(-1) }, '←'),
    h('button', { type: 'button', className: 'pasa sigue', 'aria-label': 'Siguiente', onclick: () => pasar(1) }, '→'),
    h('button', { type: 'button', className: 'cerrar', onclick: () => mirador.close() }, 'Cerrar'));
  mirador.onkeydown = e => { const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (n) { e.preventDefault(); pasar(n); } };
  mirador.showModal();
  const donde = n => { rollo.scrollLeft = n * paso(); };
  donde(desde);
  // Si se gira el celular, sigue en la misma.
  let cual = desde;
  rollo.onscroll = () => { if (!girando) cual = Math.round(rollo.scrollLeft / paso()); };
  let girando = 0;
  const girar = () => { clearTimeout(girando); girando = setTimeout(() => { donde(cual); girando = 0; }, 120); };
  addEventListener('resize', girar);
  mirador.onclose = () => { removeEventListener('resize', girar); mirador.replaceChildren(); colgar(); };
}

const total = () => innerWidth < 600 ? 1.3 : innerWidth < 900 ? 2.6 : 3.4;
const sumar = f => f.reduce((s, i) => s + i.ancho / i.alto, 0);

/** Pone las imágenes en el muro. Lo que ya dijo que no, no sale. */
async function colgar(muro = document.querySelector('.para-mirar')) {
  if (!muro) return;
  const dijo = await respuestas();
  const gs = (await Promise.all((await grupos()).map(async g => ({ id: g.id, lista: (await Promise.all(g.imagenes.map(async i => ({ i, src: await urlDe('mirar/img/' + i.archivo) })))).filter(x => x.src && dijo.get(senal(x.i)) !== 'no') })))).filter(g => g.lista.length);
  const todas = gs.flatMap(g => g.lista), donde = new Map(todas.map((x, n) => [x.i, n]));
  const cuadro = i => {
    const si = dijo.get(senal(i)) === 'si', n = donde.get(i);
    return h('button', { type: 'button', style: `flex:${(i.ancho / i.alto).toFixed(4)} 1 0;aspect-ratio:${i.ancho}/${i.alto}`, 'aria-label': `${completo(i)}${si ? '. Te gusta' : ''}`, onclick: () => abrir(todas, n) },
      h('img', { src: todas[n].src, alt: '', loading: 'lazy', decoding: 'async' }), si && h('span', { className: 'chispa', 'aria-hidden': 'true' }));
  };
  // Una fila que no alcanza a llenar el ancho no se estira: queda del tamaño de las demás.
  const tramo = f => { const parte = Math.min(1, sumar(f) / total()); return h('div', { className: 'tramo', style: parte < .8 ? `width:${Math.round(100 * parte)}%` : '' }, f.map(cuadro)); };
  muro.replaceChildren(...(gs.length ? gs.flatMap(g => [h('h2', { className: 'dato' }, fechaDia(g.id)), ...filas(g.lista.map(x => x.i)).map(tramo)]) : [h('p', { className: 'vacio' }, 'Las imágenes están bajando.')]));
}

let reloj;
addEventListener('resize', () => { clearTimeout(reloj); reloj = setTimeout(() => { if (!mirador.open) colgar(); }, 200); });

export async function verMirar() {
  const muro = h('div', { className: 'para-mirar' });
  await colgar(muro);
  return [h('h1', { className: 'oculto' }, 'Para mirar'), muro];
}
