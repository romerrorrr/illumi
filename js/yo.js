// Yo: el gusto de rom por temas, con sus imágenes y sus palabras. Lo escribe quien prepara el feed, en yo/gusto.json, y aquí se corrige.
import { todos, uno, urlDe } from './almacen.js';
import { anotar } from './sincro.js';
import { h, dato, escribible, medir, avisar } from './util.js';
import { mesas, mesaCon, faltaBajar } from './mesas.js';
import { dias, ver } from './feed.js';
import { nombre, pie } from './mirar.js';
import { resumen } from './llego.js';
import { festeja, niega } from './fantasma.js';

const hoy = () => new Date().toLocaleDateString('sv');
const gusto = () => uno('yo', 'gusto');
const senales = async que => new Map((await todos('senales')).filter(s => s[que] && !s.borrada).map(s => [s.id, s]));

/** De cada imagen, qué es. Las que después dijo que no tanto salen también de aquí. */
async function pies() {
  const m = new Map(), dijo = await senales('mirar');
  for (const i of (await todos('mirar')).flatMap(g => g.imagenes)) if (dijo.get('mirar-' + i.id)?.reaccion !== 'no') m.set('mirar/img/' + i.archivo, `${nombre(i)}. ${pie(i)}`);
  for (const i of (await todos('ojo')).flatMap(o => o.imagenes)) m.set('ojo/img/' + i.archivo, i.pie);
  for (const d of await dias()) for (const { imagen: i } of [d.principal, ...d.principal.cartas || [], ...d.principal.lectura, ...d.extras]) if (i) m.set('feed/img/' + i.archivo, i.pie);
  return m;
}

/** Las filas de un tema, con lo que ya bajó. */
const filasDe = async (t, dicen) => (await Promise.all(t.imagenes.map(async f => (await Promise.all(f.filter(r => dicen.has(r)).map(async r => {
  const src = await urlDe(r), forma = src && await medir(src);
  return forma && { ruta: r, src, forma, alt: dicen.get(r) };
}))).filter(Boolean)))).filter(f => f.length);
/** Las imágenes de una fila quedan todas del mismo alto. Una sola y vertical no se estira. */
const tramo = (f, cuadro) => h('span', { className: 'tramo', style: f.reduce((s, x) => s + 1 / x.forma, 0) < 1.2 ? 'width:62%' : '' }, f.map(x => {
  const e = cuadro(h('img', { src: x.src, alt: '', loading: 'lazy', decoding: 'async' }), x);
  e.style.cssText = `flex:${(1 / x.forma).toFixed(4)} 1 0;aspect-ratio:1/${x.forma.toFixed(4)}`;
  return e;
}));

/** En el Archivo: su gusto en una frase, con una imagen de un tema distinto cada día. */
export async function destacado() {
  const g = await gusto();
  if (!g) return null;
  const no = await senales('tema'), temas = g.temas.filter(t => no.get('tema-' + t.id)?.reaccion !== 'no'), t = temas[Math.floor(new Date(hoy() + 'T12:00') / 864e5) % temas.length];
  const una = t && (await filasDe(t, await pies())).flat()[0];
  return h('a', { className: 'destacado', href: '#yo' }, una && h('img', { src: una.src, alt: '' }),
    h('span', {}, h('span', { className: 'dato' }, 'Tu gusto'), h('strong', {}, g.frase), h('span', { className: 'ir' }, 'Verlo completo')));
}

/** Si algo no es así, lo escribe y se lee antes del próximo feed. Uno por día, y se puede cambiar. */
async function dime() {
  const id = 'dime-' + hoy(), antes = await uno('senales', id);
  return h('section', { className: 'tuyo' }, h('h2', {}, '¿Algo no es así, o falta algo?'),
    escribible({ id: 'dime', valor: antes?.borrada ? '' : antes?.texto || '', ayuda: 'Dímelo con tus palabras', nombre: 'Corregir o agregar algo de tu gusto',
      guardar: async texto => anotar('senales', { ...await uno('senales', id), id, borrada: texto ? undefined : true, dime: true, texto, cuando: new Date().toISOString() }) }),
    dato('Lo leo antes de preparar el próximo feed.'));
}

const lista = (titulo, cosas) => cosas?.length > 0 && h('section', { className: 'tuyo' }, h('h2', {}, titulo), h('ul', { className: 'renglon' }, cosas.map(x => h('li', {}, x))));

const botonDe = (texto, onclick) => h('button', { type: 'button', onclick }, texto);
/** Lo que marcó de Por descubrir: `conozco`, `ver` o `visto`. Guarda sus datos, porque los temas cambian cada semana. */
async function marcar(x, reaccion) {
  const id = 'descubrir-' + x.id;
  await anotar('senales', { ...await uno('senales', id), id, borrada: reaccion ? undefined : true, descubrir: true, reaccion, titulo: x.titulo, autor: x.autor, que: x.que, url: x.url, cuando: new Date().toISOString() });
}
const fuera = (x, ...n) => h('a', { href: x.url, target: '_blank', rel: 'noopener noreferrer' }, ...n);
const ficha = (x, ...mas) => h('li', {}, fuera(x, h('strong', {}, x.titulo)), dato(x.autor), h('p', {}, x.que), ...mas);

function porDescubrir(x, va = null) {
  const conozco = botonDe('Ya lo conozco'), ver_ = botonDe('Quiero verlo'), dice = h('p', { className: 'dato', role: 'status' });
  const pintar = () => {
    conozco.setAttribute('aria-pressed', String(va === 'conozco' || va === 'visto'));
    ver_.setAttribute('aria-pressed', String(va === 'ver'));
    dice.textContent = { conozco: 'Te busco algo menos conocido.', visto: 'Ya lo viste.', ver: 'Queda en tu lista, en Yo.' }[va] || '';
  };
  for (const [b, cual] of [[conozco, 'conozco'], [ver_, 'ver']]) b.onclick = async () => { va = va === cual || cual === 'conozco' && va === 'visto' ? null : cual; pintar(); await marcar(x, va); };
  pintar();
  return ficha(x, h('div', { className: 'opinar' }, h('div', { className: 'respuestas', role: 'group', 'aria-label': x.titulo }, ver_, conozco), dice));
}

/** Una mesa con las imágenes del tema y una propuesta para empezar. Si ya hay una, se sigue en esa. */
async function crearCon(t) {
  if (faltaBajar()) return avisar('Estoy bajando tus mesas. Prueba en un momento.');
  const ya = (await mesas()).find(m => m.tema === t.id && !m.terminado);
  if (ya) { location.hash = '#mesa/' + ya.id; return; }
  const fotos = (await filasDe(t, await pies())).flat().map(x => ({ tipo: 'foto', ruta: x.ruta, w: 260, f: x.forma, alto: Math.round(260 * x.forma), texto: x.alt }));
  await mesaCon(t.nombre, [{ tipo: 'nota', texto: t.crear, papel: 'rojo', t: 18 }, ...fotos], { tema: t.id, quiero: t.crear });
}

async function verTodo(g) {
  const dicen = await pies(), dijo = await senales('tema'), quitado = t => dijo.get('tema-' + t.id)?.reaccion === 'no';
  const temas = await Promise.all(g.temas.filter(t => !quitado(t)).map(async t => h('a', { className: 'tema', href: '#yo/' + t.id },
    ...(await filasDe(t, dicen)).slice(0, 2).map(f => tramo(f, i => h('span', {}, i))), h('h2', {}, t.nombre), h('span', { className: 'dice' }, t.dice))));
  const ideas = (await dias()).filter(d => d.principal.idea).slice(0, 8), semana = (await todos('semanas')).sort((a, b) => b.id.localeCompare(a.id))[0], quitados = g.temas.filter(quitado), ver_ = [...(await senales('descubrir')).values()].filter(s => s.reaccion === 'ver').sort((a, b) => b.cuando.localeCompare(a.cuando));
  return [
    h('header', { className: 'soy' }, dato('Tu gusto'), h('h1', {}, g.frase), dato('Así podrías decirlo'), h('p', {}, g.decir),
      g.cambio && h('div', { className: 'cambio' }, dato('Lo último que cambió'), h('p', {}, g.cambio.texto))),
    h('div', { className: 'temas' }, temas),
    ver_.length > 0 && h('section', { className: 'tuyo' }, h('h2', {}, 'Lo que quieres ver'), h('ul', { className: 'renglon' }, ver_.map(s => {
      const x = { ...s, id: s.id.replace('descubrir-', '') };
      return ficha(x, h('div', { className: 'opinar' }, h('div', { className: 'respuestas' }, botonDe('Ya lo vi', () => marcar(x, 'visto')), botonDe('Quitar', () => marcar(x, null)))));
    }))),
    g.siempre?.length > 0 && h('section', { className: 'tuyo' }, h('h2', {}, 'Siempre vuelves a'), h('ul', { className: 'nombres' }, g.siempre.flatMap(x => [h('li', {}, x), ' ']))),
    lista('Esto, no tanto', g.no_tanto), lista('Lo que todavía no sé de ti', g.no_se), await dime(),
    ideas.length > 0 && h('section', { className: 'tuyo' }, h('h2', {}, 'Ideas que te llevas'), dato('Trata de recordar la de cada pieza antes de abrirla.'),
      h('div', { className: 'renglon' }, ideas.map(({ principal: p }) => h('details', {}, h('summary', {}, p.titulo), h('p', {}, p.idea), h('p', {}, h('a', { href: (p.cartas ? '#ver/' : '#leer/') + p.id }, 'Volver a verla')))))),
    semana && h('section', { className: 'tuyo' }, resumen(semana), h('p', {}, h('a', { href: '#pared/llego' }, 'Las otras semanas'))),
    quitados.length > 0 && h('details', { className: 'tuyo' }, h('summary', {}, 'Los que no te definen'), h('ul', { className: 'renglon' }, quitados.map(t => h('li', {}, h('a', { href: '#yo/' + t.id }, t.nombre))))),
  ];
}

async function verTema(t) {
  const id = 'tema-' + t.id;
  let va = (await senales('tema')).get(id)?.reaccion || null;
  const mas = h('button', { type: 'button', className: 'like' }, h('span', { className: 'chispa', 'aria-hidden': 'true' }), 'Quiero más'), no = h('button', { type: 'button' }, 'No me define'), dice = h('p', { className: 'dato', role: 'status' });
  const pintar = () => {
    mas.setAttribute('aria-pressed', String(va === 'mas'));
    no.setAttribute('aria-pressed', String(va === 'no'));
    dice.textContent = { mas: 'Te busco más de esto en los próximos días.', no: 'Sale de tu gusto. Tócalo otra vez para traerlo de vuelta.' }[va] || '';
  };
  for (const [b, cual] of [[mas, 'mas'], [no, 'no']]) b.onclick = async () => {
    va = va === cual ? null : cual; pintar();
    if (va) setTimeout(va === 'no' ? niega : festeja, 200);
    await anotar('senales', { ...await uno('senales', id), id, borrada: va ? undefined : true, tema: true, reaccion: va, nombre: t.nombre, cuando: new Date().toISOString() });
  };
  pintar();
  const marcas = await senales('descubrir'), sigue = (await mesas()).some(m => m.tema === t.id && !m.terminado);
  return [
    h('p', { className: 'volver' }, h('a', { href: '#yo' }, 'Volver a tu gusto')),
    h('header', { className: 'soy' }, h('h1', {}, t.nombre), h('p', {}, t.dice), h('div', { className: 'opinar' }, h('div', { className: 'respuestas', role: 'group', 'aria-label': '¿Es así?' }, mas, no), dice)),
    h('div', { className: 'tema' }, (await filasDe(t, await pies())).map(f => tramo(f, (i, x) => h('button', { type: 'button', 'aria-label': x.alt, onclick: () => ver(x.src, x.alt) }, i)))),
    t.crear && h('section', { className: 'tuyo' }, h('h2', {}, 'Para empezar algo'), h('p', {}, t.crear), h('p', {}, h('button', { type: 'button', className: 'boton rojo', onclick: () => crearCon(t) }, sigue ? 'Seguir en tu mesa' : 'Crear con esto'))),
    t.llama?.length > 0 && h('section', { className: 'tuyo' }, h('h2', {}, 'Cómo se llama'), ...t.llama.map(x => h('p', {}, h('b', {}, x.nombre + '. '), x.que))),
    t.descubrir?.length > 0 && h('section', { className: 'tuyo' }, h('h2', {}, 'Por descubrir'), h('ul', { className: 'renglon' }, t.descubrir.map(x => porDescubrir(x, marcas.get('descubrir-' + x.id)?.reaccion)))),
  ];
}

export async function verYo(id) {
  const g = await gusto();
  if (!g) return [h('h1', {}, 'Tu gusto'), h('p', { className: 'vacio' }, 'Está bajando. Aquí vas a ver lo que te gusta, por temas.')];
  const t = g.temas.find(x => x.id === id);
  return t ? verTema(t) : verTodo(g);
}
