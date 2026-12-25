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

const formas = new Map();
/** Cuánto mide de alto una imagen por cada unidad de ancho. Null si no se pudo abrir. */
export const medir = src => formas.has(src) ? formas.get(src) : new Promise(si => { const i = new Image(); i.onload = () => { formas.set(src, i.naturalHeight / i.naturalWidth); si(formas.get(src)); }; i.onerror = () => si(null); i.src = src; });

let reloj;
export function avisar(texto, accion) {
  const a = document.querySelector('#aviso');
  a.replaceChildren(texto, ...(accion ? [h('button', { type: 'button', onclick: () => { a.replaceChildren(); accion.hacer(); } }, accion.texto)] : []));
  clearTimeout(reloj);
  reloj = setTimeout(() => a.replaceChildren(), accion ? 7000 : 3000);
}

/* Si se cierra la app a media frase, lo escrito se guarda antes de irse. */
const abiertos = new Map();
const guardarTodo = () => { for (const [campo, listo] of abiertos) campo.isConnected ? listo() : abiertos.delete(campo); };
document.addEventListener('visibilitychange', () => { if (document.hidden) guardarTodo(); });
addEventListener('pagehide', guardarTodo);

/** Un campo para escribir que siempre dice si ya quedó guardado. Se guarda solo al parar de escribir, y también con el botón. */
export function escribible({ id, valor = '', ayuda = '', nombre, guardar }) {
  let guardado = valor.trim(), espera;
  const campo = h('textarea', { id, rows: 1, value: valor, placeholder: ayuda, 'aria-label': nombre, autocomplete: 'off', enterkeyhint: 'done' });
  const boton = h('button', { type: 'button', className: 'boton rojo', onclick: () => campo.blur() }, 'Guardar'), dice = h('p', { className: 'dato', role: 'status' });
  const crecer = () => { if (!campo.isConnected) return; campo.style.height = 'auto'; campo.style.height = campo.scrollHeight + 2 + 'px'; };
  const poner = () => { const falta = campo.value.trim() !== guardado; boton.hidden = !falta; dice.textContent = falta || !guardado ? '' : 'Guardado'; };
  const listo = async () => { clearTimeout(espera); const v = campo.value.trim(); if (v !== guardado) { await guardar(v); guardado = v; } poner(); };
  campo.addEventListener('input', () => { crecer(); poner(); clearTimeout(espera); espera = setTimeout(listo, 1500); });
  campo.addEventListener('change', listo);
  campo.addEventListener('focus', () => abiertos.set(campo, listo));
  campo.addEventListener('focus', crecer);
  // "Listo" en el teclado guarda y lo cierra.
  campo.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); campo.blur(); } });
  // El botón no le quita el foco al campo antes de tiempo: si no, el teclado baja y el toque cae en otro lado.
  boton.addEventListener('pointerdown', e => e.preventDefault());
  poner();
  requestAnimationFrame(crecer);
  return h('div', { className: 'escribible' }, campo, h('div', { className: 'fila' }, boton, dice));
}
