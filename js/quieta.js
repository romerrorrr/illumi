// En el iPhone, el teclado empuja la página hacia arriba y a veces no la devuelve al cerrarse.
// Aquí se sube el panel para que el teclado no lo tape, y al terminar todo vuelve a su sitio.
const v = window.visualViewport, raiz = document.documentElement;
const campo = e => e?.matches?.('textarea,input:not([type=file])');
let reloj;

/** Instalada en la pantalla de inicio. */
const instalada = navigator.standalone || matchMedia('(display-mode:standalone)').matches;
/** La pantalla completa, contando la barra de la hora. El iPhone no la voltea al girar. */
const completa = () => innerWidth > innerHeight ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height);
function medir() {
  if (!instalada || campo(document.activeElement)) return;
  raiz.style.setProperty('--alta', completa() + 1 + 'px');
  raiz.style.setProperty('--pantalla', innerHeight + 'px');
}
medir();
addEventListener('resize', medir);
/** Para saber qué ve el celular si algo no llena la pantalla. */
export const medidas = () => `${screen.width}×${screen.height}, ventana ${innerWidth}×${innerHeight}, visible ${Math.round(v?.height || 0)}, menú ${Math.round(document.querySelector('.menu').getBoundingClientRect().bottom)}, página ${raiz.scrollHeight}${instalada ? '' : ', sin instalar'}`;

function asentar() {
  clearTimeout(reloj);
  reloj = setTimeout(() => {
    if (campo(document.activeElement) || v && v.scale > 1.01) return;
    raiz.style.removeProperty('--teclado');
    medir();
    if (v?.offsetTop > 0) scrollTo({ top: scrollY, behavior: 'instant' });
  }, 120);
}
v?.addEventListener('resize', () => {
  const alto = Math.round(raiz.clientHeight - v.height);
  if (campo(document.activeElement) && alto > 120 && v.scale < 1.01) raiz.style.setProperty('--teclado', alto + 'px');
  else asentar();
});
addEventListener('focusout', e => { if (campo(e.target)) asentar(); });
addEventListener('orientationchange', asentar);
addEventListener('hashchange', asentar);
document.addEventListener('close', asentar, true);
document.addEventListener('visibilitychange', () => { if (!document.hidden) asentar(); });

/** Se llama antes de quitar un campo de la pantalla: el teclado baja primero. */
export const soltarTeclado = () => { if (campo(document.activeElement)) document.activeElement.blur(); };
