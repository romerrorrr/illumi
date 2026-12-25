// Los proyectos del taller. Cada uno tiene un daruma grande y una mesa, y todo cabe en un solo archivo.
// Los ojos dicen en qué va: ninguno, una idea sin empezar; uno, en curso; dos, terminado.
import { todos, uno, poner, quitar } from './almacen.js';
import { sincronizar, anotar, estado } from './sincro.js';
import { llave } from './diario.js';
import { h, avisar, dato } from './util.js';
import { panel, pedirTexto } from './panel.js';

// Las dos que ya están puestas en el estudio existen desde el principio, aunque estén vacías.
const PUESTAS = [{ id: 'revista', nombre: 'Revista', creada: '2026-12-22T00:00:00.000Z' }, { id: 'expo', nombre: 'Expo', creada: '2026-12-22T00:00:01.000Z' }];
const ULTIMA = 'illumi.mesa';

async function todas() {
  const m = new Map(PUESTAS.map(x => [x.id, { ...x, piezas: [], archivos: [] }]));
  for (const x of await todos('mesas')) if (x.id !== 'daruma') m.set(x.id, x);
  return [...m.values()].sort((a, b) => a.creada.localeCompare(b.creada));
}
export const mesas = async () => (await todas()).filter(m => !m.guardada);
export const leerMesa = async id => (await todas()).find(m => m.id === id);
/** En un celular recién conectado hay que bajar primero lo que ya existe, para no escribirle encima. */
export const faltaBajar = () => !!llave.leer() && !estado.ultima;

export const ultima = { leer: () => localStorage.getItem(ULTIMA), poner: id => localStorage.setItem(ULTIMA, id) };

let espera;
/** Guarda en el celular al instante; sube cuando pasan unos segundos sin cambios. */
export async function guardarMesa(mesa, ya) {
  await poner('mesas', { ...await uno('mesas', mesa.id), ...mesa, pendiente: true, version: Date.now() + Math.random() });
  clearTimeout(espera);
  if (ya) sincronizar(); else espera = setTimeout(sincronizar, 6000);
}

/** Al salir de una mesa se sueltan los archivos que ya nadie usa. */
export async function cerrarMesa(mesa) {
  const usa = m => new Set(m.piezas.map(p => p.ruta).filter(Boolean));
  const mios = usa(mesa), otras = new Set((await todas()).filter(m => m.id !== mesa.id).flatMap(m => [...usa(m)]));
  const sueltos = mesa.archivos.filter(a => !mios.has(a.ruta));
  if (!sueltos.length) return;
  const sobran = sueltos.map(a => a.ruta).filter(r => !otras.has(r));
  mesa.archivos = mesa.archivos.filter(a => mios.has(a.ruta));
  const antes = await uno('mesas', mesa.id);
  await guardarMesa({ ...mesa, sobran: [...(antes?.sobran || []), ...sobran] }, true);
  for (const r of sobran) await quitar('archivos', r);
}

/** Lleva piezas a otra mesa: caen debajo de lo que ya hay. */
export async function llevar(id, piezas, archivos) {
  const m = await leerMesa(id), abajo = Math.max(0, ...m.piezas.map(p => p.y + (p.alto || p.w))) + 60;
  const x0 = Math.min(...piezas.map(p => p.x)), y0 = Math.min(...piezas.map(p => p.y)), z = Math.max(0, ...m.piezas.map(p => p.z || 0));
  const rutas = new Set(piezas.map(p => p.ruta));
  await guardarMesa({ ...m, piezas: [...m.piezas, ...piezas.map((p, i) => ({ ...p, x: p.x - x0, y: p.y - y0 + abajo, z: z + i + 1 }))],
    archivos: [...m.archivos, ...archivos.filter(a => rutas.has(a.ruta) && !m.archivos.some(b => b.ruta === a.ruta))] });
  return m.nombre;
}

/** Cuántos ojos tiene pintados. */
export const ojosDe = m => new Set((m.trazos || []).map(t => t.ojo)).size;
export const MAX_EN_CURSO = 3;
export const enCurso = async () => (await mesas()).filter(m => ojosDe(m) === 1 && !m.terminado);
export const comoVa = m => m.guardada ? m.soltado ? 'Lo soltaste' : 'Archivado' : m.terminado ? 'Terminado' : ojosDe(m) ? 'En curso' : 'Una idea sin empezar';
/** Cambia los datos de un proyecto sin tocar lo que tiene encima su mesa. */
export async function cambiarProyecto(id, cambio) {
  const m = { ...await leerMesa(id), ...cambio };
  await anotar('mesas', m);
  return m;
}
export async function crearProyecto(nombre, mas = {}) { const m = { ...await nueva(nombre), ...mas }; await anotar('mesas', m); return m; }
/** Sale del cuarto y queda en el Archivo, con todo lo suyo. */
export const soltarProyecto = id => cambiarProyecto(id, { guardada: true, soltado: new Date().toISOString() });

const nueva = async (nombre, mas = {}) => {
  const creada = new Date().toISOString(), m = { id: 'm' + creada.replace(/\D/g, '').slice(0, 17), nombre, creada, piezas: [], archivos: [], trazos: [], ...mas };
  await guardarMesa(m);
  return m;
};
/** Crea una mesa ya llena y entra en ella. */
export async function mesaCon(nombre, piezas, mas) {
  const m = await nueva(nombre, mas);
  // En dos columnas, cada cosa debajo de la más corta.
  const fondo = [0, 0];
  const puestas = vestir(piezas).map(p => { const i = fondo[1] < fondo[0] ? 1 : 0, alto = p.alto || 60 + Math.ceil(p.texto.length / 26) * 25, y = fondo[i]; fondo[i] += alto + 32 + (p.tipo === 'foto' && p.texto ? 8 + Math.ceil(p.texto.length / 32) * 19 : 0); return { w: 260, ...p, alto, x: i * 296, y }; });
  await llevar(m.id, puestas, []);
  location.hash = '#mesa/' + m.id;
}
const vestir = piezas => piezas.map((p, i) => ({ x: 0, y: 0, ...p, id: Date.now().toString(36) + i.toString(36) + Math.random().toString(36).slice(2, 5), cuando: p.cuando || new Date().toISOString() }));

/** Pregunta a qué mesa va algo y lo lleva. Devuelve false si se cierra sin escoger. */
export function aMesa(piezas, archivos = []) {
  if (faltaBajar()) { avisar('Estoy bajando tus mesas. Prueba en un momento.'); return Promise.resolve(false); }
  return new Promise(async si => {
    let hecho = false;
    const lista = await mesas(), p = panel('¿A qué proyecto?', { alCerrar: () => { if (!hecho) si(false); } });
    const poner = async m => { await llevar(m.id, vestir(piezas), archivos); avisar(`Está en ${m.nombre}.`, { texto: 'Ir a la mesa', hacer: () => { location.hash = '#mesa/' + m.id; } }); si(true); };
    p.llenar(h('ul', { className: 'lista-mesas' }, lista.map(m => h('li', {}, h('button', { type: 'button', className: 'entrar', onclick: () => { hecho = true; p.cerrar(); poner(m); } }, h('strong', {}, m.nombre))))),
      h('button', { type: 'button', className: 'boton', onclick: async () => {
        hecho = true; p.cerrar();
        const nombre = await pedirTexto({ titulo: 'Nuevo proyecto', ayuda: '¿Cómo se llama?', corto: true, boton: 'Crear' });
        if (nombre) poner(await nueva(nombre)); else si(false);
      } }, 'Nuevo proyecto'));
  });
}

/** Cambia el nombre y lo que quieres lograr. Devuelve si se guardó. */
export async function editarProyecto(id, alSoltar) {
  const m = await leerMesa(id);
  return new Promise(si => {
    let listo = false;
    const p = panel('Editar proyecto', { alCerrar: () => si(listo) });
    const nombre = h('input', { id: 'pro-nombre', type: 'text', value: m.nombre, autocomplete: 'off' }), quiero = h('textarea', { id: 'pro-quiero', value: m.quiero || '', placeholder: 'Con una frase basta' });
    p.llenar(h('form', { className: 'hecho', onsubmit: async e => {
      e.preventDefault(); if (!nombre.value.trim()) return nombre.focus();
      await cambiarProyecto(id, { nombre: nombre.value.trim(), quiero: quiero.value.trim() || undefined });
      listo = true; p.cerrar(); avisar('Guardado.');
    } }, h('label', { htmlFor: 'pro-nombre' }, 'Nombre'), nombre, h('label', { htmlFor: 'pro-quiero' }, 'Qué quieres lograr'), quiero,
      h('div', { className: 'fila' }, h('button', { type: 'submit', className: 'boton rojo' }, 'Guardar'), !m.terminado && h('button', { type: 'button', className: 'lineal', onclick: () => { p.cerrar(); alSoltar(m); } }, 'Soltarlo'))));
  });
}

/** Todos los proyectos, para entrar, crear, editar o traer de vuelta. */
export async function escogerMesa(alSoltar) {
  const lista = await todas(), vivas = lista.filter(m => !m.guardada && !m.terminado), hechas = lista.filter(m => m.terminado && !m.guardada), sueltas = lista.filter(m => m.guardada);
  const p = panel('Tus proyectos'), entrar = m => { p.cerrar(); location.hash = '#mesa/' + m.id; };
  const fila = (m, boton) => h('li', {}, h('button', { type: 'button', className: 'entrar', onclick: () => entrar(m) }, h('strong', {}, m.nombre), h('span', { className: 'dato' }, comoVa(m) + (m.quiero ? `. ${m.quiero}` : ''))), boton);
  const editar = m => h('button', { type: 'button', className: 'lineal', 'aria-label': 'Editar ' + m.nombre, onclick: async () => { p.cerrar(); if (await editarProyecto(m.id, alSoltar)) escogerMesa(alSoltar); } }, 'Editar');
  p.llenar(
    h('ul', { className: 'lista-mesas' }, vivas.map(m => fila(m, editar(m)))),
    hechas.length > 0 && dato('En la repisa'), hechas.length > 0 && h('ul', { className: 'lista-mesas' }, hechas.map(m => fila(m, editar(m)))),
    sueltas.length > 0 && dato('Fuera del cuarto'),
    sueltas.length > 0 && h('ul', { className: 'lista-mesas' }, sueltas.map(m => fila(m, h('button', { type: 'button', className: 'lineal', onclick: async () => { p.cerrar(); await cambiarProyecto(m.id, { guardada: false, soltado: undefined }); avisar(`${m.nombre} volvió a tu Taller.`); } }, 'Traer de vuelta')))),
    h('button', { type: 'button', className: 'boton rojo', onclick: () => { p.cerrar(); nuevoProyecto(); } }, 'Nuevo proyecto'));
}
/** Nace como una idea, sin ojos. */
export async function nuevoProyecto() {
  const nombre = await pedirTexto({ titulo: 'Nuevo proyecto', ayuda: '¿Cómo se llama?', corto: true, boton: 'Crear' });
  if (!nombre) return;
  await crearProyecto(nombre);
  avisar(`${nombre} llegó a tu Taller, sin ojos.`);
}

/* Los ojos del Daruma viajan con las mesas. */
export const ojosDaruma = async () => (await uno('mesas', 'daruma'))?.trazos || [];
export const pintarDaruma = async trazos => anotar('mesas', { ...await uno('mesas', 'daruma'), id: 'daruma', trazos, cuando: new Date().toISOString() });
