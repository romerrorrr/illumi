// En el iPhone, el teclado empuja la página hacia arriba y a veces no la devuelve.
// Aquí se sube el panel para que el teclado no lo tape, y al terminar todo vuelve a su sitio.
const v = window.visualViewport, raiz = document.documentElement;
const campo = e => e?.matches?.('textarea,input:not([type=file])');
let reloj;

function asentar() {
  clearTimeout(reloj);
  reloj = setTimeout(() => {
    if (campo(document.activeElement) || v && v.scale > 1.01) return;
    raiz.style.removeProperty('--teclado');
    // La página no se desplaza nunca; si algo la movió, vuelve a cero.
    if (scrollY || document.body.scrollTop || v?.offsetTop > 0) { scrollTo(0, 0); document.body.scrollTop = 0; }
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
addEventListener('scroll', asentar, { passive: true });
document.addEventListener('close', asentar, true);
document.addEventListener('visibilitychange', () => { if (!document.hidden) asentar(); });

/** Se llama antes de quitar un campo de la pantalla: el teclado baja primero. */
export const soltarTeclado = () => { if (campo(document.activeElement)) document.activeElement.blur(); };
