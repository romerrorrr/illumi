import { todos, urlDe } from './almacen.js';
import { h, mono, conEnlaces, etiquetasDe, sinTildes, fechaNota } from './util.js';
import { abrirHoja } from './hoja.js';

const busca = { texto: '', etiqueta: '' };

async function tarjeta(n) {
  const medios = await Promise.all((n.archivos || []).map(async a => {
    const src = await urlDe(a.ruta);
    if (!src) return mono('Bajando…');
    return a.tipo === 'video' ? h('video', { src, controls: true, playsInline: true, preload: 'metadata' }) : h('img', { src, alt: 'Foto de la nota' });
  }));
  return h('li', {}, medios.length > 0 && h('div', { className: 'medios' }, medios),
    n.texto && h('p', { className: 'texto' }, conEnlaces(n.texto)),
    n.ref && h('p', { className: 'nota' }, 'Robado de ' + n.ref.titulo),
    h('div', { className: 'fila separada' }, mono(fechaNota(n.creada) + (n.pendiente ? ', por subir' : '')),
      h('button', { type: 'button', className: 'lineal', onclick: () => abrirHoja({ nota: n }) }, 'Editar')));
}

export async function verCuaderno() {
  const notas = (await todos('notas')).filter(n => !n.borrada).sort((a, b) => b.creada.localeCompare(a.creada));
  const titulo = h('h1', {}, 'Cuaderno');
  if (!notas.length) return [titulo, h('p', { className: 'vacio' }, 'Está en blanco. Toca Anotar y escribe la primera cosa que se te ocurra, aunque sea mala.')];

  const etiquetas = [...new Set(notas.flatMap(n => etiquetasDe(n.texto)))].sort();
  if (!etiquetas.includes(busca.etiqueta)) busca.etiqueta = '';
  const lista = h('ul', { className: 'notas' });
  const chips = h('div', { className: 'chips' });
  let vuelta = 0;
  const filtrar = async () => {
    const esta = ++vuelta, q = sinTildes(busca.texto.trim());
    const ven = notas.filter(n => sinTildes(`${n.texto} ${n.ref?.titulo || ''}`).includes(q) && (!busca.etiqueta || etiquetasDe(n.texto).includes(busca.etiqueta)));
    const hijos = await Promise.all(ven.map(tarjeta));
    if (esta !== vuelta) return;
    lista.replaceChildren(...(hijos.length ? hijos : [h('li', {}, 'Nada con esas palabras.')]));
    chips.replaceChildren(...etiquetas.map(t => h('button', { type: 'button', 'aria-pressed': String(t === busca.etiqueta), onclick: () => { busca.etiqueta = t === busca.etiqueta ? '' : t; filtrar(); } }, t)));
  };
  await filtrar();
  return [titulo,
    h('input', { type: 'search', value: busca.texto, placeholder: 'Buscar', 'aria-label': 'Buscar en el cuaderno', oninput: e => { busca.texto = e.target.value; filtrar(); } }),
    etiquetas.length > 0 && chips, lista];
}
