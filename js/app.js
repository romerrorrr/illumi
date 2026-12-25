import { llave } from './diario.js';
import { estado, alCambiar, sincronizar, pendientes, anotar } from './sincro.js';
import { h, avisar } from './util.js';
import { verFeed, verLectura } from './feed.js';
import { verCuaderno, verIndice, alAbrir } from './cuaderno.js';
import { verArchivo } from './archivo.js';
import { verHacer } from './hacer.js';
import { cargar, mostrarSubrayado } from './subrayar.js';
import { verCartas } from './cartas.js';
import { verOjo } from './ojo.js';
import { verMirar, grupos } from './mirar.js';
import { verRuta } from './ruta.js';
import { verTaller, alMostrar } from './estudio.js';
import { verMesa, soltarMesa } from './mesa.js';
import { medidas } from './quieta.js';
import { verAyuda } from './ayuda.js';
import { verYo } from './yo.js';
import { pagina } from './fantasma.js';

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
    h('section', { className: 'bloque' }, h('p', { className: 'frase' }, h('a', { href: '#ayuda' }, 'Cómo funciona illumi'))),
    h('p', { className: 'nota' }, 'Pantalla: ' + medidas()),
  ];
}

const vacio = () => llave.leer()
  ? [h('h1', {}, estado.error ? 'Sin ' : 'Un ', h('em', {}, estado.error ? 'conexión' : 'momento')), h('p', { className: 'vacio' }, estado.error ? estado.error.message + ' Prueba con otra red y toca el engranaje.' : 'Estoy bajando el feed de hoy.')]
  : [h('h1', {}, 'Conecta ', h('em', {}, 'tu diario')), verLlave()];

/** Mientras se ve la portada, el menú es la barra roja. Después es el piso del taller. */
function enPortada() {
  const r = $('.principal')?.getBoundingClientRect();
  document.body.classList.toggle('en-portada', !!r && r.bottom > innerHeight / 2 && r.right > innerWidth / 2);
}

/** En una pantalla baja, el título de la portada se achica hasta que no toca lo de arriba. */
function caberTitulo() {
  const s = document.body.style, e = $('.principal .encima'), t = e?.querySelector('h2');
  s.removeProperty('--talla');
  if (!t || matchMedia('(orientation:landscape) and (max-height:540px)').matches) return;
  const techo = $('.barra').getBoundingClientRect().bottom;
  for (let n = parseFloat(getComputedStyle(t).fontSize); n > 22 && e.getBoundingClientRect().top < techo; n *= .95) s.setProperty('--talla', n.toFixed(1) + 'px');
}

const valores = n => [...n.querySelectorAll('input,textarea')].map(x => x.value).join('\n');
const iguales = (a, b) => a.outerHTML === b.outerHTML && valores(a) === valores(b);

// Con el dedo en la pantalla no se cambia nada debajo.
let dedo = 0;
addEventListener('pointerdown', () => { dedo = Date.now() + 4000; }, true);
for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => { dedo = Date.now() + 350; }, true);

let ultimoHash, turno = 0;
async function pintar() {
  const mio = ++turno;
  const hash = location.hash.slice(1) || 'feed';
  const [ruta, marca] = hash.split('~'), [seccion, dato] = ruta.split('/');
  await cargar();
  const nodos = await ({
    ver: () => verCartas(dato), leer: () => verLectura(dato), pared: () => verArchivo(dato), hacer: verHacer, cuaderno: () => verCuaderno(dato), indice: verIndice, ajustes: verAjustes, ayuda: verAyuda, ojo: verOjo, mirar: verMirar, ruta: () => verRuta(dato), taller: verTaller, mesa: () => verMesa(dato), yo: () => verYo(dato),
  }[seccion] || (() => verFeed(dato)))() || vacio();
  if (mio !== turno) return;
  const cambio = hash !== ultimoHash;
  if (cambio && ultimoHash?.startsWith('mesa/') && seccion !== 'mesa') soltarMesa();
  const alto = scrollY, lado = vista.scrollLeft;
  // Lo que estaba abierto sigue abierto cuando la pantalla se actualiza.
  const abiertos = cambio ? [] : [...vista.querySelectorAll('details[open]>summary')].map(s => s.textContent), nuevos = nodos.filter(Boolean);
  for (const s of nuevos.flatMap(n => [...n.querySelectorAll('details>summary')])) if (abiertos.includes(s.textContent)) { abiertos.splice(abiertos.indexOf(s.textContent), 1); s.parentNode.open = true; }
  // Si es la misma pantalla, solo se cambia lo que cambió: así ningún toque se pierde a la mitad.
  const viejos = [...vista.children];
  if (cambio || viejos.length !== nuevos.length) vista.replaceChildren(...nuevos);
  else nuevos.forEach((n, i) => { if (n !== viejos[i] && !iguales(n, viejos[i])) viejos[i].replaceWith(n); });
  document.body.dataset.vista = seccion;
  pagina(seccion);
  for (const a of document.querySelectorAll('[data-seccion]')) {
    const aqui = a.dataset.seccion === ({ ver: 'feed', leer: 'feed', ojo: 'feed', mirar: 'feed', ruta: 'feed', indice: 'taller', cuaderno: 'taller', mesa: 'taller', hacer: 'taller' }[seccion] || seccion);
    aqui ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  }
  $('.cual').hidden = !(await grupos()).length;
  for (const a of document.querySelectorAll('.cual a')) a.hash === '#' + (seccion === 'mirar' ? 'mirar' : 'feed') ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (seccion === 'cuaderno') alAbrir(cambio);
  if (cambio) alMostrar(seccion === 'taller');
  const [y, x] = cambio ? posiciones.get(hash) || [0, 0] : [alto, lado];
  caberTitulo();
  scrollTo(0, y);
  vista.scrollLeft = x;
  if (cambio && marca && seccion !== 'cuaderno') mostrarSubrayado(marca);
  enPortada();
  if (cambio && ultimoHash !== undefined) vista.focus({ preventScroll: true });
  ultimoHash = hash;
}
// Al volver de una lectura, el feed queda donde estaba.
const posiciones = new Map();
const alMover = () => { enPortada(); if (ultimoHash === (location.hash.slice(1) || 'feed') && !/^(leer|mesa|taller)/.test(ultimoHash)) posiciones.set(ultimoHash, [scrollY, vista.scrollLeft]); };
addEventListener('scroll', alMover, { passive: true });
addEventListener('resize', () => { caberTitulo(); enPortada(); });
document.fonts.ready.then(caberTitulo);
// De lado, el feed se recorre hacia la derecha.
vista.addEventListener('scroll', alMover, { passive: true });
addEventListener('hashchange', pintar);

const escribiendo = () => vista.contains(document.activeElement) && /^(TEXTAREA|INPUT)$/.test(document.activeElement.tagName);
let espera, falta = false;
const repintar = () => {
  // Las tarjetas no se vuelven a pintar mientras alguien las recorre.
  if (ultimoHash?.startsWith('ver/') && vista.querySelector('.cartas') || ultimoHash?.startsWith('leer/') && vista.querySelector('.lectura') || ultimoHash === 'ojo' && vista.querySelector('.ojo') || $('#mirador').open || ultimoHash?.startsWith('mesa/') && vista.querySelector('.mesa')) return;
  clearTimeout(espera); espera = setTimeout(() => { if (Date.now() < dedo) return repintar(); if (escribiendo()) falta = true; else { falta = false; pintar(); } }, 150); };
vista.addEventListener('focusout', () => setTimeout(() => { if (falta) repintar(); }, 300));

alCambiar(async que => {
  const n = await pendientes();
  // El engranaje está siempre. Solo lleva texto cuando hay algo que decir.
  const dice = estado.andando ? '' : estado.error ? 'Sin conexión' : n ? n + ' por subir' : '', e = $('#estado');
  e.textContent = dice; e.title = e.ariaLabel = dice ? 'Ajustes. ' + dice : 'Ajustes';
  if (que === 'datos' || ultimoHash === 'ajustes' || vista.querySelector('.vacio')) repintar();
});

/* Lo que quedó de la prueba en el celular. */
async function mudar() {
  for (const n of JSON.parse(localStorage.getItem('illumi.notas') || '[]')) if (!n.subida) await anotar('notas', { id: n.id, texto: n.texto, creada: n.creada });
  for (const k of ['notas', 'pruebas', 'sinInstalar']) localStorage.removeItem('illumi.' + k);
}

// Sin esto, el iPhone no muestra el botón hundido al tocarlo.
document.addEventListener('touchstart', () => {}, { passive: true });
// El contorno de foco se muestra solo a quien usa teclado.
addEventListener('keydown', e => { if (e.key === 'Tab' || e.key.startsWith('Arrow')) document.documentElement.classList.add('teclado'); }, true);
addEventListener('pointerdown', () => document.documentElement.classList.remove('teclado'), true);

addEventListener('online', sincronizar);
// Al irse también: lo último que hizo tiene que estar en el diario antes de que se prepare el feed.
document.addEventListener('visibilitychange', sincronizar);
navigator.storage?.persist?.();
if ('serviceWorker' in navigator) {
  const habia = !!navigator.serviceWorker.controller;
  let nueva = false, ultima = 0;
  // Versión nueva: recarga sola, salvo que haya algo a medio escribir o una hoja abierta; entonces espera a que se cierre.
  const estrenar = () => { if (nueva && !escribiendo() && !$('#hoja').open && !$('.mesa') && $('#subrayado').hidden) { nueva = false; location.reload(); } };
  navigator.serviceWorker.addEventListener('controllerchange', () => { nueva = habia; estrenar(); });
  setInterval(estrenar, 5000);
  // Una pestaña que se queda abierta no se entera sola: pregunta al volver a ella y cada tanto.
  const registro = navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
  const buscar = () => { if (document.hidden || Date.now() - ultima < 60e3) return; ultima = Date.now(); registro.then(r => r.update()).catch(() => {}); };
  document.addEventListener('visibilitychange', buscar);
  setInterval(buscar, 15 * 60e3);
}
await mudar();
await pintar();
sincronizar();
