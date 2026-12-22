// Un panel que sube desde abajo. Sirve para escoger algo sin perder de vista la mesa.
import { h } from './util.js';
import { soltarTeclado } from './quieta.js';

const caja = document.querySelector('#panel');
caja.addEventListener('click', e => { if (e.target === caja) cerrar(); });

// El navegador avisa tarde que un panel se cerró. Se atiende al momento, para que no borre el que se abre enseguida.
let alIrse = null;
function cerrar() {
  soltarTeclado();
  const f = alIrse;
  alIrse = null;
  if (caja.open) caja.close();
  caja.replaceChildren();
  f?.();
}
caja.addEventListener('close', () => { if (!caja.open) cerrar(); });

export function panel(titulo, { alCerrar, clase = '' } = {}) {
  cerrar();
  const cuerpo = h('div', { className: 'cuerpo' });
  caja.className = clase;
  caja.setAttribute('aria-label', titulo);
  caja.replaceChildren(h('div', { className: 'fila separada' }, h('h2', { tabIndex: -1 }, titulo), h('button', { type: 'button', className: 'lineal', onclick: cerrar }, 'Cerrar')), cuerpo);
  const mio = alIrse = () => alCerrar?.();
  caja.showModal();
  caja.querySelector('h2').focus();
  return { llenar: (...n) => cuerpo.replaceChildren(...n.flat().filter(Boolean)), cerrar: () => { if (alIrse === mio) cerrar(); }, cuerpo };
}

/** Pide un texto. Devuelve null si se cierra sin guardar. */
export function pedirTexto({ titulo, valor = '', ayuda = '', corto, boton = 'Listo', tipo = 'text' }) {
  return new Promise(si => {
    let sale = null;
    const p = panel(titulo, { alCerrar: () => si(sale), clase: corto ? '' : 'alto' });
    const campo = corto ? h('input', { type: tipo, value: valor, placeholder: ayuda, 'aria-label': titulo, autocomplete: 'off' }) : h('textarea', { value: valor, placeholder: ayuda, 'aria-label': titulo });
    p.llenar(h('form', { onsubmit: e => { e.preventDefault(); if (corto && !campo.value.trim()) return campo.focus(); sale = campo.value.trim(); p.cerrar(); } }, campo, h('button', { type: 'submit', className: 'boton rojo' }, boton)));
    campo.focus();
    campo.setSelectionRange?.(campo.value.length, campo.value.length);
  });
}
