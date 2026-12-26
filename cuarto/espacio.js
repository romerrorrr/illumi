// Las mismas cajas giradas que usa Cannon, en coordenadas del cuarto.
// Barrido del volumen del espíritu contra cada caja ampliada.
export function espacio() {
  const cajas = [];
  function agregar(x, y, z, w, fondo, h, giro = 0) {
    cajas.push({ x, y, z, a: w/2, b: h/2, c: fondo/2, co: Math.cos(giro), si: Math.sin(giro) });
  }
  function pasa(p, q, radio = .11, alto = .34) {
    const dx = q.x-p.x, dy = q.y-p.y, dz = q.z-p.z;
    for (const o of cajas) {
      if (Math.min(p.y,q.y) >= o.y+o.b-.002 || Math.max(p.y,q.y)+alto <= o.y-o.b) continue;
      const x = p.x-o.x, z = p.z-o.z;
      let inicio = 0, fin = 1, dentro = true, sale = false;
      // Tras soltarlo con el dedo puede rozar un borde. Permitir que se aleje.

      function cruza(u, v, r) {
        if (Math.abs(u) >= r) dentro = false;
        if (u*v > 0 && Math.abs(u) > r-.045) sale = true;
        if (Math.abs(v) < 1e-9) return Math.abs(u) < r;
        const t = (-r-u)/v, s = (r-u)/v;
        inicio = Math.max(inicio, Math.min(t,s));
        fin = Math.min(fin, Math.max(t,s));
        return inicio < fin;
      }
      if (cruza(p.y-o.y+alto/2+.001, dy, o.b+alto/2-.001) &&
          cruza(x*o.co-z*o.si, dx*o.co-dz*o.si, o.a+radio) &&
          cruza(x*o.si+z*o.co, dx*o.si+dz*o.co, o.c+radio) && !(dentro && sale)) return false;
    }
    return true;
  }
  return { agregar, pasa };
}
