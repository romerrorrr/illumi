// Marcas a lápiz rojo sobre una imagen. Se guardan aparte del dibujo: la foto original nunca cambia.
import { h } from './util.js';

const SVG = 'http://www.w3.org/2000/svg';
/** Los trazos van en una hoja de 1000 de ancho y `alto` de alto, con la misma proporción de la imagen. */
function trazos({ lista, alto }) {
  const s = document.createElementNS(SVG, 'svg');
  s.setAttribute('viewBox', `0 0 1000 ${alto}`);
  s.setAttribute('class', 'trazos');
  s.setAttribute('aria-hidden', 'true');
  for (const t of lista) {
    const l = document.createElementNS(SVG, 'polyline');
    const p = t.puntos.length > 1 ? t.puntos : [t.puntos[0], t.puntos[0]];
    l.setAttribute('points', p.map(q => q.join()).join(' '));
    l.setAttribute('stroke', t.color);
    l.setAttribute('stroke-width', t.ancho);
    s.append(l);
  }
  return s;
}

/** Una imagen con sus marcas encima, si las tiene. */
export const foto = (src, alt, marcas) => h('span', { className: 'foto' }, h('img', { src, alt }), marcas && trazos(marcas));
