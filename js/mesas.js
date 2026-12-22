// Las mesas del taller: una por proyecto. Cada mesa es un solo archivo con todo lo que tiene encima.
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

const nueva = async nombre => {
  const creada = new Date().toISOString(), m = { id: 'm' + creada.replace(/\D/g, '').slice(0, 17), nombre, creada, piezas: [], archivos: [] };
  await guardarMesa(m);
  return m;
};
/** Crea una mesa ya llena y entra en ella. */
export async function mesaCon(nombre, piezas) {
  const m = await nueva(nombre);
  // En dos columnas, cada cosa debajo de la más corta.
  const fondo = [0, 0];
  const puestas = vestir(piezas).map(p => { const i = fondo[1] < fondo[0] ? 1 : 0, alto = p.alto || 60 + Math.ceil(p.texto.length / 26) * 25, y = fondo[i]; fondo[i] += alto + 32; return { w: 260, ...p, alto, x: i * 296, y }; });
  await llevar(m.id, puestas, []);
  location.hash = '#mesa/' + m.id;
}
const vestir = piezas => piezas.map((p, i) => ({ x: 0, y: 0, ...p, id: Date.now().toString(36) + i.toString(36) + Math.random().toString(36).slice(2, 5), cuando: p.cuando || new Date().toISOString() }));

/** Pregunta a qué mesa va algo y lo lleva. Devuelve false si se cierra sin escoger. */
export function aMesa(piezas, archivos = []) {
  if (faltaBajar()) { avisar('Estoy bajando tus mesas. Prueba en un momento.'); return Promise.resolve(false); }
  return new Promise(async si => {
    let hecho = false;
    const lista = await mesas(), p = panel('¿A qué mesa?', { alCerrar: () => { if (!hecho) si(false); } });
    const poner = async m => { await llevar(m.id, vestir(piezas), archivos); avisar(`Está en ${m.nombre}.`, { texto: 'Ir a la mesa', hacer: () => { location.hash = '#mesa/' + m.id; } }); si(true); };
    p.llenar(h('ul', { className: 'lista-mesas' }, lista.map(m => h('li', {}, h('button', { type: 'button', className: 'entrar', onclick: () => { hecho = true; p.cerrar(); poner(m); } }, h('strong', {}, m.nombre))))),
      h('button', { type: 'button', className: 'boton', onclick: async () => {
        hecho = true; p.cerrar();
        const nombre = await pedirTexto({ titulo: 'Nueva mesa', ayuda: 'El nombre del proyecto', corto: true, boton: 'Crear' });
        if (nombre) poner(await nueva(nombre)); else si(false);
      } }, 'Nueva mesa'));
  });
}

export async function nuevaMesa() {
  const nombre = await pedirTexto({ titulo: 'Nueva mesa', valor: '', ayuda: 'El nombre del proyecto', corto: true, boton: 'Crear' });
  if (!nombre) return;
  location.hash = '#mesa/' + (await nueva(nombre)).id;
}

/** Todas las mesas, para entrar, crear o archivar la que ya terminó. */
export async function escogerMesa(alCambiar) {
  const lista = await todas(), vivas = lista.filter(m => !m.guardada), guardadas = lista.filter(m => m.guardada);
  const cuantas = m => m.piezas.length === 1 ? '1 cosa' : m.piezas.length ? m.piezas.length + ' cosas' : 'Vacía';
  const p = panel('Tus mesas');
  const cambiar = async (m, guardada) => { p.cerrar(); await guardarMesa({ ...m, guardada }, true); alCambiar?.(); if (guardada) avisar(`Archivaste ${m.nombre}.`, { texto: 'Deshacer', hacer: () => cambiar(m, false) }); };
  p.llenar(
    h('ul', { className: 'lista-mesas' }, vivas.map(m => h('li', {},
      h('button', { type: 'button', className: 'entrar', onclick: () => { p.cerrar(); location.hash = '#mesa/' + m.id; } }, h('strong', {}, m.nombre), h('span', { className: 'dato' }, cuantas(m))),
      vivas.length > 1 && h('button', { type: 'button', className: 'lineal', 'aria-label': 'Archivar la mesa ' + m.nombre, onclick: () => cambiar(m, true) }, 'Archivar')))),
    guardadas.length > 0 && dato('Archivadas'),
    guardadas.length > 0 && h('ul', { className: 'lista-mesas' }, guardadas.map(m => h('li', {}, h('span', { className: 'entrar' }, h('strong', {}, m.nombre), h('span', { className: 'dato' }, cuantas(m))),
      h('button', { type: 'button', className: 'lineal', onclick: () => cambiar(m, false) }, 'Sacar')))),
    h('button', { type: 'button', className: 'boton rojo', onclick: () => { p.cerrar(); nuevaMesa(); } }, 'Nueva mesa'));
}

/* Los ojos del Daruma viajan con las mesas. */
export const ojosDaruma = async () => (await uno('mesas', 'daruma'))?.trazos || [];
export const pintarDaruma = async trazos => anotar('mesas', { ...await uno('mesas', 'daruma'), id: 'daruma', trazos, cuando: new Date().toISOString() });
