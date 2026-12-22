// El cuaderno: una página de papel por día. Se pasan de lado y se escribe encima.
import { todos, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, mono, conEnlaces, etiquetasDe, sinTildes, fechaDia } from './util.js';
import { abrirHoja, ETAPAS } from './hoja.js';
import { ver } from './feed.js';

const QUIETA = 30 * 24 * 3600 * 1000;
const etapaDe = n => n.etapa || 'semilla';
const mover = (n, etapa) => anotar('notas', { ...n, etapa, movida: new Date().toISOString() });
const diaDe = n => new Date(n.creada).toLocaleDateString('sv');
const notasVivas = async () => (await todos('notas')).filter(n => !n.borrada).sort((a, b) => a.creada.localeCompare(b.creada));
/** Un giro pequeño, siempre el mismo para la misma cosa. */
const giro = s => ([...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7) % 9 - 4) * 0.55;

async function entrada(n) {
  const pegado = (src, tipo, clave) => h('button', { type: 'button', className: 'pegado ' + tipo, style: `--giro:${giro(clave)}deg`, 'aria-label': 'Ver completa', onclick: () => ver(src, n.texto) }, h('img', { src, alt: '' }));
  const medios = await Promise.all((n.archivos || []).map(async a => {
    const src = await urlDe(a.ruta);
    if (!src) return mono('Bajando…');
    return a.tipo === 'video' ? h('div', { className: 'pegado', style: `--giro:${giro(a.ruta)}deg` }, h('video', { src, controls: true, playsInline: true, preload: 'metadata' })) : pegado(src, a.tipo, a.ruta);
  }));
  const recorte = n.recorte?.imagen && await urlDe('feed/img/' + n.recorte.imagen);
  if (recorte) medios.unshift(pegado(recorte, 'foto', n.id));
  return h('article', { className: n.recorte ? 'entrada-papel recorte' : 'entrada-papel', id: 'n' + n.id },
    medios,
    n.texto && h('p', { className: n.recorte ? 'texto' : 'texto mano', style: n.recorte && `--giro:${giro(n.id) / 3}deg` }, conEnlaces(n.texto)),
    h('div', { className: 'pie' }, mono([n.ref && 'De ' + n.ref.titulo, n.pendiente && 'por subir'].filter(Boolean).join(', ')),
      etapaDe(n) !== 'semilla' && h('span', { className: 'sello' }, etapaDe(n)),
      h('button', { type: 'button', className: 'lineal', onclick: () => abrirHoja({ nota: n }) }, 'Editar')));
}

/** La semilla que lleva más tiempo quieta, una a la vez. */
function dormida(notas) {
  const semillas = notas.filter(n => etapaDe(n) === 'semilla' && n.texto);
  const n = semillas.find(x => Date.now() - new Date(x.movida || x.editada || x.creada) > QUIETA);
  if (!n) return null;
  const otras = semillas.filter(x => x !== n);
  const otra = otras[Math.floor(Math.random() * otras.length)];
  return h('section', { className: 'dormida' }, mono('Lleva un mes quieta'),
    h('p', { className: 'texto mano' }, n.texto.length > 220 ? n.texto.slice(0, 220) + '…' : n.texto),
    h('div', { className: 'fila' },
      h('button', { type: 'button', className: 'boton', onclick: () => mover(n, 'prueba') }, 'Hacerla'),
      otra && h('button', { type: 'button', className: 'lineal', onclick: () => abrirHoja({ titulo: '¿Qué sale de juntarlas?', texto: `${n.texto}\n\n${otra.texto}\n\n` }) }, 'Mezclarla'),
      h('button', { type: 'button', className: 'lineal', onclick: () => mover(n, 'soltada') }, 'Soltarla')));
}

let abierto = null;
export async function verCuaderno(dia) {
  const notas = await notasVivas();
  const hoy = new Date().toLocaleDateString('sv');
  const porDia = Map.groupBy ? Map.groupBy(notas, diaDe) : notas.reduce((m, n) => m.set(diaDe(n), [...(m.get(diaDe(n)) || []), n]), new Map());
  const ds = [...new Set([...porDia.keys(), hoy])].sort();
  if (dia) abierto = dia.slice(0, 10);
  if (!ds.includes(abierto)) abierto = hoy;
  const paginas = await Promise.all(ds.map(async (d, i) => h('section', { className: 'pagina', 'aria-label': fechaDia(d), 'data-dia': d },
    h('div', { className: 'renglones' },
      h('div', { className: 'cabeza' }, h('h2', { className: 'mano' }, fechaDia(d)), h('a', { href: '#indice' }, 'Buscar')),
      ...(await Promise.all((porDia.get(d) || []).map(entrada))),
      d === hoy && dormida(notas),
      d === hoy && h('button', { type: 'button', className: 'blanco mano', onclick: () => abrirHoja() }, porDia.get(d) ? 'Sigue aquí…' : 'Toca la página y escribe…'),
      h('p', { className: 'folio' }, String(i + 1))))));
  const libro = h('div', { className: 'libro', tabIndex: 0, 'aria-label': 'Páginas del cuaderno' }, paginas);
  libro.addEventListener('scroll', () => { const p = libro.children[Math.round(libro.scrollLeft / libro.clientWidth)]; if (p) abierto = p.dataset.dia; }, { passive: true });
  return [h('h1', { className: 'oculto' }, 'Cuaderno'), libro];
}

/** Deja el cuaderno en la página que estaba abierta. */
let alturas = new Map();
export function alAbrir(cambio) {
  const libro = document.querySelector('.libro');
  if (!libro) return;
  const p = libro.querySelector(`[data-dia="${abierto}"]`);
  libro.scrollTo({ left: p.offsetLeft, behavior: 'instant' });
  const [, nota] = location.hash.split('~');
  const e = cambio && nota && document.getElementById('n' + nota);
  if (e) e.scrollIntoView({ block: 'center', inline: 'nearest' });
  else p.scrollTop = cambio ? 0 : alturas.get(abierto) || 0;
  libro.addEventListener('scroll', x => { if (x.target.dataset?.dia) alturas.set(x.target.dataset.dia, x.target.scrollTop); }, { capture: true, passive: true });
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
    lista.replaceChildren(...(ven.length ? ven.map(n => h('li', {}, h('a', { href: `#cuaderno/${diaDe(n)}~${n.id}` }, h('span', { className: 'mono' }, fechaDia(diaDe(n))), h('span', { className: 'mano' }, n.texto.slice(0, 110) || 'Una imagen')))) : [h('li', {}, 'Nada con esas palabras.')]));
    chips.replaceChildren(...etapas.map(e => chip('etapa', e, `${{ semilla: 'Semillas', prueba: 'Pruebas', obra: 'Obras', soltada: 'Soltadas' }[e]} ${notas.filter(n => etapaDe(n) === e).length}`)), ...etiquetas.map(t => chip('etiqueta', t, t)));
  };
  filtrar();
  return [h('p', { className: 'volver' }, h('a', { href: '#cuaderno' }, 'Volver a la página')), h('h1', { className: 'oculto' }, 'Buscar en el cuaderno'),
    h('input', { type: 'search', value: busca.texto, placeholder: 'Buscar', 'aria-label': 'Buscar en el cuaderno', oninput: e => { busca.texto = e.target.value; filtrar(); } }), chips, lista];
}
