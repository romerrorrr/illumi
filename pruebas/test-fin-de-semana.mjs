import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const leer = nombre => readFileSync(new URL('../' + nombre, import.meta.url), 'utf8');
const srcSemana = leer('js/semana.js').replace(/^import .*?;$/gm, '').replace('export async function semana', 'async function semana');
const sincro = leer('js/sincro.js');
const srcReserva = sincro.slice(sincro.indexOf('const DESDE_LAS ='), sincro.indexOf('const GRUPOS ='));
const viernes = '2026-12-25';
function fechaAhora(dia, hora) {
  return class extends Date { constructor(...a) { super(...(a.length ? a : [dia + 'T' + hora + ':00'])); } };
}
function nodo(tag, props, ...hijos) { return { tag, props, hijos }; }
const h = nodo;
const buscarTexto = (n, t) => typeof n === 'string' ? n.includes(t) : n?.hijos?.some(x => buscarTexto(x, t)) || (Array.isArray(n) && n.some(x => buscarTexto(x, t)));
for (const [dia, titulo] of [['2026-12-26', 'Tu Taller'], ['2026-12-27', '¿Cómo te fue?']]) {
  const cs = vm.createContext({ Date: fechaAhora(dia, '12:00'), uno: async () => ({}), todos: async () => [{}], anotar: async () => {}, h, dato: t => t, escribible: () => h('input', {}), mesas: async () => [], ultima: { leer: () => null }, cuantoHacer: async () => 0 });
  const semana = vm.runInContext(srcSemana + '\nsemana', cs);
  const resultado = await semana({ fecha: dia });
  assert.ok(buscarTexto(resultado, titulo), 'Se conserva el complemento con feed de hoy');
  assert.ok(!buscarTexto(resultado, 'Hoy no hay lecturas nuevas'));
  assert.ok(buscarTexto(await semana({ fecha: viernes }), titulo), 'También funciona si aún no llegó el feed');
  let escrituras = 0;
  for (const [hora, existente, n] of [['07:59', false, 0], ['08:00', true, 0], ['08:00', false, 1]]) {
    escrituras = 0;
    const arbol = new Map([['feed/reserva/a.json', 'sha']]);
    if (existente) arbol.set('feed/' + dia + '.json', 'ya');
    const cr = vm.createContext({ Date: fechaAhora(dia, hora), bajarJson: async () => ({ principal: {} }), escribir: async () => { escrituras++; return 'nuevo'; }, borrar: async () => {}, bajarDias: async () => {} });
    const usarReserva = vm.runInContext(srcReserva + '\nusarReserva', cr);
    await usarReserva(arbol);
    assert.equal(escrituras, n, dia + ' ' + hora);
  }
}
console.log('Fin de semana: reflexión, taller y reserva comprobados (simulación).');
