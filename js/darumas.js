// Lo que rom hizo se queda en el Taller como un daruma: pequeño por algo de unos minutos, mediano por cerrar una ruta.
// Ninguno desaparece solo.
import { todos, uno, poner, quitar, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, avisar, fechaNota } from './util.js';
import { panel } from './panel.js';
import { achicar } from './hoja.js';
import { mesas } from './mesas.js';
import { foto } from './marcas.js';

const KANJI = 8;
const nuevoId = iso => iso.replace(/\D/g, '').slice(0, 17);
export const hechos = async () => (await todos('darumas')).filter(d => !d.borrada).sort((a, b) => a.cuando.localeCompare(b.cuando) || a.id.localeCompare(b.id));

/** El que acaba de nacer: cae en su sitio la próxima vez que se ve el Taller. */
export const recien = { id: null, tomar() { const x = this.id; this.id = null; return x; } };

/** Al marcar una tarea: el daruma aparece solo. La foto o la nota se le agregan después, si quiere. */
export async function ponerDaruma(que) {
  const id = await crearDaruma(que);
  avisar(que.tam === 'm' ? 'Cerraste la ruta. Tu daruma ya está en el Taller.' : 'Hecho. Tu daruma ya está en el Taller.', { texto: 'Agregar foto o nota', hacer: () => editarDaruma(id) });
  return id;
}

export async function crearDaruma({ tam = 'p', titulo, texto = '', archivos = [], de, proyecto, nota }) {
  const cuando = new Date().toISOString(), id = nuevoId(cuando), n = (await todos('darumas')).length;
  recien.id = id;
  await anotar('darumas', { id, tam, titulo, texto, cuando, kanji: (n * 3 + 1) % KANJI, archivos, ...(de && { de }), ...(proyecto && { proyecto }), ...(nota && { nota }) });
  if (location.hash !== '#taller') location.hash = '#taller';
  return id;
}

/** Los campos que comparten crear y editar: foto, nota y proyecto. */
async function campos({ id, texto = '', archivos = [], proyecto }) {
  let mios = [...archivos], elegido = proyecto || '';
  const nuevos = [], proyectos = await mesas();
  const tira = h('div', { className: 'tira' }), dice = h('p', { className: 'nota', role: 'status' });
  const pintar = async () => tira.replaceChildren(...await Promise.all(mios.map(async a => h('div', { className: 'foto' }, foto(await urlDe(a.ruta), 'Foto', a.marcas),
    h('button', { type: 'button', className: 'lineal', onclick: () => { mios = mios.filter(x => x !== a); pintar(); } }, 'Quitar')))));
  const elegir = h('input', { type: 'file', accept: 'image/*', onchange: async () => {
    const f = elegir.files[0]; elegir.value = '';
    if (!f) return;
    dice.textContent = 'Preparando…';
    try {
      const b = await achicar(f), ruta = `archivos/${id}-${Date.now()}.jpg`;
      await poner('archivos', { ruta, tipo: 'image/jpeg', datos: await b.arrayBuffer(), subido: false });
      nuevos.push(ruta); mios = [...mios, { ruta, tipo: 'foto' }]; dice.textContent = '';
    } catch { dice.textContent = 'No pude abrir esa foto.'; }
    pintar();
  } });
  const campo = h('textarea', { value: texto, rows: 3, placeholder: 'Una nota, si quieres', 'aria-label': 'Nota' });
  const chips = h('div', { className: 'chips', role: 'group', 'aria-label': 'Proyecto' }, proyectos.map(m => h('button', { type: 'button', 'aria-pressed': String(elegido === m.id), onclick: e => {
    elegido = elegido === m.id ? '' : m.id;
    for (const b of chips.children) b.setAttribute('aria-pressed', String(b === e.currentTarget && !!elegido));
  } }, m.nombre)));
  pintar();
  return {
    nodos: [tira, campo, h('label', { className: 'adjuntar' }, elegir, 'Agregar foto'), dice, proyectos.length > 0 && dato('¿Es de un proyecto?'), proyectos.length > 0 && chips],
    leer: () => ({ texto: campo.value.trim(), archivos: mios, proyecto: elegido || undefined }),
    soltar: async guardado => { for (const r of nuevos) if (!guardado || !mios.some(a => a.ruta === r)) await quitar('archivos', r); },
  };
}

/** "Hice algo", "Ya lo hice": nace un daruma. La foto y la nota siempre son opcionales. */
export async function marcarHecho({ titulo = '', de, tam = 'p', proyecto, cabeza } = {}) {
  let listo = false;
  const c = await campos({ id: 'd' + nuevoId(new Date().toISOString()), proyecto }), p = panel(cabeza || (titulo ? 'Lo hiciste' : 'Hice algo'), { alCerrar: () => { if (!listo) c.soltar(false); } });
  const nombre = !titulo && h('input', { type: 'text', placeholder: '¿Qué hiciste?', 'aria-label': '¿Qué hiciste?', autocomplete: 'off', enterkeyhint: 'done' });
  p.llenar(h('form', { className: 'hecho', onsubmit: async e => {
    e.preventDefault();
    const t = titulo || nombre.value.trim();
    if (!t) return nombre.focus();
    listo = true; const v = c.leer(); await c.soltar(true); p.cerrar();
    await crearDaruma({ tam, titulo: t, de, ...v });
  } }, titulo ? h('p', { className: 'frase' }, titulo) : nombre, ...c.nodos.filter(Boolean), h('button', { type: 'submit', className: 'boton rojo' }, tam === 'm' ? 'Poner mi daruma mediano' : 'Poner mi daruma')));
  if (nombre) nombre.focus();
}

const DE = { diaria: 'Tarea del día', cuentamelo: 'Cuéntamelo', bimensual: 'Cierre de ruta', ejercicio: 'Algo que quisiste probar', paso: 'Un paso de tu proyecto' };
/** Lo que se ve al tocar un daruma pequeño o mediano. */
export async function verDaruma(id) {
  const d = await uno('darumas', id);
  if (!d || d.borrada) return;
  const p = panel(d.titulo), fotos = await Promise.all((d.archivos || []).map(async a => [await urlDe(a.ruta), a])), proyecto = d.proyecto && (await uno('mesas', d.proyecto))?.nombre, nota = d.nota && await uno('notas', d.nota);
  const cuento = d.nota && (await todos('dias')).map(x => x.cuentamelo).find(x => x?.de === d.nota);
  p.llenar(h('div', { className: 'ficha-daruma' }, dato([DE[d.de?.tipo], proyecto && `De ${proyecto}`, fechaNota(d.cuando)].filter(Boolean).join('. ')),
    ...fotos.filter(([s]) => s).map(([s, a]) => foto(s, d.titulo, a.marcas)), (nota?.texto || d.texto) && h('p', { className: 'apunte' }, nota?.texto || d.texto),
    ...cuentoDe(cuento),
    h('div', { className: 'fila' }, h('button', { type: 'button', className: 'boton', onclick: () => editarDaruma(id) }, d.texto || d.archivos?.length ? 'Editar' : 'Agregar foto o nota'),
      h('button', { type: 'button', className: 'lineal', onclick: async () => { p.cerrar(); await anotar('darumas', { ...d, borrada: true }); avisar('Quitado del Taller.', { texto: 'Deshacer', hacer: () => anotar('darumas', { ...d, borrada: undefined }) }); } }, 'Quitar'))));
}
export async function editarDaruma(id) {
    const d = await uno('darumas', id);
    let listo = false;
    const c = await campos(d), q = panel('Editar', { alCerrar: () => { if (!listo) c.soltar(false); } }), nombre = h('input', { type: 'text', value: d.titulo, 'aria-label': 'Qué hiciste', autocomplete: 'off' });
    q.llenar(h('form', { className: 'hecho', onsubmit: async e => {
      e.preventDefault(); listo = true;
      const v = c.leer(), sobran = (d.archivos || []).filter(a => !v.archivos.some(b => b.ruta === a.ruta)).map(a => a.ruta); await c.soltar(true); q.cerrar();
      const { proyecto: _, ...resto } = await uno('darumas', id);
      await anotar('darumas', { ...resto, titulo: nombre.value.trim() || d.titulo, texto: v.texto, archivos: v.archivos, ...(v.proyecto && { proyecto: v.proyecto }), ...(sobran.length && { sobran: [...(resto.sobran || []), ...sobran] }) });
      avisar('Guardado.');
    } }, nombre, ...c.nodos.filter(Boolean), h('button', { type: 'submit', className: 'boton rojo' }, 'Guardar')));
}
/** Lo que respondí a un "Cuéntamelo". */
export const cuentoDe = c => !c ? [] : [['Quedó claro', c.claro], ['Faltó', c.falto], ['Un dato para corregir', c.datos]].filter(([, t]) => t).flatMap(([k, t]) => [dato(h('b', {}, k)), h('p', {}, t)]);
