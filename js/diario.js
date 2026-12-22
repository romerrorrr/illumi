// El diario vive en un repositorio privado. La app entra con la llave que rom pega una sola vez.
const API = 'https://api.github.com/repos/romerrorrr/illumi-diario';
const LLAVE = 'illumi.llave';

export const llave = {
  leer: () => localStorage.getItem(LLAVE) || '',
  guardar: v => localStorage.setItem(LLAVE, v),
  quitar: () => localStorage.removeItem(LLAVE),
};

export class ErrorDiario extends Error {
  constructor(tipo, mensaje) { super(mensaje); this.tipo = tipo; }
}

async function pedir(ruta, { tipo = 'json', espera = 30000, ...opciones } = {}) {
  const corte = new AbortController();
  const reloj = setTimeout(() => corte.abort(), espera);
  try {
    const r = await fetch(API + ruta, {
      cache: 'no-store',
      ...opciones,
      signal: corte.signal,
      headers: {
        Accept: tipo === 'bytes' ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
        Authorization: `Bearer ${llave.leer()}`,
        'X-GitHub-Api-Version': '2022-11-28',
      },
    });
    if (r.ok) return tipo === 'bytes' ? await r.arrayBuffer() : await r.json();
    if (r.status === 401) throw new ErrorDiario('llave', 'GitHub no reconoce la llave. Puede estar incompleta o vencida.');
    if (r.status === 403) throw new ErrorDiario('permiso', 'GitHub no dio permiso. Revisa que la llave tenga Contents: Read and write.');
    if (r.status === 404) throw new ErrorDiario('no-esta', 'La llave no alcanza a ver illumi-diario.');
    throw new ErrorDiario(r.status === 409 || r.status === 422 ? 'choque' : 'otro', `GitHub contestó con un error (${r.status}).`);
  } catch (e) {
    if (e instanceof ErrorDiario) throw e;
    throw new ErrorDiario('red', 'No hay conexión con GitHub.');
  } finally {
    clearTimeout(reloj);
  }
}

/** Todos los archivos del diario: Map de ruta a sha. */
export async function listar() {
  const r = await pedir('/git/trees/main?recursive=1');
  return new Map(r.tree.filter(x => x.type === 'blob').map(x => [x.path, x.sha]));
}

export const bajar = sha => pedir(`/git/blobs/${sha}`, { tipo: 'bytes', espera: 120000 });
export const bajarJson = async sha => JSON.parse(new TextDecoder().decode(await bajar(sha)));

const aBase64 = bytes => new Promise((si, no) => {
  const l = new FileReader();
  l.onload = () => si(l.result.slice(l.result.indexOf(',') + 1));
  l.onerror = () => no(l.error);
  l.readAsDataURL(new Blob([bytes]));
});

async function shaActual(ruta) {
  try { return (await pedir(`/contents/${ruta}`)).sha; }
  catch (e) { if (e.tipo === 'no-esta') return undefined; throw e; }
}

/** Crea o reemplaza un archivo y devuelve su sha. Si el sha guardado ya no sirve, pregunta el actual y repite una vez. */
export async function escribir(ruta, contenido, mensaje, sha, repetir = true) {
  const bytes = contenido instanceof ArrayBuffer ? contenido : new TextEncoder().encode(JSON.stringify(contenido, null, 2) + '\n');
  try {
    const r = await pedir(`/contents/${ruta}`, {
      method: 'PUT', espera: 180000,
      body: JSON.stringify({ message: mensaje, content: await aBase64(bytes), sha }),
    });
    return r.content.sha;
  } catch (e) {
    if (e.tipo === 'choque' && repetir) return escribir(ruta, contenido, mensaje, await shaActual(ruta), false);
    throw e;
  }
}

export async function borrar(ruta, mensaje) {
  for (let vez = 0; ; vez++) {
    const sha = await shaActual(ruta);
    if (!sha) return;
    try { await pedir(`/contents/${ruta}`, { method: 'DELETE', body: JSON.stringify({ message: mensaje, sha }) }); return; }
    catch (e) { if (e.tipo !== 'choque' || vez) throw e; }
  }
}
