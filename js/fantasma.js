// El fantasmita en píxel: sale de vez en cuando en las páginas, se apoya en lo que hay y reacciona a lo que pasa. Nunca tapa texto ni recibe toques.
const L = 48, PIE = [24, 44], E = 2; // cuadrícula, dónde apoya y cuántos puntos mide cada píxel
const C = { crema: [246, 240, 227], sombra: [218, 208, 189], tinta: [23, 21, 19], rojo: [197, 32, 43], gris: [98, 94, 87] };
const azar = (a, b) => a + Math.random() * (b - a), uno = l => l[Math.floor(Math.random() * l.length)], acotar = (x, a, b) => Math.min(b, Math.max(a, x)), suave = t => t * t * (3 - 2 * t), acerca = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

/* ---------- el dibujo, píxel por píxel ---------- */
const lienzo = document.createElement('canvas'), pincel = lienzo.getContext('2d'), hoja = pincel.createImageData(L, L), quien = new Uint8Array(L * L);
lienzo.width = lienzo.height = L; lienzo.className = 'fantasma'; lienzo.setAttribute('aria-hidden', 'true'); lienzo.hidden = true;
const COLOR = [null, C.crema, C.sombra, C.tinta, C.rojo, C.gris], BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const punto = (x, y, c) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < L && y < L) quien[y * L + x] = c; };
/** Rellena lo que cumpla `dentro` y le pone su contorno de un píxel. */
function capa(dentro, color, contorno = true) {
  const m = new Uint8Array(L * L); for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) if (dentro(x + .5, y + .5)) { m[y * L + x] = 1; quien[y * L + x] = color(x, y); }
  if (contorno) for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) if (!m[y * L + x] && (x && m[y * L + x - 1] || x < L - 1 && m[y * L + x + 1] || y && m[(y - 1) * L + x] || y < L - 1 && m[(y + 1) * L + x])) quien[y * L + x] = 3;
}
const elipse = (cx, cy, rx, ry) => (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;
function dibujar(p, t) {
  quien.fill(0); const [px, py] = PIE;
  if (p.duerme > .62) {
    // Tirado: la tela se aplasta y respira.
    const a = 11.6 + (1 - Math.min(1, (p.duerme - .62) / .33)) * 6.5 + Math.sin(t * 1.7) * .45, d = elipse(px, py - .5, 11, a);
    capa((x, y) => y < py && (d(x, y) || y > py - 4.5 && Math.abs(x - px) < 9 + (y - py + 5) * 1.7), x => x > px + 5 ? 2 : 1);
    for (const x of [px - 5, px + 1]) { const y = py - 8; punto(x - 1, y + 1, 3); punto(x, y + 2, 3); punto(x + 1, y + 2, 3); punto(x + 2, y + 1, 3); }
    for (const [x, y] of [[7, -1], [8, -2], [9, -2], [10, -1]]) punto(px + x, py + y, 4);
  } else {
    const ap = p.aplasta + p.duerme * 1.3, k = 1 - .34 * p.aplasta - p.duerme * 1.05, cu = py - 13 * k, cx = y => px + p.cola * ((y - cu) / 13) ** 2 * 5 + Math.sin(t * 5 - y * .45) * p.onda * Math.max(0, (y - cu) / 13) - p.inclina * (y - py) / 4.4;
    const ancho = y => 3.4 + (y - cu) / k * .52 * (1 + ap * .35) + p.duerme * 5, hy = cu - 7.4 + p.cabeceo, hx = cx(cu) + p.inclina * 1.3, br = Math.round(p.brazos * 6), paso = Math.floor(t * 3.2 * Math.min(1, p.onda + Math.abs(p.cola)));
    const mano = [-1, 1].map(s => elipse(cx(cu + 3) + s * (5.4 + p.brazos * 2.2), cu + 4.5 - br, 2.6, 2.6));
    capa((x, y) => y > cu && y < py - (Math.floor((x - Math.round(cx(py)) + 96 + paso) / 3) % 2 ? 1 : 0) + p.cuelga && Math.abs(x - cx(y)) < ancho(y) || p.brazos > .08 && mano.some(f => f(x, y)), (x, y) => x > cx(y) + 3 + (y - cu) * .25 || x === Math.round(cx(y)) - 3 - (y - cu > 7 ? 1 : 0) ? 2 : 1);
    const cab = elipse(hx, hy, 8.4, 8); capa(cab, (x, y) => ((x - hx + 2.5) / 8.8) ** 2 + ((y - hy + 1.6) / 8.4) ** 2 > 1 ? 2 : 1);
    // El cordón rojo y su nudo, que se van para donde sopla.
    const ny = Math.round(cu), nx = Math.round(hx); for (let x = -5; x < 5; x++) for (let y = 0; y < 2; y++) punto(nx + x, ny + y, 4); const v = Math.round(p.cola * 1.6); for (const [x, y, w] of [[-2, 2, 0], [-3, 3, 1], [-3, 4, 2], [1, 2, 0], [2, 3, 1], [2, 4, 2]]) punto(nx + x + Math.round(v * w / 2), ny + y, 4);
    // Los ojos.
    const ox = Math.round(acotar(p.mx, -1, 1) * 2), oy = Math.round(acotar(p.my, -1, 1) * 2), ey = Math.round(hy - .6) + oy; for (const x0 of [-5, 2]) { const x = nx + x0 + ox; if (p.cierra > .5 || p.duerme > .3) { punto(x, ey + 1, 3); punto(x + 1, ey + 1, 3); } else for (let j = p.susto > .3 ? -1 : 0; j < 3; j++) { punto(x, ey + j, 3); punto(x + 1, ey + j, 3); } }
  }
  for (const c of chispas) for (const [x, y] of c.f) punto(c.x + x, c.y + y, c.c);
  const d = hoja.data; for (let i = 0; i < L * L; i++) { const c = COLOR[quien[i]], x = i % L, y = i / L | 0, ve = c && p.alfa * 16 > BAYER[(y & 3) * 4 + (x & 3)]; d[i * 4 + 3] = ve ? 255 : 0; if (ve) { d[i * 4] = c[0]; d[i * 4 + 1] = c[1]; d[i * 4 + 2] = c[2]; } } pincel.putImageData(hoja, 0, 0);
}
/* Lo que suelta: chispas rojas cuando celebra, una zeta cuando duerme. */
const chispas = [], CHISPA = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]], ZETA = [[0, 0], [1, 0], [2, 0], [1, 1], [0, 2], [1, 2], [2, 2]];
const soltar = (x, y, vx, vy, vida, c, f) => chispas.push({ x0: x, y0: y, x, y, vx, vy, vida, c, f });
const celebrar = () => { for (let i = 0; i < 5; i++) { const a = -Math.PI * (.15 + i * .175); soltar(PIE[0], PIE[1] - 26, Math.cos(a) * azar(14, 20), Math.sin(a) * azar(14, 22), azar(.6, .9), 4, i % 2 ? CHISPA : [[0, 0]]); } };

/* ---------- dónde puede estar ---------- */
const vista = document.querySelector('#vista'), mirador = document.querySelector('#mirador'), menu = document.querySelector('.menu'), chico = matchMedia('(orientation:landscape) and (max-height:540px)'), quieto = matchMedia('(prefers-reduced-motion:reduce)');
const PAGINAS = ['feed', 'mirar', 'pared', 'cuaderno', 'hacer', 'ajustes', 'indice', 'ruta', 'yo'];
const cruza = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1], caja = r => [r.left, r.top, r.right, r.bottom];
/** Lo que se ve de una cosa. En Mirar, una imagen abierta no llena toda su caja. */
function marco(e) {
  const r = e.getBoundingClientRect(); if (e.tagName !== 'IMG' || !e.naturalWidth || !mirador.contains(e)) return r;
  const k = Math.min(r.width / e.naturalWidth, r.height / e.naturalHeight), w = e.naturalWidth * k, a = e.naturalHeight * k; return new DOMRect(r.left + (r.width - w) / 2, r.top + (r.height - a) / 2, w, a);
}
/** La hoja donde está parado: una imagen abierta en Mirar, o la página. */
const hojaDe = e => e?.closest('.rollo article'), enMuro = e => e?.closest('.tramo');
/** Todo lo que se lee o se toca en la pantalla: ahí no se para. */
function ocupado() {
  const l = []; for (const e of document.querySelectorAll(mirador.open ? '#mirador img,#mirador button,#mirador a' : '#vista img,#vista video,#vista button:not(.blanco),#vista a,#vista input,#vista textarea,.barra a')) { const r = marco(e); if (r.bottom > 0 && r.top < innerHeight && r.width && !(e.tagName === 'TEXTAREA' && !e.value)) l.push([caja(r), e]); }
  const w = document.createTreeWalker(mirador.open ? mirador : vista, NodeFilter.SHOW_TEXT), g = document.createRange(); for (let n; n = w.nextNode();) { if (!n.data.trim()) continue; const p = n.parentElement.getBoundingClientRect(); if (p.bottom < 0 || p.top > innerHeight) continue; g.selectNodeContents(n); for (const r of g.getClientRects()) l.push([caja(r), n.parentElement]); }
  return l;
}
/** Los sitios libres de esta pantalla: detrás de una imagen, encima de ella o de una tarjeta, o detrás del menú. */
function lugares() {
  const abierta = mirador.open, techo = abierta ? 4 : 70, piso = abierta ? innerHeight : menu.getBoundingClientRect().top, lleno = ocupado(), cabe = (b, sin, sube) => b[0] > 4 && b[2] < innerWidth - 4 && b[1] > techo && b[3] <= piso + 1 && !lleno.some(([r, e]) => e !== sin && !(sube && enMuro(e)) && !(sin?.contains(e) && e.contains(sin.querySelector('img'))) && cruza(b, r)), l = [];
  const cosas = abierta ? [...mirador.querySelectorAll('.rollo img')].filter(e => { const r = marco(e); return r.width > 60 && Math.abs(r.left + r.width / 2 - innerWidth / 2) < 40; }) : [...vista.querySelectorAll('img,section,article,figure,li')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 110 && r.height > 60 && r.bottom > techo && r.top < piso - 20 && !e.closest('.principal') && (e.tagName === 'IMG' || getComputedStyle(e).boxShadow !== 'none'); });
  for (const e of cosas) {
    // En el muro no queda espacio entre imágenes: se sienta en una esquina, sobre la de arriba. Prefiere las que te gustan.
    const r = marco(e), foto = e.tagName === 'IMG', muro = enMuro(e), gana = muro && e.nextElementSibling ? 2.5 : 1;
    const libres = alto => (muro ? uno([[.16, .84], [.84, .16]]) : [.82, .2, .5]).map(u => acotar(r.width * u, 30, r.width - 30)).filter(x => cabe([r.left + x - 25, r.top - alto, r.left + x + 25, r.top - 1], e, muro)), de = libres(62), poco = de.length ? [] : libres(30);
    if (de.length) l.push({ que: 'encima', e, dx: de[0], peso: (foto ? 2 : 2.4) * gana }); else if (poco.length) l.push({ que: 'borde', e, dx: poco[0], otro: poco[1], peso: 2 });
    if (foto && r.height > 90) for (const s of [1, -1]) for (const v of [.78, .55]) { const y = r.top + r.height * v, x = s > 0 ? r.right : r.left; if (y < piso - 6 && cabe(s > 0 ? [x + 1, y - 62, x + 42, y] : [x - 42, y - 62, x - 1, y], e)) { l.push({ que: 'lado', e, s, v, peso: 3 }); break; } }
  }
  if (!abierta && !document.body.classList.contains('en-portada') && !chico.matches) for (const u of [.78, .2, .5]) { const x = innerWidth / 2 + (u - .5) * Math.min(innerWidth, 680); if (cabe([x - 26, piso - 64, x + 26, piso], null)) { l.push({ que: 'abajo', x, peso: l.length ? .8 : 2 }); break; } }
  return l;
}

/* ---------- lo que hace ---------- */
const NUEVO = { x: 0, y: 0, alfa: 1, mx: 0, my: 0, cierra: 0, aplasta: 0, brazos: 0, cola: 0, onda: .3, inclina: 0, cabeceo: 0, cuelga: 0, duerme: 0, susto: 0 };
const p = { ...NUEVO }, va = { ...NUEVO }; let lugar = null, plan = null, pausa = 2.4, t = 0, antes = 0, raf = 0, parpadeo = 2, viento = 0, y0 = scrollY, mira = null, tapa = false, ultimo = null, sentado = false, zeta = 0, seccion = '', revisar = 1, corrido = 0, celebrado = false, abierto = false;
const espera = s => { let k = 0; return dt => (k += dt) >= s; }, ya = f => () => { f(); return true; }, pon = o => ya(() => Object.assign(va, o)), ver = (x, y = 0) => ya(() => { mira = null; va.mx = x; va.my = y; });
/** Va de donde está a otro sitio, medido desde su lugar. */
const ir = (x, y, s, curva = suave) => { let k = 0, a; return dt => { a ??= [p.x, p.y]; k = Math.min(1, k + dt / s); const u = curva(k), nx = a[0] + (x - a[0]) * u, ny = a[1] + (y - a[1]) * u; if (dt) va.cola = acotar(-(nx - p.x) / dt / 60, -1, 1); p.x = nx; p.y = ny; if (k < 1) return false; va.cola = 0; return true; }; };
const brinco = (alto = 14, s = .42) => { let k = 0, a; return dt => { a ??= p.y; if (!k) p.aplasta = .7; k = Math.min(1, k + dt / s); p.y = a - Math.sin(Math.PI * k) * alto; if (k < 1) return false; p.y = a; p.aplasta = .8; return true; }; };
const rebota = u => 1 + 2.7 * (u - 1) ** 3 + 1.7 * (u - 1) ** 2;
const noche = () => { const h = new Date().getHours(); return h >= 23 || h < 6; };
const curiosea = () => uno([[ver(-1), espera(azar(.8, 1.6)), ver(1, -.4), espera(azar(.8, 1.6)), ver(0)], [ver(0, -1), espera(1.4), pon({ inclina: .5 }), espera(1), pon({ inclina: 0 }), ver(0)], [ver(.6, .8), espera(1.6), ver(0)]]);
const saluda = () => { let k = 0; return dt => { k += dt; va.brazos = k < 1.1 ? .7 + Math.sin(k * 14) * .3 : 0; return k > 1.4; }; };
const asoma2 = () => [ver(uno([-1, 1]), .4), ir(0, 32, .4), espera(1.6), ver(0, -.3), espera(1), pon({ inclina: .4 }), espera(1.2), pon({ inclina: 0 }), espera(.4), ir(0, 66, .4)];
const siesta = (s, sigue = false) => { let k = 0; zeta = 1; return dt => { k += dt; va.duerme = k < s || sigue ? 1 : 0; if (k < s && p.duerme > .9 && (zeta -= dt) < 0 && lugar.que !== 'borde') { zeta = 2.3; soltar(PIE[0] + 9, PIE[1] - 14, 1.6, -4.5, 2, 5, ZETA); } return k > s + (sigue ? 0 : .7); }; };
function guion(l) {
  Object.assign(p, NUEVO); Object.assign(va, NUEVO); mira = null; sentado = false; const enMirar = enMuro(l.e) || hojaDe(l.e), gusta = enMuro(l.e) && l.e.nextElementSibling;
  // En Mirar se queda viendo la imagen, y después te mira a ti.
  const contempla = [ver(-.1, 1), espera(1.8), pon({ inclina: uno([-.45, .45]) }), espera(1.5), pon({ inclina: 0 }), ver(0), espera(.9), ...(gusta ? [ya(celebrar), brinco(8), espera(.8)] : []), ver(-.1, 1), espera(1.4), ver(0), espera(.6)];
  const quedarse = hojaDe(l.e) ? contempla : [...(enMirar ? contempla : []), ...curiosea(), espera(azar(1, 2.5)), ...(Math.random() < (noche() ? .9 : .4) ? [siesta(azar(7, 13)), ver(0), espera(1)] : [...curiosea(), espera(azar(1, 3))])];
  if (l.que === 'lado') {
    // Sale de detrás de la imagen, la mira, te mira y se vuelve a meter.
    const s = l.s, f = 34, a = 7; p.x = -s * f; p.y = 0; tapa = true; return [ver(-s * .4), pon({ inclina: s * .5 }), ir(-s * 13, 0, .9), espera(.8), pon({ cierra: 0 }), ir(s * (a - 4), 0, .7), ver(-s, -.5), espera(2.2), pon({ inclina: -s * .35 }), espera(1), ver(0), pon({ inclina: 0 }), espera(1.6), ...(Math.random() < .4 ? [saluda()] : []), ...(Math.random() < .5 ? [ver(-s, -.3), espera(1.6)] : []), pon({ inclina: s * .4 }), espera(.3), ir(-s * f, 0, .55)];
  }
  if (l.que === 'abajo') { p.y = 66; tapa = false; return [ver(0, -.8), ir(0, 30, .9), espera(1.5), ver(-.8, -.6), espera(1.1), ver(0, -.8), ir(0, 6, .5, rebota), pon({ aplasta: 0 }), espera(.6), ya(() => { sentado = true; }), ...quedarse, ya(() => { sentado = false; }), pon({ brazos: 0 }), ir(0, 66, .8)]; }
  if (l.que === 'borde') {
    // Aquí no cabe de pie: asoma los ojos, se agacha, y sale por otro lado o se sube a dormir.
    p.y = 66; tapa = true; const asoma = [ver(0, -.6), ir(0, 32, .6), espera(.9), ver(0), espera(.8), ver(uno([-1, 1]), .5), espera(1.3), ver(0), espera(.7), ir(0, 66, .35), espera(.9)], cambia = ya(() => { if (l.otro) l.dx = l.otro; });
    return Math.random() < .5 ? [...asoma, cambia, ...asoma2()] : [...asoma, ya(() => { p.duerme = va.duerme = 1; p.y = 30; }), ir(0, 0, .8), ya(() => { tapa = false; }), siesta(azar(8, 14), true), ya(() => { tapa = true; }), ir(0, 32, .6)];
  }
  // Sube por detrás, se acomoda en el borde y la tela le cuelga por enfrente.
  p.y = 68; tapa = true; return [ver(0, -.6), ir(0, 32, .7), espera(1), ver(0), ir(0, -12, .55), ya(() => { tapa = false; }), ir(0, 4, .28, u => u * u), ya(() => { p.aplasta = .9; va.cuelga = 1; va.aplasta = .22; sentado = true; if (enMirar) cede(l.e); }), espera(.7), ...quedarse, ya(() => { sentado = false; va.cuelga = va.aplasta = 0; }), pon({ aplasta: .5 }), espera(.2), pon({ aplasta: 0, brazos: .5 }), ir(0, -14, .3), ya(() => { tapa = true; va.brazos = 0; }), ir(0, 68, .6, u => u * u)];
}
/** La imagen baja un poquito cuando se le sienta encima. */
const cede = e => (e.closest('.tramo button') || e).animate([{ translate: '0 0' }, { translate: '0 4px' }, { translate: '0 -1px' }, { translate: '0 0' }], { duration: 420, easing: 'ease-out' });
function aparecer(l) { (hojaDe(l.e) || document.body).append(lienzo); lugar = l; y0 = scrollY; corrido = viento = 0; revisar = 1; ultimo = l.e || 'menu'; plan = guion(l); lienzo.style.position = l.que === 'abajo' ? 'fixed' : 'absolute'; lienzo.hidden = false; }
function irse() { lugar = plan = mira = null; lienzo.hidden = true; chispas.length = 0; pausa = mirador.open ? azar(9, 18) : azar(16, 34); }
/** Se hace transparente y desaparece, sin estorbar. */
function esfumarse() { if (!lugar) return; sentado = false; let k = 0; const y = p.y; plan = [dt => { k += dt; va.brazos = .8; p.y = y - k * 26; p.alfa = va.alfa = 1 - k / .55; return k > .55; }]; plan.fuga = true; }
/** Se mete por donde salió. */
function esconderse() { if (!lugar || plan?.fuga) return; sentado = false; va.duerme = 0; Object.assign(va, { brazos: 0, inclina: 0, cuelga: 0 }); plan = lugar.que === 'abajo' || lugar.que === 'borde' ? [ya(() => { tapa = !!lugar.e; }), ir(0, 68, .3)] : lugar.que === 'lado' ? [ir(-lugar.s * 34, 0, .3)] : [ya(esfumarse), espera(1)]; plan.fuga = true; }
/** Si algo que se lee le llegó por debajo, se quita. */
function estorba(o) { if (p.y > 40 || lugar.que === 'lado' && Math.abs(p.x) > 24) return false; const b = lugar.que === 'lado' ? (lugar.s > 0 ? [o[0] + 2, o[1] - 50, o[0] + 30, o[1] - 4] : [o[0] - 30, o[1] - 50, o[0] - 2, o[1] - 4]) : [o[0] - 18, o[1] - (lugar.que === 'borde' ? 22 : 50), o[0] + 18, o[1] - 3]; return ocupado().some(([r, e]) => e !== lugar.e && !(lugar.que !== 'lado' && enMuro(lugar.e) && enMuro(e)) && !e.contains(lugar.e) && !lugar.e?.contains(e) && cruza(b, r)); }
/** Viene a donde pasó algo, o deja lo que hacía. Dice si pudo. */
function acude(cerca) {
  if (quieto.matches || !puede()) return false; if (!lugar) { const alto = x => Math.abs((x.e?.getBoundingClientRect().top ?? innerHeight * 2) - cerca), l = lugares().filter(x => x.que !== 'borde').sort((a, b) => alto(a) - alto(b)); if (!l.length) return false; aparecer(l[0]); const s = lugar.s; plan = s ? [ver(-s * .4), ir(s * 12, 0, .6, rebota)] : [ver(0, -.3), ir(0, lugar.que === 'abajo' ? 6 : 4, .45, rebota), ya(() => { tapa = false; })]; } else if (plan?.fuga || plan?.fiesta) return false; else plan = lugar.s && p.x * lugar.s < 8 ? [ir(lugar.s * 12, 0, .5, rebota)] : []; plan.fiesta = true;
  va.duerme = 0; mira = null; return true;
}
const seVa = () => lugar.que === 'lado' ? [ir(-lugar.s * 34, 0, .6)] : [ya(() => { tapa = !!lugar?.e; }), ir(0, 68, .8)];
/** Brinca de gusto. Si no estaba, se asoma a celebrar. */
export function festeja(cerca = 0) {
  if (acude(cerca)) plan.push(pon({ brazos: 1, mx: 0, my: -.4 }), ya(celebrar), brinco(18), ya(celebrar), brinco(12), pon({ brazos: 0, my: 0 }), espera(1.4), ...seVa());
}
/** Mira la imagen, dice que no con la cabeza y se va. */
export function niega() {
  if (acude(0)) plan.push(ver(0, .8), espera(.45), ...[-1, 1, -1, 1].flatMap(s => [pon({ mx: s, my: .1, inclina: s * .4 }), espera(.17)]), pon({ mx: 0, my: 0, inclina: 0 }), espera(.5), ...seVa());
}

/* ---------- el tiempo ---------- */
function donde() {
  if (lugar.que === 'abajo') return [lugar.x, menu.getBoundingClientRect().top]; if (!lugar.e.isConnected) return null; const r = marco(lugar.e); if (hojaDe(lugar.e) && Math.abs(r.left + r.width / 2 - innerWidth / 2) > innerWidth / 2) return null; if (r.bottom < 40 || r.top > innerHeight - 40 || !r.width) return null;
  return lugar.que !== 'lado' ? [r.left + lugar.dx, r.top] : [lugar.s > 0 ? r.right : r.left, r.top + r.height * lugar.v];
}
function cuadro(ahora) {
  raf = 0; if (document.hidden || !PAGINAS.includes(document.body.dataset.vista)) return lugar && irse(); const dt = Math.min(lugar ? .12 : .6, (ahora - antes) / 1000); antes = ahora; t += dt;
  // Al abrir o cerrar una imagen se va, y se asoma pronto en lo nuevo.
  if (abierto !== mirador.open) { abierto = mirador.open; if (lugar) irse(); pausa = azar(1.6, 3.4); }
  if (!lugar) { if ((pausa -= dt) > 0 || !puede()) return seguir(); const l = lugares().filter(x => (x.e || 'menu') !== ultimo), s = (l.length ? l : lugares()).map(x => [x, Math.random() ** (1 / x.peso)]).sort((a, b) => b[1] - a[1])[0]; if (!s) { pausa = 3; return seguir(); } aparecer(s[0]); }
  const o = donde(); if (!o || !puede()) { irse(); return seguir(); }
  const q = plan; if (q[0](dt)) q.shift(); if (!plan?.length) { irse(); return seguir(); }
  if ((revisar -= dt) < 0) { revisar = 1; if (estorba(o)) esconderse(); }
  // Todo se acerca a lo que quiere; lo que cambia de golpe rebota.
  for (const k of ['brazos', 'inclina', 'cuelga', 'mx', 'my', 'duerme', 'aplasta', 'cola']) p[k] = acerca(p[k], va[k], { duerme: 5, aplasta: 9, mx: 14, my: 14, cola: 8 }[k] || 11, dt); p.susto = Math.max(0, p.susto - dt); p.cabeceo = Math.sin(t * 2.2) * .5;
  // Al deslizar la página, la tela se le va para el otro lado.
  const ds = scrollY - y0; y0 = scrollY; corrido = ds ? corrido + Math.abs(ds) : 0; if (lugar.que === 'abajo' && corrido > 24) esconderse(); viento = acerca(viento, acotar(ds / 40, -1, 1), 6, dt); p.onda = .3 + Math.abs(viento) * 2 + Math.abs(p.cola) * .8; if (Math.abs(viento) > .5 && p.duerme > .5) va.duerme = 0;
  if ((parpadeo -= dt) < 0) { parpadeo = p.cierra ? azar(1.8, 5) : .13; p.cierra = p.cierra ? 0 : 1; }
  const vx = Math.round((o[0] + p.x) / E) * E, vy_ = Math.round((o[1] + p.y) / E) * E + (lugar.e && lugar.que !== 'lado' ? o[1] - Math.round(o[1] / E) * E : 0);
  if (mira) { const m = mira(); if (m) { p.mx = acerca(p.mx, acotar((m[0] - vx) / 60, -1, 1), 14, dt); p.my = acerca(p.my, acotar((m[1] - vy_ + 40) / 70, -1, 1), 14, dt); } }
  for (let i = chispas.length; i--;) { const c = chispas[i]; c.vida -= dt; c.x0 += c.vx * dt; c.y0 += c.vy * dt; if (c.c === 4) c.vy += 26 * dt; c.x = Math.round(c.x0 + (c.c === 5 ? Math.sin(c.vida * 4) : 0)); c.y = Math.round(c.y0); if (c.vida < 0) chispas.splice(i, 1); }
  dibujar(p, t); const hoja_ = hojaDe(lugar.e)?.getBoundingClientRect(), [ox, oy] = hoja_ ? [-hoja_.left, -hoja_.top] : lugar.que === 'abajo' ? [0, 0] : [scrollX, scrollY], izq = vx - PIE[0] * E + ox, arr = vy_ - PIE[1] * E + oy; lienzo.style.transform = `translate(${izq}px,${arr}px)`;
  // Detrás de la imagen: se recorta justo en su borde.
  if (tapa && lugar.e) { const r = marco(lugar.e), a = r.left + ox - izq, b = r.top + oy - arr; lienzo.style.clipPath = lugar.que === 'lado' ? `path(evenodd,"M-9 -9H${L * E + 9}V${L * E + 9}H-9ZM${a} ${b}H${a + r.width}V${b + r.height}H${a}Z")` : `inset(0 0 ${Math.max(0, L * E - b)}px)`; } else lienzo.style.clipPath = '';
  seguir();
}
const puede = () => PAGINAS.includes(document.body.dataset.vista) && !chico.matches && !document.querySelector('dialog[open]:not(#mirador)') && document.querySelector('#subrayado').hidden && !(document.body.dataset.vista === 'feed' && document.body.classList.contains('en-portada'));
/* Doce cuadros por segundo cuando está, y casi nada mientras espera. */
function seguir() { if (!quieto.matches) raf ||= setTimeout(() => requestAnimationFrame(cuadro), lugar ? 76 : 400); }

/* ---------- a qué le hace caso ---------- */
const cerca = (e, r) => { if (!lugar) return false; const c = lienzo.getBoundingClientRect(); return Math.hypot(e.clientX - c.left - PIE[0] * E, e.clientY - c.top - (PIE[1] - 16) * E) < r; };
let raton = null;
addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; raton = cerca(e, 230) ? [e.clientX, e.clientY] : null; if (raton && sentado && va.duerme === 0) mira = () => raton; }, { passive: true });
addEventListener('pointerdown', e => {
  if (!lugar || plan?.fuga) return; if (cerca(e, 34) && !e.target.closest?.('a,button,input,textarea,summary')) { p.susto = 1; if (p.duerme > .5) { va.duerme = 0; plan = [espera(.5), ver(0), brinco(8), saluda(), espera(1), ya(esfumarse), espera(1)]; } else { sentado = false; plan = [pon({ brazos: 1, mx: 0, my: 0 }), brinco(16), pon({ brazos: 0 }), espera(.35), ya(esfumarse), espera(1)]; } }
  else if (cerca(e, 170) && p.duerme < .5) { const q = [e.clientX, e.clientY]; mira = () => q; setTimeout(() => { if (mira?.() === q) { mira = null; va.mx = va.my = 0; } }, 1500); }
}, { passive: true });
document.addEventListener('click', e => { const b = e.target.closest?.('.like'); if (b && !mirador.contains(b) && b.getAttribute('aria-pressed') === 'false') setTimeout(festeja, 220, e.clientY); });
// Mientras escribes, sigue con los ojos lo que escribes.
vista.addEventListener('input', e => { if (!lugar || plan?.fuga) return; const c = e.target; va.duerme = 0; mira = () => { const r = c.getBoundingClientRect(); return [r.left + r.width * .4, Math.min(r.bottom, r.top + 40 + (c.value?.length || 0) * .8)]; }; });
document.addEventListener('visibilitychange', () => { antes = performance.now(); if (!document.hidden) seguir(); }); quieto.addEventListener('change', () => { if (quieto.matches) irse(); else seguir(); });
/** Al cambiar de página se va; en la nueva se asoma al rato. */
export function pagina(nueva) { if (nueva === seccion) return; seccion = nueva; if (lugar) irse(); ultimo = null; pausa = azar(2, 4.5); antes = performance.now(); seguir(); if (nueva === 'hacer' && !celebrado && /Ya hiciste la de hoy/.test(vista.querySelector('.tarea-hoy')?.textContent || '')) setTimeout(() => { if (seccion === 'hacer') { celebrado = true; festeja(); } }, 900); }
document.body.append(lienzo); seguir();
export const pruebas = { p, va, lugares, aparecer, festeja, niega, irse, cuadro: ms => { antes = ms - 80; cuadro(ms); }, lugar: () => lugar, plan: () => plan, forzar: () => { pausa = 0; } };
