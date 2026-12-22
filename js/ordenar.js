// Las formas de ordenar una mesa. Reciben las piezas con su alto medido y solo cambian lugar, ancho y giro.
const AIRE = 24, TITULO = 60;
export const COLUMNA = 240;

const caja = p => ({ x: p.x, y: p.y, w: p.w, h: p.alto });
export const limites = lista => {
  const c = lista.map(p => {
    // Una pieza girada ocupa más que su ancho y su alto.
    const { x, y, w, h } = caja(p), g = (p.g || 0) * Math.PI / 180, W = Math.abs(w * Math.cos(g)) + Math.abs(h * Math.sin(g)), H = Math.abs(w * Math.sin(g)) + Math.abs(h * Math.cos(g));
    return [x + (w - W) / 2, y + (h - H) / 2, x + (w + W) / 2, y + (h + H) / 2];
  });
  const x = Math.min(...c.map(q => q[0])), y = Math.min(...c.map(q => q[1]));
  return { x, y, w: Math.max(...c.map(q => q[2])) - x, h: Math.max(...c.map(q => q[3])) - y };
};
export const dentroDe = (zona, piezas) => piezas.filter(p => p.tipo !== 'zona' && p.x + p.w / 2 > zona.x && p.x + p.w / 2 < zona.x + zona.w && p.y + p.alto / 2 > zona.y && p.y + p.alto / 2 < zona.y + zona.h);

/** Columnas parejas: cada pieza cae en la más corta. `medir` da el alto que tendrá con el ancho nuevo. */
function columnas(lista, x, y, n, medir) {
  const fondo = Array(n).fill(y);
  for (const p of lista) {
    const i = fondo.indexOf(Math.min(...fondo));
    p.g = 0; p.w = COLUMNA; p.alto = medir(p);
    p.x = x + i * (COLUMNA + AIRE); p.y = fondo[i];
    fondo[i] += p.alto + AIRE;
  }
  return Math.max(...fondo) - AIRE;
}
const ancho = n => n * COLUMNA + (n - 1) * AIRE;

const TIPOS = [['Imágenes', ['foto']], ['Dibujos', ['dibujo']], ['Videos', ['video']], ['Sonido', ['sonido']], ['Notas', ['nota']], ['Enlaces y archivos', ['enlace', 'archivo']]];
const dia = p => new Date(p.cuando).toLocaleDateString('sv');

/**
 * Ordena `piezas` de la forma `como` y devuelve las zonas nuevas que hicieron falta.
 * Las zonas que hizo rom se respetan: lo de adentro se ordena adentro.
 */
export function ordenar(como, piezas, { x, y, cabe, medir, nombreDia, nuevaZona }) {
  const zonas = piezas.filter(p => p.tipo === 'zona'), ocupadas = new Set(), nuevas = [];
  const grupos = zonas.map(z => { const d = dentroDe(z, piezas).filter(p => !ocupadas.has(p)); d.forEach(p => ocupadas.add(p)); return [z, d]; });
  const sueltas = piezas.filter(p => p.tipo !== 'zona' && !ocupadas.has(p));
  const porLugar = (a, b) => Math.round((a.y - b.y) / 160) || a.x - b.x;
  const fila = { filas: porLugar, tipo: porLugar, fecha: (a, b) => a.cuando.localeCompare(b.cuando), color: (a, b) => (a.tono ?? 9e3) - (b.tono ?? 9e3) }[como];
  let abajo = y;
  const enZona = (z, lista) => {
    lista.sort(fila);
    const n = z.auto ? Math.max(1, Math.min(cabe, lista.length)) : Math.max(1, Math.floor((z.w - AIRE) / (COLUMNA + AIRE)));
    z.x = x; z.y = abajo;
    if (z.auto) z.w = ancho(n) + AIRE * 2; else z.w = Math.max(z.w, COLUMNA + AIRE * 2);
    if (lista.length) z.h = columnas(lista, x + AIRE, abajo + TITULO, n, medir) - abajo + AIRE;
    z.alto = z.h;
    abajo += z.h + 40;
  };
  const partes = como === 'tipo' ? TIPOS.map(([t, ts]) => [t, sueltas.filter(p => ts.includes(p.tipo))])
    : como === 'fecha' ? [...new Set(sueltas.map(dia))].sort().map(d => [nombreDia(d), sueltas.filter(p => dia(p) === d)]) : null;
  if (partes) for (const [titulo, lista] of partes) { if (!lista.length) continue; const z = nuevaZona(titulo); nuevas.push(z); enZona(z, lista); }
  else if (sueltas.length) abajo = columnas(sueltas.sort(fila), x, y, Math.min(cabe, sueltas.length), medir) + 48;
  for (const [z, lista] of grupos) enZona(z, lista);
  return nuevas;
}
