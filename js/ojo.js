// Imágenes para conocer el ojo de rom, por pasadas: se muestra la última. Se pueden dejar a la mitad y seguir otro día.
import { todos, uno, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato } from './util.js';

const serie = async () => (await todos('ojo')).sort((a, b) => b.id.localeCompare(a.id))[0];
const vistas = async () => new Map((await todos('senales')).filter(s => s.ojo).map(s => [s.id, s]));

/** En el feed, mientras falten imágenes por mirar. */
export async function invitacion() {
  const s = await serie();
  if (!s) return null;
  const ya = await vistas(), faltan = s.imagenes.filter(i => !ya.has('ojo-' + i.id));
  if (!faltan.length) return null;
  const srcs = (await Promise.all(faltan.slice(0, 3).map(i => urlDe('ojo/img/' + i.archivo)))).filter(Boolean);
  if (!srcs.length) return null;
  return h('section', { className: 'invita' },
    h('a', { href: '#ojo', className: 'trio', tabIndex: -1, 'aria-hidden': 'true' }, srcs.map(src => h('img', { src, alt: '' }))),
    h('div', { className: 'cedula' }, h('h2', {}, s.titulo || `${s.imagenes.length} imágenes para conocer tu ojo`),
      dato(ya.size ? `Te faltan ${faltan.length}.` : s.texto || 'Dices cuáles te llaman y con eso escojo mejor. Unos 5 minutos.'),
      h('a', { className: 'boton', href: '#ojo' }, ya.size ? 'Seguir' : 'Empezar')));
}

export async function verOjo() {
  const s = await serie();
  if (!s) return null;
  const caja = h('section', { className: 'ojo' });
  const ya = await vistas(), total = s.imagenes.length;
  let n = s.imagenes.findIndex(i => !ya.has('ojo-' + i.id));
  const guardarPorque = async () => {
    const campo = caja.querySelector('textarea'), i = s.imagenes[n];
    if (!campo || !i) return '';
    return campo.value.trim();
  };
  const pintar = async () => {
    if (n < 0 || n >= total) {
      const mias = new Set(s.imagenes.map(i => 'ojo-' + i.id)), si = [...(await vistas()).values()].filter(x => x.reaccion === 'si' && mias.has(x.id));
      const fotos = await Promise.all(si.map(async x => { const i = s.imagenes.find(y => 'ojo-' + y.id === x.id); return i && { i, src: await urlDe('ojo/img/' + i.archivo) }; }));
      caja.replaceChildren(h('h1', {}, si.length ? `Te llamaron ${si.length} de ${total}` : 'Ninguna te llamó'),
        h('p', {}, si.length ? 'Míralas juntas. Lo que se repite entre ellas es una pista de tu estética.' : 'También sirve: ya sé por dónde no ir.'),
        h('div', { className: 'juntas' }, fotos.filter(x => x?.src).map(x => h('img', { src: x.src, alt: x.i.pie }))),
        h('p', {}, h('a', { className: 'boton', href: '#feed' }, 'Volver al feed')));
      return scrollTo(0, 0);
    }
    const i = s.imagenes[n], antes = await uno('senales', 'ojo-' + i.id), src = await urlDe('ojo/img/' + i.archivo);
    const responder = reaccion => async () => {
      await anotar('senales', { ...antes, id: 'ojo-' + i.id, ojo: true, reaccion, porque: await guardarPorque(), rasgos: i.rasgos, ...(i.hipotesis && { hipotesis: i.hipotesis }), cuando: new Date().toISOString() });
      n++; await pintar();
      caja.querySelector('h1,.dato')?.scrollIntoView({ block: 'nearest' });
    };
    const dice = dato(), decir = () => { dice.textContent = campo.value.trim() === (antes?.porque || '') ? (antes?.porque ? 'Guardado' : '') : 'Se guarda cuando toques una respuesta.'; };
    const campo = h('textarea', { id: 'porque-ojo', rows: 1, value: antes?.porque || '', placeholder: 'El color, la soledad, no sé…', oninput: () => decir() });
    decir();
    caja.replaceChildren(
      h('div', { className: 'fila separada' }, dato(h('b', {}, String(n + 1)), ` de ${total}`),
        h('span', { className: 'fila' }, n > 0 && h('button', { type: 'button', className: 'lineal', onclick: () => { n--; pintar(); } }, 'Anterior'), h('a', { href: '#feed', className: 'salir' }, 'Seguir después'))),
      h('div', { className: 'cuadro' + (i.idea ? ' corto' : '') }, src ? h('img', { src, alt: i.pie }) : dato('Esta imagen todavía está bajando.')),
      i.idea && h('div', { className: 'de-que' }, dato(i.pie), h('p', {}, i.idea)),
      h('div', { className: 'responde' },
        h('button', { type: 'button', className: 'boton', 'aria-pressed': String(antes?.reaccion === 'no'), onclick: responder('no') }, 'No es para mí'),
        h('button', { type: 'button', className: 'boton si', 'aria-pressed': String(antes?.reaccion === 'si'), onclick: responder('si') }, 'Me llama'),
        i.idea && h('button', { type: 'button', className: 'lineal', 'aria-pressed': String(antes?.reaccion === 'idea'), onclick: responder('idea') }, 'La idea sí, cómo se ve no')),
      h('label', { htmlFor: campo.id }, '¿Por qué? Solo si quieres'), campo, dice,
      h('details', {}, h('summary', {}, i.idea ? 'De dónde salió' : 'Qué es'), !i.idea && h('p', {}, i.pie), h('p', { className: 'nota' }, i.credito, '. ', h('a', { href: i.pagina, target: '_blank', rel: 'noopener noreferrer' }, i.idea ? 'Verlo completo' : 'De dónde salió'))));
    const sigue = s.imagenes[n + 1];
    if (sigue) urlDe('ojo/img/' + sigue.archivo).then(u => { if (u) new Image().src = u; });
  };
  await pintar();
  return [caja];
}
