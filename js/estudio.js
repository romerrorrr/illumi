// La entrada al Taller: el estudio en 3D. Si el celular no puede mostrarlo, quedan los mismos caminos en una lista.
import { h, avisar } from './util.js';
import { cuantoHacer } from './hacer.js';
import { mesas, escogerMesa, ultima, ojosDaruma, pintarDaruma } from './mesas.js';

let cuarto = null, cargando = null, sin3D = false, puestas = [];
const carga = h('p', { className: 'carga', role: 'status' }, 'Abriendo el estudio…');
const caja = h('div', { className: 'cuarto' }, carga);
const pista = h('p', { className: 'pista' }, 'Toca una mesa para trabajar, o el Daruma para pintarle un ojo.');
const deshacer = h('button', { type: 'button', className: 'boton', hidden: true, onclick: () => cuarto.borrarUltimo() }, 'Deshacer');
const frente = h('div', { className: 'frente', hidden: true }, h('p', {}, 'Tócale un ojo, o píntalo con el dedo.'),
  h('div', { className: 'fila' }, h('button', { type: 'button', className: 'boton', onclick: () => cuarto.regresar() }, 'Volver'), deshacer));
const pie = h('div', { className: 'pie-cuarto' });
const nodo = h('section', { className: 'estudio', 'aria-label': 'Tu estudio' }, caja, frente, pie);

const entrar = i => { if (puestas[i]) location.hash = '#mesa/' + puestas[i].id; };

function abrirCuarto() {
  return cargando ??= import('../cuarto/cuarto.js').then(m => m.montar(caja, {
    alEntrar: entrar,
    alPintar: trazos => { deshacer.hidden = !trazos.length; pintarDaruma(trazos); },
    alAcercar: (si, pintado) => { frente.hidden = !si; pie.hidden = si; deshacer.hidden = !pintado; },
    alAvanzar: n => { carga.textContent = `Abriendo el estudio… ${Math.round(n * 100)} %`; },
  })).then(c => {
    cuarto = c;
    caja.classList.add('lista');
    carga.remove();
    c.lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); caer('El estudio en 3D se cerró. Escoge una mesa.'); });
  }).catch(e => { console.warn(e); caer(navigator.onLine ? 'No se pudo abrir el estudio en 3D. Escoge una mesa.' : 'Sin conexión no pude bajar el estudio. Tus mesas sí están.'); });
}
function caer(texto) {
  sin3D = true;
  cuarto = null;
  frente.hidden = true; pie.hidden = false;
  avisar(texto);
  poner();
}

async function poner() {
  const lista = await mesas();
  puestas = lista.slice(0, 2);
  const n = await cuantoHacer(), u = lista.find(m => m.id === ultima.leer());
  nodo.classList.toggle('plano', sin3D);
  if (sin3D) caja.replaceChildren(h('h1', {}, 'Tus mesas'), ...lista.map(m => h('a', { className: 'boton', href: '#mesa/' + m.id }, m.nombre)));
  else if (cuarto) { cuarto.nombres(puestas.map(m => m.nombre)); cuarto.ojos(await ojosDaruma()); }
  pie.replaceChildren(...[!sin3D && !u && pista,
    h('div', { className: 'fila' }, h('a', { className: 'boton', href: '#cuaderno' }, 'Cuaderno'),
      h('a', { className: 'boton', href: '#hacer' }, n ? `Por hacer, ${n}` : 'Por hacer'),
      h('button', { type: 'button', className: 'boton', onclick: () => escogerMesa(poner) }, 'Mesas'),
      u && h('a', { className: 'boton', href: '#mesa/' + u.id }, 'Seguir en ' + u.nombre))].filter(Boolean));
}

export async function verTaller() {
  if (!sin3D) abrirCuarto().then(poner);
  await poner();
  return [h('h1', { className: 'oculto' }, 'Taller'), nodo];
}
/** Al entrar y al salir de esta pantalla. */
export const alMostrar = si => cuarto?.mostrar(si);
