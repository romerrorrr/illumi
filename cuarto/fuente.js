// El estudio en 3D: solo sirve para entrar y escoger mesa. La luz ya viene pintada en las texturas,
// así el celular no calcula ninguna sombra.
import { WebGLRenderer, Scene, PerspectiveCamera, Vector3, Vector2, Raycaster, Mesh, BoxGeometry, MeshBasicMaterial,
  TextureLoader, SRGBColorSpace, NoToneMapping, CatmullRomCurve3, Color, DoubleSide } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const $ = s => document.querySelector(s);
const PARTES = ['piso', 'cuarto', 'cosas', 'fondo', 'daruma', 'revista', 'expo'];
// Blender mide con Z hacia arriba; aquí (x, z, -y).
const MESAS = [
  { id: 'revista', nombre: 'Revista', centro: new Vector3(-1.14, .78, 1.12), letrero: new Vector3(-1.0, 1.02, 1.0) },
  { id: 'expo', nombre: 'Expo', centro: new Vector3(1.16, .78, 1.0), letrero: new Vector3(1.02, 1.14, .9) },
];
const ENTRADA = new Vector3(0, 1.72, 4.68), MIRA = new Vector3(0, 1.02, -1.3);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;

for (const m of MESAS) {
  m.boton = document.createElement('button');
  m.boton.type = 'button'; m.boton.textContent = m.nombre;
  m.boton.onclick = () => ir(m);
  $('#mesas').append(m.boton);
}

let pintor, camara, escena, raf = 0, viaje = null, ultimaMesa;
const giro = { x: 0, y: 0, tx: 0, ty: 0 };

function sin3D(texto) {
  document.body.className = 'sin3d lista-simple';
  $('#carga').textContent = texto;
}

function medir() {
  const w = innerWidth, a = innerHeight;
  pintor.setPixelRatio(Math.min(devicePixelRatio, calidad));
  pintor.setSize(w, a, false);
  camara.aspect = w / a;
  camara.fov = w < a ? 82 : 52;
  camara.updateProjectionMatrix();
  despertar();
}

/* Si el celular se queda corto, baja la nitidez antes que la fluidez. */
let calidad = 2, cuadros = [], antes = 0, peor = 0;
function contar(ahora) {
  if (antes && ahora - antes < 400) cuadros.push(ahora - antes);
  antes = ahora;
  if (cuadros.length < 50) return;
  const media = cuadros.reduce((x, y) => x + y) / cuadros.length;
  peor = Math.max(...cuadros);
  $('#medida').textContent = `${Math.round(1000 / media)} cuadros por segundo`;
  if (media > 24 && calidad > 1) { calidad -= .5; medir(); }
  cuadros = [];
}

const v = new Vector3(), mira = new Vector3(), suave = t => t * t * (3 - 2 * t);
function acomodar() {
  if (viaje) {
    const t = suave(viaje.t);
    viaje.camino.getPoint(t, camara.position);
    mira.lerpVectors(viaje.desde, viaje.hasta, suave(Math.min(1, viaje.t * 1.25)));
    camara.lookAt(mira);
    return;
  }
  camara.position.set(ENTRADA.x + giro.x * .55, ENTRADA.y + giro.y * .22, ENTRADA.z);
  mira.set(MIRA.x + giro.x * 2.6, MIRA.y - giro.y * .9, MIRA.z);
  camara.lookAt(mira);
}
function letreros() {
  const w = innerWidth, a = innerHeight;
  for (const m of MESAS) {
    v.copy(m.letrero).project(camara);
    const an = m.boton.offsetWidth / 2, x = Math.min(w - an - 14, Math.max(an + 14, (v.x + 1) / 2 * w)), y = (1 - v.y) / 2 * a;
    m.boton.style.transform = `translate(${x - an}px,${y - 60}px)`;
  }
}
function cuadro(ahora) {
  raf = 0;
  const paso = Math.min(.05, (ahora - (antes || ahora)) / 1000);
  contar(ahora);
  const k = 1 - Math.exp(-paso * 9);
  giro.x += (giro.tx - giro.x) * k; giro.y += (giro.ty - giro.y) * k;
  let sigue = Math.abs(giro.tx - giro.x) + Math.abs(giro.ty - giro.y) > .0008 || tocando;
  if (viaje) {
    viaje.t = quieto ? 1 : Math.min(1, viaje.t + paso / viaje.dura);
    sigue = true;
  }
  acomodar(); letreros();
  pintor.render(escena, camara);
  if (viaje?.t === 1) { const f = viaje.fin; f(); }
  if (sigue && !document.body.classList.contains('abajo')) despertar(); else antes = 0;
}
// Solo se dibuja cuando algo se mueve: así no gasta batería.
const despertar = () => { raf ||= requestAnimationFrame(cuadro); };

function ir(m) {
  if (viaje) return;
  ultimaMesa = m;
  $('#titulo').textContent = m.nombre;
  if (document.body.classList.contains('sin3d')) return abrirHoja();
  document.body.classList.add('yendo');
  const p = camara.position.clone(), c = m.centro, lado = Math.sign(c.x);
  viaje = { t: 0, dura: 1.7, desde: mira.clone(), hasta: c.clone(), fin: abrirHoja,
    camino: new CatmullRomCurve3([p, new Vector3(c.x * .35, 1.75, c.z + 1.7), new Vector3(c.x - lado * .02, c.y + .95, c.z + .32)]) };
  despertar();
}
function abrirHoja() {
  $('#hoja').hidden = false;
  requestAnimationFrame(() => { document.body.classList.add('abajo'); $('#hoja').focus({ preventScroll: true }); });
  if (location.hash !== '#mesa') history.pushState(null, '', '#mesa');
}
function volver() {
  if ($('#hoja').hidden) return;
  document.body.classList.remove('abajo');
  setTimeout(() => { $('#hoja').hidden = true; }, 350);
  if (!viaje) return ultimaMesa?.boton.focus();
  const ida = viaje;
  viaje = { t: 0, dura: 1.2, desde: ida.hasta, hasta: ida.desde, camino: new CatmullRomCurve3([...ida.camino.points].reverse()),
    fin: () => { viaje = null; document.body.classList.remove('yendo'); despertar(); } };
  despertar();
}
$('#volver').onclick = () => history.back();
addEventListener('popstate', volver);

let tocando = false;
function manos(lienzo) {
  const rayo = new Raycaster(), punto = new Vector2();
  let x0, y0, gx, gy, movido;
  lienzo.onpointerdown = e => {
    lienzo.setPointerCapture(e.pointerId);
    tocando = true; movido = false; x0 = e.clientX; y0 = e.clientY; gx = giro.tx; gy = giro.ty; despertar();
  };
  lienzo.onpointermove = e => {
    if (!tocando) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    if (Math.hypot(dx, dy) > 8) { movido = true; $('#pista').hidden = true; }
    const ancho = Math.min(innerWidth, 520);
    giro.tx = Math.max(-1, Math.min(1, gx - dx / ancho * 1.5));
    giro.ty = Math.max(-1, Math.min(1, gy + dy / ancho * 1.2));
    despertar();
  };
  const soltar = e => {
    if (!tocando) return;
    tocando = false;
    if (movido || e.type !== 'pointerup') return;
    punto.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2);
    rayo.setFromCamera(punto, camara);
    const m = MESAS.find(q => rayo.intersectObject(q.bulto).length);
    if (m) ir(m);
  };
  lienzo.onpointerup = lienzo.onpointercancel = soltar;
}

async function abrir() {
  try {
    pintor = new WebGLRenderer({ canvas: $('#lienzo'), antialias: true, powerPreference: 'high-performance' });
  } catch { return sin3D('Este navegador no puede mostrar el estudio en 3D. Escoge una mesa.'); }
  pintor.toneMapping = NoToneMapping;
  escena = new Scene(); escena.background = new Color('#dfe6ea');
  camara = new PerspectiveCamera(76, 1, .05, 30);
  const glb = new GLTFLoader(), tex = new TextureLoader();
  let van = 0;
  await Promise.all(PARTES.map(async n => {
    const [g, t] = await Promise.all([glb.loadAsync(`modelo/${n}.glb`), tex.loadAsync(`modelo/${n}.jpg`)]);
    t.colorSpace = SRGBColorSpace; t.flipY = false; t.anisotropy = n === 'piso' || n === 'revista' || n === 'expo' ? 4 : 2;
    const mat = new MeshBasicMaterial({ map: t, side: n === 'cosas' || n === 'fondo' ? DoubleSide : 0 });
    g.scene.traverse(o => { if (o.isMesh) o.material = mat; });
    escena.add(g.scene);
    pintor.initTexture(t);
    van++;
    if (!document.body.className) $('#carga').textContent = `Abriendo el estudio… ${Math.round(van / PARTES.length * 100)} %`;
  }));
  // Zonas invisibles para tocar cada mesa con el dedo.
  for (const m of MESAS) {
    m.bulto = new Mesh(new BoxGeometry(1.1, 1.1, 2.1)); m.bulto.position.copy(m.centro).setY(.6); m.bulto.updateMatrixWorld();
  }
  $('#lienzo').addEventListener('webglcontextlost', e => { e.preventDefault(); sin3D('El estudio en 3D se cerró. Escoge una mesa.'); });
  manos($('#lienzo'));
  addEventListener('resize', medir);
  history.replaceState(null, '', location.pathname);
  medir();
  document.body.classList.add('lista');
  $('#pista').hidden = false;
  // Un paneo corto al entrar: enseña el cuarto y mide la fluidez.
  if (!quieto) { giro.x = -.55; giro.y = .5; despertar(); }
}
abrir().catch(e => { console.error(e); sin3D('No se pudo cargar el estudio. Revisa la conexión o escoge una mesa.'); });
