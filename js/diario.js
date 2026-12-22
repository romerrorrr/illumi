// El diario vive en un repositorio privado. La app escribe con la llave que rom pega una sola vez.
const API = 'https://api.github.com/repos/romerrorrr/illumi-diario';
const LLAVE = 'illumi.llave';

export const llave = {
  leer: () => localStorage.getItem(LLAVE) || '',
  guardar: v => localStorage.setItem(LLAVE, v),
  quitar: () => localStorage.removeItem(LLAVE),
};

const aBase64 = texto => {
  let s = '';
  for (const b of new TextEncoder().encode(texto)) s += String.fromCharCode(b);
  return btoa(s);
};

export class ErrorDiario extends Error {
  constructor(tipo, mensaje) { super(mensaje); this.tipo = tipo; }
}

async function pedir(ruta, opciones = {}) {
  const corte = new AbortController();
  const reloj = setTimeout(() => corte.abort(), 20000);
  let r;
  try {
    r = await fetch(API + ruta, {
      cache: 'no-store',
      ...opciones,
      signal: corte.signal,
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${llave.leer()}`, 'X-GitHub-Api-Version': '2022-11-28' },
    });
  } catch {
    throw new ErrorDiario('red', 'GitHub no contestó.');
  } finally {
    clearTimeout(reloj);
  }
  if (r.ok) return r.json();
  if (r.status === 401) throw new ErrorDiario('llave', 'GitHub no reconoce esa llave. Revisa que la copiaste completa.');
  if (r.status === 403) throw new ErrorDiario('permiso', 'La llave no tiene permiso. En GitHub dale Contents: Read and write.');
  if (r.status === 404) throw new ErrorDiario('no-esta', 'La llave no alcanza a ver illumi-diario. Revisa que lo escogiste al crearla.');
  throw new ErrorDiario(r.status === 409 || r.status === 422 ? 'choque' : 'otro', `GitHub contestó con un error (${r.status}).`);
}

/** Pide lo mismo varias veces para saber qué tan estable es la conexión. */
export async function medir(veces = 5) {
  const ms = [];
  let fallos = 0;
  for (let i = 0; i < veces; i++) {
    const t = performance.now();
    try { await pedir(''); ms.push(Math.round(performance.now() - t)); }
    catch (e) { if (e.tipo !== 'red') throw e; fallos++; }
  }
  ms.sort((a, b) => a - b);
  return { veces, fallos, mediana: ms[ms.length >> 1] ?? null };
}

/** Crea o reemplaza un archivo. Si otro lo cambió en medio, vuelve a leerlo y repite una vez. */
export async function escribir(ruta, datos, mensaje, intento = 0) {
  let sha;
  try { sha = (await pedir(`/contents/${ruta}`)).sha; }
  catch (e) { if (e.tipo !== 'no-esta') throw e; }
  try {
    await pedir(`/contents/${ruta}`, {
      method: 'PUT',
      body: JSON.stringify({ message: mensaje, content: aBase64(JSON.stringify(datos, null, 2) + '\n'), sha }),
    });
  } catch (e) {
    if (e.tipo === 'choque' && intento < 1) return escribir(ruta, datos, mensaje, intento + 1);
    throw e;
  }
}
