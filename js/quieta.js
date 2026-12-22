// En el iPhone, el teclado empuja la página hacia arriba y a veces no la devuelve al cerrarse.
// Aquí se sube el panel para que el teclado no lo tape, y al terminar todo vuelve a su sitio.
const v = window.visualViewport, raiz = document.documentElement;
const campo = e => e?.matches?.('textarea,input:not([type=file])');
const FIJAS = ['taller', 'mesa', 'cuaderno', 'ver'];
let reloj;

function asentar() {
  clearTimeout(reloj);
  reloj = setTimeout(() => {
    if (campo(document.activeElement) || v && v.scale > 1.01) return;
    raiz.style.removeProperty('--teclado');
    const fija = FIJAS.includes(document.body.dataset.vista), y = fija ? 0 : scrollY;
    if (!(v?.offsetTop > 0) && !(fija && scrollY > 0)) return;
    // Un paso y de vuelta: el iPhone solo recoloca la página si de verdad se mueve.
    raiz.classList.add('asentando');
    scrollTo({ top: y + 1, behavior: 'instant' });
    scrollTo({ top: y, behavior: 'instant' });
    requestAnimationFrame(() => raiz.classList.remove('asentando'));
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
