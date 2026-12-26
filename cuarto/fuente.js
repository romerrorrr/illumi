import { espacio } from './espacio.js';
// El taller en 3D. La luz del cuarto se calculó antes, vista desde la entrada, en tres partes (cielo, sol y lámparas) que se
// suman según la hora del celular. Los darumas son lo único que se mueve: tienen peso, chocan y se vuelven a parar.
import { WebGLRenderer, Scene, Group, PerspectiveCamera, OrthographicCamera, Vector2, Vector3, Vector4, Matrix4, Quaternion, Euler, Raycaster, Mesh, InstancedMesh,
  InstancedBufferAttribute, BufferGeometry, BufferAttribute, PlaneGeometry, CircleGeometry, BoxGeometry, ShaderMaterial, MeshBasicMaterial, TextureLoader, CanvasTexture, DataTexture,
  DepthTexture, WebGLRenderTarget, SRGBColorSpace, NoToneMapping, CatmullRomCurve3, LinearFilter, LinearMipmapLinearFilter, NearestFilter, RepeatWrapping, DoubleSide, DynamicDrawUsage, UnsignedIntType } from 'three';
import { pintar, vida, ALTO as ALTO_E } from './papel.js';
import { World, Body, Vec3, Sphere, Box, SAPBroadphase, Quaternion as Giro } from 'cannon-es';

const MODELOS = new URL('modelo/', import.meta.url).href;
// Blender mide con Z hacia arriba; aquí (x, z, -y).
const B = (x, y, z) => new Vector3(x, z, -y);
const ENTRADA = B(0, -4.35, 1.62), MIRA = B(0, 1.5, 1.3);
const FONDO = 2.45, DERECHA = 2.75;
// Las dos mesas: centro y giro, como en Blender.
const MESA_A = [-1.13, -.28, .03], MESA_B = [1.16, -.34, -.045];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const suave = t => t * t * (3 - 2 * t), acotar = (n, a, b) => Math.min(b, Math.max(a, n));
const TINTA = '#15110f', LLENO = .86;
const CM = .2;                                 // el centro de masa, muy abajo
const PESO = { g: 2.2, m: .5, p: .1 }, ALTO = { g: .47, m: .28, p: .127 };
// Los ojos, en un daruma de alto 1.
const OJOS = [{ x: -.165, y: .672, r: .06 }, { x: .1562, y: .6791, r: .0625 }];
const VIEJO = { p: B(0, 1.62, .182), h: 1.42 };
const SOL = B(.80, .50, -.36).normalize(), COLOR_SOL = [7.5, 5.2, 3.15];
// Las lámparas que cuelgan y la del escritorio: sitio e intensidad.
const FOCOS = [[B(-1.05, -.35, 2.2), 4.8], [B(1.12, -.45, 2.28), 4.8], [B(-1.24, .3, 1.24), 1.6]];

/* ---------- la hora ---------- */
// [hora, cielo, sol, lámparas]. Entre una y otra la luz cambia poco a poco.
const HORAS = [
  [0, [.05, .07, .14], [0, 0, 0], 1.5],
  [5.2, [.05, .07, .14], [0, 0, 0], 1.5],
  [6.4, [.3, .36, .55], [.12, .05, .03], 1.05],
  [7.6, [.8, .88, 1.05], [.55, .5, .5], .6],
  [10, [1.35, 1.35, 1.38], [.8, .95, 1.25], .4],
  [14, [1.3, 1.3, 1.3], [.95, 1.05, 1.25], .5],
  [16.4, [1, 1, 1], [1, 1, 1], 1],
  [17.8, [.62, .55, .66], [.9, .55, .32], 1.15],
  [18.8, [.2, .22, .44], [.1, .03, .012], 1.35],
  [20, [.05, .07, .14], [0, 0, 0], 1.5],
  [24, [.05, .07, .14], [0, 0, 0], 1.5],
];
function luzDe(fecha) {
  const h = fecha.getHours() + fecha.getMinutes() / 60, i = HORAS.findIndex(x => x[0] > h), [a, b] = [HORAS[i - 1], HORAS[i]], t = (h - a[0]) / (b[0] - a[0]);
  const m = (x, y) => x + (y - x) * t, l = m(a[3], b[3]);
  return { cielo: a[1].map((x, k) => m(x, b[1][k])), sol: a[2].map((x, k) => m(x, b[2][k])), lampara: [l, l, l] };
}

/* ---------- pinturas (shaders) ---------- */
const TONO = `uniform sampler2D color;
  vec3 corte(vec3 p, float b){ return texture2D(color, vec2((b * 32. + p.r * 31. + .5) / 1024., (p.g * 31. + .5) / 32.)).rgb; }
  vec3 tono(vec3 x){ vec3 p = clamp((log2(max(x, 0.) + 1. / 1024.) + 10.) / 16., 0., 1.); float b = p.b * 31., i = min(floor(b), 30.); return mix(corte(p, i), corte(p, i + 1.), b - i); }`;
const SOMBRA = `uniform sampler2D fija, viva; uniform mat4 aSol; uniform vec2 paso;
  float tapa(sampler2D m, vec3 s, float e){ float r = 0.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) r += step(s.z - e, texture2D(m, s.xy + vec2(i, j) * paso * 1.3).r); return r / 9.; }`;
const PLANO = 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }';
/* El cuarto: cada punto toma el color que tenía visto desde la entrada. */
const V_CUARTO = 'uniform mat4 vista; varying vec4 q; varying vec3 w; varying vec2 v; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; v = uv; q = vista * p; gl_Position = projectionMatrix * viewMatrix * p; }';
const F_CUARTO = `varying vec4 q; varying vec3 w; varying vec2 v; uniform sampler2D base, sol, mascara, mapa, tabla, tablaSol; uniform vec4 recorte; uniform vec3 tinte; uniform float escala, conSol; ${TONO} ${SOMBRA}
  void main(){
    vec2 u = (q.xy / q.w * .5 + .5 - recorte.xy) / recorte.zw;
    #ifdef MASCARA
      if (texture2D(mascara, u).r < .5) discard;
    #endif
    vec3 x = texture2D(base, u).rgb, xs = texture2D(sol, u).rgb;
    #ifdef MESAS
      // Las mesas se hornearon desde arriba: vistas desde la entrada, lo que tienen encima quedaba impreso en la madera.
      bool der = w.x > 0.; vec3 c = der ? vec3(${MESA_B.join(', ')}) : vec3(${MESA_A.join(', ')}); vec2 d = vec2(w.x, -w.z) - c.xy;
      vec2 t = vec2(((cos(c.z) * d.x + sin(c.z) * d.y) + .5) * .5 + (der ? .5 : 0.), (cos(c.z) * d.y - sin(c.z) * d.x) / 2.1 + .5);
      vec3 y = texture2D(tabla, t).rgb, ys = texture2D(tablaSol, t).rgb, n = normalize(cross(dFdx(w), dFdy(w)));
      if (abs(n.y) > .6 && t.y >= 0. && t.y <= 1. && abs(t.x - (der ? .75 : .25)) < .25) { x = y; xs = ys; }
    #endif
    x = pow(x, vec3(2.2)) * escala;
    if (conSol > 0.) { vec4 s = aSol * vec4(w, 1.); x += pow(xs, vec3(2.2)) * escala * mix(.18, 1., tapa(viva, s.xyz * .5 + .5, .004)); }
    #ifdef MAPA
      x *= pow(texture2D(mapa, v).rgb, vec3(2.2)) * tinte * .94;
    #endif
    gl_FragColor = vec4(tono(x), 1.);
  }`;
/* Los darumas: pintura con laca, alumbrada por lo que se midió en ese lugar del cuarto. */
const V_DARUMA = `attribute vec4 rr, gg, bb; varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto;
  void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec4 p = m * vec4(position, 1.); w = p.xyz; n = normalize(mat3(m) * normal); v = uv; r4 = rr; g4 = gg; b4 = bb; alto = position.y + ${CM.toFixed(2)}; gl_Position = projectionMatrix * viewMatrix * p; }`;
const F_DARUMA = `varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto; uniform sampler2D mapa, ambiente; uniform vec3 aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], rango, conSol; ${TONO} ${SOMBRA}
  vec3 mira(vec3 d, float l){ vec3 c = textureLod(ambiente, vec2(atan(d.x, -d.z) / 6.28318 + .5, asin(clamp(d.y, -1., 1.)) / 3.14159 + .5), l).rgb; return c * c * rango; }
  void main(){
    vec3 N = normalize(n), V = normalize(cameraPosition - w), a = pow(texture2D(mapa, v).rgb, vec3(2.2));
    float oro = smoothstep(.42, .28, a.b / (a.r + .001)) * smoothstep(.22, .36, a.g / (a.r + .001)) * smoothstep(.12, .3, a.r);
    vec4 k = vec4(1., N); vec3 e = max(vec3(dot(r4, k), dot(g4, k), dot(b4, k)), 0.) * mix(.55, 1., smoothstep(0., .3, alto));
    for (int i = 0; i < 3; i++) { vec3 d = focos[i] - w; float l2 = dot(d, d); d /= sqrt(l2); e += kLam * vec3(1., .72, .44) * min(6., fuerza[i] / l2) * max(0., dot(N, d)) * smoothstep(.5, .8, d.y); }
    float s = 0.;
    if (conSol > 0.) { vec4 z = aSol * vec4(w + N * .012, 1.); vec3 c = z.xyz * .5 + .5; s = tapa(fija, c, .003) * tapa(viva, c, .006); e += kSol * max(0., dot(N, aLuz)) * s; }
    vec3 R = reflect(-V, N); float nv = max(0., dot(N, V)), f = .04 + .96 * pow(1. - nv, 5.);
    vec3 laca = mira(R, 2.6), opaca = mira(R, 4.6), x = a * e / 3.14159 * mix(1., .45, oro);
    x += a * opaca * oro * .75 + laca * f * .5 * mix(1., .4, oro) + opaca * f * .4;
    if (s > 0.) { vec3 H = normalize(aLuz + V); float g = pow(max(0., dot(N, H)), 420.) * 6. + pow(max(0., dot(N, H)), 60.) * .22; x += kSol * g * s * .16 * max(0., dot(N, aLuz)); }
    gl_FragColor = vec4(tono(x), 1.);
  }`;
const V_HONDO = `void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.); }`;

/**
 * Arma el taller dentro de `caja`. Avisa con: `alTocar(cosa)`, `alPintar(id, trazos)`, `alAcercar(id | null)`, `alDesordenar(si)`, `alAvanzar(0 a 1)`.
 */
export async function montar(caja, { alTocar, alPintar, alAcercar, alDesordenar, alAvanzar }) {
  const lienzo = document.createElement('canvas'), letreros = document.createElement('div');
  lienzo.setAttribute('aria-hidden', 'true'); letreros.className = 'letreros';
  const pintor = new WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
  pintor.toneMapping = NoToneMapping; pintor.autoClear = true; pintor.setClearColor('#0d0d0e');
  const escena = new Scene(), camara = new PerspectiveCamera(62, 1, .05, 30), rayo = new Raycaster(), tex = new TextureLoader();
  let raf = 0, viaje = null, W = 1, H = 1, visible = true, cerca = null, noMasSol = false;
  const giro = { x: 0, y: 0, tx: 0, ty: 0 };

  /* ---------- carga ---------- */
  const traer = async u => { const r = await fetch(MODELOS + u); if (!r.ok) throw new Error('No está ' + u); return r; };
  const [T, crudo, color] = await Promise.all([traer('taller.json').then(r => r.json()), traer('formas.bin').then(r => r.arrayBuffer()), tex.loadAsync(MODELOS + 'tono.png')]);
  color.generateMipmaps = false; color.minFilter = color.magFilter = LinearFilter;
  const largo = new Uint32Array(crudo, 0, 1)[0], F = JSON.parse(new TextDecoder().decode(new Uint8Array(crudo, 4, largo))), TIPO = { u2: Uint16Array, u4: Uint32Array, f4: Float32Array };
  const trozo = ([d, n, t]) => new TIPO[t](crudo, 4 + largo + d, n);
  function forma(n) {
    const f = F[n], g = new BufferGeometry(), p = trozo(f.p);
    if (f.s) { const q = new Float32Array(p.length); for (let i = 0; i < p.length; i++) q[i] = p[i] / 65535 * f.s[i % 3] + f.a[i % 3]; g.setAttribute('position', new BufferAttribute(q, 3)); }
    else { const q = new Float32Array(p); for (let i = 1; i < q.length; i += 3) q[i] -= CM; g.setAttribute('position', new BufferAttribute(q, 3)); g.setAttribute('normal', new BufferAttribute(trozo(f.n), 3)); g.setAttribute('uv', new BufferAttribute(trozo(f.u), 2)); }
    g.setIndex(new BufferAttribute(trozo(f.i), 1));
    return g;
  }
  const matriz = m => new Matrix4().set(...m.flat()).multiply(new Matrix4().set(1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, 0, 0, 1)); // de aquí a Blender
  const VISTA = matriz(T.entrada), VISTA_CARA = matriz(T.cara);
  const blanco = new DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1), negro = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); blanco.needsUpdate = negro.needsUpdate = true;

  /* ---------- sombras del sol ---------- */
  const LADO = 2048, camSol = new OrthographicCamera(-4.2, 4.2, 4.2, -4.2, .1, 16), centro = B(0, .2, 1.2);
  camSol.position.copy(centro).addScaledVector(SOL, -8); camSol.lookAt(centro); camSol.updateMatrixWorld(); camSol.updateProjectionMatrix();
  const aSol = new Matrix4().multiplyMatrices(camSol.projectionMatrix, camSol.matrixWorldInverse);
  const mapaHondo = l => { const r = new WebGLRenderTarget(l, l, { depthTexture: new DepthTexture(l, l, UnsignedIntType), minFilter: NearestFilter, magFilter: NearestFilter }); r.depthTexture.minFilter = r.depthTexture.magFilter = NearestFilter; return r; };
  const fija = mapaHondo(LADO), viva = mapaHondo(LADO), hondo = new ShaderMaterial({ vertexShader: V_HONDO, fragmentShader: 'void main(){ gl_FragColor = vec4(1.); }', side: DoubleSide });
  const comun = { color: { value: color }, fija: { value: fija.depthTexture }, viva: { value: viva.depthTexture }, aSol: { value: aSol }, paso: { value: new Vector2(1 / LADO, 1 / LADO) }, conSol: { value: 0 } };

  /* ---------- la luz de cada capa ---------- */
  const sumador = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ vertexShader: PLANO, depthTest: false, depthWrite: false,
    uniforms: { a: { value: null }, b: { value: null }, c: { value: null }, ka: { value: new Vector3() }, kb: { value: new Vector3() }, kc: { value: new Vector3() }, e: { value: 1 }, raiz: { value: 1 / 2.2 } },
    fragmentShader: 'varying vec2 v; uniform sampler2D a, b, c; uniform vec3 ka, kb, kc; uniform float e, raiz; vec3 l(sampler2D t){ return pow(texture2D(t, v).rgb, vec3(2.2)); } void main(){ gl_FragColor = vec4(pow(min((l(a) * ka + l(b) * kb + l(c) * kc) / e, 1.), vec3(raiz)), 1.); }' }));
  sumador.frustumCulled = false;
  const mesaDeLuz = new Scene(), nada = new OrthographicCamera(-1, 1, 1, -1, 0, 1); mesaDeLuz.add(sumador);
  let luz = luzDe(new Date()), cuando = Date.now();
  const fuerte = l => Math.max(...luz[l]) >= .2, haySol = () => Math.max(...luz.sol) > .02;
  const foto = async (n, l) => { const c = !fuerte(l) && n !== 'papel' && n !== 'ambiente', baja = x => tex.loadAsync(`${MODELOS}${n}-${l}${x ? '-s' : ''}.jpg`), t = await baja(c).catch(() => baja(!c)); t.generateMipmaps = false; t.minFilter = LinearFilter; return t; };
  function sumar(destino, partes, escala, raiz = 1 / 2.2) {
    const u = sumador.material.uniforms;
    ['a', 'b', 'c'].forEach((k, i) => { u[k].value = partes[i]?.[0] || negro; u['k' + k].value.set(...(partes[i]?.[1] || [0, 0, 0])); });
    u.e.value = escala; u.raiz.value = raiz;
    pintor.setRenderTarget(destino); pintor.render(mesaDeLuz, nada); pintor.setRenderTarget(null);
  }
  const ESCALA = 5, capas = {};
  const hoja = (w, h, mas = {}) => new WebGLRenderTarget(w, h, { depthBuffer: false, minFilter: LinearFilter, magFilter: LinearFilter, ...mas });
  async function iluminar(n) {
    const k = T.capas[n].k, por = l => luz[l].map(x => x * k[l]), c = capas[n], [cie, lam, sol] = await Promise.all([foto(n, 'cielo'), foto(n, 'lampara'), haySol() ? foto(n, 'sol') : null]);
    const w = Math.max(cie.image.width, lam.image.width), h = Math.max(cie.image.height, lam.image.height), u = c.mat.uniforms;
    c.base?.dispose(); c.sol?.dispose();
    // La mesa se ve casi de canto desde la entrada: sin versiones reducidas, la madera titila.
    const mas = ['mesas', 'capa2', 'capa4', 'papel'].includes(n) ? { generateMipmaps: true, minFilter: LinearMipmapLinearFilter, anisotropy: n === 'mesas' ? 8 : 4 } : {};
    c.base = hoja(w, h, mas); sumar(c.base, [[cie, por('cielo')], [lam, por('lampara')]], ESCALA); u.base.value = c.base.texture;
    if (sol) { c.sol = hoja(sol.image.width, sol.image.height, mas); sumar(c.sol, [[sol, por('sol')]], ESCALA); u.sol.value = c.sol.texture; } else { c.sol = null; u.sol.value = negro; }
    for (const t of [cie, lam, sol]) t?.dispose();
  }
  const material = (n, vista, mas = {}, defs = {}) => new ShaderMaterial({ vertexShader: V_CUARTO, fragmentShader: F_CUARTO, side: DoubleSide, defines: defs,
    uniforms: { ...comun, vista: { value: vista }, recorte: { value: new Vector4(...T.capas[n].r) }, base: { value: negro }, sol: { value: negro }, escala: { value: ESCALA }, tinte: { value: new Vector3(1, 1, 1) }, ...mas } });
  const quietos = [];
  let van = 0; const TOTAL = 8, paso = () => alAvanzar(Math.min(1, ++van / TOTAL));
  const tareas = [['capa0', VISTA], ['capa1', VISTA], ['capa2', VISTA], ['capa4', VISTA], ['cara', VISTA_CARA]].map(async ([n, vista]) => {
    const conMascara = n === 'capa1' || n === 'capa2', mascara = conMascara && await tex.loadAsync(MODELOS + n + '-m.png');
    capas[n] = { mat: material(n, vista, mascara ? { mascara: { value: mascara } } : {}, mascara ? { MASCARA: 1 } : {}) };
    await iluminar(n);
    const m = new Mesh(forma(n === 'cara' ? 'capa3' : n), capas[n].mat); m.frustumCulled = false; escena.add(m); quietos.push(m); paso();
  });
  capas.papel = { mat: material('papel', VISTA, {}, { MAPA: 1 }) };
  const ambiente = hoja(1024, 512, { generateMipmaps: true, minFilter: LinearMipmapLinearFilter, wrapS: RepeatWrapping }), RANGO = 12;
  async function reflejos() {
    const [a, b, c] = await Promise.all(['cielo', 'lampara', 'sol'].map(l => foto('ambiente', l))), k = T.capas.ambiente.k;
    sumar(ambiente, [[a, luz.cielo.map(x => x * k.cielo)], [b, luz.lampara.map(x => x * k.lampara)], [c, luz.sol.map(x => x * k.sol)]], RANGO, .5);
    for (const t of [a, b, c]) t.dispose();
  }
  // Las tablas: por arriba usan lo horneado desde arriba; los cantos, lo mismo que las cosas bajas.
  capas.mesas = { mat: material('mesas', VISTA) };
  tareas.push(Promise.all([iluminar('mesas'), tareas[3]]).then(() => {
    const u = capas.capa4.mat.uniforms, m = new Mesh(forma('capa5'), material('capa4', VISTA, { base: u.base, sol: u.sol, tabla: capas.mesas.mat.uniforms.base, tablaSol: capas.mesas.mat.uniforms.sol }, { MESAS: 1 }));
    m.frustumCulled = false; escena.add(m); quietos.push(m); paso();
  }));
  await Promise.all([...tareas, iluminar('papel').then(paso), reflejos().then(paso)]);
  comun.conSol.value = haySol() ? 1 : 0;
  const hondos = new Scene(); for (const m of quietos) { const x = new Mesh(m.geometry, hondo); x.frustumCulled = false; hondos.add(x); }
  pintor.setRenderTarget(fija); pintor.render(hondos, camSol); pintor.setRenderTarget(viva); pintor.clear(); pintor.setRenderTarget(null);

  /* ---------- los darumas ---------- */
  const GEO = { g: forma('dg'), m: forma('dm'), p: forma('dp') };
  const uDaruma = { ...comun, ambiente: { value: ambiente.texture }, rango: { value: RANGO }, aLuz: { value: SOL.clone().negate() }, kSol: { value: new Vector3() }, kLam: { value: new Vector3() }, focos: { value: FOCOS.map(f => f[0]) }, fuerza: { value: FOCOS.map(f => f[1]) } };
  const sondas = T.sondas.map(s => ({ p: B(...s.p), c: s.c }));
  const coef = new Float32Array(12);
  /** La luz que llega a un punto del cuarto, desde todos lados. */
  function luzEn(p) {
    let suma = 0; coef.fill(0);
    for (const s of sondas) { const w = 1 / (s.p.distanceToSquared(p) + .06) ** 2; suma += w; for (const l of ['cielo', 'sol', 'lampara']) for (let c = 0; c < 3; c++) for (let i = 0; i < 4; i++) coef[c * 4 + i] += w * luz[l][c] * s.c[l][c][i]; }
    for (let i = 0; i < 12; i++) coef[i] /= suma;
    return coef;
  }
  const grupos = new Map(), KANJI = 'abcdefgh', pinturas = new Map();
  const pintura = (k, tam) => { const n = `d-${KANJI[k % 8]}-${tam === 'g' ? '0' : tam === 'm' ? '2m' : '2'}.jpg`; if (!pinturas.has(n)) { const t = tex.load(MODELOS + n, () => despertar()); t.anisotropy = 4; t.flipY = true; pinturas.set(n, t); } return pinturas.get(n); };
  function grupo(tam, k, cabe) {
    const n = tam + k; let g = grupos.get(n);
    if (g && g.malla.instanceMatrix.count >= cabe) return g;
    const cap = Math.max(8, Math.ceil(cabe * 1.5)), geo = GEO[tam].clone(), at = {};
    for (const a of ['rr', 'gg', 'bb']) { at[a] = new InstancedBufferAttribute(new Float32Array(cap * 4), 4); at[a].setUsage(DynamicDrawUsage); geo.setAttribute(a, at[a]); }
    const malla = new InstancedMesh(geo, g?.malla.material || new ShaderMaterial({ vertexShader: V_DARUMA, fragmentShader: F_DARUMA, uniforms: { ...uDaruma, mapa: { value: pintura(k, tam) } } }), cap);
    malla.frustumCulled = false; malla.count = 0; malla.instanceMatrix.setUsage(DynamicDrawUsage);
    const eco = new InstancedMesh(GEO[tam === 'g' ? 'm' : tam], hondo, cap); eco.instanceMatrix = malla.instanceMatrix; eco.frustumCulled = false; eco.count = 0;
    if (g) { escena.remove(g.malla); vivos.remove(g.eco); g.malla.dispose(); }
    g = { malla, eco, at, lista: [] }; escena.add(malla); vivos.add(eco); grupos.set(n, g);
    return g;
  }
  const vivos = new Scene();
  // La sombra suave donde cada uno se apoya.
  const mancha = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.8)'); r.addColorStop(.35, 'rgba(0,0,0,.55)'); r.addColorStop(.7, 'rgba(0,0,0,.16)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new CanvasTexture(c); })();
  let manchas = null;
  const plano = new PlaneGeometry(1, 1).rotateX(-Math.PI / 2);

  /* ---------- el peso ---------- */
  const mundo = new World({ gravity: new Vec3(0, -9.8, 0) });
  mundo.broadphase = new SAPBroadphase(mundo); mundo.allowSleep = true; mundo.solver.iterations = 10;
  mundo.defaultContactMaterial.friction = .5; mundo.defaultContactMaterial.restitution = .18; mundo.defaultContactMaterial.contactEquationStiffness = 5e6;
  const suelo = new Body({ mass: 0 });
  /** Una caja fija, con las medidas de Blender: centro, ancho, fondo, alto y giro. */
  const volumen = espacio();
  const fijo = (x, y, z, w, d, h, rz = 0) => {
    volumen.agregar(x, z, -y, w, d, h, rz);
    suelo.addShape(new Box(new Vec3(w / 2, h / 2, d / 2)), new Vec3(x, z, -y), new Giro().setFromEuler(0, rz, 0));
  };
  fijo(0, 0, -.5, 9, 14, 1); fijo(0, 0, 4.05, 9, 14, 1); fijo(0, FONDO + .5, 2, 9, 1, 6); fijo(-DERECHA - .5, 0, 2, 1, 14, 6); fijo(DERECHA + .5, 0, 2, 1, 14, 6);
  // Una pared que no se ve, para que ninguno se salga por la entrada. No cuenta para el dedo.
  const puerta = new Body({ mass: 0 }); puerta.addShape(new Box(new Vec3(4.5, 3, .5)), new Vec3(0, 2, 3.5)); mundo.addBody(puerta);
  for (const [x, y, rz] of [MESA_A, MESA_B]) { fijo(x, y, .724, .92, 2.05, .042, rz); for (const s of [-1, 1]) fijo(x - Math.sin(rz) * s * .82, y + s * .82, .35, .74, .06, .7, rz); }
  // Objetos de cuarto.py. El mismo volumen guía al espíritu y a los cuerpos sueltos.
  fijo(-.55,.62,.089,.175,.175,.178);
  fijo(-.36,.55,.069,.144,.144,.138);
  for (const [x,y,z] of [[-1.05,-.35,2.2],[1.12,-.45,2.28]]) {
    fijo(x,y,z+.08,.34,.34,.16);
    fijo(x,y,(z+.16+3.55)/2,.006,.006,3.55-z-.16);
  }
  fijo(-2.12,.95,.36,.32,.32,.72);
  fijo(-2.12,.95,1.17,.69,.77,.92);
  fijo(-2.02,2.22,.56,.8,.08,1.05);
  fijo(-1.49,.33,.76,.17,.17,.03);
  fijo(-1.54,.36,.96,.14,.11,.38);
  fijo(-1.39,.29,1.24,.39,.08,.22,-.52);
  fijo(-1.23,.19,1.26,.17,.17,.17);
  fijo(-.87,.06,.86,.1,.1,.23);
  fijo(-1.26,.1,.86,.1,.1,.23);
  fijo(-.82,-.15,.80,.1,.1,.11);
  fijo(.85,.005,.86,.1,.1,.23);
  fijo(1.4,-1.07,.8,.1,.1,.11);
  fijo(.08, 1.632, .09, 1.62, 1.14, .182);
  for (const z of [.12, .52, .92, 1.36, 1.8, 2.2]) fijo(1.47, 2.25, z, 1.04, .34, .03);
  fijo(1.47, 2.3, .3, 1, .28, .33); fijo(1.32, 2.3, .7, .68, .28, .33); fijo(1.24, 2.33, 1.07, .54, .2, .27); fijo(1.72, 2.33, 1.51, .46, .2, .27); fijo(1.65, 2.25, 2.26, .42, .32, .1);
  for (const z of [.28, .58, .88, 1.18, 1.48, 1.78, 2.08]) { fijo(DERECHA - .155, .535, z, .3, 2.97, .026); fijo(DERECHA - .31, .535, z + .02, .012, 2.97, .03); }
  for (const [y0, y1, z] of [[1.45, 1.95, .293], [-.92, -.62, .893], [1.5, 1.98, 1.193], [1.38, 1.95, 1.793], [1.55, 1.9, .593], [1.6, 1.9, 1.493]]) fijo(DERECHA - .14, (y0 + y1) / 2, z + .12, .22, y1 - y0, .24);
  fijo(DERECHA - .16, -.72, 2.17, .2, .2, .17); fijo(-.99, 2.05, .4, .5, .44, .82); fijo(-2.67, -.5, .5, .26, 4.2, .1); fijo(.62, -1.05, .245, .3, .3, .49);
  fijo(-1.43, -.17, .83, .22, .28, .165); fijo(-1.42, -1, .775, .22, .28, .06); fijo(1.45, .07, .82, .22, .28, .15); fijo(1.11, -.36, .82, .5, .36, .15, .06); fijo(.85, -.83, .83, .15, .15, .17); fijo(-.9, -.7, .82, .09, .09, .15); fijo(-1.35, -.7, .8, .16, .22, .1);
  suelo.addShape(new Sphere(.44 * VIEJO.h), new Vec3(0, VIEJO.p.y + .56 * VIEJO.h, VIEJO.p.z)); suelo.addShape(new Sphere(.3 * VIEJO.h), new Vec3(0, VIEJO.p.y + .3 * VIEJO.h, VIEJO.p.z));
  mundo.addBody(suelo);
  const todos = new Map(); let lista = [];
  function cuerpo(tam, h) {
    const b = new Body({ mass: PESO[tam] * (h / ALTO[tam]) ** 3, linearDamping: .2, angularDamping: .5, sleepSpeedLimit: .2, sleepTimeLimit: .45 });
    b.addShape(new Sphere(.425 * h), new Vec3(0, (.565 - CM) * h, 0)); b.addShape(new Sphere(.32 * h), new Vec3(0, (.36 - CM) * h, 0));
    for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) b.addShape(new Sphere(.05 * h), new Vec3(x * .13 * h, (.05 - CM) * h, z * .13 * h));
    return b;
  }
  const arriba = new Vec3(0, 1, 0), uu = new Vec3();
  // Si uno queda atorado contra una orilla, el peso de la base lo termina de levantar. Si en un rato no puede, se queda como está, para no gastar.
  mundo.addEventListener('preStep', () => { for (const d of lista) { const b = d.b; if (b.sleepState === Body.SLEEPING) continue; b.quaternion.vmult(arriba, uu); if (uu.y < .985) { b.angularVelocity.x -= uu.z * .11; b.angularVelocity.z += uu.x * .11; if (b.sleepState && uu.y < .95 && (d.terco = (d.terco || 0) + 1) < 600) b.wakeUp(); if (b.velocity.lengthSquared() > .09) d.terco = 0; } else d.terco = 0; } });
  // El espíritu también pesa, aunque poquito. Él se mueve solo y solo se suelta cuando algo lo golpea.
  const cuerpoE = new Body({ mass: .16, linearDamping: .3, angularDamping: .55, allowSleep: false, type: Body.KINEMATIC }), elEspiritu = { id: 'espiritu', b: cuerpoE, h: ALTO_E };
  cuerpoE.addShape(new Sphere(.085), new Vec3(0, .085 - ALTO_E * .45, 0)); cuerpoE.addShape(new Sphere(.065), new Vec3(0, .225 - ALTO_E * .45, 0));
  cuerpoE.addEventListener('collide', e => {
    const d = lista.find(d => d.b === e.body); if (!d) return; const a = d.b.position, b = cuerpoE.position, dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, l = Math.hypot(dx, dy, dz) || 1, v = d.b.velocity, w = cuerpoE.velocity, suya = (v.x * dx + v.y * dy + v.z * dz) / l;
    espiritu.golpe(d, suya - (w.x * dx + w.y * dy + w.z * dz) / l, suya, dx / l, dz / l);
  });
  const peso = { b: cuerpoE,
    soltar(rueda) { cuerpoE.type = Body.DYNAMIC; cuerpoE.fixedRotation = !rueda; cuerpoE.updateMassProperties(); }, tomar() { cuerpoE.type = Body.KINEMATIC; cuerpoE.velocity.setZero(); cuerpoE.angularVelocity.setZero(); cuerpoE.quaternion.set(0, 0, 0, 1); },
    seguir(x, y, z, dt) { const p = cuerpoE.position, k = dt ? 1 / dt : 0; cuerpoE.velocity.set(acotar((x - p.x) * k, -1, 1), acotar((y - p.y) * k, -1, 1), acotar((z - p.z) * k, -1, 1)); p.set(x, y, z); cuerpoE.aabbNeedsUpdate = true; },
    tapa(abajo, arriba_) { cuerpoE.shapes[0].collisionFilterMask = abajo ? -1 : 0; cuerpoE.shapes[1].collisionFilterMask = abajo && arriba_ ? -1 : 0; } };
  function aCasa(d) { d.b.velocity.setZero(); d.b.angularVelocity.setZero(); d.b.position.set(d.casa.x, d.casa.y + CM * d.h + .001, d.casa.z); d.b.quaternion.setFromEuler(0, d.vuelta, 0); d.b.sleep(); }

  /* ---------- en qué sitio va cada uno ---------- */
  const S = T.sitios, sitio = (x, y, z, r = 0) => ({ p: B(x, y, z), r });
  // Los proyectos: sobre las mesas, en el piso del centro y luego alrededor.
  const MESAS = [sitio(-1.155, .54, .745, .31), sitio(1.216, .458, .745, -.345), sitio(.2, -.02, 0, -.12), sitio(.62, -1.05, .491, -.2), sitio(1.95, .95, 0, -.6), sitio(-2.15, -.55, 0, .75), sitio(1.95, -.2, 0, -.7), sitio(-2.1, -1.4, 0, .8)];
  const REPISA = [sitio(1.2, 2.23, 2.215, 0), sitio(2.555, 1.75, 2.093, -.9), sitio(2.555, 1.25, 2.093, -.95), sitio(2.555, .75, 2.093, -1), sitio(2.555, .25, 2.093, -1.1), sitio(-2.1, 1.75, 0, .4), sitio(-1.75, -2, 0, .6), sitio(1.85, 1.7, 0, -.5)];
  // Los pequeños invaden el cuarto: piso, mesas, tarima, ventana. Cuando ya no caben, siguen en las repisas.
  let semilla = 41; const azar = (a, b) => { semilla = semilla * 16807 % 2147483647; return a + (b - a) * semilla / 2147483647; };
  const enMesa = ([cx, cy, rz], x, y) => [cx + x * Math.cos(rz) - y * Math.sin(rz), cy + x * Math.sin(rz) + y * Math.cos(rz)], M1 = MESA_A, M2 = MESA_B;
  // Lo que ya ocupa sitio: x, y y radio.
  const OCUPA = { piso: [[-.55, .62, .13], [-.36, .55, .11], [.62, -1.05, .24], [.2, -.02, .3], [-.22, -.75, .2], [-2.12, .95, .3], [-1.05, .95, .2], ...[.54, -1.1].flatMap(y => [-1.5, -1.3, -1.1, -.9, -.75].map(x => [x, y, .1])), ...[.48, -1.16].flatMap(y => [.78, .95, 1.15, 1.35, 1.54].map(x => [x, y, .1])), [1.35, 1.75, .2]],
    m1: [[-.3, .12, .19], [-.31, -.72, .19], [.27, .33, .08], [-.12, .38, .08], [.24, -.42, .1], [-.22, -.42, .17], [.31, .12, .1], [-.34, .62, .14], [.02, -.9, .08], [.02, -.68, .1], [0, .82, .29]],
    m2: [[-.2, .06, .21], [.1, .06, .21], [-.2, -.12, .2], [.1, -.12, .2], [-.29, -.5, .15], [.29, .42, .19], [-.33, .36, .08], [.27, -.72, .1], [0, -.72, .17], [.33, -.04, .12], [.02, .8, .29]] };
  const LIBRES = [], puestos = { piso: [], m1: [], m2: [] };
  function siembra(donde, n, x0, x1, y0, y1) {
    for (let i = 0, k = 0; i < n * 40 && k < n; i++) {
      const x = azar(x0, x1), y = azar(y0, y1);
      if (OCUPA[donde].some(o => Math.hypot(x - o[0], y - o[1]) < o[2] + .055) || puestos[donde].some(o => Math.hypot(x - o[0], y - o[1]) < .142)) continue;
      puestos[donde].push([x, y]); k++;
      const [a, b, z] = donde === 'piso' ? [x, y, 0] : [...enMesa(donde === 'm1' ? M1 : M2, x, y), .746];
      LIBRES.push(sitio(a, b, z, Math.atan2(-a, b + 4.35) * .75 + azar(-.45, .45)));
    }
  }
  const fijos = l => l.forEach(q => LIBRES.push(sitio(...q)));
  siembra('piso', 5, -.62, .72, -.7, 1); siembra('m1', 2, .0, .38, -.9, .9); siembra('m2', 2, -.38, .1, -.9, .9); fijos([[-.42, 1.18, .182, .3], [.42, 1.12, .182, -.2], [-2.65, 1.05, .55, .9]]);
  siembra('piso', 7, -.7, .75, -1.35, 1); siembra('m1', 3, -.38, .38, -.92, .92); siembra('m2', 3, -.38, .38, -.92, .92); fijos([[-2.65, .5, .55, 1.1], [1.1, 2.17, 1.815, .05], [1.3, 2.17, 1.815, -.25], [.6, 1.62, .182, -.4]]);
  siembra('piso', 14, -.75, .8, -1.7, 1); siembra('m1', 4, -.38, .38, -.92, .92); siembra('m2', 4, -.38, .38, -.92, .92); fijos([[-2.65, -.15, .55, 1.2], [-.64, 1.62, .182, .4], [1.5, 2.17, 1.815, -.5], [1.77, 2.17, .535, -.4], [1.61, 2.17, .935, -.1], [1.35, 2.17, 1.375, 0], [-2.65, -.7, .55, 1.2]]);
  siembra('piso', 34, -1.6, 1.75, -1.9, 1); siembra('piso', 26, -2.35, 2.2, -2.1, 1.5);
  const LLENO_REPISA = [[1.4, 2.02, .293], [-.96, -.56, .893], [1.45, 2.02, 1.193], [1.33, 2.02, 1.793], [1.5, 2.02, .593], [1.55, 2.02, 1.493]];
  for (const fila of [2.53, 2.665]) for (const z of [1.193, .893, 1.493, .593, 1.793, .293]) for (let y = -.86, i = 0; y < 1.98; y += .149, i++) if (!LLENO_REPISA.some(l => l[2] === z && y > l[0] - .05 && y < l[1] + .05)) LIBRES.push(sitio(fila, y, z, -1.25 + (i * 37 % 9 - 4) * .06));
  siembra('piso', 90, -2.4, 2.35, -2.5, 1.9);
  const MEDIANOS = [[-.61, 1.3, .182, .35], [.73, 1.3, .182, -.4], [1.81, 2.23, 1.815, -.4], [-1.05, .95, 0, .4], [2.58, -.3, 2.093, -1.1], [-1.05, -1.9, 0, .4], [.95, -1.75, 0, -.35], [1.35, 1.75, 0, -.2], [-1.6, 1.2, 0, .5], [2.05, .4, 0, -.8], [-2.2, .1, 0, .9], [2.05, -.75, 0, -.8], [-2.2, -1.05, 0, .9], [1.7, -1.75, 0, -.6], [-1.7, -1.9, 0, .6]].map(s => sitio(...s));

  /* ---------- poner, quitar, acomodar ---------- */
  // Dónde quedó cada uno, en este celular. Si se borra, vuelven a su sitio ideal.
  const SITIOS = 'illumi.taller.sitios'; let porGuardar = false;
  function leerSitios() { try { const x = JSON.parse(localStorage.getItem(SITIOS)) || {}; for (const id in x) { const g = x[id]; if (!Array.isArray(g) || g.length !== 8 || !g.every(Number.isFinite) || Math.abs(g[0]) > 3 || g[1] < 0 || g[1] > 3.2 || Math.abs(g[2]) > 3.2) delete x[id]; } return x; } catch { return {}; } }
  function guardarSitios() {
    porGuardar = false; const x = {}, r = n => Math.round(n * 1e4) / 1e4;
    for (const d of lista) if (!d.seVa) { const { p, q } = d.corrido || { p: d.b.position, q: d.b.quaternion }; x[d.id] = [r(p.x), r(p.y), r(p.z), r(q.x), r(q.y), r(q.z), r(q.w), (d.terminado ? 1 : 0) + (d.b.sleepState === Body.SLEEPING ? 0 : 2)]; }
    try { localStorage.setItem(SITIOS, JSON.stringify(x)); } catch { /* Sin espacio: solo se pierde el lugar. */ }
  }
  /** ¿Cabe uno de esa altura en ese sitio sin tocar a nadie? */
  function libre(s, h) { for (const d of todos.values()) { const p = d.b.position; if (Math.hypot(p.x - s.p.x, p.y - CM * d.h - s.p.y, p.z - s.p.z) < (h + d.h) * .43) return false; } return true; }
  /** Los que están apoyados encima de uno, y los que están encima de esos. */
  function encimaDe(d, van = new Set([d])) { for (const o of lista) if (!van.has(o) && o.b.position.y - d.b.position.y > d.h * .35 && o.b.position.distanceTo(d.b.position) < (o.h + d.h) * .56) { van.add(o); encimaDe(o, van); } return van; }
  // Mientras se mueve uno, los demás están firmes: ni se empujan ni se corren. Vuelven a ser livianos cuando ese se queda quieto, o si se lanza.
  let firmes = [], suelto = null;
  function afirmar(d) { aflojar(); d.corrido = null; const van = encimaDe(d); for (const o of lista) if (!van.has(o) && o.b.sleepState === Body.SLEEPING) { o.b.type = Body.KINEMATIC; firmes.push(o); } else if (o !== d && van.has(o)) o.b.wakeUp(); }
  function aflojar() { for (const o of firmes) { o.b.type = Body.DYNAMIC; o.b.velocity.setZero(); o.b.angularVelocity.setZero(); } firmes = []; suelto = null; }
  const nombres = new Map(), cercanos = new Map();
  /** Los sitios alrededor de un proyecto, del más cercano al más lejano. */
  function cercaDe(i) { if (i == null) return []; if (!cercanos.has(i)) { const p = MESAS[i].p; cercanos.set(i, LIBRES.filter(l => l.p.distanceTo(p) < .95).sort((a, b) => a.p.distanceTo(p) - b.p.distanceTo(p))); } return cercanos.get(i); }
  /** `quienes`: { grandes: [{ id, nombre, trazos, kanji, terminado }], hechos: [{ id, tam, kanji, proyecto }], viejo: trazos }. Los nuevos caen en su sitio. */
  function poner({ grandes, hechos, viejo }, nuevo) {
    const guardados = leerSitios(), quiero = new Map(), usados = new Set(), toma = (l, chico) => { for (const s of l) if (!usados.has(s)) { usados.add(s); return s; } return null; };
    let ia = 0, it = 0; const lugar = new Map();
    for (const g of grandes) { const i = g.terminado ? it++ : ia++, s = (g.terminado ? REPISA : MESAS)[i]; if (!s) continue; if (!g.terminado) lugar.set(g.id, i); quiero.set(g.id, { ...g, tam: 'g', h: g.terminado ? .42 : ALTO.g, s, otros: g.terminado ? REPISA : MESAS }); }
    let apilados = 0;
    for (const x of hechos) {
      const h = ALTO[x.tam] * (.96 + (x.id.charCodeAt(x.id.length - 1) % 9) / 100), suyos = cercaDe(lugar.get(x.proyecto));
      let s = x.tam === 'p' ? toma(suyos) || toma(LIBRES) : toma(MEDIANOS);
      if (!s) { const b = LIBRES[LIBRES.length - 1 - apilados % 100]; s = { p: b.p.clone().setY(.13 * (1 + Math.floor(apilados / 100))), r: b.r }; apilados++; }
      quiero.set(x.id, { ...x, h, s, otros: x.tam === 'p' ? [...suyos, ...LIBRES] : MEDIANOS });
    }
    for (const [id, d] of todos) if (!quiero.has(id) && !d.seVa) sacar(d);
    // Los que ya están no se mueven: su sitio ideal solo se usa con "Acomodar". Primero vuelven los que tienen lugar guardado; los demás buscan uno libre.
    const nuevos = [];
    for (const [id, q] of quiero) {
      let d = todos.get(id);
      const cambia = d && (d.tam !== q.tam || !!d.terminado !== !!q.terminado); if (cambia) { sacar(d); d = null; }
      if (!d) { d = { id, tam: q.tam, h: q.h, b: cuerpo(q.tam, q.h), crece: 1 }; if (q.tam === 'g') d.ojos = ojosNuevos(); nuevos.push({ d, q, cambia }); }
      d.kanji = q.kanji || 0; d.nombre = q.nombre; d.titulo = q.titulo; d.terminado = q.terminado; d.ideal = q.s;
      if (d.ojos && trazo?.d !== d) pintarOjos(d.ojos, q.trazos || []);
    }
    const entra = d => { mundo.addBody(d.b); todos.set(d.id, d); };
    for (const n of nuevos) {
      const g = !n.cambia && guardados[n.d.id]; if (!g || !!(g[7] & 1) !== !!n.d.terminado) continue;
      n.listo = true; n.d.casa = n.q.s.p; n.d.vuelta = n.q.s.r; entra(n.d); aCasa(n.d); n.d.b.position.set(g[0], g[1], g[2]); n.d.b.quaternion.set(g[3], g[4], g[5], g[6]); n.d.b.quaternion.normalize(); if (g[7] & 2) n.d.b.wakeUp();
    }
    for (const { d, q, cambia, listo } of nuevos) {
      if (listo) continue;
      const s = libre(q.s, d.h) ? q.s : q.otros.find(x => libre(x, d.h)) || q.s;
      d.casa = s.p; d.vuelta = s.r; entra(d); aCasa(d);
      if ((d.id === nuevo || cambia) && !quieto) { d.b.position.y += .55; d.crece = cambia ? 1 : .02; d.b.wakeUp(); d.b.angularVelocity.set(Math.random() * 5 - 2.5, 0, Math.random() * 5 - 2.5); }
    }
    if (trazo?.d !== elViejo) pintarOjos(elViejo.ojos, viejo || []);
    lista = [...todos.values()];
    for (const [id, b] of nombres) if (!todos.has(id) || todos.get(id).terminado) { b.remove(); nombres.delete(id); }
    for (const d of lista) if (d.tam === 'g' && !d.terminado) { let b = nombres.get(d.id); if (!b) { b = document.createElement('button'); b.type = 'button'; b.append(document.createElement('span')); b.onclick = () => acercar(todos.get(d.id)); letreros.append(b); nombres.set(d.id, b); } b.firstChild.textContent = d.nombre; }
    repartir(); acomodarTodos(true); if (!llegaron) { llegaron = true; espiritu.empezar(); visita(); mundo.addBody(cuerpoE); } revuelto(); if (nuevos.length) porGuardar = true; despertar();
    if (todos.has(nuevo) && !viaje) {
      presentar(todos.get(nuevo));
      espiritu.observar(() => todos.get(nuevo)?.b.position);
    }
  }
  /** Al nacer uno, la vista se gira hacia él y por un momento dice qué es. */
  let recien = null;
  function presentar(d) {
    if (d.tam === 'g') return;
    const yaw = Math.atan2(d.casa.x - ENTRADA.x, ENTRADA.z - d.casa.z), medio = Math.atan(Math.tan(camara.fov * Math.PI / 360) * camara.aspect);
    giro.tx = Math.abs(yaw) > medio * .72 ? acotar((yaw - Math.sign(yaw) * medio * .25) / maxYaw, -1, 1) : 0; giro.ty = 0;
    recien?.b.remove(); const b = document.createElement('span'); b.className = 'recien'; b.textContent = d.titulo; letreros.append(b); recien = { d, b };
    setTimeout(() => { if (recien?.b === b) recien = null; b.remove(); }, 5000);
  }
  function sacar(d) { for (const o of encimaDe(d)) if (o !== d) o.b.wakeUp(); if (firmes.length) aflojar(); mundo.removeBody(d.b); todos.delete(d.id); lista = lista.filter(x => x !== d); if (d.ojos) for (const o of d.ojos.ojos) { escena.remove(o.disco); o.t.dispose(); } }
  /** Reparte a cada uno en el grupo de su tamaño y su kanji. */
  function repartir() {
    for (const g of grupos.values()) g.lista = [];
    const cuenta = new Map(); for (const d of lista) { const k = d.tam + d.kanji; cuenta.set(k, (cuenta.get(k) || 0) + 1); }
    for (const [k, n] of cuenta) grupo(k[0], +k.slice(1), n).lista = [];
    for (const d of lista) { d.g = grupos.get(d.tam + d.kanji); d.n = d.g.lista.push(d) - 1; }
    for (const g of grupos.values()) g.malla.count = g.eco.count = g.lista.length;
    if (!manchas || manchas.instanceMatrix.count < lista.length) { if (manchas) escena.remove(manchas); manchas = new InstancedMesh(plano, new MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), Math.max(40, lista.length * 2)); manchas.frustumCulled = false; manchas.renderOrder = 1; escena.add(manchas); }
    manchas.count = lista.length;
  }
  const m4 = new Matrix4(), pV = new Vector3(), qV = new Quaternion(), eV = new Vector3(), qP = new Quaternion(), desde = new Vec3(), hasta = new Vec3();
  const golpe = { hit: null };
  /** Qué hay debajo de un punto. */
  function piso(x, y, z) { desde.set(x, y, z); hasta.set(x, y - 3.2, z); let alto = 0, d = Infinity; mundo.raycastAll(desde, hasta, { skipBackfaces: true }, r => { if (r.body === suelo && r.distance < d) { d = r.distance; alto = r.hitPointWorld.y; } }); return alto; }
  function acomodarTodos(todo) {
    lista.forEach((d, i) => {
      if (!todo && d.b.sleepState === Body.SLEEPING && d.puesto && d.crece === 1) return;
      d.puesto = d.b.sleepState === Body.SLEEPING;
      const e = d.h * d.crece; pV.copy(d.b.position); qV.copy(d.b.quaternion); m4.compose(pV, qV, eV.setScalar(e));
      d.g.malla.setMatrixAt(d.n, m4); d.g.malla.instanceMatrix.needsUpdate = true;
      const c = luzEn(pV); d.g.at.rr.setXYZW(d.n, c[0], c[1], c[2], c[3]); d.g.at.gg.setXYZW(d.n, c[4], c[5], c[6], c[7]); d.g.at.bb.setXYZW(d.n, c[8], c[9], c[10], c[11]); d.g.at.rr.needsUpdate = d.g.at.gg.needsUpdate = d.g.at.bb.needsUpdate = true;
      const y = piso(pV.x, pV.y, pV.z), lejos = Math.max(0, pV.y - CM * d.h - y), t = d.h * d.crece * (.82 + lejos * 1.4) * Math.max(0, 1 - lejos * 1.6);
      manchas.setMatrixAt(i, m4.compose(pV.setY(y + .003), qP, eV.set(t, 1, t)));
      if (d.ojos) ponerOjos(d.ojos, d.b.position, d.b.quaternion, e);
    });
    if (manchas) manchas.instanceMatrix.needsUpdate = true;
    if (comun.conSol.value) sombrear();
  }
  function sombrear() { pintor.setRenderTarget(viva); pintor.clear(); pintor.render(vivos, camSol); pintor.setRenderTarget(null); }

  /* ---------- los ojos ---------- */
  // Cada disco se apoya en la cara: se toca en tres puntos y toma su inclinación.
  const molde = new Mesh(GEO.g, new MeshBasicMaterial({ side: DoubleSide })); molde.updateMatrixWorld();
  const APOYO = OJOS.map(o => {
    const toque = (dx, dy) => { rayo.set(new Vector3(o.x + dx, o.y + dy - CM, 3), new Vector3(0, 0, -1)); return rayo.intersectObject(molde)[0]?.point.clone() || new Vector3(o.x + dx, o.y + dy - CM, .4); };
    const r = o.r * .9, a = toque(-r, -r / 2), n = toque(r, -r / 2).sub(a).cross(toque(0, r).sub(a)).normalize(), p = toque(0, 0).addScaledVector(n, .006);
    return { p, q: new Quaternion().setFromUnitVectors(new Vector3(0, 0, 1), n), r: o.r };
  });
  function ojosNuevos() {
    return { trazos: [], ojos: APOYO.map(a => {
      const c = document.createElement('canvas'); c.width = c.height = 192; const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
      const disco = new Mesh(new CircleGeometry(a.r, 36), new MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 })); disco.renderOrder = 2; disco.visible = false; escena.add(disco);
      return { hoja: c, t, disco };
    }) };
  }
  function ponerOjos(o, p, q, e) { o.ojos.forEach((x, i) => { x.disco.position.copy(APOYO[i].p).multiplyScalar(e).applyQuaternion(q).add(p); x.disco.quaternion.copy(q).multiply(APOYO[i].q); x.disco.scale.setScalar(e); x.disco.updateMatrixWorld(); }); }
  const elViejo = { id: 'daruma', tam: 'g', h: VIEJO.h, ojos: ojosNuevos(), b: { position: VIEJO.p.clone().setY(VIEJO.p.y + CM * VIEJO.h), quaternion: new Quaternion() }, vuelta: 0, fijo: true };
  ponerOjos(elViejo.ojos, elViejo.b.position, elViejo.b.quaternion, VIEJO.h);
  function entintar(o, i, crece = 1) {
    const { hoja: h, t, disco } = o.ojos[i], c = h.getContext('2d'), mios = o.trazos.filter(x => x.ojo === i);
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 192, 192); c.translate(96, 96); c.scale(96, 96);
    c.save(); c.beginPath(); c.arc(0, 0, LLENO + .02, 0, 7); c.clip(); c.fillStyle = c.strokeStyle = TINTA; c.lineCap = c.lineJoin = 'round';
    mios.forEach((x, k) => {
      const f = k === mios.length - 1 ? crece : 1; c.beginPath();
      // Un toque suelta una gota que llena el ojo, con el borde un poco irregular de la tinta.
      if (x.puntos.length < 2) { for (let q = 0; q <= 48; q++) { const g = q / 48 * Math.PI * 2, r = f * (LLENO - .03 + .013 * Math.sin(g * 3 + 1) + .009 * Math.sin(g * 7)); c.lineTo(Math.cos(g) * r, Math.sin(g) * r); } c.fill(); }
      else { c.lineWidth = .36; x.puntos.forEach(([u, v]) => c.lineTo(u / 100, v / 100)); c.stroke(); }
    });
    c.restore(); t.needsUpdate = true; disco.visible = mios.length > 0; despertar();
  }
  function pintarOjos(o, trazos) { if (JSON.stringify(trazos) === JSON.stringify(o.trazos)) return; o.trazos = structuredClone(trazos); o.ojos.forEach((_, i) => entintar(o, i)); }
  function gota(o, i) {
    if (quieto) return entintar(o, i);
    const t0 = performance.now(), sigue = () => { const t = Math.min(1, (performance.now() - t0) / 450); entintar(o, i, .15 + .85 * (1 - (1 - t) ** 3)); if (t < 1) requestAnimationFrame(sigue); };
    sigue();
  }

  /* ---------- los afiches ---------- */
  const cuelga = new Map(), cinta = new DataTexture(new Uint8Array([214, 198, 158, 255]), 1, 1); cinta.needsUpdate = true;
  const PAREDES = [...S.afiches.map((a, n) => ({ ...a, n })), { n: 24, f: 'p_atkins.jpg', w: .5, z: 2.88, y: 1.35, muro: 1 }, { n: 25, f: 'q_senal.jpg', w: .6, z: 2.86, y: .55, muro: 1 }, { n: 26, f: 'q_ventana.jpg', w: .5, z: 2.88, y: -.25, muro: 1 }];
  const papel = (t, tinte = 1) => { const m = material('papel', VISTA, {}, { MAPA: 1 }); m.uniforms = { ...capas.papel.mat.uniforms, mapa: { value: t }, tinte: { value: new Vector3(tinte, tinte, tinte) } }; return m; };
  const mCinta = papel(cinta), mMarco = papel(blanco, .012), mSombra = new MeshBasicMaterial({ map: mancha, transparent: true, depthWrite: false, opacity: .5 });
  /** Cuelga las imágenes: `mios` es un Map de número a { src, cuando } o { vacio }. Las demás son las que ya venían. */
  async function afiches(mios) {
    for (const a of PAREDES) {
      const mio = mios.get(a.n), clave = mio?.vacio ? 'vacio' : mio?.src || a.f, ya = cuelga.get(a.n);
      if (ya?.clave === clave) continue;
      if (ya) { escena.remove(ya.grupo); for (const m of ya.grupo.children) m.geometry.dispose(); ya.imagen?.dispose(); ya.t?.dispose(); }
      const c = { clave, grupo: new Group(), a, cuando: mio?.src ? mio.cuando || '0' : '' }; cuelga.set(a.n, c);
      if (clave === 'vacio') { c.w = a.w; c.h = a.w * 1.3; apilar(); despertar(); continue; }
      tex.loadAsync(mio?.src || new URL('afiches/' + a.f, import.meta.url).href).then(t => {
        if (cuelga.get(a.n) !== c) return t.dispose();
        const f = t.image.naturalHeight / t.image.naturalWidth, area = a.w * a.w * (mio ? 1.35 : f), w = mio ? Math.sqrt(area / f) : a.w, h = w * f, marco = a.marco && !mio;
        c.t = t; t.anisotropy = 4; c.w = w; c.h = h; c.grueso = marco ? .026 : HOJA;
        const pega = (geo, mat, dx, dy, dz, r = 0) => { const m = new Mesh(geo, mat); m.position.set(dx, dy, dz); m.rotation.z = r; c.grupo.add(m); return m; };
        const s = pega(new PlaneGeometry(w * 1.16, h * 1.12), mSombra, .012, -.018, .001); s.renderOrder = 0;
        if (marco) pega(new BoxGeometry(w + .05, h + .05, .02), mMarco, 0, 0, .012);
        c.imagen = papel(t);
        pega(new PlaneGeometry(w, h), c.imagen, 0, 0, marco ? .0235 : .0025);
        if (!marco) for (const [x, y] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) if (y > 0 || (a.n * 7 + x) % 5 > 1) pega(new PlaneGeometry(.056, .02), mCinta, x * (w / 2 - .012), y * (h / 2 - .008), .0037, -x * y * (.55 + (a.n * 13 % 7) * .08));
        apilar(); escena.add(c.grupo); despertar();
        if (ya && mio?.src) espiritu.observar(() => cuelga.get(a.n) === c ? c.p : null);
      }).catch(() => {});
    }
  }
  const HOJA = .005;
  /** Cada afiche va entero por delante de los que tapa: primero los que venían, luego los tuyos, del más viejo al más nuevo. */
  function apilar() {
    const van = [];
    for (const c of [...cuelga.values()].filter(c => c.w).sort((x, y) => (x.cuando ? 1 : 0) - (y.cuando ? 1 : 0) || (x.cuando < y.cuando ? -1 : x.cuando > y.cuando ? 1 : 0) || (y.a.y || 0) * !y.a.muro - (x.a.y || 0) * !x.a.muro || x.a.n - y.a.n)) {
      // Lo que ocupa en la pared, con el giro y las puntas de la cinta.
      const a = c.a, s = Math.abs(Math.sin(a.r || 0)), k = Math.cos(a.r || 0), an = (c.w * k + c.h * s) / 2 + .03, al = (c.h * k + c.w * s) / 2 + .03, x = a.muro ? a.y : a.x;
      let sale = 0;
      if (c.clave !== 'vacio') {
        for (const o of van) if (!o.muro === !a.muro && Math.abs(o.x - x) < o.an + an && Math.abs(o.z - a.z) < o.al + al) sale = Math.max(sale, o.sale + o.grueso);
        van.push({ muro: a.muro, x, z: a.z, an, al, sale, grueso: c.grueso });
      }
      ubicar(c, sale);
    }
  }
  function ubicar(c, sale) {
    const a = c.a, d = .004 + sale; c.p = a.muro ? B(DERECHA - d, a.y, a.z) : B(a.x, FONDO - d, a.z);
    c.q = new Quaternion().setFromEuler(new Euler(0, a.muro ? -Math.PI / 2 : 0, -(a.r || 0), 'YXZ')); c.grupo.position.copy(c.p); c.grupo.quaternion.copy(c.q);
  }

  // Lo que se ve por el ventanal: un barrio en tres distancias (poste y cables, techos de enfrente, ciudad). Cada una se corre distinto al mover la vista.
  const ESC_BARRIO = { cielo: [0.4089, 0.5839, 0.4384], sol: [0.6534, 0.7216, 0.5954], luces: [0.1817, 3.146, 1.1823] }, ESC_FUERA = 2.4;
  const fueraDe = [null, null, null], recorteFuera = await tex.loadAsync(MODELOS + 'afuera-m.webp'); recorteFuera.anisotropy = 4;
  const deNoche = () => acotar((.62 - luz.cielo[0]) / .5, 0, 1);
  async function iluminarBarrio() {
    const n = deNoche();
    await Promise.all(fueraDe.map(async (viejo, k) => {
      const [c, s, l] = await Promise.all([tex.loadAsync(`${MODELOS}afuera-cielo${k}.webp`), haySol() ? tex.loadAsync(`${MODELOS}afuera-sol${k}.webp`) : null, n > 0 ? tex.loadAsync(`${MODELOS}afuera-luces${k}.webp`) : null]);
      const t = hoja(c.image.width, c.image.height, { generateMipmaps: true, minFilter: LinearMipmapLinearFilter, anisotropy: 4 }), x = (a, q) => a.map(v => v * ESC_BARRIO[q][k]);
      sumar(t, [[c, x(luz.cielo.map(v => v * .58), 'cielo')], s && [s, x(luz.sol, 'sol').map(v => v * 2.1)], l && [l, x([.85 * n, .85 * n, .85 * n], 'luces')]].map(p => p || undefined), ESC_FUERA);
      for (const y of [c, s, l]) y?.dispose(); viejo?.dispose(); fueraDe[k] = t; afuera.material.uniforms['f' + k].value = t.texture;
    }));
  }
  const RUMBO_F = [33.5, 5].map(g => g * Math.PI / 180), adelante = new Vector3(-Math.sin(RUMBO_F[0]) * Math.cos(RUMBO_F[1]), Math.sin(RUMBO_F[1]), -Math.cos(RUMBO_F[0]) * Math.cos(RUMBO_F[1]));
  const derecha = new Vector3().crossVectors(adelante, new Vector3(0, 1, 0)).normalize(), haciaArriba = new Vector3().crossVectors(derecha, adelante);
  const afuera = new Mesh(new PlaneGeometry(14, 9), new ShaderMaterial({
    uniforms: { color: comun.color, f0: { value: negro }, f1: { value: negro }, f2: { value: negro }, m: { value: recorteFuera }, ojo: { value: ENTRADA }, fr: { value: adelante }, de: { value: derecha }, ar: { value: haciaArriba }, alto: { value: new Vector3() }, bajo: { value: new Vector3() }, n: { value: 0 }, lam: { value: new Vector3() } },
    vertexShader: 'varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }',
    fragmentShader: `varying vec3 w; uniform sampler2D f0, f1, f2, m; uniform vec3 ojo, fr, de, ar, alto, bajo, lam; uniform float n; ${TONO}
      float az(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float ru(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + vec2(1, 1)), f.x), f.y); }
      float nube(vec2 p){ return ru(p) * .5 + ru(p * 2.1 + 3.) * .27 + ru(p * 4.3 + 7.) * .15 + ru(p * 9. + 1.) * .08; }
      vec2 en(vec3 d, float D){ vec3 q = cameraPosition - ojo, p = q + d * ((D - dot(q, fr)) / dot(d, fr)); return .5 + .5 * vec2(dot(p, de), dot(p, ar)) / (D * vec2(.36397, .42463)); }
      vec3 l(sampler2D t, vec2 u){ return pow(texture2D(t, u).rgb, vec3(2.2)) * ${ESC_FUERA.toFixed(1)}; }
      void main(){
        vec3 d = normalize(w - cameraPosition); float e = clamp(d.y / .42, 0., 1.);
        vec2 c = vec2(atan(-d.x, -d.z) * 3.2, 0.) + vec2(d.y * 1.5, d.y * 11.); float nu = smoothstep(.48, .78, nube(c)) * smoothstep(.02, .2, d.y);
        vec3 x = mix(bajo, alto, pow(e, .62)); x = mix(x, bajo * mix(1.12, .8, n), nu * .55);
        vec2 u2 = en(d, 400.), u1 = en(d, 18.), u0 = en(d, 13.);
        x = x * (1. - texture2D(m, u2).b) + l(f2, u2); x = x * (1. - texture2D(m, u1).g) + l(f1, u1); x = x * (1. - texture2D(m, u0).r) + l(f0, u0);
        x = max(mix(vec3(dot(x, vec3(.3, .6, .1))), x, 1.28), 0.);
        // El vidrio devuelve un poco del cuarto.
        x = x * .93 + lam * vec3(.011, .008, .0055) * (.5 + .5 * smoothstep(.6, 2.9, w.y));
        gl_FragColor = vec4(tono(x), 1.);
      }` }));
  afuera.position.copy(B(-3.1, .5, 2.4)); afuera.rotation.y = Math.PI / 2; escena.add(afuera);
  // Los perfiles de la ventana, con el borde limpio: en lo horneado se mezclaban con el cielo claro.
  const perfiles = new Group(), mPerfil = new ShaderMaterial({ uniforms: { color: comun.color, cie: { value: new Vector3() }, lam: { value: new Vector3() } },
    vertexShader: 'varying vec3 n; void main(){ n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader: `varying vec3 n; uniform vec3 cie, lam; ${TONO} void main(){ gl_FragColor = vec4(tono(.0015 + cie * (abs(n.z) > .5 ? .014 : .003) + lam * vec3(.0025, .0017, .001)), 1.); }` });
  const perfil = (y, z, l, a) => { const m = new Mesh(new BoxGeometry(.058, a, l), mPerfil); m.position.copy(B(-2.78, y, z)); perfiles.add(m); };
  for (let i = 0; i < 6; i++) perfil(-2.6 + 4.15 * i / 5, 1.825, .04, 2.55);
  for (const z of [.565, 1.75, 3.085]) perfil(-.525, z, 4.15, .04);
  escena.add(perfiles);
  /** Si pasó un rato, la luz se pone al día. */
  function luces() {
    uDaruma.kSol.value.set(...COLOR_SOL.map((x, i) => x * luz.sol[i])); uDaruma.kLam.value.set(...luz.lampara);
    const u = afuera.material.uniforms, n = deNoche(), s = luz.sol[0], tibio = acotar(1.15 - Math.abs(luz.cielo[0] - .8) * 1.9, 0, 1) * (s > .02 ? 1 : .3), [r, g, b] = luz.cielo;
    const k = 1 - .55 * n; u.alto.value.set(k * r * (.13 + .12 * tibio), k * g * (.31 + .02 * tibio), k * b * .74); u.bajo.value.set(r * (.6 + .7 * tibio) + n * .05, g * (.86 - .02 * tibio) + n * .034, b * (1.08 - .62 * tibio) + n * .032);
    u.n.value = n; u.lam.value.set(...luz.lampara); mPerfil.uniforms.cie.value.set(...luz.cielo); mPerfil.uniforms.lam.value.set(...luz.lampara);
  }
  luces(); await iluminarBarrio();
  // El espíritu de papel.
  const arte = pintar({ TONO, SOMBRA, uniformes: uDaruma, mancha });
  escena.add(arte.todo); vivos.add(arte.eco);
  // Por dónde no pueden pasar, visto desde arriba (x, z): lo que hay en el piso, las patas de las mesas, la tarima y los muebles.
  const NO_PASA = [...OCUPA.piso.filter(o => o[2] !== .3 || o[0] < 0).map(([x, y, r]) => [x, -y, r]), ...[MESA_A, MESA_B].flatMap(([x, y, rz]) => [-1, 1].map(s => [x - Math.sin(rz) * s * .82, -(y + s * .82), .37, .04])), [.08, -1.632, .81, .57], [1.47, -2.25, .55, .2], [DERECHA - .2, -.535, .2, 1.5]];
  // Los sitios que le gustan (x, z, altura): el borde de la ventana, las mesas y el banco, la cabeza del daruma grande y la repisa, dónde esconderse y los papeles del piso.
  const mesa_ = (m, x, y) => { const [a, b] = enMesa(m, x, y); return [a, -b, .745]; };
  const SITIOS_ = { ventana: [-.3, .2, .75, 1.3].map(z => [-2.61, z, .55]), mesa: [mesa_(MESA_A, .1, -.2), mesa_(MESA_A, .38, -.55), mesa_(MESA_A, .36, .55), mesa_(MESA_B, -.36, -.72), mesa_(MESA_B, -.1, .42), mesa_(MESA_B, .24, -.45), mesa_(MESA_B, -.06, .69), [.545, 1.05, .491]], vista: [[0, VIEJO.p.z + .06, VIEJO.p.y + VIEJO.h], [1.3, -2.17, 1.815]], escondite: [[.55, -1.98, .182], [-.55, -1.98, .182], [-.45, -.86, 0]], papeles: [[-.28, 1.12, 0], [.1, 1.28, 0], [-.42, .92, 0]] };
  const rayo2 = (a, b) => { let k = null; mundo.raycastAll(desde.copy(a), hasta.copy(b), {}, x => { if (x.body === suelo && (!k || x.distance < k.distance)) k = { distance: x.distance, y: x.hitPointWorld.y }; }); return k; };
  // Un toquecito del espíritu mece al daruma, pero no lo cambia de sitio: al rato queda donde estaba.
  const mecidos = new Map();
  function toque_(d, x, z) {
    if (!todos.has(d.id) || preso === d) return; const b = d.b; if (!mecidos.has(d)) mecidos.set(d, { p: b.position.clone(), q: b.quaternion.clone(), t: 0 }); mecidos.get(d).t = 0;
    b.wakeUp(); b.angularVelocity.x += z * 6; b.angularVelocity.z -= x * 6; b.velocity.x += x * .1; b.velocity.z += z * .1;
  }
  function volver(dt) {
    for (const [d, m] of mecidos) {
      if (!todos.has(d.id) || preso === d || d.b.position.distanceTo(m.p) > .3) { mecidos.delete(d); continue; }
      m.t += dt; if (m.t < 1.5) continue;
      const k = Math.min(1, (m.t - 1.5) / .8), p = d.b.position; p.x += (m.p.x - p.x) * k * .2; p.z += (m.p.z - p.z) * k * .2; d.b.quaternion.slerp(m.q, k * .2, d.b.quaternion);
      if (k === 1) { p.copy(m.p); d.b.quaternion.copy(m.q); d.b.velocity.setZero(); d.b.angularVelocity.setZero(); d.b.sleep(); d.puesto = false; mecidos.delete(d); acomodarTodos(false); }
    }
  }
  const pA = new Vector3(), pB = new Vector3(), espiritu = vida(arte, { tramo: volumen.pasa, ocupado: NO_PASA, sitios: SITIOS_, camara, toque: toque_, cuerpo: peso,
    // La punta de su cabeza y hacia dónde apunta.
    cima(d) { if (!todos.has(d.id)) return null; const p = d.b.position, k = (.985 - CM) * d.h; d.b.quaternion.vmult(arriba, uu); return { x: p.x + uu.x * k, y: p.y + uu.y * k, z: p.z + uu.z * k, ux: uu.x, uy: uu.y, uz: uu.z }; },
    /** Lo va a correr un poquito: se acuerda de dónde lo dejaste tú, y ese es el lugar que se guarda. */
    corre(d, vuelve) { if (vuelve) d.corrido = null; else d.corrido ||= { p: d.b.position.clone(), q: d.b.quaternion.clone() }; },
    solo: () => sinTocar > 150,
    darumas: () => lista.map(d => ({ d, x: d.b.position.x, y: d.b.position.y - CM * d.h, z: d.b.position.z, h: d.h, v: d.b.sleepState === Body.SLEEPING || mecidos.has(d) ? 0 : d.b.velocity.length(), preso: d === preso })),
    alto: (x, y, z) => rayo2(pA.set(x, y, z), pB.set(x, -.2, z))?.y ?? 0, pasa: (a, b) => !rayo2(a, b) }, luzEn, { quieto });
  let espirituAntes = 0, llegaron = false;
  async function ponerHora() {
    if (Date.now() - cuando < 15 * 60e3) return;
    cuando = Date.now(); luz = luzDe(new Date()); comun.conSol.value = haySol() ? 1 : 0; luces();
    for (const n of Object.keys(capas)) await iluminar(n).catch(() => {});
    for (const c of cuelga.values()) for (const m of c.grupo.children) if (m.material.uniforms?.base) { m.material.uniforms.base = capas.papel.mat.uniforms.base; m.material.uniforms.sol = capas.papel.mat.uniforms.sol; }
    await iluminarBarrio().catch(() => {}); await reflejos().catch(() => {}); acomodarTodos(true); if (llegaron) espiritu.volverALuz(); despertar();
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) ponerHora(); });
  caja.append(lienzo, letreros);

  /* ---------- cámara ---------- */
  // Si el equipo se queda corto baja la nitidez, pero solo mientras algo se mueve: en reposo siempre se ve nítido.
  const NITIDO = 2; let calidad = NITIDO, puesta = NITIDO, previo = 0, sirve = true, reposo = 0, cuadros = [], antes = 0, resto = 0, maxYaw = .4, maxPit = .05;
  function visita() {
    if (quieto || !llegaron) return;
    try {
      const ahora = Date.now(), ultima = Number(localStorage.getItem('illumi.taller.visita'));
      if (ultima && ahora - ultima >= 4 * 3600000) espiritu.bienvenida();
      localStorage.setItem('illumi.taller.visita', String(ahora));
    } catch {} // Funciona también sin almacenamiento local.
  }
  function enfocar(q) { puesta = q; pintor.setPixelRatio(Math.min(devicePixelRatio, q)); pintor.setSize(W, H, false); }
  function medir() {
    W = caja.clientWidth || 1; H = caja.clientHeight || 1;
    enfocar(puesta);
    camara.aspect = W / H; const v = W < H ? 62 : Math.min(58, 2 * Math.atan(Math.tan(31 * Math.PI / 180) / camara.aspect) * 180 / Math.PI + 4);
    camara.fov = v; camara.updateProjectionMatrix();
    const medioH = Math.atan(Math.tan(v * Math.PI / 360) * camara.aspect), medioV = v * Math.PI / 360;
    maxYaw = Math.max(.04, 41.3 * Math.PI / 180 - medioH); maxPit = Math.max(.01, 34.4 * Math.PI / 180 - medioV); despertar();
  }
  function contar(ahora) {
    if (antes && ahora - antes < 400) cuadros.push(ahora - antes);
    if (cuadros.length < 50) return;
    // El cuadro típico, no el promedio: unos tirones al abrir no cuentan. Si bajar no ayudó, se devuelve y no insiste.
    const tipico = cuadros.sort((x, y) => x - y)[25]; cuadros = []; if (tipico <= 26 || !sirve || devicePixelRatio <= 1) return;
    if (previo && tipico > previo * .85) { calidad = Math.min(NITIDO, calidad + .5); sirve = false; } else if (calidad > 1.5) { previo = tipico; calidad -= .5; }
  }
  const mira = new Vector3(), v = new Vector3(), RUMBO = MIRA.clone().sub(ENTRADA), PIT0 = Math.atan2(RUMBO.y, -RUMBO.z);
  function acomodar() {
    if (viaje) { viaje.camino.getPoint(suave(viaje.t), camara.position); mira.lerpVectors(viaje.desde, viaje.hasta, suave(Math.min(1, viaje.t * 1.25))); }
    else {
      const yaw = giro.x * maxYaw, pit = PIT0 - giro.y * maxPit;
      camara.position.set(ENTRADA.x + giro.x * .2, ENTRADA.y + giro.y * .06, ENTRADA.z);
      mira.set(Math.sin(yaw) * Math.cos(pit), Math.sin(pit), -Math.cos(yaw) * Math.cos(pit)).multiplyScalar(4).add(camara.position);
    }
    camara.lookAt(mira); camara.updateMatrixWorld();
  }
  function rotular() {
    for (const [id, b] of nombres) {
      const d = todos.get(id); if (!d) continue;
      v.copy(d.b.position); v.y += (1.02 - CM) * d.h; v.project(camara);
      const an = b.offsetWidth / 2, fuera = Math.abs(v.x) > 1.25 || v.z > 1, x = acotar((v.x + 1) / 2 * W, an + 10, W - an - 10);
      b.style.visibility = fuera ? 'hidden' : ''; b.style.transform = `translate(${x - an}px,${(1 - v.y) / 2 * H - b.offsetHeight - 5}px)`;
    }
  }
  function rotularNuevo() {
    if (!recien) return; const { d, b } = recien; v.copy(d.b.position); v.y += (1.05 - CM) * d.h; v.project(camara);
    const an = b.offsetWidth / 2, x = acotar((v.x + 1) / 2 * W, an + 10, W - an - 10); b.style.transform = `translate(${x - an}px,${(1 - v.y) / 2 * H - b.offsetHeight - 6}px)`;
  }
  const PASO = 1 / 120; let desorden = false, soloEspiritu = false, sinTocar = 0, lento = 16;
  function cuadro(ahora) {
    raf = 0; if (!visible) return;
    // Si solo se mueve el espíritu va a toda velocidad, o a la mitad si el celular no alcanza o si nadie toca hace un minuto. Si descansa bastan 20 cuadros por segundo.
    if (soloEspiritu && !toque && !viaje && antes && ahora - antes < (espiritu.calma() ? 46 : lento > 21 || sinTocar > 60 ? 30 : 12)) return despertar();
    if (soloEspiritu && sinTocar < 60 && !espiritu.calma() && antes && ahora - antes < 200) lento += (ahora - antes - lento) * .03; if (toque || viaje) sinTocar = 0;
    const dt = Math.min(.05, (ahora - (antes || ahora - 16)) / 1000);
    if (!soloEspiritu) contar(ahora); antes = ahora;
    const k = 1 - Math.exp(-dt * 9);
    giro.x += (giro.tx - giro.x) * k; giro.y += (giro.ty - giro.y) * k;
    let sigue = Math.abs(giro.tx - giro.x) + Math.abs(giro.ty - giro.y) > .0008 || !!toque;
    const f = viaje && viaje.t < 1 && viaje; if (f) { f.t = quieto ? 1 : Math.min(1, f.t + dt / f.dura); sigue = true; }
    const activos = preso || espiritu.fisico() || lista.some(d => d.b.sleepState !== Body.SLEEPING || d.crece !== 1 || d.seVa);
    if (activos) {
      resto = Math.min(resto + dt, .034); while (resto >= PASO) { if (preso) empujar(); mundo.step(PASO); resto -= PASO; }
      for (const d of [...lista]) {
        if (d.seVa) { d.seVa.t += dt / 1.3; d.crece = Math.max(.001, 1 - suave(Math.min(1, d.seVa.t))); if (d.seVa.t >= 1) { sacar(d); repartir(); acomodarTodos(true); d.seVa.fin(); } }
        else if (d.crece < 1) d.crece = Math.min(1, d.crece + dt * 3.4);
        if (d.b.position.y < -1 || Math.abs(d.b.position.x) > 3.2) aCasa(d);
        // Si lleva rato temblando en el mismo punto, ya está quieto: se duerme, para no gastar.
        if (d.b.sleepState === Body.SLEEPING || d === preso || mecidos.has(d) || !d.ancla || d.ancla.p.distanceTo(d.b.position) > .012) d.ancla = { p: d.b.position.clone(), t: 0 }; else if ((d.ancla.t += dt) > 6) { d.b.sleep(); d.ancla = null; }
      }
      if (suelto && (suelto.b.sleepState === Body.SLEEPING || !todos.has(suelto.id) || ahora - suelto.cuando > 5000)) aflojar();
      acomodarTodos(false); sigue = true; porGuardar = true;
    } else if (porGuardar) { guardarSitios(); revuelto(); }
    const paseando = espiritu.paso(espirituAntes ? Math.min(.05, (ahora - espirituAntes) / 1000) : .016); espirituAntes = ahora;
    if (paseando) { sinTocar += dt; if (comun.conSol.value && !activos) sombrear(); }
    if (mecidos.size) { volver(dt); sigue = true; }
    soloEspiritu = paseando && !sigue; sigue ||= paseando;
    reposo = soloEspiritu ? reposo + dt : 0; const q = !sigue || reposo > .25 ? NITIDO : sigue && !soloEspiritu ? calidad : puesta; if (q !== puesta) enfocar(q);
    acomodar(); rotular(); rotularNuevo(); pintor.render(escena, camara);
    if (f && f.t === 1) f.fin?.();
    if (sigue) despertar(); else antes = 0;
  }
  // Solo se dibuja cuando algo se mueve: así no gasta batería.
  function despertar() { raf ||= requestAnimationFrame(cuadro); }

  function viajar(puntos, hasta_, dura, fin) { caja.classList.add('yendo'); viaje = { t: 0, dura, desde: mira.clone(), hasta: hasta_, fin, camino: new CatmullRomCurve3([camara.position.clone(), ...puntos]) }; despertar(); }
  /** La cámara se para frente a un daruma, a la distancia justa para que quepa su cara. */
  function acercar(d) {
    if (viaje || !d) return;
    if (!d.fijo) aCasa(d);
    const c = new Vector3().copy(d.b.position); c.y += (.52 - CM) * d.h;
    const tan = Math.tan(camara.fov / 2 * Math.PI / 180), lejos = Math.max(d.h * .86 / tan, d.h * .62 / (tan * Math.min(1, camara.aspect)));
    const frente = new Vector3(Math.sin(d.vuelta), 0, Math.cos(d.vuelta)), haciaMi = ENTRADA.clone().sub(c).setY(0).normalize(), dir = frente.multiplyScalar(.55).add(haciaMi).normalize();
    const fin = c.clone().addScaledVector(dir, lejos); fin.y += d.h * .16; const medio = camara.position.clone().lerp(fin, .55); medio.y += .12;
    c.y -= d.h * .1;
    viajar([medio, fin], c, 1.4, () => { cerca = d; caja.classList.add('cerca'); alAcercar(d.id); });
  }
  /** La cámara regresa a la entrada por donde vino. */
  function regresar() {
    if (!viaje) return;
    if (cerca) { cerca = null; caja.classList.remove('cerca'); alAcercar(null); }
    const ida = viaje; viaje = { t: 0, dura: 1.1, desde: ida.hasta, hasta: ida.desde, camino: new CatmullRomCurve3([...ida.camino.points].reverse()), fin: () => { viaje = null; caja.classList.remove('yendo'); despertar(); } };
    despertar();
  }

  /* ---------- manos ---------- */
  const punto = new Vector2(), objetivo = new Vector3(); let toque = null, trazo = null, preso = null;
  function apuntar(e) { const q = lienzo.getBoundingClientRect(); punto.set((e.clientX - q.left) / q.width * 2 - 1, 1 - (e.clientY - q.top) / q.height * 2); rayo.setFromCamera(punto, camara); }
  const R = rayo.ray;
  /** A qué distancia está lo primero que hay en el camino, sin contar los darumas. */
  function lejosFijo() { desde.copy(R.origin); hasta.copy(R.origin).vadd(new Vec3(R.direction.x * 9, R.direction.y * 9, R.direction.z * 9), hasta); let r = null; mundo.raycastAll(desde, hasta, { skipBackfaces: true }, x => { if (x.body === suelo && (!r || x.distance < r.d)) r = { d: x.distance, p: x.hitPointWorld.clone(), n: x.hitNormalWorld.clone() }; }); return r; }
  function daruma(dedo = true) {
    let mejor = null, cual = Infinity; const pared = lejosFijo()?.d ?? 99;
    for (const d of [...lista, elViejo]) {
      v.copy(d.b.position); v.y += (.53 - CM) * d.h; const l = v.distanceTo(R.origin), falta = R.distanceToPoint(v) - d.h * .47, holgura = dedo && !d.fijo ? l * .012 : 0;
      if (falta > holgura || l > pared + d.h * (d.fijo ? 1 : .9)) continue;
      const nota = l + Math.max(0, falta) * 20; if (nota < cual) { cual = nota; mejor = d; }
    }
    return mejor;
  }
  /** ¿Cayó el dedo sobre el espíritu, si nada lo tapa? */
  function alEspiritu() {
    let mejor = null, cual = Infinity; const pared = lejosFijo()?.d ?? 99, d = daruma(false), tapa = d ? d.b.position.distanceTo(R.origin) : 99;
    for (const x of espiritu.grupo) { const l = x.c.distanceTo(R.origin), falta = R.distanceToPoint(x.c) - x.R * 1.3; if (falta > l * .012 || l > pared + .15 || l > tapa) continue; if (l + falta * 20 < cual) { cual = l + falta * 20; mejor = x; } }
    return mejor;
  }
  function afiche() {
    let r = null, cerca_ = Infinity;
    for (const [n, c] of cuelga) {
      if (!c.p) continue;
      const nor = v.set(0, 0, 1).applyQuaternion(c.q), t = c.p.clone().sub(R.origin).dot(nor) / R.direction.dot(nor); if (t <= 0 || t >= cerca_) continue;
      const q = R.origin.clone().addScaledVector(R.direction, t).sub(c.p).applyQuaternion(c.q.clone().invert());
      if (Math.abs(q.x) < c.w / 2 && Math.abs(q.y) < c.h / 2) { cerca_ = t; r = { n, vacio: c.clave === 'vacio', mio: c.clave !== c.a.f }; }
    }
    return r;
  }
  function ojoEn(e, d) {
    apuntar(e);
    for (let i = 0; i < 2; i++) { const x = d.ojos.ojos[i].disco, antes_ = x.visible; x.visible = true; const uv = rayo.intersectObject(x)[0]?.uv; x.visible = antes_; if (uv) return { i, p: [Math.round((uv.x * 2 - 1) * 100), Math.round((1 - uv.y * 2) * 100)] }; }
    return null;
  }
  // El que se levanta va a donde apunta el dedo, encima de lo que haya ahí, pero choca con todo.
  function seguir() {
    const r = lejosFijo(), h = preso.h; if (!r) return;
    objetivo.set(r.p.x, r.p.y, r.p.z); if (r.n.y > .6) objetivo.y += h * .3 + .06; else objetivo.addScaledVector(v.set(r.n.x, r.n.y, r.n.z), h * .5);
    // Si el dedo pasa por encima del espíritu, el daruma va a su misma distancia: así le pega, en vez de pasar por detrás.
    if (preso !== elEspiritu) { const c = espiritu.grupo[0].c, l = R.direction.dot(v.copy(c).sub(R.origin)), k = suave(acotar(1.6 - R.distanceToPoint(c) / (h * .43 + .12), 0, 1)); if (k && l > 0 && l < r.d) { R.at(l, v); objetivo.lerp(v, k); } }
    objetivo.x = acotar(objetivo.x, -DERECHA + h * .5, DERECHA - h * .5); objetivo.y = acotar(objetivo.y, h * .3, 3); objetivo.z = acotar(objetivo.z, -FONDO + h * .5, 2.6);
  }
  function empujar() {
    const b = preso.b, dx = objetivo.x - b.position.x, dz = objetivo.z - b.position.z, l = Math.hypot(dx, dz), a = Math.min(l, .16) / (l || 1); let alto = objetivo.y, choca = false;
    // Si hay otros en el camino, pasa por arriba.
    for (const o of firmes) {
      const p = o.b.position, junta = (o.h + preso.h) * .45, cima = p.y + (1 - CM) * o.h + preso.h * .3; if (p.y > b.position.y + o.h || cima < objetivo.y) continue;
      if (Math.min(Math.hypot(p.x - b.position.x, p.z - b.position.z), Math.hypot(p.x - b.position.x - dx * a, p.z - b.position.z - dz * a)) < junta) { alto = Math.max(alto, cima); if (b.position.y < cima - .04) choca = true; }
    }
    v.set(choca ? dx * .12 : dx, alto - b.position.y, choca ? dz * .12 : dz).multiplyScalar(12).clampLength(0, 3.4);
    if (preso !== elEspiritu) { b.angularVelocity.x += (v.z - b.velocity.z) * .1; b.angularVelocity.z -= (v.x - b.velocity.x) * .1; } b.angularVelocity.scale(.985, b.angularVelocity);
    b.quaternion.vmult(arriba, uu); b.angularVelocity.x -= uu.z * .4; b.angularVelocity.z += uu.x * .4; b.velocity.set(v.x, v.y, v.z); b.wakeUp();
  }
  function revuelto() { const x = lista.some(d => !d.corrido && Math.hypot(d.b.position.x - d.ideal.p.x, d.b.position.z - d.ideal.p.z) > .06); if (x !== desorden) { desorden = x; alDesordenar(x); } }
  lienzo.onpointerdown = e => {
    if (toque) return;
    lienzo.setPointerCapture(e.pointerId);
    if (cerca) { const o = cerca.terminado ? null : ojoEn(e, cerca); if (o) { toque = { ojo: true }; trazo = { d: cerca, ojo: o.i, puntos: [o.p] }; } return; }
    if (viaje) return;
    apuntar(e); const tocado = alEspiritu(); toque = { x: e.clientX, y: e.clientY, gx: giro.tx, gy: giro.ty, d: tocado ? null : daruma(), tocado, movido: false }; despertar();
  };
  lienzo.onpointermove = e => {
    if (!toque) return;
    if (trazo) {
      const o = ojoEn(e, trazo.d), u = trazo.puntos.at(-1); if (o?.i !== trazo.ojo || Math.hypot(o.p[0] - u[0], o.p[1] - u[1]) < 7) return;
      if (trazo.puntos.length === 1) trazo.d.ojos.trazos.push({ ojo: trazo.ojo, puntos: trazo.puntos });
      trazo.puntos.push(o.p); entintar(trazo.d.ojos, trazo.ojo); return;
    }
    const dx = e.clientX - toque.x, dy = e.clientY - toque.y;
    if (!toque.movido && Math.hypot(dx, dy) < 8) return;
    toque.movido = true;
    const lleva = toque.tocado && !quieto ? elEspiritu : toque.d;
    if (lleva && !lleva.fijo) { if (preso !== lleva) { preso = lleva; afirmar(preso); if (lleva === elEspiritu) espiritu.agarrar(); } apuntar(e); seguir(); preso.b.wakeUp(); }
    else { const ancho = Math.min(W, 520); giro.tx = acotar(toque.gx - dx / ancho * 1.5, -1, 1); giro.ty = acotar(toque.gy + dy / ancho * 1.6, -1, 1); }
    despertar();
  };
  lienzo.onpointerup = lienzo.onpointercancel = e => {
    if (!toque) return; const t = toque; toque = null;
    if (trazo) { const x = trazo; trazo = null; if (x.puntos.length === 1) { if (e.type !== 'pointerup') return; x.d.ojos.trazos.push({ ojo: x.ojo, puntos: x.puntos }); gota(x.d.ojos, x.ojo); } alPintar(x.d.id, structuredClone(x.d.ojos.trazos)); return; }
    if (preso === elEspiritu) { const w = cuerpoE.velocity; preso = null; aflojar(); espiritu.soltar(Math.hypot(w.x, w.z)); return despertar(); }
    if (preso) { const b = preso.b; if (Math.hypot(b.velocity.x, b.velocity.z) > 1.3) aflojar(); else { suelto = preso; suelto.cuando = performance.now(); } preso = null; setTimeout(revuelto, 60); setTimeout(() => { revuelto(); guardarSitios(); }, 2500); return despertar(); }
    if (t.movido || e.type !== 'pointerup') return;
    if (t.tocado) { sinTocar = 0; if (!quieto) espiritu.asustar(); return despertar(); }
    if (t.d) { if (t.d.tam === 'g') return acercar(t.d); if (firmes.length) aflojar(); const b = t.d.b; b.wakeUp(); b.angularVelocity.x += R.direction.z * 6; b.angularVelocity.z -= R.direction.x * 6 + Math.random() * 2 - 1; despertar(); return alTocar({ id: t.d.id }); }
    apuntar(e); const a = afiche(); alTocar(a && { afiche: a });
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden && porGuardar) guardarSitios(); });
  new ResizeObserver(() => { if (visible && caja.clientWidth) medir(); }).observe(caja);
  medir();
  // Un paneo corto al entrar: enseña el cuarto y mide la fluidez.
  if (!quieto) { giro.x = -.6; giro.y = .4; }

  return {
    lienzo, poner, afiches, regresar, acercar: id => acercar(id === 'daruma' ? elViejo : todos.get(id)),
    ordenar() { aflojar(); for (const d of lista) { d.corrido = null; d.casa = d.ideal.p; d.vuelta = d.ideal.r; aCasa(d); } guardarSitios(); acomodarTodos(true); desorden = false; alDesordenar(false); despertar(); },
    borrarUltimo() { if (!cerca) return; const o = cerca.ojos, u = o.trazos.pop(); if (u) { entintar(o, u.ojo); alPintar(cerca.id, structuredClone(o.trazos)); } },
    /** Se va del cuarto: hace una reverencia y se encoge. */
    despedir(id) { const d = todos.get(id); return new Promise(si => { if (!d || quieto) return si(); d.b.wakeUp(); d.b.angularVelocity.set(4.5, 0, 0); setTimeout(() => { d.seVa = { t: 0, fin: si }; d.b.wakeUp(); despertar(); }, 900); despertar(); }); },
    /** Un brinco de alegría. */
    brincar(id) { const d = todos.get(id); if (!d || quieto) return; d.b.wakeUp(); d.b.velocity.y = 1.6; d.b.angularVelocity.set(0, 0, 1.5); despertar(); },
    /** Al volver de un proyecto la cámara sube; al salir del Taller deja de dibujar. */
    mostrar(si) { if (!si && porGuardar) guardarSitios(); if (visible !== si && si) visita(); visible = si; antes = 0; if (si) { sinTocar = 0; medir(); ponerHora(); if (viaje?.t === 1) regresar(); } },
    pruebas: { espiritu, arte, cuadro, escena, rayo(x, y) { apuntar({ clientX: x, clientY: y }); return [lejosFijo()?.d, daruma()?.id, daruma()?.tam]; }, mundo, lista: () => lista, giro, camara, pintor, todos, despertar },
  };
}
