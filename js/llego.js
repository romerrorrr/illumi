// El Historial: cada referente que se ha mostrado, semana por semana, con lo que rom dijo de él y el resumen de la semana.
import { cartelito } from './cartel.js';
import { MITADES } from './feed.js';
import { todos, urlDe } from './almacen.js';
import { h, dato, fechaDia } from './util.js';

/** El lunes de la semana de una fecha AAAA-MM-DD. */
export function lunesDe(fecha) {
  const d = new Date(fecha + 'T12:00');
  d.setDate(d.getDate() - (d.getDay() + 6) % 7);
  return d.toLocaleDateString('sv');
}

const parrafos = s => [].concat(s.texto).map(t => h('p', {}, t));
export const resumen = s => h('section', { className: 'papel respuesta-tuya' }, dato('Tu semana'), h('h3', {}, s.titulo), ...parrafos(s),
  s.decir && h('div', {}, dato('Así podrías decirlo'), h('p', { className: 'frase' }, s.decir)),
  h('div', {}, dato('Lo que cambia'), h('p', {}, s.cambia)));

/** En el primer feed de la semana, el resumen de la anterior. */
export async function resumenNuevo(d, lista) {
  const lunes = lunesDe(d.fecha), antes = new Date(lunes + 'T12:00');
  antes.setDate(antes.getDate() - 7);
  if (lista.some(x => x.fecha >= lunes && x.fecha < d.fecha)) return null;
  const s = (await todos('semanas')).find(x => x.id === antes.toLocaleDateString('sv'));
  return s ? h('section', { className: 'papel respuesta-tuya' }, dato('Tu semana pasada'), h('h2', {}, s.titulo), h('p', {}, s.cambia), h('p', {}, h('a', { href: '#pared/llego' }, 'Ver la semana completa'))) : null;
}

/** Prepara todo una vez y devuelve cómo pintarlo según lo que se busca. */
export async function verLlego(lista, claves) {
  const vivos = async t => new Map((await todos(t)).filter(x => !x.borrada).map(x => [x.id, x]));
  const [gustos, senales, semanas] = await Promise.all(['gustos', 'senales', 'semanas'].map(vivos));
  const ojo = (await todos('ojo')).flatMap(o => o.imagenes);
  const src = new Map(await Promise.all([...lista.flatMap(d => [d.principal, ...d.extras]).filter(r => r.imagen).map(r => 'feed/img/' + r.imagen.archivo), ...ojo.map(i => 'ojo/img/' + i.archivo)].map(async r => [r, await urlDe(r)])));

  const opinion = id => {
    const g = gustos.get(id), s = senales.get(id) || {};
    return { marcas: [g && 'Me gusta', s.pedido === 'menos' && 'No me convence', MITADES[s.mitad], s.conocia && 'Ya lo conocía', s.comentario && 'Lo comentaste'].filter(Boolean).join('. '),
      texto: [g?.porque, s.pedido === 'menos' && s.porque, s.comentario].filter(Boolean).join('\n') };
  };
  const imagen = (ruta, alt) => src.get(ruta) && h('img', { src: src.get(ruta), alt, loading: 'lazy' });
  const pieza = ({ r, d, o }) => h('a', { className: 'llegado', href: r === d.principal ? (r.cartas ? '#ver/' : '#leer/') + r.id : '#feed/' + d.fecha },
    r.imagen ? h('span', { className: 'cuadrito' }, imagen('feed/img/' + r.imagen.archivo, '')) : h('span', { className: 'cuadrito' }, cartelito(r.cartel)),
    h('span', { className: 'dice' }, h('strong', {}, r.titulo), h('span', { className: 'dato' }, `${r.autor}. ${fechaDia(d.fecha)}`), o.marcas && h('span', { className: 'dato marcas' }, o.marcas), o.texto && h('span', { className: 'apunte' }, o.texto)));

  return (cabe, buscando) => {
    const nodos = [], ids = [...new Set([...lista.map(d => lunesDe(d.fecha)), ...semanas.keys()])].sort().reverse();
    for (const lunes of ids) {
      const s = semanas.get(lunes), dice = s && cabe(s.titulo, ...[].concat(s.texto), s.decir, s.cambia);
      const piezas = lista.filter(d => lunesDe(d.fecha) === lunes).flatMap(d => [d.principal, ...d.extras].map(r => ({ r, d, o: opinion(r.id) }))).filter(x => cabe(claves.get(x.r.id), x.o.marcas, x.o.texto));
      if (!dice && !piezas.length) continue;
      nodos.push(h('section', {}, h('h2', {}, `Semana del ${fechaDia(lunes).replace(/^\S+ /, '')}`), dice && resumen(s), ...piezas.map(pieza)));
    }
    const vistas = ojo.map(i => ({ i, s: senales.get('ojo-' + i.id) })).filter(({ i, s }) => s && cabe(i.pie, i.idea, i.rasgos.join(' '), s.porque));
    if (vistas.length) nodos.push(h('details', { open: buscando }, h('summary', {}, `Las imágenes para conocer tu ojo (${vistas.length})`), ...vistas.map(({ i, s }) =>
      h('div', { className: 'llegado' }, h('span', { className: 'cuadrito' }, imagen('ojo/img/' + i.archivo, '')), h('span', { className: 'dice' }, h('strong', {}, i.pie), h('span', { className: 'dato marcas' }, s.reaccion === 'si' ? 'Te llamó' : s.reaccion === 'idea' ? MITADES.idea : 'No era para ti'), s.porque && h('span', { className: 'apunte' }, s.porque))))));
    return nodos.length ? nodos : [h('p', { className: 'vacio' }, 'Nada con esas palabras.')];
  };
}
