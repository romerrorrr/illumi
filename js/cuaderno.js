import { todos, urlDe } from './almacen.js';
import { h, mono, conEnlaces, etiquetasDe, sinTildes, fechaNota } from './util.js';
import { anotar } from './sincro.js';
import { abrirHoja } from './hoja.js';

// Una idea nace semilla, se vuelve prueba y termina en obra. También se puede soltar.
const ETAPAS = ['semilla', 'prueba', 'obra'];
const QUIETA = 30 * 24 * 3600 * 1000;
const etapaDe = n => n.etapa || 'semilla';
const mover = (n, etapa) => anotar('notas', { ...n, etapa, movida: new Date().toISOString() });

const busca = { texto: '', etiqueta: '', etapa: '' };

async function tarjeta(n) {
  const medios = await Promise.all((n.archivos || []).map(async a => {
    const src = await urlDe(a.ruta);
    if (!src) return mono('Bajando…');
    return a.tipo === 'video' ? h('video', { src, controls: true, playsInline: true, preload: 'metadata' }) : h('img', { src, alt: 'Foto de la nota' });
  }));
  return h('li', {}, medios.length > 0 && h('div', { className: 'medios' }, medios),
    n.texto && h('p', { className: 'texto' }, conEnlaces(n.texto)),
    n.ref && h('p', { className: 'nota' }, 'De ' + n.ref.titulo),
    h('div', { className: 'etapas', role: 'group', 'aria-label': 'Etapa de la idea' }, ETAPAS.map(e =>
      h('button', { type: 'button', 'aria-pressed': String(etapaDe(n) === e), onclick: () => mover(n, e) }, e))),
    h('div', { className: 'fila separada' }, mono(fechaNota(n.creada) + (n.pendiente ? ', por subir' : '')),
      h('button', { type: 'button', className: 'lineal', onclick: () => abrirHoja({ nota: n }) }, 'Editar')));
}

/** La semilla que lleva más tiempo quieta, una a la vez. */
function dormida(notas) {
  const semillas = notas.filter(n => etapaDe(n) === 'semilla' && n.texto);
  const n = semillas.filter(x => Date.now() - new Date(x.movida || x.editada || x.creada) > QUIETA).at(-1);
  if (!n) return null;
  const otras = semillas.filter(x => x !== n);
  const otra = otras[Math.floor(Math.random() * otras.length)];
  return h('section', { className: 'papel dormida' }, h('p', { className: 'riso' }, 'Lleva un mes quieta'),
    h('p', { className: 'texto' }, n.texto.length > 220 ? n.texto.slice(0, 220) + '…' : n.texto),
    h('div', { className: 'fila' },
      h('button', { type: 'button', className: 'boton', onclick: () => mover(n, 'prueba') }, 'Hacerla'),
      otra && h('button', { type: 'button', className: 'lineal', onclick: () => abrirHoja({ titulo: '¿Qué sale de juntarlas?', texto: `${n.texto}\n\n${otra.texto}\n\n` }) }, 'Mezclarla'),
      h('button', { type: 'button', className: 'lineal', onclick: () => mover(n, 'soltada') }, 'Soltarla')));
}

export async function verCuaderno() {
  const notas = (await todos('notas')).filter(n => !n.borrada).sort((a, b) => b.creada.localeCompare(a.creada));
  const titulo = h('h1', {}, 'Cuaderno');
  if (!notas.length) return [titulo, h('p', { className: 'vacio' }, 'Está en blanco. Toca Anotar y escribe la primera cosa que se te ocurra, aunque sea mala.')];

  const etiquetas = [...new Set(notas.flatMap(n => etiquetasDe(n.texto)))].sort();
  if (!etiquetas.includes(busca.etiqueta)) busca.etiqueta = '';
  const lista = h('ul', { className: 'notas' });
  if (busca.etapa && !notas.some(n => etapaDe(n) === busca.etapa)) busca.etapa = '';
  const filtros = h('div', { className: 'chips' });
  const chips = h('div', { className: 'chips' });
  let vuelta = 0;
  const filtrar = async () => {
    const esta = ++vuelta, q = sinTildes(busca.texto.trim());
    const ven = notas.filter(n => sinTildes(`${n.texto} ${n.ref?.titulo || ''}`).includes(q) && (!busca.etiqueta || etiquetasDe(n.texto).includes(busca.etiqueta))
      && (busca.etapa ? etapaDe(n) === busca.etapa : etapaDe(n) !== 'soltada'));
    const hijos = await Promise.all(ven.map(tarjeta));
    if (esta !== vuelta) return;
    lista.replaceChildren(...(hijos.length ? hijos : [h('li', {}, 'Nada con esas palabras.')]));
    filtros.replaceChildren(...[...ETAPAS, 'soltada'].filter(e => notas.some(n => etapaDe(n) === e)).map(e => h('button', { type: 'button', 'aria-pressed': String(e === busca.etapa), onclick: () => { busca.etapa = e === busca.etapa ? '' : e; filtrar(); } },
      `${{ semilla: 'Semillas', prueba: 'Pruebas', obra: 'Obras', soltada: 'Soltadas' }[e]} ${notas.filter(n => etapaDe(n) === e).length}`)));
    chips.replaceChildren(...etiquetas.map(t => h('button', { type: 'button', 'aria-pressed': String(t === busca.etiqueta), onclick: () => { busca.etiqueta = t === busca.etiqueta ? '' : t; filtrar(); } }, t)));
  };
  await filtrar();
  return [titulo, dormida(notas),
    h('input', { type: 'search', value: busca.texto, placeholder: 'Buscar', 'aria-label': 'Buscar en el cuaderno', oninput: e => { busca.texto = e.target.value; filtrar(); } }),
    filtros, etiquetas.length > 0 && chips, lista];
}
