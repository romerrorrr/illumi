// El gato del Taller. Camina con pasos de verdad: cada pata se apoya en un punto del piso y no resbala.
import { Group, Mesh, BufferGeometry, BufferAttribute, PlaneGeometry, SphereGeometry, ShaderMaterial, MeshBasicMaterial, Matrix4, Vector3, Vector4, Quaternion, Euler, DoubleSide } from 'three';

const V = (x, y, z) => new Vector3(x, y, z), suave = t => t * t * (3 - 2 * t), acotar = (n, a, b) => Math.min(b, Math.max(a, n)), mezcla = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2, PASO = .57, APOYO = .64, VEL = .25;
const PIEL = 'attribute vec4 h, p4; uniform mat4 hu[28]; mat4 piel(){ return hu[int(h.x + .5)] * p4.x + hu[int(h.y + .5)] * p4.y + hu[int(h.z + .5)] * p4.z + hu[int(h.w + .5)] * p4.w; }';
export async function criar({ url, TONO, SOMBRA, uniformes, luzEn, mancha, hondoLados = DoubleSide }) {
  const crudo = await (await fetch(url)).arrayBuffer(), largo = new Uint32Array(crudo, 0, 1)[0], C = JSON.parse(new TextDecoder().decode(new Uint8Array(crudo, 4, largo))), base = 4 + largo;
  const g = new BufferGeometry(), pone = (n, k, T, d, norma) => g.setAttribute(n, new BufferAttribute(new T(crudo, base + C[k][0], C[k][1]), d, norma));
  pone('position', 'p', Int16Array, 3, true); pone('normal', 'n', Int8Array, 3, true); pone('h', 'h', Uint8Array, 4); pone('p4', 'w', Uint8Array, 4, true); pone('extra', 'e', Uint8Array, 4, true); g.setIndex(new BufferAttribute(new Uint16Array(crudo, base + C.i[0], C.i[1]), 1));
  const N = Object.fromEntries(C.huesos.map((h, i) => [h[0], i])), P0 = C.huesos.map(h => V(...h[2])), hu = C.huesos.map(() => new Matrix4());
  const luz = [new Vector4(), new Vector4(), new Vector4()], cara = { parpado: { value: 0 }, mirada: { value: new Vector3(0, 0, 1) }, piso: { value: 0 } };
  const comunes = { ...uniformes, hu: { value: hu }, r4: { value: luz[0] }, g4: { value: luz[1] }, b4: { value: luz[2] }, ...cara };
  const todo = new Group();
  // El pelaje: negro satinado y liso. El volumen sale de la luz del cuarto, de sus reflejos muy suaves y de los rincones oscuros.
  const PELO = `uniform vec4 r4, g4, b4; uniform vec3 aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], conSol, rango, piso; uniform sampler2D ambiente; ${TONO} ${SOMBRA}
    vec3 mira(vec3 d, float l){ vec3 c = textureLod(ambiente, vec2(atan(d.x, -d.z) / 6.28318 + .5, asin(clamp(d.y, -1., 1.)) / 3.14159 + .5), l).rgb; return c * c * rango; }
    vec3 pelo(vec3 N, vec3 V, vec3 w, vec3 a, float claro){
      claro *= mix(.45, 1., smoothstep(0., .16, w.y - piso + .05 * N.y)); vec4 q = vec4(1., N); vec3 e = max(vec3(dot(r4, q), dot(g4, q), dot(b4, q)), 0.) * claro;
      float nv = max(0., dot(N, V)), f = pow(1. - nv, 3.) * smoothstep(.1, .6, claro); vec3 R = reflect(-V, N), x = a * e / 3.14159;
      x += (mira(R, 5.2) * (.010 + .045 * f) + mira(N, 6.2) * vec3(.85, .94, 1.2) * (.006 + .14 * f)) * claro;
      for (int i = 0; i < 3; i++) { vec3 d = focos[i] - w; float l2 = dot(d, d); d /= sqrt(l2); vec3 H = normalize(d + V); x += kLam * vec3(1., .74, .5) * min(6., fuerza[i] / l2) * smoothstep(.3, .75, d.y) * claro * (max(0., dot(N, d)) * a / 3.14159 * 1.1 + .009 * pow(max(0., dot(N, H)), 6.) + .009 * f * max(0., .35 + dot(N, d))); }
      if (conSol > 0.) { vec4 z = aSol * vec4(w + N * .018, 1.); vec3 s3 = z.xyz * .5 + .5, H = normalize(aLuz + V); float nl = max(0., dot(N, aLuz)), s = nl > 0. ? tapa(fija, s3, .004) * mix(.25, 1., tapa(viva, s3, .008)) : 0.; x += kSol * s * nl * (a / 3.14159 + .007 * pow(max(0., dot(N, H)), 7.) + .012 * f); }
      return x + vec3(.0030, .0040, .0068) * f * claro; // un filo de luz fría, para que de noche no se pierda la silueta
    }`;
  const TINTA = 'vec3(.0125, .0123, .0160)';
  const piel = new Mesh(g, new ShaderMaterial({ uniforms: comunes, vertexShader: `${PIEL} attribute vec4 extra; varying vec3 n, w; varying vec4 x4; void main(){ x4 = extra; mat4 b = piel(); vec4 p = modelMatrix * (b * vec4(position * .5, 1.)); w = p.xyz; n = normalize(mat3(modelMatrix) * (mat3(b) * normal)); gl_Position = projectionMatrix * viewMatrix * p; }`,
    fragmentShader: `varying vec3 n, w; varying vec4 x4; ${PELO} void main(){ vec3 a = mix(mix(${TINTA}, vec3(.075, .040, .045), x4.y * .8), vec3(.13, .062, .068), x4.z); gl_FragColor = vec4(tono(pelo(normalize(n), normalize(cameraPosition - w), w, a, mix(.12, 1., x4.x) * (1. - .97 * smoothstep(.1, .75, x4.w)))), 1.); }` }));
  piel.frustumCulled = false; todo.add(piel);
  // Los ojos: dos bolas de vidrio metidas en la cara. El iris y la pupila están hundidos detrás de la córnea, y el párpado es piel que baja sobre la bola.
  const J = C.ojo;
  for (const s of [1, -1]) {
    const eje = V(J.n[0] * s, J.n[1], J.n[2]).normalize(), lado = V(0, 1, 0).cross(eje).normalize(), marco = new Matrix4().makeBasis(lado, eje.clone().cross(lado), eje).setPosition(J.c[0] * s, J.c[1], J.c[2]);
    const ojo = new Mesh(new SphereGeometry(1, 36, 20, 0, TAU, 0, 1.05).rotateX(Math.PI / 2), new ShaderMaterial({ uniforms: { ...comunes, hm: { value: hu[N.cabeza] }, marco: { value: marco }, la: { value: s } },
      vertexShader: `uniform mat4 hm, marco; varying vec3 q, w, vo; varying mat3 giro; void main(){ q = position; mat4 M = modelMatrix * hm * marco; vec4 p = M * vec4(position * ${J.r.toFixed(4)}, 1.); w = p.xyz; giro = mat3(M); vo = transpose(giro) * (cameraPosition - w); gl_Position = projectionMatrix * viewMatrix * p; }`,
      fragmentShader: `varying vec3 q, w, vo; varying mat3 giro; uniform vec3 mirada; uniform float parpado, la; ${PELO}
        void main(){
          vec3 Q = normalize(q), N = normalize(giro * Q), V = normalize(cameraPosition - w); float aa = fwidth(Q.y) + .002;
          float tapa_ = mix(.70, -.50, parpado) - Q.x * Q.x * .45 + Q.x * la * -.06, borde = smoothstep(-aa, aa, Q.y - tapa_), abajo = -.70 + parpado * .2 + Q.x * Q.x * .35; borde = max(borde, smoothstep(aa, -aa, Q.y - abajo));
          // La vista entra por la córnea, se dobla y llega al iris, que está más adentro.
          vec3 d = refract(-normalize(vo), Q, .75), g = vec3(mirada.xy, 0.); vec3 h = Q + d * ((.70 - Q.z) / min(-.15, d.z)); vec2 c = h.xy - mirada.xy * .22; float rad = length(c), ba = fwidth(rad) + .004;
          float pupila = smoothstep(.475 * mirada.z + ba, .475 * mirada.z - ba * 1.5, rad), anillo = smoothstep(.36, .56, rad), fuera = smoothstep(.60, .67, rad);
          vec3 l3 = vec3(dot(r4, vec4(1., 0., .5, 0.)), dot(g4, vec4(1., 0., .5, 0.)), dot(b4, vec4(1., 0., .5, 0.))); float lz = clamp(dot(max(l3, 0.), vec3(.3)), .34, 1.1);
          float hebra = .93 + .07 * sin(atan(c.y, c.x) * 34.) * anillo, cau = .55 + .75 * smoothstep(.35, -.55, c.y + c.x * .25);
          vec3 iris = mix(vec3(.10, .23, .21), vec3(.36, .52, .40), anillo) * hebra * cau; vec3 o = mix(iris, vec3(.002, .004, .006) + vec3(.012, .05, .06) * smoothstep(-.02, -.42, c.y), pupila); o = mix(o, vec3(.004), fuera) * lz * .62;
          o *= mix(.22, 1., smoothstep(0., .42, tapa_ - Q.y));
          vec3 R = reflect(-V, N); float nv = max(0., dot(N, V)), fr = .03 + .97 * pow(1. - nv, 5.); o += mira(R, 2.2) * min(fr, .3) * .8 * smoothstep(.64, .52, length(Q.xy));
          vec3 q2 = Q - vec3(0., 0., 1.); float bri = smoothstep(.115, .085, length((Q.xy - vec2(-.17, .22)) * vec2(1., .86))) + .30 * smoothstep(.06, .035, length(Q.xy - vec2(.2, -.2))); o += vec3(.95, .98, 1.) * bri * lz * .85 * smoothstep(-.02, .06, tapa_ - Q.y);
          vec3 x = borde < 1. ? o : vec3(0.); if (borde > 0.) x = mix(x, pelo(N, V, w, ${TINTA}, .8), borde);
          gl_FragColor = vec4(tono(x), 1.);
        }` }));
    ojo.frustumCulled = false; todo.add(ojo);
  }
  // Bigotes, pegados a la cabeza.
  const pegado = (geo, frag, hueso) => { const m = new Mesh(geo, new ShaderMaterial({ side: DoubleSide, uniforms: { ...comunes, hm: { value: hu[hueso] } }, vertexShader: 'uniform mat4 hm; varying vec3 n, w; void main(){ vec4 p = modelMatrix * (hm * vec4(position, 1.)); w = p.xyz; n = normalize(mat3(modelMatrix) * mat3(hm) * normal); gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `varying vec3 n, w; uniform vec4 r4, g4, b4; uniform vec3 kLam; ${TONO} void main(){ vec4 q = vec4(1., normalize(n)); vec3 e = max(vec3(dot(r4, q), dot(g4, q), dot(b4, q)), 0.), x; ${frag} gl_FragColor = vec4(tono(x), 1.); }` })); m.frustumCulled = false; todo.add(m); return m; };
  const bv = [], bi = [];
  for (const s of [-1, 1]) for (let j = 0; j < 3; j++) {
    const a = V(s * .020, .2145 - j * .0045, .211 - j * .001), b = V(s * (.108 - j * .006), .226 - j * .017, .182 - j * .004), m = a.clone().lerp(b, .5).add(V(0, .007, .014)); let k0 = bv.length / 3;
    for (let t = 0; t <= 8; t++) { const u = t / 8, p = a.clone().multiplyScalar((1 - u) ** 2).addScaledVector(m, 2 * u * (1 - u)).addScaledVector(b, u * u), an = .00042 * (1 - u * .85); bv.push(p.x, p.y + an, p.z, p.x, p.y - an, p.z); if (t) bi.push(k0 + t * 2 - 2, k0 + t * 2 - 1, k0 + t * 2, k0 + t * 2, k0 + t * 2 - 1, k0 + t * 2 + 1); }
  }
  const bg = new BufferGeometry(); bg.setAttribute('position', new BufferAttribute(new Float32Array(bv), 3)); bg.setAttribute('normal', new BufferAttribute(new Float32Array(bv.map((_, i) => i % 3 === 2 ? 1 : 0)), 3)); bg.setIndex(bi);
  pegado(bg, 'x = e * .05 + kLam * .006;', N.cabeza);
  // Sombra: la suya en el sol y una mancha suave donde se apoya.
  const eco = new Mesh(g, new ShaderMaterial({ side: hondoLados, uniforms: { hu: { value: hu } }, vertexShader: `${PIEL} void main(){ gl_Position = projectionMatrix * modelViewMatrix * (piel() * vec4(position * .5, 1.)); }`, fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }' })); eco.frustumCulled = false;
  const mM = new MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), plano = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), manchas = new Group();
  const mancha5 = Array.from({ length: 5 }, () => { const m = new Mesh(plano, mM); m.renderOrder = 1; manchas.add(m); return m; });

  /* ---------- la postura ---------- */
  // Todo se mezcla: sentado (0 a 1), agachado, estirado, la mirada, una pata que se alarga. `dt` es el tiempo que falta aplicarle a la cola, que se mueve con inercia.
  const S = { p: V(0, 0, 0), rumbo: 0, fase: 0, anda: 0, zanca: 1, gira: 0, curva: 0, sienta: 0, agacha: 0, vuela: 0, cabeceo: 0, giraCabeza: 0, ladea: 0, zarpa: 0, meta: V(0, 0, 0), cola: 0, cuelga: 0, piso: 0, t: 0, aire: 0, dt: 0, parpado: .1, ojoX: 0, ojoY: 0, orejaI: 0, orejaD: 0, sube: 0, estira: 0, menea: 0, hunde: 0 };
  const e1 = new Euler(), uno = V(1, 1, 1), ARRIBA = V(0, 1, 0), W = P0.map(p => ({ p: p.clone(), q: new Quaternion() })), dirCola = Array.from({ length: 9 }, () => null), velCola = Array.from({ length: 9 }, () => V(0, 0, 0));
  const pon = (n, p, q, gordo = 1) => { const i = N[n]; W[i].p.copy(p); W[i].q.copy(q); hu[i].compose(p, q, gordo.isVector3 ? gordo : uno.setScalar(gordo)).multiply(new Matrix4().makeTranslation(-P0[i].x, -P0[i].y, -P0[i].z)); };
  const giro = (x, y = 0, z = 0) => new Quaternion().setFromEuler(e1.set(x, y, z, 'YXZ'));
  const hijo = (de, n) => { const a = N[de], b = N[n]; return P0[b].clone().sub(P0[a]).applyQuaternion(W[a].q).add(W[a].p); };
  function pata(pre, de, meta, codo, pisa, tuerce) {
    const A = hijo(de, pre + '1'), i = N[pre + '1'], a0 = P0[i], b0 = P0[i + 1], c0 = P0[i + 2], d = meta.clone().sub(A), estira = Math.max(1, d.length() / (b0.distanceTo(a0) + c0.distanceTo(b0)) * 1.002), l1 = b0.distanceTo(a0) * estira, l2 = c0.distanceTo(b0) * estira, largo_ = V(1, estira, 1), L = acotar(d.length(), Math.abs(l1 - l2) + .004, (l1 + l2) * .999); d.normalize();
    const lado = codo.clone().addScaledVector(d, -codo.dot(d)).normalize(), x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), K = A.clone().addScaledVector(d, x).addScaledVector(lado, h), F = A.clone().addScaledVector(d, L);
    pon(pre + '1', A, new Quaternion().setFromUnitVectors(b0.clone().sub(a0).normalize(), K.clone().sub(A).normalize()), largo_);
    pon(pre + '2', K, new Quaternion().setFromUnitVectors(c0.clone().sub(b0).normalize(), F.clone().sub(K).normalize()), largo_); pon(pre + '3', F, giro(pisa, tuerce)); return F;
  }
  const PATAS = [['tI', .0], ['dI', .25], ['tD', .5], ['dD', .75]];
  function posar() {
    const s = suave(S.sienta), an = S.anda * (1 - s), f = S.fase, t = S.t, ag = S.agacha, vu = S.vuela, es = suave(S.estira), dt = Math.min(.1, S.dt); S.dt = 0;
    // Respirar: el pecho y la panza se llenan, y los hombros suben un poco.
    const resp = Math.sin(S.aire * 1.9), aire = .5 + .5 * resp, tw = S.giraCabeza * s;
    const bC = Math.sin(f * TAU * 2) * .0042 * an, bP = Math.sin(f * TAU * 2 + 1.9) * .0050 * an, vaiven = Math.sin(f * TAU) * an, cu = S.curva;
    const alto = mezcla(.15, .076, s) - ag * .05 + bC + vu * .012 - S.hunde * .02 + es * .012;
    // La espalda es una curva, no una tabla: la cadera se sienta, el lomo se redondea y el pecho queda más derecho.
    const Qc = giro(-s * 1.26 + S.sube + ag * .10 + es * .16, vaiven * .10 - cu * .55 + S.menea * .10 + tw * .03, Math.sin(f * TAU) * .075 * an + S.menea * .05), Qr = giro(-s * 1.0 + S.sube + es * .44 + ag * .05 + vu * .05, tw * .12, 0), Qp = giro(-s * .74 + S.sube * .9 - vu * .1 + es * .26 - ag * .08 - bP * 4, -vaiven * .11 + cu * .6 + tw * .30, -Math.sin(f * TAU + .5) * .06 * an);
    const pel = V(vaiven * .0065 + S.menea * .006, alto, mezcla(-.075, -.046, s) - ag * .008 - es * .02); pon('cadera', pel, Qc, 1 + .42 * s + S.hunde * .04);
    const r = P0[N.raiz].clone().sub(P0[N.cadera]).applyQuaternion(Qr).add(pel); r.y -= S.hunde * .006; pon('raiz', r, Qr, uno.clone().multiplyScalar(1 + .27 * s).add(V(.022 * aire, .012 * aire, 0)));
    const pe = P0[N.pecho].clone().sub(P0[N.raiz]).multiplyScalar(1 + vu * .22 + s * .12 + es * .12).applyQuaternion(Qr).add(r); pe.x -= vaiven * .008; pe.y += bP + resp * .0011 - S.hunde * .010; pon('pecho', pe, Qp, uno.clone().multiplyScalar(1 + .1 * s).add(V(.02 * aire, .012 * aire, .012 * aire)));
    const cue = giro(-s * .34 + S.cabeceo * .4 + es * .1, S.giraCabeza * .55 + cu * .5, S.ladea * .4); pon('cuello', hijo('pecho', 'cuello'), cue);
    const ca = giro(S.cabeceo + Math.sin(f * TAU * 2 + 2.4) * .030 * an + ag * .06, S.giraCabeza, S.ladea + vaiven * .015); pon('cabeza', hijo('cuello', 'cabeza'), ca);
    pon('oreI', hijo('cabeza', 'oreI'), ca.clone().multiply(giro(-ag * .12 - Math.abs(S.orejaI) * .15, S.orejaI * .5, -Math.abs(S.orejaI) * .28))); pon('oreD', hijo('cabeza', 'oreD'), ca.clone().multiply(giro(-ag * .12 - Math.abs(S.orejaD) * .15, -S.orejaD * .5, Math.abs(S.orejaD) * .28)));
    const largo = VEL * PASO * APOYO * S.zanca;
    PATAS.forEach(([pre, des], i) => {
      const delante = pre[0] === 'd', k = N[pre + '3'], u = ((f + des) % 1 + 1) % 1, c = P0[k].clone(), en = u < APOYO, v = en ? u / APOYO : (u - APOYO) / (1 - APOYO), ade = en ? .5 - v : -.5 + suave(v), vuelta = Math.sin(Math.PI * Math.min(1, v * 1.08)) ** 1.3;
      // Al avanzar la pata se recoge, la muñeca cuelga y al final se abre para apoyar.
      c.z += an * ade * largo + (delante ? .012 : .008) * an; c.x *= mezcla(1, .72, an); if (an > .001) c.applyAxisAngle(ARRIBA, an * ade * S.gira); c.y += en ? 0 : vuelta * (delante ? .036 : .029) * an; let pisa = en ? Math.max(0, v - .7) * 2.1 * an : (Math.sin(Math.PI * Math.min(1, v * 1.25)) * (delante ? 1.05 : .8) - .22 * Math.sin(Math.PI * v) * v) * an;
      const sen = delante ? V(Math.sign(c.x) * .0175, .018, .054) : V(Math.sign(c.x) * .05, .018, .026); c.lerp(sen, s);
      // Al sentarse o pararse cada pata se acomoda con un pasito, no se arrastra.
      if (S.sienta > 0 && S.sienta < 1) c.y += Math.max(0, Math.sin(Math.PI * acotar((S.sienta - (.12 + .16 * i)) / .4, 0, 1))) * .014;
      c.z += es * (delante ? .062 : -.012); if (S.menea && !delante) c.y += Math.max(0, S.menea * Math.sign(c.x)) * .004;
      if (vu) c.lerp(delante ? V(c.x, .105, .17) : V(c.x, .055, -.19), vu * .9), pisa += vu * (delante ? .5 : 1.1);
      if (pre === 'dD' && S.zarpa > 0) { c.lerp(S.meta, S.zarpa); pisa -= S.zarpa * (S.lame ? -.9 : .7); }
      const F = pata(pre, delante ? 'pecho' : 'cadera', c, delante ? V(0, .1, -1) : V(Math.sign(c.x) * .05, mezcla(.25, 1, s), mezcla(1, -.35, s)), pisa, delante ? 0 : Math.sign(c.x) * .25 * s), m = mancha5[i]; m.position.set(F.x, .0032, F.z + .01); m.scale.setScalar(.085 * acotar(1.15 - (F.y - .018) * 14, .01, 1.2));
    });
    // La cola: cada tramo persigue una dirección con inercia, más floja hacia la punta. Por eso se queda atrás en las vueltas y sigue meciéndose al parar.
    let p = hijo('cadera', 'c1'), giroCola = new Quaternion(); const cu_ = suave(S.cuelga) * s, inv = -S.rumbo;
    for (let i = 0; i < 9; i++) {
      const u = i / 8, o = Math.sin(t * 1.5 - u * 2.6) * (.10 + u * .42) * (.35 + S.cola), pu = Math.sin(t * 2.3 - u * 3.4) * u * u * S.cola * .5;
      const e = .3 + 1.35 * u - an * .1 + ag * .1 - vu * 1.1 * u + .5 * Math.max(0, u - .6), alza = V(o + S.menea * .3 * u, Math.sin(e), -Math.cos(e) + Math.max(0, u - .7) * .8).normalize();
      const g_ = .15 + 2.6 * suave(u * .85 + .08) + (u > .4 ? o * .7 : 0), roza = V(Math.sin(g_), i < 2 ? -.75 : u > .7 ? .12 + Math.max(0, pu) * 1.4 : 0, -Math.cos(g_)).normalize();
      // En la ventana sale por la orilla hacia el cuarto (+x) y cae.
      const c = suave(acotar((u - .18) / .3, 0, 1)), gancho = suave(acotar((u - .6) / .4, 0, 1)), cae = V(mezcla(.9, .10 + .75 * gancho, c), mezcla(-.12, -1 + gancho * .75, c), .5 * o * (1 + u) - .35 * (1 - c)).normalize().applyAxisAngle(ARRIBA, inv); if (i === 0) cae.set(.35, -.45, -.8).normalize();
      const meta = alza.lerp(roza.lerp(cae, cu_).normalize(), s).normalize().applyAxisAngle(ARRIBA, S.rumbo), D = dirCola[i] ||= meta.clone(), Ve = velCola[i], om = mezcla(13, 5.5, u);
      for (let k = 0, n = Math.ceil(dt / .017), h = dt / (n || 1); k < n; k++) { Ve.addScaledVector(D, -om * om * h).addScaledVector(meta, om * om * h).multiplyScalar(Math.exp(-2 * .5 * om * h)); D.addScaledVector(Ve, h).normalize(); }
      const dir = D.clone().applyAxisAngle(ARRIBA, inv), er = .3 + 1.45 * u;
      if (cu_ < .3) { const falta = .026 - (p.y + dir.y * .034); if (falta > 0 && S.p.y - S.piso < .02) { dir.y += falta / .034; dir.normalize(); } }
      pon('c' + (i + 1), p, giroCola = new Quaternion().setFromUnitVectors(V(0, Math.sin(er), -Math.cos(er)).applyQuaternion(giroCola), dir).multiply(giroCola)); p = p.clone().addScaledVector(dir, .034);
    }
    const M = mancha5[4]; M.position.set(0, .003, mezcla(0, -.02, s)); M.scale.set(mezcla(.2, .30, s), 1, mezcla(.38, .34, s));
    todo.position.copy(S.p); todo.rotation.y = S.rumbo; eco.position.copy(S.p); eco.rotation.y = S.rumbo; eco.updateMatrixWorld(); manchas.position.set(S.p.x, S.piso, S.p.z); manchas.rotation.y = S.rumbo; mM.opacity = .9 * acotar(1 - (S.p.y - S.piso) * 3, 0, 1);
    cara.parpado.value = S.parpado; cara.mirada.value.set(S.ojoX, S.ojoY, S.pupila ?? 1); cara.piso.value = S.piso;
    const c = luzEn(V(S.p.x, S.p.y + .15, S.p.z)); for (let i = 0; i < 3; i++) luz[i].set(c[i * 4], c[i * 4 + 1], c[i * 4 + 2], c[i * 4 + 3]);
  }
  return { S, posar, todo, eco, manchas, cara, VEL, PASO, APOYO, cabeza: () => W[N.cabeza].p.clone().applyAxisAngle(ARRIBA, S.rumbo).add(S.p) };
}

/**
 * Lo que hace el gato, por su cuenta: pasea entre las cosas, toca un daruma, se sube a la ventana, descansa. Descansando respira y se entretiene; si nadie lo toca en un rato se duerme y ya no se dibuja.
 * `sala`: { ocupado: [[x, z, r]], darumas(): [{ x, y, z, h, d }], toque(d, dx, dz), camara, ventana: { x, z, y, libre() }, solo(): nadie toca hace rato }
 */
export function vida(gato, sala, { quieto = false, azar = Math.random } = {}) {
  const { S, VEL, PASO } = gato, AN = -2.35, CELDA = .09, NX = 53, NZ = 40, Z0 = -1.15, celda = (x, z) => [Math.round((x - AN) / CELDA), Math.round((z - Z0) / CELDA)], sitio = (i, j) => [AN + i * CELDA, Z0 + j * CELDA];
  let plan = null, gesto = null, reposo = 6, pausa = 1.5, mira = null, parpadeo = 2, pestana = 0, dura = .22, cola = 0, ultimo = '', sueno = 0, omega = 0;
  const cabeza = { meta: 0, y: 0, x: 0, l: 0 }, ore = { I: 0, D: 0, mI: 0, mD: 0, vI: 0, vD: 0 };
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
  /** Gira con inercia hacia `rumbo`: arranca y frena, y las patas dan pasitos en su sitio. */
  const girarse = (rumbo, dt, tope) => { const g = gira(S.rumbo, rumbo); omega = acerca(omega, acotar(g * 5.6, -tope, tope), 1 - Math.exp(-dt * 9)); S.rumbo += omega * dt; return Math.abs(g); };
  const pasos = (r, dt) => { const cad = Math.max(r, Math.min(.8, Math.abs(omega) * .7), .3); S.zanca = r / cad; S.gira = omega * PASO * gato.APOYO / cad; S.fase += dt / PASO * cad; };
  const parar = dt => { S.anda = acerca(S.anda, 0, 1 - Math.exp(-dt * 6.5)); omega *= Math.exp(-dt * 9); S.rumbo += omega * dt; pasos(0, dt); if (S.anda > .03) return false; S.anda = omega = 0; return true; };
  const ir = (x, z, rumbo) => { let P = null, i = 1, r = 0, fin = 0; return dt => {
    if (!P) { P = camino(x, z); if (!P) return 'no'; }
    if (fin === 2) return parar(dt);
    if (fin === 1) { r = acerca(r, 0, 1 - Math.exp(-dt * 9)); const f = rumbo == null ? 0 : girarse(rumbo, dt, 1.9); S.anda = acerca(S.anda, Math.min(1, .35 + Math.abs(omega) * .5), 1 - Math.exp(-dt * 7)); pasos(r, dt); if (f < .07) fin = 2; return false; }
    const [px, pz] = P[i], dx = px - S.p.x, dz = pz - S.p.z, l = Math.hypot(dx, dz), ult = i === P.length - 1; if (l < (ult ? .012 : .13)) { if (ult) fin = 1; else i++; return false; }
    const g = girarse(Math.atan2(dx, dz), dt, 2.3), q = acotar(1.12 - g * 1.0, 0, 1) * (ult ? acotar(l / .11, .22, 1) : 1); r = acerca(r, q, 1 - Math.exp(-dt * 6)); S.anda = acerca(S.anda, 1, 1 - Math.exp(-dt * 5)); pasos(r * S.anda, dt);
    const v = VEL * r * S.anda, m = l < .12 ? .55 : 0; S.p.x += mezcla(Math.sin(S.rumbo), dx / l, m) * v * dt; S.p.z += mezcla(Math.cos(S.rumbo), dz / l, m) * v * dt; return false; }; };
  const sentar = (si, d = .95) => { let t = 0, a = null; return dt => { a ??= S.sienta; t = Math.min(1, t + dt / d); S.sienta = mezcla(a, si ? 1 : 0, t); if (si) S.hunde = Math.sin(Math.PI * acotar((t - .62) / .38, 0, 1)) * .6; return t === 1; }; };
  const espera = s => { let t = 0; return dt => (t += dt) >= s; };
  const mirar = m => () => { mira = m; return true; };
  const mueve = (d, f) => { let t = 0; return dt => { t = Math.min(1, t + dt / d); f(t); return t === 1; }; };
  const salto = (x, y, z, rumbo) => { let t = 0, a = null; const dura_ = .5; let listo = y > .1 ? .78 : .5; return dt => {
    if (!a) { a = { p: S.p.clone(), r: S.rumbo }; listo = Math.max(listo, Math.abs(gira(a.r, rumbo)) / 2.2); } t += dt;
    // Antes de saltar se agacha, mide y mueve la cadera.
    if (t < listo) { const u = t / listo; S.agacha = suave(Math.min(1, u * 2)); S.menea = y > .1 ? Math.sin(t * 24) * Math.sin(Math.PI * acotar((u - .3) / .62, 0, 1)) : 0; S.rumbo = a.r + gira(a.r, rumbo) * suave(Math.min(1, u * 1.4)); return false; }
    S.menea = 0; const u = Math.min(1, (t - listo) / dura_), alto = Math.max(a.p.y, y) + .13; S.agacha = Math.max(0, 1 - u * 5); S.vuela = Math.max(0, Math.sin(Math.PI * Math.min(1, u))) ** .8;
    S.p.x = mezcla(a.p.x, x, u); S.p.z = mezcla(a.p.z, z, u); const c = 2 * alto - (a.p.y + y) / 2; S.p.y = (1 - u) ** 2 * a.p.y + 2 * u * (1 - u) * c + u * u * y; S.sube = (y > a.p.y ? -.75 : .5) * Math.cos(Math.PI * u) * Math.sin(Math.PI * Math.min(1, u + .12)); S.piso = u > .55 ? y : a.p.y;
    if (u < 1) return false; S.vuela = S.sube = 0; S.p.y = S.piso = y; const w = t - listo - dura_; S.agacha = Math.sin(Math.PI * Math.min(1, w / .42)) ** 1.2 * .85 || 0; return w >= .42 && !(S.agacha = 0); }; };
  /** Dos toquecitos con la pata. */
  const tocar = d => { let t = 0, dado = 0; return dt => {
    t += dt; const b = d.d.b.position, dx = b.x - S.p.x, dz = b.z - S.p.z, l = Math.hypot(dx, dz), c = Math.cos(-S.rumbo), s = Math.sin(-S.rumbo), lx = dx * c + dz * s, lz = -dx * s + dz * c, u = t % .62, ex = t > 1.24 ? 0 : u < .3 ? suave(u / .3) : 1 - suave((u - .3) / .32), llega = Math.min(.172, l - d.h * .36);
    S.meta.set(lx / l * llega, Math.min(.16, b.y + d.h * .42), lz / l * llega); S.zarpa = ex; if (u > .24 && dado <= Math.floor(t / .62) && t < 1.24) { dado++; sala.toque(d.d, dx / l, dz / l); } return t > 1.5 && !(S.zarpa = 0); }; };
  /** Al levantarse, a veces se estira: baja el pecho, alarga las manos y bosteza la espalda. */
  const alzar = () => S.sienta > 0 ? [sentar(false, .8), ...(S.p.y < .1 && azar() < .6 ? [mueve(1.9, t => { S.estira = Math.sin(Math.PI * t) ** .7 || 0; S.parpado_ = S.estira * .9; })] : [])] : [];
  /** Se lame la mano: la sube a la boca y la cabeza baja a buscarla. */
  const lamer = () => { let t = 0; const d = 4.6; return dt => { t += dt; const e = suave(Math.min(1, t / .5)) * suave(acotar((d - t) / .45, 0, 1)), l = Math.sin(t * 7.5); S.lame = 1; S.zarpa = e; S.meta.set(-.010, .212 + l * .007, .150); S.lamida = { x: (.50 + l * .15) * e, y: -.10 * e, l: -.10 * e }; S.parpado_ = .62 * e; if (t < d) return false; S.zarpa = 0; S.lame = 0; S.lamida = null; S.parpado_ = 0; return true; }; };
  const bajar = () => S.p.y > .1 ? [...alzar(), mirar(null), salto(sala.ventana.x + .5, 0, sala.ventana.z + .12, Math.PI / 2)] : alzar();
  const haciaMi = () => Math.atan2(sala.camara.position.x - S.p.x, sala.camara.position.z - S.p.z);
  const planes = {
    daruma() {
      const l = estorbos(), op = []; for (const d of sala.darumas().filter(o => o.y < .2 && o.h < .2 && !o.d.preso)) for (let i = 0; i < 12; i++) { const a = i * TAU / 12, r = d.h * .43 + .165, x = d.x + Math.sin(a) * r, z = d.z + Math.cos(a) * r; if (libre(x, z, l.filter(o => Math.hypot(o[0] - d.x, o[1] - d.z) > .01), .1) && z < 1.6) op.push([d, x, z, Math.atan2(d.x - x, d.z - z), Math.abs(Math.sin(a)) * .5 - Math.cos(a) * .6 + azar() * .8 - Math.hypot(x - S.p.x, z - S.p.z) * .35 - (Math.abs(x) > .85 ? 1.2 : 0) - (z < -.1 ? .8 : 0)]); }
      if (!op.length) return null; const [d, x, z, r] = op.sort((a, b) => b[4] - a[4])[0]; return [...bajar(), mirar(() => d.d.b.position), ir(x, z, r), sentar(true), espera(.8), tocar(d), espera(1.4), mirar('yo'), espera(1.5), guinar(), espera(.6), mirar(null)];
    },
    ventana() { if (!sala.ventana.libre()) return null; const v = sala.ventana; if (S.p.y > .1) return null; return [...alzar(), mirar(null), ir(v.x + .5, v.z, -Math.PI / 2), mirar(() => ({ x: v.x, y: v.y + .1, z: v.z })), espera(.5), salto(v.x, v.y, v.z, -Math.PI / 2), mirar(null), girar(-.5), sentar(true), mirar(() => AFUERA), espera(3.4), mirar('yo'), espera(1.7), guinar(), espera(.7), mirar(() => AFUERA), espera(3)]; },
    paseo() { const l = estorbos(); for (let i = 0; i < 40; i++) { const x = mezcla(-.95, .55, azar()), z = mezcla(-.1, 1.1, azar()); if (libre(x, z, l, .15) && Math.hypot(x - S.p.x, z - S.p.z) > .7) return [...bajar(), mirar(null), ir(x, z, Math.atan2(sala.camara.position.x - x, sala.camara.position.z - z) + mezcla(-.5, .5, azar())), sentar(true), mirar('yo'), espera(1.4), mirar(null), ...(azar() < .6 ? [espera(.8), lamer()] : [])]; } return null; },
  };
  const girar = r => { let ya = false; return dt => { if (ya) return parar(dt); S.anda = acerca(S.anda, .6, 1 - Math.exp(-dt * 7)); const g = girarse(r, dt, 1.9); pasos(0, dt); ya = g < .06; return false; }; };
  /** Un guiño lento: así dicen los gatos que confían en ti. */
  const guinar = () => () => { pestana = dura = 1.15; return true; };
  const AFUERA = { x: -6, y: 1.1, z: 1.6 };
  /** Lo que hace mientras descansa: mira algo, mueve una oreja o la cola, se lame. */
  function gestos() {
    const a = azar(), en = () => { const p = { x: S.p.x + Math.sin(S.rumbo + mezcla(-1.1, 1.1, azar())) * 1.4, y: S.p.y + mezcla(0, .7, azar()), z: S.p.z + Math.cos(S.rumbo + mezcla(-.6, .6, azar())) * 1.4 }; return () => p; };
    if (S.p.y > .1) return a < .3 ? [mirar('yo'), espera(1.6), guinar(), espera(.8), mirar(() => AFUERA)] : a < .7 ? [() => (cola = 2.4, true), espera(2)] : [mirar(en()), espera(mezcla(1.2, 2.4, azar())), mirar(() => AFUERA)];
    return a < .42 ? [mirar(en()), espera(mezcla(1, 2.2, azar())), mirar(azar() < .5 ? en() : null), espera(1)] : a < .62 ? [mirar('yo'), espera(1.5), guinar(), espera(.8), mirar(null)] : a < .82 ? [() => (cola = 2.4, true), espera(2)] : [mirar(null), lamer()];
  }
  function empezar(n) { const p = planes[n]?.(); if (!p) return false; plan = p; gesto = null; S.zarpa = 0; S.lame = 0; S.lamida = null; S.parpado_ = 0; ultimo = n; return true; }
  function elegir() { const o = ['daruma', 'ventana', 'paseo'].filter(n => n !== ultimo).sort(() => azar() - .5); for (const n of o) if (empezar(n)) return; reposo = 8; }
  const resorte = (o, k, meta, w, z, dt) => { const v = 'v' + k; for (let n = Math.ceil(dt / .017), h = dt / (n || 1); n > 0; n--) { o[v] = ((o[v] || 0) + (meta - o[k]) * w * w * h) * Math.exp(-2 * z * w * h); o[k] += o[v] * h; } return o[k]; };
  /** Un paso de tiempo. Devuelve si hay algo que dibujar. */
  function paso(dt) {
    // Si nadie lo toca en un buen rato se duerme sentado, y deja de dibujarse hasta que vuelvan.
    const solo = !plan && sala.solo(); if (solo && sueno === 1) return false; sueno = solo ? Math.min(1, sueno + dt / 3) : Math.max(0, sueno - dt / .5);
    S.dt += dt; S.t += dt; S.aire += dt;
    if (plan) { const r = plan[0]?.(dt); if (r === 'no') { plan = null; reposo = 3; } else if (r) plan.shift(); if (plan && !plan.length) { plan = null; reposo = mezcla(14, 30, azar()); pausa = mezcla(1.5, 3, azar()); } }
    else if (!solo) {
      if (S.anda) parar(dt); if (S.sienta < 1 && !gesto) gesto = [sentar(true)];
      if (gesto) { if (gesto[0](dt)) gesto.shift(); if (!gesto.length) { gesto = null; pausa = mezcla(1.6, 4.5, azar()); } } else if ((pausa -= dt) < 0) gesto = gestos();
      if ((reposo -= dt) <= 0 && !gesto) elegir();
    }
    S.curva = acerca(S.curva, acotar(omega * .26, -.42, .42), 1 - Math.exp(-dt * 6));
    // La mirada: primero se van los ojos y después los sigue la cabeza, con peso.
    let gy = S.curva * .8, gx = S.anda * .06; const m = mira === 'yo' ? sala.camara.position : mira?.(), tope = S.sienta > .8 ? 1.25 : .85;
    if (m) { const c = gato.cabeza(), dx = m.x - c.x, dz = m.z - c.z; const g = gira(S.rumbo, Math.atan2(dx, dz)); gy = acotar(Math.abs(g) > 2.3 ? Math.abs(g) * Math.sign(S.giraCabeza || g) : g, -tope, tope); // si queda detrás, mira por el lado al que ya volteaba
      gx = acotar(-Math.atan2(m.y - c.y, Math.hypot(dx, dz)), -.45, .5); }
    if (S.lamida) { gx = S.lamida.x; gy = S.lamida.y; } gx += sueno * .28;
    cabeza.meta += acotar(gy - cabeza.meta, -dt * 3.6, dt * 3.6);
    const k = 1 - Math.exp(-dt * 16), w = S.lamida ? 14 : 6.2; S.ojoX = acerca(S.ojoX, acotar((gy - S.giraCabeza) * .9, -.5, .5) + Math.sin(S.aire * .9) * .02, k); S.ojoY = acerca(S.ojoY, acotar((S.cabeceo - gx) * .9, -.4, .4), k);
    S.giraCabeza = resorte(cabeza, 'y', cabeza.meta, w, .82, dt); S.cabeceo = resorte(cabeza, 'x', gx + Math.sin(S.aire * 1.9 - .7) * .008, w, .85, dt); S.ladea = resorte(cabeza, 'l', S.lamida ? S.lamida.l : -gy * .06 + S.curva * .10, 5, .9, dt); S.cuelga = acerca(S.cuelga, S.p.y > .1 && S.sienta > .4 && S.piso > .1 ? 1 : 0, 1 - Math.exp(-dt * 3.2));
    parpadeo -= dt; if (parpadeo < 0) { pestana = dura = .22; parpadeo = mezcla(2.4, 6, azar()); if (azar() < .55) ore[azar() < .5 ? 'mI' : 'mD'] = 1; if (azar() < .4) cola = 2.4; }
    ore.mI *= Math.exp(-dt * 9); ore.mD *= Math.exp(-dt * 9); S.orejaI = resorte(ore, 'I', ore.mI, 26, .45, dt); S.orejaD = resorte(ore, 'D', ore.mD, 26, .45, dt);
    pestana = Math.max(0, pestana - dt); const c = pestana ? Math.sin(Math.PI * (1 - pestana / dura)) ** (dura > .5 ? .6 : 1) : 0; S.parpado = Math.max(.05, c, S.parpado_ || 0, sueno);
    cola = Math.max(0, cola - dt); S.cola = acerca(S.cola, cola ? 1.15 : S.anda * .45 + .12, 1 - Math.exp(-dt * 3));
    return true;
  }
  if (quieto) S.sienta = 1;
  return { paso: quieto ? () => false : paso, empezar, ocupada: () => !!plan, atender() { sueno = Math.min(sueno, .9); if (plan && S.p.y !== S.piso) return; if (!plan) { gesto = null; S.zarpa = 0; S.lame = 0; S.lamida = null; S.parpado_ = 0; plan = [mirar('yo'), S.sienta < 1 ? sentar(true, .7) : espera(.1), espera(1.5), guinar(), espera(1.2), mirar(null)]; cola = 2.4; ore.mI = ore.mD = .8; } }, calma: () => !plan && !S.anda, dormido: () => sueno === 1 };
}
