// Sube lo que rom escribió y baja el feed. Lo que está en el celular y no ha subido siempre gana.
import { todos, uno, claves, poner, quitar } from './almacen.js';
import { llave, listar, bajar, bajarJson, escribir, borrar } from './diario.js';

const TIPOS = { jpg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', mp4: 'video/mp4', mov: 'video/quicktime', m4a: 'audio/mp4', mp3: 'audio/mpeg', wav: 'audio/wav', webm: 'audio/webm', pdf: 'application/pdf' };
const tipoDe = ruta => TIPOS[ruta.split('.').pop()] || 'application/octet-stream';
const RECIENTE = 2 * 60 * 1000;

export const estado = { andando: false, error: null, ultima: +localStorage.getItem('illumi.ultima') || 0 };
export const rutasDe = dia => [
  dia.principal.imagen, ...(dia.principal.cartas || []).map(c => c.imagen), ...dia.principal.lectura.map(s => s.imagen), ...dia.extras.map(e => e.imagen),
].filter(Boolean).map(i => 'feed/img/' + i.archivo);

const oyentes = new Set();
export const alCambiar = f => { oyentes.add(f); return () => oyentes.delete(f); };
const contar = que => oyentes.forEach(f => f(que));

// Lo que se escribe en el celular, en el orden en que sube, y cómo se llama en el historial del diario.
const MIAS = { gustos: 'Me gusta', notas: 'Nota', hilos: 'Hilo escogido', senales: 'Señal', subrayados: 'Subrayado', domingos: 'Domingo', darumas: 'Daruma', muro: 'Muro', mesas: 'Mesa' };
export const pendientes = async () => (await Promise.all(Object.keys(MIAS).map(todos))).flat().filter(x => x.pendiente).length;

/** Lo que va a GitHub, sin los datos que solo usa el celular. */
const limpio = ({ id, pendiente, version, sha, subida, borrada, ...resto }) => resto;

async function subirUna(tabla, cosa) {
  const ruta = `${tabla}/${cosa.id}.json`;
  let sha;
  if (cosa.borrada) {
    for (const a of cosa.archivos || []) await borrar(a.ruta, 'Quitar archivo');
    await borrar(ruta, 'Quitar');
  } else {
    for (const a of cosa.archivos || []) {
      const g = await uno('archivos', a.ruta);
      if (g && !g.subido) {
        await escribir(a.ruta, g.datos, 'Archivo del cuaderno');
        await poner('archivos', { ...g, subido: true });
      }
    }
    for (const r of cosa.sobran || []) await borrar(r, 'Quitar archivo');
    const { sobran, ...datos } = limpio(cosa);
    sha = await escribir(ruta, datos, MIAS[tabla], cosa.sha);
  }
  // Si rom la cambió mientras subía, queda pendiente para la próxima vuelta.
  const ahora = await uno(tabla, cosa.id);
  if (ahora?.version !== cosa.version) { if (ahora) await poner(tabla, { ...ahora, sha }); return; }
  if (cosa.borrada) {
    for (const a of cosa.archivos || []) await quitar('archivos', a.ruta);
    await quitar(tabla, cosa.id);
  } else {
    const { sobran, ...queda } = cosa;
    await poner(tabla, { ...queda, sha, pendiente: false, subida: Date.now() });
  }
}

/** Una cosa que GitHub no acepta no detiene a las demás. Devuelve el primer problema, si hubo. */
async function subir(tabla) {
  let falla = null;
  for (const cosa of (await todos(tabla)).filter(x => x.pendiente)) {
    try { await subirUna(tabla, cosa); }
    catch (e) { if (['red', 'llave', 'permiso', 'no-esta'].includes(e.tipo)) throw e; falla ??= e; }
  }
  return falla;
}

async function bajarTabla(tabla, arbol) {
  const locales = new Map((await todos(tabla)).map(x => [x.id, x]));
  const quieta = x => !x.pendiente && Date.now() - (x.subida || 0) > RECIENTE;
  const remotas = new Set();
  for (const [ruta, sha] of arbol) {
    const id = ruta.match(new RegExp(`^${tabla}/([^/]+)\\.json$`))?.[1];
    if (!id) continue;
    remotas.add(id);
    const l = locales.get(id);
    if (l && (l.sha === sha || !quieta(l))) continue;
    const cosa = { ...await bajarJson(sha), id, sha, version: 0 };
    const ahora = await uno(tabla, id);
    if (!ahora?.pendiente) await poner(tabla, cosa);
  }
  for (const l of locales.values()) if (!remotas.has(l.id) && quieta(l) && !(await uno(tabla, l.id))?.pendiente) await quitar(tabla, l.id);
}

async function bajarDias(arbol) {
  const locales = new Map((await todos('dias')).map(d => [d.fecha, d.sha]));
  const rutas = [...arbol].filter(([r]) => /^feed\/\d{4}-\d\d-\d\d\.json$/.test(r)).sort().reverse();
  for (const [ruta, sha] of rutas) {
    const fecha = ruta.slice(5, 15);
    if (locales.get(fecha) === sha) continue;
    await poner('dias', { ...await bajarJson(sha), fecha, sha });
    contar('datos');
  }
}

const DESDE_LAS = 8;
/** Si un día entre semana amanece sin feed, se publica el primero de la reserva. Devuelve si usó uno. */
async function usarReserva(arbol) {
  const ahora = new Date(), hoy = ahora.toLocaleDateString('sv'), ruta = `feed/${hoy}.json`;
  if ([0, 6].includes(ahora.getDay()) || ahora.getHours() < DESDE_LAS || arbol.has(ruta)) return;
  const guardado = [...arbol].filter(([r]) => /^feed\/reserva\/[^/]+\.json$/.test(r)).sort()[0];
  if (!guardado) return;
  const { ruta: paso, ...d } = await bajarJson(guardado[1]);
  // La pieza que toca de la ruta se cuenta al publicarla, no al prepararla.
  if (paso) {
    const r = await uno('rutas', paso.id), n = (await todos('dias')).filter(x => x.ruta?.id === paso.id).length + 1;
    if (r && n <= r.dias) d.ruta = { ...paso, paso: n };
  }
  try { arbol.set(ruta, await escribir(ruta, { fecha: hoy, ...d, reserva: true }, `Día ${hoy}: de la reserva`, undefined, false)); }
  catch (e) { if (e.tipo === 'choque') return; throw e; } // Ya lo publicó alguien más.
  await borrar(guardado[0], 'Reserva usada');
  await bajarDias(arbol);
}

const GRUPOS = 24;
async function bajarArchivos(arbol) {
  const tengo = new Set(await claves('archivos'));
  const dias = (await todos('dias')).sort((a, b) => b.fecha.localeCompare(a.fecha));
  const notas = (await todos('notas')).filter(n => !n.borrada);
  const mesas = await todos('mesas'), mios = [...await todos('darumas'), ...await todos('muro')].filter(x => !x.borrada);
  const ojo = (await todos('ojo')).flatMap(o => o.imagenes.map(i => 'ojo/img/' + i.archivo));
  // Del muro para mirar bajan los últimos grupos y todo lo que gustó.
  const gusta = new Set((await todos('senales')).filter(s => s.mirar && (s.reaccion === 'encanta' || s.reaccion === 'si')).map(s => s.id));
  const mirar = (await todos('mirar')).sort((a, b) => b.id.localeCompare(a.id)).flatMap((g, n) => g.imagenes.filter(i => n < GRUPOS || gusta.has('mirar-' + i.id)).map(i => 'mirar/img/' + i.archivo));
  const yo = (await todos('yo')).flatMap(g => g.temas.flatMap(t => t.imagenes.flat()));
  for (const ruta of [...dias.slice(0, 1).flatMap(rutasDe), ...yo, ...mirar, ...dias.slice(1).flatMap(rutasDe), ...mios.filter(x => x.ruta).map(x => x.ruta), ...[...mios, ...notas, ...mesas].flatMap(n => (n.archivos || []).map(a => a.ruta)), ...mesas.flatMap(m => (m.piezas || []).map(p => p.ruta).filter(Boolean)), ...ojo]) {
    if (tengo.has(ruta) || !arbol.has(ruta)) continue;
    await poner('archivos', { ruta, tipo: tipoDe(ruta), datos: await bajar(arbol.get(ruta)), subido: true });
    contar('datos');
  }
}

let otra = false, reintento, fallas = 0;
/** Si algo no pudo subir, prueba otra vez solo: a los 30 segundos, al minuto, y así hasta cada 5 minutos. */
function reintentar() {
  clearTimeout(reintento);
  if (!estado.error) { fallas = 0; return; }
  if (estado.error.tipo !== 'llave') reintento = setTimeout(sincronizar, Math.min(300, 30 * 2 ** fallas++) * 1000);
}
export async function sincronizar() {
  if (!llave.leer()) return;
  if (estado.andando) { otra = true; return; }
  estado.andando = true;
  contar('estado');
  try {
    let falla;
    do {
      otra = false;
      falla = null;
      for (const t of Object.keys(MIAS)) { const f = await subir(t); falla ??= f; }
      const arbol = await listar();
      await bajarDias(arbol);
      for (const t of [...Object.keys(MIAS), 'retos', 'rutas', 'ojo', 'anual', 'semanas', 'mirar', 'yo']) await bajarTabla(t, arbol);
      await usarReserva(arbol);
      contar('datos');
      await bajarArchivos(arbol);
    } while (otra);
    estado.error = falla;
    estado.ultima = Date.now();
    localStorage.setItem('illumi.ultima', estado.ultima);
  } catch (e) {
    estado.error = e;
  }
  estado.andando = false;
  reintentar();
  contar('estado');
}

/** Guarda en el celular y deja el cambio en la fila para subir. */
export async function anotar(tabla, cosa) {
  await poner(tabla, { ...cosa, pendiente: true, version: Date.now() + Math.random() });
  contar('datos');
  sincronizar();
}
