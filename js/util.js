/** Crea un elemento. Todo el texto entra como texto, nunca como HTML. */
export function h(nombre, props = {}, ...hijos) {
  const e = document.createElement(nombre);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k in e && k !== 'list') e[k] = v;
    else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...hijos.flat().filter(x => x != null && x !== false));
  return e;
}

/** Una línea pequeña: fecha, autor, de dónde viene. */
export const dato = (...t) => h('p', { className: 'dato' }, ...t);

/** Convierte los https:// de una nota en enlaces. */
export const conEnlaces = texto => texto.split(/(https?:\/\/[^\s<>"]+[^\s<>".,;:!?)])/).map((t, i) =>
  i % 2 ? h('a', { href: t, target: '_blank', rel: 'noopener noreferrer' }, t.replace(/^https?:\/\/(www\.)?/, '').slice(0, 48)) : t);

export const sinTildes = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export const etiquetasDe = texto => [...new Set((texto.match(/#[\p{L}\p{N}_-]+/gu) || []).map(t => t.toLowerCase()))];

const dia = new Intl.DateTimeFormat('es', { weekday: 'short', day: 'numeric', month: 'short' });
export const fechaDia = f => dia.format(new Date(f + 'T12:00')).replace(/[.,]/g, '');
export const fechaNota = iso => dia.format(new Date(iso)).replace(/[.,]/g, '') + ', ' +
  new Date(iso).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false });

let reloj;
export function avisar(texto, accion) {
  const a = document.querySelector('#aviso');
  a.replaceChildren(texto, ...(accion ? [h('button', { type: 'button', onclick: () => { a.replaceChildren(); accion.hacer(); } }, accion.texto)] : []));
  clearTimeout(reloj);
  reloj = setTimeout(() => a.replaceChildren(), accion ? 7000 : 3000);
}
