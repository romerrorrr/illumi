// Todo lo que la app sabe vive primero en el celular, en IndexedDB.
let abierta;
const abrir = () => abierta ??= new Promise((si, no) => {
  const r = indexedDB.open('illumi', 9);
  r.onupgradeneeded = () => {
    // dias: el feed. notas y gustos: lo de rom. archivos: imágenes y videos por ruta.
    // hilos: por dónde rom quiere seguir después de cada referente. retos: uno por semana.
    // senales: más así, menos así, ya lo conocía, y las reacciones a las 30 imágenes de ojo. rutas: las preguntas largas.
    // subrayados: cada frase marcada y para qué se quiere. domingos: cómo fue la semana.
    // mesas: una por proyecto, con todo lo que tiene encima. La fila 'daruma' guarda la tinta de sus ojos.
    // darumas: cada cosa hecha. muro: los afiches colgados. anual: los proyectos que se proponen en enero.
    // semanas: el resumen de cada semana, con el nombre de su lunes. mirar: las imágenes del segundo feed, un grupo por fecha.
    // yo: su gusto por temas, en una sola fila que se llama 'gusto'.
    const tablas = { dias: 'fecha', notas: 'id', gustos: 'id', archivos: 'ruta', hilos: 'id', retos: 'id', senales: 'id', ojo: 'id', rutas: 'id', mesas: 'id', subrayados: 'id', domingos: 'id', darumas: 'id', muro: 'id', anual: 'id', semanas: 'id', mirar: 'id', yo: 'id' };
    for (const [t, keyPath] of Object.entries(tablas)) if (!r.result.objectStoreNames.contains(t)) r.result.createObjectStore(t, { keyPath });
  };
  r.onsuccess = () => { r.result.onversionchange = () => { r.result.close(); abierta = null; }; si(r.result); };
  r.onerror = () => no(r.error);
});

async function hacer(tabla, modo, f) {
  const db = await abrir();
  return new Promise((si, no) => {
    const t = db.transaction(tabla, modo), r = f(t.objectStore(tabla));
    t.oncomplete = () => si(r?.result);
    t.onerror = t.onabort = () => no(t.error);
  });
}

export const todos = tabla => hacer(tabla, 'readonly', s => s.getAll());
export const uno = (tabla, id) => hacer(tabla, 'readonly', s => s.get(id));
export const claves = tabla => hacer(tabla, 'readonly', s => s.getAllKeys());
export const poner = (tabla, cosa) => hacer(tabla, 'readwrite', s => s.put(cosa));
export const quitar = (tabla, id) => hacer(tabla, 'readwrite', s => s.delete(id));

/* Imágenes y videos: se guardan como bytes y se muestran con una dirección local. */
const urls = new Map();
export async function urlDe(ruta) {
  if (!urls.has(ruta)) {
    const a = await uno('archivos', ruta);
    if (!a) return null;
    if (!urls.has(ruta)) urls.set(ruta, URL.createObjectURL(new Blob([a.datos], { type: a.tipo })));
  }
  return urls.get(ruta);
}
