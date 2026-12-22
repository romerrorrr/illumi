// El fin de semana no trae lecturas: el sábado es para la mesa y el domingo para contar cómo fue.
import { uno, todos } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, escribible } from './util.js';
import { mesas, ultima } from './mesas.js';
import { cuantoHacer } from './hacer.js';

const hoy = () => new Date().toLocaleDateString('sv');
const PREGUNTAS = [['sirvio', '¿Qué te sirvió esta semana?'], ['hiciste', '¿Qué hiciste, aunque sea chiquito?'], ['quieres', '¿De qué quieres más?']];

async function sabado() {
  const lista = await mesas(), m = lista.find(x => x.id === ultima.leer()) || lista[0], n = await cuantoHacer();
  return h('section', { className: 'dia-libre' }, h('h2', {}, 'Sábado de mesa'), h('p', {}, 'Hoy no hay lecturas nuevas. Pon algo sobre la mesa, aunque sea una sola cosa.'),
    h('div', { className: 'fila' }, m && h('a', { className: 'boton', href: '#mesa/' + m.id }, 'Abrir ' + m.nombre), n > 0 && h('a', { className: 'lineal', href: '#hacer' }, 'Por hacer')));
}

async function domingo() {
  const id = hoy(), d = await uno('domingos', id) || {};
  return h('section', { className: 'dia-libre' }, h('h2', {}, '¿Cómo te fue?'), h('p', {}, 'Contesta lo que quieras. El lunes te respondo, y con eso escojo la semana.'),
    PREGUNTAS.flatMap(([k, t]) => {
      const guardar = async v => anotar('domingos', { ...await uno('domingos', id), id, [k]: v, cuando: new Date().toISOString() });
      return [h('label', { htmlFor: 'domingo-' + k }, t), escribible({ id: 'domingo-' + k, valor: d[k], guardar })];
    }));
}

/** Lo que cambia arriba del feed según el día. */
export async function semana(d) {
  const que = new Date().getDay();
  if (d.fecha < hoy() && que === 6) return sabado();
  if (d.fecha < hoy() && que === 0) return domingo();
  // La respuesta a lo que contó el domingo.
  if (d.domingo && (await todos('domingos')).length) return h('section', { className: 'papel respuesta-tuya' }, dato('Lo que me contaste el domingo'), ...d.domingo.split('\n').filter(Boolean).map(t => h('p', {}, t)));
  return null;
}
