// El cartel de una pieza sin imagen. La letra o una forma cuentan la obra; GUIA.md del diario dice cuándo usar cada estilo.
import { h, dato } from './util.js';

const COLOR = { deshace: 'papel', insiste: 'rojo', cae: 'tinta', gigante: 'tinta', cuartos: 'rojo', rayos: 'papel', ondas: 'tinta', puntos: 'papel', partido: 'rojo' };
const japones = t => /[ぁ-ヿ㐀-鿿]/.test(t);
const veces = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const letra = (texto, props = {}) => h('div', { ...props, className: 'letra-c ' + (props.className || ''), lang: japones(texto) ? 'ja' : null }, texto);
/** Qué tan ancha es la palabra más larga: el japonés parte donde sea. */
const larga = t => japones(t) ? 1 : Math.max(...t.split(/\s+/).map(p => p.length));

function svg(...formas) {
  const nodo = (n, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', n); for (const [k, v] of Object.entries(a)) e.setAttribute(k, v); return e; };
  const s = nodo('svg', { viewBox: '0 0 300 300', 'aria-hidden': 'true' });
  s.append(...formas.map(([n, a]) => nodo(n, a)));
  return s;
}
const FONDO = 'var(--fondo)', LETRA = 'var(--letra)', GOLPE = 'var(--golpe)';

// En vertical, el japonés va letra por letra y no con writing-mode: así cada una queda en su lugar en cualquier celular.
const parada = c => c === 'ー' ? '｜' : c;

const estilos = {
  /** La frase se repite y cada vez se entiende menos. */
  deshace({ texto }) {
    const t = texto.replace(/[«»“”"]/g, ''), ancho = japones(t) ? 1.06 : .84;
    const cabe = Math.min(57.7 / Math.sqrt(t.length * (japones(t) ? 1.4 : 1)), 92 / (larga(t) * ancho));
    return [h('div', { className: 'encoge', style: `font-size:${cabe.toFixed(2)}cqw` }, ...veces(4, i => letra(t, { className: 'vez v' + i, 'aria-hidden': i ? 'true' : null })))];
  },
  /** Una o dos palabras, una y otra vez. Una sola cambia de color. */
  insiste({ clave }) {
    const filas = 11, n = Math.ceil(44 / clave.length) + 2;
    return veces(filas, i => h('div', { className: 'letra-c fila-i', lang: japones(clave) ? 'ja' : null, style: `margin-left:${-(i * 37 % 100) * .32}cqw` }, ...veces(n, k => h('span', { className: i === 6 && k === 1 ? 'golpe' : '' }, clave + (japones(clave) ? '　' : ' ')))));
  },
  /** Lo que dice `clave` se cae del renglón. En japonés, en vertical. */
  cae({ texto, clave }) {
    const t = texto.replace(/[«»“”"]/g, ''), n = t.indexOf(clave), antes = t.slice(0, n).trim(), despues = t.slice(n + clave.length).trim(), ja = japones(t);
    const mide = (s, max, k) => Math.min(max, k / Math.sqrt(s.length || 1), 84 / (larga(s || 'a') * .86)).toFixed(2);
    const letras = [...clave], fuerza = i => (i / Math.max(1, letras.length - 1)) ** 2;
    const suelta = letras.map((c, i) => h('span', { style: ja ? `transform:translate(${-13 * fuerza(i)}cqw,${4 * fuerza(i)}cqh) rotate(${-38 * fuerza(i)}deg)` : `transform:translateY(${26 * fuerza(i)}cqh) rotate(${52 * fuerza(i)}deg)` }, c === ' ' ? '\u00a0' : ja ? parada(c) : c));
    const alto = s => `font-size:${Math.min(17, 78 / s.length).toFixed(2)}cqh`;
    return [h('div', { className: ja ? 'caida en-columna' : 'caida', lang: ja ? 'ja' : null },
      antes && h('div', { className: 'letra-c', style: ja ? alto(antes) : `font-size:${mide(antes, 15, 46)}cqw` }, ...(ja ? [...antes].map(c => h('span', {}, parada(c))) : [antes])),
      h('div', { className: 'letra-c cayendo', style: ja ? alto(clave + '　') : `font-size:${Math.min(17, 88 / (clave.length * .86)).toFixed(2)}cqw` }, ...suelta)),
    despues && letra(despues, { className: 'resto', style: ja ? 'font-size:10cqh' : `font-size:${mide(despues, 9, 34)}cqw` })];
  },
  /** Una palabra o un número tan grande que se sale. */
  gigante({ clave }) {
    const ja = japones(clave), letras = [...clave];
    if (ja && letras.length === 1) return [letra(clave, { className: 'enorme', style: 'font-size:128cqw;line-height:1;top:-21cqw;left:-14cqw' })];
    if (ja) return [h('div', { className: 'letra-c enorme', lang: 'ja', style: 'font-size:62cqw;line-height:.92' }, ...letras.map((l, i) => h('div', { style: `margin-left:${i % 2 ? 42 : -4}cqw` }, l)))];
    // En un espacio ancho la palabra va entera por renglón; en uno alto se parte en dos.
    const renglones = (partes, talla, clase, corre) => h('div', { className: 'letra-c enorme ' + clase, style: `font-size:${talla.toFixed(1)}cqw` },
      ...veces(Math.max(2, Math.round(100 / (talla * .79))), i => h('div', { style: `margin-left:${corre && i % 2 ? -talla * .42 : -4}cqw` }, partes[i % partes.length])));
    const n = letras.length, mitad = Math.ceil(n / 2), partes = n > 3 ? [letras.slice(0, mitad).join(''), letras.slice(mitad).join('')] : [clave];
    return [renglones(partes, Math.min(66, 172 / partes[0].length), 'alto', n < 4), renglones([clave], Math.min(58, 142 / n), 'ancho', true)];
  },
  /** Uno dentro de otro: un cuarto, un recuerdo, un sueño, un eco. */
  cuartos: () => [svg(...veces(9, i => { const w = 284 - i * 31; return ['rect', { x: 150 - w / 2 + i * 3, y: 150 - w * .45 + i * 4, width: w, height: w * .9, fill: i % 2 ? FONDO : LETRA }]; }))],
  /** Un giro que vuelve: horas, días, meses. `cuantos` rayos y uno distinto. */
  rayos: ({ cuantos = 24 }) => [svg(...veces(cuantos, i => { const a = i * 2 * Math.PI / cuantos, p = r => `${150 + r * Math.sin(a)} ${150 - r * Math.cos(a)}`; return ['path', { d: `M${p(64)}L${p(142)}`, stroke: i === Math.round(cuantos * .7) ? GOLPE : LETRA, 'stroke-width': Math.min(30, 300 / cuantos) }]; }))],
  /** Algo pequeño que se extiende: un golpe, un sonido, un rumor. */
  ondas: () => [svg(...[172, 134, 97, 61].map((r, i) => ['ellipse', { cx: 150, cy: 150, rx: r, ry: r * .5, fill: 'none', stroke: LETRA, 'stroke-width': 5 + i * 3 }]), ['circle', { cx: 150, cy: 150, r: 19, fill: GOLPE }])],
  /** Uno entre muchos: soledad, serie, multitud. */
  puntos: () => [svg(...veces(49, i => ['circle', { cx: 21 + i % 7 * 43 + (i === 32 ? 9 : 0), cy: 21 + Math.floor(i / 7) * 43 + (i === 32 ? 11 : 0), r: 16, fill: i === 32 ? GOLPE : LETRA }]))],
  /** Dos mitades que ya no coinciden: separación, corte, doble. */
  partido: () => [svg(['path', { d: 'M20 122A112 112 0 0 1 244 122Z', fill: LETRA }], ['path', { d: 'M56 140A112 112 0 0 0 280 140Z', fill: GOLPE }])],
};
// El texto parte distinto en cada tamaño: se achica hasta que las cuatro repeticiones caben enteras.
const vigila = new ResizeObserver(cambios => { for (const { target: o } of cambios) {
  const e = o.firstChild;
  let talla = parseFloat(e.style.fontSize = e.dataset.talla);
  while (e.offsetHeight > o.clientHeight && talla > 3) e.style.fontSize = (talla *= .97).toFixed(2) + 'cqw';
} });

/** En estos la frase ya se lee entera arriba. */
const COMPLETOS = new Set(['deshace', 'cae']);

export const colorDe = c => 'c-' + (c.color || COLOR[c.estilo] || 'papel');
export function obra(c) {
  const o = h('div', { className: 'obra ' + (c.estilo || ''), 'aria-hidden': COMPLETOS.has(c.estilo) ? null : 'true' }, ...(estilos[c.estilo]?.(c) || []));
  if (c.estilo === 'deshace') { o.firstChild.dataset.talla = o.firstChild.style.fontSize; vigila.observe(o); }
  return o;
}

export function cartel(c, clase = '') {
  const dice = !COMPLETOS.has(c.estilo);
  return h('div', { className: `cartel ${colorDe(c)} ${clase}` }, estilos[c.estilo] && obra(c), h('div', { className: 'leyenda' },
    dice && h('p', { className: !estilos[c.estilo] ? 'sola' : c.texto.length > 100 ? 'larga' : '', lang: japones(c.texto) ? 'ja' : null }, c.texto), dato(c.pie)));
}
/** Solo la parte que se ve, para el Archivo. */
export const cartelito = c => h('span', { className: 'cartel mini ' + colorDe(c), 'aria-hidden': 'true' }, estilos[c.estilo] ? obra(c) : h('span', { className: 'letra-c' }, c.texto));
