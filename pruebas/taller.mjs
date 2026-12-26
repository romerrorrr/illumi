import assert from 'node:assert/strict';
import { espacio } from '../cuarto/espacio.js';
import { pintar, vida } from '../cuarto/papel.js';
const p = (x,y,z) => ({x,y,z});
const sala = espacio();
sala.agregar(0,.5,0,.02,1,1);
assert(!sala.pasa(p(-1,0,0),p(1,0,0)));
assert(!sala.pasa(p(-1,0,.59),p(1,0,.59)));
assert(sala.pasa(p(-1,1,0),p(1,1,0)));
assert(!sala.pasa(p(-1,.9,.7),p(1,.9,.7),.26));
const giro = espacio();
giro.agregar(0,.5,0,.02,1,1,Math.PI/2);
assert(!giro.pasa(p(.4,0,-1),p(.4,0,1)));
assert(giro.pasa(p(.7,0,-1),p(.7,0,1)));
const cuarto = espacio();
cuarto.agregar(.62,.245,1.05,.3,.3,.49);
const arte = pintar({TONO:'',SOMBRA:'',uniformes:{}});
const e = vida(arte, { tramo:cuarto.pasa, ocupado:[[.62,1.05,.24]], pasa:()=>true,
  alto:(x,y,z)=>Math.abs(x-.62)<.15 && Math.abs(z-1.05)<.15 && y>.49 ? .49 : 0,
  darumas:()=>[], camara:{position:p(0,1,3)}, solo:()=>false,
  cuerpo:{seguir(){},tapa(){}}, sitios:{mesa:[],ventana:[]} },()=>Array(12).fill(0),{azar:()=>.5});
const d = e.grupo[0];
d.plan=e.planes.banco();
assert(d.plan);
for(let i=0;i<600;i++) e.paso(1/60);
assert(Math.abs(d.p.y-.491)<.005);
assert(Math.abs(d.p.x-.62)<.01);
assert(Math.abs(d.p.z-1.05)<.01);
console.log('OK: esquina, cruce rápido, giro, alas, apoyo y vuelo al banco.');
