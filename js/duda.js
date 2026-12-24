// Una vez por semana, como mucho: algo que el feed no tiene claro de rom. Se contesta con un toque o se deja pasar.
import { uno } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, escribible } from './util.js';

export async function duda(d) {
  const q = d.duda;
  if (!q) return null;
  const id = 'duda-' + q.id, caja = h('section', { className: 'papel respuesta-tuya duda' });
  let fila = Promise.resolve();
  // Uno detrás de otro: así un toque no borra lo que se estaba escribiendo.
  const poner = cambio => fila = fila.then(async () => anotar('senales', { ...await uno('senales', id), id, duda: true, titulo: q.pregunta, hipotesis: q.hipotesis, cuando: new Date().toISOString(), ...cambio }));
  const pintar = async enfocar => {
    await fila;
    const s = await uno('senales', id);
    const boton = texto => h('button', { type: 'button', 'aria-pressed': String(s?.escogio === texto), onclick: async () => { await poner({ escogio: s?.escogio === texto ? null : texto }); await pintar(texto); } }, texto);
    caja.replaceChildren(dato('Una duda que tengo de ti'), h('h2', {}, q.pregunta), h('div', { className: 'opciones' }, ...[...q.opciones, 'Depende'].map(boton)),
      ...(s?.escogio ? [h('label', { htmlFor: 'porque-' + id }, s.escogio === 'Depende' ? '¿De qué depende?' : '¿Por qué? Solo si quieres'), escribible({ id: 'porque-' + id, valor: s.porque, guardar: v => poner({ porque: v }) })] : []));
    if (enfocar) [...caja.querySelectorAll('.opciones button')].find(b => b.textContent === enfocar)?.focus({ preventScroll: true });
  };
  await pintar();
  return caja;
}
