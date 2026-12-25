// El Taller: el cuarto en 3D con los darumas. Si el celular no puede mostrarlo, queda lo mismo en una lista.
import { h, dato, avisar, fechaNota } from './util.js';
import { mesas, escogerMesa, nuevoProyecto, ojosDaruma, pintarDaruma, leerMesa, cambiarProyecto, soltarProyecto, editarProyecto, ojosDe, enCurso, comoVa, MAX_EN_CURSO } from './mesas.js';
import { hechos, marcarHecho, verDaruma, recien } from './darumas.js';
import { misAfiches, panelAfiche } from './muro.js';
import { panel, pedirTexto } from './panel.js';
import { abrirHoja } from './hoja.js';

let cuarto = null, cargando = null, sin3D = false, cerca = null, pregunta;
const carga = h('p', { className: 'carga', role: 'status' }, 'Abriendo el taller…');
const caja = h('div', { className: 'cuarto' }, carga);
const pista = h('p', { className: 'pista' }, 'Toca un daruma para ver qué es. Puedes empujarlos, levantarlos y lanzarlos.');
const frente = h('div', { className: 'frente', hidden: true });
const acomodar = h('button', { type: 'button', className: 'suelta', hidden: true, onclick: () => cuarto.ordenar() }, 'Acomodar');
const pie = h('div', { className: 'pie-cuarto' });
const nodo = h('section', { className: 'estudio', 'aria-label': 'Tu taller' }, caja, frente, pie);

const boton = (texto, onclick, clase = '') => h('button', { type: 'button', className: clase, onclick }, texto);
/** Una sola tira de botones, siempre en el mismo sitio. */
const tira = (...n) => h('div', { className: 'tira-taller' }, ...n);

/* ---------- frente a un daruma grande ---------- */
async function verFrente(id) {
  cerca = id;
  frente.hidden = !id; pie.hidden = !!id;
  if (!id) return;
  if (id === 'daruma') {
    const t = await ojosDaruma();
    return frente.replaceChildren(h('p', {}, 'Tócale un ojo, o píntalo con el dedo.'), tira(boton('Volver', () => cuarto.regresar()), t.length > 0 && boton('Deshacer', () => cuarto.borrarUltimo())));
  }
  const m = await leerMesa(id), n = ojosDe(m);
  if (cerca !== id) return;
  frente.replaceChildren(h('p', {}, h('strong', {}, m.nombre), h('br'), m.terminado ? `Lo terminaste, ${fechaNota(m.terminado).split(',')[0]}.` : n ? m.quiero || 'En curso. Píntale el otro ojo cuando esté terminado.' : 'Una idea sin empezar. Píntale un ojo cuando empieces.'),
    tira(boton('Volver', () => cuarto.regresar()), !m.terminado && m.trazos?.length > 0 && boton('Deshacer', () => cuarto.borrarUltimo()), boton('Editar', () => editar(id)),
      h('a', { className: 'rojo', href: '#mesa/' + id }, 'Entrar')));
}
const editar = async id => { if (await editarProyecto(id, soltar) && cerca === id) verFrente(id); };
async function lograr(id) {
  const m = await leerMesa(id), t = await pedirTexto({ titulo: '¿Qué quieres lograr?', valor: m.quiero || '', ayuda: 'Con una frase basta' });
  if (t != null) { await cambiarProyecto(id, { quiero: t }); if (cerca === id) verFrente(id); }
}
/** Soltar no es fallar: una despedida corta y queda guardado. */
function soltar(m) {
  const p = panel(`¿Soltar ${m.nombre}?`);
  p.llenar(h('p', { className: 'parrafo' }, 'No todo se termina, y está bien. Lo que hiciste se queda contigo, en el Archivo.'),
    h('div', { className: 'fila' }, boton('Despedirme', async () => {
      p.cerrar();
      if (cuarto && !sin3D) { if (cerca) await new Promise(si => { cuarto.regresar(); setTimeout(si, 1250); }); await cuarto.despedir(m.id); }
      await soltarProyecto(m.id); avisar(`Hasta luego, ${m.nombre}.`, { texto: 'Traer de vuelta', hacer: () => cambiarProyecto(m.id, { guardada: false, soltado: undefined }) });
    }, 'boton rojo'), boton('Todavía no', () => p.cerrar(), 'lineal')));
}
/** Cambió la tinta de unos ojos. */
async function alPintar(id, trazos) {
  if (id === 'daruma') { await pintarDaruma(trazos); return verFrente(id); }
  const m = await leerMesa(id), antes = ojosDe(m), ahora = ojosDe({ trazos });
  if (!antes && ahora && (await enCurso()).length >= MAX_EN_CURSO) { avisar(`Ya tienes ${MAX_EN_CURSO} proyectos en curso. Termina o suelta uno y vuelve por este.`); return poner(); }
  await cambiarProyecto(id, { trazos });
  verFrente(id); clearTimeout(pregunta);
  // Se espera a que levante el dedo un rato, por si está pintando con varios trazos.
  if (ahora === 1 && antes === 0 && !m.quiero) pregunta = setTimeout(() => lograr(id), 1500);
  if (ahora === 2) pregunta = setTimeout(async () => {
    const x = await leerMesa(id); if (ojosDe(x) !== 2 || x.terminado) return;
    if (cerca === id) { cuarto.brincar(id); await new Promise(si => setTimeout(si, 900)); cuarto.regresar(); await new Promise(si => setTimeout(si, 1200)); }
    await cambiarProyecto(id, { terminado: new Date().toISOString() });
    avisar(`Terminaste ${x.nombre}. Se va a la repisa.`, { texto: 'Todavía no', hacer: () => cambiarProyecto(id, { terminado: undefined, trazos: x.trazos.filter(t => t.ojo === x.trazos[0].ojo) }) });
  }, 1800);
}

function abrirCuarto() {
  return cargando ??= import('../cuarto/cuarto.js').then(m => m.montar(caja, {
    alTocar: x => x?.id ? verDaruma(x.id) : x?.afiche && panelAfiche(x.afiche),
    alPintar, alAcercar: verFrente,
    alDesordenar: si => { acomodar.hidden = !si; },
    alAvanzar: n => { carga.textContent = `Abriendo el taller… ${Math.round(n * 100)} %`; },
  })).then(c => {
    cuarto = c;
    caja.classList.add('lista'); carga.remove();
    c.lienzo.addEventListener('webglcontextlost', e => { e.preventDefault(); caer('El cuarto en 3D se cerró. Aquí está todo en una lista.'); });
  }).catch(e => { console.warn(e); caer(navigator.onLine ? 'No se pudo abrir el cuarto en 3D. Aquí está todo en una lista.' : 'Sin conexión no pude bajar el cuarto. Aquí está todo en una lista.'); });
}
/** Una sola puerta: una idea va al cuaderno y algo hecho se vuelve un daruma. */
function anotarAlgo() {
  const p = panel('¿Qué quieres anotar?');
  const opcion = (texto, queda, abrir) => h('button', { type: 'button', className: 'opcion', onclick: () => { p.cerrar(); abrir(); } }, texto, h('span', { className: 'dato' }, queda));
  p.llenar(h('div', { className: 'opciones-mesa' }, opcion('Una idea', 'Queda en tu cuaderno', () => abrirHoja()), opcion('Algo que hice', 'Se vuelve un daruma', () => marcarHecho())));
}
function caer(texto) { sin3D = true; cuarto = null; cerca = null; frente.hidden = true; pie.hidden = false; avisar(texto); poner(); }

let turno = 0;
async function poner() {
  const mio = ++turno, lista = await mesas(), hechos_ = await hechos();
  nodo.classList.toggle('plano', sin3D);
  if (sin3D) caja.replaceChildren(h('h1', {}, 'Tu taller'),
    h('ul', { className: 'lista-mesas' }, lista.map(m => h('li', {}, h('a', { className: 'entrar', href: '#mesa/' + m.id }, h('strong', {}, m.nombre), h('span', { className: 'dato' }, comoVa(m)))))),
    hechos_.length > 0 && h('details', { open: true }, h('summary', {}, `Lo que has hecho, ${hechos_.length}`), h('ul', { className: 'lista-mesas' }, [...hechos_].reverse().map(d => h('li', {}, h('button', { type: 'button', className: 'entrar', onclick: () => verDaruma(d.id) }, h('strong', {}, d.titulo), h('span', { className: 'dato' }, `${d.tam === 'm' ? 'Mediano' : 'Pequeño'}, ${fechaNota(d.cuando)}`)))))) || '');
  else if (cuarto) {
    const viejo = await ojosDaruma(), muro = await misAfiches();
    if (mio !== turno || !cuarto) return;
    cuarto.poner({ viejo, grandes: lista.map((m, i) => ({ id: m.id, nombre: m.nombre, trazos: m.trazos || [], terminado: !!m.terminado, kanji: [4, 1, 5, 7, 6, 0, 2, 3][i % 8] })), hechos: hechos_ }, recien.tomar());
    cuarto.afiches(muro);
  }
  const vio = localStorage.getItem('illumi.taller.pista');
  pie.replaceChildren(...[!sin3D && !vio && pista, acomodar,
    tira(h('a', { href: '#hacer' }, 'Por hacer'), h('a', { href: '#cuaderno' }, 'Cuaderno'), lista.length ? boton('Proyectos', () => escogerMesa(soltar)) : boton('Proyecto', nuevoProyecto), boton('Anotar', anotarAlgo, 'rojo'))].filter(Boolean));
}
caja.addEventListener('pointerup', () => { if (cuarto) { localStorage.setItem('illumi.taller.pista', '1'); setTimeout(() => pista.remove(), 4000); } }, { once: true });

export async function verTaller() {
  if (!sin3D) abrirCuarto().then(poner);
  await poner();
  return [h('h1', { className: 'oculto' }, 'Taller'), nodo];
}
/** Al entrar y al salir de esta pantalla. */
export const alMostrar = si => { if (!si) clearTimeout(pregunta); cuarto?.mostrar(si); };
