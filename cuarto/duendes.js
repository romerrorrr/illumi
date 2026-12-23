// Los duendes de hollín del Taller: bolitas de polvo con ojos enormes. Solo sacan brazos y piernas para correr; quietos o flotando son pura pelusa. Son parte del cuarto, no el centro: casi siempre descansan y se mueven por turnos.
import { Group, Mesh, Points, InstancedMesh, BufferGeometry, InstancedBufferGeometry, BufferAttribute, PlaneGeometry, SphereGeometry, IcosahedronGeometry, ShaderMaterial, MeshBasicMaterial, Matrix4, Vector3, Vector4, Quaternion, Euler, CatmullRomCurve3, DoubleSide } from 'three';

const V = (x, y, z) => new Vector3(x, y, z), suave = t => t * t * (3 - 2 * t), acotar = (n, a, b) => Math.min(b, Math.max(a, n)), mezcla = (a, b, t) => a + (b - a) * t, TAU = Math.PI * 2, ARRIBA = V(0, 1, 0);
const gira = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };

/* ---------- cómo se ven ---------- */
// Todos se dibujan juntos: cada pieza (bola, pelos, ojos, patas) es una sola malla repetida, y cada duende lee sus datos por número.
export function pintar({ n, TONO, SOMBRA, uniformes, mancha }) {
  const arreglo = (k, f) => Array.from({ length: k }, f), datos = { M: { value: arreglo(n, () => new Matrix4()) }, r4: { value: arreglo(n, () => new Vector4()) }, g4: { value: arreglo(n, () => new Vector4()) }, b4: { value: arreglo(n, () => new Vector4()) }, aire: { value: arreglo(n, () => new Vector4(0, 0, 0, 1)) }, ojo: { value: arreglo(n, () => new Vector4(0, 0, 0, 1)) }, pt: { value: arreglo(n * 12, () => new Vector3()) }, pata: { value: new Float32Array(n) }, px: { value: .001 }, reloj: { value: 0 } };
  const u = { ...uniformes, ...datos }, N = `#define N ${n}\n`;
  const VERT = `${N} uniform mat4 M[N]; uniform vec4 r4[N], g4[N], b4[N], aire[N], ojo[N]; uniform float px, reloj; varying vec4 vr, vg, vb; varying vec3 n, w; void luces(){ vr = r4[gl_InstanceID]; vg = g4[gl_InstanceID]; vb = b4[gl_InstanceID]; }`;
  const LUZ = `varying vec4 vr, vg, vb; varying vec3 n, w; uniform vec3 aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], conSol; ${TONO} ${SOMBRA}
    vec3 luz(vec3 N, float envuelve){ vec4 q = vec4(1., N); vec3 e = max(vec3(dot(vr, q), dot(vg, q), dot(vb, q)), 0.);
      for (int i = 0; i < 3; i++) { vec3 d = focos[i] - w; float l2 = dot(d, d); d /= sqrt(l2); e += kLam * vec3(1., .74, .5) * min(6., fuerza[i] / l2) * smoothstep(.3, .75, d.y) * max(0., (dot(N, d) + envuelve) / (1. + envuelve)); }
      if (conSol > 0.) { vec4 z = aSol * vec4(w, 1.); e += kSol * tapa(fija, z.xyz * .5 + .5, .012) * max(0., (dot(N, aLuz) + envuelve) / (1. + envuelve)); } return e; }`;
  const todo = new Group(), pieza = (geo, vert, frag, lado, extra) => { const g = new InstancedBufferGeometry(); for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.setIndex(geo.index); g.instanceCount = n; const m = new Mesh(g, new ShaderMaterial({ ...extra, side: lado, uniforms: u, vertexShader: VERT + vert, fragmentShader: LUZ + frag })); m.frustumCulled = false; todo.add(m); return m; };
  // El centro de la pelusa: polvo apretado, disparejo, casi negro.
  const RUIDO = 'float az(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); } float ru(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(az(i), az(i + vec3(1,0,0)), f.x), mix(az(i + vec3(0,1,0)), az(i + vec3(1,1,0)), f.x), f.y), mix(mix(az(i + vec3(0,0,1)), az(i + vec3(1,0,1)), f.x), mix(az(i + vec3(0,1,1)), az(i + vec3(1,1,1)), f.x), f.y), f.z); }';
  const bola = pieza(new IcosahedronGeometry(.70, 5), 'varying vec3 o; void main(){ luces(); o = position + float(gl_InstanceID) * 3.; mat4 m = M[gl_InstanceID]; vec4 p = m * vec4(position, 1.); w = p.xyz; n = normalize(mat3(m) * position); gl_Position = projectionMatrix * viewMatrix * p; }',
    `varying vec3 o; ${RUIDO} void main(){ float g = ru(o * 7.) * .6 + ru(o * 19.) * .4; vec3 N = normalize(n); gl_FragColor = vec4(tono(luz(N, .45) * vec3(.0112, .0106, .0110) * (.45 + 1.1 * g) / 3.14159), 1.); }`);
  bola.onBeforeRender = (r, _, c) => { const t = r.getRenderTarget(); datos.px.value = 2 / (c.projectionMatrix.elements[5] * (t ? t.height : r.domElement.height)); };
  // La pelusa: miles de fibras cortas, finas y rizadas que se deshacen hacia la punta, y unas cuantas largas y sueltas. Tiemblan y se peinan con el viento.
  let semilla = 7; const azar = () => (semilla = semilla * 16807 % 2147483647) / 2147483647, OJOS = [V(.315, .17, .66), V(-.315, .17, .66)];
  const p = [], d = [], mechas = [], FIBRAS = 3400, TR = 5;
  for (let i = 0; i < FIBRAS; i++) {
    const y = 1 - 2 * (i + .5) / FIBRAS, r = Math.sqrt(1 - y * y), a = i * 2.39996 + azar() * .6, q = V(Math.cos(a) * r, y, Math.sin(a) * r); if (OJOS.some(o => o.clone().normalize().angleTo(q) < .40)) continue;
    const suelta = azar() < .025, largo = suelta ? mezcla(.46, .62, azar()) : mezcla(.17, .42, azar() ** 1.3), k = p.length / 4, s = azar();
    const ix = []; for (let t = 0; t <= TR; t++) { for (const l of t < TR ? [-1, 1] : [0]) { p.push(t / TR, l, largo, s); d.push(q.x, q.y, q.z); } if (t && t < TR) ix.push(k + t * 2 - 2, k + t * 2 - 1, k + t * 2, k + t * 2, k + t * 2 - 1, k + t * 2 + 1); }
    ix.push(k + TR * 2 - 2, k + TR * 2 - 1, k + TR * 2); mechas.push([azar(), ix]);
  }
  // En desorden, para poder dibujar solo una parte: de lejos no se distinguen todas y así cuestan mucho menos.
  const enOrden = mechas.sort((a, b) => a[0] - b[0]).flatMap(m => m[1]);
  const hacer = (at, indice) => { const g = new InstancedBufferGeometry(); for (const k in at) g.setAttribute(k, new BufferAttribute(new Float32Array(at[k][0]), at[k][1])); g.setIndex(indice); return g; };
  const pelusa = pieza(hacer({ position: [d, 3], pelo: [p, 4] }, enOrden), `attribute vec4 pelo; varying vec3 fibra; void main(){
      luces(); mat4 m = M[gl_InstanceID]; vec4 a = aire[gl_InstanceID]; float t = pelo.x, s = pelo.w * 6.2832, L = pelo.z; vec3 q = position, t1 = normalize(cross(q, vec3(sin(s * 7.), cos(s * 5.), sin(s * 3.)))), t2 = cross(q, t1);
      vec3 tiembla = vec3(sin(reloj * 2.2 + s * 5.), sin(reloj * 2.6 + s * 9.), sin(reloj * 2.4 + s * 13.)) * .035;
      vec3 c = q * (.60 + L * a.w * t * (1. - .22 * t)) + (t1 * sin(t * (1.8 + 2.4 * fract(s * 3.7)) + s) - t1 * sin(s) + t2 * t * (fract(s * 5.3) - .5) * 1.7) * L * .50 + (tiembla + a.xyz * (.5 + .9 * pelo.w)) * t * t * (L + .22);
      vec4 g = m * vec4(c, 1.); vec3 dir = normalize(mat3(m) * q), ver = normalize(cameraPosition - g.xyz), eje = normalize(mat3(m) * (q + t2 * (fract(s * 5.3) - .5) * .8)), lado = normalize(cross(eje, ver) + 1e-5); float R = length(m[1].xyz), fino = .0088 * R * (1. - t * .4), an = max(fino, px * distance(cameraPosition, g.xyz) * .5);
      w = g.xyz + lado * pelo.y * an; n = normalize(dir + ver * .25 + lado * pelo.y * .3); fibra = vec3(t, clamp(fino / an * 1.6, .30, 1.), fract(s * 9.1)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
    `varying vec3 fibra; void main(){ float t = fibra.x; vec3 a = mix(vec3(.0062, .0059, .0062), vec3(.037, .0345, .034), t * t) * (.65 + .7 * fibra.z); gl_FragColor = vec4(tono(luz(normalize(n), .6) * a / 3.14159), (1. - .92 * smoothstep(.15, 1., t)) * mix(1., fibra.y, smoothstep(0., .5, t))); }`, DoubleSide, { alphaToCoverage: true });
  pelusa.onBeforeRender = (_, __, c) => {
    let radio = 0; const o = c.matrixWorld.elements; for (const { elements: m } of datos.M.value) radio = Math.max(radio, Math.hypot(m[4], m[5], m[6]) / (datos.px.value * Math.hypot(m[12] - o[12], m[13] - o[13], m[14] - o[14])));
    pelusa.geometry.setDrawRange(0, Math.round(mechas.length * Math.min(1, Math.max(.2, radio / 70))) * mechas[0][1].length);
  };
  // Un velo de polvo alrededor, para que la orilla se deshaga en vez de cortarse.
  const velo = pieza(new PlaneGeometry(2, 2), 'varying vec3 o; void main(){ luces(); mat4 m = M[gl_InstanceID]; vec3 c = m[3].xyz, z = normalize(cameraPosition - c), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x); float R = length(m[1].xyz); o = vec3(position.xy * 1.16, float(gl_InstanceID)); w = c + (x * position.x + y * position.y) * R * 1.16; n = normalize(x * position.x + y * position.y + z * .5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }',
    `varying vec3 o; uniform float reloj; ${RUIDO} void main(){ float r = length(o.xy), g = ru(vec3(o.xy * 5., o.z * 7. + reloj * .25)) * .6 + ru(vec3(o.xy * 13., o.z * 3. - reloj * .3)) * .4, a = smoothstep(1.14, .66, r + (g - .5) * .34) * .5; if (a < .01) discard; gl_FragColor = vec4(tono(luz(normalize(n), .6) * vec3(.017, .016, .016) / 3.14159), a); }`, DoubleSide, { transparent: true, depthWrite: false }); velo.renderOrder = 2;
  // Los ojos: dos platos blancos casi pegados, con una pupila chiquita que sigue lo que le interesa.
  const op = [], on = [], oi = [], esfera = new SphereGeometry(1, 28, 18, 0, TAU, 0, 1.5).rotateX(Math.PI / 2);
  OJOS.forEach((o, i) => { const k = op.length / 4, e = esfera.attributes.position; for (let j = 0; j < e.count; j++) { op.push(e.getX(j), e.getY(j), e.getZ(j), i ? -1 : 1); on.push(0, 0, 0); } for (const j of esfera.index.array) oi.push(j + k); });
  pieza(hacer({ position: [on, 3], plato: [op, 4] }, oi), `attribute vec4 plato; varying vec3 q; varying vec4 mi; void main(){ luces(); mat4 m = M[gl_InstanceID]; mi = ojo[gl_InstanceID]; q = plato.xyz; float s = plato.w; vec3 eje = normalize(vec3(s * .30, .13, 1.)), x = normalize(cross(vec3(0., 1., 0.), eje)), y = cross(eje, x); mat3 b = mat3(x, y, eje);
      vec4 p = m * vec4(vec3(s * .315, .17, .70) + b * (q * vec3(.292, .305 , .20)), 1.); w = p.xyz; n = normalize(mat3(m) * (b * (q / vec3(1., 1., .7)))); gl_Position = projectionMatrix * viewMatrix * p; }`,
    `varying vec3 q; varying vec4 mi; void main(){ vec3 N = normalize(n); float aa = fwidth(q.y) + .004; vec3 e = luz(N, .6), V_ = normalize(cameraPosition - w); float r = length(q.xy);
      vec2 c = q.xy - mi.xy; float ap = fwidth(length(c)) + .004, pu = smoothstep(.52 * mi.w + ap, .52 * mi.w - ap, length(c)); vec3 a = mix(vec3(.80, .775, .69), vec3(.55, .50, .42), smoothstep(.72, 1., r)); a = mix(a, vec3(.006), pu);
      vec3 x = (e + .10) * a / 3.14159 * mix(.72, 1.05, smoothstep(.95, -.1, q.y)); x += (e * .22 + .05) * (smoothstep(.125 + aa, .125 - aa, length(q.xy - mi.xy - vec2(-.17, .18) * mi.w)) + .35 * smoothstep(.055 + aa, .055 - aa, length(q.xy - mi.xy - vec2(.16, -.17) * mi.w)));
      float parp = max(smoothstep(-aa, aa, q.y - mix(1.05, -.26, mi.z) + q.x * q.x * .12), smoothstep(-aa, aa, mix(-1.05, -.16, mi.z) - q.y)); x = mix(x, e * vec3(.012) / 3.14159, parp); gl_FragColor = vec4(tono(x), 1.); }`);
  // Brazos y piernas: un trazo de la cadera a la punta, con tres deditos. `pata` dice cuánto se asoman.
  const tp = [], ti = [], tira = (m, dedo, k) => { const b = tp.length / 4; for (let i = 0; i <= k; i++) { for (const l of [-1, 1]) tp.push(m, dedo, i / k, l); if (i) ti.push(b + i * 2 - 2, b + i * 2 - 1, b + i * 2, b + i * 2, b + i * 2 - 1, b + i * 2 + 1); } };
  for (let m = 0; m < 4; m++) { tira(m, 0, 12); for (let j = 1; j < 4; j++) tira(m, j, 1); }
  pieza(hacer({ position: [tp.flatMap((_, i) => i % 4 ? [] : [0, 0, 0]), 3], trazo: [tp, 4] }, ti), `attribute vec4 trazo; uniform vec3 pt[N * 12]; uniform float pata[N]; void main(){
      luces(); float sale = pata[gl_InstanceID]; if (sale < .03) { gl_Position = vec4(2., 2., 2., 1.); return; } mat4 m = M[gl_InstanceID]; int k = gl_InstanceID * 12 + int(trazo.x + .5) * 3; vec3 A = pt[k], K = pt[k + 1], F = pt[k + 2], C = 2. * K - (A + F) * .5, p, tg; float t = trazo.z, R = length(m[1].xyz), an = .040;
      if (trazo.y < .5) { p = mix(mix(A, C, t), mix(C, F, t), t); tg = mix(C - A, F - C, t); }
      else { vec3 baja = normalize(F - C), fr = normalize(vec3(m[2].x, 0., m[2].z)), la = vec3(fr.z, 0., -fr.x); float j = trazo.y - 2.; vec3 dd = trazo.x < 1.5 ? normalize(fr + la * j * .85 + vec3(0., -.05, 0.)) : normalize(baja + normalize(cross(baja, cameraPosition - F)) * j * .75); tg = dd; p = F + dd * R * .19 * t * sale; an = .030 * (1. - t * .5); }
      vec3 ver = normalize(cameraPosition - p), lado = normalize(cross(tg, ver) + 1e-6); w = p + lado * trazo.w * max(an * R * min(1., sale * 1.6), px * distance(cameraPosition, p) * .55); n = normalize(ver + lado * trazo.w * .7 + vec3(0., .4, 0.)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,
    'void main(){ gl_FragColor = vec4(tono(luz(normalize(n), .4) * vec3(.010, .0095, .010) / 3.14159), 1.); }', DoubleSide);
  // Sombras: una mancha en lo que pisan y, con sol, la bola en el mapa de sombras.
  const eco = new InstancedMesh(new SphereGeometry(.92, 14, 10), new ShaderMaterial({ side: DoubleSide, vertexShader: 'void main(){ gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }', fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' }), n); eco.frustumCulled = false;
  const manchas = new InstancedMesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), n); manchas.frustumCulled = false; manchas.renderOrder = 1; todo.add(manchas);
  // Motas de polvo que sueltan al correr, al caer y al asustarse.
  const MOTAS = 90, pos = new Float32Array(MOTAS * 3), mota = new Float32Array(MOTAS * 4), gp = new BufferGeometry(); gp.setAttribute('position', new BufferAttribute(pos, 3)); gp.setAttribute('mota', new BufferAttribute(mota, 4));
  const polvo = new Points(gp, new ShaderMaterial({ transparent: true, depthWrite: false, uniforms: u, vertexShader: 'attribute vec4 mota; uniform float px; varying vec4 m; void main(){ m = mota; vec4 p = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = max(1.5, mota.w / (px * -p.z)); }', fragmentShader: `varying vec4 m; ${TONO} void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = fract(m.z) * smoothstep(1., .1, r); if (a < .01) discard; gl_FragColor = vec4(tono(vec3(m.x, m.y, m.y * .95)), a); }` })); polvo.frustumCulled = false; polvo.renderOrder = 3; todo.add(polvo);
  return { todo, eco, manchas, datos, polvo, MOTAS };
}

/* ---------- lo que hacen ---------- */
/**
 * `sala`: { ocupado: [[x, z, r] o [x, z, ancho/2, fondo/2]], darumas(): [{ d, x, y, z, h, v }], toque(d, dx, dz), camara, alto(x, y, z): altura de lo primero que hay debajo, pasa(a, b): nada fijo en medio, perchas: [[x, z, y]], solo(): nadie toca hace rato }
 */
export function vida(arte, sala, luzEn, { n, quieto = false, azar = Math.random } = {}) {
  const { datos } = arte, entre = (a, b) => mezcla(a, b, azar()), uno = l => l[Math.floor(azar() * l.length)];
  const AN = -2.35, CELDA = .09, NX = 53, NZ = 36, Z0 = -1.15, celda = (x, z) => [Math.round((x - AN) / CELDA), Math.round((z - Z0) / CELDA)], sitio = (i, j) => [AN + i * CELDA, Z0 + j * CELDA];
  let dar = [], t = 0, cuadro = 0, sueno = 0, silencio = 3;
  const estorbos = () => [...sala.ocupado, ...dar.filter(o => o.y < .25).map(o => [o.x, o.z, o.h * .43])];
  const libre = (x, z, l, r) => x > AN && x < 2.4 && z > Z0 && z < 1.95 && l.every(o => o.length === 4 ? Math.abs(x - o[0]) > o[2] + r || Math.abs(z - o[1]) > o[3] + r : Math.hypot(x - o[0], z - o[1]) > o[2] + r);
  /** El camino más corto por el piso sin pisar nada. */
  function camino(x0, z0, x1, z1) {
    const l = estorbos(), r = .075, [a, b] = celda(x0, z0), [c, d] = celda(x1, z1), id = (i, j) => j * NX + i; if (a < 0 || b < 0 || a >= NX || b >= NZ || c < 0 || d < 0 || c >= NX || d >= NZ) return null;
    const costo = new Float32Array(NX * NZ).fill(Infinity), de = new Int32Array(NX * NZ).fill(-1), ver = [[0, a, b]]; costo[id(a, b)] = 0;
    while (ver.length) {
      let m = 0; for (let i = 1; i < ver.length; i++) if (ver[i][0] < ver[m][0]) m = i; const [, i, j] = ver.splice(m, 1)[0]; if (i === c && j === d) break;
      for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const p = i + u, q = j + v; if ((!u && !v) || p < 0 || q < 0 || p >= NX || q >= NZ) continue; const [x, z] = sitio(p, q); if (!libre(x, z, l, r) && !(p === c && q === d) && Math.hypot(p - a, q - b) > 1.5) continue; const k = costo[id(i, j)] + Math.hypot(u, v); if (k < costo[id(p, q)] - 1e-4) { costo[id(p, q)] = k; de[id(p, q)] = id(i, j); ver.push([k + Math.hypot(p - c, q - d), p, q]); } }
    }
    if (de[id(c, d)] < 0) return null;
    let P = [[x1, z1]]; for (let k = de[id(c, d)]; k >= 0 && k !== id(a, b); k = de[k]) P.push(sitio(k % NX, Math.floor(k / NX))); P.push([x0, z0]); P.reverse();
    const recto = (p, q) => { const m = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .04); for (let i = 1; i < m; i++) if (!libre(mezcla(p[0], q[0], i / m), mezcla(p[1], q[1], i / m), l, r) && i > 3) return false; return true; };
    const R = [P[0]]; for (let i = 0; i < P.length - 1;) { let j = P.length - 1; while (j > i + 1 && !recto(P[i], P[j])) j--; R.push(P[j]); i = j; } return R;
  }

  const grupo = Array.from({ length: n }, (_, i) => ({ i, R: mezcla(.046, .066, (i * .618) % 1), p: V(0, 0, 0), v: 0, rumbo: 0, omega: 0, fase: i * .37, corre: 0, vuela: 0, alza: 0, va: 0, chata: 0, vchata: 0, susto: 0, sienta: 0, lado: 0, plan: null, pausa: entre(3, 14), mira: null, mx: 0, my: 0, parp: 0, parpadeo: entre(1, 5), pest: 0, manos: 0, viento: V(0, 0, 0), antes: V(0, 0, 0), c: V(0, 0, 0), m: [0, 1].map(() => V(0, 0, 0)), nuevo: true, q: new Quaternion(), patas: 0, sigue: 0, mece: 0, topa: 0, tierra: 0 }));
  const lejos = (o, x, z, y = 0) => Math.hypot(o.p.x - x, o.p.z - z, o.p.y - y), solo = (d, x, z, y) => grupo.every(o => o === d || lejos(o, x, z, y) > (o.R + d.R) * 1.3) && dar.every(o => Math.abs(o.y - y) > .3 || Math.hypot(o.x - x, o.z - z) > o.h * .43 + d.R * 1.35);

  /* El polvo que van soltando. */
  const motas = Array.from({ length: arte.MOTAS ?? 0 }, () => ({ v: V(0, 0, 0), vida: 0, dura: 1, r: 0, luz: 0 })); let turno = 0;
  function soltar(d, k, f) { for (; k > 0; k--) { const j = turno++ % motas.length, m = motas[j], a = azar() * TAU, z = datos.r4.value[d.i], c = arte.polvo.geometry.attributes.position; c.setXYZ(j, d.c.x + Math.sin(a) * d.R * .8, d.c.y + entre(-.8, .3) * d.R * (d.vuela ? 1 : 1.2), d.c.z + Math.cos(a) * d.R * .8); m.v.set(Math.sin(a) * f * entre(.3, 1), f * entre(.1, .7), Math.cos(a) * f * entre(.3, 1)); m.vida = m.dura = entre(.7, 1.7); m.r = entre(.004, .011); m.luz = .010 + Math.max(0, z.x) * .03; } }
  function volarPolvo(dt) { const c = arte.polvo.geometry.attributes.position, g = arte.polvo.geometry.attributes.mota; motas.forEach((m, j) => { if (m.vida <= 0) { g.setXYZW(j, 0, 0, 0, 0); return; } m.vida -= dt; m.v.multiplyScalar(Math.exp(-dt * 3.2)); c.setXYZ(j, c.getX(j) + (m.v.x + Math.sin(t * 2 + j) * .02) * dt, c.getY(j) + (m.v.y + .012) * dt, c.getZ(j) + m.v.z * dt); const u = Math.max(0, m.vida / m.dura); g.setXYZW(j, m.luz * 1.05, m.luz, Math.min(.98, Math.sin(Math.PI * u ** .7) * .42 || 0), m.r * (1.7 - u * .7)); }); c.needsUpdate = g.needsUpdate = true; }

  /* Cada acción avanza con dt y dice si ya terminó. */
  const espera = s => { let k = 0; return (d, dt) => (k += dt) >= s; }, mirar = m => d => { d.mira = m; return true; };
  const girar = (r, d, dt, tope = 9) => { const g = gira(d.rumbo, r); d.omega = mezcla(d.omega, acotar(g * 11, -tope, tope), 1 - Math.exp(-dt * 16)); d.rumbo += d.omega * dt; return Math.abs(g); };
  const voltear = f => { let k = 0; return (d, dt) => { const m = f(d); k += dt; d.fase += dt * 2.6; d.corre = mezcla(d.corre, .35, 1 - Math.exp(-dt * 12)); return !m || girar(Math.atan2(m.x - d.p.x, m.z - d.p.z), d, dt) < .12 || k > 1.2; }; };
  const correr = (x, z, vel) => { let P = null, i = 1, k = 0; return (d, dt) => {
    if (!P) { P = d.p.y > .05 ? [[d.p.x, d.p.z], [x, z]] : camino(d.p.x, d.p.z, x, z); if (!P) return 'no'; }
    k += dt; const [px, pz] = P[i], dx = px - d.p.x, dz = pz - d.p.z, l = Math.hypot(dx, dz), ult = i === P.length - 1; if (l < (ult ? .03 : .09)) { if (ult) return true; i++; return false; } if (k > 9) return 'no';
    const g = girar(Math.atan2(dx, dz), d, dt); d.meta = vel * acotar(1.25 - g, .1, 1) * (ult ? acotar(l / .14, .3, 1) : 1); return false; }; };
  const brinco = (alto = 1, veces = 1) => { let k = veces; return d => { if (d.alza > .002 || d.va > 0) return false; if (k-- > 0) { d.va = alto; d.vchata += 5; return false; } return true; }; };
  /** Flota como una pelusa: sube, se deja llevar y baja despacio. */
  const flotar = (x, y, z) => { let C = null, u = 0, l = 1, f = azar() * 9; return (d, dt) => {
    if (!C) {
      const a = d.p.clone(), b = V(x, y, z); let ok = null;
      for (const h of [.55, .8, 1.05, 1.25, 1.45]) { const alto = Math.max(a.y, b.y) + h * (Math.max(a.y, b.y) > .5 ? .45 : 1), s = a.clone().lerp(b, .15).setY(alto), m = a.clone().lerp(b, .5).setY(alto + .06), e = a.clone().lerp(b, .86).setY(alto - .04), P = [a, s, m, e, b], cu = new CatmullRomCurve3(P, false, 'catmullrom', .4), Q = cu.getPoints(14); Q[0].y += .06; Q[14].y += .06; if (Q.every((q, i) => !i || sala.pasa(Q[i - 1], q)) && Q.every((q, i) => i < 1 || i > 13 || dar.every(o => Math.hypot(o.x - q.x, o.y + o.h * .5 - q.y, o.z - q.z) > o.h * .5 + .05))) { ok = cu; break; } }
      if (!ok) return 'no'; C = ok; l = C.getLength(); d.vchata += 2;
    }
    d.vuela = Math.min(1, d.vuela + dt * 3); const ve = mezcla(.10, .22, suave(acotar(Math.sin(Math.PI * u) * 1.7, 0, 1))) * acotar(u * 14 + .25, 0, 1); u = Math.min(1, u + ve * dt / l); const e = Math.sin(Math.PI * u), q = C.getPointAt(u); f += dt;
    q.x += Math.sin(f * 1.7) * .035 * e; q.y += Math.sin(f * 2.3 + 1) * .030 * e; q.z += Math.sin(f * 1.3 + 2) * .035 * e; d.p.copy(q); const r = C.getTangentAt(Math.min(.98, u)); const yo = Math.atan2(sala.camara.position.x - q.x, sala.camara.position.z - q.z); d.rumbo += gira(d.rumbo, yo + acotar(gira(yo, Math.atan2(r.x, r.z)), -.8, .8) + Math.sin(f * .9) * .5) * (1 - Math.exp(-dt * 2.2)); if (azar() < dt * .25) soltar(d, 1, .04); if (u < 1) return false; d.p.y = y; d.vchata -= 2.5; soltar(d, 1, .12); return true; }; };
  const posarse = () => (d, dt) => { d.vuela = Math.max(0, d.vuela - dt * 6); return d.vuela === 0; };
  /** Se mece de lado a lado, como saludando. */
  const mecerse = q => { let j = 0; return (d, dt) => { j += dt; d.mece = suave(Math.min(1, j / .2)) * suave(acotar((q - j) / .25, 0, 1)); return j >= q; }; };
  /** Un empujoncito con todo el cuerpo. */
  const topar = o => { let j = 0, ya = false; return (d, dt) => { j += dt; d.topa = Math.sin(Math.PI * Math.min(1, j / .34)); if (!ya && j > .15) { ya = true; toca(o)(d); } if (j < .34) return false; d.topa = 0; return true; }; };
  const toca = o => d => { const dx = o.x - d.p.x, dz = o.z - d.p.z, l = Math.hypot(dx, dz) || 1; if (l < o.h * .43 + d.R * 3) sala.toque(o.d, dx / l, dz / l); return true; };

  /* Los planes: qué se le ocurre a cada uno. */
  const punto = d => { const l = estorbos(); for (let i = 0; i < 40; i++) { const x = entre(-1.9, 1.7), z = entre(-.75, 1.4), q = Math.hypot(x - d.p.x, z - d.p.z); if (libre(x, z, l, .09) && q > .35 && (q < 1.2 || d.nuevo || !enPiso(d)) && solo(d, x, z, 0)) return [x, z]; } return null; };
  /** Voltea casi hacia quien mira y curiosea alrededor. */
  const husmear = () => { const r = entre(-1.6, 1.6), h = entre(-1.1, 1.1); return [...(azar() < .7 ? [voltear(d => { const c = sala.camara.position, a = Math.atan2(c.x - d.p.x, c.z - d.p.z) + h; return { x: d.p.x + Math.sin(a), z: d.p.z + Math.cos(a) }; })] : []), mirar(d => V(d.p.x + Math.sin(d.rumbo + r), d.p.y + entre(-.1, .5), d.p.z + Math.cos(d.rumbo + r))), espera(entre(1, 2.4))]; };
  const enPiso = d => d.p.y < .05;
  const planes = {
    explora(d) {
      if (!enPiso(d)) { for (let i = 0; i < 14; i++) { const a = azar() * TAU, r = entre(.15, .5), x = d.p.x + Math.sin(a) * r, z = d.p.z + Math.cos(a) * r; let ok = Math.abs(x) < 2.67 && Math.abs(z) < 2.25; for (let k = 1; k <= 8 && ok; k++) { const u = k / 7, px = mezcla(d.p.x, x, u), pz = mezcla(d.p.z, z, u); ok = solo(d, px, pz, d.p.y) && [[0, 0], [.05, 0], [-.05, 0], [0, .05], [0, -.05]].every(([a, b]) => Math.abs(sala.alto(px + a, d.p.y + .1, pz + b) - d.p.y) < .012); } if (ok) return [mirar(null), correr(x, z, .16), ...husmear()]; } return null; }
      const q = punto(d); if (!q) return null; const c = camino(d.p.x, d.p.z, q[0], q[1]); if (!c) return null;
      return [mirar(null), correr(...q, entre(.20, .32)), espera(.5), ...husmear()];
    },
    daruma(d) {
      if (!enPiso(d)) return null; const l = estorbos(), op = []; for (const o of dar) if (o.y < .2 && o.h < .45 && !o.d.preso) for (let i = 0; i < 8; i++) { const a = i * TAU / 8, r = o.h * .43 + d.R * 1.35, x = o.x + Math.sin(a) * r, z = o.z + Math.cos(a) * r; if (libre(x, z, l.filter(k => Math.hypot(k[0] - o.x, k[1] - o.z) > .01), .07) && solo(d, x, z, 0)) op.push([o, x, z, Math.hypot(x - d.p.x, z - d.p.z) * .4 + azar() + (Math.cos(a) < -.3 ? .6 : 0)]); }
      if (!op.length) return null; const [o, x, z] = op.sort((a, b) => a[3] - b[3])[0], b = o.d.b.position, chico = o.h < .2; return [mirar(null), correr(x, z, entre(.22, .34)), voltear(() => b), mirar(() => b), espera(entre(1.2, 2.2)), ...(chico && azar() < .6 ? [topar(o), espera(1.6)] : [espera(1.2)]), mirar(null)];
    },
    flota(d) {
      const op = sala.perchas.filter(([x, z, y]) => solo(d, x, z, y) && Math.hypot(x - d.p.x, z - d.p.z, y - d.p.y) > .6).sort(() => azar() - .5).slice(0, 3); const q = azar() < (enPiso(d) ? .4 : .75) ? punto(d) : null; if (q) op.unshift([q[0], q[1], 0]); if (!op.length) return null;
      const [x, z, y] = op[0]; return [mirar(() => V(x, y + .3, z)), voltear(() => ({ x, z })), espera(.5), mirar(null), flotar(x, y, z), posarse(), espera(entre(.8, 1.6)), ...husmear()];
    },
    amigo(d) {
      if (!enPiso(d)) return null; const o = uno(grupo.filter(o => o !== d && !o.plan && enPiso(o) && lejos(o, d.p.x, d.p.z) < 2)); if (!o) return null; const a = Math.atan2(d.p.x - o.p.x, d.p.z - o.p.z), r = (d.R + o.R) * 1.9, x = o.p.x + Math.sin(a) * r, z = o.p.z + Math.cos(a) * r; if (!libre(x, z, estorbos(), .07)) return null;
      o.plan = [mirar(() => d.p), espera(.5), voltear(() => d.p), espera(3), mirar(null)]; return [mirar(() => o.p), correr(x, z, .28), voltear(() => o.p), espera(.5), mecerse(1.4), espera(1.2), mirar(null)];
    },
    saluda: d => [mirar('yo'), voltear(() => sala.camara.position), espera(.6), mecerse(1.6), espera(.8), mirar(null)],
  };
  /** Se turnan: mientras uno anda en algo, los demás descansan. */
  function elegir(d) {
    if (t < silencio || grupo.some(o => o.plan)) { d.pausa = entre(2, 6); return; }
    const o = (enPiso(d) ? ['explora', 'explora', 'explora', 'daruma', 'daruma', 'flota', 'amigo', 'saluda'] : ['explora', 'flota', 'saluda']).sort(() => azar() - .5); for (const k of o) { const p = planes[k](d); if (p) { d.plan = p; return; } } d.pausa = entre(3, 6);
  }
  /** Se eriza, brinca y sale volando o corriendo. */
  function asustar(d, x, z, fuerte = true) {
    d.susto = fuerte ? .8 : .5; d.sienta = 0; d.vchata += 4; d.mece = d.topa = 0; soltar(d, 4, .3); d.mira = fuerte ? 'yo' : null; if (d.vuela) return; const l = estorbos(), a0 = Math.atan2(d.p.x - x, d.p.z - z); let q = null, mejor = -1;
    if (enPiso(d)) for (let i = 0; i < 24; i++) { const a = a0 + entre(-1.3, 1.3), r = entre(.5, 1.2), px = d.p.x + Math.sin(a) * r, pz = d.p.z + Math.cos(a) * r, s = Math.hypot(px - x, pz - z); if (s > mejor && pz < 1.8 && libre(px, pz, l, .08) && solo(d, px, pz, 0)) { mejor = s; q = [px, pz]; } }
    const vuelo = fuerte ? planes.flota(d) : null; d.plan = [...(fuerte ? [brinco(1.2), espera(.3)] : [brinco(.7)]), ...(fuerte && vuelo ? [mirar(null), ...vuelo.slice(4)] : q ? [mirar(null), correr(...q, .6), voltear(() => ({ x, z })), mirar(() => V(x, .1, z)), espera(1.2), mirar(null)] : [espera(.6)])];
  }

  /* ---------- un paso de tiempo ---------- */
  function mover(d, dt) {
    d.meta = 0; const duerme = sueno && !d.plan;
    if (d.plan) { const r = d.plan[0](d, dt); if (r === 'no') { d.plan = d.vuela ? [posarse()] : null; d.pausa = .4; } else if (r) { d.plan.shift(); if (!d.plan.length) { d.plan = null; d.pausa = entre(8, 20); silencio = t + entre(5, 11); } } }
    else if (!duerme && (d.pausa -= dt) < 0) elegir(d);
    // Lo que se mueve cerca los espanta.
    if (enPiso(d) && !d.susto) for (const o of dar) if (o.v > .35 && o.y < .5 && Math.hypot(o.x - d.p.x, o.z - d.p.z) < o.h * .5 + .22) { asustar(d, o.x, o.z, false); break; }
    d.v = mezcla(d.v, d.meta, 1 - Math.exp(-dt * (d.meta > d.v ? 12 : 16))); if (d.v < .01) d.v = 0; if (!d.meta && !d.plan) d.omega *= Math.exp(-dt * 14);
    if (d.v && !d.vuela) {
      d.p.x += Math.sin(d.rumbo) * d.v * dt; d.p.z += Math.cos(d.rumbo) * d.v * dt;
      for (const o of grupo) if (o !== d && Math.abs(o.p.y - d.p.y) < .1) { const x = d.p.x - o.p.x, z = d.p.z - o.p.z, l = Math.hypot(x, z) || 1, f = (o.R + d.R) * 1.15 - l; if (f > 0) { d.p.x += x / l * f * .35; d.p.z += z / l * f * .35; } }
      if (enPiso(d)) for (const o of dar) if (o.y < .25) { const x = d.p.x - o.x, z = d.p.z - o.z, l = Math.hypot(x, z) || 1, f = o.h * .43 + d.R * 1.05 - l; if (f > 0) { d.p.x += x / l * f; d.p.z += z / l * f; } }
    }
    const paso = d.R * 4.4; d.fase += d.v * dt / paso; d.corre = mezcla(d.corre, d.v > .03 ? 1 : 0, 1 - Math.exp(-dt * 14));
    // Brazos y piernas salen al echarse a andar y se guardan al parar.
    d.sigue = d.v > .05 && !d.vuela ? .16 : Math.max(0, d.sigue - dt); d.patas = mezcla(d.patas, d.sigue && !d.vuela && d.alza < .03 ? 1 : 0, 1 - Math.exp(-dt * (d.vuela || d.alza ? 26 : 15))); if (d.patas < .01) d.patas = 0; if (d.corre > .5 && (d.tierra -= dt * d.v) < 0) { d.tierra = entre(.25, .6); soltar(d, 1, .08); }
    if (d.va || d.alza) { d.va -= 9 * dt; d.alza += d.va * dt; if (d.alza <= 0) { if (d.va < -.4) { d.vchata -= 4.5; soltar(d, 1, .15); } d.alza = 0; d.va = 0; } }
    for (let k = 0; k < 2; k++) { const h = dt / 2; d.vchata = (d.vchata - d.chata * 420 * h) * Math.exp(-13 * h); d.chata = acotar(d.chata + d.vchata * h, -.3, .3); }
    d.susto = Math.max(0, d.susto - dt * .9); d.sienta = mezcla(d.sienta, duerme ? 1 : 0, 1 - Math.exp(-dt * 4)); d.parpadeo -= dt; if (d.parpadeo < 0) { d.pest = .16; d.parpadeo = entre(1.2, 5); } d.pest = Math.max(0, d.pest - dt);
  }
  const e1 = new Euler(), q1 = new Quaternion(), M1 = new Matrix4(), aux = V(0, 0, 0);
  function posar(d, dt) {
    const { R, i } = d, f = d.fase * TAU, pa = d.patas, co = d.corre * pa, vu = d.vuela, resp = Math.sin(t * 3 + i) * .018, sen = d.sienta;
    // Quieto se apoya en el piso como una pelusa; al correr se levanta sobre las piernas y rebota con cada paso.
    const bote = Math.abs(Math.sin(f)) * .16 * co, c = V(d.p.x, d.p.y + d.alza + R * (mezcla(mezcla(.92, .82, sen), 1.72, pa) + bote + resp + d.chata * .8 + vu * .25 + d.topa * .1), d.p.z).addScaledVector(V(Math.sin(d.rumbo), 0, Math.cos(d.rumbo)), d.topa * R * .7); q1.setFromEuler(e1.set(Math.min(.24, d.v * .34) * co + sen * .06 + d.topa * .35, d.rumbo + d.corre * (1 - pa) * Math.sin(f) * .06, Math.sin(f) * .11 * co - d.omega * .02 + Math.sin(t * 1.6 + i * 2) * .20 * vu + Math.sin(t * 6.5) * .16 * d.mece, 'YXZ'));
    if (d.nuevo) { d.antes.copy(c); d.q.copy(q1); } d.q.slerp(q1, d.nuevo ? 1 : 1 - Math.exp(-dt * 22)); const s = 1 + d.chata + resp; M1.compose(c, d.q, aux.set(R / Math.sqrt(s), R * s, R / Math.sqrt(s))); datos.M.value[i].copy(M1);
    // El pelo se peina al revés de como se mueve.
    if (dt > 0) { const ve = c.clone().sub(d.antes).divideScalar(dt).multiplyScalar(-.62).clampLength(0, .62).applyQuaternion(d.q.clone().invert()); d.viento.lerp(ve, 1 - Math.exp(-dt * 9)); } d.antes.copy(c); d.c.copy(c); datos.aire.value[i].set(d.viento.x, d.viento.y - .05, d.viento.z, 1 + d.susto * .55 + vu * .16 - sen * .1);
    // Los ojos.
    const m = d.mira === 'yo' ? sala.camara.position : d.mira?.(d); let mx = Math.sin(t * .7 + i * 3) * .06, my = 0; if (m) { const o = aux.copy(m).sub(c).applyQuaternion(d.q.clone().invert()).normalize(); mx = acotar(o.x * .9, -.36, .36); my = acotar(o.y * .75, -.32, .34); if (o.z < 0) mx = Math.sign(o.x || 1) * .36; } if (d.mira === null || !m) my += d.corre * -.05;
    const k = 1 - Math.exp(-dt * 20); d.mx = mezcla(d.mx, mx, k); d.my = mezcla(d.my, my, k); d.parp = Math.max(d.pest ? Math.sin(Math.PI * d.pest / .16) : 0, suave(acotar(sen * 1.15 - .1, 0, 1))); datos.ojo.value[i].set(d.mx, d.my, d.parp, mezcla(1, .62, d.susto));
    // Piernas y brazos: rectos, como palitos. La rodilla solo se dobla un poco cuando el pie va en el aire.
    datos.pata.value[i] = pa;
    if (pa) {
      const la = V(Math.cos(d.rumbo), 0, -Math.sin(d.rumbo)), fr = V(Math.sin(d.rumbo), 0, Math.cos(d.rumbo)), P = datos.pt.value, pone = (j, A, F, dobla) => { F.lerpVectors(A, F, pa); P[i * 12 + j * 3].copy(A); P[i * 12 + j * 3 + 2].copy(F); P[i * 12 + j * 3 + 1].copy(A).lerp(F, .5).addScaledVector(fr, dobla * R * pa); };
      for (let j = 0; j < 2; j++) {
        const sg = j ? -1 : 1, u = ((d.fase + j * .5) % 1 + 1) % 1, en = u < .5, v = en ? u * 2 : u * 2 - 1, ade = en ? .5 - v : v - .5, lift = en ? 0 : Math.sin(Math.PI * v), A = V(sg * .27, -.52, .02).applyMatrix4(M1);
        const pi = V(d.p.x, d.p.y + d.alza + .006, d.p.z).addScaledVector(la, sg * R * .34).addScaledVector(fr, ade * R * 2.2 * co + R * .05); pi.y += lift * R * .42 * co; pone(j, A, pi, lift * .16 * co);
        // Los brazos se balancean al revés de las piernas, con un poco de retraso.
        const B_ = V(sg * .56, -.12, .06).applyMatrix4(M1), ba = Math.cos(f + j * Math.PI) * -.75 * co, me = la.clone().multiplyScalar(sg * .80).addScaledVector(ARRIBA, -.52).addScaledVector(fr, ba).normalize(), H = d.m[j]; if (d.nuevo || pa < .1) H.copy(me); else H.lerp(me, 1 - Math.exp(-dt * 24)).normalize();
        pone(j + 2, B_, B_.clone().addScaledVector(H, R * 1.12), 0);
      }
    }
    // Su sombra sobre lo que tenga debajo.
    if (vu || d.nuevo || cuadro % 6 === i % 6) d.suelo = d.vuela ? sala.alto(d.p.x, d.p.y + .05, d.p.z) : d.p.y; const al = c.y - R - (d.suelo ?? 0), es = R * mezcla(2.9, 3.3, pa) * acotar(1.15 - al * 1.7, .001, 1); arte.manchas.setMatrixAt(i, M1.makeScale(es, 1, es).setPosition(d.p.x, (d.suelo ?? 0) + .0035, d.p.z)); arte.eco.setMatrixAt(i, datos.M.value[i]);
    if (d.nuevo || (cuadro + i) % 5 === 0) { const z = luzEn(c); datos.r4.value[i].set(z[0], z[1], z[2], z[3]); datos.g4.value[i].set(z[4], z[5], z[6], z[7]); datos.b4.value[i].set(z[8], z[9], z[10], z[11]); } d.nuevo = false;
  }
  function pintarTodos(dt) { cuadro++; volarPolvo(dt); datos.reloj.value = t; for (const d of grupo) posar(d, dt); arte.manchas.instanceMatrix.needsUpdate = arte.eco.instanceMatrix.needsUpdate = true; }
  /** Avanza el tiempo. Devuelve si hay algo que dibujar: si nadie toca en un buen rato se duermen y ya no gastan. */
  function paso(dt) {
    if (quieto) return false; const duermen = sala.solo(); if (duermen && sueno && grupo.every(d => !d.plan && d.sienta > .995)) return false; sueno = duermen ? 1 : 0;
    t += dt; dar = sala.darumas(); for (const d of grupo) mover(d, dt); pintarTodos(dt); return true;
  }
  /** Al llegar: unos en el piso y otros ya trepados. */
  function empezar() { dar = sala.darumas(); grupo.forEach((d, i) => { const alto = i % 2 === 1 && sala.perchas.filter(([x, z, y]) => solo(d, x, z, y)); let q = alto?.length ? uno(alto) : null; if (!q) { const x = punto(d); q = x ? [x[0], x[1], 0] : [i * .15 - .5, 1.2, 0]; } d.p.set(q[0], q[2], q[1]); d.rumbo = entre(-.7, .7); d.nuevo = true; }); pintarTodos(0); }
  return { grupo, paso, empezar, calma: () => grupo.every(d => !d.plan && !d.vuela && !d.patas), volverALuz() { for (const d of grupo) d.nuevo = true; pintarTodos(0); }, dormidos: () => sueno === 1 && grupo.every(d => !d.plan && d.sienta > .995), planes, asustar(d) { asustar(d, d.p.x + entre(-.1, .1), d.p.z + .1); for (const o of grupo) if (o !== d && !o.plan && lejos(o, d.p.x, d.p.z, d.p.y) < .75) o.plan = [mirar(() => d.c), espera(1.8), mirar(null)]; } };
}
