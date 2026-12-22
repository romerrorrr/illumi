import { llave, medir, escribir } from './diario.js';
import { sePuede, pedirAviso } from './aviso.js';

const $ = s => document.querySelector(s);
const leer = (k, si) => { try { return JSON.parse(localStorage.getItem('illumi.' + k)) ?? si; } catch { return si; } };
const guardar = (k, v) => localStorage.setItem('illumi.' + k, JSON.stringify(v));

const instalada = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const esIphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const pruebas = leer('pruebas', {});
let notas = leer('notas', []);
let subiendo = false;

function pintar() {
  pruebas.icono = instalada;
  pruebas.nota = notas.some(n => n.subida);
  for (const s of document.querySelectorAll('[data-prueba]')) {
    const ok = !!pruebas[s.dataset.prueba];
    s.classList.toggle('lista', ok);
    s.querySelector('.estado').textContent = ok ? 'Listo' : 'Falta';
  }
  $('#con-llave').hidden = !llave.leer();
  $('#final').hidden = !['icono', 'conexion', 'nota', 'aviso'].every(k => pruebas[k]);
  $('#llego').hidden = !pruebas.avisoPedido || !!pruebas.aviso;
  $('#notas').replaceChildren(...notas.slice().reverse().map(n => {
    const li = document.createElement('li'), e = document.createElement('span');
    li.textContent = n.texto;
    e.className = 'mono';
    e.textContent = n.subida ? 'En tu diario' : 'Guardada en el celular, falta subirla';
    li.append(e);
    return li;
  }));
}

/* 01 · Ícono */
$('#como').innerHTML = esIphone
  ? '<ol><li>Abre esta página en Safari.</li><li>Toca Compartir y luego <b>Agregar a inicio</b>.</li><li>Abre illumi desde el ícono nuevo y sigue ahí.</li></ol>'
  : '<ol><li>Abre el menú del navegador.</li><li>Toca <b>Instalar app</b> o <b>Agregar a pantalla principal</b>.</li><li>Abre illumi desde el ícono nuevo y sigue ahí.</li></ol>';
// En iPhone la app instalada no comparte datos con Safari: la llave se pega dentro de la app.
const bloquear = si => { for (const id of ['#p-conexion', '#p-nota', '#p-aviso']) $(id).hidden = si; $('#seguir').hidden = !si; };
bloquear(!instalada && !leer('sinInstalar', false));
$('#seguir').onclick = () => { guardar('sinInstalar', true); bloquear(false); };

/* 02 · Conexión */
async function probarConexion() {
  const m = $('#m-conexion');
  m.textContent = 'Midiendo la conexión…';
  try {
    const r = await medir();
    pruebas.medida = { ...r, cuando: new Date().toISOString() };
    pruebas.conexion = r.fallos < r.veces;
    m.textContent = !pruebas.conexion ? 'GitHub no contestó ninguna de las 5 veces. Prueba con otra red y toca Medir otra vez.'
      : `Contestó ${r.veces - r.fallos} de ${r.veces} veces, en ${(r.mediana / 1000).toFixed(1).replace('.', ',')} segundos.`;
  } catch (e) {
    pruebas.conexion = false;
    if (e.tipo === 'llave' || e.tipo === 'no-esta') llave.quitar();
    m.textContent = e.message;
  }
  guardar('pruebas', pruebas);
  pintar();
  if (pruebas.conexion) { await subirNotas(); await informar(); }
}
$('#f-llave').onsubmit = async e => {
  e.preventDefault();
  const v = $('#llave').value.trim(), b = e.submitter;
  if (!v) return $('#llave').focus();
  llave.guardar(v);
  if (b) b.disabled = true;
  await probarConexion();
  if (b) b.disabled = false;
  if (pruebas.conexion) $('#llave').value = '';
};
$('#repetir').onclick = probarConexion;
$('#olvidar').onclick = () => { llave.quitar(); pruebas.conexion = false; guardar('pruebas', pruebas); $('#m-conexion').textContent = 'Llave quitada de este celular.'; pintar(); };

/* 03 · Nota: primero al celular, después al diario */
$('#nota').value = leer('borrador', '');
$('#nota').oninput = e => guardar('borrador', e.target.value);
$('#f-nota').onsubmit = e => {
  e.preventDefault();
  const texto = $('#nota').value.trim();
  if (!texto) return $('#nota').focus();
  const creada = new Date().toISOString();
  notas.push({ id: creada.replace(/\D/g, '').slice(0, 17), texto, creada, subida: false });
  guardar('notas', notas);
  guardar('borrador', '');
  $('#nota').value = '';
  pintar();
  subirNotas();
};
async function subirNotas() {
  if (subiendo || !llave.leer()) return;
  subiendo = true;
  try {
    let n;
    while ((n = notas.find(x => !x.subida))) {
      await escribir(`notas/${n.id}.json`, { texto: n.texto, creada: n.creada }, 'Nota nueva');
      n.subida = true;
      guardar('notas', notas);
      pintar();
    }
    $('#m-nota').textContent = '';
  } catch (e) { $('#m-nota').textContent = e.message + ' Tu nota sigue en el celular y se sube después.'; }
  subiendo = false;
}

/* 04 · Aviso */
$('#avisar').onclick = async e => {
  const m = $('#m-aviso');
  if (!sePuede()) { m.textContent = esIphone && !instalada ? 'En iPhone los avisos solo funcionan desde el ícono instalado.' : 'Este navegador no recibe avisos.'; return; }
  if (!llave.leer()) { m.textContent = 'Primero conecta tu diario en la prueba 02.'; return; }
  e.target.disabled = true;
  m.textContent = 'Pidiendo el aviso…';
  try {
    await pedirAviso();
    pruebas.avisoPedido = new Date().toISOString();
    m.textContent = 'Pedido. Cierra illumi y espera un par de minutos.';
  } catch (x) { m.textContent = x.message; }
  guardar('pruebas', pruebas);
  pintar();
  e.target.disabled = false;
};
$('#llego').onclick = () => { pruebas.aviso = true; guardar('pruebas', pruebas); $('#m-aviso').textContent = ''; pintar(); informar(); };

/* Deja el resultado en el diario para decidir la siguiente etapa. */
async function informar() {
  if (!llave.leer()) return;
  const { icono, conexion, nota, aviso, avisoPedido, medida } = pruebas;
  try { await escribir('prueba/resultado.json', { icono, conexion, nota, aviso: !!aviso, avisoPedido, medida, sistema: navigator.userAgent }, 'Resultado de la prueba'); } catch { /* No es esencial. */ }
}

const reloj = () => { $('#reloj').textContent = new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', hour12: false }); };
reloj(); setInterval(reloj, 10000);
addEventListener('online', subirNotas);
document.addEventListener('visibilitychange', () => { if (!document.hidden) subirNotas(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
pintar();
subirNotas();
