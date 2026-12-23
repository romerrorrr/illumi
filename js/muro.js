// El muro del Taller: los afiches que rom cuelga. Viven en illumi-diario, nunca en el repositorio público.
import { todos, uno, poner, quitar, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, avisar } from './util.js';
import { panel } from './panel.js';
import { achicar } from './hoja.js';
import { piezas } from './archivo.js';

/** Número de sitio a { src, cuando } o { vacio }. */
export async function misAfiches() {
  const m = new Map();
  for (const a of (await todos('muro')).filter(x => !x.borrada)) { const src = !a.vacio && await urlDe(a.ruta); if (a.vacio) m.set(+a.id, { vacio: true }); else if (src) m.set(+a.id, { src, cuando: a.cuando }); }
  return m;
}
async function colgar(n, ruta, propio) {
  const id = String(n), antes = await uno('muro', id), viejos = (antes?.archivos || []).map(a => a.ruta).filter(r => r !== ruta);
  await anotar('muro', { ...antes, id, borrada: undefined, vacio: undefined, ruta, archivos: propio ? [{ ruta, tipo: 'foto' }] : [], cuando: new Date().toISOString(), sobran: [...(antes?.sobran || []), ...viejos] });
  for (const r of viejos) await quitar('archivos', r);
  avisar('Colgado en tu muro.');
}
/** Al tocar un afiche. */
export function panelAfiche({ n, mio, vacio }) {
  const p = panel(vacio ? 'Un lugar libre' : 'Este afiche'), dice = h('p', { className: 'nota', role: 'status' });
  const elegir = h('input', { type: 'file', accept: 'image/*', onchange: async () => {
    const f = elegir.files[0]; elegir.value = '';
    if (!f) return;
    dice.textContent = 'Preparando…';
    try {
      const b = await achicar(f), ruta = `archivos/muro-${n}-${Date.now()}.jpg`;
      await poner('archivos', { ruta, tipo: 'image/jpeg', datos: await b.arrayBuffer(), subido: false });
      p.cerrar(); await colgar(n, ruta, true);
    } catch { dice.textContent = 'No pude abrir esa imagen.'; }
  } });
  p.llenar(h('label', { className: 'opcion' }, elegir, 'Colgar una imagen de mi celular', dato('Un afiche, una foto, lo que quieras ver aquí')),
    h('button', { type: 'button', className: 'opcion', onclick: async () => {
      const q = panel('De tu archivo', { clase: 'alto' }), l = (await piezas()).filter(x => x.tipo !== 'video').reverse();
      q.llenar(l.length ? h('div', { className: 'escoger' }, l.map(x => h('button', { type: 'button', onclick: async () => { q.cerrar(); await colgar(n, x.ruta); } }, h('img', { src: x.src, alt: x.alt })))) : h('p', { className: 'vacio' }, 'Tu archivo todavía no tiene imágenes.'));
    } }, 'Escoger de mi archivo'),
    !vacio && h('button', { type: 'button', className: 'opcion', onclick: async () => { p.cerrar(); const a = await uno('muro', String(n)); await anotar('muro', { ...a, id: String(n), borrada: undefined, vacio: true, ruta: undefined, archivos: [], sobran: [...(a?.sobran || []), ...(a?.archivos || []).map(x => x.ruta)] }); } }, 'Descolgarlo'),
    (mio || vacio) && h('button', { type: 'button', className: 'opcion', onclick: async () => { p.cerrar(); await anotar('muro', { ...await uno('muro', String(n)), borrada: true }); } }, 'Poner el que venía'), dice);
}
