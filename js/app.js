import { llave } from './diario.js';
import { estado, alCambiar, sincronizar, pendientes, anotar } from './sincro.js';
import { h, avisar } from './util.js';
import { verFeed, verLectura } from './feed.js';
import { verCuaderno, verIndice, alAbrir } from './cuaderno.js';
import { verPared, alColgar, enMano } from './pared.js';
import { verCartas } from './cartas.js';
import { verOjo } from './ojo.js';
import { verRuta } from './ruta.js';
import { verTaller, alMostrar } from './estudio.js';
import { verMesa, soltarMesa } from './mesa.js';
import './hoja.js';

const $ = s => document.querySelector(s);
const vista = $('#vista');

function verLlave() {
  const campo = h('input', { id: 'llave', type: 'password', autocomplete: 'off', autocapitalize: 'off', spellcheck: false, placeholder: 'github_pat_' });
  return h('form', { onsubmit: e => {
    e.preventDefault();
    if (!campo.value.trim()) return campo.focus();
    llave.guardar(campo.value.trim());
    location.hash = '#feed';
    pintar();
    sincronizar();
  } }, h('label', { htmlFor: 'llave' }, 'Pega la llave que creaste en GitHub'), campo,
  h('p', { className: 'nota' }, 'Se queda en este celular. No la mandes por chat.'),
  h('button', { className: 'boton', type: 'submit' }, 'Conectar'));
}

async function copiarLlave() {
  try { await navigator.clipboard.writeText(llave.leer()); avisar('Llave copiada. No la pegues en ningún chat.'); }
  catch { avisar('No se pudo copiar la llave.'); }
}

async function verAjustes() {
  const n = await pendientes();
  const cuando = estado.ultima ? new Date(estado.ultima).toLocaleString('es', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }) : null;
  return [
    h('h1', {}, 'Ajustes'),
    h('section', { className: 'bloque' },
      h('p', { className: 'frase' }, estado.andando ? 'Poniéndose al día…' : estado.error ? estado.error.message : cuando ? 'Todo al día.' : 'Sin conectar.'),
      cuando && h('p', { className: 'nota' }, 'Última vez: ' + cuando),
      n > 0 && h('p', { className: 'nota' }, n === 1 ? 'Hay 1 cosa guardada en el celular por subir.' : `Hay ${n} cosas guardadas en el celular por subir.`),
      llave.leer() && h('button', { type: 'button', className: 'boton', disabled: estado.andando, onclick: sincronizar }, 'Actualizar')),
    h('section', { className: 'bloque' }, h('p', { className: 'frase' }, llave.leer() ? 'Cambiar la llave' : 'Conecta tu diario'), verLlave()),
    llave.leer() && h('section', { className: 'bloque' },
      h('p', { className: 'frase' }, 'Instalar la app de nuevo'),
      h('p', { className: 'nota' }, 'Copia tu llave, agrega illumi otra vez a la pantalla de inicio y pégala ahí. Tus notas bajan solas.'),
      h('button', { type: 'button', className: 'boton', onclick: copiarLlave }, 'Copiar mi llave')),
  ];
}

const vacio = () => llave.leer()
  ? [h('h1', {}, estado.error ? 'Sin ' : 'Un ', h('em', {}, estado.error ? 'conexión' : 'momento')), h('p', { className: 'vacio' }, estado.error ? estado.error.message + ' Prueba con otra red y toca Ajustes.' : 'Estoy bajando el feed de hoy.')]
  : [h('h1', {}, 'Conecta ', h('em', {}, 'tu diario')), verLlave()];

/** Mientras se ve la portada, el menú es la barra roja. Después es el piso del estudio. */
function enPortada() {
  const r = $('.principal')?.getBoundingClientRect();
  document.body.classList.toggle('en-portada', !!r && r.bottom > innerHeight / 2 && r.right > innerWidth / 2);
}

let ultimoHash, turno = 0;
async function pintar() {
  const mio = ++turno;
  const hash = location.hash.slice(1) || 'feed';
  const [seccion, dato] = hash.split('/');
  const nodos = await ({
    ver: () => verCartas(dato), leer: () => verLectura(dato), pared: verPared, cuaderno: () => verCuaderno(dato), indice: verIndice, ajustes: verAjustes, ojo: verOjo, ruta: () => verRuta(dato), taller: verTaller, mesa: () => verMesa(dato),
  }[seccion] || (() => verFeed(dato)))() || vacio();
  if (mio !== turno) return;
  const cambio = hash !== ultimoHash;
  if (cambio && ultimoHash?.startsWith('mesa/')) soltarMesa();
  const alto = scrollY, lado = vista.scrollLeft;
  vista.replaceChildren(...nodos.filter(Boolean));
  document.body.dataset.vista = seccion;
  for (const a of document.querySelectorAll('[data-seccion]')) {
    const aqui = a.dataset.seccion === ({ ver: 'feed', leer: 'feed', ojo: 'feed', ruta: 'feed', indice: 'taller', cuaderno: 'taller', mesa: 'taller' }[seccion] || seccion);
    aqui ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  }
  if (seccion === 'cuaderno') alAbrir(cambio);
  if (seccion === 'pared') alColgar();
  if (cambio) alMostrar(seccion === 'taller');
  const [y, x] = cambio ? posiciones.get(hash) || [0, 0] : [alto, lado];
  scrollTo(0, y);
  vista.scrollLeft = x;
  enPortada();
  if (cambio && ultimoHash !== undefined) vista.focus({ preventScroll: true });
  ultimoHash = hash;
}
// Al volver de una lectura, el feed queda donde estaba.
const posiciones = new Map();
const alMover = () => { enPortada(); if (ultimoHash === (location.hash.slice(1) || 'feed') && !/^(leer|mesa|taller)/.test(ultimoHash)) posiciones.set(ultimoHash, [scrollY, vista.scrollLeft]); };
addEventListener('scroll', alMover, { passive: true });
addEventListener('resize', () => enPortada());
// De lado, el feed se recorre hacia la derecha.
vista.addEventListener('scroll', alMover, { passive: true });
addEventListener('hashchange', pintar);

const escribiendo = () => vista.contains(document.activeElement) && /^(TEXTAREA|INPUT)$/.test(document.activeElement.tagName);
let espera, falta = false;
const repintar = () => {
  // Las tarjetas no se vuelven a pintar mientras alguien las recorre.
  if (ultimoHash?.startsWith('ver/') && vista.querySelector('.cartas') || ultimoHash === 'ojo' && vista.querySelector('.ojo') || ultimoHash?.startsWith('mesa/') && vista.querySelector('.mesa')) return;
  clearTimeout(espera); espera = setTimeout(() => { if (enMano()) return repintar(); if (escribiendo()) falta = true; else { falta = false; pintar(); } }, 150); };
vista.addEventListener('focusout', () => setTimeout(() => { if (falta) repintar(); }, 300));

alCambiar(async que => {
  const n = await pendientes();
  $('#estado').textContent = estado.andando ? 'Al día…' : estado.error ? 'Sin conexión' : n ? n + ' por subir' : 'Ajustes';
  if (que === 'datos' || ultimoHash === 'ajustes' || vista.querySelector('.vacio')) repintar();
});

/* Lo que quedó de la prueba en el celular. */
async function mudar() {
  for (const n of JSON.parse(localStorage.getItem('illumi.notas') || '[]')) if (!n.subida) await anotar('notas', { id: n.id, texto: n.texto, creada: n.creada });
  for (const k of ['notas', 'pruebas', 'sinInstalar']) localStorage.removeItem('illumi.' + k);
}

// El contorno de foco se muestra solo a quien usa teclado.
addEventListener('keydown', e => { if (e.key === 'Tab' || e.key.startsWith('Arrow')) document.documentElement.classList.add('teclado'); }, true);
addEventListener('pointerdown', () => document.documentElement.classList.remove('teclado'), true);

addEventListener('online', sincronizar);
document.addEventListener('visibilitychange', () => { if (!document.hidden) sincronizar(); });
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) {
  const habia = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js');
  // Versión nueva: recarga sola, salvo que haya algo a medio escribir.
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (habia && !escribiendo() && !$('#hoja').open && !$('.mesa')) location.reload(); });
}
await mudar();
await pintar();
sincronizar();
