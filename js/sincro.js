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

export const pendientes = async () => [...await todos('notas'), ...await todos('gustos'), ...await todos('hilos'), ...await todos('senales'), ...await todos('mesas'), ...await todos('subrayados'), ...await todos('domingos')].filter(x => x.pendiente).length;

/** Lo que va a GitHub, sin los datos que solo usa el celular. */
const limpio = ({ id, pendiente, version, sha, subida, borrada, ...resto }) => resto;

async function subir(tabla) {
  for (const cosa of (await todos(tabla)).filter(x => x.pendiente)) {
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
      sha = await escribir(ruta, datos, { notas: 'Nota', gustos: 'Me gusta', hilos: 'Hilo escogido', senales: 'Señal', mesas: 'Mesa', subrayados: 'Subrayado', domingos: 'Domingo' }[tabla], cosa.sha);
    }
    // Si rom la cambió mientras subía, queda pendiente para la próxima vuelta.
    const ahora = await uno(tabla, cosa.id);
    if (ahora?.version !== cosa.version) { if (ahora) await poner(tabla, { ...ahora, sha }); continue; }
    if (cosa.borrada) {
      for (const a of cosa.archivos || []) await quitar('archivos', a.ruta);
      await quitar(tabla, cosa.id);
    } else {
      const { sobran, ...queda } = cosa;
      await poner(tabla, { ...queda, sha, pendiente: false, subida: Date.now() });
    }
  }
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

async function bajarArchivos(arbol) {
  const tengo = new Set(await claves('archivos'));
  const dias = (await todos('dias')).sort((a, b) => b.fecha.localeCompare(a.fecha));
  const notas = (await todos('notas')).filter(n => !n.borrada);
  const mesas = await todos('mesas');
  const ojo = (await todos('ojo')).flatMap(o => o.imagenes.map(i => 'ojo/img/' + i.archivo));
  for (const ruta of [...dias.flatMap(rutasDe), ...[...notas, ...mesas].flatMap(n => (n.archivos || []).map(a => a.ruta)), ...ojo]) {
    if (tengo.has(ruta) || !arbol.has(ruta)) continue;
    await poner('archivos', { ruta, tipo: tipoDe(ruta), datos: await bajar(arbol.get(ruta)), subido: true });
    contar('datos');
  }
}

let otra = false;
export async function sincronizar() {
  if (!llave.leer()) return;
  if (estado.andando) { otra = true; return; }
  estado.andando = true;
  contar('estado');
  try {
    do {
      otra = false;
      await subir('gustos');
      await subir('notas');
      await subir('hilos');
      await subir('senales');
      await subir('subrayados');
      await subir('domingos');
      await subir('mesas');
      const arbol = await listar();
      await bajarDias(arbol);
      await bajarTabla('gustos', arbol);
      await bajarTabla('notas', arbol);
      await bajarTabla('hilos', arbol);
      await bajarTabla('retos', arbol);
      await bajarTabla('senales', arbol);
      await bajarTabla('subrayados', arbol);
      await bajarTabla('domingos', arbol);
      await bajarTabla('mesas', arbol);
      await bajarTabla('rutas', arbol);
      await bajarTabla('ojo', arbol);
      contar('datos');
      await bajarArchivos(arbol);
    } while (otra);
    estado.error = null;
    estado.ultima = Date.now();
    localStorage.setItem('illumi.ultima', estado.ultima);
  } catch (e) {
    estado.error = e;
  }
  estado.andando = false;
  contar('estado');
}

/** Guarda en el celular y deja el cambio en la fila para subir. */
export async function anotar(tabla, cosa) {
  await poner(tabla, { ...cosa, pendiente: true, version: Date.now() + Math.random() });
  contar('datos');
  sincronizar();
}
