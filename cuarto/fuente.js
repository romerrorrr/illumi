// El estudio en 3D: sirve para entrar, escoger mesa y pintarle los ojos al Daruma.
// La luz ya viene pintada en las texturas, así el celular no calcula ninguna sombra. Son tres por parte (cielo, sol y
// lámparas) y se suman una sola vez al abrir, según la hora del celular.
import { WebGLRenderer, Scene, PerspectiveCamera, Vector3, Vector2, Raycaster, Mesh, BoxGeometry, CircleGeometry, MeshBasicMaterial,
  TextureLoader, CanvasTexture, SRGBColorSpace, NoToneMapping, CatmullRomCurve3, DoubleSide, ShaderMaterial, WebGLRenderTarget,
  PlaneGeometry, OrthographicCamera, LinearMipmapLinearFilter, LinearFilter } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const PARTES = ['piso', 'cuarto', 'cosas', 'fondo', 'daruma', 'revista', 'expo'];
const MODELOS = new URL('modelo/', import.meta.url).href;
// Blender mide con Z hacia arriba; aquí (x, z, -y).
const PUESTOS = [
  { centro: new Vector3(-1.14, .78, 1.12), letrero: new Vector3(-1.0, 1.02, 1.0) },
  { centro: new Vector3(1.16, .78, 1.0), letrero: new Vector3(1.02, 1.14, .9) },
];
const ENTRADA = new Vector3(0, 1.72, 4.68), MIRA = new Vector3(0, 1.02, -1.3);
// Los ojos del Daruma: centro y radio de lo blanco.
const OJOS = [{ x: -.3687, y: 1.6326, r: .1342 }, { x: .349, y: 1.6489, r: .1396 }];
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const suave = t => t * t * (3 - 2 * t);
const TINTA = '#15110f', LLENO = .86;

/* ---------- la hora ---------- */
// [hora, cielo, sol, lámparas]. Entre una y otra la luz cambia poco a poco.
const HORAS = [
  [0, [.035, .045, .085], [0, 0, 0], 1.9],
  [5.2, [.035, .045, .085], [0, 0, 0], 1.9],
  [6.4, [.24, .28, .44], [.10, .045, .03], 1.1],
  [7.6, [.72, .82, 1.04], [.62, .52, .46], .35],
  [10, [1.3, 1.32, 1.38], [1.0, 1.12, 1.42], .12],
  [14, [1.28, 1.28, 1.28], [1.15, 1.17, 1.28], .3],
  [16.4, [1, 1, 1], [1, 1, 1], 1],
  [17.8, [.66, .5, .56], [1.05, .58, .3], 1.15],
  [18.8, [.15, .16, .36], [.14, .04, .015], 1.5],
  [20, [.035, .045, .085], [0, 0, 0], 1.9],
  [24, [.035, .045, .085], [0, 0, 0], 1.9],
];
const LUCES = ['cielo', 'sol', 'lampara'];
function luzDe(fecha) {
  const h = fecha.getHours() + fecha.getMinutes() / 60, i = HORAS.findIndex(x => x[0] > h), [a, b] = [HORAS[i - 1], HORAS[i]], t = (h - a[0]) / (b[0] - a[0]);
  const m = (x, y) => x + (y - x) * t, lampara = m(a[3], b[3]);
  return { cielo: a[1].map((x, k) => m(x, b[1][k])), sol: a[2].map((x, k) => m(x, b[2][k])), lampara: [lampara, lampara, lampara] };
}
const PLANO = 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }';
// Suma las tres luces y las pasa por la misma curva de color con la que se calculó el cuarto.
const SUMA = `varying vec2 v; uniform sampler2D cielo, sol, lampara, color; uniform vec3 kc, ks, kl;
  vec3 lin(sampler2D t){ return pow(texture2D(t, v).rgb, vec3(2.2)); }
  vec3 corte(vec3 p, float b){ return texture2D(color, vec2((b * 32. + p.r * 31. + .5) / 1024., (p.g * 31. + .5) / 32.)).rgb; }
  void main(){
    vec3 x = lin(cielo) * kc + lin(sol) * ks + lin(lampara) * kl;
    vec3 p = clamp((log2(x + 1. / 1024.) + 10.) / 16., 0., 1.);
    float b = p.b * 31., i = min(floor(b), 30.);
    gl_FragColor = vec4(mix(corte(p, i), corte(p, i + 1.), b - i), 1.);
  }`;

/**
 * Arma el estudio dentro de `caja`. `alEntrar(i)` avisa que la cámara llegó a la mesa i;
 * `alPintar(trazos)` avisa que cambió la tinta de los ojos; `alAcercar(si)`, que se está frente al Daruma.
 */
export async function montar(caja, { alEntrar, alPintar, alAcercar, alAvanzar }) {
  const lienzo = document.createElement('canvas'), letreros = document.createElement('div');
  lienzo.setAttribute('aria-hidden', 'true');
  letreros.className = 'letreros';
  const pintor = new WebGLRenderer({ canvas: lienzo, antialias: true, powerPreference: 'high-performance' });
  pintor.toneMapping = NoToneMapping;
  const escena = new Scene(), camara = new PerspectiveCamera(76, 1, .05, 30), rayo = new Raycaster();
  let raf = 0, viaje = null, tocando = false, W = 1, H = 1, visible = true, cerca = false;
  const giro = { x: 0, y: 0, tx: 0, ty: 0 };

  /* ---------- carga ---------- */
  const glb = new GLTFLoader(), tex = new TextureLoader();
  let van = 0, daruma, luz = luzDe(new Date()), cuando = Date.now();
  const [fuerza, color] = await Promise.all([fetch(MODELOS + 'luz.json').then(r => r.json()), tex.loadAsync(MODELOS + 'color.png')]);
  color.generateMipmaps = false; color.minFilter = color.magFilter = LinearFilter;
  const hoja = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ vertexShader: PLANO, fragmentShader: SUMA, depthTest: false, depthWrite: false,
    uniforms: { cielo: {}, sol: {}, lampara: {}, color: { value: color }, kc: { value: new Vector3() }, ks: { value: new Vector3() }, kl: { value: new Vector3() } } }));
  const mesaDeLuz = new Scene(), frente = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  mesaDeLuz.add(hoja);
  const partes = {};
  /** Baja las luces que pesan a esta hora (las débiles, en chico), las suma y guarda solo el resultado. */
  async function iluminar(n) {
    const u = hoja.material.uniforms, k = LUCES.map(l => new Vector3(...luz[l]).multiplyScalar(fuerza[n][l]));
    const ts = await Promise.all(LUCES.map(async l => {
      // La luz que casi no se nota baja en pequeño. Sin conexión sirve la que ya esté guardada.
      const chica = Math.max(...luz[l]) < .2, baja = c => tex.loadAsync(`${MODELOS}${n}-${l}${c ? '-s' : ''}.jpg`), t = await baja(chica).catch(() => baja(!chica));
      t.flipY = false; t.generateMipmaps = false; t.minFilter = LinearFilter;
      return t;
    }));
    LUCES.forEach((l, i) => { u[l].value = ts[i]; });
    u.kc.value = k[0]; u.ks.value = k[1]; u.kl.value = k[2];
    const p = partes[n], lado = Math.max(...ts.map(t => t.image.width));
    p.hoja ??= new WebGLRenderTarget(lado, lado, { depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, anisotropy: n === 'piso' || n === 'revista' || n === 'expo' ? 4 : 2 });
    pintor.setRenderTarget(p.hoja); pintor.render(mesaDeLuz, frente); pintor.setRenderTarget(null);
    p.mat.uniforms.map.value = p.hoja.texture;
    ts.forEach(t => t.dispose());
  }
  await Promise.all(PARTES.map(async n => {
    const g = await glb.loadAsync(`${MODELOS}${n}.glb`);
    const mat = new ShaderMaterial({ uniforms: { map: {} }, vertexShader: PLANO, fragmentShader: 'varying vec2 v; uniform sampler2D map; void main(){ gl_FragColor = texture2D(map, v); }', side: n === 'cosas' || n === 'fondo' ? DoubleSide : 0 });
    g.scene.traverse(o => { if (o.isMesh) { o.material = mat; if (n === 'daruma') daruma = o; } });
    partes[n] = { mat };
    await iluminar(n);
    escena.add(g.scene);
    alAvanzar(++van / PARTES.length);
  }));
  /** Si pasó un rato, la luz se pone al día. */
  async function ponerHora() {
    if (Date.now() - cuando < 15 * 60e3) return;
    cuando = Date.now(); luz = luzDe(new Date());
    for (const n of PARTES) await iluminar(n).catch(() => {});
    despertar();
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible) ponerHora(); });
  escena.updateMatrixWorld(true);
  caja.append(lienzo, letreros);
  // Zonas invisibles para tocar cada mesa con el dedo.
  const mesas = PUESTOS.map((p, i) => {
    const bulto = new Mesh(new BoxGeometry(1.1, 1.1, 2.1)), boton = document.createElement('button');
    bulto.position.copy(p.centro).setY(.6); bulto.updateMatrixWorld();
    boton.type = 'button'; boton.onclick = () => ir(i);
    letreros.append(boton);
    return { ...p, bulto, boton };
  });

  /* ---------- los ojos ---------- */
  let trazos = [];
  const ojos = OJOS.map(o => {
    const hoja = document.createElement('canvas'); hoja.width = hoja.height = 256;
    const t = new CanvasTexture(hoja); t.colorSpace = SRGBColorSpace;
    const disco = new Mesh(new CircleGeometry(o.r, 40), new MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
    // El disco se apoya en la cara: se toca en tres puntos y toma su inclinación.
    const toque = (dx, dy) => { rayo.set(new Vector3(o.x + dx, o.y + dy, 3), new Vector3(0, 0, -1)); return rayo.intersectObject(daruma)[0]?.point || new Vector3(o.x + dx, o.y + dy, -.4); };
    const r = o.r * .9, a = toque(-r, -r / 2), b = toque(r, -r / 2), c = toque(0, r);
    const n = b.sub(a).cross(c.sub(a)).normalize(), p = toque(0, 0);
    disco.position.copy(p).addScaledVector(n, .012);
    disco.lookAt(disco.position.clone().add(n));
    disco.visible = false;
    escena.add(disco); disco.updateMatrixWorld();
    return { ...o, hoja, t, disco };
  });
  function entintar(i, crece = 1) {
    const { hoja, t, disco } = ojos[i], c = hoja.getContext('2d'), mios = trazos.filter(x => x.ojo === i);
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 256, 256); c.translate(128, 128); c.scale(128, 128);
    c.save(); c.beginPath(); c.arc(0, 0, LLENO + .02, 0, 7); c.clip();
    c.fillStyle = c.strokeStyle = TINTA; c.lineCap = c.lineJoin = 'round';
    mios.forEach((x, k) => {
      const f = k === mios.length - 1 ? crece : 1;
      c.beginPath();
      if (x.puntos.length < 2) {
        // Un toque suelta una gota que llena el ojo, con el borde un poco irregular de la tinta.
        for (let q = 0; q <= 48; q++) { const g = q / 48 * Math.PI * 2, r = f * (LLENO - .03 + .013 * Math.sin(g * 3 + 1) + .009 * Math.sin(g * 7)); c.lineTo(Math.cos(g) * r, Math.sin(g) * r); }
        c.fill();
      } else { c.lineWidth = .36; x.puntos.forEach(([u, v]) => c.lineTo(u / 100, v / 100)); c.stroke(); }
    });
    c.restore();
    t.needsUpdate = true; disco.visible = mios.length > 0;
    despertar();
  }
  const ojoEn = e => {
    apuntar(e);
    for (let i = 0; i < ojos.length; i++) {
      ojos[i].disco.visible = true;
      const uv = rayo.intersectObject(ojos[i].disco)[0]?.uv;
      ojos[i].disco.visible = trazos.some(x => x.ojo === i);
      if (uv) return { i, p: [Math.round((uv.x * 2 - 1) * 100), Math.round((1 - uv.y * 2) * 100)] };
    }
    return null;
  };
  function gota(i) {
    if (quieto) return entintar(i);
    const t0 = performance.now();
    const paso = () => { const t = Math.min(1, (performance.now() - t0) / 450); entintar(i, .15 + .85 * (1 - (1 - t) ** 3)); if (t < 1) requestAnimationFrame(paso); };
    paso();
  }

  /* ---------- cámara ---------- */
  // Si el celular se queda corto, baja la nitidez antes que la fluidez.
  let calidad = 2, cuadros = [], antes = 0;
  function medir() {
    W = caja.clientWidth || 1; H = caja.clientHeight || 1;
    pintor.setPixelRatio(Math.min(devicePixelRatio, calidad));
    pintor.setSize(W, H, false);
    camara.aspect = W / H;
    camara.fov = W < H ? 82 : 52;
    camara.updateProjectionMatrix();
    despertar();
  }
  function contar(ahora) {
    if (antes && ahora - antes < 400) cuadros.push(ahora - antes);
    antes = ahora;
    if (cuadros.length < 50) return;
    if (cuadros.reduce((x, y) => x + y) / cuadros.length > 24 && calidad > 1) { calidad -= .5; medir(); }
    cuadros = [];
  }
  const v = new Vector3(), mira = new Vector3();
  function acomodar() {
    if (viaje) {
      viaje.camino.getPoint(suave(viaje.t), camara.position);
      mira.lerpVectors(viaje.desde, viaje.hasta, suave(Math.min(1, viaje.t * 1.25)));
    } else {
      camara.position.set(ENTRADA.x + giro.x * .55, ENTRADA.y + giro.y * .22, ENTRADA.z);
      mira.set(MIRA.x + giro.x * 2.6, MIRA.y - giro.y * .9, MIRA.z);
    }
    camara.lookAt(mira);
  }
  function rotular() {
    for (const m of mesas) {
      v.copy(m.letrero).project(camara);
      const an = m.boton.offsetWidth / 2, x = Math.min(W - an - 14, Math.max(an + 14, (v.x + 1) / 2 * W));
      m.boton.style.transform = `translate(${x - an}px,${(1 - v.y) / 2 * H - 60}px)`;
    }
  }
  function cuadro(ahora) {
    raf = 0;
    if (!visible) return;
    const paso = Math.min(.05, (ahora - (antes || ahora)) / 1000);
    contar(ahora);
    const k = 1 - Math.exp(-paso * 9);
    giro.x += (giro.tx - giro.x) * k; giro.y += (giro.ty - giro.y) * k;
    let sigue = Math.abs(giro.tx - giro.x) + Math.abs(giro.ty - giro.y) > .0008 || tocando;
    const f = viaje && viaje.t < 1 && viaje;
    if (f) { f.t = quieto ? 1 : Math.min(1, f.t + paso / f.dura); sigue = true; }
    acomodar(); rotular();
    pintor.render(escena, camara);
    if (f && f.t === 1) f.fin?.();
    if (sigue) despertar(); else antes = 0;
  }
  // Solo se dibuja cuando algo se mueve: así no gasta batería.
  function despertar() { raf ||= requestAnimationFrame(cuadro); }

  function viajar(puntos, hasta, dura, fin) {
    caja.classList.add('yendo');
    viaje = { t: 0, dura, desde: mira.clone(), hasta, fin, camino: new CatmullRomCurve3([camara.position.clone(), ...puntos]) };
    despertar();
  }
  function ir(i) {
    if (viaje) return;
    const c = mesas[i].centro, lado = Math.sign(c.x);
    viajar([new Vector3(c.x * .35, 1.75, c.z + 1.7), new Vector3(c.x - lado * .02, c.y + .95, c.z + .32)], c.clone(), 1.7, () => alEntrar(i));
  }
  function acercar() {
    if (viaje) return;
    // De pie frente a él, a la altura de los ojos y a la distancia justa para que quepan los dos.
    const lejos = Math.max(1.05, .62 / (Math.tan(camara.fov / 2 * Math.PI / 180) * Math.min(1, camara.aspect)));
    viajar([new Vector3(0, 1.66, lejos + 1), new Vector3(0, 1.55, lejos - .4)], new Vector3(0, 1.53, -.4), 1.6, () => { cerca = true; caja.classList.add('cerca'); alAcercar(true, trazos.length > 0); });
  }
  /** La cámara regresa a la entrada por donde vino. */
  function regresar() {
    if (!viaje) return;
    if (cerca) { cerca = false; caja.classList.remove('cerca'); alAcercar(false); }
    const ida = viaje;
    viaje = { t: 0, dura: 1.2, desde: ida.hasta, hasta: ida.desde, camino: new CatmullRomCurve3([...ida.camino.points].reverse()),
      fin: () => { viaje = null; caja.classList.remove('yendo'); despertar(); } };
    despertar();
  }

  /* ---------- manos ---------- */
  const punto = new Vector2();
  function apuntar(e) {
    const q = lienzo.getBoundingClientRect();
    punto.set((e.clientX - q.left) / q.width * 2 - 1, 1 - (e.clientY - q.top) / q.height * 2);
    rayo.setFromCamera(punto, camara);
  }
  let x0, y0, gx, gy, movido, trazo = null;
  lienzo.onpointerdown = e => {
    if (tocando) return;
    if (cerca) {
      const o = ojoEn(e);
      if (o) { lienzo.setPointerCapture(e.pointerId); tocando = true; trazo = { ojo: o.i, puntos: [o.p] }; }
      return;
    }
    lienzo.setPointerCapture(e.pointerId);
    tocando = true; movido = false; x0 = e.clientX; y0 = e.clientY; gx = giro.tx; gy = giro.ty; despertar();
  };
  lienzo.onpointermove = e => {
    if (!tocando) return;
    if (trazo) {
      const o = ojoEn(e), u = trazo.puntos.at(-1);
      if (o?.i !== trazo.ojo || Math.hypot(o.p[0] - u[0], o.p[1] - u[1]) < 7) return;
      if (trazo.puntos.length === 1) trazos.push(trazo);
      trazo.puntos.push(o.p);
      entintar(trazo.ojo);
      return;
    }
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (Math.hypot(dx, dy) > 8) movido = true;
    const ancho = Math.min(W, 520);
    giro.tx = Math.max(-1, Math.min(1, gx - dx / ancho * 1.5));
    giro.ty = Math.max(-1, Math.min(1, gy + dy / ancho * 1.2));
    despertar();
  };
  lienzo.onpointerup = lienzo.onpointercancel = e => {
    if (!tocando) return;
    tocando = false;
    if (trazo) {
      const t = trazo; trazo = null;
      if (t.puntos.length === 1) { if (e.type !== 'pointerup') return; trazos.push(t); gota(t.ojo); }
      alPintar(trazos);
      return;
    }
    if (movido || e.type !== 'pointerup') return;
    apuntar(e);
    const lejos = o => rayo.intersectObject(o)[0]?.distance ?? Infinity;
    const [d, i] = mesas.map((m, k) => [lejos(m.bulto), k]).sort((a, b) => a[0] - b[0])[0], dd = lejos(daruma);
    if (dd < d) acercar(); else if (d < Infinity) ir(i);
  };
  new ResizeObserver(() => { if (visible && caja.clientWidth) medir(); }).observe(caja);
  medir();
  // Un paneo corto al entrar: enseña el cuarto y mide la fluidez.
  if (!quieto) { giro.x = -.55; giro.y = .5; despertar(); }

  return {
    acercar, regresar, lienzo,
    nombres(lista) { mesas.forEach((m, i) => { m.boton.textContent = lista[i]; }); despertar(); },
    ojos(lista) { if (trazo) return; trazos = [...lista]; ojos.forEach((_, i) => entintar(i)); },
    borrarUltimo() { const u = trazos.pop(); if (u) { entintar(u.ojo); alPintar(trazos); } },
    /** Al volver de una mesa la cámara sube; al salir del Taller deja de dibujar. */
    mostrar(si) { visible = si; antes = 0; if (si) { medir(); ponerHora(); if (viaje?.t === 1) regresar(); } },
  };
}
