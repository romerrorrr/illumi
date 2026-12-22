// El cuaderno: una página de papel por día. Se pasan de lado y se escribe encima.
import { todos, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, conEnlaces, etiquetasDe, sinTildes, fechaDia } from './util.js';
import { abrirHoja, ETAPAS } from './hoja.js';
import { ver } from './feed.js';
import { foto } from './marcas.js';

const QUIETA = 30 * 24 * 3600 * 1000;
const etapaDe = n => n.etapa || 'semilla';
const mover = (n, etapa) => anotar('notas', { ...n, etapa, movida: new Date().toISOString() });
const diaDe = n => new Date(n.creada).toLocaleDateString('sv');
const notasVivas = async () => (await todos('notas')).filter(n => !n.borrada).sort((a, b) => a.creada.localeCompare(b.creada));
/** Cada imagen se apoya en un sitio distinto de la página, siempre el mismo para la misma imagen. */
const SITIOS = ['llena', 'derecha', 'izquierda'];
const sitio = s => SITIOS[[...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7) % 3];

async function entrada(n) {
  const pegado = (src, tipo, clave, marcas) => h('button', { type: 'button', className: `pegado ${tipo} ${tipo === 'dibujo' ? '' : sitio(clave)}`, 'aria-label': 'Ver completa', onclick: () => ver(src, n.texto, { marcas }) }, foto(src, '', marcas));
  const medios = await Promise.all((n.archivos || []).map(async a => {
    const src = await urlDe(a.ruta);
    if (!src) return dato('Bajando…');
    return a.tipo === 'video' ? h('div', { className: 'pegado llena' }, h('video', { src, controls: true, playsInline: true, preload: 'metadata' })) : pegado(src, a.tipo, a.ruta, a.marcas);
  }));
  const recorte = n.recorte?.imagen && await urlDe('feed/img/' + n.recorte.imagen);
  if (recorte) medios.unshift(pegado(recorte, 'foto', n.id, n.recorte.marcas));
  return h('article', { className: ['entrada-papel', n.recorte && 'recorte', medios.length === 1 && n.texto && n.texto.length <= 90 && 'al-lado'].filter(Boolean).join(' '), id: 'n' + n.id },
    medios,
    n.texto && h('p', { className: 'texto' }, conEnlaces(n.texto)),
    h('div', { className: 'pie' }, dato([etapaDe(n) !== 'semilla' && h('b', {}, etapaDe(n)[0].toUpperCase() + etapaDe(n).slice(1) + '. '), n.ref && (n.ref.ir ? ['De ', h('a', { href: n.ref.ir }, n.ref.titulo), '. '] : `De ${n.ref.titulo}. `), n.pendiente && 'Por subir.'].flat().filter(Boolean)),
      h('button', { type: 'button', className: 'lineal', onclick: () => abrirHoja({ nota: n }) }, 'Editar')));
}

/** La semilla que lleva más tiempo quieta, una a la vez. */
function dormida(notas) {
  const semillas = notas.filter(n => etapaDe(n) === 'semilla' && n.texto);
  const n = semillas.find(x => Date.now() - new Date(x.movida || x.editada || x.creada) > QUIETA);
  if (!n) return null;
  const otras = semillas.filter(x => x !== n);
  const otra = otras[Math.floor(Math.random() * otras.length)];
  return h('section', { className: 'dormida' }, dato('Lleva un mes quieta'),
    h('p', { className: 'texto' }, n.texto.length > 220 ? n.texto.slice(0, 220) + '…' : n.texto),
    h('div', { className: 'fila' },
      h('button', { type: 'button', className: 'boton', onclick: () => mover(n, 'prueba') }, 'Hacerla'),
      otra && h('button', { type: 'button', className: 'lineal', onclick: () => abrirHoja({ titulo: '¿Qué sale de juntarlas?', texto: `${n.texto}\n\n${otra.texto}\n\n` }) }, 'Mezclarla'),
      h('button', { type: 'button', className: 'lineal', onclick: () => mover(n, 'soltada') }, 'Soltarla')));
}

let abierto = null;
const alturas = new Map();
export async function verCuaderno(dia) {
  const notas = await notasVivas();
  const hoy = new Date().toLocaleDateString('sv');
  const porDia = Map.groupBy ? Map.groupBy(notas, diaDe) : notas.reduce((m, n) => m.set(diaDe(n), [...(m.get(diaDe(n)) || []), n]), new Map());
  const ds = [...new Set([...porDia.keys(), hoy])].sort();
  if (dia) abierto = dia.slice(0, 10);
  if (!ds.includes(abierto)) abierto = hoy;
  const paginas = await Promise.all(ds.map(async (d, i) => h('section', { className: 'pagina', 'aria-label': fechaDia(d), 'data-dia': d },
    h('div', { className: 'renglones' },
      h('div', { className: 'cabeza' }, h('h2', {}, fechaDia(d)), h('a', { href: '#indice' }, 'Buscar')),
      ...(await Promise.all((porDia.get(d) || []).map(entrada))),
      d === hoy && dormida(notas),
      d === hoy && h('button', { type: 'button', className: 'blanco', onclick: () => abrirHoja() }, porDia.get(d) ? 'Sigue aquí…' : 'Toca la página y escribe…'),
      h('p', { className: 'folio' }, String(i + 1))))));
  const libro = h('div', { className: 'libro', tabIndex: 0, 'aria-label': 'Páginas del cuaderno' }, paginas);
  libro.addEventListener('scroll', () => {
    if (girando) return;
    const ancho = paginas[0].offsetWidth;
    abierto = ds[Math.max(0, Math.min(ds.length - 1, Math.round((libro.scrollLeft + libro.clientWidth - paginas[0].offsetLeft) / ancho) - 1))];
  }, { passive: true });
  libro.addEventListener('scroll', x => { if (x.target.dataset?.dia) alturas.set(x.target.dataset.dia, x.target.scrollTop); }, { capture: true, passive: true });
  return [h('h1', { className: 'oculto' }, 'Cuaderno'), libro];
}

// Al girar el celular cambia el ancho de las páginas: vuelve a la que estaba abierta.
let girando = 0;
addEventListener('resize', () => {
  clearTimeout(girando);
  girando = setTimeout(() => { alAbrir(false); setTimeout(() => { girando = 0; }, 100); }, 200);
});

/** Deja el cuaderno en la página que estaba abierta. */
export function alAbrir(cambio) {
  const libro = document.querySelector('.libro');
  if (!libro) return;
  const p = libro.querySelector(`[data-dia="${abierto}"]`);
  libro.scrollTo({ left: p.offsetLeft + p.offsetWidth - libro.clientWidth, behavior: 'instant' });
  const [, nota] = location.hash.split('~');
  const e = cambio && nota && document.getElementById('n' + nota);
  if (e) e.scrollIntoView({ block: 'center', inline: 'nearest' });
  else p.scrollTop = cambio ? 0 : alturas.get(abierto) || 0;
}

const busca = { texto: '', etiqueta: '', etapa: '' };
export async function verIndice() {
  const notas = (await notasVivas()).reverse();
  const etiquetas = [...new Set(notas.flatMap(n => etiquetasDe(n.texto)))].sort();
  const etapas = [...ETAPAS, 'soltada'].filter(e => notas.some(n => etapaDe(n) === e));
  if (!etiquetas.includes(busca.etiqueta)) busca.etiqueta = '';
  if (!etapas.includes(busca.etapa)) busca.etapa = '';
  const lista = h('ul', { className: 'indice' }), chips = h('div', { className: 'chips' });
  const chip = (que, valor, texto) => h('button', { type: 'button', 'aria-pressed': String(busca[que] === valor), onclick: () => { busca[que] = busca[que] === valor ? '' : valor; filtrar(); } }, texto);
  const filtrar = () => {
    const q = sinTildes(busca.texto.trim());
    const ven = notas.filter(n => sinTildes(`${n.texto} ${n.ref?.titulo || ''}`).includes(q) && (!busca.etiqueta || etiquetasDe(n.texto).includes(busca.etiqueta))
      && (busca.etapa ? etapaDe(n) === busca.etapa : etapaDe(n) !== 'soltada'));
    lista.replaceChildren(...(ven.length ? ven.map(n => h('li', {}, h('a', { href: `#cuaderno/${diaDe(n)}~${n.id}` }, h('span', { className: 'dato' }, fechaDia(diaDe(n))), h('strong', {}, n.texto.slice(0, 110) || 'Una imagen')))) : [h('li', {}, 'Nada con esas palabras.')]));
    chips.replaceChildren(...etapas.map(e => chip('etapa', e, `${{ semilla: 'Semillas', prueba: 'Pruebas', obra: 'Obras', soltada: 'Soltadas' }[e]} ${notas.filter(n => etapaDe(n) === e).length}`)), ...etiquetas.map(t => chip('etiqueta', t, t)));
  };
  filtrar();
  return [h('p', { className: 'volver' }, h('a', { href: '#cuaderno' }, 'Volver a la página')), h('h1', { className: 'oculto' }, 'Buscar en el cuaderno'),
    h('input', { type: 'search', value: busca.texto, placeholder: 'Buscar', 'aria-label': 'Buscar en el cuaderno', oninput: e => { busca.texto = e.target.value; filtrar(); } }), chips, lista];
}
