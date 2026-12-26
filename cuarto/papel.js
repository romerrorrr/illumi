/* El espíritu de papel que vive en el Taller: una hoja marfil por fuera y roja por dentro, doblada.
   `pintar` lo dibuja y `vida` decide qué hace. Todo sale de aquí: no usa archivos de Blender. */
import { Vector3, Matrix4, Quaternion, Euler, Vector4, BufferGeometry, BufferAttribute, PlaneGeometry, Group, Mesh, ShaderMaterial, MeshBasicMaterial, DoubleSide, DynamicDrawUsage, CatmullRomCurve3 } from 'three';

const V = (x, y, z) => new Vector3(x, y, z), TAU = Math.PI * 2, mezcla = (a, b, t) => a + (b - a) * t, acotar = (x, a, b) => Math.min(b, Math.max(a, x)), suave = t => t * t * (3 - 2 * t);
const gira = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export const ALTO = .34; // metros, de pie

/* ---------- los dobleces ---------- */
// Cada punta de la hoja: de pie, dormido y planeando. Las que terminan en L tienen su espejo en R.
const PUNTAS = {
  frente: [[0, .53, .09], [0, .27, .10], [0, .50, .07]], nuca: [[0, .55, -.12], [0, .29, -.10], [0, .53, -.09]], solapa: [[0, .535, .128], [0, .275, .135], [0, .505, .10]], pico: [[0, .17, .186], [0, .07, .262], [0, .16, .10]],
  hombroL: [[-.25, .50, -.03], [-.31, .19, -.06], [-.24, .50, -.03]], cuelloL: [[-.215, .50, .022], [-.25, .205, .03], [-.20, .495, .01]],
  baseL: [[-.33, 0, .05], [-.46, 0, .03], [-.17, -.04, -.01]], proa: [[0, 0, .215], [0, 0, .30], [0, -.10, .07]], popa: [[0, 0, -.20], [0, 0, -.30], [0, -.10, -.08]],
  manoL: [[-.47, .27, .13], [-.56, .012, .17], [-.80, .43, -.10]], codoL: [[-.27, .24, .06], [-.37, .03, .11], [-.27, .17, -.05]],
};
// La cabeza se mueve aparte, alrededor de la barbilla.
const CABEZA = { cima: [0, .40, -.08], sienL: [-.215, .155, -.03], barba: [0, -.03, .085], nariz: [0, .20, .105], atras: [0, .10, -.20], puntaA: [-.045, .335, -.05], puntaB: [.05, .315, -.045], punta: [.10, .45, .05] };
const MARFIL = [.80, .755, .655], ROJO = [.50, .035, .022];
// [a, b, c, color por fuera, color por dentro, luz en cada punta]. `cara` marca dónde van los ojos.
const PAR = [['cima', 'sienL', 'nariz', 0, [1, 1, 1], 1], ['sienL', 'barba', 'nariz', 0, [1, .88, 1], 1], ['cima', 'atras', 'sienL', 0], ['sienL', 'atras', 'barba', 0, [.9, .6, .6]],
  ['frente', 'hombroL', 'baseL', 0, [.5, .8, 1]], ['frente', 'baseL', 'proa', 0, [.55, 1, 1]], ['nuca', 'baseL', 'hombroL', 0], ['nuca', 'popa', 'baseL', 0], ['frente', 'nuca', 'hombroL', 1, [.4, .5, .6]],
  ['solapa', 'cuelloL', 'pico', 1, [.5, .8, 1]], ['hombroL', 'manoL', 'codoL', 0, [.8, 1, .9]]];
const espejo = n => n.endsWith('L') ? n.slice(0, -1) + 'R' : n;
const CARAS = [...PAR.flatMap(([a, b, c, k, l = [1, 1, 1], cara = 0]) => [[a, b, c, k, l, cara], [espejo(a), espejo(c), espejo(b), k, [l[0], l[2], l[1]], cara]]), ['puntaA', 'puntaB', 'punta', 1, [.8, .8, 1], 0]];
const NOMBRES = [...new Set(CARAS.flatMap(c => c.slice(0, 3)))];

/* ---------- cómo se ve ---------- */
export function pintar({ TONO, SOMBRA, uniformes, mancha }) {
  const n = CARAS.length * 3, donde = Object.fromEntries(NOMBRES.map(k => [k, V(0, 0, 0)])), fija = {}, geo = new BufferGeometry();
  for (const k of NOMBRES) { const l = k.endsWith('R') ? k.slice(0, -1) + 'L' : k, p = PUNTAS[l]?.[0] || [CABEZA[l][0], CABEZA[l][1] + .5, CABEZA[l][2] + .05]; fija[k] = V(k === l ? p[0] : -p[0], p[1], p[2]); }
  const at = (nombre, l, k) => geo.setAttribute(nombre, new BufferAttribute(new Float32Array(l), k)), lados = { h: [], b: [], q: [], a: [], d: [] };
  for (const [a, b, c, k, luz, cara] of CARAS) {
    const P = [a, b, c].map(x => fija[x]), S = V(0, 0, 0).crossVectors(P[1].clone().sub(P[0]), P[2].clone().sub(P[0])).length();
    P.forEach((p, i) => { lados.h.push(p.x, p.y, p.z); lados.a.push(...(k ? ROJO : MARFIL)); lados.d.push(...(k ? MARFIL : ROJO)); lados.q.push(luz[i], cara); lados.b.push(...[0, 1, 2].map(j => j === i ? S / P[(i + 1) % 3].distanceTo(P[(i + 2) % 3]) : 0)); });
  }
  const pos = new BufferAttribute(new Float32Array(n * 3), 3); pos.setUsage(DynamicDrawUsage); geo.setAttribute('position', pos); at('hoja', lados.h, 3); at('fuera', lados.a, 3); at('dentro', lados.d, 3); at('doblez', lados.b, 3); at('marca', lados.q, 2);
  const u = { ...uniformes, vr: { value: new Vector4() }, vg: { value: new Vector4() }, vb: { value: new Vector4() }, mirada: { value: new Vector3() } };
  const figura = new Mesh(geo, new ShaderMaterial({ side: DoubleSide, uniforms: u, vertexShader: 'attribute vec3 hoja, fuera, dentro, doblez; attribute vec2 marca; varying vec3 w, h, a1, b1, d; varying vec2 m; void main(){ w = position; h = hoja; a1 = fuera; b1 = dentro; d = doblez; m = marca; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 w, h, a1, b1, d; varying vec2 m; uniform vec4 vr, vg, vb; uniform vec3 mirada, aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], conSol; ${TONO} ${SOMBRA}
    float az(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); } float ru(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(az(i), az(i + vec3(1,0,0)), f.x), mix(az(i + vec3(0,1,0)), az(i + vec3(1,1,0)), f.x), f.y), mix(mix(az(i + vec3(0,0,1)), az(i + vec3(1,0,1)), f.x), mix(az(i + vec3(0,1,1)), az(i + vec3(1,1,1)), f.x), f.y), f.z); }
    vec3 cielo(vec3 N){ vec4 q = vec4(1., N); return max(vec3(dot(vr, q), dot(vg, q), dot(vb, q)), 0.); }
    vec3 lamparas(vec3 N){ vec3 e = vec3(0.); for (int i = 0; i < 3; i++) { vec3 l = focos[i] - w; float l2 = dot(l, l); l /= sqrt(l2); e += kLam * vec3(1., .74, .5) * min(6., fuerza[i] / l2) * smoothstep(.3, .75, l.y) * max(0., (dot(N, l) + .12) / 1.12); } return e; }
    void main(){
      // Cada cara es plana: la dirección sale de la propia superficie.
      vec3 N = normalize(cross(dFdx(w), dFdy(w))); if (dot(N, cameraPosition - w) < 0.) N = -N;
      vec3 a = gl_FrontFacing ? a1 : b1; float g = ru(h * 60.) * .5 + ru(h * 170.) * .5, fibra = smoothstep(.80, .97, ru(vec3(h.x * 14. + h.y * 60., h.y * 9. - h.x * 40., h.z * 50.)));
      a *= .93 + .10 * g + .05 * fibra; a = mix(a, a * 1.12 + .02, smoothstep(.012, .002, min(d.x, min(d.y, d.z))) * .8);
      N = normalize(N + (vec3(ru(h * 40.), ru(h * 40. + 9.), ru(h * 40. + 17.)) - .5) * .10);
      float sol = 0.; if (conSol > 0.) { vec3 s = (aSol * vec4(w, 1.)).xyz * .5 + .5; sol = tapa(fija, s, .012) * mix(.25, 1., tapa(viva, s, .0045)); }
      // El papel es delgado: parte de la luz lo atraviesa y sale más cálida.
      vec3 x = ((cielo(N) + lamparas(N) + kSol * sol * max(0., (dot(N, aLuz) + .12) / 1.12)) * m.x + (cielo(-N) + lamparas(-N) + kSol * sol * max(0., (dot(-N, aLuz) + .2) / 1.2)) * .22 * vec3(1., .86, .66)) * a;
      if (m.y > .5 && gl_FrontFacing) {
        vec2 p = vec2(abs(h.x - mirada.x) - .085, h.y - mirada.y - .665); float r = .030, aa = fwidth(h.y) + .0015, c = mirada.z;
        float abierto = smoothstep(r + aa, r - aa, length(p / vec2(.72, max(.12, 1. - c)))), arco = smoothstep(r * .20 + aa, r * .20 - aa, abs(p.y + r * .55 - p.x * p.x / r * .9)) * smoothstep(r * 1.05 + aa, r * 1.05 - aa, abs(p.x));
        x = mix(x, x * .015, mix(abierto, arco, smoothstep(.75, .95, c)) * .97);
      }
      gl_FragColor = vec4(tono(x / 3.14159), 1.); }` })); figura.frustumCulled = false;
  const eco = new Mesh(geo, new ShaderMaterial({ side: DoubleSide, vertexShader: 'void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' })); eco.frustumCulled = false;
  const pisada = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); pisada.renderOrder = 1;
  const todo = new Group(); todo.add(figura, pisada); todo.visible = eco.visible = false;
  /** Pone cada cara donde están ahora sus puntas. */
  function doblar() { let i = 0; for (const c of CARAS) for (let j = 0; j < 3; j++) { const p = donde[c[j]]; pos.setXYZ(i++, p.x, p.y, p.z); } pos.needsUpdate = true; }
  return { todo, eco, pisada, donde, doblar, luz: u, mirada: u.mirada.value };
}

/* ---------- lo que hace ---------- */
/**
 * `sala`: { ocupado: [[x, z, r] o [x, z, ancho/2, fondo/2]], darumas(): [{ d, x, y, z, h, v, preso }], toque(d, dx, dz), camara, alto(x, y, z): altura de lo primero que hay debajo, pasa(a, b): nada fijo en medio,
 *   cuerpo: su peso, `b`, con soltar(gira), tomar() y tapa(cuáles bolas chocan), cima(d): la punta de un daruma y hacia dónde apunta,
 *   sitios: { ventana, mesa, vista, escondite, papeles }: [[x, z, y]], solo(): nadie toca hace rato }
 */
export function vida(arte, sala, luzEn, { quieto = false, azar = Math.random } = {}) {
  const entre = (a, b) => mezcla(a, b, azar()), uno = l => l[Math.floor(azar() * l.length)], ANCHO = .11, MEDIO = ALTO * .45;
  const AN = -2.35, CELDA = .09, NX = 53, NZ = 36, Z0 = -1.15, celda = (x, z) => [Math.round((x - AN) / CELDA), Math.round((z - Z0) / CELDA)], sitio = (i, j) => [AN + i * CELDA, Z0 + j * CELDA];
  let dar = [], t = 0, cuadro = 0, sueno = 0;
  const estorbos = () => [...sala.ocupado, ...dar.filter(o => o.y < .25).map(o => [o.x, o.z, o.h * .43])];
  const libre = (x, z, l, r) => x > AN && x < 2.4 && z > Z0 && z < 1.95 && l.every(o => o.length === 4 ? Math.abs(x - o[0]) > o[2] + r || Math.abs(z - o[1]) > o[3] + r : Math.hypot(x - o[0], z - o[1]) > o[2] + r);
  /** El camino más corto por el piso sin pisar nada. */
  function camino(x0, z0, x1, z1) {
    const l = estorbos(), r = ANCHO * .85, [a, b] = celda(x0, z0), [c, d] = celda(x1, z1), id = (i, j) => j * NX + i; if (a < 0 || b < 0 || a >= NX || b >= NZ || c < 0 || d < 0 || c >= NX || d >= NZ) return null;
    const costo = new Float32Array(NX * NZ).fill(Infinity), de = new Int32Array(NX * NZ).fill(-1), ver = [[0, a, b]]; costo[id(a, b)] = 0;
    while (ver.length) {
      let m = 0; for (let i = 1; i < ver.length; i++) if (ver[i][0] < ver[m][0]) m = i; const [, i, j] = ver.splice(m, 1)[0]; if (i === c && j === d) break;
      for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const p = i + u, q = j + v; if ((!u && !v) || p < 0 || q < 0 || p >= NX || q >= NZ) continue; const [x, z] = sitio(p, q); if (!libre(x, z, l, r)) continue;
        if (u && v && (!libre(x-u*CELDA,z,l,r) || !libre(x,z-v*CELDA,l,r))) continue; const k = costo[id(i, j)] + Math.hypot(u, v); if (k < costo[id(p, q)] - 1e-4) { costo[id(p, q)] = k; de[id(p, q)] = id(i, j); ver.push([k + Math.hypot(p - c, q - d), p, q]); } }
    }
    if (de[id(c, d)] < 0) return null;
    const P = [[x1, z1]]; for (let k = de[id(c, d)]; k >= 0 && k !== id(a, b); k = de[k]) P.push(sitio(k % NX, Math.floor(k / NX))); P.push([x0, z0]); P.reverse();
    const recto = (p, q) => { if (!sala.tramo(V(p[0],0,p[1]), V(q[0],0,q[1]))) return false; const m = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .04); for (let i = 1; i <= m; i++) if (!libre(mezcla(p[0], q[0], i / m), mezcla(p[1], q[1], i / m), l, r)) return false; return true; };
    const R = [P[0]]; for (let i = 0; i < P.length - 1;) { let j = P.length - 1; while (j > i + 1 && !recto(P[i], P[j])) j--; R.push(P[j]); i = j; } return R;
  }

  // `quiere` es la postura a la que va; `esta`, la que tiene. Cada una llega como resorte: arranca suave y se pasa un poquito, como el papel.
  const POSE = { duerme: 0, vuela: 0, agacha: 0, inclina: 0, cae: 0, manoL: 0, manoR: 0, mx: 0, my: 0, ladea: 0 };
  const RESORTE = { duerme: [3.6, .82], vuela: [9, .8], agacha: [13, .62], inclina: [7.5, .72], cae: [8, .78], manoL: [14, .5], manoR: [14, .5], mx: [8.5, .85], my: [8.5, .85], ladea: [7, .62] };
  const d = { R: .15, c: V(0, 0, 0), p: V(0, 0, 0), rumbo: 0, omega: 0, v: 0, meta: 0, fase: 0, anda: 0, alza: 0, va: 0, chata: 0, vchata: 0, plan: null, pausa: 4, mira: null, quiere: { ...POSE }, esta: { ...POSE }, va_: { ...POSE }, guia: null, brisa: 0, atento: 0, aletea: 0, pest: 0, parpadeo: 2, cierra: 0, rabo: V(0, 0, 0), vrabo: V(0, 0, 0), antes: V(0, 0, 0), cambia: 0, nuevo: true, hizo: '', suelo: 0, fis: null, sube: null, sobre: null, empuja: null, interes: null, decide: null, alerta: false, golpes: 0, centro: V(0, MEDIO, 0), gq: new Quaternion() };
  const C = sala.cuerpo, enPiso = () => d.p.y < .05, cabe = (x, z, y) => dar.every(o => Math.abs(o.y - y) > .34 || Math.hypot(o.x - x, o.z - z) > o.h * .43 + ANCHO);
  const plano = (x, z, y) => [[0, 0], [.07, 0], [-.07, 0], [0, .07], [0, -.07]].every(([a, b]) => Math.abs(sala.alto(x + a, y + .12, z + b) - y) < .03);

  /* Cada acción avanza con dt y dice si ya terminó. */
  const espera = s => { let k = 0; return dt => (k += dt) >= s; }, ya = f => () => { f(); return true; };
  const mirar = m => ya(() => { d.mira = m; }), poner = o => ya(() => Object.assign(d.quiere, o));
  const girar = (r, dt) => { const g = gira(d.rumbo, r); d.omega = mezcla(d.omega, acotar(g * 7, -4.5, 4.5), 1 - Math.exp(-dt * 10)); d.rumbo += d.omega * dt; return Math.abs(g); };
  const voltear = f => { let k = 0; return dt => { const m = f(); k += dt; d.fase += dt * 1.5; d.anda = mezcla(d.anda, .55, 1 - Math.exp(-dt * 8)); return !m || girar(Math.atan2(m.x - d.p.x, m.z - d.p.z), dt) < .1 || k > 2; }; };
  /** Camina sobre sus esquinas, como se camina un mueble pesado pero ligerito. */
  const andar = (x, z, vel = .26) => { let P = null, i = 1, k = 0; return dt => {
    if (!P) { P = d.p.y > .05 ? [[d.p.x, d.p.z], [x, z]] : camino(d.p.x, d.p.z, x, z); if (!P) return 'no'; }
    k += dt; const [px, pz] = P[i], dx = px - d.p.x, dz = pz - d.p.z, l = Math.hypot(dx, dz), ult = i === P.length - 1; if (l < (ult ? .03 : .035)) { if (ult) return true; i++; return false; } if (k > 14) return 'no';
    const g = girar(Math.atan2(dx, dz), dt); d.guia = V(px, d.p.y + .12, pz); d.meta = vel * acotar(1.2 - g, .05, 1) * (ult ? acotar(l / .14, .3, 1) : 1); return false; }; };
  const brinco = (alto = 1.2) => { let k = 1; return () => { if (d.alza > .002 || d.va > 0) return false; if (k-- > 0) { d.va = alto; d.vchata += 3; return false; } return true; }; };
  /** Una curva por el aire hasta ese sitio que no choque con nada, o nada si no hay. */
  function vuelo(x, y, z) {
    const a = d.p.clone(), b = V(x, y, z), alto = Math.max(a.y, b.y);
    for (const h of [.35, .55, .8, 1.05, 1.3]) { const s = a.clone().lerp(b, .22).setY(alto + h), e = a.clone().lerp(b, .72).setY(mezcla(alto + h, b.y, .35)), c = new CatmullRomCurve3([a, s, e, b], false, 'catmullrom', .5), Q = c.getPoints(18).map(q => q.setY(q.y + .15)); if (Q.every((q, i) => !i || (sala.pasa(Q[i - 1], q) &&
        sala.tramo(c.getPoint((i-1)/18), c.getPoint(i/18), .11 + .15 * Math.sin(Math.PI*(i-1)/17)))) && Q.every((q, i) => i < 2 || i > 16 || dar.every(o => Math.hypot(o.x - q.x, o.y + o.h * .5 - q.y, o.z - q.z) > o.h * .5 + .13))) return c; }
    return null;
  }
  /** Se desdobla en avioncito: sube aleteando y baja planeando. */
  const volar = (x, y, z) => { let c = null, u = 0, l = 1; return dt => {
    if (!c) { c = vuelo(x, y, z); if (!c) return 'no'; l = c.getLength(); d.vchata += 2; d.sobre = null; }
    const vel = mezcla(.16, .62, suave(acotar(Math.sin(Math.PI * Math.min(1, u * 1.02)) * 1.6, 0, 1))); u = Math.min(1, u + vel * dt / l); d.p.copy(c.getPointAt(u)); const r = c.getTangentAt(Math.min(.97, Math.max(.02, u))), g = gira(d.rumbo, Math.atan2(r.x, r.z)), e = suave(acotar(Math.min(u * 6, (1 - u) * 5), 0, 1));
    if (Math.hypot(r.x, r.z) > .2 && u < .9) d.rumbo += acotar(g * 3, -2.4, 2.4) * dt;
    const frena = suave(acotar((u - .80) / .14, 0, 1)); Object.assign(d.quiere, { vuela: e * (1 - frena * .6), cae: mezcla(e * acotar(.75 - r.y * .9, .18, 1.25), -.22, frena), inclina: acotar(-g * .55, -.45, .45) * e * (1 - frena), manoL: frena * .7, manoR: frena * .7, agacha: 0 }); d.aletea = mezcla(d.aletea, Math.max(e * acotar(r.y * 1.8, .05, 1), frena * .35), 1 - Math.exp(-dt * 6));
    if (u < 1) return false; d.p.y = y; d.aletea = 0; d.vchata -= 1.9; Object.assign(d.quiere, { vuela: 0, cae: 0, inclina: 0, manoL: 0, manoR: 0 }); return true; }; };
  /** Un pasito de lado, sin voltear. */
  const correrse = (dx, dz, s = .7) => { let j = 0; return dt => { const a = suave(Math.min(1, j / s)); j += dt; const b = suave(Math.min(1, j / s)); d.p.x += dx * (b - a); d.p.z += dz * (b - a); d.fase += dt * 2.2; d.anda = mezcla(d.anda, j < s ? .5 : 0, 1 - Math.exp(-dt * 10)); return j >= s; }; };
  const saludo = () => { let j = 0; return dt => { j += dt; d.quiere.manoR = j < 1.7 ? .75 + Math.sin(j * 9) * .25 : 0; return j > 2; }; };
  const reverencia = () => [poner({ cae: .42 }), espera(1), poner({ cae: 0 }), espera(.7)];
  const yo = () => sala.camara.position, frente = (h = 0) => () => { const c = yo(), a = Math.atan2(c.x - d.p.x, c.z - d.p.z) + h; return { x: d.p.x + Math.sin(a), z: d.p.z + Math.cos(a) }; };
  const siesta = () => [mirar(null), poner({ duerme: 1 }), espera(entre(18, 34)), poner({ duerme: 0 }), espera(1.4), poner({ ladea: .25 }), espera(.7), poner({ ladea: 0 })];

  /* Sus costumbres. */
  const punto = () => { const l = estorbos(); for (let i = 0; i < 40; i++) { const x = entre(-1.7, 1.5), z = entre(-.7, 1.2), q = Math.hypot(x - d.p.x, z - d.p.z); if (libre(x, z, l, ANCHO * 1.1) && q > .4 && (q < 1.5 || d.nuevo || !enPiso())) return [x, z]; } return null; };
  const porAire = (x, y, z) => [mirar(() => V(x, y + .3, z)), espera(.7), voltear(() => ({ x, z })), poner({ agacha: .9, manoL: -.25, manoR: -.25 }), espera(.42), mirar(null), poner({ agacha: 0, manoL: .5, manoR: .5 }), volar(x, y, z), poner({ agacha: .45 }), espera(.16), poner({ agacha: 0 }), espera(.6)];
  /** Cómo llegar: caminando si está cerca en el piso; si no, volando. */
  function llegar([x, z, y = 0], vel) {
    if (!sala.tramo(V(x,y,z), V(x,y,z)) || !cabe(x, z, y) || !plano(x, z, y)) return null;
    if (Math.hypot(x - d.p.x, z - d.p.z, y - d.p.y) < .08) return [];
    if (!y && enPiso() && Math.hypot(x - d.p.x, z - d.p.z) < 1.7 && camino(d.p.x, d.p.z, x, z)) return [mirar(null), andar(x, z, vel)];
    return vuelo(x, y, z) ? porAire(x, y, z) : null;
  }
  /** De donde haya caído, vuela al primer sitio al que se pueda llegar. */
  function salir() { const l = [...Array.from({ length: 8 }, punto).filter(Boolean).map(([x, z]) => [x, z, 0]), ...[...sala.sitios.mesa, ...sala.sitios.ventana].sort(() => azar() - .5)]; for (const [x, z, y] of l) if (cabe(x, z, y) && (!y || plano(x, z, y)) && vuelo(x, y, z)) return porAire(x, y, z); return [brinco(2), espera(1)]; }
  /** Dónde pararse junto a un daruma del piso, de lo más cómodo a lo menos: [daruma, x, z, nota, ángulo]. */
  function junto(sirve, lejos = 1.25) {
    const l = estorbos(), op = []; for (const o of dar) if (o.y < .2 && !o.preso && sirve(o)) for (let i = 0; i < 8; i++) { const a = i * TAU / 8, r = o.h * .43 + ANCHO * lejos, x = o.x + Math.sin(a) * r, z = o.z + Math.cos(a) * r; if (libre(x, z, sinEse(l, o), ANCHO * .8)) op.push([o, x, z, Math.hypot(x - d.p.x, z - d.p.z) * .4 + azar() + (Math.cos(a) > -.3 ? 1.2 : 0), a]); }
    return op.sort((a, b) => a[3] - b[3]);
  }
  const sinEse = (l, o) => l.filter(q => Math.hypot(q[0] - o.x, q[1] - o.z) > .01), sacudirse = () => { let k = 0; return dt => { k += dt; d.quiere.ladea = Math.sin(k * 19) * .5 * Math.max(0, 1 - k / .8); return k > .8; }; };
  const alguno = l => { for (const s of [...l].sort(() => azar() - .5)) { const a = llegar(s); if (a) return a; } return null; };
  let novedad, saludar = false, rincon;
  const planes = {
    pintura() {
      const a = alguno([[-.31,-.28],[-.57,-.35],[-.1,-.54]]);
      const rojo = () => V(-.36,.12,-.55), blanco = () => V(-.55,.15,-.62);
      return a && [...a, voltear(rojo), mirar(rojo), poner({agacha:.48,manoL:.45}),
        espera(1.6), mirar(blanco), ladearse(), poner({agacha:0,manoL:0}), espera(.8), mirar(null)];
    },
    libros() {
      const a = alguno([[1.07,-.35,.745],[1.22,-.27,.745],[1.28,-.49,.745]]);
      const libro = () => V(1.45,.88,-.07);
      return a && [...a, voltear(libro), mirar(libro), poner({cae:.32}), espera(2),
        poner({cae:0}), mirar(() => V(.85,.95,0)), ladearse(), espera(1), mirar(null)];
    },
    flexo() {
      const a = alguno([[-1.04,.48,.745],[-1.16,.4,.745],[-1.38,.45,.745]]);
      const luz = () => V(-1.23,1.26,-.19);
      return a && [...a, voltear(luz), mirar(luz), espera(.8), poner({manoR:.8,ladea:-.25}),
        espera(1.8), poner({manoR:0,ladea:0}), mirar(() => V(-1.34,.82,.7)), espera(2), mirar(null)];
    },
    pasea() { const q = punto(), a = q && llegar(q); return a && [...a, voltear(frente(entre(-.9, .9))), espera(.4), poner({ ladea: entre(-.3, .3) }), espera(1.6), poner({ ladea: 0 })]; },
    /** Se queda viendo la ciudad. */
    ventana() { const a = alguno(sala.sitios.ventana); return a && [...a, voltear(() => ({ x: d.p.x - 1, z: d.p.z + .55 })), mirar(() => V(d.p.x - 3, d.p.y + .5, d.p.z - .6)), ya(() => { d.brisa = 1; }), espera(entre(6, 10)), poner({ ladea: -.3 }), espera(2.5), poner({ ladea: 0 }), ya(() => { d.brisa = 0; }), mirar(null)]; },
    /** Desde lo alto mira los afiches, uno por uno. */
    afiches() { const a = alguno(sala.sitios.vista); if (!a) return null; const ver = [[-.55, 1.95], [-.1, 2.3], [.5, 2.05], [-.15, 1.95]].sort(() => azar() - .5).slice(0, 2); return [...a, ...ver.flatMap(([x, y]) => [voltear(() => ({ x: d.p.x + Math.sign(x - d.p.x) * 1, z: d.p.z + .12 })), mirar(() => V(x, y, -2.45)), espera(1.5), poner({ ladea: entre(.2, .35) * (azar() < .5 ? -1 : 1) }), espera(entre(2.4, 4)), poner({ ladea: 0 })]), mirar(null), voltear(frente(entre(-.5, .5)))]; },
    /** Se pliega y duerme entre los papeles. */
    duerme() {
      const a = (rincon && azar() < .65 && llegar(rincon)) || alguno(sala.sitios.mesa);
      return a && [...a, ya(() => { rincon = [d.p.x,d.p.z,d.p.y]; }), voltear(frente(entre(-.5, .3))), espera(.8), ...siesta()]; },
    /** Se tira entre los papeles del piso, como si fuera uno más, y de pronto salta. */
    papeles() { const a = alguno(sala.sitios.papeles); return a && [...a, voltear(frente(.25)), mirar('yo'), espera(.9), mirar(null), poner({ duerme: 1 }), espera(entre(5, 8)), poner({ duerme: 0, manoL: 1, manoR: 1 }), mirar('yo'), espera(.12), brinco(1.7), espera(.9), poner({ manoL: 0, manoR: 0, ladea: .25 }), espera(1.3), poner({ ladea: 0 }), mirar(null)]; },
    /** Se esconde, se asoma a verte y se vuelve a esconder. */
    asoma() {
      const l = estorbos(), op = [], c = yo();
      for (const o of dar) if (o.y < .2 && o.h > .22 && !o.preso) for (const lado of [-1, 1]) { const k = Math.hypot(o.x - c.x, o.z - c.z), fx = (o.x - c.x) / k, fz = (o.z - c.z) / k, r = o.h * .43 + ANCHO * 1.02, x = o.x + fx * r * .95 - fz * lado * r * .30, z = o.z + fz * r * .95 + fx * lado * r * .30, sx = -fz * lado, sz = fx * lado; if (libre(x, z, sinEse(l, o), ANCHO * .8)) op.push({ s: [x, z, 0], lado: Math.sign(sx), dx: sx * o.h * .20, dz: sz * o.h * .20 }); }
      for (const [x, z, y] of sala.sitios.escondite) op.push({ s: [x, z, y], lado: y ? Math.sign(x) : 0, dx: y ? Math.sign(x) * .07 : 0, dz: 0 });
      for (const o of op.sort(() => azar() - .5)) {
        const a = llegar(o.s); if (!a) continue; const mano = o.lado > 0 ? 'manoR' : 'manoL', sale = () => o.lado ? [correrse(o.dx, o.dz), poner({ inclina: -.26 * o.lado, agacha: 0, ladea: .16 * o.lado, [mano]: .45 })] : [poner({ agacha: 0 })], mete = () => o.lado ? [poner({ inclina: .06 * o.lado, agacha: .55, ladea: 0, [mano]: 0 }), correrse(-o.dx, -o.dz, .32)] : [poner({ agacha: 1 })];
        return [...a, voltear(frente()), ...(o.lado ? [poner({ agacha: .55 })] : mete()), espera(1.5), mirar('yo'), ...sale(), espera(1.9), ...mete(), espera(1.1), ...sale(), espera(2.4), poner({ inclina: 0, agacha: 0, ladea: 0, [mano]: 0 }), espera(.6), ...(azar() < .5 ? [saludo()] : []), mirar(null), espera(.4)];
      } return null;
    },
    /** Le hace una reverencia a un daruma chico, le da un cabezazo suave y se mece con él. */
    daruma(quien) {
      for (const [o, x, z] of junto(o => o.h < .3 && (!quien || o.d === quien)).slice(0, 4)) { const a = llegar([x, z, 0]); if (!a) continue; const b = o.d.b.position; let j = 0, paso_ = null;
        return [...a, voltear(() => b), mirar(() => b), espera(.8), ...reverencia(), () => { const k = Math.max(0, Math.hypot(b.x - d.p.x, b.z - d.p.z) - o.h * .43 - ANCHO * .75); paso_ = correrse(Math.sin(d.rumbo) * k, Math.cos(d.rumbo) * k, .5); return true; }, dt => paso_(dt), poner({ cae: .62, manoL: .35, manoR: .35 }), espera(.24), ya(() => { const dx = b.x - d.p.x, dz = b.z - d.p.z, k = Math.hypot(dx, dz) || 1; if (k < o.h * .43 + ANCHO * 2.4) sala.toque(o.d, dx / k, dz / k); }), poner({ cae: -.08, manoL: 0, manoR: 0 }), espera(.45), dt => { j += dt; d.quiere.cae = 0; d.quiere.inclina = Math.sin(j * 6) * .20 * Math.exp(-j * .7); return j > 2.8; }, poner({ inclina: 0 }), espera(.6), mirar(null)]; }
      return null;
    },
    /** Empuja con la frente a uno pequeño, unos centímetros. La siguiente vez lo devuelve a donde tú lo dejaste. */
    empuja(quien) {
      const l = estorbos();
      for (const [o, x, z, , a] of junto(o => o.h < .2 && o.y < .05 && o.v < .05 && (!quien || o.d === quien)).slice(0, 10)) {
        const b = o.d.b.position, casa = o.d.corrido?.p; let dx = -Math.sin(a), dz = -Math.cos(a), dist = entre(.09, .16); if (casa) { const cx = casa.x - b.x, cz = casa.z - b.z, k = Math.hypot(cx, cz); if (k > .03) { if ((cx * dx + cz * dz) / k < .6) continue; dist = Math.min(k, .25); dx = cx / k; dz = cz / k; } }
        if (!libre(o.x + dx * (dist + .05), o.z + dz * (dist + .05), sinEse(l, o), o.h * .43 + .02)) continue; const c = llegar([x, z, 0]); if (!c) continue;
        let k = 0, x0, z0; const va = dt => {
          if (!k) { x0 = b.x; z0 = b.z; sala.corre(o.d); } d.empuja = o.d; o.d.b.wakeUp(); k += dt; const hecho = (b.x - x0) * dx + (b.z - z0) * dz, vel = .13 * suave(Math.min(1, k * 2)), fx = b.x - d.p.x, fz = b.z - d.p.z, lado = fx * dz - fz * dx;
          d.p.x += (dx * vel + dz * acotar(lado * 3, -.06, .06)) * dt; d.p.z += (dz * vel - dx * acotar(lado * 3, -.06, .06)) * dt; girar(Math.atan2(dx, dz), dt); d.fase += vel * dt / .10; d.anda = mezcla(d.anda, .9, 1 - Math.exp(-dt * 8));
          if (hecho < dist && k < 4 && Math.hypot(fx, fz) < o.h * .43 + ANCHO * 3) return false; d.empuja = null; if (casa) sala.corre(o.d, true); return true; };
        return [...c, voltear(() => b), mirar(() => b), espera(.8), poner({ agacha: .3, cae: .26, manoL: .35, manoR: .35 }), espera(.35), va, poner({ agacha: 0, cae: -.08, manoL: 0, manoR: 0 }), espera(.3), poner({ cae: 0 }), espera(.8), poner({ ladea: entre(.2, .3) * uno([-1, 1]) }), espera(1.3), poner({ ladea: 0 }), mirar(null)];
      } return null;
    },
    /** Se para en la cabeza de uno mediano o grande. Si lo mueves despacio, se va con él. */
    monta(quien) {
      for (const o of dar.filter(o => o.h > .25 && o.y < 1.5 && !o.preso && o.v < .05 && (!quien || o.d === quien) && sala.cima(o.d).uy > .96).sort(() => azar() - .5).slice(0, 4)) {
        const c = sala.cima(o.d); if (!vuelo(c.x, c.y, c.z)) continue;
        return [...porAire(c.x, c.y, c.z).slice(0, -3), ya(() => { d.sobre = o.d; sala.toque(o.d, Math.sin(d.rumbo) * .5, Math.cos(d.rumbo) * .5); }), poner({ agacha: .5, manoL: .8, manoR: .8 }), espera(.7), poner({ agacha: 0, manoL: 0, manoR: 0 }), espera(.6), voltear(frente(entre(-.4, .4))), mirar(() => V(o.d.b.position.x, o.d.b.position.y - .3, o.d.b.position.z + .3)), espera(1.6), mirar('yo'), espera(1.2), ...(azar() < .5 ? [saludo()] : []), mirar(null), espera(entre(5, 9))];
      } return null;
    },
    // Se acerca al borde del banco y mira los papeles a sus pies.
    banco() {
      const a = llegar([.545, 1.05, .491]);
      return a && [...a, voltear(() => ({ x: .1, z: 1.28 })), mirar(() => V(.1, .01, 1.28)),
        poner({ cae: .28, ladea: .17 }), espera(2), poner({ cae: 0, ladea: 0 }), mirar(null), espera(.5)];
    },
    saluda: () => [mirar('yo'), voltear(frente()), espera(.7), saludo(), espera(1), mirar(null)],
  };
  /** Escoge qué hacer, sin repetir lo último. De noche le da más sueño. */
  function elegir() {
    if (saludar) { saludar = false; d.plan = planes.saluda(); d.hizo = 'saluda'; return; }
    if (novedad) {
      const ver = novedad; novedad = null;
      if (ver()) {
        d.plan = [voltear(ver), mirar(ver), ladearse(), poner({manoL:.65}), espera(1.2),
          poner({manoL:0}), mirar(null)];
        return;
      }
    }
    const h = new Date().getHours(), noche = h >= 22 || h < 6, l = [['pintura',1], ['libros',1], ['flexo',1], ['ventana', 2.4], ['afiches', 2], ['asoma', 2], ['duerme', noche ? 4 : 1.4], ['daruma', 1.5], ['empuja', 1.5], ['monta', 1.7], ['papeles', 1.3], ['banco', 1], ['pasea', 1.2], ['saluda', .6]].filter(([k]) => k !== d.hizo).map(([k, p]) => [k, azar() ** (1 / p)]).sort((a, b) => b[1] - a[1]);
    if (d.interes) { const q = d.interes; d.interes = null; const k = uno(['daruma', 'empuja']), p = planes[k](q) || planes.daruma(q); if (p) { d.plan = p; d.hizo = k; return; } }
    for (const [k] of l) { const p = planes[k](); if (p?.length) { d.plan = p; d.hizo = k; return; } } d.pausa = entre(3, 6);
  }
  /** Lo tocan o algo le pasa cerca: si dormía, despierta; si no, brinca y se va volando. */
  function asustar(x, z, fuerte) {
    if (d.quiere.vuela || d.fis || d.sube) return; const dormia = d.esta.duerme > .5; Object.assign(d.quiere, POSE); d.aletea = d.brisa = 0; if (dormia) { d.plan = [mirar('yo'), espera(1.1), ladearse(), ...planes.saluda()]; d.pausa = 6; return; }
    const lejos = [...sala.sitios.ventana, ...sala.sitios.mesa, ...sala.sitios.vista].filter(([a, b, c]) => Math.hypot(a - d.p.x, b - d.p.z, c - d.p.y) > .7), a = fuerte && alguno(lejos), q = !a && enPiso() && punto();
    d.plan = [mirar(fuerte ? 'yo' : () => V(x, .1, z)), poner({ manoL: 1, manoR: 1 }), brinco(fuerte ? 1.5 : 1), espera(.3), poner({ manoL: 0, manoR: 0 }), ...(a ? a.slice(-9) : q ? llegar(q, .45) || [] : []), voltear(frente()), mirar('yo'), espera(1.6), mirar(null)];
  }
  const ladearse = () => { let k = 0; return dt => { k += dt; d.quiere.ladea = k < 1 ? .3 : 0; return k > 1.3; }; };

  /* ---------- cuando algo lo golpea ---------- */
  // Mientras tanto manda el peso (`d.fis`): resbala de pie, rueda, cuelga de tu mano o baja planeando. Al quedarse quieto se levanta (`d.sube`) y vuelve a mandar él.
  const GIRO0 = new Quaternion(), ARRIBA = V(0, 1, 0), ga = new Quaternion(), va3 = V(0, 0, 0);
  function soltarse(modo, o) {
    const b = C.b; if (!d.fis) { if (!d.sube) { d.centro.set(d.p.x, d.p.y + d.alza + MEDIO, d.p.z); d.gq.identity(); } b.position.set(d.centro.x, d.centro.y, d.centro.z); b.quaternion.set(d.gq.x, d.gq.y, d.gq.z, d.gq.w); b.angularVelocity.setZero(); }
    d.dormia = d.esta.duerme > .5; d.plan = d.sube = d.sobre = d.empuja = null; d.alza = d.va = d.brisa = d.meta = d.v = 0; Object.assign(d.quiere, POSE); d.fis = { modo, t: 0, quieto: 0, o, fuerza: 0 }; C.soltar(modo !== 'empujado');
  }
  /** Un daruma le llega con esa rapidez; `suya` es la parte que trae el daruma. Desde (dx, dz) hacia él. */
  function golpe(o, rapidez, suya, dx, dz) {
    if (quieto || d.nuevo || d.empuja === o || d.sobre === o || d.fis?.modo === 'mano' || suya < .05 && !d.fis) return;
    const f = rapidez * Math.sqrt(Math.min(4, o.b.mass / C.b.mass)), rueda = f > 1.15 || d.esta.vuela > .3; if (d.fis?.modo === 'rueda' || d.fis && !rueda) { d.fis.quieto = 0; return; }
    soltarse(rueda ? 'rueda' : 'empujado', o); d.fis.fuerza = f; d.mira = () => o.b.position;
    if (rueda) { const k = Math.min(3, f); d.golpes++; C.b.velocity.y += k * .32; C.b.angularVelocity.x += dz * k * 3; C.b.angularVelocity.z -= dx * k * 3; d.vchata += 2; }
  }
  /** Qué hace después de que lo golpean o lo sueltan. */
  function tras({ modo, o, fuerza }) {
    const c = o?.b.position, mal = d.p.y > .05 && !plano(d.p.x, d.p.z, d.p.y) || !cabe(d.p.x, d.p.z, d.p.y); if (o) d.interes = null;
    if (modo === 'planea') return [mirar('yo'), espera(.5), ...(mal ? salir() : [poner({ ladea: .28 }), espera(1.2), poner({ ladea: 0 }), ...(azar() < .5 ? [saludo()] : [])]), mirar(null)];
    if (modo === 'empujado') return [mirar(() => c), espera(.6), poner({ ladea: .25 }), espera(1), poner({ ladea: 0 }), ...(mal ? salir() : azar() < .4 && !o.fijo && planes.empuja(o) || []), mirar(null)];
    if (d.golpes > 2) { d.golpes = 0; const a = alguno([...sala.sitios.ventana, ...sala.sitios.vista]); return [sacudirse(), mirar('yo'), espera(1), ...(a || salir()), voltear(frente()), mirar('yo'), espera(2.5), mirar(null)]; }
    return [sacudirse(), espera(.3), ...(c ? [voltear(() => c), mirar(() => c), espera(.7)] : []), ...(mal ? salir() : fuerza > 2 ? [mirar('yo'), poner({ manoL: 1, manoR: 1 }), espera(.35), brinco(.9), espera(.25), poner({ manoL: 0, manoR: 0 }), espera(.8)] : o && planes.empuja(o) || [poner({ ladea: .3 }), espera(1), poner({ ladea: 0 })]), mirar(null)];
  }
  function recobrar() {
    const F = d.fis; C.tomar(); d.fis = null;
    // Se levanta mirando hacia donde quedó su frente.
    ga.setFromAxisAngle(ARRIBA, d.rumbo); d.gq.multiply(ga); va3.set(0, 0, 1).applyQuaternion(d.gq); if (Math.hypot(va3.x, va3.z) < .35) va3.set(0, va3.y > 0 ? -1 : 1, 0).applyQuaternion(d.gq); d.rumbo = Math.atan2(va3.x, va3.z); d.gq.multiply(ga.setFromAxisAngle(ARRIBA, d.rumbo).invert()); d.omega = 0;
    const y = sala.alto(d.centro.x, d.centro.y + .05, d.centro.z), alto = d.centro.y - y > .24 ? d.centro.y - .10 : y; d.sube = { k: 0, F, y: alto, c: d.centro.clone(), q: d.gq.clone(), dura: d.gq.angleTo(GIRO0) > .3 ? .62 : .16 }; d.quiere.agacha = d.sube.dura > .3 ? .6 : 0;
  }
  function caer(dt) {
    const F = d.fis, b = C.b, v = b.velocity, w = b.angularVelocity, l = v.length(); F.t += dt; if (!(b.position.y > -.5) || Math.abs(b.position.x) > 3 || Math.abs(b.position.z) > 3) { C.tomar(); d.fis = null; return empezar(); }
    d.centro.set(b.position.x, b.position.y, b.position.z); d.gq.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w); d.p.set(d.centro.x, d.centro.y - MEDIO, d.centro.z); const Q = d.quiere;
    if (F.modo === 'empujado') {
      const g = gira(d.rumbo, Math.atan2(v.x, v.z)), k = Math.min(.42, l * .7); Q.cae = -Math.cos(g) * k; Q.inclina = Math.sin(g) * k; Q.manoL = Q.manoR = Math.min(.8, l * 2); d.fase += l * dt / .11; d.anda = mezcla(d.anda, l > .05 ? .9 : 0, 1 - Math.exp(-dt * 9)); F.quieto = l < .07 ? F.quieto + dt : 0; if (F.quieto > .3) recobrar(); return;
    }
    d.anda *= Math.exp(-dt * 9);
    if (F.modo === 'mano') { va3.copy(ARRIBA).applyQuaternion(d.gq); w.x -= va3.z * dt * 45; w.z += va3.x * dt * 45; w.scale(Math.exp(-dt * 9), w); d.mira = 'yo'; const a = Math.sin(t * 13) * .35 + .55; Q.manoL = a; Q.manoR = 1.1 - a; d.fase += dt * 3; d.anda = .5; return; }
    // El papel cae despacio.
    if (F.modo === 'planea') {
      v.y = Math.max(v.y, -.55); va3.copy(ARRIBA).applyQuaternion(d.gq); w.x -= va3.z * dt * 40; w.z += va3.x * dt * 40; w.scale(Math.exp(-dt * 7), w); v.x = v.x * Math.exp(-dt * 1.5) + Math.cos(F.t * 4) * .5 * dt; Q.vuela = .75; Q.cae = .12; Q.inclina = Math.sin(F.t * 4) * .2; d.aletea = .12; F.quieto = Math.abs(v.y) < .06 && F.t > .12 ? F.quieto + dt : 0;
      if (F.quieto > .07) { Object.assign(Q, { vuela: 0, cae: 0, inclina: 0 }); d.aletea = 0; recobrar(); d.vchata -= 1.7; } return;
    }
    if (F.t > .5) { w.scale(Math.exp(-dt * 3), w); v.x *= Math.exp(-dt * 2); v.z *= Math.exp(-dt * 2); }
    v.y = Math.max(v.y, -2.2); Q.manoL = Q.manoR = Math.min(1, l * .9); F.quieto = l < .2 && w.length() < 1.2 ? F.quieto + dt : 0; if (F.quieto > .6 || F.t > 4) recobrar();
  }
  function levantarse(dt) {
    const S = d.sube; S.k = Math.min(1, S.k + dt / S.dura); const k = suave(S.k); d.gq.copy(S.q).slerp(GIRO0, k); d.p.set(S.c.x, S.y, S.c.z); d.centro.set(S.c.x, mezcla(S.c.y, S.y + MEDIO, k) + Math.sin(Math.PI * k) * (S.dura > .3 ? .035 : 0), S.c.z); if (S.k < 1) return;
    d.sube = null; d.quiere.agacha = 0; if (S.dura > .3) d.vchata -= 1.4; d.plan = tras(S.F);
  }
  /** Va parado en la cabeza de un daruma. */
  function montado() {
    const c = sala.cima(d.sobre); if (!c) return soltarse('planea'); const b = d.sobre.b, l = b.sleepState === 2 ? 0 : b.velocity.length(), g = Math.hypot(c.ux, c.uz); d.p.set(c.x, c.y, c.z);
    // Si lo llevas en la mano se agarra más fuerte.
    const firme = dar.some(o => o.d === d.sobre && o.preso); if (c.uy < (firme ? .3 : .8) || l > (firme ? 4 : 1.7)) { const o = d.sobre; soltarse(l > 1.7 ? 'rueda' : 'planea', o); C.b.velocity.set(b.velocity.x * .7, Math.max(.6, b.velocity.y + .5), b.velocity.z * .7); return; }
    const s = Math.sin(d.rumbo), k = Math.cos(d.rumbo); if (g > .02 || l > .1) { d.quiere.cae = (c.uz * k + c.ux * s) * .9; d.quiere.inclina = -(c.ux * k - c.uz * s) * .9; d.quiere.manoL = d.quiere.manoR = Math.min(1, g * 5 + l * .9); d.vaiven = true; } else if (d.vaiven) { d.vaiven = false; Object.assign(d.quiere, { cae: 0, inclina: 0, manoL: 0, manoR: 0 }); }
  }

  /* ---------- un paso de tiempo ---------- */
  function mover(dt) {
    if (d.fis) caer(dt); else if (d.sube) levantarse(dt); else decidir(dt);
    for (let k = 0; k < 2; k++) { const h = dt / 2; d.vchata = (d.vchata - d.chata * 260 * h) * Math.exp(-11 * h); d.chata = acotar(d.chata + d.vchata * h, -.22, .16); }
    d.parpadeo -= dt; if (d.parpadeo < 0) { d.pest = .17; d.parpadeo = entre(2, 6); } d.pest = Math.max(0, d.pest - dt); d.golpes = Math.max(0, d.golpes - dt / 25);
    // Su peso lo sigue a donde va, para que los darumas choquen con él.
    if (!d.fis) C.seguir(d.p.x, d.p.y + (d.sube ? d.centro.y - d.p.y : d.alza + MEDIO), d.p.z, d.nuevo ? 0 : dt); C.tapa(!d.sobre, d.esta.duerme < .5);
  }
  function decidir(dt) {
    const origen = d.p.clone();
    d.meta = 0; d.guia = null; const duerme = sueno && !d.plan;
    if (d.plan) { const r = d.plan[0](dt); if (r === 'no') { d.plan = null; Object.assign(d.quiere, POSE); d.mira = null; d.brisa = d.aletea = 0; d.pausa = 1; } else if (r) { d.plan.shift(); if (!d.plan.length) { d.plan = null; d.pausa = novedad || saludar ? .3 : entre(8, 18); } } }
    else if (duerme) d.quiere.duerme = 1; else { if (d.quiere.duerme) d.quiere.duerme = 0; if ((d.pausa -= dt) < 0) elegir(); }
    // Si no está en nada, sigue con la mirada lo que muevas.
    if (!d.plan && !duerme && !d.quiere.duerme) { let o = null; for (const x of dar) if (x.v > .12 && (!o || x.v > o.v)) o = x; if (o) { d.atento = 1.6; const b = o.d.b.position; d.mira = () => b; d.pausa = Math.max(d.pausa, 1.5); } else if (d.atento > 0 && (d.atento -= dt) <= 0) d.mira = null; }
    // El que traes en la mano lo pone en guardia; del que viene rodando a veces alcanza a quitarse.
    let guardia = false, rapido = false;
    for (const o of dar) {
      const x = d.p.x - o.x, z = d.p.z - o.z, l = Math.hypot(x, z) || 1, alto = Math.abs(o.y - d.p.y); if (o.preso) { if (l < .55 && alto < .6) guardia = true; } else if (o.v > .6 && alto < .4) { d.interes = o.d; if (l > o.h * .5 + .55) continue; rapido = true; const w = o.d.b.velocity; if (d.decide !== o.d && d.esta.duerme < .3 && !d.alza && !d.sobre && (w.x * x + w.z * z) / l > .6) { d.decide = o.d; if (azar() < .35) asustar(o.x, o.z, false); } } }
    if (!rapido) d.decide = null; if (!d.plan && guardia !== d.alerta && !d.quiere.duerme && !d.sobre) { d.alerta = guardia; Object.assign(d.quiere, { agacha: guardia ? .32 : 0, manoL: guardia ? .3 : 0, manoR: guardia ? .3 : 0 }); }
    if (d.interes && !d.plan) d.pausa = Math.min(d.pausa, 2.2); if (d.sobre) { montado(); if (d.fis) return; }
    d.v = mezcla(d.v, d.meta, 1 - Math.exp(-dt * 9)); if (d.v < .008) d.v = 0; if (!d.meta) d.omega *= Math.exp(-dt * 10);
    if (d.v && !d.quiere.vuela) {
      d.p.x += Math.sin(d.rumbo) * d.v * dt; d.p.z += Math.cos(d.rumbo) * d.v * dt;
      if (enPiso()) for (const o of dar) if (o.y < .25 && o.d !== d.empuja) { const x = d.p.x - o.x, z = d.p.z - o.z, l = Math.hypot(x, z) || 1, f = o.h * .43 + ANCHO * .8 - l; if (f > 0) { d.p.x += x / l * f; d.p.z += z / l * f; } }
    }
    // Si uno le quedó encajado al lado, se hace a un ladito.
    else if (!d.v && !d.quiere.vuela && !d.sobre && !d.empuja && !d.alza) for (const o of dar) { const x = d.p.x - o.x, z = d.p.z - o.z, l = Math.hypot(x, z), f = o.h * .43 + ANCHO * .5 - l; if (f < .002 || Math.abs(o.y - d.p.y) > .2) continue; const k = Math.min(f, .16 * dt), u = l > .01 ? x / l : 1, w = l > .01 ? z / l : 0; if (d.p.y > .05 && !plano(d.p.x + u * .05, d.p.z + w * .05, d.p.y)) continue; d.p.x += u * k; d.p.z += w * k; d.fase += k / .06; d.anda = Math.max(d.anda, .45); }
    // Incluye el desplazamiento lateral, la inercia y los empujones.
    if (!d.sobre && !d.p.equals(origen) && (!sala.tramo(origen, d.p) ||
        (origen.y > .05 && origen.y === d.p.y && !d.quiere.vuela && !plano(d.p.x,d.p.z,d.p.y)))) {
      d.p.copy(origen);
      d.v = d.meta = d.aletea = 0;
      d.plan = d.empuja = d.mira = null;
      Object.assign(d.quiere, POSE);
      d.pausa = .4;
      if (d.p.y > .05 && !plano(d.p.x,d.p.z,d.p.y)) d.plan = salir();
    }
    d.fase += d.v * dt / .17; d.anda = mezcla(d.anda, d.v > .03 ? 1 : 0, 1 - Math.exp(-dt * 8)); if (d.anda < .004) d.anda = 0;
    if (d.va || d.alza) { d.va -= 7 * dt; d.alza += d.va * dt; if (d.alza <= 0) { d.vchata -= 2; d.alza = d.va = 0; } }
  }
  const e1 = new Euler(), q1 = new Quaternion(), M = new Matrix4(), Mc = new Matrix4(), qc = new Quaternion(), aux = V(0, 0, 0), aux2 = V(0, 0, 0), UNO = V(1, 1, 1);
  function posar(dt) {
    const m = d.mira === 'yo' ? yo() : d.mira?.() || d.guia, Q = d.quiere, E = d.esta;
    // La cabeza voltea a ver; si no hay nada, se mueve apenas.
    if (m) { const g = gira(d.rumbo, Math.atan2(m.x - d.p.x, m.z - d.p.z)), l = Math.hypot(m.x - d.p.x, m.z - d.p.z); Q.mx = acotar(g, -1.15, 1.15); Q.my = acotar(Math.atan2(m.y - d.p.y - ALTO * .68, l), -.5, .6); } else { Q.mx = Math.sin(t * .23) * Math.sin(t * .11 + 2) * .5; Q.my = Math.sin(t * .17 + 1) * .06; }
    d.cambia = 0; for (const k in E) {
      if (d.nuevo) { E[k] = Q[k]; d.va_[k] = 0; continue; } const [w, z] = RESORTE[k], h = dt / 3; for (let i = 0; i < 3; i++) { d.va_[k] += (w * w * (Q[k] - E[k]) - 2 * z * w * d.va_[k]) * h; E[k] += d.va_[k] * h; } d.cambia = Math.max(d.cambia, Math.abs(d.va_[k])); }
    const f = d.fase * Math.PI, an = d.anda, s = suave(acotar(E.duerme, 0, 1)), vu = acotar(E.vuela, 0, 1), ag = acotar(E.agacha, 0, 1) * (1 - s), resp = Math.sin(t * mezcla(1.9, 1.1, s)) * mezcla(.006, .02, s);
    // Al andar se apoya en una esquina y luego en la otra; el cuerpo sube lo justo para no hundirse.
    const roll = Math.sin(f) * .17 * an + E.inclina, alza = Math.abs(Math.sin(roll)) * .30 * (1 - vu), H = ALTO, ay = (1 - ag * .38) * (1 + d.chata + resp), ax = 1 + ag * .12 - d.chata * .4;
    q1.setFromEuler(e1.set(E.cae * mezcla(.8, 1, vu), d.rumbo + Math.cos(f) * .16 * an, roll, 'YXZ'));
    // Al planear gira alrededor del centro, no de los pies.
    M.compose(aux.set(0, .4 * vu, 0).applyQuaternion(q1).multiplyScalar(-H).add(aux2.set(d.p.x, d.p.y + d.alza + (alza + .4 * vu + Math.sin(t * 2.1) * .02 * vu) * H, d.p.z)), q1, UNO);
    if (d.fis || d.sube) { q1.premultiply(d.gq); M.compose(aux.set(0, -MEDIO, 0).applyQuaternion(q1).add(d.centro), q1, UNO); }
    const A = arte.donde, ale = Math.sin(t * 17) * d.aletea;
    for (const n in PUNTAS) for (const lado of n.endsWith('L') ? [1, -1] : [1]) {
      const [p, z, w] = PUNTAS[n], o = A[lado < 0 ? n.slice(0, -1) + 'R' : n]; let x = mezcla(mezcla(p[0], z[0], s), w[0], vu), y = mezcla(mezcla(p[1], z[1], s), w[1], vu), zz = mezcla(mezcla(p[2], z[2], s), w[2], vu);
      if (n === 'manoL') { const b = lado > 0 ? E.manoL : E.manoR; y += b * .34 + ale * .24 + Math.sin(f) * lado * .07 * an + Math.sin(t * 7.3 + lado) * .016 * d.brisa; x -= b * .02 + Math.abs(ale) * .05; zz += Math.cos(f) * lado * .06 * an; } if (n === 'codoL') y += ale * .05;
      o.set(x * lado * ax, y * ay, zz * ax).multiplyScalar(H).applyMatrix4(M);
    }
    // La cabeza, sobre el cuello; dormido descansa en el piso, a un lado.
    qc.setFromEuler(e1.set(-E.my * (1 - s) - E.cae * .55 * vu + s * .10, E.mx * (1 - s) * (1 - vu * .6) - s * .25, -E.ladea - roll * .62 - s * .18, 'YXZ'));
    Mc.compose(aux.set(mezcla(0, -.22, s), mezcla(.50 * ay, .045, s) + resp * .4, mezcla(.05, .24, s)), qc, UNO); const v = d.antes;
    // La puntita roja se queda atrás y rebota.
    if (dt > 0 && !d.nuevo) { aux2.copy(A.cima); if (d.brisa > .01) d.vrabo.x += Math.sin(t * 5.1) * Math.sin(t * 1.7) * .9 * d.brisa * dt; for (let k = 0; k < 2; k++) { const h = dt / 2; d.vrabo.addScaledVector(d.rabo, -190 * h).multiplyScalar(Math.exp(-7 * h)); d.rabo.addScaledVector(d.vrabo, h).clampLength(0, .035); } }
    for (const n in CABEZA) for (const lado of n.endsWith('L') ? [1, -1] : [1]) { const p = CABEZA[n]; A[lado < 0 ? n.slice(0, -1) + 'R' : n].set(p[0] * lado, p[1], p[2]).applyMatrix4(Mc).multiplyScalar(H).applyMatrix4(M); }
    if (d.nuevo) { v.copy(A.cima); d.rabo.set(0, 0, 0); d.vrabo.set(0, 0, 0); } else if (dt > 0) { d.vrabo.addScaledVector(aux.copy(A.cima).sub(v).clampLength(0, .05), -14); v.copy(A.cima); } A.punta.add(d.rabo);
    d.cierra = Math.max(d.pest ? Math.sin(Math.PI * d.pest / .17) : 0, suave(acotar(s * 1.3 - .2, 0, 1))); arte.mirada.set(acotar(E.mx, -1, 1) * .022, acotar(E.my, -.6, .6) * .02, d.cierra); arte.doblar();
    if (d.fis || d.sube) d.c.copy(d.centro); else d.c.set(d.p.x, d.p.y + d.alza + H * mezcla(.45, .2, s), d.p.z);
    // Su sombra sobre lo que tenga debajo.
    if (vu > .02 || d.fis || d.sube || d.nuevo || cuadro % 6 === 0) d.suelo = vu > .02 || d.alza || d.fis || d.sube ? sala.alto(d.p.x, d.c.y, d.p.z) : d.p.y; const al = Math.max(0, d.p.y + d.alza - d.suelo), es = H * mezcla(1.0, 1.3, s) * acotar(1.1 - al * 1.3, .001, 1); const la = Math.sign(roll) * Math.min(1, Math.abs(roll) * 4) * .16 * H * (1 - vu); arte.pisada.position.set(d.p.x - Math.cos(d.rumbo) * la, d.suelo + .0035, d.p.z + Math.sin(d.rumbo) * la); arte.pisada.scale.set(es, 1, es);
    if (d.nuevo || cuadro % 5 === 0) { const z = luzEn(d.c); arte.luz.vr.value.set(z[0], z[1], z[2], z[3]); arte.luz.vg.value.set(z[4], z[5], z[6], z[7]); arte.luz.vb.value.set(z[8], z[9], z[10], z[11]); } d.nuevo = false; cuadro++;
  }
  /** Avanza el tiempo. Devuelve si hay algo que dibujar: si nadie toca en un buen rato se duerme y ya no gasta. */
  function paso(dt) {
    if (quieto) return false; const dormir = sala.solo(); if (dormir && sueno && !d.plan && !d.fis && !d.sube && d.esta.duerme > .995) { C.seguir(d.p.x, d.p.y + MEDIO, d.p.z, 0); return false; } sueno = dormir ? 1 : 0;
    t += dt; dar = sala.darumas(); mover(dt); posar(dt); return true;
  }
  /** Al llegar ya está en el cuarto, en alguno de sus sitios. */
  function empezar() { dar = sala.darumas(); const s = [...sala.sitios.mesa, ...sala.sitios.ventana].sort(() => azar() - .5).find(([x, z, y]) => sala.tramo(V(x,y,z), V(x,y,z)) && cabe(x, z, y) && plano(x, z, y)) || [...(punto() || [-.5, .9]), 0]; d.p.set(s[0], s[2], s[1]); const c = frente(entre(-.4, .4))(); d.rumbo = Math.atan2(c.x - d.p.x, c.z - d.p.z); d.nuevo = true; d.plan = d.sobre = d.empuja = d.sube = null; Object.assign(d.quiere, POSE); arte.todo.visible = arte.eco.visible = true; posar(0); }
  return { grupo: [d], paso, empezar, planes, llegar,
    observar(ver) { if (!quieto) { novedad = ver; d.pausa = .3; } },
    bienvenida() { if (!quieto) { saludar = true; d.pausa = .2; } },
    calma: () => !d.fis && !d.sube && !d.empuja && !d.v && !d.alza && !d.quiere.vuela && d.cambia < .12 && d.anda < .05, volverALuz() { d.nuevo = true; posar(0); }, dormidos: () => sueno === 1 && !d.plan && !d.fis && !d.sube && d.esta.duerme > .995, asustar() { asustar(d.p.x, d.p.z + .1, true); }, golpe, fisico: () => !!(d.fis || d.sube || d.empuja),
    /** Lo levantas con el dedo y lo sueltas: baja planeando, o rueda si lo lanzas. */
    agarrar() { soltarse('mano'); d.vchata += 2; }, soltar(rapidez) { if (d.fis?.modo === 'mano') { soltarse(rapidez > 1.7 ? 'rueda' : 'planea'); d.mira = null; } } };
}
