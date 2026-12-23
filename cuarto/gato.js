// El gato del Taller. Camina con pasos de verdad: cada pata se apoya en un punto del piso y no resbala.
import { Group, Mesh, BufferGeometry, BufferAttribute, PlaneGeometry, ShaderMaterial, MeshBasicMaterial, Matrix4, Vector3, Vector4, Quaternion, Euler, DoubleSide } from 'three';

const V = (x, y, z) => new Vector3(x, y, z), suave = t => t * t * (3 - 2 * t), acotar = (n, a, b) => Math.min(b, Math.max(a, n)), mezcla = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2, PASO = .57, APOYO = .64, VEL = .25;
const PIEL = 'attribute vec4 h, p4; uniform mat4 hu[28]; mat4 piel(){ return hu[int(h.x + .5)] * p4.x + hu[int(h.y + .5)] * p4.y + hu[int(h.z + .5)] * p4.z + hu[int(h.w + .5)] * p4.w; }';
export async function criar({ url, TONO, SOMBRA, uniformes, luzEn, mancha, hondoLados = DoubleSide }) {
  const crudo = await (await fetch(url)).arrayBuffer(), largo = new Uint32Array(crudo, 0, 1)[0], C = JSON.parse(new TextDecoder().decode(new Uint8Array(crudo, 4, largo))), base = 4 + largo;
  const g = new BufferGeometry(), pone = (n, k, T, d, norma) => g.setAttribute(n, new BufferAttribute(new T(crudo, base + C[k][0], C[k][1]), d, norma));
  pone('position', 'p', Float32Array, 3); pone('normal', 'n', Int8Array, 3, true); pone('h', 'h', Uint8Array, 4); pone('p4', 'w', Uint8Array, 4, true); g.setIndex(new BufferAttribute(new Uint16Array(crudo, base + C.i[0], C.i[1]), 1));
  const N = Object.fromEntries(C.huesos.map((h, i) => [h[0], i])), P0 = C.huesos.map(h => V(...h[2])), hu = C.huesos.map(() => new Matrix4());
  const luz = [new Vector4(), new Vector4(), new Vector4()], cara = { parpado: { value: 0 }, mirada: { value: new Vector3() } };
  const comunes = { ...uniformes, hu: { value: hu }, r4: { value: luz[0] }, g4: { value: luz[1] }, b4: { value: luz[2] }, ...cara };
  const todo = new Group();
  const FRAG = `varying vec3 n, w, o; uniform vec4 r4, g4, b4; uniform vec3 aLuz, kSol, kLam, focos[3], mirada; uniform float fuerza[3], conSol, parpado; ${TONO} ${SOMBRA}
    float az(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
    float ru(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(az(i), az(i + vec3(1,0,0)), f.x), mix(az(i + vec3(0,1,0)), az(i + vec3(1,1,0)), f.x), f.y), mix(mix(az(i + vec3(0,0,1)), az(i + vec3(1,0,1)), f.x), mix(az(i + vec3(0,1,1)), az(i + vec3(1,1,1)), f.x), f.y), f.z); }
    void main(){
      // Tinta casi negra, con un azul que solo se nota en las orillas, como pintado a pincel.
      vec3 N = normalize(n), V = normalize(cameraPosition - w); float trazo = ru(vec3(o.x * 150., o.y * 34., o.z * 60.)) * .6 + ru(vec3(o.x * 330., o.y * 60., o.z * 120.)) * .4;
      N = normalize(N + (trazo - .5) * .5 * vec3(1., .2, .6)); vec3 a = vec3(.0050, .0050, .0120) * (.35 + 1.3 * trazo), emi = vec3(0.);
      // Los ojos: redondos y separados, un anillo claro alrededor de una pupila enorme.
      vec2 e = vec2(abs(o.x) - .0465, o.y - .238); float la = sign(o.x), rad = length(e * vec2(1.06, 1.)), aa = fwidth(rad) + .0002, frente = step(.15, o.z);
      float ojo = frente * smoothstep(.0172 + aa, .0172 - aa, rad), abierto = smoothstep(-aa, aa, mix(.024, -.0215, parpado) - e.y - e.x * e.x * 9.);
      if (ojo > 0.) {
        vec2 q = e - vec2(mirada.x * la, mirada.y) * .003; float rp = length(q), pupila = smoothstep(.0128 * mirada.z + aa * 1.5, .0128 * mirada.z - aa * 1.5, rp);
        vec3 iris = mix(vec3(.13, .26, .24), vec3(.50, .66, .54), smoothstep(.012, -.014, e.y + e.x * .5)) * smoothstep(.0180, .0150, rad); vec3 oj = mix(iris, mix(vec3(.002, .003, .010), vec3(.02, .07, .09), smoothstep(-.002, -.014, q.y)), pupila);
        float luzOjo = clamp(dot(vec3(r4.x, g4.x, b4.x), vec3(.45)) + .22, .24, 1.), chispa = .8 * smoothstep(.0034 + aa, .0034 - aa, length(e - vec2(.0036 * la, .0056)));
        a = mix(a, vec3(.003), ojo * abierto); emi = (oj * .42 + vec3(.85) * chispa) * luzOjo * abierto * ojo;
      }
      vec4 q4 = vec4(1., N); vec3 lu = max(vec3(dot(r4, q4), dot(g4, q4), dot(b4, q4)), 0.) * mix(.6, 1., smoothstep(-.6, .4, N.y));
      float f = pow(1. - max(0., dot(N, V)), 2.2), piel_ = 1. - ojo * abierto; vec3 orilla = vec3(.55, .66, 1.25);
      vec3 x = a * lu / 3.14159 + ((lu * .02 + .006) * f + lu * .0011) * orilla * smoothstep(.3, .75, trazo) * 1.6 * piel_ + emi;
      for (int i = 0; i < 3; i++) { vec3 d = focos[i] - w; float l2 = dot(d, d); d /= sqrt(l2); vec3 H = normalize(d + V); x += kLam * vec3(1., .74, .5) * min(6., fuerza[i] / l2) * smoothstep(.3, .75, d.y) * (max(0., dot(N, d)) * a / 3.14159 + .0016 * pow(max(0., dot(N, H)), 5.) * smoothstep(.4, .8, trazo) * piel_); }
      if (conSol > 0.) { vec4 z = aSol * vec4(w + normalize(n) * .02, 1.); vec3 s3 = z.xyz * .5 + .5, H = normalize(aLuz + V); float s = tapa(fija, s3, .004); x += kSol * s * step(0., dot(N, aLuz)) * (dot(N, aLuz) * a / 3.14159 + .0016 * pow(max(0., dot(N, H)), 5.) * smoothstep(.4, .8, trazo) * piel_); }
      gl_FragColor = vec4(tono(x), 1.);
    }`;
  const piel = new Mesh(g, new ShaderMaterial({ uniforms: comunes, vertexShader: `${PIEL} varying vec3 n, w, o; void main(){ o = position; mat4 b = piel(); vec4 p = modelMatrix * (b * vec4(position, 1.)); w = p.xyz; n = normalize(mat3(modelMatrix) * (mat3(b) * normal)); gl_Position = projectionMatrix * viewMatrix * p; }`, fragmentShader: FRAG }));
  piel.frustumCulled = false; todo.add(piel);
  // Bigotes, pegados a la cabeza.
  const pegado = (geo, frag, hueso) => { const m = new Mesh(geo, new ShaderMaterial({ side: DoubleSide, uniforms: { ...comunes, hm: { value: hu[hueso] } }, vertexShader: 'uniform mat4 hm; varying vec3 n, w; void main(){ vec4 p = modelMatrix * (hm * vec4(position, 1.)); w = p.xyz; n = normalize(mat3(modelMatrix) * mat3(hm) * normal); gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `varying vec3 n, w; uniform vec4 r4, g4, b4; uniform vec3 kLam, kSol, aLuz, focos[3]; uniform float fuerza[3]; ${TONO} void main(){ vec3 N = normalize(n), V = normalize(cameraPosition - w); vec4 q = vec4(1., N); vec3 e = max(vec3(dot(r4, q), dot(g4, q), dot(b4, q)), 0.), x; ${frag} gl_FragColor = vec4(tono(x), 1.); }` })); m.frustumCulled = false; todo.add(m); return m; };
  const bv = [], bi = [];
  for (const s of [-1, 1]) for (let j = 0; j < 2; j++) {
    const a = V(s * .066, .212 - j * .009, .183), b = V(s * .128, .219 - j * .022, .176 - j * .004), m = a.clone().lerp(b, .55).add(V(0, .008, .012)); let k0 = bv.length / 3;
    for (let t = 0; t <= 8; t++) { const u = t / 8, p = a.clone().multiplyScalar((1 - u) ** 2).addScaledVector(m, 2 * u * (1 - u)).addScaledVector(b, u * u), an = .00055 * (1 - u * .8); bv.push(p.x, p.y + an, p.z, p.x, p.y - an, p.z); if (t) bi.push(k0 + t * 2 - 2, k0 + t * 2 - 1, k0 + t * 2, k0 + t * 2, k0 + t * 2 - 1, k0 + t * 2 + 1); }
  }
  const bg = new BufferGeometry(); bg.setAttribute('position', new BufferAttribute(new Float32Array(bv), 3)); bg.setAttribute('normal', new BufferAttribute(new Float32Array(bv.map((_, i) => i % 3 === 2 ? 1 : 0)), 3)); bg.setIndex(bi);
  pegado(bg, 'x = e * .035 + kLam * .006;', N.cabeza);
  // Sombra: la suya en el sol y una mancha suave donde se apoya.
  const eco = new Mesh(g, new ShaderMaterial({ side: hondoLados, uniforms: { hu: { value: hu } }, vertexShader: `${PIEL} void main(){ gl_Position = projectionMatrix * modelViewMatrix * (piel() * vec4(position, 1.)); }`, fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' })); eco.frustumCulled = false;
  const mM = new MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), plano = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), manchas = new Group();
  const mancha5 = Array.from({ length: 5 }, () => { const m = new Mesh(plano, mM); m.renderOrder = 1; manchas.add(m); return m; });

  /* ---------- la postura ---------- */
  // Todo se mezcla: sentado (0 a 1), agachado, estirado en el aire, la mirada, y una pata que se alarga.
  const S = { p: V(0, 0, 0), rumbo: 0, fase: 0, anda: 0, sienta: 0, agacha: 0, vuela: 0, cabeceo: 0, giraCabeza: 0, ladea: 0, zarpa: 0, meta: V(0, 0, 0), cola: 0, cuelga: 0, piso: 0, t: 0, parpado: 0, oreja: 0, sube: 0 };
  const q1 = new Quaternion(), e1 = new Euler(), uno = V(1, 1, 1), W = P0.map(p => ({ p: p.clone(), q: new Quaternion() }));
  const pon = (n, p, q, gordo = 1) => { const i = N[n]; W[i].p.copy(p); W[i].q.copy(q); hu[i].compose(p, q, gordo.isVector3 ? gordo : uno.setScalar(gordo)).multiply(new Matrix4().makeTranslation(-P0[i].x, -P0[i].y, -P0[i].z)); };
  const giro = (x, y = 0, z = 0) => new Quaternion().setFromEuler(e1.set(x, y, z, 'YXZ'));
  const hijo = (de, n) => { const a = N[de], b = N[n]; return P0[b].clone().sub(P0[a]).applyQuaternion(W[a].q).add(W[a].p); };
  function pata(pre, de, meta, codo, pisa) {
    const A = hijo(de, pre + '1'), i = N[pre + '1'], a0 = P0[i], b0 = P0[i + 1], c0 = P0[i + 2], d = meta.clone().sub(A), estira = Math.max(1, d.length() / (b0.distanceTo(a0) + c0.distanceTo(b0)) * 1.002), l1 = b0.distanceTo(a0) * estira, l2 = c0.distanceTo(b0) * estira, largo_ = V(1, estira, 1), L = acotar(d.length(), Math.abs(l1 - l2) + .004, (l1 + l2) * .999); d.normalize();
    const lado = codo.clone().addScaledVector(d, -codo.dot(d)).normalize(), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), K = A.clone().addScaledVector(d, x).addScaledVector(lado, h), F = A.clone().addScaledVector(d, L);
    pon(pre + '1', A, new Quaternion().setFromUnitVectors(b0.clone().sub(a0).normalize(), K.clone().sub(A).normalize()), largo_);
    pon(pre + '2', K, new Quaternion().setFromUnitVectors(c0.clone().sub(b0).normalize(), F.clone().sub(K).normalize()), largo_); pon(pre + '3', F, giro(pisa)); return F;
  }
  const PATAS = [['tI', .0], ['dI', .25], ['tD', .5], ['dD', .75]];
  function posar() {
    const s = suave(S.sienta), an = S.anda * (1 - s), f = S.fase, t = S.t, resp = Math.sin(t * 2.1) * .0014, ag = S.agacha, vu = S.vuela;
    const b = Math.sin(f * TAU * 2) * .0032 * an, vaiven = Math.sin(f * TAU) * .0055 * an;
    const inc = -(s * 1.02) + S.sube, alto = mezcla(.15, .079, s) - ag * .045 + b + vu * .012;
    const Qc = giro(inc * 1.02, vaiven * 7, Math.sin(f * TAU) * .045 * an), Qr = giro(inc, 0, 0), Qp = giro(inc * .94 - vu * .08, -vaiven * 7, -Math.sin(f * TAU) * .035 * an);
    const pel = V(vaiven, alto, mezcla(-.075, -.05, s)); pon('cadera', pel, Qc, 1 + .46 * s);
    const r = P0[N.raiz].clone().sub(P0[N.cadera]).applyQuaternion(Qr).add(pel); pon('raiz', r, Qr, 1 + .3 * s);
    const pe = P0[N.pecho].clone().sub(P0[N.raiz]).multiplyScalar(1 + vu * .22 + s * .12).applyQuaternion(Qr).add(r); pe.x -= vaiven * 1.6; pe.y += resp; pon('pecho', pe, Qp, 1 + .1 * s);
    const cu = giro(inc * .42 + S.cabeceo * .4, S.giraCabeza * .42, 0); pon('cuello', hijo('pecho', 'cuello'), cu);
    const ca = giro(S.cabeceo + Math.sin(f * TAU * 2 + .6) * .022 * an, S.giraCabeza, S.ladea); pon('cabeza', hijo('cuello', 'cabeza'), ca);
    pon('oreI', hijo('cabeza', 'oreI'), ca.clone().multiply(giro(-S.agacha * .15, 0, -Math.max(0, S.oreja) * .5))); pon('oreD', hijo('cabeza', 'oreD'), ca.clone().multiply(giro(-S.agacha * .15, 0, Math.max(0, -S.oreja) * .5)));
    const largo = VEL * PASO * APOYO;
    PATAS.forEach(([pre, des], i) => {
      const delante = pre[0] === 'd', k = N[pre + '3'], u = ((f + des) % 1 + 1) % 1, c = P0[k].clone(), en = u < APOYO, v = en ? u / APOYO : (u - APOYO) / (1 - APOYO), ade = en ? .5 - v : -.5 + suave(v);
      c.z += an * ade * largo + (delante ? .012 : .008) * an; c.y += en ? 0 : Math.sin(Math.PI * v) * .026 * an; c.x *= mezcla(1, .82, an); let pisa = en ? Math.max(0, v - .72) * 1.5 * an : (Math.sin(Math.PI * v) * .75 * (1 - v)) * an;
      const sen = delante ? V(Math.sign(c.x) * .0165, .018, .05) : V(Math.sign(c.x) * .046, .018, .022); c.lerp(sen, s); 
      if (vu) c.lerp(delante ? V(c.x, .105, .17) : V(c.x, .055, -.19), vu * .9), pisa += vu * (delante ? .5 : 1.1);
      if (pre === 'dD' && S.zarpa > 0) { c.lerp(S.meta, S.zarpa); pisa -= S.zarpa * .7; }
      const F = pata(pre, delante ? 'pecho' : 'cadera', c, delante ? V(0, .1, -1) : V(Math.sign(c.x) * .05, mezcla(.25, 1, s), mezcla(1, -.35, s)), pisa), m = mancha5[i]; m.position.set(F.x, .0032, F.z + .01); m.scale.setScalar(.075 * acotar(1.15 - (F.y - .018) * 14, .01, 1.2));
    });
    // La cola: en alto y con una curva que viaja; en el piso rodea las patas; en la ventana cuelga.
    let p = hijo('cadera', 'c1'); const cu_ = suave(S.cuelga) * s; let giroCola = new Quaternion(); // cada tramo gira a partir del anterior, para que la piel no se tuerza
    for (let i = 0; i < 9; i++) {
      const u = i / 8, o = Math.sin(t * 1.7 - u * 3) * (.08 + u * .3) * (.55 + S.cola);
      const e = .3 + 1.45 * u - an * .1 + ag * .25 - vu * 1.1 * u, alza = V(o, Math.sin(e), -Math.cos(e)).normalize();
      const g = .15 + 2.75 * suave(u * .85 + .08) + (u > .5 ? o * .5 : 0), roza = V(Math.sin(g), i < 2 ? -.75 : u > .85 ? .25 + Math.max(0, o) * 1.6 : 0, -Math.cos(g)).normalize();
      const c = -1.5 * suave(Math.min(1, u / .3)) + 1.5 * suave(acotar((u - .62) / .38, 0, 1)), cae = V(o * .8 + .75 * suave(acotar((u - .45) / .55, 0, 1)), Math.sin(c), -Math.cos(c) * (u > .4 ? .25 : 1)).normalize();
      const dir = alza.lerp(roza.lerp(cae, cu_).normalize(), s).normalize(), er = .3 + 1.45 * u;
      pon('c' + (i + 1), p, giroCola = new Quaternion().setFromUnitVectors(V(0, Math.sin(er), -Math.cos(er)).applyQuaternion(giroCola), dir).multiply(giroCola)); p = p.clone().addScaledVector(dir, .034); if (s > 0 && cu_ < .02) p.y = Math.max(p.y, .026 * s);
    }
    const M = mancha5[4]; M.position.set(0, .003, mezcla(0, -.02, s)); M.scale.set(mezcla(.2, .27, s), 1, mezcla(.38, .3, s)); 
    todo.position.copy(S.p); todo.rotation.y = S.rumbo; eco.position.copy(S.p); eco.rotation.y = S.rumbo; eco.updateMatrixWorld(); manchas.position.set(S.p.x, S.piso, S.p.z); manchas.rotation.y = S.rumbo; const aire = acotar(1 - (S.p.y - S.piso) * 3, 0, 1); mM.opacity = .85 * aire;
    cara.parpado.value = S.parpado; cara.mirada.value.z = S.pupila ?? 1;
    const c = luzEn(V(S.p.x, S.p.y + .15, S.p.z)); for (let i = 0; i < 3; i++) luz[i].set(c[i * 4], c[i * 4 + 1], c[i * 4 + 2], c[i * 4 + 3]);
  }
  return { S, posar, todo, eco, manchas, cara, VEL, PASO, cabeza: () => W[N.cabeza].p.clone().applyAxisAngle(V(0, 1, 0), S.rumbo).add(S.p) };
}

/**
 * Lo que hace el gato, por su cuenta: pasea entre las cosas, toca un daruma, se sube a la ventana, descansa. Descansar no gasta: solo se dibuja lo que se mueve.
 * `sala`: { ocupado: [[x, z, r]], darumas(): [{ x, y, z, h, d }], toque(d, dx, dz), camara, ventana: { x, z, y, libre() } }
 */
export function vida(gato, sala, { quieto = false, azar = Math.random } = {}) {
  const { S, VEL, PASO } = gato, PISO = 0, AN = -2.35, CELDA = .09, NX = 53, NZ = 40, Z0 = -1.15, celda = (x, z) => [Math.round((x - AN) / CELDA), Math.round((z - Z0) / CELDA)], sitio = (i, j) => [AN + i * CELDA, Z0 + j * CELDA];
  let plan = null, reposo = 4, mira = null, parpadeo = 2, pestana = 0, cola = 0, ultimo = '', hace = 0;
  const estorbos = () => [...sala.ocupado, ...sala.darumas().filter(o => o.y < .25).map(o => [o.x, o.z, o.h * .43])];
  const libre = (x, z, l, r = .115) => x > AN && x < 2.4 && z > Z0 && z < 2.3 && l.every(o => o.length === 4 ? Math.abs(x - o[0]) > o[2] + r * .8 || Math.abs(z - o[1]) > o[3] + r * .8 : Math.hypot(x - o[0], z - o[1]) > o[2] + r);
  /** El camino más corto sin pisar nada, ya redondeado. */
  function camino(x1, z1) {
    const l = estorbos(), [a, b] = celda(S.p.x, S.p.z), [c, d] = celda(x1, z1), id = (i, j) => j * NX + i, costo = new Float32Array(NX * NZ).fill(Infinity), de = new Int32Array(NX * NZ).fill(-1), ver = [[0, a, b]]; if (a < 0 || b < 0 || a >= NX || b >= NZ) return null; costo[id(a, b)] = 0;
    while (ver.length) {
      let m = 0; for (let i = 1; i < ver.length; i++) if (ver[i][0] < ver[m][0]) m = i; const [, i, j] = ver.splice(m, 1)[0]; if (i === c && j === d) break;
      for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) { const p = i + u, q = j + v; if ((!u && !v) || p < 0 || q < 0 || p >= NX || q >= NZ) continue; const [x, z] = sitio(p, q); if (!libre(x, z, l) && !(p === c && q === d) && Math.hypot(p - a, q - b) > 1.5) continue; const k = costo[id(i, j)] + Math.hypot(u, v); if (k < costo[id(p, q)] - 1e-4) { costo[id(p, q)] = k; de[id(p, q)] = id(i, j); ver.push([k + Math.hypot(p - c, q - d), p, q]); } }
    }
    if (de[id(c, d)] < 0) return null;
    let P = [[x1, z1]]; for (let k = de[id(c, d)]; k >= 0 && k !== id(a, b); k = de[k]) P.push(sitio(k % NX, Math.floor(k / NX))); P.push([S.p.x, S.p.z]); P.reverse();
    const recto = (p, q) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .04); for (let i = 1; i < n; i++) if (!libre(mezcla(p[0], q[0], i / n), mezcla(p[1], q[1], i / n), l) && i > 3) return false; return true; };
    const R = [P[0]]; for (let i = 0; i < P.length - 1;) { let j = P.length - 1; while (j > i + 1 && !recto(P[i], P[j])) j--; R.push(P[j]); i = j; } return R;
  }
  const gira = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
  const acerca = (a, b, k) => a + (b - a) * k;
  /* Cada acción avanza con dt y dice si ya terminó. */
  const ir = (x, z, rumbo) => { let P = null, i = 1; return dt => {
    if (!P) { P = camino(x, z); if (!P) return 'no'; }
    const [px, pz] = P[i], dx = px - S.p.x, dz = pz - S.p.z, l = Math.hypot(dx, dz), ult = i === P.length - 1; if (l < (ult ? .015 : .11)) { if (!ult) { i++; return false; } }
    if (ult && l < .015) { S.anda = acerca(S.anda, 0, 1 - Math.exp(-dt * 9)); if (rumbo != null) { const g = gira(S.rumbo, rumbo); if (Math.abs(g) > .06) { S.anda = Math.max(S.anda, .55); S.rumbo += Math.sign(g) * Math.min(Math.abs(g), dt * 2.1); S.fase += dt / PASO * .8; return false; } } return S.anda < .03 && !(S.anda = 0); }
    const g = gira(S.rumbo, Math.atan2(dx, dz)), v = VEL * acotar(1.1 - Math.abs(g) * 1.1, .0, 1) * (ult ? acotar(l / .09, .25, 1) : 1); S.anda = acerca(S.anda, 1, 1 - Math.exp(-dt * 7)); S.rumbo += Math.sign(g) * Math.min(Math.abs(g), dt * 2.4);
    S.p.x += Math.sin(S.rumbo) * v * dt; S.p.z += Math.cos(S.rumbo) * v * dt; if (l < .1) { S.p.x += dx / l * v * dt * .5; S.p.z += dz / l * v * dt * .5; } S.fase += dt / PASO * Math.max(.75, v / VEL); return false; }; };
  const sentar = (si, d = .75) => { let t = 0, a = null; return dt => { a ??= S.sienta; t = Math.min(1, t + dt / d); S.sienta = mezcla(a, si ? 1 : 0, t); return t === 1; }; };
  const espera = s => { let t = 0; return dt => (t += dt) >= s; };
  const mirar = m => () => { mira = m; return true; };
  const salto = (x, y, z, rumbo) => { let t = 0, a = null; const dura = .52; return dt => {
    a ??= { p: S.p.clone(), r: S.rumbo }; t += dt;
    if (t < .34) { S.agacha = suave(Math.min(1, t / .3)); S.sube = 0; S.rumbo = a.r + gira(a.r, rumbo) * suave(t / .34); return false; }
    const u = Math.min(1, (t - .34) / dura), alto = Math.max(a.p.y, y) + .13; S.agacha = Math.max(0, 1 - u * 5); S.vuela = Math.sin(Math.PI * Math.min(1, u * 1.02)) ** .8; if (!(S.vuela > 0)) S.vuela = 0;
    S.p.x = mezcla(a.p.x, x, u); S.p.z = mezcla(a.p.z, z, u); const c = 2 * alto - (a.p.y + y) / 2; S.p.y = (1 - u) ** 2 * a.p.y + 2 * u * (1 - u) * c + u * u * y; S.sube = (y > a.p.y ? -.75 : -.25) * Math.cos(Math.PI * u) * Math.sin(Math.PI * Math.min(1, u + .12)); S.piso = u > .55 ? y : a.p.y;
    if (u < 1) return false; S.vuela = S.sube = 0; S.p.y = S.piso = y; const w = t - .34 - dura; S.agacha = Math.sin(Math.PI * Math.min(1, w / .26)) * .7; return w >= .26 && !(S.agacha = 0); }; };
  /** Dos toquecitos con la pata. */
  const tocar = d => { let t = 0, dado = 0; return dt => {
    t += dt; const b = d.d.b.position, dx = b.x - S.p.x, dz = b.z - S.p.z, l = Math.hypot(dx, dz), c = Math.cos(-S.rumbo), s = Math.sin(-S.rumbo), lx = dx * c + dz * s, lz = -dx * s + dz * c, u = t % .62, ex = t > 1.24 ? 0 : u < .3 ? suave(u / .3) : 1 - suave((u - .3) / .32), llega = Math.min(.172, l - d.h * .36);
    S.meta.set(lx / l * llega, Math.min(.16, b.y + d.h * .42), lz / l * llega); S.zarpa = ex; S.ladea = Math.sin(Math.min(1, t / 1.24) * Math.PI) * .16; if (u > .24 && dado <= Math.floor(t / .62) && t < 1.24) { dado++; sala.toque(d.d, dx / l, dz / l); } return t > 1.5 && !(S.zarpa = 0); }; };
  const alzar = () => { S.sienta = Math.min(S.sienta, 1); return S.sienta > 0 ? [sentar(false, .6)] : []; };
  const bajar = () => S.p.y > .1 ? [...alzar(), mirar(null), salto(sala.ventana.x + .5, 0, sala.ventana.z + .12, Math.PI / 2)] : alzar();
  const haciaMi = () => Math.atan2(sala.camara.position.x - S.p.x, sala.camara.position.z - S.p.z);
  const planes = {
    daruma() {
      const l = estorbos(), op = []; for (const d of sala.darumas().filter(o => o.y < .2 && o.h < .2 && !o.d.preso)) for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r = d.h * .43 + .165, x = d.x + Math.sin(a) * r, z = d.z + Math.cos(a) * r; if (libre(x, z, l.filter(o => Math.hypot(o[0] - d.x, o[1] - d.z) > .01), .1) && z < 1.6) op.push([d, x, z, Math.atan2(d.x - x, d.z - z), Math.abs(Math.sin(a)) * .5 - Math.cos(a) * .6 + azar() * .8 - Math.hypot(x - S.p.x, z - S.p.z) * .35 - (Math.abs(x) > .85 ? 1.2 : 0) - (z < -.1 ? .8 : 0)]); }
      if (!op.length) return null; const [d, x, z, r] = op.sort((a, b) => b[4] - a[4])[0]; return [...bajar(), mirar(null), ir(x, z, r), sentar(true), mirar(() => d.d.b.position), espera(.7), tocar(d), espera(1.6), mirar('yo'), espera(1.8), mirar(null)];
    },
    ventana() { if (!sala.ventana.libre()) return null; const v = sala.ventana; if (S.p.y > .1) return null; return [...alzar(), mirar(null), ir(v.x + .5, v.z, -Math.PI / 2), mirar(null), espera(.35), salto(v.x, v.y, v.z, -Math.PI / 2), girar(-1.2), sentar(true), espera(2.2), mirar('yo'), espera(3.6), mirar(null)]; },
    paseo() { const l = estorbos(); for (let i = 0; i < 40; i++) { const x = mezcla(-.95, 1.1, azar()), z = mezcla(-.1, 1.1, azar()); if (libre(x, z, l, .15) && Math.hypot(x - S.p.x, z - S.p.z) > .7) return [...bajar(), mirar(null), ir(x, z, Math.atan2(sala.camara.position.x - x, sala.camara.position.z - z) + mezcla(-.5, .5, azar())), sentar(true), mirar('yo'), espera(1.6), mirar(null)]; } return null; },
  };
  const girar = r => dt => { const g = gira(S.rumbo, r); S.anda = Math.abs(g) > .05 ? .5 : 0; S.fase += dt / PASO; S.rumbo += Math.sign(g) * Math.min(Math.abs(g), dt * 2.4); return Math.abs(g) < .05; };
  function empezar(n) { const p = planes[n]?.(); if (!p) return false; plan = p; ultimo = n; return true; }
  function elegir() { const o = ['daruma', 'ventana', 'paseo'].filter(n => n !== ultimo).sort(() => azar() - .5); for (const n of o) if (empezar(n)) return; reposo = 8; }
  /** Un paso de tiempo. Devuelve si hay algo que dibujar. */
  function paso(dt) {
    let vivo = false; S.t += dt; hace += dt;
    if (plan) { vivo = true; const r = plan[0]?.(dt); if (r === 'no') { plan = null; reposo = 3; S.anda = 0; } else if (r) plan.shift(); if (plan && !plan.length) { plan = null; reposo = mezcla(25, 55, azar()); } }
    else { reposo -= dt; if (reposo <= 0) { elegir(); vivo = true; } }
    // La mirada: a un punto, a quien está viendo, o al frente.
    let gy = 0, gx = 0; const m = mira === 'yo' ? sala.camara.position : mira?.();
    if (m) { const c = gato.cabeza(), dx = m.x - c.x, dz = m.z - c.z; gy = acotar(gira(S.rumbo, Math.atan2(dx, dz)), S.sienta > .8 ? -1.72 : -1, S.sienta > .8 ? 1.72 : 1); gx = acotar(-Math.atan2(m.y - c.y, Math.hypot(dx, dz)), -.5, .55); }
    const k = 1 - Math.exp(-dt * 5.5), y0 = S.giraCabeza, x0 = S.cabeceo; S.giraCabeza = acerca(S.giraCabeza, gy, k); S.cabeceo = acerca(S.cabeceo, gx, k); if (!S.zarpa) S.ladea = acerca(S.ladea, mira === 'yo' && S.sienta > .8 ? (gy < 0 ? -.62 : .62) : 0, k * .7); S.cuelga = acerca(S.cuelga, S.p.y > .1 && S.sienta > .4 && S.piso > .1 ? 1 : 0, k * .6); if (Math.abs(S.giraCabeza - y0) + Math.abs(S.cabeceo - x0) > .0006 || Math.abs(S.cuelga - Math.round(S.cuelga)) > .01) vivo = true;
    parpadeo -= dt; if (parpadeo < 0) { pestana = .26; parpadeo = mezcla(2.6, 6.5, azar()); if (azar() < .4) S.oreja = azar() < .5 ? 1 : -1; if (azar() < .6) cola = 1.6; }
    if (pestana > 0) { pestana -= dt; vivo = true; } const cierra = pestana > 0 ? Math.sin(Math.PI * (1 - pestana / .26)) : 0; S.parpado = cierra; S.oreja = pestana > 0 ? S.oreja : 0;
    // Quieto, la cola solo se mueve de a ratos.
    cola = Math.max(0, cola - dt); if (!plan) { if (cola > 0) { vivo = true; S.cola = 1.1 * Math.sin(Math.PI * cola / 1.6); } else { S.cola = 0; S.t -= dt; } } else S.cola = acerca(S.cola, .3, k);
    return vivo;
  }
  if (quieto) { S.sienta = 1; plan = null; }
  return { paso: quieto ? () => false : paso, empezar, ocupada: () => !!plan, atender() { if (plan && S.p.y !== S.piso) return; if (!plan) { plan = [mirar('yo'), S.sienta < 1 ? sentar(true, .5) : espera(.1), espera(2.4), mirar(null)]; cola = 1.6; } }, despiertaEn: () => plan ? 0 : Math.max(.05, Math.min(reposo, parpadeo)) };
}
