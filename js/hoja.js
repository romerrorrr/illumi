// La hoja para anotar. Se abre desde cualquier pantalla y no pierde lo que escribiste.
import { poner, quitar, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, avisar } from './util.js';
import { dibujar } from './dibujo.js';
import { foto } from './marcas.js';
import { soltarTeclado } from './quieta.js';

export const ETAPAS = ['semilla', 'prueba', 'obra'];

export const MAX_VIDEO = 25 * 1024 * 1024;
const BORRADOR = 'illumi.borrador';
/** Lo que va a medias se guarda aparte por cada referente. Lo que ya traía texto o imagen no lleva borrador. */
const borradorDe = ({ nota, ref, inicial, extra }) => nota || inicial || extra?.recorte?.marcas ? null : ref ? `${BORRADOR}.${extra?.cuentamelo ? 'cuento.' : ''}${ref.id}` : BORRADOR;
const hoja = document.querySelector('#hoja');
const nuevoId = iso => iso.replace(/\D/g, '').slice(0, 17);

/** Las fotos se achican en el celular para que suban rápido. */
export async function achicar(archivo) {
  const url = URL.createObjectURL(archivo);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const e = Math.min(1, 1800 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * e);
    c.height = Math.round(img.naturalHeight * e);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const b = await new Promise(si => c.toBlob(si, 'image/jpeg', 0.84));
    if (!b) throw new Error();
    return b;
  } finally { URL.revokeObjectURL(url); }
}

export async function abrirHoja({ nota, ref, titulo, texto: inicial, extra, alGuardar } = {}) {
  const creada = nota?.creada || new Date().toISOString();
  const id = nota?.id || nuevoId(creada);
  let archivos = [...(nota?.archivos || [])];
  const nuevos = [];
  let guardada = false;
  let etapa = nota?.etapa || extra?.etapa || 'semilla';

  const borrador = borradorDe({ nota, ref, inicial, extra });
  const campo = h('textarea', { id: 'texto', value: nota ? nota.texto : inicial || (borrador && localStorage.getItem(borrador)) || '', placeholder: 'Aunque sea mala…' });
  if (borrador) campo.addEventListener('input', () => localStorage.setItem(borrador, campo.value));
  const mensaje = h('p', { role: 'status', className: 'nota' });
  const tira = h('div', { className: 'tira' });
  const recorte = nota?.recorte || extra?.recorte;
  const pintar = async () => {
    const r = recorte?.imagen && await urlDe('feed/img/' + recorte.imagen);
    tira.replaceChildren(...(r ? [foto(r, '', recorte.marcas)] : []), ...await Promise.all(archivos.map(async a => {
    const src = await urlDe(a.ruta);
    return h('div', { className: a.tipo }, a.tipo === 'video' ? h('video', { src, muted: true, playsInline: true, preload: 'metadata' }) : foto(src, 'Foto', a.marcas),
      a.tipo === 'foto' && h('button', { type: 'button', className: 'lineal', onclick: async () => { const m = await dibujar(src); if (m) { archivos = archivos.map(x => x === a ? { ...a, marcas: m } : x); pintar(); } } }, 'Marcar'),
      h('button', { type: 'button', className: 'lineal', onclick: () => { archivos = archivos.filter(x => x !== a); pintar(); } }, 'Quitar'));
    })));
  };

  const pegar = async (b, tipo, ext) => {
    const ruta = `archivos/${id}-${Date.now()}-${nuevos.length}.${ext}`;
    await poner('archivos', { ruta, tipo: b.type, datos: await b.arrayBuffer(), subido: false });
    nuevos.push(ruta);
    archivos.push({ ruta, tipo });
  };

  const elegir = h('input', { type: 'file', id: 'archivo', accept: 'image/*,video/*', multiple: true, onchange: async () => {
    const elegidos = [...elegir.files];
    elegir.value = '';
    mensaje.textContent = 'Preparando…';
    let problema = '';
    for (const f of elegidos) {
      try {
        const video = f.type.startsWith('video/');
        if (video && f.size > MAX_VIDEO) { problema = 'Ese video pesa más de 25 MB, unos 20 segundos. Recórtalo en Fotos y prueba otra vez.'; continue; }
        const b = video ? f : await achicar(f);
        await pegar(b, video ? 'video' : 'foto', !video ? 'jpg' : f.type === 'video/mp4' ? 'mp4' : 'mov');
      } catch { problema = 'No pude abrir ese archivo.'; }
    }
    mensaje.textContent = problema;
    pintar();
  } });

  const cerrar = () => { soltarTeclado(); hoja.close(); };
  hoja.onclose = async () => {
    // Fotos escogidas que al final no quedaron en la nota.
    for (const r of nuevos) if (!guardada || !archivos.some(a => a.ruta === r)) await quitar('archivos', r);
    hoja.replaceChildren();
  };

  hoja.replaceChildren(h('form', { onsubmit: async e => {
    e.preventDefault();
    const texto = campo.value.trim();
    if (!texto && !archivos.length && !recorte) return campo.focus();
    guardada = true;
    const sobran = (nota?.archivos || []).filter(a => !archivos.some(b => b.ruta === a.ruta)).map(a => a.ruta);
    const queda = {
      ...nota, ...extra, id, texto, creada, archivos, etapa, ref: nota ? nota.ref : ref,
      ...(nota && { editada: new Date().toISOString() }),
      ...((sobran.length || nota?.sobran) && { sobran: [...(nota?.sobran || []), ...sobran] }),
    };
    await anotar('notas', queda);
    if (borrador) localStorage.removeItem(borrador);
    cerrar();
    avisar('Guardado en tu cuaderno.');
    alGuardar?.(queda);
  } },
  h('div', { className: 'fila separada arriba' }, h('button', { type: 'button', className: 'lineal', onclick: cerrar }, 'Cerrar'), h('button', { type: 'submit', className: 'boton' }, 'Guardar')),
  h('label', { htmlFor: 'texto', className: 'frase' }, titulo || (nota ? 'Editar nota' : ref ? `De ${ref.titulo}` : 'Una idea')),
  tira, campo,
  // Una idea nueva no se clasifica: eso se hace después, si crece.
  nota && h('div', { className: 'etapas', role: 'group', 'aria-label': 'Etapa de la idea' }, ETAPAS.map(x => h('button', { type: 'button', 'aria-pressed': String(x === etapa), onclick: e => {
    etapa = x;
    for (const b of e.target.parentNode.children) b.setAttribute('aria-pressed', String(b === e.target));
  } }, x[0].toUpperCase() + x.slice(1)))),
  h('div', { className: 'fila separada agregar' }, h('label', { className: 'adjuntar' }, elegir, 'Foto o video'),
    h('button', { type: 'button', className: 'lineal', onclick: async () => { const b = await dibujar(); if (b) { await pegar(b, 'dibujo', 'png'); pintar(); } } }, 'Dibujar'),
    nota && h('button', { type: 'button', className: 'lineal', onclick: async () => {
      await anotar('notas', { ...nota, borrada: true });
      cerrar();
      avisar('Nota borrada.', { texto: 'Deshacer', hacer: () => anotar('notas', { ...nota, borrada: undefined }) });
    } }, 'Borrar')),
  mensaje));
  pintar();
  hoja.showModal();
  campo.focus();
}
document.querySelector('#nueva').onclick = () => abrirHoja();
