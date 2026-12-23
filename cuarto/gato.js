// El gato del Taller. Camina con pasos de verdad: cada pata se apoya en un punto del piso y no resbala.
import { Group, Mesh, BufferGeometry, BufferAttribute, SphereGeometry, PlaneGeometry, ShaderMaterial, MeshBasicMaterial, Matrix4, Vector3, Vector4, Quaternion, Euler, DoubleSide } from 'three';

const V = (x, y, z) => new Vector3(x, y, z), suave = t => t * t * (3 - 2 * t), acotar = (n, a, b) => Math.min(b, Math.max(a, n)), mezcla = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2, PASO = .57, APOYO = .64, VEL = .25;
const PIEL = 'attribute vec4 h, p4; uniform mat4 hu[24]; mat4 piel(){ return hu[int(h.x + .5)] * p4.x + hu[int(h.y + .5)] * p4.y + hu[int(h.z + .5)] * p4.z + hu[int(h.w + .5)] * p4.w; }';
// El pañuelo: una banda en el cuello y una punta sobre el pecho. Está pintado sobre la piel, un poco levantado.
const PANUELO = `float panuelo(vec3 o){ vec3 q = o - vec3(0., .186, .088); float a = dot(q, normalize(vec3(0., .72, .69))), lejos = length(q - normalize(vec3(0., .72, .69)) * a);
    float banda = smoothstep(.0145, .0125, abs(a)) * step(lejos, .07);
    float y = .178 - o.y, punta = smoothstep(.0, .0025, .052 - y * .86 - abs(o.x)) * step(0., y) * step(.082, o.z) * step(o.y, .186) * step(a, .0);
    return max(banda, punta); }`;

export async function criar({ url, TONO, SOMBRA, uniformes, luzEn, mancha, hondoLados = DoubleSide }) {
  const crudo = await (await fetch(url)).arrayBuffer(), largo = new Uint32Array(crudo, 0, 1)[0], C = JSON.parse(new TextDecoder().decode(new Uint8Array(crudo, 4, largo))), base = 4 + largo;
  const g = new BufferGeometry(), pone = (n, k, T, d, norma) => g.setAttribute(n, new BufferAttribute(new T(crudo, base + C[k][0], C[k][1]), d, norma));
  pone('position', 'p', Float32Array, 3); pone('normal', 'n', Int8Array, 3, true); pone('h', 'h', Uint8Array, 4); pone('p4', 'w', Uint8Array, 4, true); g.setIndex(new BufferAttribute(new Uint16Array(crudo, base + C.i[0], C.i[1]), 1));
  const N = Object.fromEntries(C.huesos.map((h, i) => [h[0], i])), P0 = C.huesos.map(h => V(...h[2])), hu = C.huesos.map(() => new Matrix4());
  const luz = [new Vector4(), new Vector4(), new Vector4()], cara = { parpado: { value: .36 }, mirada: { value: new Vector3() } };
  const comunes = { ...uniformes, hu: { value: hu }, r4: { value: luz[0] }, g4: { value: luz[1] }, b4: { value: luz[2] }, ...cara };
  const todo = new Group(), CAPAS = 6;
  const FRAG = `varying vec3 n, w, o; uniform vec4 r4, g4, b4; uniform vec3 aLuz, kSol, kLam, focos[3], mirada; uniform float fuerza[3], conSol, k, parpado; ${TONO} ${SOMBRA} ${PANUELO}
    float az(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
    float ru(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(az(i), az(i + vec3(1,0,0)), f.x), mix(az(i + vec3(0,1,0)), az(i + vec3(1,1,0)), f.x), f.y), mix(mix(az(i + vec3(0,0,1)), az(i + vec3(1,0,1)), f.x), mix(az(i + vec3(0,1,1)), az(i + vec3(1,1,1)), f.x), f.y), f.z); }
    void main(){
      vec3 N = normalize(n), V = normalize(cameraPosition - w), pro = vec3(0.), a, emi = vec3(0.); float lustre = .0, brillo = 18., pf = 1.;
      float frente = step(.155, o.z) * step(.2, o.y);
      // Los ojos: almendras grandes con el párpado de arriba a medio caer. De ahí sale la actitud.
      vec2 e = vec2(abs(o.x) - .0335, o.y - .2455); float la = sign(o.x); e = mat2(.966, .259, -.259, .966) * e;
      float ojo = 1. - length(vec2(e.x / .0215, e.y / .0195)), aa = fwidth(ojo) + .02, dentro = frente * smoothstep(0., aa, ojo);
      float tapa_ = e.y - mix(.0195, -.0215, parpado) - e.x * mix(.1, .3, parpado), abierto = smoothstep(.0009, -.0009, tapa_);
      float dp = panuelo(o), tela = smoothstep(.45, .55, dp);
      if (k > 0. && (dentro > .3 || tela > .5)) discard;
      float pelo = ru(o * vec3(900., 900., 420.)); if (k > 0. && pelo < .2 + k * .62) discard;
      a = mix(vec3(.0075, .0072, .0085), vec3(.0145, .0137, .0162), k); lustre = .0075;
      // Nariz, boca y el rosado de las orejas.
      float na = frente * smoothstep(.0085, .0065, length(vec2(o.x, (o.y - .2195) * 1.35 + abs(o.x) * .45))) * step(.19, o.z); a = mix(a, vec3(.16, .07, .075), na); lustre = mix(lustre, .05, na);
      float bo = frente * step(.186, o.z) * step(o.y, .2135) * smoothstep(.0012, .0005, abs(o.y - .2055 - pow(abs(abs(o.x) - .0095) / .0095, 2.) * .0045)) * step(abs(o.x), .019); a = mix(a, vec3(.0015), bo);
      vec2 or = vec2(abs(o.x) - .0575 , o.y - .3); float ore = smoothstep(.0, .006, .017 * (1. - (o.y - .285) / .062) - abs(or.x)) * step(.283, o.y) * step(.0, n.z + .4) * step(.1135, o.z); a = mix(a, vec3(.075, .034, .036), ore * .75);
      if (tela > .5) {
        // Rojo de daruma, con puntos dorados y un filete.
        vec2 c = vec2(atan(o.x, o.z - .06) * .075, o.y) / .0125; c.x += .5 * mod(floor(c.y), 2.); vec2 cc = fract(c) - .5; float punto = smoothstep(.2, .14, length(cc)), filo = smoothstep(.82, .7, dp);
        a = mix(vec3(.42, .017, .014), vec3(.62, .33, .06), max(punto, filo)); a *= .8 + .4 * ru(o * vec3(500.)); lustre = .012; brillo = 8.; pf = .4;
      }
      if (dentro > 0.) {
        vec2 q = e - vec2(mirada.x * la * .0055, mirada.y * .005); float r = length(q / vec2(.0205, .0195));
        float pupila = smoothstep(.0, .0016, abs(q.x) * (1. + q.y * q.y * 2600.) - .0052 * mirada.z);
        vec3 iris = mix(vec3(.95, .62, .05), vec3(.42, .62, .08), smoothstep(.15, .95, r)) * (1.05 - .55 * smoothstep(.72, 1., r)); iris *= .86 + .22 * ru(vec3(atan(q.y, q.x) * 9., r * 3., 1.));
        vec3 oj = mix(vec3(.002), iris, pupila) * smoothstep(0., .22, ojo) * mix(.45, 1., smoothstep(.0, -.007, tapa_));
        a = mix(a, mix(vec3(.004), oj, abierto), dentro); emi = oj * .055 * abierto * dentro; pf = mix(pf, .0, dentro); lustre = mix(lustre, .004, dentro);
        float chispa = smoothstep(.0044, .0031, length(e - vec2(-.0065 * la, .0062 - parpado * .0115))) + .5 * smoothstep(.0022, .0013, length(e - vec2(.0065 * la, -.0075))); emi += vec3(.62) * chispa * abierto * dentro * clamp(dot(vec3(r4.x, g4.x, b4.x), vec3(.5)) + .25, .2, 1.);
      }
      N = normalize(N + (vec3(ru(o * 330.), ru(o * 330. + 9.), ru(o * 330. + 21.)) - .5) * .45 * pf);
      vec4 q4 = vec4(1., N); vec3 lu = max(vec3(dot(r4, q4), dot(g4, q4), dot(b4, q4)), 0.) * mix(.6, 1., smoothstep(-.6, .4, N.y)); float f = pow(1. - max(0., dot(N, V)), 2.6); vec3 x = a * lu / 3.14159 + lu * f * .02 * pf + emi;
      for (int i = 0; i < 3; i++) { vec3 d = focos[i] - w; float l2 = dot(d, d); d /= sqrt(l2); vec3 H = normalize(d + V); x += kLam * vec3(1., .72, .44) * min(6., fuerza[i] / l2) * smoothstep(.3, .75, d.y) * (max(0., dot(N, d)) * a / 3.14159 + lustre * pow(max(0., dot(N, H)), brillo)); }
      if (conSol > 0.) { vec4 z = aSol * vec4(w + normalize(n) * .02, 1.); vec3 s3 = z.xyz * .5 + .5, H = normalize(aLuz + V); float s = tapa(fija, s3, .004); x += kSol * s * (max(0., dot(N, aLuz)) * a / 3.14159 + lustre * 1.1 * pow(max(0., dot(N, H)), brillo) * step(0., dot(N, aLuz))); }
      gl_FragColor = vec4(tono(x), 1.);
    }`;
  for (let i = 0; i < CAPAS; i++) {
    const m = new Mesh(g, new ShaderMaterial({ uniforms: { ...comunes, k: { value: i / (CAPAS - 1) } },
      vertexShader: `${PIEL} ${PANUELO} uniform float k; varying vec3 n, w, o; void main(){ o = position; mat4 b = piel(); vec3 l = position + normal * (.0036 * k + .0042 * panuelo(position)) + vec3(0., -.0016, -.003) * k * k; vec4 p = modelMatrix * (b * vec4(l, 1.)); w = p.xyz; n = normalize(mat3(modelMatrix) * (mat3(b) * normal)); gl_Position = projectionMatrix * viewMatrix * p; }`, fragmentShader: FRAG }));
    m.frustumCulled = false; todo.add(m);
  }
  // Bigotes y cascabel, pegados a su hueso.
  const pegado = (geo, frag, hueso) => { const m = new Mesh(geo, new ShaderMaterial({ side: DoubleSide, uniforms: { ...comunes, hm: { value: hu[hueso] } }, vertexShader: 'uniform mat4 hm; varying vec3 n, w; void main(){ vec4 p = modelMatrix * (hm * vec4(position, 1.)); w = p.xyz; n = normalize(mat3(modelMatrix) * mat3(hm) * normal); gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `varying vec3 n, w; uniform vec4 r4, g4, b4; uniform vec3 kLam, kSol, aLuz, focos[3]; uniform float fuerza[3]; ${TONO} void main(){ vec3 N = normalize(n), V = normalize(cameraPosition - w); vec4 q = vec4(1., N); vec3 e = max(vec3(dot(r4, q), dot(g4, q), dot(b4, q)), 0.), x; ${frag} gl_FragColor = vec4(tono(x), 1.); }` })); m.frustumCulled = false; todo.add(m); return m; };
  const bv = [], bi = [];
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) {
    const a = V(s * .018, .2115 - j * .004, .194), b = V(s * .088, .222 - j * .016, .176 - j * .004), m = a.clone().lerp(b, .55).add(V(0, .008, .012)); let k0 = bv.length / 3;
    for (let t = 0; t <= 8; t++) { const u = t / 8, p = a.clone().multiplyScalar((1 - u) ** 2).addScaledVector(m, 2 * u * (1 - u)).addScaledVector(b, u * u), an = .00055 * (1 - u * .8); bv.push(p.x, p.y + an, p.z, p.x, p.y - an, p.z); if (t) bi.push(k0 + t * 2 - 2, k0 + t * 2 - 1, k0 + t * 2, k0 + t * 2, k0 + t * 2 - 1, k0 + t * 2 + 1); }
  }
  const bg = new BufferGeometry(); bg.setAttribute('position', new BufferAttribute(new Float32Array(bv), 3)); bg.setAttribute('normal', new BufferAttribute(new Float32Array(bv.map((_, i) => i % 3 === 2 ? 1 : 0)), 3)); bg.setIndex(bi);
  pegado(bg, 'x = e * .11 + kLam * .035;', N.cabeza);
  pegado(new SphereGeometry(.0115, 20, 14).translate(0, .163, .142), `vec3 R = reflect(-V, N); vec4 qr = vec4(1., R); vec3 er = max(vec3(dot(r4, qr), dot(g4, qr), dot(b4, qr)), 0.); x = vec3(.75, .42, .1) * (er * .3 + e * .08); for (int i = 0; i < 3; i++) { vec3 d = focos[i] - w; float l2 = dot(d, d); d /= sqrt(l2); x += kLam * vec3(1., .6, .2) * min(6., fuerza[i] / l2) * (.25 * pow(max(0., dot(R, d)), 24.) + .05 * max(0., dot(N, d))); }`, N.pecho);
  // Sombra: la suya en el sol y una mancha suave donde se apoya.
  const eco = new Mesh(g, new ShaderMaterial({ side: hondoLados, uniforms: { hu: { value: hu } }, vertexShader: `${PIEL} void main(){ gl_Position = projectionMatrix * modelViewMatrix * (piel() * vec4(position, 1.)); }`, fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' })); eco.frustumCulled = false;
  const mM = new MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), plano = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), manchas = new Group();
  const mancha5 = Array.from({ length: 5 }, () => { const m = new Mesh(plano, mM); m.renderOrder = 1; manchas.add(m); return m; });

  /* ---------- la postura ---------- */
  // Todo se mezcla: sentado (0 a 1), agachado, estirado en el aire, la mirada, y una pata que se alarga.
  const S = { p: V(0, 0, 0), rumbo: 0, fase: 0, anda: 0, sienta: 0, agacha: 0, vuela: 0, cabeceo: 0, giraCabeza: 0, ladea: 0, zarpa: 0, meta: V(0, 0, 0), cola: 0, piso: 0, t: 0, parpado: .36, oreja: 0, sube: 0 };
  const q1 = new Quaternion(), e1 = new Euler(), uno = V(1, 1, 1), W = P0.map(p => ({ p: p.clone(), q: new Quaternion() }));
  const pon = (n, p, q) => { const i = N[n]; W[i].p.copy(p); W[i].q.copy(q); hu[i].compose(p, q, uno).multiply(new Matrix4().makeTranslation(-P0[i].x, -P0[i].y, -P0[i].z)); };
  const giro = (x, y = 0, z = 0) => new Quaternion().setFromEuler(e1.set(x, y, z, 'YXZ'));
  const hijo = (de, n) => { const a = N[de], b = N[n]; return P0[b].clone().sub(P0[a]).applyQuaternion(W[a].q).add(W[a].p); };
  function pata(pre, de, meta, codo, pisa) {
    const A = hijo(de, pre + '1'), i = N[pre + '1'], a0 = P0[i], b0 = P0[i + 1], c0 = P0[i + 2], l1 = b0.distanceTo(a0), l2 = c0.distanceTo(b0), d = meta.clone().sub(A), L = acotar(d.length(), Math.abs(l1 - l2) + .004, (l1 + l2) * .999); d.normalize();
    const lado = codo.clone().addScaledVector(d, -codo.dot(d)).normalize(), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), K = A.clone().addScaledVector(d, x).addScaledVector(lado, h), F = A.clone().addScaledVector(d, L);
    pon(pre + '1', A, new Quaternion().setFromUnitVectors(b0.clone().sub(a0).normalize(), K.clone().sub(A).normalize()));
    pon(pre + '2', K, new Quaternion().setFromUnitVectors(c0.clone().sub(b0).normalize(), F.clone().sub(K).normalize())); pon(pre + '3', F, giro(pisa)); return F;
  }
  const PATAS = [['tI', .0], ['dI', .25], ['tD', .5], ['dD', .75]];
  function posar() {
    const s = suave(S.sienta), an = S.anda * (1 - s), f = S.fase, t = S.t, resp = Math.sin(t * 2.1) * .0014, ag = S.agacha, vu = S.vuela;
    const b = Math.sin(f * TAU * 2) * .0032 * an, vaiven = Math.sin(f * TAU) * .0055 * an;
    const inc = -(s * .93) + S.sube, alto = mezcla(.15, .064, s) - ag * .045 + b + vu * .012;
    const Qc = giro(inc * 1.02, vaiven * 7, Math.sin(f * TAU) * .045 * an), Qr = giro(inc, 0, 0), Qp = giro(inc * .94 - vu * .08, -vaiven * 7, -Math.sin(f * TAU) * .035 * an);
    const pel = V(vaiven, alto, mezcla(-.075, -.05, s)); pon('cadera', pel, Qc);
    const r = P0[N.raiz].clone().sub(P0[N.cadera]).applyQuaternion(Qr).add(pel); pon('raiz', r, Qr);
    const pe = P0[N.pecho].clone().sub(P0[N.raiz]).multiplyScalar(1 + vu * .22).applyQuaternion(Qr).add(r); pe.x -= vaiven * 1.6; pe.y += resp; pon('pecho', pe, Qp);
    const cu = giro(inc * .42 + S.cabeceo * .4, S.giraCabeza * .42, 0); pon('cuello', hijo('pecho', 'cuello'), cu);
    const ca = giro(S.cabeceo + Math.sin(f * TAU * 2 + .6) * .022 * an, S.giraCabeza, S.ladea); pon('cabeza', hijo('cuello', 'cabeza'), ca);
    pon('oreI', hijo('cabeza', 'oreI'), ca.clone().multiply(giro(-S.agacha * .15, 0, -Math.max(0, S.oreja) * .5))); pon('oreD', hijo('cabeza', 'oreD'), ca.clone().multiply(giro(-S.agacha * .15, 0, Math.max(0, -S.oreja) * .5)));
    const largo = VEL * PASO * APOYO;
    PATAS.forEach(([pre, des], i) => {
      const delante = pre[0] === 'd', k = N[pre + '3'], u = ((f + des) % 1 + 1) % 1, c = P0[k].clone(), en = u < APOYO, v = en ? u / APOYO : (u - APOYO) / (1 - APOYO), ade = en ? .5 - v : -.5 + suave(v);
      c.z += an * ade * largo + (delante ? .012 : .008) * an; c.y += en ? 0 : Math.sin(Math.PI * v) * .026 * an; c.x *= mezcla(1, .82, an); let pisa = en ? Math.max(0, v - .72) * 1.5 * an : (Math.sin(Math.PI * v) * .75 * (1 - v)) * an;
      const sen = delante ? V(Math.sign(c.x) * .024, .018, .052) : V(Math.sign(c.x) * .062, .018, .012); c.lerp(sen, s); 
      if (vu) c.lerp(delante ? V(c.x, .105, .17) : V(c.x, .055, -.19), vu * .9), pisa += vu * (delante ? .5 : 1.1);
      if (pre === 'dD' && S.zarpa > 0) { c.lerp(S.meta, S.zarpa); pisa -= S.zarpa * .7; }
      const F = pata(pre, delante ? 'pecho' : 'cadera', c, delante ? V(0, .1, -1) : V(Math.sign(c.x) * mezcla(.05, .75, s), .25, 1), pisa), m = mancha5[i]; m.position.set(F.x, .0032, F.z + .01); m.scale.setScalar(.075 * acotar(1.15 - (F.y - .018) * 14, .01, 1.2));
    });
    // La cola: en alto y con una curva que viaja; al sentarse rodea las patas.
    let p = hijo('cadera', 'c1'); const par = s; let rz = 0;
    for (let i = 1; i <= 5; i++) {
      const o = Math.sin(t * 1.7 - i * .75) * (.05 + i * .035) * (.55 + S.cola), pieza = 'c' + i;
      const deP = giro(-(an * .12 * (i < 4 ? 1 : -.8)) + ag * .1 - vu * .32 * i * .5, o * .5, o), deS = giro([-.35, -.05, .35, .5, .35][i - 1] - .1, [.35, 1.05, 1.75, 2.35, 2.8][i - 1] + .1 * o, 0), q = (i === 1 ? W[N.cadera].q.clone() : new Quaternion()).slerp(new Quaternion(), i === 1 ? par : 1).multiply(deP);
      if (par > 0) { const dir0 = P0[Math.min(N[pieza] + 1, P0.length - 1)].clone().sub(P0[N[pieza]]); if (i === 5) dir0.set(0, 1, .2); dir0.normalize(); const an_ = [.1, 1.15, 1.95, 2.5, 2.95][i - 1] + (i > 3 ? o * .9 : 0), des = V(Math.sin(an_), i === 1 ? -.55 : (i === 5 ? .12 + Math.max(0, o) * 1.3 : 0), -Math.cos(an_)).normalize(); q.slerp(new Quaternion().setFromUnitVectors(dir0, des), par); }
      pon(pieza, p, q); if (i < 5) { p = hijo(pieza, 'c' + (i + 1)); if (par > 0) p.y = Math.max(p.y, .0165); }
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
    ventana() { if (!sala.ventana.libre()) return null; const v = sala.ventana; if (S.p.y > .1) return null; return [...alzar(), mirar(null), ir(v.x + .5, v.z, -Math.PI / 2), mirar(null), espera(.35), salto(v.x, v.y, v.z, -Math.PI / 2), girar(-2.5), sentar(true), espera(3), mirar('yo'), espera(2), mirar(null)]; },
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
    if (m) { const c = gato.cabeza(), dx = m.x - c.x, dz = m.z - c.z; gy = acotar(gira(S.rumbo, Math.atan2(dx, dz)), -1.05, 1.05); gx = acotar(-Math.atan2(m.y - c.y, Math.hypot(dx, dz)), -.5, .55); }
    const k = 1 - Math.exp(-dt * 5.5), y0 = S.giraCabeza, x0 = S.cabeceo; S.giraCabeza = acerca(S.giraCabeza, gy, k); S.cabeceo = acerca(S.cabeceo, gx, k); S.ladea = plan ? S.ladea : acerca(S.ladea, 0, k); if (Math.abs(S.giraCabeza - y0) + Math.abs(S.cabeceo - x0) > .0006) vivo = true;
    parpadeo -= dt; if (parpadeo < 0) { pestana = .26; parpadeo = mezcla(2.6, 6.5, azar()); if (azar() < .4) S.oreja = azar() < .5 ? 1 : -1; if (azar() < .6) cola = 1.6; }
    if (pestana > 0) { pestana -= dt; vivo = true; } const cierra = pestana > 0 ? Math.sin(Math.PI * (1 - pestana / .26)) : 0; S.parpado = mezcla(plan && mira && mira !== 'yo' ? .2 : .38, 1, cierra); S.oreja = pestana > 0 ? S.oreja : 0;
    // Quieto, la cola solo se mueve de a ratos.
    cola = Math.max(0, cola - dt); if (!plan) { if (cola > 0) { vivo = true; S.cola = 1.1 * Math.sin(Math.PI * cola / 1.6); } else { S.cola = 0; S.t -= dt; } } else S.cola = acerca(S.cola, .3, k);
    return vivo;
  }
  if (quieto) { S.sienta = 1; plan = null; }
  return { paso: quieto ? () => false : paso, empezar, ocupada: () => !!plan, atender() { if (plan && S.p.y !== S.piso) return; if (!plan) { plan = [mirar('yo'), S.sienta < 1 ? sentar(true, .5) : espera(.1), espera(2.4), mirar(null)]; cola = 1.6; } }, despiertaEn: () => plan ? 0 : Math.max(.05, Math.min(reposo, parpadeo)) };
}
