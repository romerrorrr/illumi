// El referente del día en tarjetas: una idea por pantalla, preguntas para adivinar y algo para probar.
import { cartelito } from './cartel.js';
import { uno, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, avisar } from './util.js';
import { dias, imagen, buscarla, gusto, llegada, minutos } from './feed.js';
import { subrayable, cambiar, cambiarTexto, paraDespues, paraEjercicio } from './subrayar.js';
import { hacerTarea } from './tareas.js';

const guardar = (texto, p, img) => async () => {
  const creada = new Date().toISOString();
  const nota = { id: creada.replace(/\D/g, '').slice(0, 17), texto, creada, archivos: [], ref: { id: p.id, titulo: p.titulo }, recorte: { imagen: img?.archivo || null } };
  await anotar('notas', nota);
  avisar('Guardado en tu cuaderno.', { texto: 'Deshacer', hacer: () => anotar('notas', { ...nota, borrada: true }) });
};

/** Lo que escogió en cada pregunta queda como señal: dice cómo piensa, no si acertó. */
async function responder(p, titulo, escogida) {
  const antes = await uno('senales', p.id);
  await anotar('senales', { ...antes, id: p.id, titulo: p.titulo, cuando: new Date().toISOString(), respondio: { ...antes?.respondio, [titulo]: escogida } });
}

function pregunta(c, p) {
  const respuesta = subrayable('p', { className: 'respuesta', role: 'status' }, '', p, 'ver/' + p.id);
  const botones = c.opciones.map((o, i) => h('button', { type: 'button', onclick: () => {
    botones.forEach((b, j) => {
      b.disabled = true;
      if (j === c.correcta) b.classList.add('esta');
    });
    botones[i].classList.add('escogida');
    cambiarTexto(respuesta, c.respuesta);
    responder(p, c.titulo, o);
  } }, o));
  return [h('h2', {}, c.titulo), h('div', {}, h('div', { className: 'opciones' }, botones), respuesta)];
}

async function hilos(p) {
  const ya = await uno('hilos', p.id);
  const botones = p.hilos.map(t => h('button', { type: 'button', 'aria-pressed': String(ya?.hilo === t), onclick: async () => {
    const antes = await uno('hilos', p.id);
    await anotar('hilos', { ...antes, id: p.id, hilo: t, cuando: new Date().toISOString() });
    botones.forEach(b => b.setAttribute('aria-pressed', String(b.textContent === t)));
    avisar('Listo. Lo sigo en los próximos días.');
  } }, t));
  return h('div', { className: 'opciones' }, botones);
}

const contenido = {
  imagen: (c, p) => [subrayable('h2', {}, c.titulo, p, 'ver/' + p.id), subrayable('p', {}, c.texto, p, 'ver/' + p.id)],
  idea: (c, p) => [subrayable('h2', { className: 'grande' }, c.titulo, p, 'ver/' + p.id), subrayable('p', {}, c.texto, p, 'ver/' + p.id)],
  pregunta,
};

/** Lo de hoy al lado de algo que ya llegó, para comparar. */
async function pareja(id, p) {
  const antes = (await dias()).flatMap(d => [d.principal, ...d.extras]).find(r => r.id === id);
  if (!antes) return null;
  return h('div', { className: 'pareja' }, await Promise.all([antes, p].map(async r => {
    const src = r.imagen && await urlDe('feed/img/' + r.imagen.archivo);
    return h('figure', {}, h('span', { className: 'cuadrito' }, r.imagen ? src && h('img', { src, alt: r.imagen.pie }) : cartelito(r.cartel)), h('figcaption', { className: 'dato' }, r.titulo));
  })));
}

export async function verCartas(id) {
  const d = (await dias()).find(x => x.principal.id === id);
  if (!d?.principal.cartas) return null;
  const p = d.principal, total = p.cartas.length + 2;
  const paso = n => dato(h('b', {}, String(n)), ` de ${total}` + (n === 1 ? ', desliza' : ''));

  const cartas = await Promise.all(p.cartas.map(async (c, i) => h('section', { className: 'carta ' + c.tipo },
    c.imagen && await imagen(c.imagen, '', p),
    h('div', { className: 'dice' }, c.une && await pareja(c.une, p), contenido[c.tipo](c, p), i === 0 && buscarla(p)),
    h('div', { className: 'fila separada' }, paso(i + 1),
      h('button', { type: 'button', className: 'lineal', onclick: guardar(c.tipo === 'pregunta' ? `${c.titulo}\n${c.respuesta}` : `${c.titulo}\n${c.texto}`, p, c.imagen) }, 'Guardar')))));

  const prueba = h('section', { className: 'carta prueba' },
    h('div', { className: 'dice' }, h('h2', {}, p.prueba.titulo), h('ol', { className: 'pasos' }, p.prueba.pasos.map(t => h('li', {}, t))),
      await paraEjercicio(`${p.prueba.titulo} ${p.prueba.pasos.join(' ')}`, p.id),
      h('div', { className: 'fila' },
        h('button', { type: 'button', className: 'boton', onclick: () => hacerTarea({ ...p.prueba, ref: { id: p.id, titulo: p.titulo } }, d.fecha) }, p.prueba.tipo === 'cuentamelo' ? 'Contarlo' : 'Ya lo hice'),
        p.prueba.tipo !== 'cuentamelo' && h('button', { type: 'button', className: 'lineal', onclick: async () => { const s = await paraDespues(p.prueba.titulo, p.prueba.pasos, p); avisar('Quedó en Por hacer, en tu Taller.', { texto: 'Deshacer', hacer: () => cambiar(s.id, { borrada: true }) }); } }, 'Para después'))),
    paso(total - 1));

  const cierre = h('section', { className: 'carta cierre' },
    h('div', { className: 'dice' }, h('div', { className: 'hilos' }, h('h2', {}, '¿Qué hilo seguimos?'), await hilos(p)),
      h('div', { className: 'despues' }, await gusto(p), await llegada(p),
        h('p', {}, h('a', { href: '#leer/' + p.id }, `Leer la historia completa, ${minutos(p)} min`)),
        h('p', {}, h('a', { href: '#feed/' + d.fecha }, 'Ver los dos extras')))),
    paso(total));

  return [h('h1', { className: 'oculto' }, p.titulo), h('a', { className: 'cerrar', href: '#feed/' + d.fecha }, 'Cerrar'),
    h('div', { className: 'cartas', tabIndex: 0, 'aria-label': p.titulo }, cartas, prueba, cierre)];
}
