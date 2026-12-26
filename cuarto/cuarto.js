function Nu(){let r=[];function t(n,i,s,o,a,l,c=0){r.push({x:n,y:i,z:s,a:o/2,b:l/2,c:a/2,co:Math.cos(c),si:Math.sin(c)})}function e(n,i,s=.11,o=.34){let a=i.x-n.x,l=i.y-n.y,c=i.z-n.z;for(let h of r){let x=function(_,I,S){if(Math.abs(_)>=S&&(y=!1),_*I>0&&Math.abs(_)>S-.045&&(g=!0),Math.abs(I)<1e-9)return Math.abs(_)<S;let R=(-S-_)/I,A=(S-_)/I;return p=Math.max(p,Math.min(R,A)),m=Math.min(m,Math.max(R,A)),p<m};if(Math.min(n.y,i.y)>=h.y+h.b-.002||Math.max(n.y,i.y)+o<=h.y-h.b)continue;let f=n.x-h.x,u=n.z-h.z,p=0,m=1,y=!0,g=!1;if(x(n.y-h.y+o/2+.001,l,h.b+o/2-.001)&&x(f*h.co-u*h.si,a*h.co-c*h.si,h.a+s)&&x(f*h.si+u*h.co,a*h.si+c*h.co,h.c+s)&&!(y&&g))return!1}return!0}return{agregar:t,pasa:e}}var ud=0,jc=1,dd=2;var lo=1,fd=2,Sr=3,Ms=0,Wn=1,In=2,Gs=0,wr=1,Zc=2,$c=3,Jc=4,pd=5;var Hs=100,md=101,gd=102,xd=103,vd=104,_d=200,yd=201,Md=202,bd=203,Kc=204,Qc=205,Sd=206,wd=207,Ad=208,Ed=209,Td=210,Cd=211,Rd=212,Id=213,Pd=214,ma=0,ga=1,xa=2,fr=3,va=4,_a=5,ya=6,Ma=7,th=0,Ld=1,Nd=2,pi=0,eh=1,nh=2,ih=3,sh=4,rh=5,oh=6,ah=7;var lh=300,ns=301,bs=302,co=303,ho=304,pr=1e3,Li=1001,ba=1002,He=1003,Wa=1004;var ch=1005;var xn=1006,Fd=1007;var Si=1008;var si=1009,hh=1010,uh=1011,Ar=1012,qa=1013,ri=1014,oi=1015,wi=1016,Xa=1017,Ya=1018,Ws=1020,dh=35902,fh=35899,ph=1021,mh=1022,Ai=1023,Fi=1026,Oi=1027,ja=1028,Za=1029,Ss=1030,$a=1031;var Ja=1033,uo=33776,fo=33777,po=33778,mo=33779,Ka=35840,Qa=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,ol=37489,go=37490,al=37491,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,xl=37817,vl=37818,_l=37819,yl=37820,Ml=37821,bl=36492,Sl=36494,wl=36495,Al=36283,El=36284,xo=36285,Tl=36286;var qr=2300,Sa=2301,da=2302,kc=2303,Gc=2400,Hc=2401,Wc=2402;var Dd=3200;var gh=0,Ud=1,is="",kn="srgb",Xr="srgb-linear",Yr="linear",Fe="srgb";var fa=7680;var Bd=519,Od=512,zd=513,Vd=514,xh=515,kd=516,Gd=517,vh=518,_h=519,Hd=35044,Er=35048;var yh="300 es",ui=2e3,jr=2001;function Fp(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Dp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Dp.Float16Array=Float16Array);function Up(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function mr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Wd(){let r=mr("canvas");return r.style.display="block",r}var Fu={},gr=null;function Mh(...r){let t="THREE."+r.shift();gr?gr("log",t,...r):console.log(t,...r)}function qd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ne(...r){r=qd(r);let t="THREE."+r.shift();if(gr)gr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function te(...r){r=qd(r);let t="THREE."+r.shift();if(gr)gr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Ni(...r){let t=r.join(" ");t in Fu||(Fu[t]=!0,ne(...r))}function Xd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Yd={[ma]:ma,[xa]:ya,[va]:va,[fr]:_a,[ga]:ga,[ya]:xa,[Ma]:Ma,[_a]:fr},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,wa=180/Math.PI;function vo(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function xe(r,t,e){return Math.max(t,Math.min(e,r))}function Bp(r,t){return(r%t+t)%t}function gc(r,t,e){return(1-e)*r+e*t}function Cl(r){return Math.pow(2,Math.floor(Math.log2(r)))}function bh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function zp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var fe=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(f!==y||l!==u||c!==p||h!==m){let g=l*u+c*p+h*m+f*y;g<0&&(u=-u,p=-p,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),I=Math.sin(_);x=Math.sin(x*_)/I,a=Math.sin(a*_)/I,l=l*x+u*a,c=c*x+p*a,h=h*x+m*a,f=f*x+y*a}else{l=l*x+u*a,c=c*x+p*a,h=h*x+m*a,f=f*x+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[o],u=s[o+1],p=s[o+2],m=s[o+3];return t[e]=a*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-a*p,t[e+2]=c*m+h*p+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(s/2),u=l(n/2),p=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:ne("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-s*f,this.z=i+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new $,Du=new an,se=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],y=i[0],g=i[3],x=i[6],_=i[1],I=i[4],S=i[7],R=i[2],A=i[5],v=i[8];return s[0]=o*y+a*_+l*R,s[3]=o*g+a*I+l*A,s[6]=o*x+a*S+l*v,s[1]=c*y+h*_+f*R,s[4]=c*g+h*I+f*A,s[7]=c*x+h*S+f*v,s[2]=u*y+p*_+m*R,s[5]=u*g+p*I+m*A,s[8]=u*x+p*S+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*s,p=c*s-o*l,m=e*f+n*u+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=f*y,t[1]=(i*c-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=u*y,t[4]=(h*e-i*l)*y,t[5]=(i*s-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new se,Uu=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bu=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vp(){let r={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Fe&&(i.r=Qi(i.r),i.g=Qi(i.g),i.b=Qi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===is?Yr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Xr]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:Uu,fromXYZ:Bu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:kn},outputColorSpaceConfig:{drawingBufferColorSpace:kn}},[kn]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Uu,fromXYZ:Bu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:kn}}}),r}var ye=Vp();function Qi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function dr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Js,Aa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=mr("canvas")),Js.width=t.width,Js.height=t.height;let i=Js.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Qi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qi(e[n]/255)*255):e[n]=Qi(e[n]);return{data:e,width:t.width,height:t.height}}else return ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,xr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=vo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(_c(i[o].image)):s.push(_c(i[o]))}else s=_c(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function _c(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Aa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ne("Texture: Unable to serialize Texture."),{})}var Gp=0,yc=new $,Dn=class r extends Di{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Li,i=Li,s=xn,o=Si,a=Ai,l=si,c=r.DEFAULT_ANISOTROPY,h=is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=vo(),this.name="",this.source=new xr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new fe(0,0),this.repeat=new fe(1,1),this.center=new fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ne(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=lh;Dn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,S=(p+1)/2,R=(x+1)/2,A=(h+u)/4,v=(f+y)/4,C=(m+g)/4;return I>S&&I>R?I<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(I),i=A/n,s=v/n):S>R?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=A/i,s=C/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=v/s,i=C/s),this.set(n,i,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends Di{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Dn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new xr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends Dn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Me=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,h,f,u,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,f,u,p,m,y,g)}set(t,e,n,i,s,o,a,l,c,h,f,u,p,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ks.setFromMatrixColumn(t,0).length(),s=1/Ks.setFromMatrixColumn(t,1).length(),o=1/Ks.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*h,p=o*f,m=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,y=c*f;e[0]=u+y*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,m=a*h,y=a*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hp,t,Wp)}lookAt(t,e,n){let i=this.elements;return ti.subVectors(t,e),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),us.crossVectors(n,ti),us.lengthSq()===0&&(Math.abs(n.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),us.crossVectors(n,ti)),us.normalize(),Vo.crossVectors(ti,us),i[0]=us.x,i[4]=Vo.x,i[8]=ti.x,i[1]=us.y,i[5]=Vo.y,i[9]=ti.y,i[2]=us.z,i[6]=Vo.z,i[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],y=n[6],g=n[10],x=n[14],_=n[3],I=n[7],S=n[11],R=n[15],A=i[0],v=i[4],C=i[8],d=i[12],U=i[1],X=i[5],J=i[9],D=i[13],F=i[2],W=i[6],O=i[10],k=i[14],nt=i[3],Z=i[7],lt=i[11],_t=i[15];return s[0]=o*A+a*U+l*F+c*nt,s[4]=o*v+a*X+l*W+c*Z,s[8]=o*C+a*J+l*O+c*lt,s[12]=o*d+a*D+l*k+c*_t,s[1]=h*A+f*U+u*F+p*nt,s[5]=h*v+f*X+u*W+p*Z,s[9]=h*C+f*J+u*O+p*lt,s[13]=h*d+f*D+u*k+p*_t,s[2]=m*A+y*U+g*F+x*nt,s[6]=m*v+y*X+g*W+x*Z,s[10]=m*C+y*J+g*O+x*lt,s[14]=m*d+y*D+g*k+x*_t,s[3]=_*A+I*U+S*F+R*nt,s[7]=_*v+I*X+S*W+R*Z,s[11]=_*C+I*J+S*O+R*lt,s[15]=_*d+I*D+S*k+R*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],y=t[7],g=t[11],x=t[15],_=l*p-c*u,I=a*p-c*f,S=a*u-l*f,R=o*p-c*h,A=o*u-l*h,v=o*f-a*h;return e*(y*_-g*I+x*S)-n*(m*_-g*R+x*A)+i*(m*I-y*R+x*v)-s*(m*S-y*A+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(s*h-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],y=t[13],g=t[14],x=t[15],_=e*a-n*o,I=e*l-i*o,S=e*c-s*o,R=n*l-i*a,A=n*c-s*a,v=i*c-s*l,C=h*y-f*m,d=h*g-u*m,U=h*x-p*m,X=f*g-u*y,J=f*x-p*y,D=u*x-p*g,F=_*D-I*J+S*X+R*U-A*d+v*C;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/F;return t[0]=(a*D-l*J+c*X)*W,t[1]=(i*J-n*D-s*X)*W,t[2]=(y*v-g*A+x*R)*W,t[3]=(u*A-f*v-p*R)*W,t[4]=(l*U-o*D-c*d)*W,t[5]=(e*D-i*U+s*d)*W,t[6]=(g*S-m*v-x*I)*W,t[7]=(h*v-u*S+p*I)*W,t[8]=(o*J-a*U+c*C)*W,t[9]=(n*U-e*J-s*C)*W,t[10]=(m*A-y*S+x*_)*W,t[11]=(f*S-h*A-p*_)*W,t[12]=(a*d-o*X-l*C)*W,t[13]=(e*X-n*d+i*C)*W,t[14]=(y*I-m*R-g*_)*W,t[15]=(h*R-f*I+u*_)*W,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,u=s*c,p=s*h,m=s*f,y=o*h,g=o*f,x=a*f,_=l*c,I=l*h,S=l*f,R=n.x,A=n.y,v=n.z;return i[0]=(1-(y+x))*R,i[1]=(p+S)*R,i[2]=(m-I)*R,i[3]=0,i[4]=(p-S)*A,i[5]=(1-(u+x))*A,i[6]=(g+_)*A,i[7]=0,i[8]=(m+I)*v,i[9]=(g-_)*v,i[10]=(1-(u+y))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Ks.set(i[0],i[1],i[2]).length(),a=Ks.set(i[4],i[5],i[6]).length(),l=Ks.set(i[8],i[9],i[10]).length();s<0&&(o=-o),gi.copy(this);let c=1/o,h=1/a,f=1/l;return gi.elements[0]*=c,gi.elements[1]*=c,gi.elements[2]*=c,gi.elements[4]*=h,gi.elements[5]*=h,gi.elements[6]*=h,gi.elements[8]*=f,gi.elements[9]*=f,gi.elements[10]*=f,e.setFromRotationMatrix(gi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=ui,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===ui)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===jr)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ui,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),p=-(n+i)/(n-i),m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===ui)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===jr)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ks=new $,gi=new Me,Hp=new $(0,0,0),Wp=new $(1,1,1),us=new $,Vo=new $,ti=new $,Ou=new Me,zu=new an,fi=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var vr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qp=0,Vu=new $,Qs=new an,ji=new Me,ko=new $,zr=new $,Xp=new $,Yp=new an,ku=new $(1,0,0),Gu=new $(0,1,0),Hu=new $(0,0,1),Wu={type:"added"},jp={type:"removed"},tr={type:"childadded",child:null},Mc={type:"childremoved",child:null},bc=!0,Sc=!0,Ui=class r extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new $,e=new fi,n=new an,i=new $(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Me},normalMatrix:{value:new se}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(t,e){return Qs.setFromAxisAngle(t,e),this.quaternion.premultiply(Qs),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ko.copy(t):ko.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(zr,ko,this.up):ji.lookAt(ko,zr,this.up),this.quaternion.setFromRotationMatrix(ji),i&&(ji.extractRotation(i.matrixWorld),Qs.setFromRotationMatrix(ji),this.quaternion.premultiply(Qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),tr.child=t,this.dispatchEvent(tr),tr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),tr.child=t,this.dispatchEvent(tr),tr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,Xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};Ui.DEFAULT_UP=new $(0,1,0);var di=class extends Ui{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new di;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Ls={h:0,s:0,l:0};function wc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var Ae=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,ye.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ye.workingColorSpace){if(t=Bp(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=wc(o,s,t+1/3),this.g=wc(o,s,t),this.b=wc(o,s,t-1/3)}return ye.colorSpaceToWorking(this,i),this}setStyle(t,e=kn){function n(s){s!==void 0&&parseFloat(s)<1&&ne("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:ne("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);ne("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=kn){let n=jd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ne("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qi(t.r),this.g=Qi(t.g),this.b=Qi(t.b),this}copyLinearToSRGB(t){return this.r=dr(t.r),this.g=dr(t.g),this.b=dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=kn){return ye.workingToColorSpace(Fn.copy(this),t),Math.round(xe(Fn.r*255,0,255))*65536+Math.round(xe(Fn.g*255,0,255))*256+Math.round(xe(Fn.b*255,0,255))}getHexString(t=kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ye.workingColorSpace){ye.workingToColorSpace(Fn.copy(this),e);let n=Fn.r,i=Fn.g,s=Fn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ye.workingColorSpace){return ye.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=kn){ye.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,n=Fn.g,i=Fn.b;return t!==kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Ls),xi.s===0&&(xi.h=Ls.h),Ls.s===0&&(Ls.h=xi.h);let n=gc(xi.h,Ls.h,e),i=gc(xi.s,Ls.s,e),s=gc(xi.l,Ls.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new Ae;Ae.NAMES=jd;var ms=class extends Ui{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vi=new $,Zi=new $,Ac=new $,$i=new $,er=new $,nr=new $,qu=new $,Ec=new $,Tc=new $,Cc=new $,Rc=new Pe,Ic=new Pe,Pc=new Pe,$r=class r{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),vi.subVectors(t,e),i.cross(vi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){vi.subVectors(i,e),Zi.subVectors(n,e),Ac.subVectors(t,e);let o=vi.dot(vi),a=vi.dot(Zi),l=vi.dot(Ac),c=Zi.dot(Zi),h=Zi.dot(Ac),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-p-m,m,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$i)===null?!1:$i.x>=0&&$i.y>=0&&$i.x+$i.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,$i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,$i.x),l.addScaledVector(o,$i.y),l.addScaledVector(a,$i.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Rc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Rc,s.x),o.addScaledVector(Ic,s.y),o.addScaledVector(Pc,s.z),o}static isFrontFacing(t,e,n,i){return vi.subVectors(n,e),Zi.subVectors(t,e),vi.cross(Zi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),vi.cross(Zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;er.subVectors(i,n),nr.subVectors(s,n),Ec.subVectors(t,n);let l=er.dot(Ec),c=nr.dot(Ec);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,i);let h=er.dot(Tc),f=nr.dot(Tc);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(er,o);Cc.subVectors(t,s);let p=er.dot(Cc),m=nr.dot(Cc);if(m>=0&&p<=m)return e.copy(s);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(nr,a);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return qu.subVectors(s,i),a=(f-h)/(f-h+(p-m)),e.copy(i).addScaledVector(qu,a);let x=1/(g+y+u);return o=y*x,a=u*x,e.copy(n).addScaledVector(er,o).addScaledVector(nr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,_i):_i.fromBufferAttribute(s,o),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Go.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(t.matrixWorld),this.union(Go)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),Ho.subVectors(this.max,Vr),ir.subVectors(t.a,Vr),sr.subVectors(t.b,Vr),rr.subVectors(t.c,Vr),!Lc($p,ir,sr,rr,Ho)))return!1;ds.subVectors(sr,ir),fs.subVectors(rr,sr),Ns.subVectors(ir,rr);let e=[0,-ds.z,ds.y,0,-fs.z,fs.y,0,-Ns.z,Ns.y,ds.z,0,-ds.x,fs.z,0,-fs.x,Ns.z,0,-Ns.x,-ds.y,ds.x,0,-fs.y,fs.x,0,-Ns.y,Ns.x,0];return Lc(e,ir,sr,rr,Ho)?(Wo.crossVectors(ds,fs),e=[Wo.x,Wo.y,Wo.z],Lc(e,ir,sr,rr,Ho)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ji=[new $,new $,new $,new $,new $,new $,new $,new $],_i=new $,Go=new Bi,ir=new $,sr=new $,rr=new $,ds=new $,fs=new $,Ns=new $,Vr=new $,Ho=new $,Wo=new $,Fs=new $,$p=[1,0,0,0,1,0,0,0,1];function Lc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Fs.fromArray(r,s);let a=i.x*Math.abs(Fs.x)+i.y*Math.abs(Fs.y)+i.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),h=n.dot(Fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var mn=new $,qo=new fe,Jp=0,gn=class extends Di{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Hd,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zp(t,this.array)}};var Jr=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Hn=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kp=new Bi,kr=new $,Nc=new $,gs=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Kp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(kr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Nc)),this.expandByPoint(kr.copy(t.center).sub(Nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qp=0,hi=new Me,Fc=new Ui,or=new $,ei=new Bi,Gr=new Bi,Ii=new $,Xo=new $,Yo=new $,ni=class r extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fp(t)?Kr:Jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new se().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,n){return hi.makeTranslation(t,e,n),this.applyMatrix4(hi),this}scale(t,e,n){return hi.makeScale(t,e,n),this.applyMatrix4(hi),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Hn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ei.setFromBufferAttribute(s),this.morphTargetsRelative?(Xo.addVectors(this.boundingBox.min,ei.min),Yo.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(Xo),this.boundingBox.expandByPoint(Yo)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xo.addVectors(ei.min,Gr.min),Yo.addVectors(ei.max,Gr.max),ei.expandByPoint(Xo),ei.expandByPoint(Yo)):(ei.expandByPoint(Gr.min),ei.expandByPoint(Gr.max))}ei.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ii.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ii));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ii.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(t,c),Ii.add(or)),i=Math.max(i,n.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let d=0;d<n.count;d++)a[d]=new $,l[d]=new $;let h=new $,f=new $,u=new $,p=new fe,m=new fe,y=new fe,g=new $,x=new $;function _(d,U,X){c[d]=c[U]=c[X]=1,h.fromBufferAttribute(n,d),f.fromBufferAttribute(n,U),u.fromBufferAttribute(n,X),p.fromBufferAttribute(s,d),m.fromBufferAttribute(s,U),y.fromBufferAttribute(s,X),f.sub(h),u.sub(h),m.sub(p),y.sub(p);let J=1/(m.x*y.y-y.x*m.y);isFinite(J)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(J),x.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(J),a[d].add(g),a[U].add(g),a[X].add(g),l[d].add(x),l[U].add(x),l[X].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let d=0,U=I.length;d<U;++d){let X=I[d],J=X.start,D=X.count;for(let F=J,W=Math.min(t.count,J+D);F<W;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new $,R=new $,A=new $,v=new $;function C(d){A.fromBufferAttribute(i,d),v.copy(A);let U=a[d];S.copy(U),S.sub(A.multiplyScalar(A.dot(U))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),R.crossVectors(v,U);let J=R.dot(l[d])<0?-1:1;o.setXYZW(d,S.x,S.y,S.z,J)}for(let d=0,U=n.count;d<U;++d)c[d]&&C(d);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new $,s=new $,o=new $,a=new $,l=new $,c=new $,h=new $,f=new $;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let x=0;x<h;x++)u[m++]=c[p++]}return new gn(u,h,f)}if(this.index===null)return ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new $,tm=new $,em=new se,yi=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Dc.subVectors(n,e).cross(tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Dc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||em.getNormalMatrix(t),i=this.coplanarPoint(Dc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nm=0,Bs=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=wr,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Qc,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ae(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fa,this.stencilZFail=fa,this.stencilZPass=fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ne(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ne(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new fe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new fe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ki=new $,Uc=new $,jo=new $,Zo=new $,Qr=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ki.copy(this.origin).addScaledVector(this.direction,e),Ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Uc.copy(t).add(e).multiplyScalar(.5),jo.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(Uc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(jo),a=Zo.dot(this.direction),l=-Zo.dot(jo),c=Zo.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=s*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Uc).addScaledVector(jo,u),p}intersectSphere(t,e){if(t.radius<0)return null;Ki.subVectors(t.center,this.origin);let n=Ki.dot(this.direction),i=Ki.dot(Ki)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ki)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=n.x-o.x,_=n.y-o.y,I=n.z-o.z,S=Math.abs(l),R=Math.abs(c),A=Math.abs(h),v,C,d,U,X,J,D,F,W,O,k,nt;if(S>=R&&S>=A?(d=l,J=f,W=m,nt=x,l>=0?(v=c,C=h,U=u,X=p,D=y,F=g,O=_,k=I):(v=h,C=c,U=p,X=u,D=g,F=y,O=I,k=_)):R>=A?(d=c,J=u,W=y,nt=_,c>=0?(v=h,C=l,U=p,X=f,D=g,F=m,O=I,k=x):(v=l,C=h,U=f,X=p,D=m,F=g,O=x,k=I)):(d=h,J=p,W=g,nt=I,h>=0?(v=l,C=c,U=f,X=u,D=m,F=y,O=x,k=_):(v=c,C=l,U=u,X=f,D=y,F=m,O=_,k=x)),d===0)return null;let Z=v/d,lt=C/d,_t=1/d,mt=U-Z*J,ee=X-lt*J,ct=D-Z*W,Ct=F-lt*W,Dt=O-Z*nt,Ot=k-lt*nt,bt=Dt*Ct-Ot*ct,ie=mt*Ot-ee*Dt,ke=ct*ee-Ct*mt;if(i){if(bt<0||ie<0||ke<0)return null}else if((bt<0||ie<0||ke<0)&&(bt>0||ie>0||ke>0))return null;let Nt=bt+ie+ke;if(Nt===0)return null;let ce=_t*(bt*J+ie*W+ke*nt);return(Nt>0?ce<0:ce>0)?null:this.at(ce/Nt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mi=class extends Bs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xu=new Me,Ds=new Qr,$o=new gs,Yu=new $,Jo=new $,Ko=new $,Qo=new $,ju=new $,Zu=new $,$u=new $,ta=new fe,ea=new fe,na=new fe,Bc=new Pe,ia=new Pe,Ju=new $,sa=new $,je=class extends Ui{constructor(t=new ni,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){ia.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Bc.fromBufferAttribute(o[c],e),a?ia.addScaledVector(Bc,f):ia.addScaledVector(Bc.sub(n),f))}n.add(ia)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),Ds.copy(t.ray).recast(t.near),!($o.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere($o,Yu)===null||Ds.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(Xu.copy(s).invert(),Ds.copy(t.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&Ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ds)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=o[g.materialIndex],_=Math.max(g.start,p.start),I=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let S=_,R=I;S<R;S+=3){let A=a.getX(S),v=a.getX(S+1),C=a.getX(S+2);i=ra(this,x,t,n,c,h,f,A,v,C),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let _=a.getX(g),I=a.getX(g+1),S=a.getX(g+2);i=ra(this,o,t,n,c,h,f,_,I,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=o[g.materialIndex],_=Math.max(g.start,p.start),I=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=_,R=I;S<R;S+=3){let A=S,v=S+1,C=S+2;i=ra(this,x,t,n,c,h,f,A,v,C),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let _=g,I=g+1,S=g+2;i=ra(this,o,t,n,c,h,f,_,I,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function im(r,t,e,n,i,s,o,a){let l;if(t.side===Wn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===Ms,a),l===null)return null;sa.copy(a),sa.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(sa);return c<e.near||c>e.far?null:{distance:c,point:sa.clone(),object:r}}function ra(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,Jo),r.getVertexAttribute("position",l,Ko),r.getVertexAttribute("position",c,Qo);let h=im(r,t,e,n,Jo,Ko,Qo,Ju);if(h){let f=new $;$r.getBarycoord(Ju,Jo,Ko,Qo,f),i&&(r.getVertexAttribute("uv",a,ta),r.getVertexAttribute("uv",l,ea),r.getVertexAttribute("uv",c,na),h.uv=new fe().addScaledVector(ta,f.x).addScaledVector(ea,f.y).addScaledVector(na,f.z)),s&&(r.getVertexAttribute("uv1",a,ta),r.getVertexAttribute("uv1",l,ea),r.getVertexAttribute("uv1",c,na),h.uv1=new fe().addScaledVector(ta,f.x).addScaledVector(ea,f.y).addScaledVector(na,f.z)),o&&(r.getVertexAttribute("normal",a,ju),r.getVertexAttribute("normal",l,Zu),r.getVertexAttribute("normal",c,$u),h.normal=new $().addScaledVector(ju,f.x).addScaledVector(Zu,f.y).addScaledVector($u,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new $,materialIndex:0};$r.getNormal(Jo,Ko,Qo,u.normal),h.face=u,h.barycoord=f}return h}var ts=class extends Dn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=He,h=He,f,u){super(null,o,a,l,c,h,i,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Os=class extends gn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ar=new Me,Ku=new Me,oa=[],Qu=new Bi,sm=new Me,Hr=new je,Wr=new gs,zs=class extends je{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Os(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,sm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Qu.copy(t.boundingBox).applyMatrix4(ar),this.boundingBox.union(Qu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ar),Wr.copy(t.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ar),Ku.multiplyMatrices(n,ar),Hr.matrixWorld=Ku,Hr.raycast(t,oa);for(let o=0,a=oa.length;o<a;o++){let l=oa[o];l.instanceId=s,l.object=this,e.push(l)}oa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Os(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ts(new Float32Array(i*this.count),i,this.count,ja,oi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Us=new gs,rm=new fe(.5,.5),aa=new $,Vs=class{constructor(t=new yi,e=new yi,n=new yi,i=new yi,s=new yi,o=new yi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],m=s[8],y=s[9],g=s[10],x=s[11],_=s[12],I=s[13],S=s[14],R=s[15];if(i[0].setComponents(c-o,p-h,x-m,R-_).normalize(),i[1].setComponents(c+o,p+h,x+m,R+_).normalize(),i[2].setComponents(c+a,p+f,x+y,R+I).normalize(),i[3].setComponents(c-a,p-f,x-y,R-I).normalize(),n)i[4].setComponents(l,u,g,S).normalize(),i[5].setComponents(c-l,p-u,x-g,R-S).normalize();else if(i[4].setComponents(c-l,p-u,x-g,R-S).normalize(),e===ui)i[5].setComponents(c+l,p+u,x+g,R+S).normalize();else if(e===jr)i[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Us)}intersectsSprite(t){Us.center.set(0,0,0);let e=rm.distanceTo(t.center);return Us.radius=.7071067811865476+e,Us.applyMatrix4(t.matrixWorld),this.intersectsSphere(Us)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(aa.x=i.normal.x>0?t.max.x:t.min.x,aa.y=i.normal.y>0?t.max.y:t.min.y,aa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(aa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new Me,Ca=class r{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];td.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Vs),n[i].setFromProjectionMatrix(td,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Vs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var to=class extends Dn{constructor(t=[],e=ns,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yr=class extends Dn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Dn{constructor(t,e,n=ri,i,s,o,a=He,l=He,c,h=Fi,f=1){if(h!==Fi&&h!==Oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new xr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},eo=class extends bi{constructor(t,e=ri,n=ns,i,s,o=He,a=He,l,c=Fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},no=class extends Dn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},es=class r extends ni{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Hn(c,3)),this.setAttribute("normal",new Hn(h,3)),this.setAttribute("uv",new Hn(f,2));function m(y,g,x,_,I,S,R,A,v,C,d){let U=S/v,X=R/C,J=S/2,D=R/2,F=A/2,W=v+1,O=C+1,k=0,nt=0,Z=new $;for(let lt=0;lt<O;lt++){let _t=lt*X-D;for(let mt=0;mt<W;mt++){let ee=mt*U-J;Z[y]=ee*_,Z[g]=_t*I,Z[x]=F,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[g]=0,Z[x]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(mt/v),f.push(1-lt/C),k+=1}}for(let lt=0;lt<C;lt++)for(let _t=0;_t<v;_t++){let mt=u+_t+W*lt,ee=u+_t+W*(lt+1),ct=u+(_t+1)+W*(lt+1),Ct=u+(_t+1)+W*lt;l.push(mt,ee,Ct),l.push(ee,ct,Ct),nt+=6}a.addGroup(p,nt,d),p+=nt,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var io=class r extends ni{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new $,h=new fe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Hn(o,3)),this.setAttribute("normal",new Hn(a,3)),this.setAttribute("uv",new Hn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ra=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ne("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,p=(o-h)/u;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new fe:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,i=[],s=[],o=[],a=new $,l=new Me;for(let p=0;p<=t;p++){let m=p/t;i[p]=this.getTangentAt(m,new $)}s[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(xe(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(xe(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Sh(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,i(o,a,u,p)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var ed=new $,nd=new $,Oc=new Sh,zc=new Sh,Vc=new Sh,xs=class extends Ra{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new $){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(nd.subVectors(i[0],i[1]).add(i[0]),c=nd);let f=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(ed.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=ed),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Oc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,y,g),zc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,y,g),Vc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),zc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Vc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Oc.calc(l),zc.calc(l),Vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new $().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Zn=class r extends ni{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,u=e/l,p=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let _=x*u-o;for(let I=0;I<c;I++){let S=I*f-s;m.push(S,-_,0),y.push(0,0,1),g.push(I/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let I=_+c*x,S=_+c*(x+1),R=_+1+c*(x+1),A=_+1+c*x;p.push(I,S,A),p.push(S,R,A)}this.setIndex(p),this.setAttribute("position",new Hn(m,3)),this.setAttribute("normal",new Hn(y,3)),this.setAttribute("uv",new Hn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function qs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(id(i))i.isRenderTargetTexture?(ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(id(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Bn(r){let t={};for(let e=0;e<r.length;e++){let n=qs(r[e]);for(let i in n)t[i]=n[i]}return t}function id(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function om(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function wh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ye.workingColorSpace}var Zd={clone:qs,merge:Bn},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Bs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=om(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ae().setHex(i.value);break;case"v2":this.uniforms[n].value=new fe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new $().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new se().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Me().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ia=class extends vn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Pa=class extends Bs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends Bs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function lr(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function la(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var vs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Na=class extends vs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:s=t,a=2*e-n;break;case Wc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=t,l=2*n-e;break;case Wc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(i-e),y=m*m,g=y*m,x=-u*g+2*u*y-u*m,_=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,I=(-1-p)*g+(1.5+p)*y+.5*m,S=p*g-p*y;for(let R=0;R!==a;++R)s[R]=x*o[h+R]+_*o[c+R]+I*o[l+R]+S*o[f+R];return s}},Fa=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},Da=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ua=class extends vs{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),y=1-m;for(let g=0;g!==a;++g)s[g]=o[c+g]*y+o[l+g]*m;return s}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=p*u+m*2,_=f[x],I=f[x+1],S=t*u+m*2,R=h[S],A=h[S+1],v=hm(n,e,_,R,i);s[m]=$d(v,y,I,A,g)}return s}};function $d(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function cm(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function hm(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=$d(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=cm(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ii=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lr(e,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lr(t.times,Array),values:lr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),la(t.settings)&&(n.settings={inTangents:lr(t.settings.inTangents,Array),outTangents:lr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ua(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case Sa:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ne("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Sa;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;la(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;la(this.settings)&&(rd(this.settings.inTangents,t),rd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Up(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===da,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let y=e[f+m];if(y!==e[u+m]||y!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,la(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function sd(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function rd(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Sa;var _s=class extends ii{constructor(t,e,n){super(t,e,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=qr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends ii{constructor(t,e,n,i){super(t,e,n,i)}};Ba.prototype.ValueTypeName="color";var Oa=class extends ii{constructor(t,e,n,i){super(t,e,n,i)}};Oa.prototype.ValueTypeName="number";var za=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)an.slerpFlat(s,0,o,c-a,o,c,l);return s}},so=class extends ii{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends ii{constructor(t,e,n){super(t,e,n)}};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=qr;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends ii{constructor(t,e,n,i){super(t,e,n,i)}};Va.prototype.ValueTypeName="vector";var pa={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(od(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!od(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function od(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var ka=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jd=new ka,Mr=class{constructor(t){this.manager=t!==void 0?t:Jd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";var cr=new WeakMap,Ga=class extends Mr{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=pa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=cr.get(o);f===void 0&&(f=[],cr.set(o,f)),f.push({onLoad:e,onError:i})}return o}let a=mr("img");function l(){h(),e&&e(this);let f=cr.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}cr.delete(this),s.manager.itemEnd(t)}function c(f){h(),i&&i(f),pa.remove(`image:${t}`);let u=cr.get(this)||[];for(let p=0;p<u.length;p++){let m=u[p];m.onError&&m.onError(f)}cr.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),pa.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ro=class extends Mr{constructor(t){super(t)}load(t,e,n,i){let s=new Dn,o=new Ga(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}};var ca=new $,ha=new an,Pi=new $,oo=class extends Ui{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ca,ha,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ca,ha,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ca,ha,Pi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ps=new $,ad=new fe,ld=new fe,Gn=class extends oo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ps.x,ps.y).multiplyScalar(-t/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-t/ps.z)}getViewSize(t,e){return this.getViewBounds(t,ad,ld),e.subVectors(ld,ad)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ks=class extends oo{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var hr=-90,ur=1,br=class extends Ui{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Gn(hr,ur,t,e);i.layers=this.layers,this.add(i);let s=new Gn(hr,ur,t,e);s.layers=this.layers,this.add(s);let o=new Gn(hr,ur,t,e);o.layers=this.layers,this.add(o);let a=new Gn(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new Gn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new Gn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ha=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",um=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",dm="[^"+Ah.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),pm=/(WCOD+)?/.source.replace("WCOD",dm),mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),gm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),xm=new RegExp("^"+fm+pm+mm+gm+"$"),vm=["material","materials","bones","map"],ua=["__proto__","constructor","prototype"],qc=class{constructor(t,e,n){let i=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(um,"")}static parseTrackName(t){let e=xm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);vm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ne("PropertyBinding: No target node found for track: "+this.path+".");return}if(ua.includes(n)||ua.includes(e.objectIndex)||ua.includes(i)||ua.includes(s)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=qc;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GM=new Float32Array(1);var cd=new Me,ao=class{constructor(t,e,n=0,i=1/0){this.ray=new Qr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new vr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return cd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cd),this}intersectObject(t,e=!0,n=[]){return Xc(t,this,n,e),n.sort(hd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Xc(t[i],this,n,e);return n.sort(hd),n}};function hd(r,t){return r.distance-t.distance}function Xc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Xc(s[o],t,e,!0)}}var Yc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function Th(r,t,e,n){let i=_m(n);switch(e){case ph:return r*t;case ja:return r*t/i.components*i.byteLength;case Za:return r*t/i.components*i.byteLength;case Ss:return r*t*2/i.components*i.byteLength;case $a:return r*t*2/i.components*i.byteLength;case mh:return r*t*3/i.components*i.byteLength;case Ai:return r*t*4/i.components*i.byteLength;case Ja:return r*t*4/i.components*i.byteLength;case uo:case fo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Qa:case el:return Math.max(r,16)*Math.max(t,8)/4;case Ka:case tl:return Math.max(r,8)*Math.max(t,8)/2;case nl:case il:case rl:case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case sl:case go:case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case dl:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case fl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case bl:case Sl:case wl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Al:case El:return Math.ceil(r/4)*Math.ceil(t/4)*8;case xo:case Tl:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _m(r){switch(r){case si:case hh:return{byteLength:1,components:1};case Ar:case uh:case wi:return{byteLength:2,components:1};case Xa:case Ya:return{byteLength:2,components:4};case ri:case qa:case oi:return{byteLength:4,components:1};case dh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yf(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function Mm(r){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=r.createBuffer();r.bindBuffer(c,p),r.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=r.HALF_FLOAT;else if(h instanceof Uint16Array)m=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=r.SHORT;else if(h instanceof Uint32Array)m=r.UNSIGNED_INT;else if(h instanceof Int32Array)m=r.INT;else if(h instanceof Int8Array)m=r.BYTE;else if(h instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,f);else{u.sort(i);let p=0;for(let m=1;m<u.length;m++){let y=u[p],g=u[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,y=u.length;m<y;m++){let g=u[m];r.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Dm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Um=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Xm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,cg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ug=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,fg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_g=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,yg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ag=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Pg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$g=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,o0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,g0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,y0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,C0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,R0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,I0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,N0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,F0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,U0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,V0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,k0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,G0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,q0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,X0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,J0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,K0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Q0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Am,alphatest_fragment:Em,alphatest_pars_fragment:Tm,aomap_fragment:Cm,aomap_pars_fragment:Rm,batching_pars_vertex:Im,batching_vertex:Pm,begin_vertex:Lm,beginnormal_vertex:Nm,bsdfs:Fm,iridescence_fragment:Dm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:zm,clipping_planes_vertex:Vm,color_fragment:km,color_pars_fragment:Gm,color_pars_vertex:Hm,color_vertex:Wm,common:qm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:Ym,displacementmap_vertex:jm,emissivemap_fragment:Zm,emissivemap_pars_fragment:$m,colorspace_fragment:Jm,colorspace_pars_fragment:Km,envmap_fragment:Qm,envmap_common_pars_fragment:tg,envmap_pars_fragment:eg,envmap_pars_vertex:ng,envmap_physical_pars_fragment:fg,envmap_vertex:ig,fog_vertex:sg,fog_pars_vertex:rg,fog_fragment:og,fog_pars_fragment:ag,gradientmap_pars_fragment:lg,lightmap_pars_fragment:cg,lights_lambert_fragment:hg,lights_lambert_pars_fragment:ug,lights_pars_begin:dg,lights_toon_fragment:pg,lights_toon_pars_fragment:mg,lights_phong_fragment:gg,lights_phong_pars_fragment:xg,lights_physical_fragment:vg,lights_physical_pars_fragment:_g,lights_fragment_begin:yg,lights_fragment_maps:Mg,lights_fragment_end:bg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Ag,logdepthbuf_pars_vertex:Eg,logdepthbuf_vertex:Tg,map_fragment:Cg,map_pars_fragment:Rg,map_particle_fragment:Ig,map_particle_pars_fragment:Pg,metalnessmap_fragment:Lg,metalnessmap_pars_fragment:Ng,morphinstance_vertex:Fg,morphcolor_vertex:Dg,morphnormal_vertex:Ug,morphtarget_pars_vertex:Bg,morphtarget_vertex:Og,normal_fragment_begin:zg,normal_fragment_maps:Vg,normal_pars_fragment:kg,normal_pars_vertex:Gg,normal_vertex:Hg,normalmap_pars_fragment:Wg,clearcoat_normal_fragment_begin:qg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:jg,opaque_fragment:Zg,packing:$g,premultiplied_alpha_fragment:Jg,project_vertex:Kg,dithering_fragment:Qg,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:n0,shadowmap_pars_fragment:i0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:o0,skinbase_vertex:a0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:v0,uv_vertex:_0,worldpos_vertex:y0,background_vert:M0,background_frag:b0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:A0,cube_frag:E0,depth_vert:T0,depth_frag:C0,distance_vert:R0,distance_frag:I0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:N0,linedashed_frag:F0,meshbasic_vert:D0,meshbasic_frag:U0,meshlambert_vert:B0,meshlambert_frag:O0,meshmatcap_vert:z0,meshmatcap_frag:V0,meshnormal_vert:k0,meshnormal_frag:G0,meshphong_vert:H0,meshphong_frag:W0,meshphysical_vert:q0,meshphysical_frag:X0,meshtoon_vert:Y0,meshtoon_frag:j0,points_vert:Z0,points_frag:$0,shadow_vert:J0,shadow_frag:K0,sprite_vert:Q0,sprite_frag:tx},Mo=class extends Un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new to(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new es(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:Gs});s.uniforms.tEquirect.value=e;let o=new je(i,s),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=xn),new br(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Pl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new br(1,10,null),this._boxMesh=new je(new es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ns||t.mapping===bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Kd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(r,t,e){return new Mo(r,{minFilter:Si,generateMipmaps:t,type:wi,colorSpace:Xr,depthBuffer:e})}function Cr(r,t,e){return new vn({name:r,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:Wn,blending:Gs,depthTest:!1,depthWrite:!1})}function Kd(r){return Cr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Qd(r){return Cr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ex=256,tf=256,nx=512,Ih=class{constructor(t){this._cubeMapGenerator=new Pl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Cl(6/s),16),ex),a=Math.min(2*o,tf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ll(o,!1,!1),n.texture.minFilter=xn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ix());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===ns||t.mapping===bs?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Cl(i),tf),nx);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ix(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Lt={common:{diffuse:{value:new Ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Ae(16777215)},opacity:{value:1},center:{value:new fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Vi={basic:{uniforms:Bn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Bn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ae(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Bn([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ae(0)},specular:{value:new Ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Bn([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Bn([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Ae(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Bn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Bn([Lt.points,Lt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Bn([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Bn([Lt.common,Lt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Bn([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Bn([Lt.sprite,Lt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Bn([Lt.common,Lt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Bn([Lt.lights,Lt.fog,{color:{value:new Ae(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Vi.physical={uniforms:Bn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Ae(0)},specularColor:{value:new Ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Rl={r:0,b:0,g:0},sx=new Me,Mf=new se;Mf.set(-1,0,0,0,1,0,0,0,1);function rx(r,t,e,n,i,s){let o=new Ae(0),a=i===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,m=null;function y(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let v=A.mapping;(v===ns||v===bs||v===co||v===ho)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(R):A=t.get(A)}return A}function g(R){let A=R.background,v=p.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(R,v));let C=R.backgroundBlurriness;if(v.texture!==A||v.version!==A.pmremVersion||v.blurriness!==C){let d=A.image;if(!(d&&(A.isCubeTexture===!0?d.length===6&&d.includes(void 0)===!1:d.height>0)))return null;m===null&&(m=new Ih(r)),v.renderTarget=m.fromTexture(A,C,v.renderTarget),v.texture!==A&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),A.addEventListener("dispose",v.onTextureDispose),v.texture=A),v.version=A.pmremVersion,v.blurriness=C}return v.renderTarget.texture}function x(R){let A=!1,v=y(R);v===null?I(o,a):v&&v.isColor&&(I(v,1),A=!0);let C=r.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(R,A){let v=y(A);v&&v.isCubeTexture?(c===void 0&&(c=new je(new es(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:qs(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,d,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(sx.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Mf),c.material.toneMapped=ye.getTransfer(v.colorSpace)!==Fe,(h!==v||f!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new je(new Zn(2,2),new vn({name:"BackgroundMaterial",uniforms:qs(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ye.getTransfer(v.colorSpace)!==Fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function I(R,A){R.getRGB(Rl,wh(r)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,A,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(R,A=1){o.set(R),a=A,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,I(o,a)},render:x,addToRenderList:_,dispose:S}}function ox(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(X,J,D,F,W){let O=!1,k=f(X,F,D,J);s!==k&&(s=k,c(s.object)),O=p(X,F,D,W),O&&m(X,F,D,W),W!==null&&t.update(W,r.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,S(X,J,D,F),W!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return r.createVertexArray()}function c(X){return r.bindVertexArray(X)}function h(X){return r.deleteVertexArray(X)}function f(X,J,D,F){let W=F.wireframe===!0,O=n[J.id];O===void 0&&(O={},n[J.id]=O);let k=X.isInstancedMesh===!0?X.id:0,nt=O[k];nt===void 0&&(nt={},O[k]=nt);let Z=nt[D.id];Z===void 0&&(Z={},nt[D.id]=Z);let lt=Z[W];return lt===void 0&&(lt=u(l()),Z[W]=lt),lt}function u(X){let J=[],D=[],F=[];for(let W=0;W<e;W++)J[W]=0,D[W]=0,F[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:D,attributeDivisors:F,object:X,attributes:{},index:null}}function p(X,J,D,F){let W=s.attributes,O=J.attributes,k=0,nt=D.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let _t=W[Z],mt=O[Z];if(mt===void 0&&(Z==="instanceMatrix"&&X.instanceMatrix&&(mt=X.instanceMatrix),Z==="instanceColor"&&X.instanceColor&&(mt=X.instanceColor)),_t===void 0||_t.attribute!==mt||mt&&_t.data!==mt.data)return!0;k++}return s.attributesNum!==k||s.index!==F}function m(X,J,D,F){let W={},O=J.attributes,k=0,nt=D.getAttributes();for(let Z in nt)if(nt[Z].location>=0){let _t=O[Z];_t===void 0&&(Z==="instanceMatrix"&&X.instanceMatrix&&(_t=X.instanceMatrix),Z==="instanceColor"&&X.instanceColor&&(_t=X.instanceColor));let mt={};mt.attribute=_t,_t&&_t.data&&(mt.data=_t.data),W[Z]=mt,k++}s.attributes=W,s.attributesNum=k,s.index=F}function y(){let X=s.newAttributes;for(let J=0,D=X.length;J<D;J++)X[J]=0}function g(X){x(X,0)}function x(X,J){let D=s.newAttributes,F=s.enabledAttributes,W=s.attributeDivisors;D[X]=1,F[X]===0&&(r.enableVertexAttribArray(X),F[X]=1),W[X]!==J&&(r.vertexAttribDivisor(X,J),W[X]=J)}function _(){let X=s.newAttributes,J=s.enabledAttributes;for(let D=0,F=J.length;D<F;D++)J[D]!==X[D]&&(r.disableVertexAttribArray(D),J[D]=0)}function I(X,J,D,F,W,O,k){k===!0?r.vertexAttribIPointer(X,J,D,W,O):r.vertexAttribPointer(X,J,D,F,W,O)}function S(X,J,D,F){y();let W=F.attributes,O=D.getAttributes(),k=J.defaultAttributeValues;for(let nt in O){let Z=O[nt];if(Z.location>=0){let lt=W[nt];if(lt===void 0&&(nt==="instanceMatrix"&&X.instanceMatrix&&(lt=X.instanceMatrix),nt==="instanceColor"&&X.instanceColor&&(lt=X.instanceColor)),lt!==void 0){let _t=lt.normalized,mt=lt.itemSize,ee=t.get(lt);if(ee===void 0)continue;let ct=ee.buffer,Ct=ee.type,Dt=ee.bytesPerElement,Ot=Ct===r.INT||Ct===r.UNSIGNED_INT||lt.gpuType===qa;if(lt.isInterleavedBufferAttribute){let bt=lt.data,ie=bt.isInterleavedBuffer===!0?bt.stride:bt.itemSize,ke=lt.offset;if(bt.isInstancedInterleavedBuffer||bt.isInstancedBufferAttribute){for(let Nt=0;Nt<Z.locationSize;Nt++)x(Z.location+Nt,bt.meshPerAttribute);X.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Nt=0;Nt<Z.locationSize;Nt++)g(Z.location+Nt);r.bindBuffer(r.ARRAY_BUFFER,ct);for(let Nt=0;Nt<Z.locationSize;Nt++)I(Z.location+Nt,mt/Z.locationSize,Ct,_t,ie*Dt,(ke+mt/Z.locationSize*Nt)*Dt,Ot)}else{if(lt.isInstancedBufferAttribute){for(let bt=0;bt<Z.locationSize;bt++)x(Z.location+bt,lt.meshPerAttribute);X.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let bt=0;bt<Z.locationSize;bt++)g(Z.location+bt);r.bindBuffer(r.ARRAY_BUFFER,ct);for(let bt=0;bt<Z.locationSize;bt++)I(Z.location+bt,mt/Z.locationSize,Ct,_t,mt*Dt,mt/Z.locationSize*bt*Dt,Ot)}}else if(k!==void 0){let _t=k[nt];if(_t!==void 0)switch(_t.length){case 2:r.vertexAttrib2fv(Z.location,_t);break;case 3:r.vertexAttrib3fv(Z.location,_t);break;case 4:r.vertexAttrib4fv(Z.location,_t);break;default:r.vertexAttrib1fv(Z.location,_t)}}}}_()}function R(){d();for(let X in n){let J=n[X];for(let D in J){let F=J[D];for(let W in F){let O=F[W];for(let k in O)h(O[k].object),delete O[k];delete F[W]}}delete n[X]}}function A(X){if(n[X.id]===void 0)return;let J=n[X.id];for(let D in J){let F=J[D];for(let W in F){let O=F[W];for(let k in O)h(O[k].object),delete O[k];delete F[W]}}delete n[X.id]}function v(X){for(let J in n){let D=n[J];for(let F in D){let W=D[F];if(W[X.id]===void 0)continue;let O=W[X.id];for(let k in O)h(O[k].object),delete O[k];delete W[X.id]}}}function C(X){for(let J in n){let D=n[J],F=X.isInstancedMesh===!0?X.id:0,W=D[F];if(W!==void 0){for(let O in W){let k=W[O];for(let nt in k)h(k[nt].object),delete k[nt];delete W[O]}delete D[F],Object.keys(D).length===0&&delete n[J]}}}function d(){U(),o=!0,s!==i&&(s=i,c(s.object))}function U(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:d,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function ax(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function lx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Ai&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let C=v===wi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==si&&v!==oi&&!C&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ne("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ne("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),I=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=r.getParameter(r.MAX_SAMPLES),A=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:I,maxFragmentUniforms:S,maxSamples:R,samples:A}}function cx(r){let t=this,e=null,n=0,i=!1,s=!1,o=new yi,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||i;return i=u,n=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=r.get(f);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{let _=s?0:n,I=_*4,S=x.clippingState||null;l.value=S,S=h(m,u,I,p);for(let R=0;R!==I;++R)S[R]=e[R];x.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=p+y*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let I=0,S=p;I!==y;++I,S+=4)o.copy(f[I]).applyMatrix4(_,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var ef=256,hx=3,ux=20,bf=256,Sf=16,dx=3,fx=new $,px=new Ae,Nl=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=fx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(px));let g=new br(n,i,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ef,Cl(t))}_fromTexture(t,e){t.mapping===ns||t.mapping===bs?this._setSize(t.image.length===0?ef:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-hx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=mx(),this._integrationMaterial=gx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Sf);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-dx)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(bf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xx());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function mx(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gx(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xx(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ux}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vx(r){let t=new WeakMap,e=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?o(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===co||p===ho)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Mo(m.height);return y.fromEquirectangularTexture(r,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===co||p===ho,y=p===ns||p===bs;if(m||y){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Nl(r)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Nl(r)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,p){return p===co?u.mapping=ns:p===ho&&(u.mapping=bs),u}function l(u){let p=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function _x(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ni("WebGLRenderer: "+n+" extension not supported."),i}}}function yx(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let y=s.get(m);y&&(t.remove(y),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],r.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,I=g.count>=65535?Kr:Jr,S=new I(Math.ceil(_/3)*6,1),R=S.array;if(y!==null){let v=y.array;x=y.version;for(let C=0,d=0;C<_;C+=3){let U=v[C+0],X=v[C+1],J=v[C+2];R[d++]=U,R[d++]=X,R[d++]=X,R[d++]=J,R[d++]=J,R[d++]=U}}else{x=g.version;for(let v=0,C=0;v<_;v+=3){let d=v+0,U=v+1,X=v+2;R[C++]=d,R[C++]=U,R[C++]=U,R[C++]=X,R[C++]=X,R[C++]=d}}S.version=x;let A=s.get(m);A&&t.remove(A),s.set(m,S)}function u(m){let y=s.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return s.get(m)}function p(){for(let m in i){let y=i[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function Mx(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){r.drawElements(n,u,s,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(r.drawElementsInstanced(n,u,s,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,p);let y=0;for(let g=0;g<p;g++)y+=u[g];e.update(y,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function bx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Sx(r,t,e){let n=new WeakMap,i=new Pe;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let d=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",d)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],I=0;p===!0&&(I=1),m===!0&&(I=2),y===!0&&(I=3);let S=a.attributes.position.count*I,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*R*4*f),v=new Zr(A,S,R,f);v.type=oi,v.needsUpdate=!0;let C=I*4;for(let U=0;U<f;U++){let X=g[U],J=x[U],D=_[U],F=S*R*4*U;for(let W=0;W<X.count;W++){let O=W*C;p===!0&&(i.fromBufferAttribute(X,W),A[F+O+0]=i.x,A[F+O+1]=i.y,A[F+O+2]=i.z,A[F+O+3]=0),m===!0&&(i.fromBufferAttribute(J,W),A[F+O+4]=i.x,A[F+O+5]=i.y,A[F+O+6]=i.z,A[F+O+7]=0),y===!0&&(i.fromBufferAttribute(D,W),A[F+O+8]=i.x,A[F+O+9]=i.y,A[F+O+10]=i.z,A[F+O+11]=D.itemSize===4?i.w:1)}}u={count:f,texture:v,size:new fe(S,R)},n.set(a,u),a.addEventListener("dispose",d)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function wx(r,t,e,n,i){let s=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ax={[eh]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function Ex(r,t,e,n,i,s){let o=new Un(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ni;h.setAttribute("position",new Hn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Hn([0,2,0,0,2,0],2));let f=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new je(h,f),p=new ks(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,_=null,I=[],S=!1,R=performance.now();this.setSize=function(A,v){o.setSize(A,v),a!==null&&a.setSize(A,v),l!==null&&l.setSize(A,v);for(let C=0;C<I.length;C++){let d=I[C];d.setSize&&d.setSize(A,v)}},this.setEffects=function(A){I=A,S=I.length>0&&I[0].isRenderPass===!0;let v=o.width,C=o.height;I.length>0&&a===null&&(a=new Un(v,C,{type:wi,depthBuffer:!1,stencilBuffer:!1}),l=new Un(v,C,{type:wi,depthBuffer:!1,stencilBuffer:!1}));let d=i===!0&&I.some(U=>U.needsDepthTexture===!0);d!==(o.depthTexture!==null)&&(d===!0&&c===null&&(c=new bi(v,C),s===!0&&(c.format=Oi,c.type=Ws)),o.dispose(),o.depthTexture=d?c:null,o.resolveDepthBuffer=d,o.storeMultisampledDepthBuffer=d);for(let U=0;U<I.length;U++){let X=I[U];X.setSize&&X.setSize(v,C),d&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(A,v){if(g||A.toneMapping===pi&&I.length===0)return!1;if(_=v,v!==null){let C=v.width,d=v.height;(o.width!==C||o.height!==d)&&this.setSize(C,d)}return S===!1&&A.setRenderTarget(o),x=A.toneMapping,A.toneMapping=pi,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=x,g=!0;let v=performance.now(),C=(v-R)/1e3;R=v;let d=o,U=a;for(let X=0;X<I.length;X++){let J=I[X];J.enabled!==!1&&(J.render(A,U,d,C),J.needsSwap!==!1&&(d=U,U=U===a?l:a))}if(m!==A.outputColorSpace||y!==A.toneMapping){m=A.outputColorSpace,y=A.toneMapping,f.defines={},ye.getTransfer(m)===Fe&&(f.defines.SRGB_TRANSFER="");let X=Ax[y];X&&(f.defines[X]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=d.texture,A.setRenderTarget(_),A.render(u,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var wf=new Dn,Af=new bi(1,1),Ef=new eo(1),Tf=new Zr,Cf=new Ta,Rf=new to,nf=[],sf=[],rf=new Float32Array(16),of=new Float32Array(9),af=new Float32Array(4);function Rr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=nf[i];if(s===void 0&&(s=new Float32Array(i),nf[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function _n(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function yn(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Dl(r,t){let e=sf[t];e===void 0&&(e=new Int32Array(t),sf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Tx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Cx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;r.uniform2fv(this.addr,t),yn(e,t)}}function Rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;r.uniform3fv(this.addr,t),yn(e,t)}}function Ix(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;r.uniform4fv(this.addr,t),yn(e,t)}}function Px(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;af.set(n),r.uniformMatrix2fv(this.addr,!1,af),yn(e,n)}}function Lx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;of.set(n),r.uniformMatrix3fv(this.addr,!1,of),yn(e,n)}}function Nx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(_n(e,n))return;rf.set(n),r.uniformMatrix4fv(this.addr,!1,rf),yn(e,n)}}function Fx(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;r.uniform2iv(this.addr,t),yn(e,t)}}function Ux(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;r.uniform3iv(this.addr,t),yn(e,t)}}function Bx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;r.uniform4iv(this.addr,t),yn(e,t)}}function Ox(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function zx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;r.uniform2uiv(this.addr,t),yn(e,t)}}function Vx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;r.uniform3uiv(this.addr,t),yn(e,t)}}function kx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;r.uniform4uiv(this.addr,t),yn(e,t)}}function Ul(r){return r.version===0&&(r.compareFunction=_h,r.needsUpdate=!0),r}function Gx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Ul(Af):s=wf,e.setTexture2D(t||s,i)}function Hx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Cf,i)}function Wx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Ul(Ef):s=Rf,e.setTextureCube(t||s,i)}function qx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Tf,i)}function Xx(r){switch(r){case 5126:return Tx;case 35664:return Cx;case 35665:return Rx;case 35666:return Ix;case 35674:return Px;case 35675:return Lx;case 35676:return Nx;case 5124:case 35670:return Fx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ux;case 35669:case 35673:return Bx;case 5125:return Ox;case 36294:return zx;case 36295:return Vx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return qx}}function Yx(r,t){r.uniform1fv(this.addr,t)}function jx(r,t){let e=Rr(t,this.size,2);r.uniform2fv(this.addr,e)}function Zx(r,t){let e=Rr(t,this.size,3);r.uniform3fv(this.addr,e)}function $x(r,t){let e=Rr(t,this.size,4);r.uniform4fv(this.addr,e)}function Jx(r,t){let e=Rr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Kx(r,t){let e=Rr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Qx(r,t){let e=Rr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function tv(r,t){r.uniform1iv(this.addr,t)}function ev(r,t){r.uniform2iv(this.addr,t)}function nv(r,t){r.uniform3iv(this.addr,t)}function iv(r,t){r.uniform4iv(this.addr,t)}function sv(r,t){r.uniform1uiv(this.addr,t)}function rv(r,t){r.uniform2uiv(this.addr,t)}function ov(r,t){r.uniform3uiv(this.addr,t)}function av(r,t){r.uniform4uiv(this.addr,t)}function lv(r,t,e){let n=this.cache,i=t.length,s=Dl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),yn(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Ul(Af):o=wf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function cv(r,t,e){let n=this.cache,i=t.length,s=Dl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Cf,s[o])}function hv(r,t,e){let n=this.cache,i=t.length,s=Dl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),yn(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Ul(Ef):o=Rf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function uv(r,t,e){let n=this.cache,i=t.length,s=Dl(e,i);_n(n,s)||(r.uniform1iv(this.addr,s),yn(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Tf,s[o])}function dv(r){switch(r){case 5126:return Yx;case 35664:return jx;case 35665:return Zx;case 35666:return $x;case 35674:return Jx;case 35675:return Kx;case 35676:return Qx;case 5124:case 35670:return tv;case 35667:case 35671:return ev;case 35668:case 35672:return nv;case 35669:case 35673:return iv;case 5125:return sv;case 36294:return rv;case 36295:return ov;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return lv;case 35679:case 36299:case 36307:return cv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return uv}}var Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xx(e.type)}},Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dv(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function lf(r,t){r.seq.push(t),r.map[t.id]=t}function fv(r,t,e){let n=r.name,i=n.length;for(Ch.lastIndex=0;;){let s=Ch.exec(n),o=Ch.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){lf(e,c===void 0?new Ph(a,r,t):new Lh(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Nh(a),lf(e,f)),e=f}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);fv(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function cf(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var pv=37297,mv=0;function gv(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var hf=new se;function xv(r){ye._getMatrix(hf,ye.workingColorSpace,r);let t=`mat3( ${hf.elements.map(e=>e.toFixed(4))} )`;switch(ye.getTransfer(r)){case Yr:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return ne("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function uf(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+gv(r.getShaderSource(t),a)}else return s}function vv(r,t){let e=xv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _v={[eh]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function yv(r,t){let e=_v[t];return e===void 0?(ne("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new $;function Mv(){ye.getLuminanceCoefficients(Il);let r=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function Sv(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function wv(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function yo(r){return r!==""}function df(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ff(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(r){return r.replace(Av,Ev)}function Ev(r,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fh(e)}var Tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pf(r){return r.replace(Tv,Cv)}function Cv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function mf(r){let t=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Rv={[lo]:"SHADOWMAP_TYPE_PCF",[Sr]:"SHADOWMAP_TYPE_VSM"};function Iv(r){return Rv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Pv={[bs]:"ENVMAP_MODE_REFRACTION"};function Lv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Pv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nv={[th]:"ENVMAP_BLENDING_MULTIPLY",[Ld]:"ENVMAP_BLENDING_MIX",[Nd]:"ENVMAP_BLENDING_ADD"};function Fv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Nv[r.combine]||"ENVMAP_BLENDING_NONE"}function Dv(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Iv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Lv(e),f=Fv(e),u=bv(e),p=Sv(s),m=i.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(y=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?pe.tonemapping_pars_fragment:"",e.toneMapping!==pi?yv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,vv("linearToOutputTexel",e.outputColorSpace),Mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=Fh(o),o=df(o,e),o=ff(o,e),a=Fh(a),a=df(a,e),a=ff(a,e),o=pf(o),a=pf(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+y+o,I=x+g+a,S=cf(i,i.VERTEX_SHADER,_),R=cf(i,i.FRAGMENT_SHADER,I);i.attachShader(m,S),i.attachShader(m,R),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(U){if(r.debug.checkShaderErrors){let X=i.getProgramInfoLog(m)||"",J=i.getShaderInfoLog(S)||"",D=i.getShaderInfoLog(R)||"",F=X.trim(),W=J.trim(),O=D.trim(),k=!0,nt=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,S,R);else{let Z=uf(i,S,"vertex"),lt=uf(i,R,"fragment");te("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+F+`
`+Z+`
`+lt)}else F!==""?ne("WebGLProgram: Program Info Log:",F):(W===""||O==="")&&(nt=!1);nt&&(U.diagnostics={runnable:k,programLog:F,vertexShader:{log:W,prefix:y},fragmentShader:{log:O,prefix:g}})}i.deleteShader(S),i.deleteShader(R),v=new Tr(i,m),C=wv(i,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let d=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=i.getProgramParameter(m,pv)),d},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=R,this}var Uv=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uh(t),e.set(t,n)),n}},Uh=class{constructor(t){this.id=Uv++,this.code=t,this.usedTimes=0}};function Bv(r){return r===Ss||r===go||r===xo}function Ov(r,t,e,n,i,s){let o=new vr,a=new Dh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,C,d,U,X,J){let D=U.fog,F=X.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||W,O),nt=u[v.type],Z=n.precision;v.precision!==null&&(Z=n.getMaxPrecision(v.precision),Z!==v.precision&&ne("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead."));let lt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,_t=lt!==void 0?lt.length:0,mt=0;F.morphAttributes.position!==void 0&&(mt=1),F.morphAttributes.normal!==void 0&&(mt=2),F.morphAttributes.color!==void 0&&(mt=3);let ee,ct,Ct,Dt;if(nt){let Y=Vi[nt];ee=Y.vertexShader,ct=Y.fragmentShader}else{ee=v.vertexShader,ct=v.fragmentShader;let Y=a.getVertexShaderStage(v),it=a.getFragmentShaderStage(v);a.update(v,Y,it),Ct=Y.id,Dt=it.id}let Ot=r.getRenderTarget(),bt=r.state.buffers.depth.getReversed(),ie=X.isInstancedMesh===!0,ke=X.isBatchedMesh===!0,Nt=!!v.map,ce=!!v.matcap,Ee=!!k,re=Ee&&k.isPMREMTexture===!0,We=!!v.aoMap,Le=!!v.lightMap,qe=!!v.bumpMap&&v.wireframe===!1,le=!!v.normalMap,cn=!!v.displacementMap,Xe=!!v.emissiveMap,Oe=!!v.metalnessMap,bn=!!v.roughnessMap,Cn=v.anisotropy>0,j=v.clearcoat>0,un=v.diffuseRoughness>0,Se=v.dispersion>0,Ce=v.retroreflectivity>0,vt=v.iridescence>0,ze=v.sheen>0,$t=v.transmission>0,Jt=Cn&&!!v.anisotropyMap,N=j&&!!v.clearcoatMap,w=j&&!!v.clearcoatNormalMap,Q=j&&!!v.clearcoatRoughnessMap,gt=un&&!!v.diffuseRoughnessMap,ut=vt&&!!v.iridescenceMap,At=vt&&!!v.iridescenceThicknessMap,Et=ze&&!!v.sheenColorMap,ot=ze&&!!v.sheenRoughnessMap,ht=!!v.specularMap,Mt=!!v.specularColorMap,Bt=!!v.specularIntensityMap,z=$t&&!!v.transmissionMap,at=$t&&!!v.thicknessMap,dt=!!v.gradientMap,xt=!!v.alphaMap,It=v.alphaTest>0,ft=!!v.alphaHash,B=!!v.extensions,P=pi;v.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(P=r.toneMapping);let H=re?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,G={shaderID:nt,shaderType:v.type,shaderName:v.name,vertexShader:ee,fragmentShader:ct,defines:v.defines,customVertexShaderID:Ct,customFragmentShaderID:Dt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:ke,batchingColor:ke&&X._colorsTexture!==null,instancing:ie,instancingColor:ie&&X.instanceColor!==null,instancingMorph:ie&&X.morphTexture!==null,outputColorSpace:Ot===null?r.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:ye.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Nt,matcap:ce,envMap:Ee,envMapMode:Ee&&k.mapping,envMapPMREM:re,envMapMaxLod:re?H.length-1:null,envMapSize:re?H[0].width:null,aoMap:We,lightMap:Le,bumpMap:qe,normalMap:le,displacementMap:cn,emissiveMap:Xe,normalMapObjectSpace:le&&v.normalMapType===Ud,normalMapTangentSpace:le&&v.normalMapType===gh,packedNormalMap:le&&v.normalMapType===gh&&Bv(v.normalMap.format),metalnessMap:Oe,roughnessMap:bn,anisotropy:Cn,anisotropyMap:Jt,clearcoat:j,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:un,diffuseRoughnessMap:gt,dispersion:Se,retroreflection:Ce,iridescence:vt,iridescenceMap:ut,iridescenceThicknessMap:At,sheen:ze,sheenColorMap:Et,sheenRoughnessMap:ot,specularMap:ht,specularColorMap:Mt,specularIntensityMap:Bt,transmission:$t,transmissionMap:z,thicknessMap:at,gradientMap:dt,opaque:v.transparent===!1&&v.blending===wr&&v.alphaToCoverage===!1,alphaMap:xt,alphaTest:It,alphaHash:ft,combine:v.combine,mapUv:Nt&&p(v.map.channel),aoMapUv:We&&p(v.aoMap.channel),lightMapUv:Le&&p(v.lightMap.channel),bumpMapUv:qe&&p(v.bumpMap.channel),normalMapUv:le&&p(v.normalMap.channel),displacementMapUv:cn&&p(v.displacementMap.channel),emissiveMapUv:Xe&&p(v.emissiveMap.channel),metalnessMapUv:Oe&&p(v.metalnessMap.channel),roughnessMapUv:bn&&p(v.roughnessMap.channel),anisotropyMapUv:Jt&&p(v.anisotropyMap.channel),clearcoatMapUv:N&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:At&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(v.sheenRoughnessMap.channel),specularMapUv:ht&&p(v.specularMap.channel),specularColorMapUv:Mt&&p(v.specularColorMap.channel),specularIntensityMapUv:Bt&&p(v.specularIntensityMap.channel),transmissionMapUv:z&&p(v.transmissionMap.channel),thicknessMapUv:at&&p(v.thicknessMap.channel),alphaMapUv:xt&&p(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(le||Cn),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!F.attributes.uv&&(Nt||xt),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&le===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:bt,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:mt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(Y=>Y.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&d.length>0,shadowMapType:r.shadowMap.type,toneMapping:P,decodeVideoTexture:Nt&&v.map.isVideoTexture===!0&&ye.getTransfer(v.map.colorSpace)===Fe,decodeVideoTextureEmissive:Xe&&v.emissiveMap.isVideoTexture===!0&&ye.getTransfer(v.emissiveMap.colorSpace)===Fe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===In,flipSided:v.side===Wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:B&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(B&&v.extensions.multiDraw===!0||ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return G.vertexUv1s=l.has(1),G.vertexUv2s=l.has(2),G.vertexUv3s=l.has(3),l.clear(),G}function y(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let d in v.defines)C.push(d),C.push(v.defines[d]);return v.isRawShaderMaterial===!1&&(g(C,v),x(C,v)),C.push(v.customProgramCacheKey),C.join()}function g(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function x(v,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let C=u[v.type],d;if(C){let U=Vi[C];d=Zd.clone(U.uniforms)}else d=v.uniforms;return d}function I(v,C){let d=h.get(C);return d!==void 0?++d.usedTimes:(d=new Dv(r,C,v,i),c.push(d),h.set(C,d)),d}function S(v){if(--v.usedTimes===0){let C=c.indexOf(v);c[C]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){a.remove(v)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:I,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:A}}function zv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Vv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function gf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function xf(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,y,g,x){let _=r[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:x},r[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=m,_.materialVariant=o(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=g,_.group=x),t++,_}function l(u,p,m,y,g,x,_){_.reversedDepth===!0&&(g=-g);let I=a(u,p,m,y,g,x);m.transmission>0?n.push(I):m.transparent===!0?i.push(I):e.push(I)}function c(u,p,m,y,g,x){let _=a(u,p,m,y,g,x);m.transmission>0?n.unshift(_):m.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,p){e.length>1&&e.sort(u||Vv),n.length>1&&n.sort(p||gf),i.length>1&&i.sort(p||gf)}function f(){for(let u=t,p=r.length;u<p;u++){let m=r[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:f,sort:h}}function kv(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new xf,r.set(n,[o])):i>=s.length?(o=new xf,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Gv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Ae};break;case"SpotLight":e={position:new $,direction:new $,color:new Ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Ae,groundColor:new Ae};break;case"RectAreaLight":e={color:new Ae,position:new $,halfWidth:new $,halfHeight:new $};break}return r[t.id]=e,e}}}function Hv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Wv=0;function qv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Xv(r){let t=new Gv,e=Hv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new $,s=new Me,o=new Me;function a(c){let h=0,f=0,u=0,p=0,m=0,y=0,g=0,x=0,_=0,I=0,S=0,R=0,A=0,v=0,C=0,d=0;c.sort(qv);for(let X=0,J=c.length;X<J;X++){let D=c[X],F=D.color,W=D.intensity,O=D.distance,k=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ss?k=D.shadow.map.texture:k=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*W,f+=F.g*W,u+=F.b*W;else if(D.isSunLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,lt=e.get(D);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=lt,n.sunShadowMap[m]=k;let _t=Z.getViewportCount();for(let mt=0;mt<_t;mt++)n.sunShadowMatrix[y+mt]=Z.getMatrix(mt),n.sunShadowCascade[y+mt]=Z._cascadeData[mt];y+=_t,m++}n.sun[p]=nt,p++}else if(D.isDirectionalLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,lt=e.get(D);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,n.directionalShadow[g]=lt,n.directionalShadowMap[g]=k,n.directionalShadowMatrix[g]=D.shadow.matrix,R++}n.directional[g]=nt,g++}else if(D.isSpotLight){let nt=t.get(D);nt.position.setFromMatrixPosition(D.matrixWorld),nt.color.copy(F).multiplyScalar(W),nt.distance=O,nt.coneCos=Math.cos(D.angle),nt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),nt.decay=D.decay,n.spot[_]=nt;let Z=D.shadow;if(D.map&&(n.spotLightMap[C]=D.map,C++,Z.updateMatrices(D),D.castShadow&&d++),n.spotLightMatrix[_]=Z.matrix,D.castShadow){let lt=e.get(D);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,n.spotShadow[_]=lt,n.spotShadowMap[_]=k,v++}_++}else if(D.isRectAreaLight){let nt=t.get(D);nt.color.copy(F).multiplyScalar(W),nt.halfWidth.set(D.width*.5,0,0),nt.halfHeight.set(0,D.height*.5,0),n.rectArea[I]=nt,I++}else if(D.isPointLight){let nt=t.get(D);if(nt.color.copy(D.color).multiplyScalar(D.intensity),nt.distance=D.distance,nt.decay=D.decay,D.castShadow){let Z=D.shadow,lt=e.get(D);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,lt.shadowCameraNear=Z.camera.near,lt.shadowCameraFar=Z.camera.far,n.pointShadow[x]=lt,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=D.shadow.matrix,A++}n.point[x]=nt,x++}else if(D.isHemisphereLight){let nt=t.get(D);nt.skyColor.copy(D.color).multiplyScalar(W),nt.groundColor.copy(D.groundColor).multiplyScalar(W),n.hemi[S]=nt,S++}}I>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let U=n.hash;(U.sunLength!==p||U.directionalLength!==g||U.pointLength!==x||U.spotLength!==_||U.rectAreaLength!==I||U.hemiLength!==S||U.numSunShadows!==m||U.numDirectionalShadows!==R||U.numPointShadows!==A||U.numSpotShadows!==v||U.numSpotMaps!==C)&&(n.sun.length=p,n.directional.length=g,n.spot.length=_,n.rectArea.length=I,n.point.length=x,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+C-d,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=d,U.sunLength=p,U.directionalLength=g,U.pointLength=x,U.spotLength=_,U.rectAreaLength=I,U.hemiLength=S,U.numSunShadows=m,U.numDirectionalShadows=R,U.numPointShadows=A,U.numSpotShadows=v,U.numSpotMaps=C,n.version=Wv++)}function l(c,h){let f=0,u=0,p=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let _=0,I=c.length;_<I;_++){let S=c[_];if(S.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),f++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),u++}else if(S.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),o.identity(),s.copy(S.matrixWorld),s.premultiply(x),o.extractRotation(s),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),p++}else if(S.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function vf(r){let t=new Xv(r),e=[],n=[],i=[];function s(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yv(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new vf(r),t.set(i,[a])):s>=o.length?(a=new vf(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$v=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],Jv=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],_f=new Me,_o=new $,Rh=new $;function Kv(r,t,e){let n=new Vs,i=new fe,s=new fe,o=new Pe,a=new Pa,l=new La,c={},h=e.maxTextureSize,f={[Ms]:Wn,[Wn]:Ms,[In]:In},u=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new fe},radius:{value:4}},vertexShader:jv,fragmentShader:Zv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new ni;m.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new je(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lo;let x=this.type;this.render=function(A,v,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===fd&&(ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lo);let d=r.getRenderTarget(),U=r.getActiveCubeFace(),X=r.getActiveMipmapLevel(),J=r.state;J.setBlending(Gs),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let D=x!==this.type;D&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(W=>W.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,W=A.length;F<W;F++){let O=A[F],k=O.shadow;if(k===void 0){ne("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let nt=k.getFrameExtents();i.multiply(nt),s.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/nt.x),i.x=s.x*nt.x,k.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/nt.y),i.y=s.y*nt.y,k.mapSize.y=s.y));let Z=r.state.buffers.depth.getReversed();if(k.camera._reversedDepth=Z,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Sr){if(O.isPointLight){ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Un(i.x,i.y,{format:Ss,type:wi,minFilter:xn,magFilter:xn,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new bi(i.x,i.y,oi),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=Fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He}else O.isPointLight?(k.map=new Mo(i.x),k.map.depthTexture=new eo(i.x,ri)):(k.map=new Un(i.x,i.y),k.map.depthTexture=new bi(i.x,i.y,ri)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=Fi,this.type===lo?(k.map.depthTexture.compareFunction=Z?vh:xh,k.map.depthTexture.minFilter=xn,k.map.depthTexture.magFilter=xn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let lt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,C);let _t=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:C.layers;for(let mt=0;mt<lt;mt++){let ee=k.getCamera(mt);if(O.isPointLight){let ct=k.camera,Ct=k.matrix,Dt=O.distance||ct.far;Dt!==ct.far&&(ct.far=Dt,ct.updateProjectionMatrix()),_o.setFromMatrixPosition(O.matrixWorld),ct.position.copy(_o),Rh.copy(ct.position),Rh.add($v[mt]),ct.up.copy(Jv[mt]),ct.lookAt(Rh),ct.updateMatrixWorld(),Ct.makeTranslation(-_o.x,-_o.y,-_o.z),_f.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),k._frustum.setFromProjectionMatrix(_f,ct.coordinateSystem,ct.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)r.setRenderTarget(k.map,mt),r.clear();else{mt===0&&(r.setRenderTarget(k.map),r.clear());let ct=k.getViewport(mt);o.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),J.viewport(o)}n=k.getFrustum(mt),S(v,C,ee,O,_t,this.type)}k.isPointLightShadow!==!0&&this.type===Sr&&_(k,C),k.needsUpdate=!1}x=this.type,g.needsUpdate=!1,r.setRenderTarget(d,U,X)};function _(A,v){let C=t.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Un(i.x,i.y,{format:Ss,type:wi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(v,null,C,u,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(v,null,C,p,y,null)}function I(A,v,C,d){let U=null,X=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(X!==void 0)U=X;else if(U=C.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let J=U.uuid,D=v.uuid,F=c[J];F===void 0&&(F={},c[J]=F);let W=F[D];W===void 0&&(W=U.clone(),F[D]=W,v.addEventListener("dispose",R)),U=W}if(U.visible=v.visible,U.wireframe=v.wireframe,d===Sr?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:f[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,C.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let J=r.properties.get(U);J.light=C}return U}function S(A,v,C,d,U,X){if(A.visible===!1)return;if(A.layers.test(U)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&X===Sr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let F=t.update(A),W=A.material;if(Array.isArray(W)){let O=F.groups;for(let k=0,nt=O.length;k<nt;k++){let Z=O[k],lt=W[Z.materialIndex];if(lt&&lt.visible){let _t=I(A,lt,d,X);A.onBeforeShadow(r,A,v,C,F,_t,Z),r.renderBufferDirect(C,null,F,_t,A,Z),A.onAfterShadow(r,A,v,C,F,_t,Z)}}}else if(W.visible){let O=I(A,W,d,X);A.onBeforeShadow(r,A,v,C,F,O,null),r.renderBufferDirect(C,null,F,O,A,null),A.onAfterShadow(r,A,v,C,F,O,null)}}let D=A.children;for(let F=0,W=D.length;F<W;F++)S(D[F],v,C,d,U,X)}function R(A){A.target.removeEventListener("dispose",R);for(let C in c){let d=c[C],U=A.target.uuid;U in d&&(d[U].dispose(),delete d[U])}}}function Qv(r,t){function e(){let z=!1,at=new Pe,dt=null,xt=new Pe(0,0,0,0);return{setMask:function(It){dt!==It&&!z&&(r.colorMask(It,It,It,It),dt=It)},setLocked:function(It){z=It},setClear:function(It,ft,B,P,H){H===!0&&(It*=P,ft*=P,B*=P),at.set(It,ft,B,P),xt.equals(at)===!1&&(r.clearColor(It,ft,B,P),xt.copy(at))},reset:function(){z=!1,dt=null,xt.set(-1,0,0,0)}}}function n(){let z=!1,at=!1,dt=null,xt=null,It=null;return{setReversed:function(ft){if(at!==ft){let B=t.get("EXT_clip_control");ft?B.clipControlEXT(B.LOWER_LEFT_EXT,B.ZERO_TO_ONE_EXT):B.clipControlEXT(B.LOWER_LEFT_EXT,B.NEGATIVE_ONE_TO_ONE_EXT),at=ft;let P=It;It=null,this.setClear(P)}},getReversed:function(){return at},setTest:function(ft){ft?bt(r.DEPTH_TEST):ie(r.DEPTH_TEST)},setMask:function(ft){dt!==ft&&!z&&(r.depthMask(ft),dt=ft)},setFunc:function(ft){if(at&&(ft=Yd[ft]),xt!==ft){switch(ft){case ma:r.depthFunc(r.NEVER);break;case ga:r.depthFunc(r.ALWAYS);break;case xa:r.depthFunc(r.LESS);break;case fr:r.depthFunc(r.LEQUAL);break;case va:r.depthFunc(r.EQUAL);break;case _a:r.depthFunc(r.GEQUAL);break;case ya:r.depthFunc(r.GREATER);break;case Ma:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}xt=ft}},setLocked:function(ft){z=ft},setClear:function(ft){It!==ft&&(It=ft,at&&(ft=1-ft),r.clearDepth(ft))},reset:function(){z=!1,dt=null,xt=null,It=null,at=!1}}}function i(){let z=!1,at=null,dt=null,xt=null,It=null,ft=null,B=null,P=null,H=null;return{setTest:function(G){z||(G?bt(r.STENCIL_TEST):ie(r.STENCIL_TEST))},setMask:function(G){at!==G&&!z&&(r.stencilMask(G),at=G)},setFunc:function(G,Y,it){(dt!==G||xt!==Y||It!==it)&&(r.stencilFunc(G,Y,it),dt=G,xt=Y,It=it)},setOp:function(G,Y,it){(ft!==G||B!==Y||P!==it)&&(r.stencilOp(G,Y,it),ft=G,B=Y,P=it)},setLocked:function(G){z=G},setClear:function(G){H!==G&&(r.clearStencil(G),H=G)},reset:function(){z=!1,at=null,dt=null,xt=null,It=null,ft=null,B=null,P=null,H=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],y=null,g=!1,x=null,_=null,I=null,S=null,R=null,A=null,v=null,C=new Ae(0,0,0),d=0,U=!1,X=null,J=null,D=null,F=null,W=null,O=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,nt=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),k=nt>=1):Z.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),k=nt>=2);let lt=null,_t={},mt=r.getParameter(r.SCISSOR_BOX),ee=r.getParameter(r.VIEWPORT),ct=new Pe().fromArray(mt),Ct=new Pe().fromArray(ee);function Dt(z,at,dt,xt){let It=new Uint8Array(4),ft=r.createTexture();r.bindTexture(z,ft),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let B=0;B<dt;B++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(at,0,r.RGBA,1,1,xt,0,r.RGBA,r.UNSIGNED_BYTE,It):r.texImage2D(at+B,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,It);return ft}let Ot={};Ot[r.TEXTURE_2D]=Dt(r.TEXTURE_2D,r.TEXTURE_2D,1),Ot[r.TEXTURE_CUBE_MAP]=Dt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[r.TEXTURE_2D_ARRAY]=Dt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ot[r.TEXTURE_3D]=Dt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),bt(r.DEPTH_TEST),o.setFunc(fr),le(!1),cn(jc),bt(r.CULL_FACE),Le(Gs);function bt(z){h[z]!==!0&&(r.enable(z),h[z]=!0)}function ie(z){h[z]!==!1&&(r.disable(z),h[z]=!1)}function ke(z,at){return z===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===at&&u[r.READ_FRAMEBUFFER]===at?!1:(r.bindFramebuffer(r.FRAMEBUFFER,at),u[r.DRAW_FRAMEBUFFER]=at,u[r.READ_FRAMEBUFFER]=at,!0):u[z]===at?!1:(r.bindFramebuffer(z,at),u[z]=at,!0)}function Nt(z){return z===r.FRAMEBUFFER&&(z=r.DRAW_FRAMEBUFFER),u[z]||null}function ce(z,at){let dt=m,xt=!1;if(z){dt=p.get(at),dt===void 0&&(dt=[],p.set(at,dt));let It=z.textures;if(dt.length!==It.length||dt[0]!==r.COLOR_ATTACHMENT0){for(let ft=0,B=It.length;ft<B;ft++)dt[ft]=r.COLOR_ATTACHMENT0+ft;dt.length=It.length,xt=!0}}else dt[0]!==r.BACK&&(dt[0]=r.BACK,xt=!0);xt&&r.drawBuffers(dt)}function Ee(z){return y!==z?(r.useProgram(z),y=z,!0):!1}let re={[Hs]:r.FUNC_ADD,[md]:r.FUNC_SUBTRACT,[gd]:r.FUNC_REVERSE_SUBTRACT};re[xd]=r.MIN,re[vd]=r.MAX;let We={[_d]:r.ZERO,[yd]:r.ONE,[Md]:r.SRC_COLOR,[Kc]:r.SRC_ALPHA,[Td]:r.SRC_ALPHA_SATURATE,[Ad]:r.DST_COLOR,[Sd]:r.DST_ALPHA,[bd]:r.ONE_MINUS_SRC_COLOR,[Qc]:r.ONE_MINUS_SRC_ALPHA,[Ed]:r.ONE_MINUS_DST_COLOR,[wd]:r.ONE_MINUS_DST_ALPHA,[Cd]:r.CONSTANT_COLOR,[Rd]:r.ONE_MINUS_CONSTANT_COLOR,[Id]:r.CONSTANT_ALPHA,[Pd]:r.ONE_MINUS_CONSTANT_ALPHA};function Le(z,at,dt,xt,It,ft,B,P,H,G){if(z===Gs){g===!0&&(ie(r.BLEND),g=!1);return}if(g===!1&&(bt(r.BLEND),g=!0),z!==pd){if(z!==x||G!==U){if((_!==Hs||R!==Hs)&&(r.blendEquation(r.FUNC_ADD),_=Hs,R=Hs),G)switch(z){case wr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zc:r.blendFunc(r.ONE,r.ONE);break;case $c:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Jc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:te("WebGLState: Invalid blending: ",z);break}else switch(z){case wr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case $c:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",z);break}I=null,S=null,A=null,v=null,C.set(0,0,0),d=0,x=z,U=G}return}It=It||at,ft=ft||dt,B=B||xt,(at!==_||It!==R)&&(r.blendEquationSeparate(re[at],re[It]),_=at,R=It),(dt!==I||xt!==S||ft!==A||B!==v)&&(r.blendFuncSeparate(We[dt],We[xt],We[ft],We[B]),I=dt,S=xt,A=ft,v=B),(P.equals(C)===!1||H!==d)&&(r.blendColor(P.r,P.g,P.b,H),C.copy(P),d=H),x=z,U=!1}function qe(z,at){z.side===In?ie(r.CULL_FACE):bt(r.CULL_FACE);let dt=z.side===Wn;at&&(dt=!dt),le(dt),z.blending===wr&&z.transparent===!1?Le(Gs):Le(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let xt=z.stencilWrite;a.setTest(xt),xt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Oe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?bt(r.SAMPLE_ALPHA_TO_COVERAGE):ie(r.SAMPLE_ALPHA_TO_COVERAGE)}function le(z){X!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),X=z)}function cn(z){z!==ud?(bt(r.CULL_FACE),z!==J&&(z===jc?r.cullFace(r.BACK):z===dd?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ie(r.CULL_FACE),J=z}function Xe(z){z!==D&&(k&&r.lineWidth(z),D=z)}function Oe(z,at,dt){z?(bt(r.POLYGON_OFFSET_FILL),(F!==at||W!==dt)&&(F=at,W=dt,o.getReversed()&&(at=-at,dt=-dt),r.polygonOffset(at,dt))):ie(r.POLYGON_OFFSET_FILL)}function bn(z){z?bt(r.SCISSOR_TEST):ie(r.SCISSOR_TEST)}function Cn(z){z===void 0&&(z=r.TEXTURE0+O-1),lt!==z&&(r.activeTexture(z),lt=z)}function j(z,at,dt){dt===void 0&&(lt===null?dt=r.TEXTURE0+O-1:dt=lt);let xt=_t[dt];xt===void 0&&(xt={type:void 0,texture:void 0},_t[dt]=xt),(xt.type!==z||xt.texture!==at)&&(lt!==dt&&(r.activeTexture(dt),lt=dt),r.bindTexture(z,at||Ot[z]),xt.type=z,xt.texture=at)}function un(){let z=_t[lt];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Se(){try{r.compressedTexImage2D(...arguments)}catch(z){te("WebGLState:",z)}}function Ce(){try{r.compressedTexImage3D(...arguments)}catch(z){te("WebGLState:",z)}}function vt(){try{r.texSubImage2D(...arguments)}catch(z){te("WebGLState:",z)}}function ze(){try{r.texSubImage3D(...arguments)}catch(z){te("WebGLState:",z)}}function $t(){try{r.compressedTexSubImage2D(...arguments)}catch(z){te("WebGLState:",z)}}function Jt(){try{r.compressedTexSubImage3D(...arguments)}catch(z){te("WebGLState:",z)}}function N(){try{r.texStorage2D(...arguments)}catch(z){te("WebGLState:",z)}}function w(){try{r.texStorage3D(...arguments)}catch(z){te("WebGLState:",z)}}function Q(){try{r.texImage2D(...arguments)}catch(z){te("WebGLState:",z)}}function gt(){try{r.texImage3D(...arguments)}catch(z){te("WebGLState:",z)}}function ut(z){return f[z]!==void 0?f[z]:r.getParameter(z)}function At(z,at){f[z]!==at&&(r.pixelStorei(z,at),f[z]=at)}function Et(z){ct.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),ct.copy(z))}function ot(z){Ct.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),Ct.copy(z))}function ht(z,at){let dt=c.get(at);dt===void 0&&(dt=new WeakMap,c.set(at,dt));let xt=dt.get(z);xt===void 0&&(xt=r.getUniformBlockIndex(at,z.name),r.uniformBlockBinding(at,xt,xt),dt.set(z,xt))}function Mt(z,at,dt){let It=c.get(at).get(z);l[It]!==dt&&(r.bindBufferBase(r.UNIFORM_BUFFER,It,dt),l[It]=dt)}function Bt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},lt=null,_t={},u={},l={},p=new WeakMap,m=[],y=null,g=!1,x=null,_=null,I=null,S=null,R=null,A=null,v=null,C=new Ae(0,0,0),d=0,U=!1,X=null,J=null,D=null,F=null,W=null,ct.set(0,0,r.canvas.width,r.canvas.height),Ct.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:bt,disable:ie,bindFramebuffer:ke,getBoundFramebuffer:Nt,drawBuffers:ce,useProgram:Ee,setBlending:Le,setMaterial:qe,setFlipSided:le,setCullFace:cn,setLineWidth:Xe,setPolygonOffset:Oe,setScissorTest:bn,activeTexture:Cn,bindTexture:j,unbindTexture:un,compressedTexImage2D:Se,compressedTexImage3D:Ce,texImage2D:Q,texImage3D:gt,pixelStorei:At,getParameter:ut,updateUBOMapping:ht,uniformBlockBinding:Mt,texStorage2D:N,texStorage3D:w,texSubImage2D:vt,texSubImage3D:ze,compressedTexSubImage2D:$t,compressedTexSubImage3D:Jt,scissor:Et,viewport:ot,reset:Bt}}function t_(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new fe,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,y=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,w){return g?new OffscreenCanvas(N,w):mr("canvas")}function _(N,w,Q){let gt=1,ut=Jt(N);if((ut.width>Q||ut.height>Q)&&(gt=Q/Math.max(ut.width,ut.height)),gt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let At=Math.floor(gt*ut.width),Et=Math.floor(gt*ut.height);u===void 0&&(u=x(At,Et));let ot=w?x(At,Et):u;return ot.width=At,ot.height=Et,ot.getContext("2d").drawImage(N,0,0,At,Et),ne("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+At+"x"+Et+")."),ot}else return"data"in N&&ne("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function I(N){return N.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){r.generateMipmap(N)}function R(N){return N.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?r.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(N,w,Q,gt,ut,At=!1){if(N!==null){if(r[N]!==void 0)return r[N];ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Et;gt&&(Et=t.get("EXT_texture_norm16"),Et||ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=w;if(w===r.RED&&(Q===r.FLOAT&&(ot=r.R32F),Q===r.HALF_FLOAT&&(ot=r.R16F),Q===r.UNSIGNED_BYTE&&(ot=r.R8),Q===r.UNSIGNED_SHORT&&Et&&(ot=Et.R16_EXT),Q===r.SHORT&&Et&&(ot=Et.R16_SNORM_EXT)),w===r.RED_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ot=r.R8UI),Q===r.UNSIGNED_SHORT&&(ot=r.R16UI),Q===r.UNSIGNED_INT&&(ot=r.R32UI),Q===r.BYTE&&(ot=r.R8I),Q===r.SHORT&&(ot=r.R16I),Q===r.INT&&(ot=r.R32I)),w===r.RG&&(Q===r.FLOAT&&(ot=r.RG32F),Q===r.HALF_FLOAT&&(ot=r.RG16F),Q===r.UNSIGNED_BYTE&&(ot=r.RG8),Q===r.UNSIGNED_SHORT&&Et&&(ot=Et.RG16_EXT),Q===r.SHORT&&Et&&(ot=Et.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ot=r.RG8UI),Q===r.UNSIGNED_SHORT&&(ot=r.RG16UI),Q===r.UNSIGNED_INT&&(ot=r.RG32UI),Q===r.BYTE&&(ot=r.RG8I),Q===r.SHORT&&(ot=r.RG16I),Q===r.INT&&(ot=r.RG32I)),w===r.RGB_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ot=r.RGB8UI),Q===r.UNSIGNED_SHORT&&(ot=r.RGB16UI),Q===r.UNSIGNED_INT&&(ot=r.RGB32UI),Q===r.BYTE&&(ot=r.RGB8I),Q===r.SHORT&&(ot=r.RGB16I),Q===r.INT&&(ot=r.RGB32I)),w===r.RGBA_INTEGER&&(Q===r.UNSIGNED_BYTE&&(ot=r.RGBA8UI),Q===r.UNSIGNED_SHORT&&(ot=r.RGBA16UI),Q===r.UNSIGNED_INT&&(ot=r.RGBA32UI),Q===r.BYTE&&(ot=r.RGBA8I),Q===r.SHORT&&(ot=r.RGBA16I),Q===r.INT&&(ot=r.RGBA32I)),w===r.RGB&&(Q===r.UNSIGNED_SHORT&&Et&&(ot=Et.RGB16_EXT),Q===r.SHORT&&Et&&(ot=Et.RGB16_SNORM_EXT),Q===r.UNSIGNED_INT_5_9_9_9_REV&&(ot=r.RGB9_E5),Q===r.UNSIGNED_INT_10F_11F_11F_REV&&(ot=r.R11F_G11F_B10F)),w===r.RGBA){let ht=At?Yr:ye.getTransfer(ut);Q===r.FLOAT&&(ot=r.RGBA32F),Q===r.HALF_FLOAT&&(ot=r.RGBA16F),Q===r.UNSIGNED_BYTE&&(ot=ht===Fe?r.SRGB8_ALPHA8:r.RGBA8),Q===r.UNSIGNED_SHORT&&Et&&(ot=Et.RGBA16_EXT),Q===r.SHORT&&Et&&(ot=Et.RGBA16_SNORM_EXT),Q===r.UNSIGNED_SHORT_4_4_4_4&&(ot=r.RGBA4),Q===r.UNSIGNED_SHORT_5_5_5_1&&(ot=r.RGB5_A1)}return(ot===r.R16F||ot===r.R32F||ot===r.RG16F||ot===r.RG32F||ot===r.RGBA16F||ot===r.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(N,w){let Q;return N?w===null||w===ri||w===Ws?Q=r.DEPTH24_STENCIL8:w===oi?Q=r.DEPTH32F_STENCIL8:w===Ar&&(Q=r.DEPTH24_STENCIL8,ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ri||w===Ws?Q=r.DEPTH_COMPONENT24:w===oi?Q=r.DEPTH_COMPONENT32F:w===Ar&&(Q=r.DEPTH_COMPONENT16),Q}function C(N,w){return I(N)===!0||N.isFramebufferTexture&&N.minFilter!==He&&N.minFilter!==xn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function d(N){let w=new WeakRef(N);n.get(N).__ref=w,m.add(w),y.register(N,w,w)}function U(N){let w=n.get(N).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function X(N){D(N.target)}function J(N){F(N.target)}function D(N){N.removeEventListener("dispose",X),U(N),O(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function F(N){N.removeEventListener("dispose",J),U(N),nt(N)}function W(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?F(w):D(w))}m.clear(),f.clear()}function O(N){let w=n.get(N);if(w.__webglInit===void 0)return;let Q=N.source,gt=p.get(Q);if(gt){let ut=gt[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&k(N),Object.keys(gt).length===0&&p.delete(Q)}n.remove(N)}function k(N){let w=n.get(N);r.deleteTexture(w.__webglTexture);let Q=N.source,gt=p.get(Q);delete gt[w.__cacheKey],o.memory.textures--}function nt(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=N.depthTexture;if(Q&&Q.renderTarget===N&&D(Q),N.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(w.__webglFramebuffer[ut]))for(let At=0;At<w.__webglFramebuffer[ut].length;At++)r.deleteFramebuffer(w.__webglFramebuffer[ut][At]);else r.deleteFramebuffer(w.__webglFramebuffer[ut]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ut])}else{if(Array.isArray(w.__webglFramebuffer))for(let ut=0;ut<w.__webglFramebuffer.length;ut++)r.deleteFramebuffer(w.__webglFramebuffer[ut]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ut=0;ut<w.__webglColorRenderbuffer.length;ut++)w.__webglColorRenderbuffer[ut]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ut]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let gt=N.textures;for(let ut=0,At=gt.length;ut<At;ut++){let Et=n.get(gt[ut]);Et.__webglTexture&&(r.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(gt[ut])}n.remove(N)}let Z=0;function lt(){Z=0}function _t(){return Z}function mt(N){Z=N}function ee(){let N=Z;return N>=i.maxTextures&&ne("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+i.maxTextures),Z+=1,N}function ct(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function Ct(N,w){let Q=n.get(N);if(N.isVideoTexture&&ze(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Q.__version!==N.version){let gt=N.image;if(gt===null)ne("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ne("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(Q,N,w);return}}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,Q.__webglTexture,r.TEXTURE0+w)}function Dt(N,w){let Q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){Le(Q,N,w);return}else N.isExternalTexture&&(Q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,Q.__webglTexture,r.TEXTURE0+w)}function Ot(N,w){let Q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Q.__version!==N.version){Le(Q,N,w);return}e.bindTexture(r.TEXTURE_3D,Q.__webglTexture,r.TEXTURE0+w)}function bt(N,w){let Q=n.get(N);if(N.version>0&&Q.__version!==N.version){qe(Q,N,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture,r.TEXTURE0+w)}let ie={[pr]:r.REPEAT,[Li]:r.CLAMP_TO_EDGE,[ba]:r.MIRRORED_REPEAT},ke={[He]:r.NEAREST,[Wa]:r.NEAREST_MIPMAP_NEAREST,[ch]:r.NEAREST_MIPMAP_LINEAR,[xn]:r.LINEAR,[Fd]:r.LINEAR_MIPMAP_NEAREST,[Si]:r.LINEAR_MIPMAP_LINEAR},Nt={[Od]:r.NEVER,[_h]:r.ALWAYS,[zd]:r.LESS,[xh]:r.LEQUAL,[Vd]:r.EQUAL,[vh]:r.GEQUAL,[kd]:r.GREATER,[Gd]:r.NOTEQUAL};function ce(N,w){let Q=w.magFilter,gt=w.minFilter;if(w.type===oi&&w.format!==Fi&&w.format!==Oi&&t.has("OES_texture_float_linear")===!1&&((Q!==He||gt!==He&&gt!==Wa)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=He,gt=gt!==He&&gt!==xn&&w.mipmaps.length>0?Wa:He),r.texParameteri(N,r.TEXTURE_WRAP_S,ie[w.wrapS]),r.texParameteri(N,r.TEXTURE_WRAP_T,ie[w.wrapT]),(N===r.TEXTURE_3D||N===r.TEXTURE_2D_ARRAY)&&r.texParameteri(N,r.TEXTURE_WRAP_R,ie[w.wrapR]),r.texParameteri(N,r.TEXTURE_MAG_FILTER,ke[Q]),r.texParameteri(N,r.TEXTURE_MIN_FILTER,ke[gt]),w.compareFunction&&(r.texParameteri(N,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(N,r.TEXTURE_COMPARE_FUNC,Nt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===He||w.minFilter!==ch&&w.minFilter!==Si||w.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");r.texParameterf(N,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ee(N,w){let Q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",X),d(w));let gt=w.source,ut=p.get(gt);ut===void 0&&(ut={},p.set(gt,ut));let At=ct(w);if(At!==N.__cacheKey){ut[At]===void 0&&(ut[At]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ut[At].usedTimes++;let Et=ut[N.__cacheKey];Et!==void 0&&(ut[N.__cacheKey].usedTimes--,Et.usedTimes===0&&k(w)),N.__cacheKey=At,N.__webglTexture=ut[At].texture}return Q}function re(N,w,Q){return Math.floor(Math.floor(N/Q)/w)}function We(N,w,Q,gt){let At=N.updateRanges;if(At.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Q,gt,w.data);else{At.sort((Bt,z)=>Bt.start-z.start);let Et=0;for(let Bt=1;Bt<At.length;Bt++){let z=At[Et],at=At[Bt],dt=z.start+z.count,xt=re(at.start,w.width,4),It=re(z.start,w.width,4);at.start<=dt+1&&xt===It&&re(at.start+at.count-1,w.width,4)===xt?z.count=Math.max(z.count,at.start+at.count-z.start):(++Et,At[Et]=at)}At.length=Et+1;let ot=e.getParameter(r.UNPACK_ROW_LENGTH),ht=e.getParameter(r.UNPACK_SKIP_PIXELS),Mt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Bt=0,z=At.length;Bt<z;Bt++){let at=At[Bt],dt=Math.floor(at.start/4),xt=Math.ceil(at.count/4),It=dt%w.width,ft=Math.floor(dt/w.width),B=xt,P=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,It),e.pixelStorei(r.UNPACK_SKIP_ROWS,ft),e.texSubImage2D(r.TEXTURE_2D,0,It,ft,B,P,Q,gt,w.data)}N.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,ot),e.pixelStorei(r.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(r.UNPACK_SKIP_ROWS,Mt)}}function Le(N,w,Q){let gt=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(gt=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(gt=r.TEXTURE_3D);let ut=Ee(N,w),At=w.source;e.bindTexture(gt,N.__webglTexture,r.TEXTURE0+Q);let Et=n.get(At);if(At.version!==Et.__version||ut===!0){if(e.activeTexture(r.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let P=ye.getPrimaries(ye.workingColorSpace),H=w.colorSpace===is?null:ye.getPrimaries(w.colorSpace),G=w.colorSpace===is||P===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,G)}e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let ht=_(w.image,!1,i.maxTextureSize);ht=$t(w,ht);let Mt=s.convert(w.format,w.colorSpace),Bt=s.convert(w.type),z=A(w.internalFormat,Mt,Bt,w.normalized,w.colorSpace,w.isVideoTexture);ce(gt,w);let at,dt=w.mipmaps,xt=w.isVideoTexture!==!0,It=Et.__version===void 0||ut===!0,ft=At.dataReady,B=C(w,ht);if(w.isDepthTexture)z=v(w.format===Oi,w.type),It&&(xt?e.texStorage2D(r.TEXTURE_2D,1,z,ht.width,ht.height):e.texImage2D(r.TEXTURE_2D,0,z,ht.width,ht.height,0,Mt,Bt,null));else if(w.isDataTexture)if(dt.length>0){xt&&It&&e.texStorage2D(r.TEXTURE_2D,B,z,dt[0].width,dt[0].height);for(let P=0,H=dt.length;P<H;P++)at=dt[P],xt?ft&&e.texSubImage2D(r.TEXTURE_2D,P,0,0,at.width,at.height,Mt,Bt,at.data):e.texImage2D(r.TEXTURE_2D,P,z,at.width,at.height,0,Mt,Bt,at.data);w.generateMipmaps=!1}else xt?(It&&e.texStorage2D(r.TEXTURE_2D,B,z,ht.width,ht.height),ft&&We(w,ht,Mt,Bt)):e.texImage2D(r.TEXTURE_2D,0,z,ht.width,ht.height,0,Mt,Bt,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xt&&It&&e.texStorage3D(r.TEXTURE_2D_ARRAY,B,z,dt[0].width,dt[0].height,ht.depth);for(let P=0,H=dt.length;P<H;P++)if(at=dt[P],w.format!==Ai)if(Mt!==null)if(xt){if(ft)if(w.layerUpdates.size>0){let G=Th(at.width,at.height,w.format,w.type);for(let Y of w.layerUpdates){let it=at.data.subarray(Y*G/at.data.BYTES_PER_ELEMENT,(Y+1)*G/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,P,0,0,Y,at.width,at.height,1,Mt,it)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,P,0,0,0,at.width,at.height,ht.depth,Mt,at.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,P,z,at.width,at.height,ht.depth,0,at.data,0,0);else ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?ft&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,P,0,0,0,at.width,at.height,ht.depth,Mt,Bt,at.data):e.texImage3D(r.TEXTURE_2D_ARRAY,P,z,at.width,at.height,ht.depth,0,Mt,Bt,at.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xt&&It&&e.texStorage2D(r.TEXTURE_2D,B,z,dt[0].width,dt[0].height);for(let P=0,H=dt.length;P<H;P++)at=dt[P],w.format!==Ai?Mt!==null?xt?ft&&e.compressedTexSubImage2D(r.TEXTURE_2D,P,0,0,at.width,at.height,Mt,at.data):e.compressedTexImage2D(r.TEXTURE_2D,P,z,at.width,at.height,0,at.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?ft&&e.texSubImage2D(r.TEXTURE_2D,P,0,0,at.width,at.height,Mt,Bt,at.data):e.texImage2D(r.TEXTURE_2D,P,z,at.width,at.height,0,Mt,Bt,at.data)}else if(w.isDataArrayTexture)if(xt){if(It&&e.texStorage3D(r.TEXTURE_2D_ARRAY,B,z,ht.width,ht.height,ht.depth),ft)if(w.layerUpdates.size>0){let P=Th(ht.width,ht.height,w.format,w.type);for(let H of w.layerUpdates){let G=ht.data.subarray(H*P/ht.data.BYTES_PER_ELEMENT,(H+1)*P/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,H,ht.width,ht.height,1,Mt,Bt,G)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Mt,Bt,ht.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,z,ht.width,ht.height,ht.depth,0,Mt,Bt,ht.data);else if(w.isData3DTexture)xt?(It&&e.texStorage3D(r.TEXTURE_3D,B,z,ht.width,ht.height,ht.depth),ft&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Mt,Bt,ht.data)):e.texImage3D(r.TEXTURE_3D,0,z,ht.width,ht.height,ht.depth,0,Mt,Bt,ht.data);else if(w.isFramebufferTexture){if(It)if(xt)e.texStorage2D(r.TEXTURE_2D,B,z,ht.width,ht.height);else{let P=ht.width,H=ht.height;for(let G=0;G<B;G++)e.texImage2D(r.TEXTURE_2D,G,z,P,H,0,Mt,Bt,null),P>>=1,H>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let P=r.canvas;if(P.getAttribute("content")!=="drawable"&&P.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==P){P.appendChild(ht),f.add(w),P.onpaint=it=>{let rt=it.changedElements;for(let Tt of f)rt.includes(Tt.image)&&(Tt.needsUpdate=!0)},P.requestPaint();return}let H;try{H=P.getElementImageDefaultSize(ht)}catch(it){if(it.name!=="InvalidStateError")throw it;P.requestPaint();return}let G=Math.ceil(H.width),Y=Math.ceil(H.height);if(G===0||Y===0)return;(It||N.__width!==G||N.__height!==Y)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,G,Y,0,r.RGBA,r.UNSIGNED_BYTE,null),N.__width=G,N.__height=Y),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ht,{width:G,height:Y}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(dt.length>0){if(xt&&It){let P=Jt(dt[0]);e.texStorage2D(r.TEXTURE_2D,B,z,P.width,P.height)}for(let P=0,H=dt.length;P<H;P++)at=dt[P],xt?ft&&e.texSubImage2D(r.TEXTURE_2D,P,0,0,Mt,Bt,at):e.texImage2D(r.TEXTURE_2D,P,z,Mt,Bt,at);w.generateMipmaps=!1}else if(xt){if(It){let P=Jt(ht);e.texStorage2D(r.TEXTURE_2D,B,z,P.width,P.height)}ft&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,Mt,Bt,ht)}else e.texImage2D(r.TEXTURE_2D,0,z,Mt,Bt,ht);I(w)&&w.mipmapsAutoUpdate===!0&&S(gt),Et.__version=At.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function qe(N,w,Q){if(w.image.length!==6)return;let gt=Ee(N,w),ut=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,N.__webglTexture,r.TEXTURE0+Q);let At=n.get(ut);if(ut.version!==At.__version||gt===!0){e.activeTexture(r.TEXTURE0+Q);let Et=ye.getPrimaries(ye.workingColorSpace),ot=w.colorSpace===is?null:ye.getPrimaries(w.colorSpace),ht=w.colorSpace===is||Et===ot?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Mt=w.isCompressedTexture||w.image[0].isCompressedTexture,Bt=w.image[0]&&w.image[0].isDataTexture,z=[];for(let Y=0;Y<6;Y++)!Mt&&!Bt?z[Y]=_(w.image[Y],!0,i.maxCubemapSize):z[Y]=Bt?w.image[Y].image:w.image[Y],z[Y]=$t(w,z[Y]);let at=z[0],dt=s.convert(w.format,w.colorSpace),xt=s.convert(w.type),It=A(w.internalFormat,dt,xt,w.normalized,w.colorSpace),ft=w.isVideoTexture!==!0,B=At.__version===void 0||gt===!0,P=ut.dataReady,H=C(w,at);ce(r.TEXTURE_CUBE_MAP,w);let G;if(w.isDepthTexture){if(It=v(w.format===Oi,w.type),B)if(ft)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,It,at.width,at.height);else for(let Y=0;Y<6;Y++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,It,at.width,at.height,0,dt,xt,null)}else if(Mt){ft&&B&&e.texStorage2D(r.TEXTURE_CUBE_MAP,H,It,at.width,at.height);for(let Y=0;Y<6;Y++){G=z[Y].mipmaps;for(let it=0;it<G.length;it++){let rt=G[it];w.format!==Ai?dt!==null?ft?P&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,0,0,rt.width,rt.height,dt,rt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,It,rt.width,rt.height,0,rt.data):ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,0,0,rt.width,rt.height,dt,xt,rt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it,It,rt.width,rt.height,0,dt,xt,rt.data)}}}else{if(G=w.mipmaps,ft&&B){G.length>0&&H++;let Y=Jt(z[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,H,It,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(Bt){ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,z[Y].width,z[Y].height,dt,xt,z[Y].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,It,z[Y].width,z[Y].height,0,dt,xt,z[Y].data);for(let it=0;it<G.length;it++){let Tt=G[it].image[Y].image;ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,0,0,Tt.width,Tt.height,dt,xt,Tt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,It,Tt.width,Tt.height,0,dt,xt,Tt.data)}}else{ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,dt,xt,z[Y]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,It,dt,xt,z[Y]);for(let it=0;it<G.length;it++){let rt=G[it];ft?P&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,0,0,dt,xt,rt.image[Y]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Y,it+1,It,dt,xt,rt.image[Y])}}}I(w)&&w.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),At.__version=ut.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function le(N,w,Q,gt,ut,At){let Et=s.convert(Q.format,Q.colorSpace),ot=s.convert(Q.type),ht=A(Q.internalFormat,Et,ot,Q.normalized,Q.colorSpace),Mt=n.get(w),Bt=n.get(Q);if(Bt.__renderTarget=w,!Mt.__hasExternalTextures){let z=Math.max(1,w.width>>At),at=Math.max(1,w.height>>At);ut===r.TEXTURE_3D||ut===r.TEXTURE_2D_ARRAY?e.texImage3D(ut,At,ht,z,at,w.depth,0,Et,ot,null):e.texImage2D(ut,At,ht,z,at,0,Et,ot,null)}e.bindFramebuffer(r.FRAMEBUFFER,N),vt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,gt,ut,Bt.__webglTexture,0,Ce(w)):(ut===r.TEXTURE_2D||ut>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,gt,ut,Bt.__webglTexture,At),e.bindFramebuffer(r.FRAMEBUFFER,null)}function cn(N,w,Q){if(r.bindRenderbuffer(r.RENDERBUFFER,N),w.depthBuffer){let gt=w.depthTexture,ut=gt&&gt.isDepthTexture?gt.type:null,At=v(w.stencilBuffer,ut),Et=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;vt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ce(w),At,w.width,w.height):Q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce(w),At,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,At,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Et,r.RENDERBUFFER,N)}else{let gt=w.textures;for(let ut=0;ut<gt.length;ut++){let At=gt[ut],Et=s.convert(At.format,At.colorSpace),ot=s.convert(At.type),ht=A(At.internalFormat,Et,ot,At.normalized,At.colorSpace);vt(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ce(w),ht,w.width,w.height):Q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ce(w),ht,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ht,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Xe(N,w,Q){let gt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(w.depthTexture);ut.__renderTarget=w;let At=gt?w.depthTexture.image[0]:w.depthTexture.image;(!ut.__webglTexture||At.width!==w.width||At.height!==w.height)&&(At.width=w.width,At.height=w.height,w.depthTexture.needsUpdate=!0),gt?bt(w.depthTexture,0):Ct(w.depthTexture,0);let Et=ut.__webglTexture,ot=Ce(w),ht=gt?r.TEXTURE_CUBE_MAP_POSITIVE_X+Q:r.TEXTURE_2D,Mt=w.depthTexture.format===Oi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Fi)vt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,ht,Et,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,ht,Et,0);else if(w.depthTexture.format===Oi)vt(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Mt,ht,Et,0,ot):r.framebufferTexture2D(r.FRAMEBUFFER,Mt,ht,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Oe(N){let w=n.get(N),Q=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let gt=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),gt){let ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,gt.removeEventListener("dispose",ut)};gt.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=gt}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let gt=0;gt<6;gt++)Xe(w.__webglFramebuffer[gt],N,gt);else N.texture.mipmaps.length>0?Xe(w.__webglFramebuffer[0],N,0):Xe(w.__webglFramebuffer,N,0);else if(Q){w.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[gt]),w.__webglDepthbuffer[gt]===void 0)w.__webglDepthbuffer[gt]=r.createRenderbuffer(),cn(w.__webglDepthbuffer[gt],N,!1);else{let ut=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer[gt];r.bindRenderbuffer(r.RENDERBUFFER,At),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,At)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),cn(w.__webglDepthbuffer,N,!1);else{let ut=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,At=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,At),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,At)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function bn(N,w,Q){let gt=n.get(N);w!==void 0&&le(gt.__webglFramebuffer,N,N.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Q!==void 0&&Oe(N)}function Cn(N){let w=N.texture,Q=n.get(N),gt=n.get(w);N.addEventListener("dispose",J),d(N);let ut=N.textures,At=N.isWebGLCubeRenderTarget===!0,Et=ut.length>1;if(Et||(gt.__webglTexture===void 0&&(gt.__webglTexture=r.createTexture()),gt.__version=w.version,o.memory.textures++),At){Q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0){Q.__webglFramebuffer[ot]=[];for(let ht=0;ht<w.mipmaps.length;ht++)Q.__webglFramebuffer[ot][ht]=r.createFramebuffer()}else Q.__webglFramebuffer[ot]=r.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ot=0;ot<w.mipmaps.length;ot++)Q.__webglFramebuffer[ot]=r.createFramebuffer()}else Q.__webglFramebuffer=r.createFramebuffer();if(Et)for(let ot=0,ht=ut.length;ot<ht;ot++){let Mt=n.get(ut[ot]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=r.createTexture(),o.memory.textures++)}if(N.samples>0&&vt(N)===!1){Q.__webglMultisampledFramebuffer=r.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ot=0;ot<ut.length;ot++){let ht=ut[ot];Q.__webglColorRenderbuffer[ot]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Q.__webglColorRenderbuffer[ot]);let Mt=s.convert(ht.format,ht.colorSpace),Bt=s.convert(ht.type),z=A(ht.internalFormat,Mt,Bt,ht.normalized,ht.colorSpace,N.isXRRenderTarget===!0),at=Ce(N);r.renderbufferStorageMultisample(r.RENDERBUFFER,at,z,N.width,N.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ot,r.RENDERBUFFER,Q.__webglColorRenderbuffer[ot])}r.bindRenderbuffer(r.RENDERBUFFER,null),N.depthBuffer&&(Q.__webglDepthRenderbuffer=r.createRenderbuffer(),cn(Q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(At){e.bindTexture(r.TEXTURE_CUBE_MAP,gt.__webglTexture),ce(r.TEXTURE_CUBE_MAP,w);for(let ot=0;ot<6;ot++)if(w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)le(Q.__webglFramebuffer[ot][ht],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ht);else le(Q.__webglFramebuffer[ot],N,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);I(w)?S(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let ot=0,ht=ut.length;ot<ht;ot++){let Mt=ut[ot],Bt=n.get(Mt),z=r.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(z,Bt.__webglTexture),ce(z,Mt),le(Q.__webglFramebuffer,N,Mt,r.COLOR_ATTACHMENT0+ot,z,0),I(Mt)&&S(z)}e.unbindTexture()}else{let ot=r.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ot=N.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ot,gt.__webglTexture),ce(ot,w),w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)le(Q.__webglFramebuffer[ht],N,w,r.COLOR_ATTACHMENT0,ot,ht);else le(Q.__webglFramebuffer,N,w,r.COLOR_ATTACHMENT0,ot,0);I(w)?S(ot):w.mipmaps.length>0&&r.texParameteri(ot,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Oe(N)}function j(N){let w=N.textures;for(let Q=0,gt=w.length;Q<gt;Q++){let ut=w[Q];if(I(ut)&&ut.mipmapsAutoUpdate===!0){let At=R(N),Et=n.get(ut).__webglTexture;e.bindTexture(At,Et),S(At),e.unbindTexture()}}}let un=[];function Se(N){if(N.samples>0){if(vt(N)===!1){let w=N.textures,Q=N.width,gt=N.height,ut=r.COLOR_BUFFER_BIT,At=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Et=n.get(N),ot=w.length>1;if(ot)for(let Mt=0;Mt<w.length;Mt++)e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Mt=0;Mt<w.length;Mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=r.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=r.STENCIL_BUFFER_BIT)),ot){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);let Bt=n.get(w[Mt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Bt,0)}r.blitFramebuffer(0,0,Q,gt,0,0,Q,gt,ut,r.NEAREST),l===!0&&(un.length=0,un.push(r.COLOR_ATTACHMENT0+Mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&un.push(At),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),ot)for(let Mt=0;Mt<w.length;Mt++){e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.RENDERBUFFER,Et.__webglColorRenderbuffer[Mt]);let Bt=n.get(w[Mt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Mt,r.TEXTURE_2D,Bt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Ce(N){return Math.min(i.maxSamples,N.samples)}function vt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ze(N){let w=o.render.frame;h.get(N)!==w&&(h.set(N,w),N.update())}function $t(N,w){let Q=N.colorSpace,gt=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Q!==Xr&&Q!==is&&(ye.getTransfer(Q)===Fe?(gt!==Ai||ut!==si)&&ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Q)),w}function Jt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=lt,this.getTextureUnits=_t,this.setTextureUnits=mt,this.setTexture2D=Ct,this.setTexture2DArray=Dt,this.setTexture3D=Ot,this.setTextureCube=bt,this.rebindTextures=bn,this.setupRenderTarget=Cn,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=le,this.useMultisampledRTT=vt,this.dispose=W}function e_(r,t){function e(n,i=is){let s,o=ye.getTransfer(i);if(n===si)return r.UNSIGNED_BYTE;if(n===Xa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return r.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return r.BYTE;if(n===uh)return r.SHORT;if(n===Ar)return r.UNSIGNED_SHORT;if(n===qa)return r.INT;if(n===ri)return r.UNSIGNED_INT;if(n===oi)return r.FLOAT;if(n===wi)return r.HALF_FLOAT;if(n===ph)return r.ALPHA;if(n===mh)return r.RGB;if(n===Ai)return r.RGBA;if(n===Fi)return r.DEPTH_COMPONENT;if(n===Oi)return r.DEPTH_STENCIL;if(n===ja)return r.RED;if(n===Za)return r.RED_INTEGER;if(n===Ss)return r.RG;if(n===$a)return r.RG_INTEGER;if(n===Ja)return r.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===Fe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Qa||n===tl||n===el)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ka)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===go||n===al)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nl||n===il)return o===Fe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return s.COMPRESSED_R11_EAC;if(n===ol)return s.COMPRESSED_SIGNED_R11_EAC;if(n===go)return s.COMPRESSED_RG11_EAC;if(n===al)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ll)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return o===Fe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bl||n===Sl||n===wl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===bl)return o===Fe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===El||n===xo||n===Tl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Al)return s.COMPRESSED_RED_RGTC1_EXT;if(n===El)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var n_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new vn({vertexShader:n_,fragmentShader:i_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new je(new Zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Di{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new Bh,x={},_=e.getContextAttributes(),I=null,S=null,R=[],A=[],v=new fe,C=null,d=null,U=new Gn;U.viewport=new Pe;let X=new Gn;X.viewport=new Pe;let J=[U,X],D=new Ha,F=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Ct=R[ct];return Ct===void 0&&(Ct=new _r,R[ct]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(ct){let Ct=R[ct];return Ct===void 0&&(Ct=new _r,R[ct]=Ct),Ct.getGripSpace()},this.getHand=function(ct){let Ct=R[ct];return Ct===void 0&&(Ct=new _r,R[ct]=Ct),Ct.getHandSpace()};function O(ct){let Ct=A.indexOf(ct.inputSource);if(Ct===-1)return;let Dt=R[Ct];Dt!==void 0&&(Dt.update(ct.inputSource,ct.frame,c||o),Dt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",nt);for(let ct=0;ct<R.length;ct++){let Ct=A[ct];Ct!==null&&(A[ct]=null,R[ct].disconnect(Ct))}F=null,W=null,g.reset();for(let ct in x)delete x[ct];if(t.setRenderTarget(I),p=null,u=null,f=null,i=null,S=null,ee.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(v.width,v.height,!1),d!==null){let ct=d.camera;ct.fov=d.fov,ct.zoom=d.zoom,ct.updateProjectionMatrix(),d=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){s=ct,n.isPresenting===!0&&ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ct){if(i=ct,i!==null){if(I=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Dt=null,Ot=null,bt=null;_.depth&&(bt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Dt=_.stencil?Oi:Fi,Ot=_.stencil?Ws:ri);let ie={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(ie),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Un(u.textureWidth,u.textureHeight,{format:Ai,type:si,depthTexture:new bi(u.textureWidth,u.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Dt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Dt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,Dt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Un(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:si,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),ee.setContext(i),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(ct){for(let Ct=0;Ct<ct.removed.length;Ct++){let Dt=ct.removed[Ct],Ot=A.indexOf(Dt);Ot>=0&&(A[Ot]=null,R[Ot].disconnect(Dt))}for(let Ct=0;Ct<ct.added.length;Ct++){let Dt=ct.added[Ct],Ot=A.indexOf(Dt);if(Ot===-1){for(let ie=0;ie<R.length;ie++)if(ie>=A.length){A.push(Dt),Ot=ie;break}else if(A[ie]===null){A[ie]=Dt,Ot=ie;break}if(Ot===-1)break}let bt=R[Ot];bt&&bt.connect(Dt)}}function Z(ct,Ct){Ct===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Ct.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(i===null)return;let Ct=ct.near,Dt=ct.far;g.texture!==null&&(g.depthNear>0&&(Ct=g.depthNear),g.depthFar>0&&(Dt=g.depthFar)),D.near=X.near=U.near=Ct,D.far=X.far=U.far=Dt,(F!==D.near||W!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,W=D.far),D.layers.mask=ct.layers.mask|6,U.layers.mask=D.layers.mask&-5,X.layers.mask=D.layers.mask&-3;let Ot=ct.parent,bt=D.cameras;Z(D,Ot);for(let ie=0;ie<bt.length;ie++)Z(bt[ie],Ot);D.projectionMatrix.copy(U.projectionMatrix),D.projectionMatrixInverse.copy(U.projectionMatrixInverse),d===null&&ct.isPerspectiveCamera&&(d={camera:ct,fov:ct.fov,zoom:ct.zoom}),lt(ct,D,Ot)};function lt(ct,Ct,Dt){Dt===null?ct.matrix.copy(Ct.matrixWorld):(ct.matrix.copy(Dt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Ct.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Ct.projectionMatrix),ct.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=wa*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ct){l=ct,u!==null&&(u.fixedFoveation=ct),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(ct){return x[ct]};let _t=null;function mt(ct,Ct){if(h=Ct.getViewerPose(c||o),m=Ct,h!==null){let Dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ot=!1;Dt.length!==D.cameras.length&&(D.cameras.length=0,Ot=!0);for(let Nt=0;Nt<Dt.length;Nt++){let ce=Dt[Nt],Ee=null;if(p!==null)Ee=p.getViewport(ce);else{let We=f.getViewSubImage(u,ce);Ee=We.viewport,Nt===0&&(t.setRenderTargetTextures(S,We.colorTexture,We.depthStencilTexture),t.setRenderTarget(S))}let re=J[Nt];re===void 0&&(re=new Gn,re.layers.enable(Nt),re.viewport=new Pe,J[Nt]=re),re.matrix.fromArray(ce.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ce.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),Nt===0&&(D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ot===!0&&D.cameras.push(re)}let bt=i.enabledFeatures;if(bt&&bt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Nt=f.getDepthInformation(Dt[0]);Nt&&Nt.isValid&&Nt.texture&&g.init(Nt,i.renderState)}if(bt&&bt.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<Dt.length;Nt++){let ce=Dt[Nt].camera;if(ce){let Ee=x[ce];Ee||(Ee=new no,x[ce]=Ee);let re=f.getCameraImage(ce);Ee.sourceTexture=re}}}}for(let Dt=0;Dt<R.length;Dt++){let Ot=A[Dt],bt=R[Dt];Ot!==null&&bt!==void 0&&bt.update(Ot,Ct,c||o)}_t&&_t(ct,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),m=null}let ee=new yf;ee.setAnimationLoop(mt),this.setAnimationLoop=function(ct){_t=ct},this.dispose=function(){}}},s_=new Me,If=new se;If.set(-1,0,0,0,1,0,0,0,1);function r_(r,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,wh(r)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,_,I,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(g,x):x.isMeshLambertMaterial?(s(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(g,x),f(g,x)):x.isMeshPhongMaterial?(s(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(g,x),u(g,x),x.isMeshPhysicalMaterial&&p(g,x,S)):x.isMeshMatcapMaterial?(s(g,x),m(g,x)):x.isMeshDepthMaterial?s(g,x):x.isMeshDistanceMaterial?(s(g,x),y(g,x)):x.isMeshNormalMaterial?s(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,I):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Wn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Wn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),I=_.envMap,S=_.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(S)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(If),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,I){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=I*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Wn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function o_(r,t,e,n){let i={},s={};function o(_,I){let S=I.program;n.uniformBlockBinding(_,S,i[_.id])}function a(_,I){let S=i[_.id];S===void 0&&(m(_),S=l(_),i[_.id]=S,_.addEventListener("dispose",g));let R=I.program;n.updateUBOMapping(_,R);let A=t.render.frame;s[_.id]!==A&&(c(_),s[_.id]=A)}function l(_){let I=r.createBuffer(),S=_.__size,R=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,I),r.bufferData(r.UNIFORM_BUFFER,S,R),r.bindBuffer(r.UNIFORM_BUFFER,null),I}function c(_){let I=i[_.id],S=_.uniforms,R=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,I);for(let A=0,v=S.length;A<v;A++){let C=S[A];if(Array.isArray(C))for(let d=0,U=C.length;d<U;d++)h(C[d],A,d,R);else h(C,A,0,R)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,I,S,R){if(u(_,I,S,R)===!0){let A=_.__offset,v=_.value;if(Array.isArray(v)){let C=0;for(let d=0;d<v.length;d++){let U=v[d],X=y(U,!0);f(U,_.__data,C),C+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,A,_.__data)}}function f(_,I,S){typeof _=="number"||typeof _=="boolean"?I[S]=_:_.isMatrix3?(I[S]=_.elements[0],I[S+1]=_.elements[1],I[S+2]=_.elements[2],I[S+3]=0,I[S+4]=_.elements[3],I[S+5]=_.elements[4],I[S+6]=_.elements[5],I[S+7]=0,I[S+8]=_.elements[6],I[S+9]=_.elements[7],I[S+10]=_.elements[8],I[S+11]=0):ArrayBuffer.isView(_)?I.set(_.subarray(0,I.length-S),S):_.toArray(I,S)}function u(_,I,S,R){let A=_.value,v=I+"_"+S;if(Array.isArray(A)){R[v]===void 0&&(R[v]=[]);let C=R[v],d=!1;for(let U=0;U<A.length;U++)p(A[U],C,U)===!0&&(d=!0);return d}return p(A,R,v)}function p(_,I,S){if(I[S]===void 0)return typeof _=="number"||typeof _=="boolean"?I[S]=_:ArrayBuffer.isView(_)?I[S]=_.slice():I[S]=_.clone(),!0;{let R=I[S];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return I[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){let I=_.uniforms,S=0,R=16;for(let v=0,C=I.length;v<C;v++){let d=Array.isArray(I[v])?I[v]:[I[v]];for(let U=0,X=d.length;U<X;U++){let J=d[U],D=Array.isArray(J.value)?J.value:[J.value],F=Array.isArray(I[v])||Array.isArray(J.value),W=S;for(let k=0,nt=D.length;k<nt;k++){let Z=D[k],lt=y(Z,F),_t=S%R,mt=_t%lt.boundary,ee=_t+mt;S+=mt,ee!==0&&R-ee<lt.storage&&(S+=R-ee),k===0&&(W=S),S+=lt.storage}let O=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new O((S-W)/Float32Array.BYTES_PER_ELEMENT),J.__offset=W}}let A=S%R;return A>0&&(S+=R-A),_.__size=S,_.__cache={},this}function y(_,I){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):ne("WebGLRenderer: Unsupported uniform value type.",_),I===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let I=_.target;I.removeEventListener("dispose",g),r.deleteBuffer(i[I.id]),delete i[I.id],delete s[I.id]}function x(){for(let _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:o,update:a,dispose:x}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function l_(){return zi===null&&(zi=new ts(a_,16,16,Ss,wi),zi.name="DFG_LUT",zi.minFilter=xn,zi.magFilter=xn,zi.wrapS=Li,zi.wrapT=Li,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var Fl=class{constructor(t={}){let{canvas:e=Wd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=si}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=p,g=new Set([Ja,$a,Za]),x=new Set([si,ri,Ar,Ws,Xa,Ya]),_=new Uint32Array(4),I=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,v=[],C=[],d=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,X=!1,J=null,D=null,F=null,W=null;this._outputColorSpace=kn;let O=0,k=0,nt=null,Z=-1,lt=null,_t=new Pe,mt=new Pe,ee=null,ct=new Ae(0),Ct=0,Dt=e.width,Ot=e.height,bt=1,ie=null,ke=null,Nt=new Pe(0,0,Dt,Ot),ce=new Pe(0,0,Dt,Ot),Ee=!1,re=new Vs,We=new Ca,Le=!1,qe=!1,le=new Me,cn=new $,Xe=new Pe,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function Cn(){return nt===null?bt:1}let j=n;function un(E,q){return e.getContext(E,q)}let Se,Ce,vt,ze,$t,Jt,N,w,Q,gt,ut,At,Et,ot,ht,Mt,Bt,z,at,dt,xt,It,ft;try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",G,!1),e.addEventListener("webglcontextcreationerror",Y,!1),j===null){let q="webgl2";if(j=un(q,E),j===null)throw un(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}B()}catch(E){throw e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),te("WebGLRenderer: "+E.message),E}function B(){Se=new _x(j),Se.init(),xt=new e_(j,Se),Ce=new lx(j,Se,t,xt),vt=new Qv(j,Se),Ce.reversedDepthBuffer&&u&&vt.buffers.depth.setReversed(!0),D=j.createFramebuffer(),F=j.createFramebuffer(),W=j.createFramebuffer(),ze=new bx(j),$t=new zv,Jt=new t_(j,Se,vt,$t,Ce,xt,ze),N=new vx(U),w=new Mm(j),It=new ox(j,w),Q=new yx(j,w,ze,It),gt=new wx(j,Q,w,It,ze),z=new Sx(j,Ce,Jt),ht=new cx($t),ut=new Ov(U,N,Se,Ce,It,ht),At=new r_(U,$t),Et=new kv,ot=new Yv(Se),Bt=new rx(U,N,vt,gt,m,l),Mt=new Kv(U,gt,Ce),ft=new o_(j,ze,Ce,vt),at=new ax(j,Se,ze),dt=new Mx(j,Se,ze),ze.programs=ut.programs,U.capabilities=Ce,U.extensions=Se,U.properties=$t,U.renderLists=Et,U.shadowMap=Mt,U.state=vt,U.info=ze}y!==si&&(d=new Ex(y,e.width,e.height,a,i,s));let P=new Oh(U,j);this.xr=P,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let E=Se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return bt},this.setPixelRatio=function(E){E===void 0||E===bt||(bt=E,this.setSize(Dt,Ot,!1))},this.getSize=function(E){return E.set(Dt,Ot)},this.setSize=function(E,q,st=!0){if(P.isPresenting){ne("WebGLRenderer: Can't change size while VR device is presenting.");return}Dt=E,Ot=q,e.width=Math.floor(E*bt),e.height=Math.floor(q*bt),st===!0&&(e.style.width=E+"px",e.style.height=q+"px"),d!==null&&d.setSize(e.width,e.height),this.setViewport(0,0,E,q)},this.getDrawingBufferSize=function(E){return E.set(Dt*bt,Ot*bt).floor()},this.setDrawingBufferSize=function(E,q,st){Dt=E,Ot=q,bt=st,e.width=Math.floor(E*st),e.height=Math.floor(q*st),d!==null&&d.setSize(e.width,e.height),this.setViewport(0,0,E,q)},this.setEffects=function(E){if(y===si){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let q=0;q<E.length;q++)if(E[q].isOutputPass===!0){ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}d.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(_t)},this.getViewport=function(E){return E.copy(Nt)},this.setViewport=function(E,q,st,tt){E.isVector4?Nt.set(E.x,E.y,E.z,E.w):Nt.set(E,q,st,tt),vt.viewport(_t.copy(Nt).multiplyScalar(Cn()).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,q,st,tt){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,q,st,tt),vt.scissor(mt.copy(ce).multiplyScalar(Cn()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(E){vt.setScissorTest(Ee=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){ke=E},this.getClearColor=function(E){return E.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(E=!0,q=!0,st=!0){let tt=0;if(E){let et=!1;if(nt!==null){let St=nt.texture.format;et=g.has(St)}if(et){let St=nt.texture.type,kt=x.has(St),wt=Bt.getClearColor(),Pt=Bt.getClearAlpha(),Xt=wt.r,Qt=wt.g,ge=wt.b;kt?(_[0]=Xt,_[1]=Qt,_[2]=ge,_[3]=Pt,j.clearBufferuiv(j.COLOR,0,_)):(I[0]=Xt,I[1]=Qt,I[2]=ge,I[3]=Pt,j.clearBufferiv(j.COLOR,0,I))}else tt|=j.COLOR_BUFFER_BIT}q&&(tt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(tt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&j.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),J=E},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",G,!1),e.removeEventListener("webglcontextcreationerror",Y,!1),d!==null&&d.dispose(),Bt.dispose(),Et.dispose(),ot.dispose(),Jt.dispose(),$t.dispose(),N.dispose(),gt.dispose(),Q.dispose(),It.dispose(),ft.dispose(),ut.dispose(),P.dispose(),P.removeEventListener("sessionstart",qt),P.removeEventListener("sessionend",he),Re.stop()};function H(E){E.preventDefault(),Mh("WebGLRenderer: Context Lost."),X=!0}function G(){Mh("WebGLRenderer: Context Restored."),X=!1;let E=ze.autoReset,q=Mt.enabled,st=Mt.autoUpdate,tt=Mt.needsUpdate,et=Mt.type;B(),ze.autoReset=E,Mt.enabled=q,Mt.autoUpdate=st,Mt.needsUpdate=tt,Mt.type=et}function Y(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function it(E){let q=E.target;q.removeEventListener("dispose",it),rt(q)}function rt(E){Tt(E),$t.remove(E)}function Tt(E){let q=$t.get(E).programs;q!==void 0&&(q.forEach(function(st){ut.releaseProgram(st)}),(E.isShaderMaterial||E.isNodeMaterial)&&ut.releaseShaderCache(E))}this.renderBufferDirect=function(E,q,st,tt,et,St){q===null&&(q=Oe);let kt=et.isMesh&&et.matrixWorld.determinantAffine()<0,wt=qn(E,q,st,tt,et);vt.setMaterial(tt,kt);let Pt=st.index,Xt=1;if(tt.wireframe===!0){if(Pt=Q.getWireframeAttribute(st),Pt===void 0)return;Xt=2}let Qt=st.drawRange,ge=st.attributes.position,zt=Qt.start*Xt,de=(Qt.start+Qt.count)*Xt;St!==null&&(zt=Math.max(zt,St.start*Xt),de=Math.min(de,(St.start+St.count)*Xt)),Pt!==null?(zt=Math.max(zt,0),de=Math.min(de,Pt.count)):ge!=null&&(zt=Math.max(zt,0),de=Math.min(de,ge.count));let Ye=de-zt;if(Ye<0||Ye===1/0)return;It.setup(et,tt,wt,st,Pt);let Ue,Ie=at;if(Pt!==null&&(Ue=w.get(Pt),Ie=dt,Ie.setIndex(Ue)),et.isMesh)tt.wireframe===!0?(vt.setLineWidth(tt.wireframeLinewidth*Cn()),Ie.setMode(j.LINES)):Ie.setMode(j.TRIANGLES);else if(et.isLine){let $e=tt.linewidth;$e===void 0&&($e=1),vt.setLineWidth($e*Cn()),et.isLineSegments?Ie.setMode(j.LINES):et.isLineLoop?Ie.setMode(j.LINE_LOOP):Ie.setMode(j.LINE_STRIP)}else et.isPoints?Ie.setMode(j.POINTS):et.isSprite&&Ie.setMode(j.TRIANGLES);if(et.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))Ie.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let $e=et._multiDrawStarts,Vt=et._multiDrawCounts,wn=et._multiDrawCount,we=Pt?w.get(Pt).bytesPerElement:1,Qn=$t.get(tt).currentProgram.getUniforms();for(let nn=0;nn<wn;nn++)Qn.setValue(j,"_gl_DrawID",nn),Ie.render($e[nn]/we,Vt[nn])}else if(et.isInstancedMesh)Ie.renderInstances(zt,Ye,et.count);else if(st.isInstancedBufferGeometry){let $e=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Vt=Math.min(st.instanceCount,$e);Ie.renderInstances(zt,Ye,Vt)}else Ie.render(zt,Ye)};function Ft(E,q,st,tt){J!==null&&E.isNodeMaterial&&J.setObject(tt,E),Le===!0&&ht.setState(E,st,!1),E.transparent===!0&&E.side===In&&E.forceSinglePass===!1?(E.side=Wn,E.needsUpdate=!0,me(E,q,tt),E.side=Ms,E.needsUpdate=!0,me(E,q,tt),E.side=In):me(E,q,tt)}this.compile=function(E,q,st=null){st===null&&(st=E),J!==null&&J.renderStart(E,q,st),A=ot.get(st),A.init(q),C.push(A),st.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(A.pushLight(et),et.castShadow&&A.pushShadow(et))}),E!==st&&E.traverseVisible(function(et){et.isLight&&et.layers.test(q.layers)&&(A.pushLight(et),et.castShadow&&A.pushShadow(et))}),A.setupLights(),J!==null&&J.updateLights(A.state.lightsArray),qe=this.localClippingEnabled,Le=ht.init(this.clippingPlanes,qe),Le===!0&&ht.setGlobalState(this.clippingPlanes,q),J!==null&&Mt.render(A.state.shadowsArray,st,q);let tt=new Set;return E.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let St=et.material;if(St)if(Array.isArray(St))for(let kt=0;kt<St.length;kt++){let wt=St[kt];Ft(wt,st,q,et),tt.add(wt)}else Ft(St,st,q,et),tt.add(St)}),A=C.pop(),J!==null&&J.renderEnd(),tt},this.compileAsync=function(E,q,st=null){let tt=this.compile(E,q,st);return new Promise(et=>{function St(){if(tt.forEach(function(kt){let Pt=$t.get(kt).currentProgram;(Pt===void 0||Pt.isReady())&&tt.delete(kt)}),tt.size===0){et(E);return}setTimeout(St,10)}Se.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Ht=null;function Kt(E){Ht&&Ht(E)}function qt(){Re.stop()}function he(){Re.start()}let Re=new yf;Re.setAnimationLoop(Kt),typeof self<"u"&&Re.setContext(self),this.setAnimationLoop=function(E){Ht=E,P.setAnimationLoop(E),E===null?Re.stop():Re.start()},P.addEventListener("sessionstart",qt),P.addEventListener("sessionend",he),this.render=function(E,q){if(q!==void 0&&q.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;J!==null&&J.renderStart(E,q);let st=P.enabled===!0&&P.isPresenting===!0,tt=d!==null&&(nt===null||st)&&d.begin(U,nt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(d===null||d.isCompositing()===!1)&&(P.cameraAutoUpdate===!0&&P.updateCamera(q),q=P.getCamera()),E.isScene===!0&&E.onBeforeRender(U,E,q,nt),A=ot.get(E,C.length),A.init(q),A.state.textureUnits=Jt.getTextureUnits(),C.push(A),le.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?We.setFromArrayCamera(q):re.setFromProjectionMatrix(le,ui,q.reversedDepth),qe=this.localClippingEnabled,Le=ht.init(this.clippingPlanes,qe),R=Et.get(E,v.length),R.init(),v.push(R),this.info.render.frame++,P.enabled===!0&&P.isPresenting===!0){let kt=U.xr.getDepthSensingMesh();kt!==null&&tn(kt,q,-1/0,U.sortObjects)}tn(E,q,0,U.sortObjects),R.finish(),J!==null&&J.updateLights(A.state.lightsArray),U.sortObjects===!0&&R.sort(ie,ke),bn=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,bn&&Bt.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Le===!0&&ht.beginShadows();let et=A.state.shadowsArray;if(Mt.render(et,E,q),Le===!0&&ht.endShadows(),(tt&&d.hasRenderPass())===!1){let kt=R.opaque,wt=R.transmissive;if(A.setupLights(),q.isArrayCamera){let Pt=q.cameras;if(wt.length>0)for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let ge=Pt[Xt];en(kt,wt,E,ge)}bn&&Bt.render(E);for(let Xt=0,Qt=Pt.length;Xt<Qt;Xt++){let ge=Pt[Xt];Sn(R,E,ge,ge.viewport)}}else wt.length>0&&en(kt,wt,E,q),bn&&Bt.render(E),Sn(R,E,q)}nt!==null&&k===0&&(Jt.updateMultisampleRenderTarget(nt),Jt.updateRenderTargetMipmap(nt)),tt&&d.end(U),E.isScene===!0&&E.onAfterRender(U,E,q),It.resetDefaultState(),Z=-1,lt=null,C.pop(),C.length>0?(A=C[C.length-1],Jt.setTextureUnits(A.state.textureUnits),Le===!0&&ht.setGlobalState(U.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,J!==null&&J.renderEnd()};function tn(E,q,st,tt){if(E.visible===!1)return;if(E.layers.test(q.layers)){if(E.isGroup)st=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(q);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let kt=q.isArrayCamera?We:re;if(!E.frustumCulled||E.intersectsFrustum(kt)){tt&&Xe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(le);let wt=gt.update(E),Pt=E.material;Pt.visible&&R.push(E,wt,Pt,st,Xe.z,null,q)}}else if(E.isMesh||E.isLine||E.isPoints){let kt=q.isArrayCamera?We:re;if(!E.frustumCulled||E.intersectsFrustum(kt)){let wt=gt.update(E),Pt=E.material;if(tt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Xe.copy(E.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Xe.copy(wt.boundingSphere.center)),Xe.applyMatrix4(E.matrixWorld).applyMatrix4(le)),Array.isArray(Pt)){let Xt=wt.groups;for(let Qt=0,ge=Xt.length;Qt<ge;Qt++){let zt=Xt[Qt],de=Pt[zt.materialIndex];de&&de.visible&&R.push(E,wt,de,st,Xe.z,zt,q)}}else Pt.visible&&R.push(E,wt,Pt,st,Xe.z,null,q)}}}let St=E.children;for(let kt=0,wt=St.length;kt<wt;kt++)tn(St[kt],q,st,tt)}function Sn(E,q,st,tt){let{opaque:et,transmissive:St,transparent:kt}=E;A.setupLightsView(st),Le===!0&&ht.setGlobalState(U.clippingPlanes,st),tt&&vt.viewport(_t.copy(tt)),et.length>0&&ue(et,q,st),St.length>0&&ue(St,q,st),kt.length>0&&ue(kt,q,st),vt.buffers.depth.setTest(!0),vt.buffers.depth.setMask(!0),vt.buffers.color.setMask(!0),vt.setPolygonOffset(!1)}function en(E,q,st,tt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[tt.id]===void 0){let zt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[tt.id]=new Un(1,1,{generateMipmaps:!0,type:zt?wi:si,minFilter:Si,samples:Math.max(4,Ce.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ye.workingColorSpace})}let St=A.state.transmissionRenderTarget[tt.id],kt=tt.viewport||_t;St.setSize(kt.z*U.transmissionResolutionScale,kt.w*U.transmissionResolutionScale);let wt=U.getRenderTarget(),Pt=U.getActiveCubeFace(),Xt=U.getActiveMipmapLevel();U.setRenderTarget(St),U.getClearColor(ct),Ct=U.getClearAlpha(),Ct<1&&U.setClearColor(16777215,.5),U.clear(),bn&&Bt.render(st);let Qt=U.toneMapping;U.toneMapping=pi;let ge=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),A.setupLightsView(tt),Le===!0&&ht.setGlobalState(U.clippingPlanes,tt),ue(E,st,tt),Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St),Se.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let de=0,Ye=q.length;de<Ye;de++){let Ue=q[de],{object:Ie,geometry:$e,material:Vt,group:wn}=Ue;if(Vt.side===In&&Ie.layers.test(tt.layers)){let we=Vt.side;Vt.side=Wn,Vt.needsUpdate=!0,ve(Ie,st,tt,$e,Vt,wn),Vt.side=we,Vt.needsUpdate=!0,zt=!0}}zt===!0&&(Jt.updateMultisampleRenderTarget(St),Jt.updateRenderTargetMipmap(St))}U.setRenderTarget(wt,Pt,Xt),U.setClearColor(ct,Ct),ge!==void 0&&(tt.viewport=ge),U.toneMapping=Qt}function ue(E,q,st){let tt=q.isScene===!0?q.overrideMaterial:null;for(let et=0,St=E.length;et<St;et++){let kt=E[et],{object:wt,geometry:Pt,group:Xt}=kt,Qt=kt.material;Qt.allowOverride===!0&&tt!==null&&(Qt=tt),wt.layers.test(st.layers)&&ve(wt,q,st,Pt,Qt,Xt)}}function ve(E,q,st,tt,et,St){J!==null&&et.isNodeMaterial&&J.setObject(E,et),E.onBeforeRender(U,q,st,tt,et,St),E.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),et.onBeforeRender(U,q,st,tt,E,St),et.transparent===!0&&et.side===In&&et.forceSinglePass===!1?(et.side=Wn,et.needsUpdate=!0,U.renderBufferDirect(st,q,tt,et,E,St),et.side=Ms,et.needsUpdate=!0,U.renderBufferDirect(st,q,tt,et,E,St),et.side=In):U.renderBufferDirect(st,q,tt,et,E,St),E.onAfterRender(U,q,st,tt,et,St)}function dn(E){let q=0;for(let st of E)st.texture!==null&&q++;return q}function me(E,q,st){q.isScene!==!0&&(q=Oe);let tt=$t.get(E),et=A.state.lights,St=A.state.shadowsArray,kt=et.state.version,wt=ut.getParameters(E,et.state,St,q,st,A.state.lightProbeGridArray),Pt=ut.getProgramCacheKey(wt),Xt=tt.programs;tt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;tt.envMap=N.get(E.envMap||tt.environment,Qt),tt.envMapRotation=tt.environment!==null&&E.envMap===null?q.environmentRotation:E.envMapRotation,Xt===void 0&&(E.addEventListener("dispose",it),Xt=new Map,tt.programs=Xt,tt.programVariants=new Map);let ge=Xt.get(Pt);if(ge!==void 0){if(tt.currentProgram===ge&&tt.lightsStateVersion===kt)return Ze(E,wt),ge}else wt.uniforms=ut.getUniforms(E),J!==null&&E.isNodeMaterial&&J.build(E,st,wt),E.onBeforeCompile(wt,U),ge=ut.acquireProgram(wt,Pt),Xt.set(Pt,ge),tt.uniforms=wt.uniforms;let zt=tt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=ht.uniform),Ze(E,wt),tt.needsLights=Ti(E),tt.lightsStateVersion=kt,tt.needsLights&&(zt.ambientLightColor.value=et.state.ambient,zt.sunLights.value=et.state.sun,zt.sunLightShadows.value=et.state.sunShadow,zt.directionalLights.value=et.state.directional,zt.directionalLightShadows.value=et.state.directionalShadow,zt.spotLights.value=et.state.spot,zt.spotLightShadows.value=et.state.spotShadow,zt.rectAreaLights.value=et.state.rectArea,zt.ltc_1.value=et.state.rectAreaLTC1,zt.ltc_2.value=et.state.rectAreaLTC2,zt.pointLights.value=et.state.point,zt.pointLightShadows.value=et.state.pointShadow,zt.hemisphereLights.value=et.state.hemi,zt.sunShadowMatrix.value=et.state.sunShadowMatrix,zt.sunShadowCascade.value=et.state.sunShadowCascade,zt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,zt.spotLightMatrix.value=et.state.spotLightMatrix,zt.spotLightMap.value=et.state.spotLightMap,zt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=dn(A.state.lightProbeGridArray),tt.currentProgram=ge,tt.uniformsList=null,ge}function Yt(E,q,st,tt,et){let St=$t.get(E),kt=St.currentProgram.id+","+tt+","+et,wt=St.programVariants.get(kt);return wt===void 0?(wt=me(E,q,st),St.programVariants.set(kt,wt)):(St.currentProgram=wt,St.uniformsList=null,St.outputColorSpace=tt,St.toneMapping=et),wt}function oe(E){if(E.uniformsList===null){let q=E.currentProgram.getUniforms();E.uniformsList=Tr.seqWithValue(q.seq,E.uniforms)}return E.uniformsList}function Ze(E,q){let st=$t.get(E);st.outputColorSpace=q.outputColorSpace,st.batching=q.batching,st.batchingColor=q.batchingColor,st.instancing=q.instancing,st.instancingColor=q.instancingColor,st.instancingMorph=q.instancingMorph,st.skinning=q.skinning,st.morphTargets=q.morphTargets,st.morphNormals=q.morphNormals,st.morphColors=q.morphColors,st.morphTargetsCount=q.morphTargetsCount,st.numClippingPlanes=q.numClippingPlanes,st.numIntersection=q.numClipIntersection,st.vertexAlphas=q.vertexAlphas,st.vertexTangents=q.vertexTangents,st.toneMapping=q.toneMapping}function qn(E,q,st,tt,et){q.isScene!==!0&&(q=Oe),Jt.resetTextureUnits();let St=q.fog,kt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,wt=nt===null?U.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ye.workingColorSpace,Pt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Xt=N.get(tt.envMap||kt,Pt),Qt=tt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,ge=!!st.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),zt=!!st.morphAttributes.position,de=!!st.morphAttributes.normal,Ye=!!st.morphAttributes.color,Ue=pi;tt.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ue=U.toneMapping);let Ie=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,$e=Ie!==void 0?Ie.length:0,Vt=$t.get(tt),wn=A.state.lights;if(Le===!0&&(qe===!0||E!==lt)){let Ve=E===lt&&tt.id===Z;ht.setState(tt,E,Ve)}let we=!1,Qn=!1;tt.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==wn.state.version||et.isBatchedMesh&&Vt.batching===!1||!et.isBatchedMesh&&Vt.batching===!0||et.isBatchedMesh&&Vt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Vt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Vt.instancing===!1||!et.isInstancedMesh&&Vt.instancing===!0||et.isSkinnedMesh&&Vt.skinning===!1||!et.isSkinnedMesh&&Vt.skinning===!0||et.isInstancedMesh&&Vt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Vt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Vt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Vt.instancingMorph===!1&&et.morphTexture!==null||Vt.envMap!==Xt||tt.fog===!0&&Vt.fog!==St||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==ht.numPlanes||Vt.numIntersection!==ht.numIntersection)||Vt.vertexAlphas!==Qt||Vt.vertexTangents!==ge||Vt.morphTargets!==zt||Vt.morphNormals!==de||Vt.morphColors!==Ye||Vt.morphTargetsCount!==$e||Vt.numLightProbeGrids!==dn(A.state.lightProbeGridArray)?we=!0:(Vt.outputColorSpace!==wt||Vt.toneMapping!==Ue)&&(Qn=!0):(we=!0,Vt.__version=tt.version);let nn=Vt.currentProgram;(we===!0||Qn===!0)&&(nn=Qn===!0?Yt(tt,q,et,wt,Ue):me(tt,q,et),J&&tt.isNodeMaterial&&J.onUpdateProgram(tt,nn,Vt));let Fr=!1,Ci=!1,Xn=!1,_e=nn.getUniforms(),hn=Vt.uniforms;if(vt.useProgram(nn.program)&&(Fr=!0,Ci=!0,Xn=!0),tt.id!==Z&&(Z=tt.id,Ci=!0),Fr||lt!==E){vt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(j,"projectionMatrix",E.projectionMatrix),_e.setValue(j,"viewMatrix",E.matrixWorldInverse);let rn=_e.map.cameraPosition;rn!==void 0&&rn.setValue(j,cn.setFromMatrixPosition(E.matrixWorld)),Ce.logarithmicDepthBuffer&&_e.setValue(j,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&_e.setValue(j,"isOrthographic",E.isOrthographicCamera===!0),lt!==E&&(lt=E,Ci=!0,Xn=!0)}if(Vt.needsLights&&(wn.state.sunShadowMap.length>0&&_e.setValue(j,"sunShadowMap",wn.state.sunShadowMap,Jt),wn.state.directionalShadowMap.length>0&&_e.setValue(j,"directionalShadowMap",wn.state.directionalShadowMap,Jt),wn.state.spotShadowMap.length>0&&_e.setValue(j,"spotShadowMap",wn.state.spotShadowMap,Jt),wn.state.pointShadowMap.length>0&&_e.setValue(j,"pointShadowMap",wn.state.pointShadowMap,Jt)),et.isSkinnedMesh){_e.setOptional(j,et,"bindMatrix"),_e.setOptional(j,et,"bindMatrixInverse");let Ve=et.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),_e.setValue(j,"boneTexture",Ve.boneTexture,Jt))}et.isBatchedMesh&&(_e.setOptional(j,et,"batchingTexture"),_e.setValue(j,"batchingTexture",et._matricesTexture,Jt),_e.setOptional(j,et,"batchingIdTexture"),_e.setValue(j,"batchingIdTexture",et._indirectTexture,Jt),_e.setOptional(j,et,"batchingColorTexture"),et._colorsTexture!==null&&_e.setValue(j,"batchingColorTexture",et._colorsTexture,Jt));let Vn=st.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&z.update(et,st,nn),(Ci||Vt.receiveShadow!==et.receiveShadow)&&(Vt.receiveShadow=et.receiveShadow,_e.setValue(j,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(hn.envMapIntensity.value=q.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=l_()),Ci){if(_e.setValue(j,"toneMappingExposure",U.toneMappingExposure),Vt.needsLights&&zn(hn,Xn),St&&tt.fog===!0&&At.refreshFogUniforms(hn,St),At.refreshMaterialUniforms(hn,tt,bt,Ot,A.state.transmissionRenderTarget[E.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Ve=S,rn=0;for(let An of A.state.lightProbeGridArray)An.texture!==null&&(Ve.textures[rn]=An.texture,Ve.min[rn]=An.boundingBox.min,Ve.max[rn]=An.boundingBox.max,Ve.resolution[rn]=An.resolution,Ve.intensity[rn]=An.intensity,rn++);for(let An in Ve)Ve[An].length=rn;hn.probesSH.value=Ve.textures,hn.probesMin.value=Ve.min,hn.probesMax.value=Ve.max,hn.probesResolution.value=Ve.resolution,hn.probesIntensity.value=Ve.intensity}Tr.upload(j,oe(Vt),hn,Jt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(Tr.upload(j,oe(Vt),hn,Jt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&_e.setValue(j,"center",et.center),_e.setValue(j,"modelViewMatrix",et.modelViewMatrix),_e.setValue(j,"normalMatrix",et.normalMatrix),_e.setValue(j,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Ve=tt.uniformsGroups;for(let rn=0,An=Ve.length;rn<An;rn++){let hs=Ve[rn];ft.update(hs,nn),ft.bind(hs,nn)}}return nn}function zn(E,q){E.ambientLightColor.needsUpdate=q,E.sunLights.needsUpdate=q,E.sunLightShadows.needsUpdate=q,E.directionalLights.needsUpdate=q,E.directionalLightShadows.needsUpdate=q,E.pointLights.needsUpdate=q,E.pointLightShadows.needsUpdate=q,E.spotLights.needsUpdate=q,E.spotLightShadows.needsUpdate=q,E.rectAreaLights.needsUpdate=q,E.hemisphereLights.needsUpdate=q}function Ti(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(E,q,st){let tt=$t.get(E);tt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),$t.get(E.texture).__webglTexture=q,$t.get(E.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:st,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,q){let st=$t.get(E);st.__webglFramebuffer=q,st.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(E,q=0,st=0){nt=E,O=q,k=st;let tt=null,et=!1,St=!1;if(E){let wt=$t.get(E);if(wt.__useDefaultFramebuffer!==void 0){vt.bindFramebuffer(j.FRAMEBUFFER,wt.__webglFramebuffer),_t.copy(E.viewport),mt.copy(E.scissor),ee=E.scissorTest,vt.viewport(_t),vt.scissor(mt),vt.setScissorTest(ee),Z=-1;return}else if(wt.__webglFramebuffer===void 0)Jt.setupRenderTarget(E);else if(wt.__hasExternalTextures)Jt.rebindTextures(E,$t.get(E.texture).__webglTexture,$t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(wt.__boundDepthTexture!==Qt){if(Qt!==null&&$t.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(St=!0);let Xt=$t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[q])?tt=Xt[q][st]:tt=Xt[q],et=!0):E.samples>0&&Jt.useMultisampledRTT(E)===!1?tt=$t.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?tt=Xt[st]:tt=Xt,_t.copy(E.viewport),mt.copy(E.scissor),ee=E.scissorTest}else _t.copy(Nt).multiplyScalar(bt).round(),mt.copy(ce).multiplyScalar(bt).round(),ee=Ee;if(st!==0&&(tt=D),vt.bindFramebuffer(j.FRAMEBUFFER,tt)&&vt.drawBuffers(E,tt),vt.viewport(_t),vt.scissor(mt),vt.setScissorTest(ee),et){let wt=$t.get(E.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+q,wt.__webglTexture,st)}else if(St){let wt=q;for(let Pt=0;Pt<E.textures.length;Pt++){let Xt=$t.get(E.textures[Pt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Pt,Xt.__webglTexture,st,wt)}}else if(E!==null&&st!==0){let wt=$t.get(E.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,wt.__webglTexture,st)}Z=-1};function li(E){let q=$t.get(E);return(q.__readFormat!==E.format||q.__readType!==E.type)&&(q.__readFormat=E.format,q.__readType=E.type,q.__formatReadable=Ce.textureFormatReadable(E.format),q.__typeReadable=Ce.textureTypeReadable(E.type)),q}this.readRenderTargetPixels=function(E,q,st,tt,et,St,kt,wt=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Pt=Pt[kt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Xt=vt.getBoundFramebuffer(j.READ_FRAMEBUFFER);vt.bindFramebuffer(j.READ_FRAMEBUFFER,Pt);try{let Qt=E.textures[wt],ge=Qt.format,zt=Qt.type;E.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+wt);let de=li(Qt);if(de.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=E.width-tt&&st>=0&&st<=E.height-et&&j.readPixels(q,st,tt,et,xt.convert(ge),xt.convert(zt),St)}finally{vt.bindFramebuffer(j.READ_FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(E,q,st,tt,et,St,kt,wt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Pt=Pt[kt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(q>=0&&q<=E.width-tt&&st>=0&&st<=E.height-et){let Xt=vt.getBoundFramebuffer(j.READ_FRAMEBUFFER);vt.bindFramebuffer(j.READ_FRAMEBUFFER,Pt);let Qt=E.textures[wt],ge=Qt.format,zt=Qt.type;E.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+wt);let de=li(Qt);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ye),j.bufferData(j.PIXEL_PACK_BUFFER,St.byteLength,j.STREAM_READ),j.readPixels(q,st,tt,et,xt.convert(ge),xt.convert(zt),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),vt.bindFramebuffer(j.READ_FRAMEBUFFER,Xt);let Ue=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Xd(j,Ue,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ye),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,St),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Ye),j.deleteSync(Ue),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,q=null,st=0){let tt=Math.pow(2,-st),et=Math.floor(E.image.width*tt),St=Math.floor(E.image.height*tt),kt=q!==null?q.x:0,wt=q!==null?q.y:0;Jt.setTexture2D(E,0),vt.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,st,0,0,kt,wt,et,St),vt.unbindTexture()},this.copyTextureToTexture=function(E,q,st=null,tt=null,et=0,St=0){let kt,wt,Pt,Xt,Qt,ge,zt,de,Ye,Ue=E.isCompressedTexture?E.mipmaps[St]:E.image;if(st!==null)kt=st.max.x-st.min.x,wt=st.max.y-st.min.y,Pt=st.isBox3?st.max.z-st.min.z:1,Xt=st.min.x,Qt=st.min.y,ge=st.isBox3?st.min.z:0;else{let _e=Math.pow(2,-et);kt=Math.floor(E.width*_e),wt=Math.floor(E.height*_e),E.isDataArrayTexture?Pt=Ue.depth:E.isData3DTexture?Pt=Math.floor(Ue.depth*_e):Pt=1,Xt=0,Qt=0,ge=0}tt!==null?(zt=tt.x,de=tt.y,Ye=tt.z):(zt=0,de=0,Ye=0);let Ie=xt.convert(q.format),$e=xt.convert(q.type),Vt;q.isData3DTexture?(Jt.setTexture3D(q,0),Vt=j.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Jt.setTexture2DArray(q,0),Vt=j.TEXTURE_2D_ARRAY):(Jt.setTexture2D(q,0),Vt=j.TEXTURE_2D),vt.activeTexture(j.TEXTURE0),vt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,q.flipY),vt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),vt.pixelStorei(j.UNPACK_ALIGNMENT,q.unpackAlignment);let wn=vt.getParameter(j.UNPACK_ROW_LENGTH),we=vt.getParameter(j.UNPACK_IMAGE_HEIGHT),Qn=vt.getParameter(j.UNPACK_SKIP_PIXELS),nn=vt.getParameter(j.UNPACK_SKIP_ROWS),Fr=vt.getParameter(j.UNPACK_SKIP_IMAGES);vt.pixelStorei(j.UNPACK_ROW_LENGTH,Ue.width),vt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ue.height),vt.pixelStorei(j.UNPACK_SKIP_PIXELS,Xt),vt.pixelStorei(j.UNPACK_SKIP_ROWS,Qt),vt.pixelStorei(j.UNPACK_SKIP_IMAGES,ge);let Ci=E.isDataArrayTexture||E.isData3DTexture,Xn=q.isDataArrayTexture||q.isData3DTexture;if(E.isDepthTexture){let _e=$t.get(E),hn=$t.get(q),Vn=$t.get(_e.__renderTarget),Ve=$t.get(hn.__renderTarget);vt.bindFramebuffer(j.READ_FRAMEBUFFER,Vn.__webglFramebuffer),vt.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let rn=0;rn<Pt;rn++)Ci&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,$t.get(E).__webglTexture,et,ge+rn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,$t.get(q).__webglTexture,St,Ye+rn)),j.blitFramebuffer(Xt,Qt,Xt+kt,Qt+wt,zt,de,zt+kt,de+wt,j.DEPTH_BUFFER_BIT,j.NEAREST);vt.bindFramebuffer(j.READ_FRAMEBUFFER,null),vt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(et!==0||E.isRenderTargetTexture||$t.has(E)){let _e=$t.get(E),hn=$t.get(q);vt.bindFramebuffer(j.READ_FRAMEBUFFER,F),vt.bindFramebuffer(j.DRAW_FRAMEBUFFER,W);for(let Vn=0;Vn<Pt;Vn++)Ci?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,_e.__webglTexture,et,ge+Vn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,_e.__webglTexture,et),Xn?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,hn.__webglTexture,St,Ye+Vn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,hn.__webglTexture,St),et!==0?j.blitFramebuffer(Xt,Qt,Xt+kt,Qt+wt,zt,de,zt+kt,de+wt,j.COLOR_BUFFER_BIT,j.NEAREST):Xn?j.copyTexSubImage3D(Vt,St,zt,de,Ye+Vn,Xt,Qt,kt,wt):j.copyTexSubImage2D(Vt,St,zt,de,Xt,Qt,kt,wt);vt.bindFramebuffer(j.READ_FRAMEBUFFER,null),vt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Xn?E.isDataTexture||E.isData3DTexture?j.texSubImage3D(Vt,St,zt,de,Ye,kt,wt,Pt,Ie,$e,Ue.data):q.isCompressedArrayTexture?j.compressedTexSubImage3D(Vt,St,zt,de,Ye,Ue.width,Ue.height,Pt,Ie,Ue.data):j.texSubImage3D(Vt,St,zt,de,Ye,kt,wt,Pt,Ie,$e,Ue):E.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,St,zt,de,kt,wt,Ie,$e,Ue.data):E.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,St,zt,de,Ue.width,Ue.height,Ie,Ue.data):j.texSubImage2D(j.TEXTURE_2D,St,zt,de,kt,wt,Ie,$e,Ue);vt.pixelStorei(j.UNPACK_ROW_LENGTH,wn),vt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,we),vt.pixelStorei(j.UNPACK_SKIP_PIXELS,Qn),vt.pixelStorei(j.UNPACK_SKIP_ROWS,nn),vt.pixelStorei(j.UNPACK_SKIP_IMAGES,Fr),St===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&j.generateMipmap(Vt),vt.unbindTexture()},this.initRenderTarget=function(E){$t.get(E).__webglFramebuffer===void 0&&Jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Jt.setTextureCube(E,0):E.isData3DTexture?Jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Jt.setTexture2DArray(E,0):Jt.setTexture2D(E,0),vt.unbindTexture()},this.resetState=function(){O=0,k=0,nt=null,vt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=ye._getUnpackColorSpace()}};var be=(r,t,e)=>new $(r,t,e),c_=Math.PI*2,Be=(r,t,e)=>r+(t-r)*e,ln=(r,t,e)=>Math.min(e,Math.max(t,r)),ss=r=>r*r*(3-2*r),Bl=(r,t)=>Math.atan2(Math.sin(t-r),Math.cos(t-r)),Xs=.34,Vh={frente:[[0,.53,.09],[0,.27,.1],[0,.5,.07]],nuca:[[0,.55,-.12],[0,.29,-.1],[0,.53,-.09]],solapa:[[0,.535,.128],[0,.275,.135],[0,.505,.1]],pico:[[0,.17,.186],[0,.07,.262],[0,.16,.1]],hombroL:[[-.25,.5,-.03],[-.31,.19,-.06],[-.24,.5,-.03]],cuelloL:[[-.215,.5,.022],[-.25,.205,.03],[-.2,.495,.01]],baseL:[[-.33,0,.05],[-.46,0,.03],[-.17,-.04,-.01]],proa:[[0,0,.215],[0,0,.3],[0,-.1,.07]],popa:[[0,0,-.2],[0,0,-.3],[0,-.1,-.08]],manoL:[[-.47,.27,.13],[-.56,.012,.17],[-.8,.43,-.1]],codoL:[[-.27,.24,.06],[-.37,.03,.11],[-.27,.17,-.05]]},bo={cima:[0,.4,-.08],sienL:[-.215,.155,-.03],barba:[0,-.03,.085],nariz:[0,.2,.105],atras:[0,.1,-.2],puntaA:[-.045,.335,-.05],puntaB:[.05,.315,-.045],punta:[.1,.45,.05]},Pf=[.8,.755,.655],Lf=[.5,.035,.022],h_=[["cima","sienL","nariz",0,[1,1,1],1],["sienL","barba","nariz",0,[1,.88,1],1],["cima","atras","sienL",0],["sienL","atras","barba",0,[.9,.6,.6]],["frente","hombroL","baseL",0,[.5,.8,1]],["frente","baseL","proa",0,[.55,1,1]],["nuca","baseL","hombroL",0],["nuca","popa","baseL",0],["frente","nuca","hombroL",1,[.4,.5,.6]],["solapa","cuelloL","pico",1,[.5,.8,1]],["hombroL","manoL","codoL",0,[.8,1,.9]]],zh=r=>r.endsWith("L")?r.slice(0,-1)+"R":r,Ol=[...h_.flatMap(([r,t,e,n,i=[1,1,1],s=0])=>[[r,t,e,n,i,s],[zh(r),zh(e),zh(t),n,[i[0],i[2],i[1]],s]]),["puntaA","puntaB","punta",1,[.8,.8,1],0]],Nf=[...new Set(Ol.flatMap(r=>r.slice(0,3)))];function Ff({TONO:r,SOMBRA:t,uniformes:e,mancha:n}){let i=Ol.length*3,s=Object.fromEntries(Nf.map(x=>[x,be(0,0,0)])),o={},a=new ni;for(let x of Nf){let _=x.endsWith("R")?x.slice(0,-1)+"L":x,I=Vh[_]?.[0]||[bo[_][0],bo[_][1]+.5,bo[_][2]+.05];o[x]=be(x===_?I[0]:-I[0],I[1],I[2])}let l=(x,_,I)=>a.setAttribute(x,new gn(new Float32Array(_),I)),c={h:[],b:[],q:[],a:[],d:[]};for(let[x,_,I,S,R,A]of Ol){let v=[x,_,I].map(d=>o[d]),C=be(0,0,0).crossVectors(v[1].clone().sub(v[0]),v[2].clone().sub(v[0])).length();v.forEach((d,U)=>{c.h.push(d.x,d.y,d.z),c.a.push(...S?Lf:Pf),c.d.push(...S?Pf:Lf),c.q.push(R[U],A),c.b.push(...[0,1,2].map(X=>X===U?C/v[(U+1)%3].distanceTo(v[(U+2)%3]):0))})}let h=new gn(new Float32Array(i*3),3);h.setUsage(Er),a.setAttribute("position",h),l("hoja",c.h,3),l("fuera",c.a,3),l("dentro",c.d,3),l("doblez",c.b,3),l("marca",c.q,2);let f={...e,vr:{value:new Pe},vg:{value:new Pe},vb:{value:new Pe},mirada:{value:new $}},u=new je(a,new vn({side:In,uniforms:f,vertexShader:"attribute vec3 hoja, fuera, dentro, doblez; attribute vec2 marca; varying vec3 w, h, a1, b1, d; varying vec2 m; void main(){ w = position; h = hoja; a1 = fuera; b1 = dentro; d = doblez; m = marca; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 w, h, a1, b1, d; varying vec2 m; uniform vec4 vr, vg, vb; uniform vec3 mirada, aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], conSol; ${r} ${t}
    float az(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); } float ru(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(az(i), az(i + vec3(1,0,0)), f.x), mix(az(i + vec3(0,1,0)), az(i + vec3(1,1,0)), f.x), f.y), mix(mix(az(i + vec3(0,0,1)), az(i + vec3(1,0,1)), f.x), mix(az(i + vec3(0,1,1)), az(i + vec3(1,1,1)), f.x), f.y), f.z); }
    vec3 cielo(vec3 N){ vec4 q = vec4(1., N); return max(vec3(dot(vr, q), dot(vg, q), dot(vb, q)), 0.); }
    vec3 lamparas(vec3 N){ vec3 e = vec3(0.); for (int i = 0; i < 3; i++) { vec3 l = focos[i] - w; float l2 = dot(l, l); l /= sqrt(l2); e += kLam * vec3(1., .74, .5) * min(6., fuerza[i] / l2) * smoothstep(.3, .75, l.y) * max(0., (dot(N, l) + .12) / 1.12); } return e; }
    void main(){
      // Cada cara es plana: la direcci\xF3n sale de la propia superficie.
      vec3 N = normalize(cross(dFdx(w), dFdy(w))); if (dot(N, cameraPosition - w) < 0.) N = -N;
      vec3 a = gl_FrontFacing ? a1 : b1; float g = ru(h * 60.) * .5 + ru(h * 170.) * .5, fibra = smoothstep(.80, .97, ru(vec3(h.x * 14. + h.y * 60., h.y * 9. - h.x * 40., h.z * 50.)));
      a *= .93 + .10 * g + .05 * fibra; a = mix(a, a * 1.12 + .02, smoothstep(.012, .002, min(d.x, min(d.y, d.z))) * .8);
      N = normalize(N + (vec3(ru(h * 40.), ru(h * 40. + 9.), ru(h * 40. + 17.)) - .5) * .10);
      float sol = 0.; if (conSol > 0.) { vec3 s = (aSol * vec4(w, 1.)).xyz * .5 + .5; sol = tapa(fija, s, .012) * mix(.25, 1., tapa(viva, s, .0045)); }
      // El papel es delgado: parte de la luz lo atraviesa y sale m\xE1s c\xE1lida.
      vec3 x = ((cielo(N) + lamparas(N) + kSol * sol * max(0., (dot(N, aLuz) + .12) / 1.12)) * m.x + (cielo(-N) + lamparas(-N) + kSol * sol * max(0., (dot(-N, aLuz) + .2) / 1.2)) * .22 * vec3(1., .86, .66)) * a;
      if (m.y > .5 && gl_FrontFacing) {
        vec2 p = vec2(abs(h.x - mirada.x) - .085, h.y - mirada.y - .665); float r = .030, aa = fwidth(h.y) + .0015, c = mirada.z;
        float abierto = smoothstep(r + aa, r - aa, length(p / vec2(.72, max(.12, 1. - c)))), arco = smoothstep(r * .20 + aa, r * .20 - aa, abs(p.y + r * .55 - p.x * p.x / r * .9)) * smoothstep(r * 1.05 + aa, r * 1.05 - aa, abs(p.x));
        x = mix(x, x * .015, mix(abierto, arco, smoothstep(.75, .95, c)) * .97);
      }
      gl_FragColor = vec4(tono(x / 3.14159), 1.); }`}));u.frustumCulled=!1;let p=new je(a,new vn({side:In,vertexShader:"void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"void main(){ gl_FragColor = vec4(1.); }"}));p.frustumCulled=!1;let m=new je(new Zn(1,1).rotateX(-Math.PI/2),new Mi({map:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.renderOrder=1;let y=new di;y.add(u,m),y.visible=p.visible=!1;function g(){let x=0;for(let _ of Ol)for(let I=0;I<3;I++){let S=s[_[I]];h.setXYZ(x++,S.x,S.y,S.z)}h.needsUpdate=!0}return{todo:y,eco:p,pisada:m,donde:s,doblar:g,luz:f,mirada:f.mirada.value}}function Df(r,t,e,{quieto:n=!1,azar:i=Math.random}={}){let s=(B,P)=>Be(B,P,i()),o=B=>B[Math.floor(i()*B.length)],l=Xs*.45,c=-2.35,h=.09,f=53,u=36,p=-1.15,m=(B,P)=>[Math.round((B-c)/h),Math.round((P-p)/h)],y=(B,P)=>[c+B*h,p+P*h],g=[],x=0,_=0,I=0,S=()=>[...t.ocupado,...g.filter(B=>B.y<.25).map(B=>[B.x,B.z,B.h*.43])],R=(B,P,H,G)=>B>c&&B<2.4&&P>p&&P<1.95&&H.every(Y=>Y.length===4?Math.abs(B-Y[0])>Y[2]+G||Math.abs(P-Y[1])>Y[3]+G:Math.hypot(B-Y[0],P-Y[1])>Y[2]+G);function A(B,P,H,G){let Y=S(),it=.11*.85,[rt,Tt]=m(B,P),[Ft,Ht]=m(H,G),Kt=(ue,ve)=>ve*f+ue;if(rt<0||Tt<0||rt>=f||Tt>=u||Ft<0||Ht<0||Ft>=f||Ht>=u)return null;let qt=new Float32Array(f*u).fill(1/0),he=new Int32Array(f*u).fill(-1),Re=[[0,rt,Tt]];for(qt[Kt(rt,Tt)]=0;Re.length;){let ue=0;for(let me=1;me<Re.length;me++)Re[me][0]<Re[ue][0]&&(ue=me);let[,ve,dn]=Re.splice(ue,1)[0];if(ve===Ft&&dn===Ht)break;for(let me=-1;me<2;me++)for(let Yt=-1;Yt<2;Yt++){let oe=ve+me,Ze=dn+Yt;if(!me&&!Yt||oe<0||Ze<0||oe>=f||Ze>=u)continue;let[qn,zn]=y(oe,Ze);if(!R(qn,zn,Y,it)||me&&Yt&&(!R(qn-me*h,zn,Y,it)||!R(qn,zn-Yt*h,Y,it)))continue;let Ti=qt[Kt(ve,dn)]+Math.hypot(me,Yt);Ti<qt[Kt(oe,Ze)]-1e-4&&(qt[Kt(oe,Ze)]=Ti,he[Kt(oe,Ze)]=Kt(ve,dn),Re.push([Ti+Math.hypot(oe-Ft,Ze-Ht),oe,Ze]))}}if(he[Kt(Ft,Ht)]<0)return null;let tn=[[H,G]];for(let ue=he[Kt(Ft,Ht)];ue>=0&&ue!==Kt(rt,Tt);ue=he[ue])tn.push(y(ue%f,Math.floor(ue/f)));tn.push([B,P]),tn.reverse();let Sn=(ue,ve)=>{if(!t.tramo(be(ue[0],0,ue[1]),be(ve[0],0,ve[1])))return!1;let dn=Math.ceil(Math.hypot(ve[0]-ue[0],ve[1]-ue[1])/.04);for(let me=1;me<=dn;me++)if(!R(Be(ue[0],ve[0],me/dn),Be(ue[1],ve[1],me/dn),Y,it))return!1;return!0},en=[tn[0]];for(let ue=0;ue<tn.length-1;){let ve=tn.length-1;for(;ve>ue+1&&!Sn(tn[ue],tn[ve]);)ve--;en.push(tn[ve]),ue=ve}return en}let v={duerme:0,vuela:0,agacha:0,inclina:0,cae:0,manoL:0,manoR:0,mx:0,my:0,ladea:0},C={duerme:[3.6,.82],vuela:[9,.8],agacha:[13,.62],inclina:[7.5,.72],cae:[8,.78],manoL:[14,.5],manoR:[14,.5],mx:[8.5,.85],my:[8.5,.85],ladea:[7,.62]},d={R:.15,c:be(0,0,0),p:be(0,0,0),rumbo:0,omega:0,v:0,meta:0,fase:0,anda:0,alza:0,va:0,chata:0,vchata:0,plan:null,pausa:4,mira:null,quiere:{...v},esta:{...v},va_:{...v},guia:null,brisa:0,atento:0,aletea:0,pest:0,parpadeo:2,cierra:0,rabo:be(0,0,0),vrabo:be(0,0,0),antes:be(0,0,0),cambia:0,nuevo:!0,hizo:"",suelo:0,fis:null,sube:null,sobre:null,empuja:null,interes:null,decide:null,alerta:!1,golpes:0,centro:be(0,l,0),gq:new an},U=t.cuerpo,X=()=>d.p.y<.05,J=(B,P,H)=>g.every(G=>Math.abs(G.y-H)>.34||Math.hypot(G.x-B,G.z-P)>G.h*.43+.11),D=(B,P,H)=>[[0,0],[.07,0],[-.07,0],[0,.07],[0,-.07]].every(([G,Y])=>Math.abs(t.alto(B+G,H+.12,P+Y)-H)<.03),F=B=>{let P=0;return H=>(P+=H)>=B},W=B=>()=>(B(),!0),O=B=>W(()=>{d.mira=B}),k=B=>W(()=>Object.assign(d.quiere,B)),nt=(B,P)=>{let H=Bl(d.rumbo,B);return d.omega=Be(d.omega,ln(H*7,-4.5,4.5),1-Math.exp(-P*10)),d.rumbo+=d.omega*P,Math.abs(H)},Z=B=>{let P=0;return H=>{let G=B();return P+=H,d.fase+=H*1.5,d.anda=Be(d.anda,.55,1-Math.exp(-H*8)),!G||nt(Math.atan2(G.x-d.p.x,G.z-d.p.z),H)<.1||P>2}},lt=(B,P,H=.26)=>{let G=null,Y=1,it=0;return rt=>{if(!G&&(G=d.p.y>.05?[[d.p.x,d.p.z],[B,P]]:A(d.p.x,d.p.z,B,P),!G))return"no";it+=rt;let[Tt,Ft]=G[Y],Ht=Tt-d.p.x,Kt=Ft-d.p.z,qt=Math.hypot(Ht,Kt),he=Y===G.length-1;if(qt<(he?.03:.035))return he?!0:(Y++,!1);if(it>14)return"no";let Re=nt(Math.atan2(Ht,Kt),rt);return d.guia=be(Tt,d.p.y+.12,Ft),d.meta=H*ln(1.2-Re,.05,1)*(he?ln(qt/.14,.3,1):1),!1}},_t=(B=1.2)=>{let P=1;return()=>d.alza>.002||d.va>0?!1:P-- >0?(d.va=B,d.vchata+=3,!1):!0};function mt(B,P,H){let G=d.p.clone(),Y=be(B,P,H),it=Math.max(G.y,Y.y);for(let rt of[.35,.55,.8,1.05,1.3]){let Tt=G.clone().lerp(Y,.22).setY(it+rt),Ft=G.clone().lerp(Y,.72).setY(Be(it+rt,Y.y,.35)),Ht=new xs([G,Tt,Ft,Y],!1,"catmullrom",.5),Kt=Ht.getPoints(18).map(qt=>qt.setY(qt.y+.15));if(Kt.every((qt,he)=>!he||t.pasa(Kt[he-1],qt)&&t.tramo(Ht.getPoint((he-1)/18),Ht.getPoint(he/18),.11+.15*Math.sin(Math.PI*(he-1)/17)))&&Kt.every((qt,he)=>he<2||he>16||g.every(Re=>Math.hypot(Re.x-qt.x,Re.y+Re.h*.5-qt.y,Re.z-qt.z)>Re.h*.5+.13)))return Ht}return null}let ee=(B,P,H)=>{let G=null,Y=0,it=1;return rt=>{if(!G){if(G=mt(B,P,H),!G)return"no";it=G.getLength(),d.vchata+=2,d.sobre=null}let Tt=Be(.16,.62,ss(ln(Math.sin(Math.PI*Math.min(1,Y*1.02))*1.6,0,1)));Y=Math.min(1,Y+Tt*rt/it),d.p.copy(G.getPointAt(Y));let Ft=G.getTangentAt(Math.min(.97,Math.max(.02,Y))),Ht=Bl(d.rumbo,Math.atan2(Ft.x,Ft.z)),Kt=ss(ln(Math.min(Y*6,(1-Y)*5),0,1));Math.hypot(Ft.x,Ft.z)>.2&&Y<.9&&(d.rumbo+=ln(Ht*3,-2.4,2.4)*rt);let qt=ss(ln((Y-.8)/.14,0,1));return Object.assign(d.quiere,{vuela:Kt*(1-qt*.6),cae:Be(Kt*ln(.75-Ft.y*.9,.18,1.25),-.22,qt),inclina:ln(-Ht*.55,-.45,.45)*Kt*(1-qt),manoL:qt*.7,manoR:qt*.7,agacha:0}),d.aletea=Be(d.aletea,Math.max(Kt*ln(Ft.y*1.8,.05,1),qt*.35),1-Math.exp(-rt*6)),Y<1?!1:(d.p.y=P,d.aletea=0,d.vchata-=1.9,Object.assign(d.quiere,{vuela:0,cae:0,inclina:0,manoL:0,manoR:0}),!0)}},ct=(B,P,H=.7)=>{let G=0;return Y=>{let it=ss(Math.min(1,G/H));G+=Y;let rt=ss(Math.min(1,G/H));return d.p.x+=B*(rt-it),d.p.z+=P*(rt-it),d.fase+=Y*2.2,d.anda=Be(d.anda,G<H?.5:0,1-Math.exp(-Y*10)),G>=H}},Ct=()=>{let B=0;return P=>(B+=P,d.quiere.manoR=B<1.7?.75+Math.sin(B*9)*.25:0,B>2)},Dt=()=>[k({cae:.42}),F(1),k({cae:0}),F(.7)],Ot=()=>t.camara.position,bt=(B=0)=>()=>{let P=Ot(),H=Math.atan2(P.x-d.p.x,P.z-d.p.z)+B;return{x:d.p.x+Math.sin(H),z:d.p.z+Math.cos(H)}},ie=()=>[O(null),k({duerme:1}),F(s(18,34)),k({duerme:0}),F(1.4),k({ladea:.25}),F(.7),k({ladea:0})],ke=()=>{let B=S();for(let P=0;P<40;P++){let H=s(-1.7,1.5),G=s(-.7,1.2),Y=Math.hypot(H-d.p.x,G-d.p.z);if(R(H,G,B,.11*1.1)&&Y>.4&&(Y<1.5||d.nuevo||!X()))return[H,G]}return null},Nt=(B,P,H)=>[O(()=>be(B,P+.3,H)),F(.7),Z(()=>({x:B,z:H})),k({agacha:.9,manoL:-.25,manoR:-.25}),F(.42),O(null),k({agacha:0,manoL:.5,manoR:.5}),ee(B,P,H),k({agacha:.45}),F(.16),k({agacha:0}),F(.6)];function ce([B,P,H=0],G){return!t.tramo(be(B,H,P),be(B,H,P))||!J(B,P,H)||!D(B,P,H)?null:Math.hypot(B-d.p.x,P-d.p.z,H-d.p.y)<.08?[]:!H&&X()&&Math.hypot(B-d.p.x,P-d.p.z)<1.7&&A(d.p.x,d.p.z,B,P)?[O(null),lt(B,P,G)]:mt(B,H,P)?Nt(B,H,P):null}function Ee(){let B=[...Array.from({length:8},ke).filter(Boolean).map(([P,H])=>[P,H,0]),...[...t.sitios.mesa,...t.sitios.ventana].sort(()=>i()-.5)];for(let[P,H,G]of B)if(J(P,H,G)&&(!G||D(P,H,G))&&mt(P,G,H))return Nt(P,G,H);return[_t(2),F(1)]}function re(B,P=1.25){let H=S(),G=[];for(let Y of g)if(Y.y<.2&&!Y.preso&&B(Y))for(let it=0;it<8;it++){let rt=it*c_/8,Tt=Y.h*.43+.11*P,Ft=Y.x+Math.sin(rt)*Tt,Ht=Y.z+Math.cos(rt)*Tt;R(Ft,Ht,We(H,Y),.11*.8)&&G.push([Y,Ft,Ht,Math.hypot(Ft-d.p.x,Ht-d.p.z)*.4+i()+(Math.cos(rt)>-.3?1.2:0),rt])}return G.sort((Y,it)=>Y[3]-it[3])}let We=(B,P)=>B.filter(H=>Math.hypot(H[0]-P.x,H[1]-P.z)>.01),Le=()=>{let B=0;return P=>(B+=P,d.quiere.ladea=Math.sin(B*19)*.5*Math.max(0,1-B/.8),B>.8)},qe=B=>{for(let P of[...B].sort(()=>i()-.5)){let H=ce(P);if(H)return H}return null},le,cn=!1,Xe,Oe={pintura(){let B=qe([[-.31,-.28],[-.57,-.35],[-.1,-.54]]),P=()=>be(-.36,.12,-.55),H=()=>be(-.55,.15,-.62);return B&&[...B,Z(P),O(P),k({agacha:.48,manoL:.45}),F(1.6),O(H),j(),k({agacha:0,manoL:0}),F(.8),O(null)]},libros(){let B=qe([[1.07,-.35,.745],[1.22,-.27,.745],[1.28,-.49,.745]]),P=()=>be(1.45,.88,-.07);return B&&[...B,Z(P),O(P),k({cae:.32}),F(2),k({cae:0}),O(()=>be(.85,.95,0)),j(),F(1),O(null)]},flexo(){let B=qe([[-1.04,.48,.745],[-1.16,.4,.745],[-1.38,.45,.745]]),P=()=>be(-1.23,1.26,-.19);return B&&[...B,Z(P),O(P),F(.8),k({manoR:.8,ladea:-.25}),F(1.8),k({manoR:0,ladea:0}),O(()=>be(-1.34,.82,.7)),F(2),O(null)]},pasea(){let B=ke(),P=B&&ce(B);return P&&[...P,Z(bt(s(-.9,.9))),F(.4),k({ladea:s(-.3,.3)}),F(1.6),k({ladea:0})]},ventana(){let B=qe(t.sitios.ventana);return B&&[...B,Z(()=>({x:d.p.x-1,z:d.p.z+.55})),O(()=>be(d.p.x-3,d.p.y+.5,d.p.z-.6)),W(()=>{d.brisa=1}),F(s(6,10)),k({ladea:-.3}),F(2.5),k({ladea:0}),W(()=>{d.brisa=0}),O(null)]},afiches(){let B=qe(t.sitios.vista);if(!B)return null;let P=[[-.55,1.95],[-.1,2.3],[.5,2.05],[-.15,1.95]].sort(()=>i()-.5).slice(0,2);return[...B,...P.flatMap(([H,G])=>[Z(()=>({x:d.p.x+Math.sign(H-d.p.x)*1,z:d.p.z+.12})),O(()=>be(H,G,-2.45)),F(1.5),k({ladea:s(.2,.35)*(i()<.5?-1:1)}),F(s(2.4,4)),k({ladea:0})]),O(null),Z(bt(s(-.5,.5)))]},duerme(){let B=Xe&&i()<.65&&ce(Xe)||qe(t.sitios.mesa);return B&&[...B,W(()=>{Xe=[d.p.x,d.p.z,d.p.y]}),Z(bt(s(-.5,.3))),F(.8),...ie()]},papeles(){let B=qe(t.sitios.papeles);return B&&[...B,Z(bt(.25)),O("yo"),F(.9),O(null),k({duerme:1}),F(s(5,8)),k({duerme:0,manoL:1,manoR:1}),O("yo"),F(.12),_t(1.7),F(.9),k({manoL:0,manoR:0,ladea:.25}),F(1.3),k({ladea:0}),O(null)]},asoma(){let B=S(),P=[],H=Ot();for(let G of g)if(G.y<.2&&G.h>.22&&!G.preso)for(let Y of[-1,1]){let it=Math.hypot(G.x-H.x,G.z-H.z),rt=(G.x-H.x)/it,Tt=(G.z-H.z)/it,Ft=G.h*.43+.11*1.02,Ht=G.x+rt*Ft*.95-Tt*Y*Ft*.3,Kt=G.z+Tt*Ft*.95+rt*Y*Ft*.3,qt=-Tt*Y,he=rt*Y;R(Ht,Kt,We(B,G),.11*.8)&&P.push({s:[Ht,Kt,0],lado:Math.sign(qt),dx:qt*G.h*.2,dz:he*G.h*.2})}for(let[G,Y,it]of t.sitios.escondite)P.push({s:[G,Y,it],lado:it?Math.sign(G):0,dx:it?Math.sign(G)*.07:0,dz:0});for(let G of P.sort(()=>i()-.5)){let Y=ce(G.s);if(!Y)continue;let it=G.lado>0?"manoR":"manoL",rt=()=>G.lado?[ct(G.dx,G.dz),k({inclina:-.26*G.lado,agacha:0,ladea:.16*G.lado,[it]:.45})]:[k({agacha:0})],Tt=()=>G.lado?[k({inclina:.06*G.lado,agacha:.55,ladea:0,[it]:0}),ct(-G.dx,-G.dz,.32)]:[k({agacha:1})];return[...Y,Z(bt()),...G.lado?[k({agacha:.55})]:Tt(),F(1.5),O("yo"),...rt(),F(1.9),...Tt(),F(1.1),...rt(),F(2.4),k({inclina:0,agacha:0,ladea:0,[it]:0}),F(.6),...i()<.5?[Ct()]:[],O(null),F(.4)]}return null},daruma(B){for(let[P,H,G]of re(Y=>Y.h<.3&&(!B||Y.d===B)).slice(0,4)){let Y=ce([H,G,0]);if(!Y)continue;let it=P.d.b.position,rt=0,Tt=null;return[...Y,Z(()=>it),O(()=>it),F(.8),...Dt(),()=>{let Ft=Math.max(0,Math.hypot(it.x-d.p.x,it.z-d.p.z)-P.h*.43-.0825);return Tt=ct(Math.sin(d.rumbo)*Ft,Math.cos(d.rumbo)*Ft,.5),!0},Ft=>Tt(Ft),k({cae:.62,manoL:.35,manoR:.35}),F(.24),W(()=>{let Ft=it.x-d.p.x,Ht=it.z-d.p.z,Kt=Math.hypot(Ft,Ht)||1;Kt<P.h*.43+.11*2.4&&t.toque(P.d,Ft/Kt,Ht/Kt)}),k({cae:-.08,manoL:0,manoR:0}),F(.45),Ft=>(rt+=Ft,d.quiere.cae=0,d.quiere.inclina=Math.sin(rt*6)*.2*Math.exp(-rt*.7),rt>2.8),k({inclina:0}),F(.6),O(null)]}return null},empuja(B){let P=S();for(let[H,G,Y,,it]of re(rt=>rt.h<.2&&rt.y<.05&&rt.v<.05&&(!B||rt.d===B)).slice(0,10)){let rt=H.d.b.position,Tt=H.d.corrido?.p,Ft=-Math.sin(it),Ht=-Math.cos(it),Kt=s(.09,.16);if(Tt){let en=Tt.x-rt.x,ue=Tt.z-rt.z,ve=Math.hypot(en,ue);if(ve>.03){if((en*Ft+ue*Ht)/ve<.6)continue;Kt=Math.min(ve,.25),Ft=en/ve,Ht=ue/ve}}if(!R(H.x+Ft*(Kt+.05),H.z+Ht*(Kt+.05),We(P,H),H.h*.43+.02))continue;let qt=ce([G,Y,0]);if(!qt)continue;let he=0,Re,tn,Sn=en=>{he||(Re=rt.x,tn=rt.z,t.corre(H.d)),d.empuja=H.d,H.d.b.wakeUp(),he+=en;let ue=(rt.x-Re)*Ft+(rt.z-tn)*Ht,ve=.13*ss(Math.min(1,he*2)),dn=rt.x-d.p.x,me=rt.z-d.p.z,Yt=dn*Ht-me*Ft;return d.p.x+=(Ft*ve+Ht*ln(Yt*3,-.06,.06))*en,d.p.z+=(Ht*ve-Ft*ln(Yt*3,-.06,.06))*en,nt(Math.atan2(Ft,Ht),en),d.fase+=ve*en/.1,d.anda=Be(d.anda,.9,1-Math.exp(-en*8)),ue<Kt&&he<4&&Math.hypot(dn,me)<H.h*.43+.11*3?!1:(d.empuja=null,Tt&&t.corre(H.d,!0),!0)};return[...qt,Z(()=>rt),O(()=>rt),F(.8),k({agacha:.3,cae:.26,manoL:.35,manoR:.35}),F(.35),Sn,k({agacha:0,cae:-.08,manoL:0,manoR:0}),F(.3),k({cae:0}),F(.8),k({ladea:s(.2,.3)*o([-1,1])}),F(1.3),k({ladea:0}),O(null)]}return null},monta(B){for(let P of g.filter(H=>H.h>.25&&H.y<1.5&&!H.preso&&H.v<.05&&(!B||H.d===B)&&t.cima(H.d).uy>.96).sort(()=>i()-.5).slice(0,4)){let H=t.cima(P.d);if(mt(H.x,H.y,H.z))return[...Nt(H.x,H.y,H.z).slice(0,-3),W(()=>{d.sobre=P.d,t.toque(P.d,Math.sin(d.rumbo)*.5,Math.cos(d.rumbo)*.5)}),k({agacha:.5,manoL:.8,manoR:.8}),F(.7),k({agacha:0,manoL:0,manoR:0}),F(.6),Z(bt(s(-.4,.4))),O(()=>be(P.d.b.position.x,P.d.b.position.y-.3,P.d.b.position.z+.3)),F(1.6),O("yo"),F(1.2),...i()<.5?[Ct()]:[],O(null),F(s(5,9))]}return null},banco(){let B=ce([.545,1.05,.491]);return B&&[...B,Z(()=>({x:.1,z:1.28})),O(()=>be(.1,.01,1.28)),k({cae:.28,ladea:.17}),F(2),k({cae:0,ladea:0}),O(null),F(.5)]},saluda:()=>[O("yo"),Z(bt()),F(.7),Ct(),F(1),O(null)]};function bn(){if(cn){cn=!1,d.plan=Oe.saluda(),d.hizo="saluda";return}if(le){let G=le;if(le=null,G()){d.plan=[Z(G),O(G),j(),k({manoL:.65}),F(1.2),k({manoL:0}),O(null)];return}}let B=new Date().getHours(),P=B>=22||B<6,H=[["pintura",1],["libros",1],["flexo",1],["ventana",2.4],["afiches",2],["asoma",2],["duerme",P?4:1.4],["daruma",1.5],["empuja",1.5],["monta",1.7],["papeles",1.3],["banco",1],["pasea",1.2],["saluda",.6]].filter(([G])=>G!==d.hizo).map(([G,Y])=>[G,i()**(1/Y)]).sort((G,Y)=>Y[1]-G[1]);if(d.interes){let G=d.interes;d.interes=null;let Y=o(["daruma","empuja"]),it=Oe[Y](G)||Oe.daruma(G);if(it){d.plan=it,d.hizo=Y;return}}for(let[G]of H){let Y=Oe[G]();if(Y?.length){d.plan=Y,d.hizo=G;return}}d.pausa=s(3,6)}function Cn(B,P,H){if(d.quiere.vuela||d.fis||d.sube)return;let G=d.esta.duerme>.5;if(Object.assign(d.quiere,v),d.aletea=d.brisa=0,G){d.plan=[O("yo"),F(1.1),j(),...Oe.saluda()],d.pausa=6;return}let Y=[...t.sitios.ventana,...t.sitios.mesa,...t.sitios.vista].filter(([Tt,Ft,Ht])=>Math.hypot(Tt-d.p.x,Ft-d.p.z,Ht-d.p.y)>.7),it=H&&qe(Y),rt=!it&&X()&&ke();d.plan=[O(H?"yo":()=>be(B,.1,P)),k({manoL:1,manoR:1}),_t(H?1.5:1),F(.3),k({manoL:0,manoR:0}),...it?it.slice(-9):rt?ce(rt,.45)||[]:[],Z(bt()),O("yo"),F(1.6),O(null)]}let j=()=>{let B=0;return P=>(B+=P,d.quiere.ladea=B<1?.3:0,B>1.3)},un=new an,Se=be(0,1,0),Ce=new an,vt=be(0,0,0);function ze(B,P){let H=U.b;d.fis||(d.sube||(d.centro.set(d.p.x,d.p.y+d.alza+l,d.p.z),d.gq.identity()),H.position.set(d.centro.x,d.centro.y,d.centro.z),H.quaternion.set(d.gq.x,d.gq.y,d.gq.z,d.gq.w),H.angularVelocity.setZero()),d.dormia=d.esta.duerme>.5,d.plan=d.sube=d.sobre=d.empuja=null,d.alza=d.va=d.brisa=d.meta=d.v=0,Object.assign(d.quiere,v),d.fis={modo:B,t:0,quieto:0,o:P,fuerza:0},U.soltar(B!=="empujado")}function $t(B,P,H,G,Y){if(n||d.nuevo||d.empuja===B||d.sobre===B||d.fis?.modo==="mano"||H<.05&&!d.fis)return;let it=P*Math.sqrt(Math.min(4,B.b.mass/U.b.mass)),rt=it>1.15||d.esta.vuela>.3;if(d.fis?.modo==="rueda"||d.fis&&!rt){d.fis.quieto=0;return}if(ze(rt?"rueda":"empujado",B),d.fis.fuerza=it,d.mira=()=>B.b.position,rt){let Tt=Math.min(3,it);d.golpes++,U.b.velocity.y+=Tt*.32,U.b.angularVelocity.x+=Y*Tt*3,U.b.angularVelocity.z-=G*Tt*3,d.vchata+=2}}function Jt({modo:B,o:P,fuerza:H}){let G=P?.b.position,Y=d.p.y>.05&&!D(d.p.x,d.p.z,d.p.y)||!J(d.p.x,d.p.z,d.p.y);if(P&&(d.interes=null),B==="planea")return[O("yo"),F(.5),...Y?Ee():[k({ladea:.28}),F(1.2),k({ladea:0}),...i()<.5?[Ct()]:[]],O(null)];if(B==="empujado")return[O(()=>G),F(.6),k({ladea:.25}),F(1),k({ladea:0}),...Y?Ee():i()<.4&&!P.fijo&&Oe.empuja(P)||[],O(null)];if(d.golpes>2){d.golpes=0;let it=qe([...t.sitios.ventana,...t.sitios.vista]);return[Le(),O("yo"),F(1),...it||Ee(),Z(bt()),O("yo"),F(2.5),O(null)]}return[Le(),F(.3),...G?[Z(()=>G),O(()=>G),F(.7)]:[],...Y?Ee():H>2?[O("yo"),k({manoL:1,manoR:1}),F(.35),_t(.9),F(.25),k({manoL:0,manoR:0}),F(.8)]:P&&Oe.empuja(P)||[k({ladea:.3}),F(1),k({ladea:0})],O(null)]}function N(){let B=d.fis;U.tomar(),d.fis=null,Ce.setFromAxisAngle(Se,d.rumbo),d.gq.multiply(Ce),vt.set(0,0,1).applyQuaternion(d.gq),Math.hypot(vt.x,vt.z)<.35&&vt.set(0,vt.y>0?-1:1,0).applyQuaternion(d.gq),d.rumbo=Math.atan2(vt.x,vt.z),d.gq.multiply(Ce.setFromAxisAngle(Se,d.rumbo).invert()),d.omega=0;let P=t.alto(d.centro.x,d.centro.y+.05,d.centro.z),H=d.centro.y-P>.24?d.centro.y-.1:P;d.sube={k:0,F:B,y:H,c:d.centro.clone(),q:d.gq.clone(),dura:d.gq.angleTo(un)>.3?.62:.16},d.quiere.agacha=d.sube.dura>.3?.6:0}function w(B){let P=d.fis,H=U.b,G=H.velocity,Y=H.angularVelocity,it=G.length();if(P.t+=B,!(H.position.y>-.5)||Math.abs(H.position.x)>3||Math.abs(H.position.z)>3)return U.tomar(),d.fis=null,ft();d.centro.set(H.position.x,H.position.y,H.position.z),d.gq.set(H.quaternion.x,H.quaternion.y,H.quaternion.z,H.quaternion.w),d.p.set(d.centro.x,d.centro.y-l,d.centro.z);let rt=d.quiere;if(P.modo==="empujado"){let Tt=Bl(d.rumbo,Math.atan2(G.x,G.z)),Ft=Math.min(.42,it*.7);rt.cae=-Math.cos(Tt)*Ft,rt.inclina=Math.sin(Tt)*Ft,rt.manoL=rt.manoR=Math.min(.8,it*2),d.fase+=it*B/.11,d.anda=Be(d.anda,it>.05?.9:0,1-Math.exp(-B*9)),P.quieto=it<.07?P.quieto+B:0,P.quieto>.3&&N();return}if(d.anda*=Math.exp(-B*9),P.modo==="mano"){vt.copy(Se).applyQuaternion(d.gq),Y.x-=vt.z*B*45,Y.z+=vt.x*B*45,Y.scale(Math.exp(-B*9),Y),d.mira="yo";let Tt=Math.sin(x*13)*.35+.55;rt.manoL=Tt,rt.manoR=1.1-Tt,d.fase+=B*3,d.anda=.5;return}if(P.modo==="planea"){G.y=Math.max(G.y,-.55),vt.copy(Se).applyQuaternion(d.gq),Y.x-=vt.z*B*40,Y.z+=vt.x*B*40,Y.scale(Math.exp(-B*7),Y),G.x=G.x*Math.exp(-B*1.5)+Math.cos(P.t*4)*.5*B,rt.vuela=.75,rt.cae=.12,rt.inclina=Math.sin(P.t*4)*.2,d.aletea=.12,P.quieto=Math.abs(G.y)<.06&&P.t>.12?P.quieto+B:0,P.quieto>.07&&(Object.assign(rt,{vuela:0,cae:0,inclina:0}),d.aletea=0,N(),d.vchata-=1.7);return}P.t>.5&&(Y.scale(Math.exp(-B*3),Y),G.x*=Math.exp(-B*2),G.z*=Math.exp(-B*2)),G.y=Math.max(G.y,-2.2),rt.manoL=rt.manoR=Math.min(1,it*.9),P.quieto=it<.2&&Y.length()<1.2?P.quieto+B:0,(P.quieto>.6||P.t>4)&&N()}function Q(B){let P=d.sube;P.k=Math.min(1,P.k+B/P.dura);let H=ss(P.k);d.gq.copy(P.q).slerp(un,H),d.p.set(P.c.x,P.y,P.c.z),d.centro.set(P.c.x,Be(P.c.y,P.y+l,H)+Math.sin(Math.PI*H)*(P.dura>.3?.035:0),P.c.z),!(P.k<1)&&(d.sube=null,d.quiere.agacha=0,P.dura>.3&&(d.vchata-=1.4),d.plan=Jt(P.F))}function gt(){let B=t.cima(d.sobre);if(!B)return ze("planea");let P=d.sobre.b,H=P.sleepState===2?0:P.velocity.length(),G=Math.hypot(B.ux,B.uz);d.p.set(B.x,B.y,B.z);let Y=g.some(Tt=>Tt.d===d.sobre&&Tt.preso);if(B.uy<(Y?.3:.8)||H>(Y?4:1.7)){let Tt=d.sobre;ze(H>1.7?"rueda":"planea",Tt),U.b.velocity.set(P.velocity.x*.7,Math.max(.6,P.velocity.y+.5),P.velocity.z*.7);return}let it=Math.sin(d.rumbo),rt=Math.cos(d.rumbo);G>.02||H>.1?(d.quiere.cae=(B.uz*rt+B.ux*it)*.9,d.quiere.inclina=-(B.ux*rt-B.uz*it)*.9,d.quiere.manoL=d.quiere.manoR=Math.min(1,G*5+H*.9),d.vaiven=!0):d.vaiven&&(d.vaiven=!1,Object.assign(d.quiere,{cae:0,inclina:0,manoL:0,manoR:0}))}function ut(B){d.fis?w(B):d.sube?Q(B):At(B);for(let P=0;P<2;P++){let H=B/2;d.vchata=(d.vchata-d.chata*260*H)*Math.exp(-11*H),d.chata=ln(d.chata+d.vchata*H,-.22,.16)}d.parpadeo-=B,d.parpadeo<0&&(d.pest=.17,d.parpadeo=s(2,6)),d.pest=Math.max(0,d.pest-B),d.golpes=Math.max(0,d.golpes-B/25),d.fis||U.seguir(d.p.x,d.p.y+(d.sube?d.centro.y-d.p.y:d.alza+l),d.p.z,d.nuevo?0:B),U.tapa(!d.sobre,d.esta.duerme<.5)}function At(B){let P=d.p.clone();d.meta=0,d.guia=null;let H=I&&!d.plan;if(d.plan){let it=d.plan[0](B);it==="no"?(d.plan=null,Object.assign(d.quiere,v),d.mira=null,d.brisa=d.aletea=0,d.pausa=1):it&&(d.plan.shift(),d.plan.length||(d.plan=null,d.pausa=le||cn?.3:s(8,18)))}else H?d.quiere.duerme=1:(d.quiere.duerme&&(d.quiere.duerme=0),(d.pausa-=B)<0&&bn());if(!d.plan&&!H&&!d.quiere.duerme){let it=null;for(let rt of g)rt.v>.12&&(!it||rt.v>it.v)&&(it=rt);if(it){d.atento=1.6;let rt=it.d.b.position;d.mira=()=>rt,d.pausa=Math.max(d.pausa,1.5)}else d.atento>0&&(d.atento-=B)<=0&&(d.mira=null)}let G=!1,Y=!1;for(let it of g){let rt=d.p.x-it.x,Tt=d.p.z-it.z,Ft=Math.hypot(rt,Tt)||1,Ht=Math.abs(it.y-d.p.y);if(it.preso)Ft<.55&&Ht<.6&&(G=!0);else if(it.v>.6&&Ht<.4){if(d.interes=it.d,Ft>it.h*.5+.55)continue;Y=!0;let Kt=it.d.b.velocity;d.decide!==it.d&&d.esta.duerme<.3&&!d.alza&&!d.sobre&&(Kt.x*rt+Kt.z*Tt)/Ft>.6&&(d.decide=it.d,i()<.35&&Cn(it.x,it.z,!1))}}if(Y||(d.decide=null),!d.plan&&G!==d.alerta&&!d.quiere.duerme&&!d.sobre&&(d.alerta=G,Object.assign(d.quiere,{agacha:G?.32:0,manoL:G?.3:0,manoR:G?.3:0})),d.interes&&!d.plan&&(d.pausa=Math.min(d.pausa,2.2)),!(d.sobre&&(gt(),d.fis))){if(d.v=Be(d.v,d.meta,1-Math.exp(-B*9)),d.v<.008&&(d.v=0),d.meta||(d.omega*=Math.exp(-B*10)),d.v&&!d.quiere.vuela){if(d.p.x+=Math.sin(d.rumbo)*d.v*B,d.p.z+=Math.cos(d.rumbo)*d.v*B,X()){for(let it of g)if(it.y<.25&&it.d!==d.empuja){let rt=d.p.x-it.x,Tt=d.p.z-it.z,Ft=Math.hypot(rt,Tt)||1,Ht=it.h*.43+.11*.8-Ft;Ht>0&&(d.p.x+=rt/Ft*Ht,d.p.z+=Tt/Ft*Ht)}}}else if(!d.v&&!d.quiere.vuela&&!d.sobre&&!d.empuja&&!d.alza)for(let it of g){let rt=d.p.x-it.x,Tt=d.p.z-it.z,Ft=Math.hypot(rt,Tt),Ht=it.h*.43+.11*.5-Ft;if(Ht<.002||Math.abs(it.y-d.p.y)>.2)continue;let Kt=Math.min(Ht,.16*B),qt=Ft>.01?rt/Ft:1,he=Ft>.01?Tt/Ft:0;d.p.y>.05&&!D(d.p.x+qt*.05,d.p.z+he*.05,d.p.y)||(d.p.x+=qt*Kt,d.p.z+=he*Kt,d.fase+=Kt/.06,d.anda=Math.max(d.anda,.45))}!d.sobre&&!d.p.equals(P)&&(!t.tramo(P,d.p)||P.y>.05&&P.y===d.p.y&&!d.quiere.vuela&&!D(d.p.x,d.p.z,d.p.y))&&(d.p.copy(P),d.v=d.meta=d.aletea=0,d.plan=d.empuja=d.mira=null,Object.assign(d.quiere,v),d.pausa=.4,d.p.y>.05&&!D(d.p.x,d.p.z,d.p.y)&&(d.plan=Ee())),d.fase+=d.v*B/.17,d.anda=Be(d.anda,d.v>.03?1:0,1-Math.exp(-B*8)),d.anda<.004&&(d.anda=0),(d.va||d.alza)&&(d.va-=7*B,d.alza+=d.va*B,d.alza<=0&&(d.vchata-=2,d.alza=d.va=0))}}let Et=new fi,ot=new an,ht=new Me,Mt=new Me,Bt=new an,z=be(0,0,0),at=be(0,0,0),dt=be(1,1,1);function xt(B){let P=d.mira==="yo"?Ot():d.mira?.()||d.guia,H=d.quiere,G=d.esta;if(P){let Yt=Bl(d.rumbo,Math.atan2(P.x-d.p.x,P.z-d.p.z)),oe=Math.hypot(P.x-d.p.x,P.z-d.p.z);H.mx=ln(Yt,-1.15,1.15),H.my=ln(Math.atan2(P.y-d.p.y-Xs*.68,oe),-.5,.6)}else H.mx=Math.sin(x*.23)*Math.sin(x*.11+2)*.5,H.my=Math.sin(x*.17+1)*.06;d.cambia=0;for(let Yt in G){if(d.nuevo){G[Yt]=H[Yt],d.va_[Yt]=0;continue}let[oe,Ze]=C[Yt],qn=B/3;for(let zn=0;zn<3;zn++)d.va_[Yt]+=(oe*oe*(H[Yt]-G[Yt])-2*Ze*oe*d.va_[Yt])*qn,G[Yt]+=d.va_[Yt]*qn;d.cambia=Math.max(d.cambia,Math.abs(d.va_[Yt]))}let Y=d.fase*Math.PI,it=d.anda,rt=ss(ln(G.duerme,0,1)),Tt=ln(G.vuela,0,1),Ft=ln(G.agacha,0,1)*(1-rt),Ht=Math.sin(x*Be(1.9,1.1,rt))*Be(.006,.02,rt),Kt=Math.sin(Y)*.17*it+G.inclina,qt=Math.abs(Math.sin(Kt))*.3*(1-Tt),he=Xs,Re=(1-Ft*.38)*(1+d.chata+Ht),tn=1+Ft*.12-d.chata*.4;ot.setFromEuler(Et.set(G.cae*Be(.8,1,Tt),d.rumbo+Math.cos(Y)*.16*it,Kt,"YXZ")),ht.compose(z.set(0,.4*Tt,0).applyQuaternion(ot).multiplyScalar(-he).add(at.set(d.p.x,d.p.y+d.alza+(qt+.4*Tt+Math.sin(x*2.1)*.02*Tt)*he,d.p.z)),ot,dt),(d.fis||d.sube)&&(ot.premultiply(d.gq),ht.compose(z.set(0,-l,0).applyQuaternion(ot).add(d.centro),ot,dt));let Sn=r.donde,en=Math.sin(x*17)*d.aletea;for(let Yt in Vh)for(let oe of Yt.endsWith("L")?[1,-1]:[1]){let[Ze,qn,zn]=Vh[Yt],Ti=Sn[oe<0?Yt.slice(0,-1)+"R":Yt],li=Be(Be(Ze[0],qn[0],rt),zn[0],Tt),E=Be(Be(Ze[1],qn[1],rt),zn[1],Tt),q=Be(Be(Ze[2],qn[2],rt),zn[2],Tt);if(Yt==="manoL"){let st=oe>0?G.manoL:G.manoR;E+=st*.34+en*.24+Math.sin(Y)*oe*.07*it+Math.sin(x*7.3+oe)*.016*d.brisa,li-=st*.02+Math.abs(en)*.05,q+=Math.cos(Y)*oe*.06*it}Yt==="codoL"&&(E+=en*.05),Ti.set(li*oe*tn,E*Re,q*tn).multiplyScalar(he).applyMatrix4(ht)}Bt.setFromEuler(Et.set(-G.my*(1-rt)-G.cae*.55*Tt+rt*.1,G.mx*(1-rt)*(1-Tt*.6)-rt*.25,-G.ladea-Kt*.62-rt*.18,"YXZ")),Mt.compose(z.set(Be(0,-.22,rt),Be(.5*Re,.045,rt)+Ht*.4,Be(.05,.24,rt)),Bt,dt);let ue=d.antes;if(B>0&&!d.nuevo){at.copy(Sn.cima),d.brisa>.01&&(d.vrabo.x+=Math.sin(x*5.1)*Math.sin(x*1.7)*.9*d.brisa*B);for(let Yt=0;Yt<2;Yt++){let oe=B/2;d.vrabo.addScaledVector(d.rabo,-190*oe).multiplyScalar(Math.exp(-7*oe)),d.rabo.addScaledVector(d.vrabo,oe).clampLength(0,.035)}}for(let Yt in bo)for(let oe of Yt.endsWith("L")?[1,-1]:[1]){let Ze=bo[Yt];Sn[oe<0?Yt.slice(0,-1)+"R":Yt].set(Ze[0]*oe,Ze[1],Ze[2]).applyMatrix4(Mt).multiplyScalar(he).applyMatrix4(ht)}d.nuevo?(ue.copy(Sn.cima),d.rabo.set(0,0,0),d.vrabo.set(0,0,0)):B>0&&(d.vrabo.addScaledVector(z.copy(Sn.cima).sub(ue).clampLength(0,.05),-14),ue.copy(Sn.cima)),Sn.punta.add(d.rabo),d.cierra=Math.max(d.pest?Math.sin(Math.PI*d.pest/.17):0,ss(ln(rt*1.3-.2,0,1))),r.mirada.set(ln(G.mx,-1,1)*.022,ln(G.my,-.6,.6)*.02,d.cierra),r.doblar(),d.fis||d.sube?d.c.copy(d.centro):d.c.set(d.p.x,d.p.y+d.alza+he*Be(.45,.2,rt),d.p.z),(Tt>.02||d.fis||d.sube||d.nuevo||_%6===0)&&(d.suelo=Tt>.02||d.alza||d.fis||d.sube?t.alto(d.p.x,d.c.y,d.p.z):d.p.y);let ve=Math.max(0,d.p.y+d.alza-d.suelo),dn=he*Be(1,1.3,rt)*ln(1.1-ve*1.3,.001,1),me=Math.sign(Kt)*Math.min(1,Math.abs(Kt)*4)*.16*he*(1-Tt);if(r.pisada.position.set(d.p.x-Math.cos(d.rumbo)*me,d.suelo+.0035,d.p.z+Math.sin(d.rumbo)*me),r.pisada.scale.set(dn,1,dn),d.nuevo||_%5===0){let Yt=e(d.c);r.luz.vr.value.set(Yt[0],Yt[1],Yt[2],Yt[3]),r.luz.vg.value.set(Yt[4],Yt[5],Yt[6],Yt[7]),r.luz.vb.value.set(Yt[8],Yt[9],Yt[10],Yt[11])}d.nuevo=!1,_++}function It(B){if(n)return!1;let P=t.solo();return P&&I&&!d.plan&&!d.fis&&!d.sube&&d.esta.duerme>.995?(U.seguir(d.p.x,d.p.y+l,d.p.z,0),!1):(I=P?1:0,x+=B,g=t.darumas(),ut(B),xt(B),!0)}function ft(){g=t.darumas();let B=[...t.sitios.mesa,...t.sitios.ventana].sort(()=>i()-.5).find(([H,G,Y])=>t.tramo(be(H,Y,G),be(H,Y,G))&&J(H,G,Y)&&D(H,G,Y))||[...ke()||[-.5,.9],0];d.p.set(B[0],B[2],B[1]);let P=bt(s(-.4,.4))();d.rumbo=Math.atan2(P.x-d.p.x,P.z-d.p.z),d.nuevo=!0,d.plan=d.sobre=d.empuja=d.sube=null,Object.assign(d.quiere,v),r.todo.visible=r.eco.visible=!0,xt(0)}return{grupo:[d],paso:It,empezar:ft,planes:Oe,llegar:ce,observar(B){n||(le=B,d.pausa=.3)},bienvenida(){n||(cn=!0,d.pausa=.2)},calma:()=>!d.fis&&!d.sube&&!d.empuja&&!d.v&&!d.alza&&!d.quiere.vuela&&d.cambia<.12&&d.anda<.05,volverALuz(){d.nuevo=!0,xt(0)},dormidos:()=>I===1&&!d.plan&&!d.fis&&!d.sube&&d.esta.duerme>.995,asustar(){Cn(d.p.x,d.p.z+.1,!0)},golpe:$t,fisico:()=>!!(d.fis||d.sube||d.empuja),agarrar(){ze("mano"),d.vchata+=2},soltar(B){d.fis?.modo==="mano"&&(ze(B>1.7?"rueda":"planea"),d.mira=null)}}}var As=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new T);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new T);let n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],f=n[5],u=n[6],p=n[7],m=n[8],y=i[0],g=i[1],x=i[2],_=i[3],I=i[4],S=i[5],R=i[6],A=i[7],v=i[8];return s[0]=o*y+a*_+l*R,s[1]=o*g+a*I+l*A,s[2]=o*x+a*S+l*v,s[3]=c*y+h*_+f*R,s[4]=c*g+h*I+f*A,s[5]=c*x+h*S+f*v,s[6]=u*y+p*_+m*R,s[7]=u*g+p*I+m*A,s[8]=u*x+p*S+m*v,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new T);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3,c=l,h,f=4,u;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){h=f;do u=f-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){let p=s[o+i*a]/s[o+i*o];h=f;do u=f-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*p;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=u_,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,f;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=h;do f=h-c,i[f+n*s]+=i[f+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){let u=i[s+n*o]/i[s+n*s];c=h;do f=h-c,i[f+n*o]=f<=s?0:i[f+n*o]-i[f+n*s]*u;while(--c)}}while(--a);s=2;do{o=s-1;do{let u=i[s+n*o]/i[s+n*s];c=n;do f=n-c,i[f+n*o]=i[f+n*o]-i[f+n*s]*u;while(--c)}while(o--)}while(--s);s=2;do{let u=1/i[s+n*s];c=n;do f=n-c,i[f+n*s]=i[f+n*s]*u;while(--c)}while(s--);s=2;do{o=2;do{if(f=i[e+o+n*s],isNaN(f)||f===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,f)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,f=e*l,u=n*a,p=n*l,m=i*l,y=s*o,g=s*a,x=s*l,_=this.elements;return _[0]=1-(u+m),_[1]=h-x,_[2]=f+g,_[3]=h+x,_[4]=1-(c+m),_[5]=p-y,_[6]=f-g,_[7]=p+y,_[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},u_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],T=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new As([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=d_,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=f_;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Uf),Uf.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};T.ZERO=new T(0,0,0);T.UNIT_X=new T(1,0,0);T.UNIT_Y=new T(0,1,0);T.UNIT_Z=new T(0,0,1);var d_=new T,f_=new T,Uf=new T,ai=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new T,this.upperBound=new T,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Bf),c=Bf),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=Of,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(i,s,o,a,l,c,h,f);for(let u=0;u!==8;u++){let p=n[u];t.pointToLocal(p,p)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Of,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(i,s,o,a,l,c,h,f);for(let u=0;u!==8;u++){let p=n[u];t.pointToWorld(p,p)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,f=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(f,u)),m=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(f,u));return!(m<0||p>m)}},Bf=new T,Of=[new T,new T,new T,new T,new T,new T,new T,new T],Wl=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},ql=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},Pn=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new T),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=p_,i=m_;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-s*l,e.y=i*h+o*l+s*a-n*c,e.z=s*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new T);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,f=c*i+l*n-o*s,u=c*s+o*i-a*n,p=-o*n-a*i-l*s;return e.x=h*c+p*-o+f*-l-u*-a,e.y=f*c+p*-a+u*-o-h*-l,e.z=u*c+p*-l+h*-a-f*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){let f=o*o,u=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*p),i=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*f-2*p)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,f=t.w,u,p,m,y,g;return p=i*l+s*c+o*h+a*f,p<0&&(p=-p,l=-l,c=-c,h=-h,f=-f),1-p>1e-6?(u=Math.acos(p),m=Math.sin(u),y=Math.sin((1-e)*u)/m,g=Math.sin(e*u)/m):(y=1-e,g=e),n.x=y*i+g*l,n.y=y*s+g*c,n.z=y*o+g*h,n.w=y*a+g*f,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,f=this.w,u=e*.5;return i.x+=u*(s*f+o*h-a*c),i.y+=u*(o*f+a*l-s*h),i.z+=u*(a*f+s*c-o*l),i.w+=u*(-s*l-o*c-a*h),i}},p_=new T,m_=new T,g_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Gt=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Gt.idCounter=0;Gt.types=g_;var De=class r{constructor(t){t===void 0&&(t={}),this.position=new T,this.quaternion=new Pn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new T),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new T),n.vsub(t,i),e.conjugate(zf),zf.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new T),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new T),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new T),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},zf=new Pn,Yh=class r extends Gt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:Gt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new T;for(let s=0;s!==t.length;s++){let o=t[s],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let f=0;f!==n.length;f++)if(n[f].almostEquals(i)||n[f].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new T;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){let s=new T,o=new T;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){let h=new T,f=-1,u=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),s.vmult(h,h);let y=h.dot(o);y>u&&(u=y,f=m)}let p=[];for(let m=0;m<n.faces[f].length;m++){let y=n.vertices[n.faces[f][m]],g=new T;g.copy(y),s.vmult(g,g),i.vadd(g,g),p.push(g)}f>=0&&this.clipFaceAgainstHull(o,t,e,p,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){let c=new T,h=new T,f=new T,u=new T,p=new T,m=new T,y=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let x=0;x!==g.uniqueAxes.length;x++){n.vmult(g.uniqueAxes[x],c);let _=g.testSepAxis(c,t,e,n,i,s);if(_===!1)return!1;_<y&&(y=_,o.copy(c))}else{let x=a?a.length:g.faces.length;for(let _=0;_<x;_++){let I=a?a[_]:_;c.copy(g.faceNormals[I]),n.vmult(c,c);let S=g.testSepAxis(c,t,e,n,i,s);if(S===!1)return!1;S<y&&(y=S,o.copy(c))}}if(t.uniqueAxes)for(let x=0;x!==t.uniqueAxes.length;x++){s.vmult(t.uniqueAxes[x],h);let _=g.testSepAxis(h,t,e,n,i,s);if(_===!1)return!1;_<y&&(y=_,o.copy(h))}else{let x=l?l.length:t.faces.length;for(let _=0;_<x;_++){let I=l?l[_]:_;h.copy(t.faceNormals[I]),s.vmult(h,h);let S=g.testSepAxis(h,t,e,n,i,s);if(S===!1)return!1;S<y&&(y=S,o.copy(h))}}for(let x=0;x!==g.uniqueEdges.length;x++){n.vmult(g.uniqueEdges[x],u);for(let _=0;_!==t.uniqueEdges.length;_++)if(s.vmult(t.uniqueEdges[_],p),u.cross(p,m),!m.almostZero()){m.normalize();let I=g.testSepAxis(m,t,e,n,i,s);if(I===!1)return!1;I<y&&(y=I,o.copy(m))}}return i.vsub(e,f),f.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){let a=this;r.project(a,t,n,i,kh),r.project(e,t,s,o,Gh);let l=kh[0],c=kh[1],h=Gh[0],f=Gh[1];if(l<f||h<c)return!1;let u=l-f,p=h-c;return u<p?u:p}calculateLocalInertia(t,e){let n=new T,i=new T;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){let l=new T,c=new T,h=new T,f=new T,u=new T,p=new T,m=new T,y=new T,g=this,x=[],_=i,I=x,S=-1,R=Number.MAX_VALUE;for(let U=0;U<g.faces.length;U++){l.copy(g.faceNormals[U]),n.vmult(l,l);let X=l.dot(t);X<R&&(R=X,S=U)}if(S<0)return;let A=g.faces[S];A.connectedFaces=[];for(let U=0;U<g.faces.length;U++)for(let X=0;X<g.faces[U].length;X++)A.indexOf(g.faces[U][X])!==-1&&U!==S&&A.connectedFaces.indexOf(U)===-1&&A.connectedFaces.push(U);let v=A.length;for(let U=0;U<v;U++){let X=g.vertices[A[U]],J=g.vertices[A[(U+1)%v]];X.vsub(J,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),f.copy(this.faceNormals[S]),n.vmult(f,f),e.vadd(f,f),h.cross(f,u),u.negate(u),p.copy(X),n.vmult(p,p),e.vadd(p,p);let D=A.connectedFaces[U];m.copy(this.faceNormals[D]);let F=this.getPlaneConstantOfFace(D);y.copy(m),n.vmult(y,y);let W=F-y.dot(e);for(this.clipFaceAgainstPlane(_,I,y,W);_.length;)_.shift();for(;I.length;)_.push(I.shift())}m.copy(this.faceNormals[S]);let C=this.getPlaneConstantOfFace(S);y.copy(m),n.vmult(y,y);let d=C-y.dot(e);for(let U=0;U<_.length;U++){let X=y.dot(_[U])+d;if(X<=s&&(console.log(`clamped: depth=${X} to minDist=${s}`),X=s),X<=o){let J=_[U];if(X<=1e-6){let D={point:J,normal:y,depth:X};a.push(D)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,s<0)if(o<0){let f=new T;f.copy(c),e.push(f)}else{let f=new T;l.lerp(c,s/(s-o),f),e.push(f)}else if(o<0){let f=new T;l.lerp(c,s/(s-o),f),e.push(f),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new T);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new T);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,o,a,l,c,h,f,u=new T;for(let p=0;p<s.length;p++){u.copy(s[p]),e.vmult(u,u),t.vadd(u,u);let m=u;(o===void 0||m.x<o)&&(o=m.x),(c===void 0||m.x>c)&&(c=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(l===void 0||m.z<l)&&(l=m.z),(f===void 0||m.z>f)&&(f=m.z)}n.set(o,a,l),i.set(c,h,f)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new T);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){let o=i[s];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new T;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new T;t.vsub(c,h);let f=l.dot(h),u=new T;o.vsub(c,u);let p=l.dot(u);if(f<0&&p>0||f>0&&p<0)return!1}return s?1:-1}static project(t,e,n,i,s){let o=t.vertices.length,a=v_,l=0,c=0,h=__,f=t.vertices;h.setZero(),De.vectorToLocalFrame(n,i,e,a),De.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=f[0].dot(a);for(let p=1;p<o;p++){let m=f[p].dot(a);m>l&&(l=m),m<c&&(c=m)}if(c-=u,l-=u,c>l){let p=c;c=l,l=p}s[0]=l,s[1]=c}},kh=[],Gh=[],x_=new T,v_=new T,__=new T,Lr=class r extends Gt{constructor(t){super({type:Gt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=T,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Yh({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new T),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)ws.set(s[o][0],s[o][1],s[o][2]),e.vmult(ws,ws),t.vadd(ws,ws),n(ws.x,ws.y,ws.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;ki[0].set(s.x,s.y,s.z),ki[1].set(-s.x,s.y,s.z),ki[2].set(-s.x,-s.y,s.z),ki[3].set(-s.x,-s.y,-s.z),ki[4].set(s.x,-s.y,-s.z),ki[5].set(s.x,s.y,-s.z),ki[6].set(-s.x,s.y,-s.z),ki[7].set(s.x,-s.y,s.z);let o=ki[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=ki[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,f=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),f>i.z&&(i.z=f),c<n.x&&(n.x=c),h<n.y&&(n.y=h),f<n.z&&(n.z=f)}}},ws=new T,ki=[new T,new T,new T,new T,new T,new T,new T,new T],iu={DYNAMIC:1,STATIC:2,KINEMATIC:4},su={AWAKE:0,SLEEPY:1,SLEEPING:2},Zt=class r extends ql{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new T,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new T,this.previousPosition=new T,this.interpolatedPosition=new T,this.initPosition=new T,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new T,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new T,this.force=new T;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new T,this.quaternion=new Pn,this.initQuaternion=new Pn,this.previousQuaternion=new Pn,this.interpolatedQuaternion=new Pn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new T,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new T,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new T,this.invInertia=new T,this.invInertiaWorld=new As,this.invMassSolve=0,this.invInertiaSolve=new T,this.invInertiaWorldSolve=new As,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new T(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new T(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new ai,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new T,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new T),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new T),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new T),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new T),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new T,s=new Pn;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let o=t[s];o.updateBoundingSphereRadius();let a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=y_,o=M_,a=this.quaternion,l=this.aabb,c=b_;for(let h=0;h!==i;h++){let f=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),f.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=S_,i=w_;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=E_;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;let n=T_,i=C_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=R_;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=I_;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;let n=P_,i=L_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=N_;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Lr.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new T;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,f=this.invInertiaWorld,u=this.linearFactor,p=h*t;i.x+=a.x*p*u.x,i.y+=a.y*p*u.y,i.z+=a.z*p*u.z;let m=f.elements,y=this.angularFactor,g=l.x*y.x,x=l.y*y.y,_=l.z*y.z;s.x+=t*(m[0]*g+m[1]*x+m[2]*_),s.y+=t*(m[3]*g+m[4]*x+m[5]*_),s.z+=t*(m[6]*g+m[7]*x+m[8]*_),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Zt.idCounter=0;Zt.COLLIDE_EVENT_NAME="collide";Zt.DYNAMIC=iu.DYNAMIC;Zt.STATIC=iu.STATIC;Zt.KINEMATIC=iu.KINEMATIC;Zt.AWAKE=su.AWAKE;Zt.SLEEPY=su.SLEEPY;Zt.SLEEPING=su.SLEEPING;Zt.wakeupEvent={type:"wakeup"};Zt.sleepyEvent={type:"sleepy"};Zt.sleepEvent={type:"sleep"};var y_=new T,M_=new Pn,b_=new ai,S_=new As,w_=new As,A_=new As,E_=new T,T_=new T,C_=new T,R_=new T,I_=new T,P_=new T,L_=new T,N_=new T,Xl=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Zt.STATIC)!==0||t.sleepState===Zt.SLEEPING)&&((e.type&Zt.STATIC)!==0||e.sleepState===Zt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=F_;e.position.vsub(t.position,s);let o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=D_,i=U_,s=B_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new T;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},F_=new T;new T;new Pn;new T;var D_={keys:[]},U_=[],B_=[];new T;var ww=new T;new T;var jh=class extends Xl{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},Nr=class{constructor(){this.rayFromWorld=new T,this.rayToWorld=new T,this.hitNormalWorld=new T,this.hitPointWorld=new T,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},Jf,Kf,Qf,tp,ep,np,ip,ru={CLOSEST:1,ANY:2,ALL:4};Jf=Gt.types.SPHERE;Kf=Gt.types.PLANE;Qf=Gt.types.BOX;tp=Gt.types.CYLINDER;ep=Gt.types.CONVEXPOLYHEDRON;np=Gt.types.HEIGHTFIELD;ip=Gt.types.TRIMESH;var mi=class r{get[Jf](){return this._intersectSphere}get[Kf](){return this._intersectPlane}get[Qf](){return this._intersectBox}get[tp](){return this._intersectConvex}get[ep](){return this._intersectConvex}get[np](){return this._intersectHeightfield}get[ip](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new T),e===void 0&&(e=new T),this.from=t.clone(),this.to=e.clone(),this.direction=new T,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new Nr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new Nr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Vf),Hh.length=0,t.broadphase.aabbQuery(t,Vf,Hh),this.intersectBodies(Hh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=O_,s=z_;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(ey(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let o=this.from,a=this.to,l=this.direction,c=new T(0,0,1);e.vmult(c,c);let h=new T;o.vsub(n,h);let f=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(f*u>0||o.distanceTo(a)<f)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let m=new T,y=new T,g=new T;o.vsub(n,m);let x=-c.dot(m)/p;l.scale(x,y),o.vadd(y,g),this.reportIntersection(c,g,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let o=V_;o.from.copy(this.from),o.to.copy(this.to),De.pointToLocalFrame(n,e,o.from,o.from),De.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=k_,l,c,h,f;l=c=0,h=f=t.data.length-1;let u=new ai;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),f=Math.min(f,a[1]+1);for(let p=l;p<h;p++)for(let m=c;m<f;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(p,m,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(p,m,!1),De.pointToWorldFrame(n,e,t.pillarOffset,zl),this._intersectConvex(t.pillarConvex,e,zl,i,s,kf),this.result.shouldStop)return;t.getConvexTrianglePillar(p,m,!0),De.pointToWorldFrame(n,e,t.pillarOffset,zl),this._intersectConvex(t.pillarConvex,e,zl,i,s,kf)}}}_intersectSphere(t,e,n,i,s){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),f=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*f,p=G_,m=H_;if(!(u<0))if(u===0)o.lerp(a,u,p),p.vsub(n,m),m.normalize(),this.reportIntersection(m,p,s,i,-1);else{let y=(-h-Math.sqrt(u))/(2*c),g=(-h+Math.sqrt(u))/(2*c);if(y>=0&&y<=1&&(o.lerp(a,y,p),p.vsub(n,m),m.normalize(),this.reportIntersection(m,p,s,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,p),p.vsub(n,m),m.normalize(),this.reportIntersection(m,p,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){let a=W_,l=Gf,c=o&&o.faceList||null,h=t.faces,f=t.vertices,u=t.faceNormals,p=this.direction,m=this.from,y=this.to,g=m.distanceTo(y),x=c?c.length:h.length,_=this.result;for(let I=0;!_.shouldStop&&I<x;I++){let S=c?c[I]:I,R=h[S],A=u[S],v=e,C=n;l.copy(f[R[0]]),v.vmult(l,l),l.vadd(C,l),l.vsub(m,l),v.vmult(A,a);let d=p.dot(a);if(Math.abs(d)<this.precision)continue;let U=a.dot(l)/d;if(!(U<0)){p.scale(U,$n),$n.vadd(m,$n),Ei.copy(f[R[0]]),v.vmult(Ei,Ei),C.vadd(Ei,Ei);for(let X=1;!_.shouldStop&&X<R.length-1;X++){Gi.copy(f[R[X]]),Hi.copy(f[R[X+1]]),v.vmult(Gi,Gi),v.vmult(Hi,Hi),C.vadd(Gi,Gi),C.vadd(Hi,Hi);let J=$n.distanceTo(m);!(r.pointInTriangle($n,Ei,Gi,Hi)||r.pointInTriangle($n,Gi,Ei,Hi))||J>g||this.reportIntersection(a,$n,s,i,S)}}}}_intersectTrimesh(t,e,n,i,s,o){let a=Y_,l=Q_,c=ty,h=Gf,f=j_,u=Z_,p=$_,m=K_,y=J_,g=t.indices;t.vertices;let x=this.from,_=this.to,I=this.direction;c.position.copy(n),c.quaternion.copy(e),De.vectorToLocalFrame(n,e,I,f),De.pointToLocalFrame(n,e,x,u),De.pointToLocalFrame(n,e,_,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,p.vsub(u,f),f.normalize();let S=u.distanceSquared(p);t.tree.rayQuery(this,c,l);for(let R=0,A=l.length;!this.result.shouldStop&&R!==A;R++){let v=l[R];t.getNormal(v,a),t.getVertex(g[v*3],Ei),Ei.vsub(u,h);let C=f.dot(a),d=a.dot(h)/C;if(d<0)continue;f.scale(d,$n),$n.vadd(u,$n),t.getVertex(g[v*3+1],Gi),t.getVertex(g[v*3+2],Hi);let U=$n.distanceSquared(u);!(r.pointInTriangle($n,Gi,Ei,Hi)||r.pointInTriangle($n,Ei,Gi,Hi))||U>S||(De.vectorToWorldFrame(e,a,y),De.pointToWorldFrame(n,e,$n,m),this.reportIntersection(y,m,s,i,v))}l.length=0}reportIntersection(t,e,n,i,s){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case r.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case r.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,js),n.vsub(e,So),t.vsub(e,Wh);let s=js.dot(js),o=js.dot(So),a=js.dot(Wh),l=So.dot(So),c=So.dot(Wh),h,f;return(h=l*a-o*c)>=0&&(f=s*c-o*a)>=0&&h+f<s*l-o*o}};mi.CLOSEST=ru.CLOSEST;mi.ANY=ru.ANY;mi.ALL=ru.ALL;var Vf=new ai,Hh=[],So=new T,Wh=new T,O_=new T,z_=new Pn,$n=new T,Ei=new T,Gi=new T,Hi=new T;new T;new Nr;var kf={faceList:[0]},zl=new T,V_=new mi,k_=[],G_=new T,H_=new T,W_=new T,q_=new T,X_=new T,Gf=new T,Y_=new T,j_=new T,Z_=new T,$_=new T,J_=new T,K_=new T;new ai;var Q_=[],ty=new De,js=new T,Vl=new T;function ey(r,t,e){e.vsub(r,js);let n=js.dot(t);return t.scale(n,Vl),Vl.vadd(r,Vl),e.distanceTo(Vl)}var Yl=class r extends Xl{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!r.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let m=a[p],y=m.position.x;t+=y,e+=y*y;let g=m.position.y;n+=g,i+=g*g;let x=m.position.z;s+=x,o+=x*x}let h=e-t*t*c,f=i-n*n*c,u=o-s*s*c;h>f?h>u?this.axisIndex=0:this.axisIndex=2:f>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},jl=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Zh=class r{constructor(t,e,n){n===void 0&&(n={}),n=jl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Zh.idCounter=0;var Zl=class{constructor(){this.spatial=new T,this.rotational=new T}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},To=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Zl,this.jacobianElementB=new Zl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,Hf),a.scale(h,Wf),n.invInertiaWorldSolve.vmult(o,qf),i.invInertiaWorldSolve.vmult(l,Xf),t.multiplyVectors(Hf,qf)+e.multiplyVectors(Wf,Xf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+o;return a.vmult(t.rotational,kl),c+=kl.dot(t.rotational),l.vmult(e.rotational,kl),c+=kl.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=ny;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};To.idCounter=0;var Hf=new T,Wf=new T,qf=new T,Xf=new T,kl=new T,ny=new T,$h=class extends To{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new T,this.rj=new T,this.ni=new T}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=iy,c=sy,h=i.velocity,f=i.angularVelocity;i.force,i.torque;let u=s.velocity,p=s.angularVelocity;s.force,s.torque;let m=ry,y=this.jacobianElementA,g=this.jacobianElementB,x=this.ni;o.cross(x,l),a.cross(x,c),x.negate(y.spatial),l.negate(y.rotational),g.spatial.copy(x),g.rotational.copy(c),m.copy(s.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(o,m);let _=x.dot(m),I=this.restitution+1,S=I*u.dot(x)-I*h.dot(x)+p.dot(c)-f.dot(l),R=this.computeGiMf();return-_*e-S*n-t*R}getImpactVelocityAlongNormal(){let t=oy,e=ay,n=ly,i=cy,s=hy;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},iy=new T,sy=new T,ry=new T,oy=new T,ay=new T,ly=new T,cy=new T,hy=new T;var Aw=new T,Ew=new T;var Tw=new T,Cw=new T;new T;new T;var Rw=new T,Iw=new T;var Pw=new T,Lw=new T,$l=class extends To{constructor(t,e,n){super(t,e,-n,n),this.ri=new T,this.rj=new T,this.t=new T}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=uy,o=dy,a=this.t;n.cross(a,s),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),f=this.computeGiMf();return-h*e-t*f}},uy=new T,dy=new T,Jl=class r{constructor(t,e,n){n=jl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Jl.idCounter=0;var Kl=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Kl.idCounter=0;var Nw=new T,Fw=new T,Dw=new T,Uw=new T,Bw=new T,Ow=new T,zw=new T,Vw=new T,kw=new T,Gw=new T,Hw=new T;var Ww=new T,qw=new T;new T;new T;new T;var Xw=new T,Yw=new T,jw=new T;new mi;new T;var Zw=new T,$w=new T,Jw=[new T(1,0,0),new T(0,1,0),new T(0,0,1)],Kw=new T;var Qw=new T,tA=new T,eA=new T;var nA=new T,iA=new T,sA=new T,rA=new T;var oA=new T,aA=new T,lA=new T;var Wi=class extends Gt{constructor(t){if(super({type:Gt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new T);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var cA=new T,hA=new T;var uA=new T,dA=new T,fA=new T,pA=new T,mA=new T,gA=new T,xA=new T;var vA=new T;var _A=new T,yA=new T,MA=new T,bA=new T,SA=new T,wA=new T,AA=new T,EA=new T,TA=new T;var CA=new T,RA=new ai;var IA=new T,PA=new ai,LA=new T,NA=new T,FA=new T,DA=new T,UA=new T,BA=new T,OA=new T,zA=new ai,VA=new T,kA=new De,GA=new ai,Jh=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Kh=class extends Jh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,f,u,p,m,y,g;if(a!==0)for(let S=0;S!==c;S++)l[S].updateSolveMassProperties();let x=py,_=my,I=fy;x.length=a,_.length=a,I.length=a;for(let S=0;S!==a;S++){let R=o[S];I[S]=0,_[S]=R.computeB(h),x[S]=1/R.computeC()}if(a!==0){for(let A=0;A!==c;A++){let v=l[A],C=v.vlambda,d=v.wlambda;C.set(0,0,0),d.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let A=0;A!==a;A++){let v=o[A];f=_[A],u=x[A],g=I[A],y=v.computeGWlambda(),p=u*(f-y-v.eps*g),g+p<v.minForce?p=v.minForce-g:g+p>v.maxForce&&(p=v.maxForce-g),I[A]+=p,m+=p>0?p:-p,v.addToWlambda(p)}if(m*m<s)break}for(let A=0;A!==c;A++){let v=l[A],C=v.velocity,d=v.angularVelocity;v.vlambda.vmul(v.linearFactor,v.vlambda),C.vadd(v.vlambda,C),v.wlambda.vmul(v.angularFactor,v.wlambda),d.vadd(v.wlambda,d)}let S=o.length,R=1/h;for(;S--;)o[S].multiplier=I[S]*R}return n}},fy=[],py=[],my=[];var HA=Zt.STATIC;var Qh=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},tu=class extends Qh{constructor(){super(...arguments),this.type=T}constructObject(){return new T}},Ke={sphereSphere:Gt.types.SPHERE,spherePlane:Gt.types.SPHERE|Gt.types.PLANE,boxBox:Gt.types.BOX|Gt.types.BOX,sphereBox:Gt.types.SPHERE|Gt.types.BOX,planeBox:Gt.types.PLANE|Gt.types.BOX,convexConvex:Gt.types.CONVEXPOLYHEDRON,sphereConvex:Gt.types.SPHERE|Gt.types.CONVEXPOLYHEDRON,planeConvex:Gt.types.PLANE|Gt.types.CONVEXPOLYHEDRON,boxConvex:Gt.types.BOX|Gt.types.CONVEXPOLYHEDRON,sphereHeightfield:Gt.types.SPHERE|Gt.types.HEIGHTFIELD,boxHeightfield:Gt.types.BOX|Gt.types.HEIGHTFIELD,convexHeightfield:Gt.types.CONVEXPOLYHEDRON|Gt.types.HEIGHTFIELD,sphereParticle:Gt.types.PARTICLE|Gt.types.SPHERE,planeParticle:Gt.types.PLANE|Gt.types.PARTICLE,boxParticle:Gt.types.BOX|Gt.types.PARTICLE,convexParticle:Gt.types.PARTICLE|Gt.types.CONVEXPOLYHEDRON,cylinderCylinder:Gt.types.CYLINDER,sphereCylinder:Gt.types.SPHERE|Gt.types.CYLINDER,planeCylinder:Gt.types.PLANE|Gt.types.CYLINDER,boxCylinder:Gt.types.BOX|Gt.types.CYLINDER,convexCylinder:Gt.types.CONVEXPOLYHEDRON|Gt.types.CYLINDER,heightfieldCylinder:Gt.types.HEIGHTFIELD|Gt.types.CYLINDER,particleCylinder:Gt.types.PARTICLE|Gt.types.CYLINDER,sphereTrimesh:Gt.types.SPHERE|Gt.types.TRIMESH,planeTrimesh:Gt.types.PLANE|Gt.types.TRIMESH},eu=class{get[Ke.sphereSphere](){return this.sphereSphere}get[Ke.spherePlane](){return this.spherePlane}get[Ke.boxBox](){return this.boxBox}get[Ke.sphereBox](){return this.sphereBox}get[Ke.planeBox](){return this.planeBox}get[Ke.convexConvex](){return this.convexConvex}get[Ke.sphereConvex](){return this.sphereConvex}get[Ke.planeConvex](){return this.planeConvex}get[Ke.boxConvex](){return this.boxConvex}get[Ke.sphereHeightfield](){return this.sphereHeightfield}get[Ke.boxHeightfield](){return this.boxHeightfield}get[Ke.convexHeightfield](){return this.convexHeightfield}get[Ke.sphereParticle](){return this.sphereParticle}get[Ke.planeParticle](){return this.planeParticle}get[Ke.boxParticle](){return this.boxParticle}get[Ke.convexParticle](){return this.convexParticle}get[Ke.cylinderCylinder](){return this.convexConvex}get[Ke.sphereCylinder](){return this.sphereConvex}get[Ke.planeCylinder](){return this.planeConvex}get[Ke.boxCylinder](){return this.boxConvex}get[Ke.convexCylinder](){return this.convexConvex}get[Ke.heightfieldCylinder](){return this.heightfieldCylinder}get[Ke.particleCylinder](){return this.particleCylinder}get[Ke.sphereTrimesh](){return this.sphereTrimesh}get[Ke.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new tu,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new $h(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=s.material||n.material,f=o.material||i.material;if(h&&f&&h.friction>=0&&f.friction>=0&&(c=h.friction*f.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+i.invMass;p>0&&(p=1/p);let m=this.frictionEquationPool,y=m.length?m.pop():new $l(n,i,u*p),g=m.length?m.pop():new $l(n,i,u*p);return y.bi=g.bi=n,y.bj=g.bj=i,y.minForce=g.minForce=-u*p,y.maxForce=g.maxForce=u*p,y.ri.copy(t.ri),y.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(y.t,g.t),y.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),y.enabled=g.enabled=t.enabled,e.push(y,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Ys.setZero(),Ir.setZero(),Pr.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Ys.vadd(e.ni,Ys),Ir.vadd(e.ri,Ir),Pr.vadd(e.rj,Pr)):(Ys.vsub(e.ni,Ys),Ir.vadd(e.rj,Ir),Pr.vadd(e.ri,Pr));let o=1/t;Ir.scale(o,n.ri),Pr.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Ys.normalize(),Ys.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=vy,c=_y,h=gy,f=xy;for(let u=0,p=t.length;u!==p;u++){let m=t[u],y=e[u],g=null;m.material&&y.material&&(g=n.getContactMaterial(m.material,y.material)||null);let x=m.type&Zt.KINEMATIC&&y.type&Zt.STATIC||m.type&Zt.STATIC&&y.type&Zt.KINEMATIC||m.type&Zt.KINEMATIC&&y.type&Zt.KINEMATIC;for(let _=0;_<m.shapes.length;_++){m.quaternion.mult(m.shapeOrientations[_],l),m.quaternion.vmult(m.shapeOffsets[_],h),h.vadd(m.position,h);let I=m.shapes[_];for(let S=0;S<y.shapes.length;S++){y.quaternion.mult(y.shapeOrientations[S],c),y.quaternion.vmult(y.shapeOffsets[S],f),f.vadd(y.position,f);let R=y.shapes[S];if(!(I.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&I.collisionFilterGroup)||h.distanceTo(f)>I.boundingSphereRadius+R.boundingSphereRadius)continue;let A=null;I.material&&R.material&&(A=n.getContactMaterial(I.material,R.material)||null),this.currentContactMaterial=A||g||n.defaultContactMaterial;let v=I.type|R.type,C=this[v];if(C){let d=!1;I.type<R.type?d=C.call(this,I,R,h,f,l,c,m,y,I,R,x):d=C.call(this,R,I,f,h,c,l,y,m,I,R,x),d&&x&&(n.shapeOverlapKeeper.set(I.id,R.id),n.bodyOverlapKeeper.set(m.id,y.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,h,f){if(f)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,h,f){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,Gl),u.ni.scale(u.ni.dot(Gl),Yf),Gl.vsub(Yf,u.rj),-Gl.dot(u.ni)<=t.radius){if(f)return!0;let p=u.ri,m=u.rj;p.vadd(n,p),p.vsub(a.position,p),m.vadd(i,m),m.vsub(l.position,m),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,f)}sphereBox(t,e,n,i,s,o,a,l,c,h,f){let u=this.v3pool,p=qy;n.vsub(i,Hl),e.getSideNormals(p,o);let m=t.radius,y=!1,g=Yy,x=jy,_=Zy,I=null,S=0,R=0,A=0,v=null;for(let O=0,k=p.length;O!==k&&y===!1;O++){let nt=Gy;nt.copy(p[O]);let Z=nt.length();nt.normalize();let lt=Hl.dot(nt);if(lt<Z+m&&lt>0){let _t=Hy,mt=Wy;_t.copy(p[(O+1)%3]),mt.copy(p[(O+2)%3]);let ee=_t.length(),ct=mt.length();_t.normalize(),mt.normalize();let Ct=Hl.dot(_t),Dt=Hl.dot(mt);if(Ct<ee&&Ct>-ee&&Dt<ct&&Dt>-ct){let Ot=Math.abs(lt-Z-m);if((v===null||Ot<v)&&(v=Ot,R=Ct,A=Dt,I=Z,g.copy(nt),x.copy(_t),_.copy(mt),S++,f))return!0}}}if(S){y=!0;let O=this.createContactEquation(a,l,t,e,c,h);g.scale(-m,O.ri),O.ni.copy(g),O.ni.negate(O.ni),g.scale(I,g),x.scale(R,x),g.vadd(x,g),_.scale(A,_),g.vadd(_,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(i,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let C=u.get(),d=Xy;for(let O=0;O!==2&&!y;O++)for(let k=0;k!==2&&!y;k++)for(let nt=0;nt!==2&&!y;nt++)if(C.set(0,0,0),O?C.vadd(p[0],C):C.vsub(p[0],C),k?C.vadd(p[1],C):C.vsub(p[1],C),nt?C.vadd(p[2],C):C.vsub(p[2],C),i.vadd(C,d),d.vsub(n,d),d.lengthSquared()<m*m){if(f)return!0;y=!0;let Z=this.createContactEquation(a,l,t,e,c,h);Z.ri.copy(d),Z.ri.normalize(),Z.ni.copy(Z.ri),Z.ri.scale(m,Z.ri),Z.rj.copy(C),Z.ri.vadd(n,Z.ri),Z.ri.vsub(a.position,Z.ri),Z.rj.vadd(i,Z.rj),Z.rj.vsub(l.position,Z.rj),this.result.push(Z),this.createFrictionEquationsFromContact(Z,this.frictionResult)}u.release(C),C=null;let U=u.get(),X=u.get(),J=u.get(),D=u.get(),F=u.get(),W=p.length;for(let O=0;O!==W&&!y;O++)for(let k=0;k!==W&&!y;k++)if(O%3!==k%3){p[k].cross(p[O],U),U.normalize(),p[O].vadd(p[k],X),J.copy(n),J.vsub(X,J),J.vsub(i,J);let nt=J.dot(U);U.scale(nt,D);let Z=0;for(;Z===O%3||Z===k%3;)Z++;F.copy(n),F.vsub(D,F),F.vsub(X,F),F.vsub(i,F);let lt=Math.abs(nt),_t=F.length();if(lt<p[Z].length()&&_t<m){if(f)return!0;y=!0;let mt=this.createContactEquation(a,l,t,e,c,h);X.vadd(D,mt.rj),mt.rj.copy(mt.rj),F.negate(mt.ni),mt.ni.normalize(),mt.ri.copy(mt.rj),mt.ri.vadd(i,mt.ri),mt.ri.vsub(n,mt.ri),mt.ri.normalize(),mt.ri.scale(m,mt.ri),mt.ri.vadd(n,mt.ri),mt.ri.vsub(a.position,mt.ri),mt.rj.vadd(i,mt.rj),mt.rj.vsub(l.position,mt.rj),this.result.push(mt),this.createFrictionEquationsFromContact(mt,this.frictionResult)}}u.release(U,X,J,D,F)}planeBox(t,e,n,i,s,o,a,l,c,h,f){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,f)}convexConvex(t,e,n,i,s,o,a,l,c,h,f,u,p){let m=hM;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,m,u,p)){let y=[],g=uM;t.clipAgainstHull(n,s,e,i,o,m,-100,100,y);let x=0;for(let _=0;_!==y.length;_++){if(f)return!0;let I=this.createContactEquation(a,l,t,e,c,h),S=I.ri,R=I.rj;m.negate(I.ni),y[_].normal.negate(g),g.scale(y[_].depth,g),y[_].point.vadd(g,S),R.copy(y[_].point),S.vsub(n,S),R.vsub(i,R),S.vadd(n,S),S.vsub(a.position,S),R.vadd(i,R),R.vsub(l.position,R),this.result.push(I),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(I,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(t,e,n,i,s,o,a,l,c,h,f){let u=this.v3pool;n.vsub(i,$y);let p=e.faceNormals,m=e.faces,y=e.vertices,g=t.radius,x=!1;for(let _=0;_!==y.length;_++){let I=y[_],S=tM;o.vmult(I,S),i.vadd(S,S);let R=Qy;if(S.vsub(n,R),R.lengthSquared()<g*g){if(f)return!0;x=!0;let A=this.createContactEquation(a,l,t,e,c,h);A.ri.copy(R),A.ri.normalize(),A.ni.copy(A.ri),A.ri.scale(g,A.ri),S.vsub(i,A.rj),A.ri.vadd(n,A.ri),A.ri.vsub(a.position,A.ri),A.rj.vadd(i,A.rj),A.rj.vsub(l.position,A.rj),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult);return}}for(let _=0,I=m.length;_!==I&&x===!1;_++){let S=p[_],R=m[_],A=eM;o.vmult(S,A);let v=nM;o.vmult(y[R[0]],v),v.vadd(i,v);let C=iM;A.scale(-g,C),n.vadd(C,C);let d=sM;C.vsub(v,d);let U=d.dot(A),X=rM;if(n.vsub(v,X),U<0&&X.dot(A)>0){let J=[];for(let D=0,F=R.length;D!==F;D++){let W=u.get();o.vmult(y[R[D]],W),i.vadd(W,W),J.push(W)}if(ky(J,A,n)){if(f)return!0;x=!0;let D=this.createContactEquation(a,l,t,e,c,h);A.scale(-g,D.ri),A.negate(D.ni);let F=u.get();A.scale(-U,F);let W=u.get();A.scale(-g,W),n.vsub(i,D.rj),D.rj.vadd(W,D.rj),D.rj.vadd(F,D.rj),D.rj.vadd(i,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),u.release(F),u.release(W),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let O=0,k=J.length;O!==k;O++)u.release(J[O]);return}else for(let D=0;D!==R.length;D++){let F=u.get(),W=u.get();o.vmult(y[R[(D+1)%R.length]],F),o.vmult(y[R[(D+2)%R.length]],W),i.vadd(F,F),i.vadd(W,W);let O=Jy;W.vsub(F,O);let k=Ky;O.unit(k);let nt=u.get(),Z=u.get();n.vsub(F,Z);let lt=Z.dot(k);k.scale(lt,nt),nt.vadd(F,nt);let _t=u.get();if(nt.vsub(n,_t),lt>0&&lt*lt<O.lengthSquared()&&_t.lengthSquared()<g*g){if(f)return!0;let mt=this.createContactEquation(a,l,t,e,c,h);nt.vsub(i,mt.rj),nt.vsub(n,mt.ni),mt.ni.normalize(),mt.ni.scale(g,mt.ri),mt.rj.vadd(i,mt.rj),mt.rj.vsub(l.position,mt.rj),mt.ri.vadd(n,mt.ri),mt.ri.vsub(a.position,mt.ri),this.result.push(mt),this.createFrictionEquationsFromContact(mt,this.frictionResult);for(let ee=0,ct=J.length;ee!==ct;ee++)u.release(J[ee]);u.release(F),u.release(W),u.release(nt),u.release(_t),u.release(Z);return}u.release(F),u.release(W),u.release(nt),u.release(_t),u.release(Z)}for(let D=0,F=J.length;D!==F;D++)u.release(J[D])}}}planeConvex(t,e,n,i,s,o,a,l,c,h,f){let u=oM,p=aM;p.set(0,0,1),s.vmult(p,p);let m=0,y=lM;for(let g=0;g!==e.vertices.length;g++)if(u.copy(e.vertices[g]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,y),p.dot(y)<=0){if(f)return!0;let _=this.createContactEquation(a,l,t,e,c,h),I=cM;p.scale(p.dot(y),I),u.vsub(I,I),I.vsub(n,_.ri),_.ni.copy(p),u.vsub(i,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(i,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,f)}sphereHeightfield(t,e,n,i,s,o,a,l,c,h,f){let u=e.data,p=t.radius,m=e.elementSize,y=SM,g=bM;De.pointToLocalFrame(i,o,n,g);let x=Math.floor((g.x-p)/m)-1,_=Math.ceil((g.x+p)/m)+1,I=Math.floor((g.y-p)/m)-1,S=Math.ceil((g.y+p)/m)+1;if(_<0||S<0||x>u.length||I>u[0].length)return;x<0&&(x=0),_<0&&(_=0),I<0&&(I=0),S<0&&(S=0),x>=u.length&&(x=u.length-1),_>=u.length&&(_=u.length-1),S>=u[0].length&&(S=u[0].length-1),I>=u[0].length&&(I=u[0].length-1);let R=[];e.getRectMinMax(x,I,_,S,R);let A=R[0],v=R[1];if(g.z-p>v||g.z+p<A)return;let C=this.result;for(let d=x;d<_;d++)for(let U=I;U<S;U++){let X=C.length,J=!1;if(e.getConvexTrianglePillar(d,U,!1),De.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(J=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,f)),f&&J||(e.getConvexTrianglePillar(d,U,!0),De.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(J=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,f)),f&&J))return!0;if(C.length-X>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,f)}convexHeightfield(t,e,n,i,s,o,a,l,c,h,f){let u=e.data,p=e.elementSize,m=t.boundingSphereRadius,y=yM,g=MM,x=_M;De.pointToLocalFrame(i,o,n,x);let _=Math.floor((x.x-m)/p)-1,I=Math.ceil((x.x+m)/p)+1,S=Math.floor((x.y-m)/p)-1,R=Math.ceil((x.y+m)/p)+1;if(I<0||R<0||_>u.length||S>u[0].length)return;_<0&&(_=0),I<0&&(I=0),S<0&&(S=0),R<0&&(R=0),_>=u.length&&(_=u.length-1),I>=u.length&&(I=u.length-1),R>=u[0].length&&(R=u[0].length-1),S>=u[0].length&&(S=u[0].length-1);let A=[];e.getRectMinMax(_,S,I,R,A);let v=A[0],C=A[1];if(!(x.z-m>C||x.z+m<v))for(let d=_;d<I;d++)for(let U=S;U<R;U++){let X=!1;if(e.getConvexTrianglePillar(d,U,!1),De.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(X=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,f,g,null)),f&&X||(e.getConvexTrianglePillar(d,U,!0),De.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(X=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,f,g,null)),f&&X))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,h,f){let u=mM;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(f)return!0;let m=this.createContactEquation(l,a,e,t,c,h);u.normalize(),m.rj.copy(u),m.rj.scale(t.radius,m.rj),m.ni.copy(u),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,h,f){let u=dM;u.set(0,0,1),a.quaternion.vmult(u,u);let p=fM;if(i.vsub(a.position,p),u.dot(p)<=0){if(f)return!0;let y=this.createContactEquation(l,a,e,t,c,h);y.ni.copy(u),y.ni.negate(y.ni),y.ri.set(0,0,0);let g=pM;u.scale(u.dot(i),g),i.vsub(g,g),y.rj.copy(g),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,f)}convexParticle(t,e,n,i,s,o,a,l,c,h,f){let u=-1,p=xM,m=vM,y=null,g=gM;if(g.copy(i),g.vsub(n,g),s.conjugate(jf),jf.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let x=0,_=t.faces.length;x!==_;x++){let I=[t.worldVertices[t.faces[x][0]]],S=t.worldFaceNormals[x];i.vsub(I[0],Zf);let R=-S.dot(Zf);if(y===null||Math.abs(R)<Math.abs(y)){if(f)return!0;y=R,u=x,p.copy(S)}}if(u!==-1){let x=this.createContactEquation(l,a,e,t,c,h);p.scale(y,m),m.vadd(i,m),m.vsub(n,m),x.rj.copy(m),p.negate(x.ni),x.ri.set(0,0,0);let _=x.ri,I=x.rj;_.vadd(i,_),_.vsub(l.position,_),I.vadd(n,I),I.vsub(a.position,I),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,h,f){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,h,f)}particleCylinder(t,e,n,i,s,o,a,l,c,h,f){return this.convexParticle(e,t,i,n,o,s,l,a,c,h,f)}sphereTrimesh(t,e,n,i,s,o,a,l,c,h,f){let u=Ty,p=Cy,m=Ry,y=Iy,g=Py,x=Ly,_=Uy,I=Ey,S=wy,R=By;De.pointToLocalFrame(i,o,n,g);let A=t.radius;_.lowerBound.set(g.x-A,g.y-A,g.z-A),_.upperBound.set(g.x+A,g.y+A,g.z+A),e.getTrianglesInAABB(_,R);let v=Ay,C=t.radius*t.radius;for(let D=0;D<R.length;D++)for(let F=0;F<3;F++)if(e.getVertex(e.indices[R[D]*3+F],v),v.vsub(g,S),S.lengthSquared()<=C){if(I.copy(v),De.pointToWorldFrame(i,o,I,v),v.vsub(n,S),f)return!0;let W=this.createContactEquation(a,l,t,e,c,h);W.ni.copy(S),W.ni.normalize(),W.ri.copy(W.ni),W.ri.scale(t.radius,W.ri),W.ri.vadd(n,W.ri),W.ri.vsub(a.position,W.ri),W.rj.copy(v),W.rj.vsub(l.position,W.rj),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}for(let D=0;D<R.length;D++)for(let F=0;F<3;F++){e.getVertex(e.indices[R[D]*3+F],u),e.getVertex(e.indices[R[D]*3+(F+1)%3],p),p.vsub(u,m),g.vsub(p,x);let W=x.dot(m);g.vsub(u,x);let O=x.dot(m);if(O>0&&W<0&&(g.vsub(u,x),y.copy(m),y.normalize(),O=x.dot(y),y.scale(O,x),x.vadd(u,x),x.distanceTo(g)<t.radius)){if(f)return!0;let nt=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,nt.ni),nt.ni.normalize(),nt.ni.scale(t.radius,nt.ri),nt.ri.vadd(n,nt.ri),nt.ri.vsub(a.position,nt.ri),De.pointToWorldFrame(i,o,x,x),x.vsub(l.position,nt.rj),De.vectorToWorldFrame(o,nt.ni,nt.ni),De.vectorToWorldFrame(o,nt.ri,nt.ri),this.result.push(nt),this.createFrictionEquationsFromContact(nt,this.frictionResult)}}let d=Ny,U=Fy,X=Dy,J=Sy;for(let D=0,F=R.length;D!==F;D++){e.getTriangleVertices(R[D],d,U,X),e.getNormal(R[D],J),g.vsub(d,x);let W=x.dot(J);if(J.scale(W,x),g.vsub(x,x),W=x.distanceTo(g),mi.pointInTriangle(x,d,U,X)&&W<t.radius){if(f)return!0;let O=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,O.ni),O.ni.normalize(),O.ni.scale(t.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),De.pointToWorldFrame(i,o,x,x),x.vsub(l.position,O.rj),De.vectorToWorldFrame(o,O.ni,O.ni),De.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}R.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,h,f){let u=new T,p=yy;p.set(0,0,1),s.vmult(p,p);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,u);let y=new T;y.copy(u),De.pointToWorldFrame(i,o,y,u);let g=My;if(u.vsub(n,g),p.dot(g)<=0){if(f)return!0;let _=this.createContactEquation(a,l,t,e,c,h);_.ni.copy(p);let I=by;p.scale(g.dot(p),I),u.vsub(I,I),_.ri.copy(I),_.ri.vsub(a.position,_.ri),_.rj.copy(u),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},Ys=new T,Ir=new T,Pr=new T,gy=new T,xy=new T,vy=new Pn,_y=new Pn,yy=new T,My=new T,by=new T,Sy=new T,wy=new T;new T;var Ay=new T,Ey=new T,Ty=new T,Cy=new T,Ry=new T,Iy=new T,Py=new T,Ly=new T,Ny=new T,Fy=new T,Dy=new T,Uy=new ai,By=[],Gl=new T,Yf=new T,Oy=new T,zy=new T,Vy=new T;function ky(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=Oy;r[(s+1)%i].vsub(o,a);let l=zy;a.cross(t,l);let c=Vy;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Hl=new T,Gy=new T,Hy=new T,Wy=new T,qy=[new T,new T,new T,new T,new T,new T],Xy=new T,Yy=new T,jy=new T,Zy=new T,$y=new T,Jy=new T,Ky=new T,Qy=new T,tM=new T,eM=new T,nM=new T,iM=new T,sM=new T,rM=new T;new T;new T;var oM=new T,aM=new T,lM=new T,cM=new T,hM=new T,uM=new T,dM=new T,fM=new T,pM=new T,mM=new T,jf=new Pn,gM=new T;new T;var xM=new T,Zf=new T,vM=new T,_M=new T,yM=new T,MM=[0],bM=new T,SM=new T,Ql=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let l=0;l<s;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||$f(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||$f(e,h)}}};function $f(r,t){r.push((t&4294901760)>>16,t&65535)}var qh=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,nu=class{constructor(){this.data={keys:[]}}get(t,e){let n=qh(t,e);return this.data[n]}set(t,e,n){let i=qh(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=qh(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},tc=class extends ql{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new T,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new T,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new jh,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Kh,this.constraints=[],this.narrowphase=new eu(this),this.collisionMatrix=new Wl,this.collisionMatrixPrevious=new Wl,this.bodyOverlapKeeper=new Ql,this.shapeOverlapKeeper=new Ql,this.contactmaterials=[],this.contactMaterialTable=new nu,this.defaultMaterial=new Kl("default"),this.defaultContactMaterial=new Jl(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Nr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=mi.ALL,n.from=t,n.to=e,n.callback=i,Xh.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=mi.ANY,n.from=t,n.to=e,n.result=i,Xh.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=mi.CLOSEST,n.from=t,n.to=e,n.result=i,Xh.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Zt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Mn.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Mn.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Mn.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=CM,i=RM,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,f=Zt.DYNAMIC,u=-1/0,p=this.constraints,m=TM;l.length();let y=l.x,g=l.y,x=l.z,_=0;for(c&&(u=Mn.now()),_=0;_!==s;_++){let D=o[_];if(D.type===f){let F=D.force,W=D.mass;F.x+=W*y,F.y+=W*g,F.z+=W*x}}for(let D=0,F=this.subsystems.length;D!==F;D++)this.subsystems[D].update();c&&(u=Mn.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Mn.now()-u);let I=p.length;for(_=0;_!==I;_++){let D=p[_];if(!D.collideConnected)for(let F=n.length-1;F>=0;F-=1)(D.bodyA===n[F]&&D.bodyB===i[F]||D.bodyB===n[F]&&D.bodyA===i[F])&&(n.splice(F,1),i.splice(F,1))}this.collisionMatrixTick(),c&&(u=Mn.now());let S=EM,R=e.length;for(_=0;_!==R;_++)S.push(e[_]);e.length=0;let A=this.frictionEquations.length;for(_=0;_!==A;_++)m.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,S,this.frictionEquations,m),c&&(h.narrowphase=Mn.now()-u),c&&(u=Mn.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);let v=e.length;for(let D=0;D!==v;D++){let F=e[D],W=F.bi,O=F.bj,k=F.si,nt=F.sj,Z;if(W.material&&O.material?Z=this.getContactMaterial(W.material,O.material)||this.defaultContactMaterial:Z=this.defaultContactMaterial,Z.friction,W.material&&O.material&&(W.material.friction>=0&&O.material.friction>=0&&W.material.friction*O.material.friction,W.material.restitution>=0&&O.material.restitution>=0&&(F.restitution=W.material.restitution*O.material.restitution)),a.addEquation(F),W.allowSleep&&W.type===Zt.DYNAMIC&&W.sleepState===Zt.SLEEPING&&O.sleepState===Zt.AWAKE&&O.type!==Zt.STATIC){let lt=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),_t=O.sleepSpeedLimit**2;lt>=_t*2&&(W.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===Zt.DYNAMIC&&O.sleepState===Zt.SLEEPING&&W.sleepState===Zt.AWAKE&&W.type!==Zt.STATIC){let lt=W.velocity.lengthSquared()+W.angularVelocity.lengthSquared(),_t=W.sleepSpeedLimit**2;lt>=_t*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(W,O,!0),this.collisionMatrixPrevious.get(W,O)||(wo.body=O,wo.contact=F,W.dispatchEvent(wo),wo.body=W,O.dispatchEvent(wo)),this.bodyOverlapKeeper.set(W.id,O.id),this.shapeOverlapKeeper.set(k.id,nt.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Mn.now()-u,u=Mn.now()),_=0;_!==s;_++){let D=o[_];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(I=p.length,_=0;_!==I;_++){let D=p[_];D.update();for(let F=0,W=D.equations.length;F!==W;F++){let O=D.equations[F];a.addEquation(O)}}a.solve(t,this),c&&(h.solve=Mn.now()-u),a.removeAllEquations();let C=Math.pow;for(_=0;_!==s;_++){let D=o[_];if(D.type&f){let F=C(1-D.linearDamping,t),W=D.velocity;W.scale(F,W);let O=D.angularVelocity;if(O){let k=C(1-D.angularDamping,t);O.scale(k,O)}}}this.dispatchEvent(AM),c&&(u=Mn.now());let U=this.stepnumber%(this.quatNormalizeSkip+1)===0,X=this.quatNormalizeFast;for(_=0;_!==s;_++)o[_].integrate(t,U,X);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Mn.now()-u),this.stepnumber+=1,this.dispatchEvent(wM);let J=!0;if(this.allowSleep)for(J=!1,_=0;_!==s;_++){let D=o[_];D.sleepTick(this.time),D.sleepState!==Zt.SLEEPING&&(J=!0)}this.hasActiveBodies=J}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(rs,os),t){for(let s=0,o=rs.length;s<o;s+=2)Ao.bodyA=this.getBodyById(rs[s]),Ao.bodyB=this.getBodyById(rs[s+1]),this.dispatchEvent(Ao);Ao.bodyA=Ao.bodyB=null}if(e){for(let s=0,o=os.length;s<o;s+=2)Eo.bodyA=this.getBodyById(os[s]),Eo.bodyB=this.getBodyById(os[s+1]),this.dispatchEvent(Eo);Eo.bodyA=Eo.bodyB=null}rs.length=os.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(rs,os),n){for(let s=0,o=rs.length;s<o;s+=2){let a=this.getShapeById(rs[s]),l=this.getShapeById(rs[s+1]);as.shapeA=a,as.shapeB=l,a&&(as.bodyA=a.body),l&&(as.bodyB=l.body),this.dispatchEvent(as)}as.bodyA=as.bodyB=as.shapeA=as.shapeB=null}if(i){for(let s=0,o=os.length;s<o;s+=2){let a=this.getShapeById(os[s]),l=this.getShapeById(os[s+1]);ls.shapeA=a,ls.shapeB=l,a&&(ls.bodyA=a.body),l&&(ls.bodyB=l.body),this.dispatchEvent(ls)}ls.bodyA=ls.bodyB=ls.shapeA=ls.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new ai;var Xh=new mi,Mn=globalThis.performance||{};if(!Mn.now){let r=Date.now();Mn.timing&&Mn.timing.navigationStart&&(r=Mn.timing.navigationStart),Mn.now=()=>Date.now()-r}new T;var wM={type:"postStep"},AM={type:"preStep"},wo={type:Zt.COLLIDE_EVENT_NAME,body:null,contact:null},EM=[],TM=[],CM=[],RM=[],rs=[],os=[],Ao={type:"beginContact",bodyA:null,bodyB:null},Eo={type:"endContact",bodyA:null,bodyB:null},as={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ls={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var cs=new URL("modelo/",import.meta.url).href,Kn=(r,t,e)=>new $(r,e,-t),Es=Kn(0,-4.35,1.62),IM=Kn(0,1.5,1.3),ou=2.45,qi=2.75,Zs=[-1.13,-.28,.03],Ts=[1.16,-.34,-.045],Xi=matchMedia("(prefers-reduced-motion:reduce)").matches,ec=r=>r*r*(3-2*r),Jn=(r,t,e)=>Math.min(e,Math.max(t,r)),PM="#15110f",sp=.86,Tn=.2,LM={g:2.2,m:.5,p:.1},au={g:.47,m:.28,p:.127},NM=[{x:-.165,y:.672,r:.06},{x:.1562,y:.6791,r:.0625}],On={p:Kn(0,1.62,.182),h:1.42},rp=Kn(.8,.5,-.36).normalize(),FM=[7.5,5.2,3.15],op=[[Kn(-1.05,-.35,2.2),4.8],[Kn(1.12,-.45,2.28),4.8],[Kn(-1.24,.3,1.24),1.6]],lu=[[0,[.05,.07,.14],[0,0,0],1.5],[5.2,[.05,.07,.14],[0,0,0],1.5],[6.4,[.3,.36,.55],[.12,.05,.03],1.05],[7.6,[.8,.88,1.05],[.55,.5,.5],.6],[10,[1.35,1.35,1.38],[.8,.95,1.25],.4],[14,[1.3,1.3,1.3],[.95,1.05,1.25],.5],[16.4,[1,1,1],[1,1,1],1],[17.8,[.62,.55,.66],[.9,.55,.32],1.15],[18.8,[.2,.22,.44],[.1,.03,.012],1.35],[20,[.05,.07,.14],[0,0,0],1.5],[24,[.05,.07,.14],[0,0,0],1.5]];function ap(r){let t=r.getHours()+r.getMinutes()/60,e=lu.findIndex(l=>l[0]>t),[n,i]=[lu[e-1],lu[e]],s=(t-n[0])/(i[0]-n[0]),o=(l,c)=>l+(c-l)*s,a=o(n[3],i[3]);return{cielo:n[1].map((l,c)=>o(l,i[1][c])),sol:n[2].map((l,c)=>o(l,i[2][c])),lampara:[a,a,a]}}var Co=`uniform sampler2D color;
  vec3 corte(vec3 p, float b){ return texture2D(color, vec2((b * 32. + p.r * 31. + .5) / 1024., (p.g * 31. + .5) / 32.)).rgb; }
  vec3 tono(vec3 x){ vec3 p = clamp((log2(max(x, 0.) + 1. / 1024.) + 10.) / 16., 0., 1.); float b = p.b * 31., i = min(floor(b), 30.); return mix(corte(p, i), corte(p, i + 1.), b - i); }`,cu=`uniform sampler2D fija, viva; uniform mat4 aSol; uniform vec2 paso;
  float tapa(sampler2D m, vec3 s, float e){ float r = 0.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) r += step(s.z - e, texture2D(m, s.xy + vec2(i, j) * paso * 1.3).r); return r / 9.; }`,DM="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",UM="uniform mat4 vista; varying vec4 q; varying vec3 w; varying vec2 v; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; v = uv; q = vista * p; gl_Position = projectionMatrix * viewMatrix * p; }",BM=`varying vec4 q; varying vec3 w; varying vec2 v; uniform sampler2D base, sol, mascara, mapa, tabla, tablaSol; uniform vec4 recorte; uniform vec3 tinte; uniform float escala, conSol; ${Co} ${cu}
  void main(){
    vec2 u = (q.xy / q.w * .5 + .5 - recorte.xy) / recorte.zw;
    #ifdef MASCARA
      if (texture2D(mascara, u).r < .5) discard;
    #endif
    vec3 x = texture2D(base, u).rgb, xs = texture2D(sol, u).rgb;
    #ifdef MESAS
      // Las mesas se hornearon desde arriba: vistas desde la entrada, lo que tienen encima quedaba impreso en la madera.
      bool der = w.x > 0.; vec3 c = der ? vec3(${Ts.join(", ")}) : vec3(${Zs.join(", ")}); vec2 d = vec2(w.x, -w.z) - c.xy;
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
  }`,OM=`attribute vec4 rr, gg, bb; varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto;
  void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec4 p = m * vec4(position, 1.); w = p.xyz; n = normalize(mat3(m) * normal); v = uv; r4 = rr; g4 = gg; b4 = bb; alto = position.y + ${Tn.toFixed(2)}; gl_Position = projectionMatrix * viewMatrix * p; }`,zM=`varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto; uniform sampler2D mapa, ambiente; uniform vec3 aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], rango, conSol; ${Co} ${cu}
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
  }`,VM=`void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.); }`;async function ZA(r,{alTocar:t,alPintar:e,alAcercar:n,alDesordenar:i,alAvanzar:s}){let o=document.createElement("canvas"),a=document.createElement("div");o.setAttribute("aria-hidden","true"),a.className="letreros";let l=new Fl({canvas:o,antialias:!0,powerPreference:"high-performance"});l.toneMapping=pi,l.autoClear=!0,l.setClearColor("#0d0d0e");let c=new ms,h=new Gn(62,1,.05,30),f=new ao,u=new ro,p=0,m=null,y=1,g=1,x=!0,_=null,I=!1,S={x:0,y:0,tx:0,ty:0},R=async M=>{let b=await fetch(cs+M);if(!b.ok)throw new Error("No est\xE1 "+M);return b},[A,v,C]=await Promise.all([R("taller.json").then(M=>M.json()),R("formas.bin").then(M=>M.arrayBuffer()),u.loadAsync(cs+"tono.png")]);C.generateMipmaps=!1,C.minFilter=C.magFilter=xn;let d=new Uint32Array(v,0,1)[0],U=JSON.parse(new TextDecoder().decode(new Uint8Array(v,4,d))),X={u2:Uint16Array,u4:Uint32Array,f4:Float32Array},J=([M,b,L])=>new X[L](v,4+d+M,b);function D(M){let b=U[M],L=new ni,V=J(b.p);if(b.s){let K=new Float32Array(V.length);for(let pt=0;pt<V.length;pt++)K[pt]=V[pt]/65535*b.s[pt%3]+b.a[pt%3];L.setAttribute("position",new gn(K,3))}else{let K=new Float32Array(V);for(let pt=1;pt<K.length;pt+=3)K[pt]-=Tn;L.setAttribute("position",new gn(K,3)),L.setAttribute("normal",new gn(J(b.n),3)),L.setAttribute("uv",new gn(J(b.u),2))}return L.setIndex(new gn(J(b.i),1)),L}let F=M=>new Me().set(...M.flat()).multiply(new Me().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1)),W=F(A.entrada),O=F(A.cara),k=new ts(new Uint8Array([255,255,255,255]),1,1),nt=new ts(new Uint8Array([0,0,0,255]),1,1);k.needsUpdate=nt.needsUpdate=!0;let Z=2048,lt=new ks(-4.2,4.2,4.2,-4.2,.1,16),_t=Kn(0,.2,1.2);lt.position.copy(_t).addScaledVector(rp,-8),lt.lookAt(_t),lt.updateMatrixWorld(),lt.updateProjectionMatrix();let mt=new Me().multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),ee=M=>{let b=new Un(M,M,{depthTexture:new bi(M,M,ri),minFilter:He,magFilter:He});return b.depthTexture.minFilter=b.depthTexture.magFilter=He,b},ct=ee(Z),Ct=ee(Z),Dt=new vn({vertexShader:VM,fragmentShader:"void main(){ gl_FragColor = vec4(1.); }",side:In}),Ot={color:{value:C},fija:{value:ct.depthTexture},viva:{value:Ct.depthTexture},aSol:{value:mt},paso:{value:new fe(1/Z,1/Z)},conSol:{value:0}},bt=new je(new Zn(2,2),new vn({vertexShader:DM,depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},c:{value:null},ka:{value:new $},kb:{value:new $},kc:{value:new $},e:{value:1},raiz:{value:1/2.2}},fragmentShader:"varying vec2 v; uniform sampler2D a, b, c; uniform vec3 ka, kb, kc; uniform float e, raiz; vec3 l(sampler2D t){ return pow(texture2D(t, v).rgb, vec3(2.2)); } void main(){ gl_FragColor = vec4(pow(min((l(a) * ka + l(b) * kb + l(c) * kc) / e, 1.), vec3(raiz)), 1.); }"}));bt.frustumCulled=!1;let ie=new ms,ke=new ks(-1,1,1,-1,0,1);ie.add(bt);let Nt=ap(new Date),ce=Date.now(),Ee=M=>Math.max(...Nt[M])>=.2,re=()=>Math.max(...Nt.sol)>.02,We=async(M,b)=>{let L=!Ee(b)&&M!=="papel"&&M!=="ambiente",V=pt=>u.loadAsync(`${cs}${M}-${b}${pt?"-s":""}.jpg`),K=await V(L).catch(()=>V(!L));return K.generateMipmaps=!1,K.minFilter=xn,K};function Le(M,b,L,V=1/2.2){let K=bt.material.uniforms;["a","b","c"].forEach((pt,yt)=>{K[pt].value=b[yt]?.[0]||nt,K["k"+pt].value.set(...b[yt]?.[1]||[0,0,0])}),K.e.value=L,K.raiz.value=V,l.setRenderTarget(M),l.render(ie,ke),l.setRenderTarget(null)}let qe=5,le={},cn=(M,b,L={})=>new Un(M,b,{depthBuffer:!1,minFilter:xn,magFilter:xn,...L});async function Xe(M){let b=A.capas[M].k,L=Qe=>Nt[Qe].map(pn=>pn*b[Qe]),V=le[M],[K,pt,yt]=await Promise.all([We(M,"cielo"),We(M,"lampara"),re()?We(M,"sol"):null]),Wt=Math.max(K.image.width,pt.image.width),Rt=Math.max(K.image.height,pt.image.height),ae=V.mat.uniforms;V.base?.dispose(),V.sol?.dispose();let Ne=["mesas","capa2","capa4","papel"].includes(M)?{generateMipmaps:!0,minFilter:Si,anisotropy:M==="mesas"?8:4}:{};V.base=cn(Wt,Rt,Ne),Le(V.base,[[K,L("cielo")],[pt,L("lampara")]],qe),ae.base.value=V.base.texture,yt?(V.sol=cn(yt.image.width,yt.image.height,Ne),Le(V.sol,[[yt,L("sol")]],qe),ae.sol.value=V.sol.texture):(V.sol=null,ae.sol.value=nt);for(let Qe of[K,pt,yt])Qe?.dispose()}let Oe=(M,b,L={},V={})=>new vn({vertexShader:UM,fragmentShader:BM,side:In,defines:V,uniforms:{...Ot,vista:{value:b},recorte:{value:new Pe(...A.capas[M].r)},base:{value:nt},sol:{value:nt},escala:{value:qe},tinte:{value:new $(1,1,1)},...L}}),bn=[],Cn=0,j=8,un=()=>s(Math.min(1,++Cn/j)),Se=[["capa0",W],["capa1",W],["capa2",W],["capa4",W],["cara",O]].map(async([M,b])=>{let L=M==="capa1"||M==="capa2",V=L&&await u.loadAsync(cs+M+"-m.png");le[M]={mat:Oe(M,b,V?{mascara:{value:V}}:{},V?{MASCARA:1}:{})},await Xe(M);let K=new je(D(M==="cara"?"capa3":M),le[M].mat);K.frustumCulled=!1,c.add(K),bn.push(K),un()});le.papel={mat:Oe("papel",W,{},{MAPA:1})};let Ce=cn(1024,512,{generateMipmaps:!0,minFilter:Si,wrapS:pr}),vt=12;async function ze(){let[M,b,L]=await Promise.all(["cielo","lampara","sol"].map(K=>We("ambiente",K))),V=A.capas.ambiente.k;Le(Ce,[[M,Nt.cielo.map(K=>K*V.cielo)],[b,Nt.lampara.map(K=>K*V.lampara)],[L,Nt.sol.map(K=>K*V.sol)]],vt,.5);for(let K of[M,b,L])K.dispose()}le.mesas={mat:Oe("mesas",W)},Se.push(Promise.all([Xe("mesas"),Se[3]]).then(()=>{let M=le.capa4.mat.uniforms,b=new je(D("capa5"),Oe("capa4",W,{base:M.base,sol:M.sol,tabla:le.mesas.mat.uniforms.base,tablaSol:le.mesas.mat.uniforms.sol},{MESAS:1}));b.frustumCulled=!1,c.add(b),bn.push(b),un()})),await Promise.all([...Se,Xe("papel").then(un),ze().then(un)]),Ot.conSol.value=re()?1:0;let $t=new ms;for(let M of bn){let b=new je(M.geometry,Dt);b.frustumCulled=!1,$t.add(b)}l.setRenderTarget(ct),l.render($t,lt),l.setRenderTarget(Ct),l.clear(),l.setRenderTarget(null);let Jt={g:D("dg"),m:D("dm"),p:D("dp")},N={...Ot,ambiente:{value:Ce.texture},rango:{value:vt},aLuz:{value:rp.clone().negate()},kSol:{value:new $},kLam:{value:new $},focos:{value:op.map(M=>M[0])},fuerza:{value:op.map(M=>M[1])}},w=A.sondas.map(M=>({p:Kn(...M.p),c:M.c})),Q=new Float32Array(12);function gt(M){let b=0;Q.fill(0);for(let L of w){let V=1/(L.p.distanceToSquared(M)+.06)**2;b+=V;for(let K of["cielo","sol","lampara"])for(let pt=0;pt<3;pt++)for(let yt=0;yt<4;yt++)Q[pt*4+yt]+=V*Nt[K][pt]*L.c[K][pt][yt]}for(let L=0;L<12;L++)Q[L]/=b;return Q}let ut=new Map,At="abcdefgh",Et=new Map,ot=(M,b)=>{let L=`d-${At[M%8]}-${b==="g"?"0":b==="m"?"2m":"2"}.jpg`;if(!Et.has(L)){let V=u.load(cs+L,()=>sn());V.anisotropy=4,V.flipY=!0,Et.set(L,V)}return Et.get(L)};function ht(M,b,L){let V=M+b,K=ut.get(V);if(K&&K.malla.instanceMatrix.count>=L)return K;let pt=Math.max(8,Math.ceil(L*1.5)),yt=Jt[M].clone(),Wt={};for(let Ne of["rr","gg","bb"])Wt[Ne]=new Os(new Float32Array(pt*4),4),Wt[Ne].setUsage(Er),yt.setAttribute(Ne,Wt[Ne]);let Rt=new zs(yt,K?.malla.material||new vn({vertexShader:OM,fragmentShader:zM,uniforms:{...N,mapa:{value:ot(b,M)}}}),pt);Rt.frustumCulled=!1,Rt.count=0,Rt.instanceMatrix.setUsage(Er);let ae=new zs(Jt[M==="g"?"m":M],Dt,pt);return ae.instanceMatrix=Rt.instanceMatrix,ae.frustumCulled=!1,ae.count=0,K&&(c.remove(K.malla),Mt.remove(K.eco),K.malla.dispose()),K={malla:Rt,eco:ae,at:Wt,lista:[]},c.add(Rt),Mt.add(ae),ut.set(V,K),K}let Mt=new ms,Bt=(()=>{let M=document.createElement("canvas");M.width=M.height=64;let b=M.getContext("2d"),L=b.createRadialGradient(32,32,0,32,32,32);return L.addColorStop(0,"rgba(0,0,0,.8)"),L.addColorStop(.35,"rgba(0,0,0,.55)"),L.addColorStop(.7,"rgba(0,0,0,.16)"),L.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=L,b.fillRect(0,0,64,64),new yr(M)})(),z=null,at=new Zn(1,1).rotateX(-Math.PI/2),dt=new tc({gravity:new T(0,-9.8,0)});dt.broadphase=new Yl(dt),dt.allowSleep=!0,dt.solver.iterations=10,dt.defaultContactMaterial.friction=.5,dt.defaultContactMaterial.restitution=.18,dt.defaultContactMaterial.contactEquationStiffness=5e6;let xt=new Zt({mass:0}),It=Nu(),ft=(M,b,L,V,K,pt,yt=0)=>{It.agregar(M,L,-b,V,K,pt,yt),xt.addShape(new Lr(new T(V/2,pt/2,K/2)),new T(M,L,-b),new Pn().setFromEuler(0,yt,0))};ft(0,0,-.5,9,14,1),ft(0,0,4.05,9,14,1),ft(0,ou+.5,2,9,1,6),ft(-qi-.5,0,2,1,14,6),ft(qi+.5,0,2,1,14,6);let B=new Zt({mass:0});B.addShape(new Lr(new T(4.5,3,.5)),new T(0,2,3.5)),dt.addBody(B);for(let[M,b,L]of[Zs,Ts]){ft(M,b,.724,.92,2.05,.042,L);for(let V of[-1,1])ft(M-Math.sin(L)*V*.82,b+V*.82,.35,.74,.06,.7,L)}ft(-.55,.62,.089,.175,.175,.178),ft(-.36,.55,.069,.144,.144,.138);for(let[M,b,L]of[[-1.05,-.35,2.2],[1.12,-.45,2.28]])ft(M,b,L+.08,.34,.34,.16),ft(M,b,(L+.16+3.55)/2,.006,.006,3.55-L-.16);ft(-2.12,.95,.36,.32,.32,.72),ft(-2.12,.95,1.17,.69,.77,.92),ft(-2.02,2.22,.56,.8,.08,1.05),ft(-1.49,.33,.76,.17,.17,.03),ft(-1.54,.36,.96,.14,.11,.38),ft(-1.39,.29,1.24,.39,.08,.22,-.52),ft(-1.23,.19,1.26,.17,.17,.17),ft(-.87,.06,.86,.1,.1,.23),ft(-1.26,.1,.86,.1,.1,.23),ft(-.82,-.15,.8,.1,.1,.11),ft(.85,.005,.86,.1,.1,.23),ft(1.4,-1.07,.8,.1,.1,.11),ft(.08,1.632,.09,1.62,1.14,.182);for(let M of[.12,.52,.92,1.36,1.8,2.2])ft(1.47,2.25,M,1.04,.34,.03);ft(1.47,2.3,.3,1,.28,.33),ft(1.32,2.3,.7,.68,.28,.33),ft(1.24,2.33,1.07,.54,.2,.27),ft(1.72,2.33,1.51,.46,.2,.27),ft(1.65,2.25,2.26,.42,.32,.1);for(let M of[.28,.58,.88,1.18,1.48,1.78,2.08])ft(qi-.155,.535,M,.3,2.97,.026),ft(qi-.31,.535,M+.02,.012,2.97,.03);for(let[M,b,L]of[[1.45,1.95,.293],[-.92,-.62,.893],[1.5,1.98,1.193],[1.38,1.95,1.793],[1.55,1.9,.593],[1.6,1.9,1.493]])ft(qi-.14,(M+b)/2,L+.12,.22,b-M,.24);ft(qi-.16,-.72,2.17,.2,.2,.17),ft(-.99,2.05,.4,.5,.44,.82),ft(-2.67,-.5,.5,.26,4.2,.1),ft(.62,-1.05,.245,.3,.3,.49),ft(-1.43,-.17,.83,.22,.28,.165),ft(-1.42,-1,.775,.22,.28,.06),ft(1.45,.07,.82,.22,.28,.15),ft(1.11,-.36,.82,.5,.36,.15,.06),ft(.85,-.83,.83,.15,.15,.17),ft(-.9,-.7,.82,.09,.09,.15),ft(-1.35,-.7,.8,.16,.22,.1),xt.addShape(new Wi(.44*On.h),new T(0,On.p.y+.56*On.h,On.p.z)),xt.addShape(new Wi(.3*On.h),new T(0,On.p.y+.3*On.h,On.p.z)),dt.addBody(xt);let P=new Map,H=[];function G(M,b){let L=new Zt({mass:LM[M]*(b/au[M])**3,linearDamping:.2,angularDamping:.5,sleepSpeedLimit:.2,sleepTimeLimit:.45});L.addShape(new Wi(.425*b),new T(0,(.565-Tn)*b,0)),L.addShape(new Wi(.32*b),new T(0,(.36-Tn)*b,0));for(let[V,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])L.addShape(new Wi(.05*b),new T(V*.13*b,(.05-Tn)*b,K*.13*b));return L}let Y=new T(0,1,0),it=new T;dt.addEventListener("preStep",()=>{for(let M of H){let b=M.b;b.sleepState!==Zt.SLEEPING&&(b.quaternion.vmult(Y,it),it.y<.985?(b.angularVelocity.x-=it.z*.11,b.angularVelocity.z+=it.x*.11,b.sleepState&&it.y<.95&&(M.terco=(M.terco||0)+1)<600&&b.wakeUp(),b.velocity.lengthSquared()>.09&&(M.terco=0)):M.terco=0)}});let rt=new Zt({mass:.16,linearDamping:.3,angularDamping:.55,allowSleep:!1,type:Zt.KINEMATIC}),Tt={id:"espiritu",b:rt,h:Xs};rt.addShape(new Wi(.085),new T(0,.085-Xs*.45,0)),rt.addShape(new Wi(.065),new T(0,.225-Xs*.45,0)),rt.addEventListener("collide",M=>{let b=H.find(Qe=>Qe.b===M.body);if(!b)return;let L=b.b.position,V=rt.position,K=V.x-L.x,pt=V.y-L.y,yt=V.z-L.z,Wt=Math.hypot(K,pt,yt)||1,Rt=b.b.velocity,ae=rt.velocity,Ne=(Rt.x*K+Rt.y*pt+Rt.z*yt)/Wt;Ln.golpe(b,Ne-(ae.x*K+ae.y*pt+ae.z*yt)/Wt,Ne,K/Wt,yt/Wt)});let Ft={b:rt,soltar(M){rt.type=Zt.DYNAMIC,rt.fixedRotation=!M,rt.updateMassProperties()},tomar(){rt.type=Zt.KINEMATIC,rt.velocity.setZero(),rt.angularVelocity.setZero(),rt.quaternion.set(0,0,0,1)},seguir(M,b,L,V){let K=rt.position,pt=V?1/V:0;rt.velocity.set(Jn((M-K.x)*pt,-1,1),Jn((b-K.y)*pt,-1,1),Jn((L-K.z)*pt,-1,1)),K.set(M,b,L),rt.aabbNeedsUpdate=!0},tapa(M,b){rt.shapes[0].collisionFilterMask=M?-1:0,rt.shapes[1].collisionFilterMask=M&&b?-1:0}};function Ht(M){M.b.velocity.setZero(),M.b.angularVelocity.setZero(),M.b.position.set(M.casa.x,M.casa.y+Tn*M.h+.001,M.casa.z),M.b.quaternion.setFromEuler(0,M.vuelta,0),M.b.sleep()}let Kt=A.sitios,qt=(M,b,L,V=0)=>({p:Kn(M,b,L),r:V}),he=[qt(-1.155,.54,.745,.31),qt(1.216,.458,.745,-.345),qt(.2,-.02,0,-.12),qt(.62,-1.05,.491,-.2),qt(1.95,.95,0,-.6),qt(-2.15,-.55,0,.75),qt(1.95,-.2,0,-.7),qt(-2.1,-1.4,0,.8)],Re=[qt(1.2,2.23,2.215,0),qt(2.555,1.75,2.093,-.9),qt(2.555,1.25,2.093,-.95),qt(2.555,.75,2.093,-1),qt(2.555,.25,2.093,-1.1),qt(-2.1,1.75,0,.4),qt(-1.75,-2,0,.6),qt(1.85,1.7,0,-.5)],tn=41,Sn=(M,b)=>(tn=tn*16807%2147483647,M+(b-M)*tn/2147483647),en=([M,b,L],V,K)=>[M+V*Math.cos(L)-K*Math.sin(L),b+V*Math.sin(L)+K*Math.cos(L)],ue=Zs,ve=Ts,dn={piso:[[-.55,.62,.13],[-.36,.55,.11],[.62,-1.05,.24],[.2,-.02,.3],[-.22,-.75,.2],[-2.12,.95,.3],[-1.05,.95,.2],...[.54,-1.1].flatMap(M=>[-1.5,-1.3,-1.1,-.9,-.75].map(b=>[b,M,.1])),...[.48,-1.16].flatMap(M=>[.78,.95,1.15,1.35,1.54].map(b=>[b,M,.1])),[1.35,1.75,.2]],m1:[[-.3,.12,.19],[-.31,-.72,.19],[.27,.33,.08],[-.12,.38,.08],[.24,-.42,.1],[-.22,-.42,.17],[.31,.12,.1],[-.34,.62,.14],[.02,-.9,.08],[.02,-.68,.1],[0,.82,.29]],m2:[[-.2,.06,.21],[.1,.06,.21],[-.2,-.12,.2],[.1,-.12,.2],[-.29,-.5,.15],[.29,.42,.19],[-.33,.36,.08],[.27,-.72,.1],[0,-.72,.17],[.33,-.04,.12],[.02,.8,.29]]},me=[],Yt={piso:[],m1:[],m2:[]};function oe(M,b,L,V,K,pt){for(let yt=0,Wt=0;yt<b*40&&Wt<b;yt++){let Rt=Sn(L,V),ae=Sn(K,pt);if(dn[M].some(jn=>Math.hypot(Rt-jn[0],ae-jn[1])<jn[2]+.055)||Yt[M].some(jn=>Math.hypot(Rt-jn[0],ae-jn[1])<.142))continue;Yt[M].push([Rt,ae]),Wt++;let[Ne,Qe,pn]=M==="piso"?[Rt,ae,0]:[...en(M==="m1"?ue:ve,Rt,ae),.746];me.push(qt(Ne,Qe,pn,Math.atan2(-Ne,Qe+4.35)*.75+Sn(-.45,.45)))}}let Ze=M=>M.forEach(b=>me.push(qt(...b)));oe("piso",5,-.62,.72,-.7,1),oe("m1",2,0,.38,-.9,.9),oe("m2",2,-.38,.1,-.9,.9),Ze([[-.42,1.18,.182,.3],[.42,1.12,.182,-.2],[-2.65,1.05,.55,.9]]),oe("piso",7,-.7,.75,-1.35,1),oe("m1",3,-.38,.38,-.92,.92),oe("m2",3,-.38,.38,-.92,.92),Ze([[-2.65,.5,.55,1.1],[1.1,2.17,1.815,.05],[1.3,2.17,1.815,-.25],[.6,1.62,.182,-.4]]),oe("piso",14,-.75,.8,-1.7,1),oe("m1",4,-.38,.38,-.92,.92),oe("m2",4,-.38,.38,-.92,.92),Ze([[-2.65,-.15,.55,1.2],[-.64,1.62,.182,.4],[1.5,2.17,1.815,-.5],[1.77,2.17,.535,-.4],[1.61,2.17,.935,-.1],[1.35,2.17,1.375,0],[-2.65,-.7,.55,1.2]]),oe("piso",34,-1.6,1.75,-1.9,1),oe("piso",26,-2.35,2.2,-2.1,1.5);let qn=[[1.4,2.02,.293],[-.96,-.56,.893],[1.45,2.02,1.193],[1.33,2.02,1.793],[1.5,2.02,.593],[1.55,2.02,1.493]];for(let M of[2.53,2.665])for(let b of[1.193,.893,1.493,.593,1.793,.293])for(let L=-.86,V=0;L<1.98;L+=.149,V++)qn.some(K=>K[2]===b&&L>K[0]-.05&&L<K[1]+.05)||me.push(qt(M,L,b,-1.25+(V*37%9-4)*.06));oe("piso",90,-2.4,2.35,-2.5,1.9);let zn=[[-.61,1.3,.182,.35],[.73,1.3,.182,-.4],[1.81,2.23,1.815,-.4],[-1.05,.95,0,.4],[2.58,-.3,2.093,-1.1],[-1.05,-1.9,0,.4],[.95,-1.75,0,-.35],[1.35,1.75,0,-.2],[-1.6,1.2,0,.5],[2.05,.4,0,-.8],[-2.2,.1,0,.9],[2.05,-.75,0,-.8],[-2.2,-1.05,0,.9],[1.7,-1.75,0,-.6],[-1.7,-1.9,0,.6]].map(M=>qt(...M)),Ti="illumi.taller.sitios",li=!1;function E(){try{let M=JSON.parse(localStorage.getItem(Ti))||{};for(let b in M){let L=M[b];(!Array.isArray(L)||L.length!==8||!L.every(Number.isFinite)||Math.abs(L[0])>3||L[1]<0||L[1]>3.2||Math.abs(L[2])>3.2)&&delete M[b]}return M}catch{return{}}}function q(){li=!1;let M={},b=L=>Math.round(L*1e4)/1e4;for(let L of H)if(!L.seVa){let{p:V,q:K}=L.corrido||{p:L.b.position,q:L.b.quaternion};M[L.id]=[b(V.x),b(V.y),b(V.z),b(K.x),b(K.y),b(K.z),b(K.w),(L.terminado?1:0)+(L.b.sleepState===Zt.SLEEPING?0:2)]}try{localStorage.setItem(Ti,JSON.stringify(M))}catch{}}function st(M,b){for(let L of P.values()){let V=L.b.position;if(Math.hypot(V.x-M.p.x,V.y-Tn*L.h-M.p.y,V.z-M.p.z)<(b+L.h)*.43)return!1}return!0}function tt(M,b=new Set([M])){for(let L of H)!b.has(L)&&L.b.position.y-M.b.position.y>M.h*.35&&L.b.position.distanceTo(M.b.position)<(L.h+M.h)*.56&&(b.add(L),tt(L,b));return b}let et=[],St=null;function kt(M){wt(),M.corrido=null;let b=tt(M);for(let L of H)!b.has(L)&&L.b.sleepState===Zt.SLEEPING?(L.b.type=Zt.KINEMATIC,et.push(L)):L!==M&&b.has(L)&&L.b.wakeUp()}function wt(){for(let M of et)M.b.type=Zt.DYNAMIC,M.b.velocity.setZero(),M.b.angularVelocity.setZero();et=[],St=null}let Pt=new Map,Xt=new Map;function Qt(M){if(M==null)return[];if(!Xt.has(M)){let b=he[M].p;Xt.set(M,me.filter(L=>L.p.distanceTo(b)<.95).sort((L,V)=>L.p.distanceTo(b)-V.p.distanceTo(b)))}return Xt.get(M)}function ge({grandes:M,hechos:b,viejo:L},V){let K=E(),pt=new Map,yt=new Set,Wt=(Ut,jt)=>{for(let Te of Ut)if(!yt.has(Te))return yt.add(Te),Te;return null},Rt=0,ae=0,Ne=new Map;for(let Ut of M){let jt=Ut.terminado?ae++:Rt++,Te=(Ut.terminado?Re:he)[jt];Te&&(Ut.terminado||Ne.set(Ut.id,jt),pt.set(Ut.id,{...Ut,tam:"g",h:Ut.terminado?.42:au.g,s:Te,otros:Ut.terminado?Re:he}))}let Qe=0;for(let Ut of b){let jt=au[Ut.tam]*(.96+Ut.id.charCodeAt(Ut.id.length-1)%9/100),Te=Qt(Ne.get(Ut.proyecto)),Ri=Ut.tam==="p"?Wt(Te)||Wt(me):Wt(zn);if(!Ri){let Ps=me[me.length-1-Qe%100];Ri={p:Ps.p.clone().setY(.13*(1+Math.floor(Qe/100))),r:Ps.r},Qe++}pt.set(Ut.id,{...Ut,h:jt,s:Ri,otros:Ut.tam==="p"?[...Te,...me]:zn})}for(let[Ut,jt]of P)!pt.has(Ut)&&!jt.seVa&&Ye(jt);let pn=[];for(let[Ut,jt]of pt){let Te=P.get(Ut),Ri=Te&&(Te.tam!==jt.tam||!!Te.terminado!=!!jt.terminado);Ri&&(Ye(Te),Te=null),Te||(Te={id:Ut,tam:jt.tam,h:jt.h,b:G(jt.tam,jt.h),crece:1},jt.tam==="g"&&(Te.ojos=Ve()),pn.push({d:Te,q:jt,cambia:Ri})),Te.kanji=jt.kanji||0,Te.nombre=jt.nombre,Te.titulo=jt.titulo,Te.terminado=jt.terminado,Te.ideal=jt.s,Te.ojos&&Rn?.d!==Te&&hu(Te.ojos,jt.trazos||[])}let jn=Ut=>{dt.addBody(Ut.b),P.set(Ut.id,Ut)};for(let Ut of pn){let jt=!Ut.cambia&&K[Ut.d.id];!jt||!!(jt[7]&1)!=!!Ut.d.terminado||(Ut.listo=!0,Ut.d.casa=Ut.q.s.p,Ut.d.vuelta=Ut.q.s.r,jn(Ut.d),Ht(Ut.d),Ut.d.b.position.set(jt[0],jt[1],jt[2]),Ut.d.b.quaternion.set(jt[3],jt[4],jt[5],jt[6]),Ut.d.b.quaternion.normalize(),jt[7]&2&&Ut.d.b.wakeUp())}for(let{d:Ut,q:jt,cambia:Te,listo:Ri}of pn){if(Ri)continue;let Ps=st(jt.s,Ut.h)?jt.s:jt.otros.find(pc=>st(pc,Ut.h))||jt.s;Ut.casa=Ps.p,Ut.vuelta=Ps.r,jn(Ut),Ht(Ut),(Ut.id===V||Te)&&!Xi&&(Ut.b.position.y+=.55,Ut.crece=Te?1:.02,Ut.b.wakeUp(),Ut.b.angularVelocity.set(Math.random()*5-2.5,0,Math.random()*5-2.5))}Rn?.d!==An&&hu(An.ojos,L||[]),H=[...P.values()];for(let[Ut,jt]of Pt)(!P.has(Ut)||P.get(Ut).terminado)&&(jt.remove(),Pt.delete(Ut));for(let Ut of H)if(Ut.tam==="g"&&!Ut.terminado){let jt=Pt.get(Ut.id);jt||(jt=document.createElement("button"),jt.type="button",jt.append(document.createElement("span")),jt.onclick=()=>fc(P.get(Ut.id)),a.append(jt),Pt.set(Ut.id,jt)),jt.firstChild.textContent=Ut.nombre}Ue(),Xn(!0),Io||(Io=!0,Ln.empezar(),Eu(),dt.addBody(rt)),Oo(),pn.length&&(li=!0),sn(),P.has(V)&&!m&&(de(P.get(V)),Ln.observar(()=>P.get(V)?.b.position))}let zt=null;function de(M){if(M.tam==="g")return;let b=Math.atan2(M.casa.x-Es.x,Es.z-M.casa.z),L=Math.atan(Math.tan(h.fov*Math.PI/360)*h.aspect);S.tx=Math.abs(b)>L*.72?Jn((b-Math.sign(b)*L*.25)/lc,-1,1):0,S.ty=0,zt?.b.remove();let V=document.createElement("span");V.className="recien",V.textContent=M.titulo,a.append(V),zt={d:M,b:V},setTimeout(()=>{zt?.b===V&&(zt=null),V.remove()},5e3)}function Ye(M){for(let b of tt(M))b!==M&&b.b.wakeUp();if(et.length&&wt(),dt.removeBody(M.b),P.delete(M.id),H=H.filter(b=>b!==M),M.ojos)for(let b of M.ojos.ojos)c.remove(b.disco),b.t.dispose()}function Ue(){for(let b of ut.values())b.lista=[];let M=new Map;for(let b of H){let L=b.tam+b.kanji;M.set(L,(M.get(L)||0)+1)}for(let[b,L]of M)ht(b[0],+b.slice(1),L).lista=[];for(let b of H)b.g=ut.get(b.tam+b.kanji),b.n=b.g.lista.push(b)-1;for(let b of ut.values())b.malla.count=b.eco.count=b.lista.length;(!z||z.instanceMatrix.count<H.length)&&(z&&c.remove(z),z=new zs(at,new Mi({map:Bt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Math.max(40,H.length*2)),z.frustumCulled=!1,z.renderOrder=1,c.add(z)),z.count=H.length}let Ie=new Me,$e=new $,Vt=new an,wn=new $,we=new an,Qn=new T,nn=new T,Fr={hit:null};function Ci(M,b,L){Qn.set(M,b,L),nn.set(M,b-3.2,L);let V=0,K=1/0;return dt.raycastAll(Qn,nn,{skipBackfaces:!0},pt=>{pt.body===xt&&pt.distance<K&&(K=pt.distance,V=pt.hitPointWorld.y)}),V}function Xn(M){H.forEach((b,L)=>{if(!M&&b.b.sleepState===Zt.SLEEPING&&b.puesto&&b.crece===1)return;b.puesto=b.b.sleepState===Zt.SLEEPING;let V=b.h*b.crece;$e.copy(b.b.position),Vt.copy(b.b.quaternion),Ie.compose($e,Vt,wn.setScalar(V)),b.g.malla.setMatrixAt(b.n,Ie),b.g.malla.instanceMatrix.needsUpdate=!0;let K=gt($e);b.g.at.rr.setXYZW(b.n,K[0],K[1],K[2],K[3]),b.g.at.gg.setXYZW(b.n,K[4],K[5],K[6],K[7]),b.g.at.bb.setXYZW(b.n,K[8],K[9],K[10],K[11]),b.g.at.rr.needsUpdate=b.g.at.gg.needsUpdate=b.g.at.bb.needsUpdate=!0;let pt=Ci($e.x,$e.y,$e.z),yt=Math.max(0,$e.y-Tn*b.h-pt),Wt=b.h*b.crece*(.82+yt*1.4)*Math.max(0,1-yt*1.6);z.setMatrixAt(L,Ie.compose($e.setY(pt+.003),we,wn.set(Wt,1,Wt))),b.ojos&&rn(b.ojos,b.b.position,b.b.quaternion,V)}),z&&(z.instanceMatrix.needsUpdate=!0),Ot.conSol.value&&_e()}function _e(){l.setRenderTarget(Ct),l.clear(),l.render(Mt,lt),l.setRenderTarget(null)}let hn=new je(Jt.g,new Mi({side:In}));hn.updateMatrixWorld();let Vn=NM.map(M=>{let b=(yt,Wt)=>(f.set(new $(M.x+yt,M.y+Wt-Tn,3),new $(0,0,-1)),f.intersectObject(hn)[0]?.point.clone()||new $(M.x+yt,M.y+Wt-Tn,.4)),L=M.r*.9,V=b(-L,-L/2),K=b(L,-L/2).sub(V).cross(b(0,L).sub(V)).normalize();return{p:b(0,0).addScaledVector(K,.006),q:new an().setFromUnitVectors(new $(0,0,1),K),r:M.r}});function Ve(){return{trazos:[],ojos:Vn.map(M=>{let b=document.createElement("canvas");b.width=b.height=192;let L=new yr(b);L.colorSpace=kn;let V=new je(new io(M.r,36),new Mi({map:L,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return V.renderOrder=2,V.visible=!1,c.add(V),{hoja:b,t:L,disco:V}})}}function rn(M,b,L,V){M.ojos.forEach((K,pt)=>{K.disco.position.copy(Vn[pt].p).multiplyScalar(V).applyQuaternion(L).add(b),K.disco.quaternion.copy(L).multiply(Vn[pt].q),K.disco.scale.setScalar(V),K.disco.updateMatrixWorld()})}let An={id:"daruma",tam:"g",h:On.h,ojos:Ve(),b:{position:On.p.clone().setY(On.p.y+Tn*On.h),quaternion:new an},vuelta:0,fijo:!0};rn(An.ojos,An.b.position,An.b.quaternion,On.h);function hs(M,b,L=1){let{hoja:V,t:K,disco:pt}=M.ojos[b],yt=V.getContext("2d"),Wt=M.trazos.filter(Rt=>Rt.ojo===b);yt.setTransform(1,0,0,1,0,0),yt.clearRect(0,0,192,192),yt.translate(96,96),yt.scale(96,96),yt.save(),yt.beginPath(),yt.arc(0,0,sp+.02,0,7),yt.clip(),yt.fillStyle=yt.strokeStyle=PM,yt.lineCap=yt.lineJoin="round",Wt.forEach((Rt,ae)=>{let Ne=ae===Wt.length-1?L:1;if(yt.beginPath(),Rt.puntos.length<2){for(let Qe=0;Qe<=48;Qe++){let pn=Qe/48*Math.PI*2,jn=Ne*(sp-.03+.013*Math.sin(pn*3+1)+.009*Math.sin(pn*7));yt.lineTo(Math.cos(pn)*jn,Math.sin(pn)*jn)}yt.fill()}else yt.lineWidth=.36,Rt.puntos.forEach(([Qe,pn])=>yt.lineTo(Qe/100,pn/100)),yt.stroke()}),yt.restore(),K.needsUpdate=!0,pt.visible=Wt.length>0,sn()}function hu(M,b){JSON.stringify(b)!==JSON.stringify(M.trazos)&&(M.trazos=structuredClone(b),M.ojos.forEach((L,V)=>hs(M,V)))}function lp(M,b){if(Xi)return hs(M,b);let L=performance.now(),V=()=>{let K=Math.min(1,(performance.now()-L)/450);hs(M,b,.15+.85*(1-(1-K)**3)),K<1&&requestAnimationFrame(V)};V()}let Cs=new Map,uu=new ts(new Uint8Array([214,198,158,255]),1,1);uu.needsUpdate=!0;let cp=[...Kt.afiches.map((M,b)=>({...M,n:b})),{n:24,f:"p_atkins.jpg",w:.5,z:2.88,y:1.35,muro:1},{n:25,f:"q_senal.jpg",w:.6,z:2.86,y:.55,muro:1},{n:26,f:"q_ventana.jpg",w:.5,z:2.88,y:-.25,muro:1}],nc=(M,b=1)=>{let L=Oe("papel",W,{},{MAPA:1});return L.uniforms={...le.papel.mat.uniforms,mapa:{value:M},tinte:{value:new $(b,b,b)}},L},hp=nc(uu),up=nc(k,.012),dp=new Mi({map:Bt,transparent:!0,depthWrite:!1,opacity:.5});async function fp(M){for(let b of cp){let L=M.get(b.n),V=L?.vacio?"vacio":L?.src||b.f,K=Cs.get(b.n);if(K?.clave===V)continue;if(K){c.remove(K.grupo);for(let yt of K.grupo.children)yt.geometry.dispose();K.imagen?.dispose(),K.t?.dispose()}let pt={clave:V,grupo:new di,a:b,cuando:L?.src?L.cuando||"0":""};if(Cs.set(b.n,pt),V==="vacio"){pt.w=b.w,pt.h=b.w*1.3,du(),sn();continue}u.loadAsync(L?.src||new URL("afiches/"+b.f,import.meta.url).href).then(yt=>{if(Cs.get(b.n)!==pt)return yt.dispose();let Wt=yt.image.naturalHeight/yt.image.naturalWidth,Rt=b.w*b.w*(L?1.35:Wt),ae=L?Math.sqrt(Rt/Wt):b.w,Ne=ae*Wt,Qe=b.marco&&!L;pt.t=yt,yt.anisotropy=4,pt.w=ae,pt.h=Ne,pt.grueso=Qe?.026:pp;let pn=(Ut,jt,Te,Ri,Ps,pc=0)=>{let zo=new je(Ut,jt);return zo.position.set(Te,Ri,Ps),zo.rotation.z=pc,pt.grupo.add(zo),zo},jn=pn(new Zn(ae*1.16,Ne*1.12),dp,.012,-.018,.001);if(jn.renderOrder=0,Qe&&pn(new es(ae+.05,Ne+.05,.02),up,0,0,.012),pt.imagen=nc(yt),pn(new Zn(ae,Ne),pt.imagen,0,0,Qe?.0235:.0025),!Qe)for(let[Ut,jt]of[[-1,1],[1,1],[-1,-1],[1,-1]])(jt>0||(b.n*7+Ut)%5>1)&&pn(new Zn(.056,.02),hp,Ut*(ae/2-.012),jt*(Ne/2-.008),.0037,-Ut*jt*(.55+b.n*13%7*.08));du(),c.add(pt.grupo),sn(),K&&L?.src&&Ln.observar(()=>Cs.get(b.n)===pt?pt.p:null)}).catch(()=>{})}}let pp=.005;function du(){let M=[];for(let b of[...Cs.values()].filter(L=>L.w).sort((L,V)=>(L.cuando?1:0)-(V.cuando?1:0)||(L.cuando<V.cuando?-1:L.cuando>V.cuando?1:0)||(V.a.y||0)*!V.a.muro-(L.a.y||0)*!L.a.muro||L.a.n-V.a.n)){let L=b.a,V=Math.abs(Math.sin(L.r||0)),K=Math.cos(L.r||0),pt=(b.w*K+b.h*V)/2+.03,yt=(b.h*K+b.w*V)/2+.03,Wt=L.muro?L.y:L.x,Rt=0;if(b.clave!=="vacio"){for(let ae of M)!ae.muro==!L.muro&&Math.abs(ae.x-Wt)<ae.an+pt&&Math.abs(ae.z-L.z)<ae.al+yt&&(Rt=Math.max(Rt,ae.sale+ae.grueso));M.push({muro:L.muro,x:Wt,z:L.z,an:pt,al:yt,sale:Rt,grueso:b.grueso})}mp(b,Rt)}}function mp(M,b){let L=M.a,V=.004+b;M.p=L.muro?Kn(qi-V,L.y,L.z):Kn(L.x,ou-V,L.z),M.q=new an().setFromEuler(new fi(0,L.muro?-Math.PI/2:0,-(L.r||0),"YXZ")),M.grupo.position.copy(M.p),M.grupo.quaternion.copy(M.q)}let gp={cielo:[.4089,.5839,.4384],sol:[.6534,.7216,.5954],luces:[.1817,3.146,1.1823]},fu=2.4,pu=[null,null,null],mu=await u.loadAsync(cs+"afuera-m.webp");mu.anisotropy=4;let gu=()=>Jn((.62-Nt.cielo[0])/.5,0,1);async function xu(){let M=gu();await Promise.all(pu.map(async(b,L)=>{let[V,K,pt]=await Promise.all([u.loadAsync(`${cs}afuera-cielo${L}.webp`),re()?u.loadAsync(`${cs}afuera-sol${L}.webp`):null,M>0?u.loadAsync(`${cs}afuera-luces${L}.webp`):null]),yt=cn(V.image.width,V.image.height,{generateMipmaps:!0,minFilter:Si,anisotropy:4}),Wt=(Rt,ae)=>Rt.map(Ne=>Ne*gp[ae][L]);Le(yt,[[V,Wt(Nt.cielo.map(Rt=>Rt*.58),"cielo")],K&&[K,Wt(Nt.sol,"sol").map(Rt=>Rt*2.1)],pt&&[pt,Wt([.85*M,.85*M,.85*M],"luces")]].map(Rt=>Rt||void 0),fu);for(let Rt of[V,K,pt])Rt?.dispose();b?.dispose(),pu[L]=yt,Ur.material.uniforms["f"+L].value=yt.texture}))}let Dr=[33.5,5].map(M=>M*Math.PI/180),ic=new $(-Math.sin(Dr[0])*Math.cos(Dr[1]),Math.sin(Dr[1]),-Math.cos(Dr[0])*Math.cos(Dr[1])),vu=new $().crossVectors(ic,new $(0,1,0)).normalize(),xp=new $().crossVectors(vu,ic),Ur=new je(new Zn(14,9),new vn({uniforms:{color:Ot.color,f0:{value:nt},f1:{value:nt},f2:{value:nt},m:{value:mu},ojo:{value:Es},fr:{value:ic},de:{value:vu},ar:{value:xp},alto:{value:new $},bajo:{value:new $},n:{value:0},lam:{value:new $}},vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 w; uniform sampler2D f0, f1, f2, m; uniform vec3 ojo, fr, de, ar, alto, bajo, lam; uniform float n; ${Co}
      float az(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float ru(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + vec2(1, 1)), f.x), f.y); }
      float nube(vec2 p){ return ru(p) * .5 + ru(p * 2.1 + 3.) * .27 + ru(p * 4.3 + 7.) * .15 + ru(p * 9. + 1.) * .08; }
      vec2 en(vec3 d, float D){ vec3 q = cameraPosition - ojo, p = q + d * ((D - dot(q, fr)) / dot(d, fr)); return .5 + .5 * vec2(dot(p, de), dot(p, ar)) / (D * vec2(.36397, .42463)); }
      vec3 l(sampler2D t, vec2 u){ return pow(texture2D(t, u).rgb, vec3(2.2)) * ${fu.toFixed(1)}; }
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
      }`}));Ur.position.copy(Kn(-3.1,.5,2.4)),Ur.rotation.y=Math.PI/2,c.add(Ur);let _u=new di,sc=new vn({uniforms:{color:Ot.color,cie:{value:new $},lam:{value:new $}},vertexShader:"varying vec3 n; void main(){ n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n; uniform vec3 cie, lam; ${Co} void main(){ gl_FragColor = vec4(tono(.0015 + cie * (abs(n.z) > .5 ? .014 : .003) + lam * vec3(.0025, .0017, .001)), 1.); }`}),yu=(M,b,L,V)=>{let K=new je(new es(.058,V,L),sc);K.position.copy(Kn(-2.78,M,b)),_u.add(K)};for(let M=0;M<6;M++)yu(-2.6+4.15*M/5,1.825,.04,2.55);for(let M of[.565,1.75,3.085])yu(-.525,M,4.15,.04);c.add(_u);function Mu(){N.kSol.value.set(...FM.map((Rt,ae)=>Rt*Nt.sol[ae])),N.kLam.value.set(...Nt.lampara);let M=Ur.material.uniforms,b=gu(),L=Nt.sol[0],V=Jn(1.15-Math.abs(Nt.cielo[0]-.8)*1.9,0,1)*(L>.02?1:.3),[K,pt,yt]=Nt.cielo,Wt=1-.55*b;M.alto.value.set(Wt*K*(.13+.12*V),Wt*pt*(.31+.02*V),Wt*yt*.74),M.bajo.value.set(K*(.6+.7*V)+b*.05,pt*(.86-.02*V)+b*.034,yt*(1.08-.62*V)+b*.032),M.n.value=b,M.lam.value.set(...Nt.lampara),sc.uniforms.cie.value.set(...Nt.cielo),sc.uniforms.lam.value.set(...Nt.lampara)}Mu(),await xu();let Ro=Ff({TONO:Co,SOMBRA:cu,uniformes:N,mancha:Bt});c.add(Ro.todo),Mt.add(Ro.eco);let vp=[...dn.piso.filter(M=>M[2]!==.3||M[0]<0).map(([M,b,L])=>[M,-b,L]),...[Zs,Ts].flatMap(([M,b,L])=>[-1,1].map(V=>[M-Math.sin(L)*V*.82,-(b+V*.82),.37,.04])),[.08,-1.632,.81,.57],[1.47,-2.25,.55,.2],[qi-.2,-.535,.2,1.5]],Rs=(M,b,L)=>{let[V,K]=en(M,b,L);return[V,-K,.745]},_p={ventana:[-.3,.2,.75,1.3].map(M=>[-2.61,M,.55]),mesa:[Rs(Zs,.1,-.2),Rs(Zs,.38,-.55),Rs(Zs,.36,.55),Rs(Ts,-.36,-.72),Rs(Ts,-.1,.42),Rs(Ts,.24,-.45),Rs(Ts,-.06,.69),[.545,1.05,.491]],vista:[[0,On.p.z+.06,On.p.y+On.h],[1.3,-2.17,1.815]],escondite:[[.55,-1.98,.182],[-.55,-1.98,.182],[-.45,-.86,0]],papeles:[[-.28,1.12,0],[.1,1.28,0],[-.42,.92,0]]},bu=(M,b)=>{let L=null;return dt.raycastAll(Qn.copy(M),nn.copy(b),{},V=>{V.body===xt&&(!L||V.distance<L.distance)&&(L={distance:V.distance,y:V.hitPointWorld.y})}),L},Yi=new Map;function yp(M,b,L){if(!P.has(M.id)||on===M)return;let V=M.b;Yi.has(M)||Yi.set(M,{p:V.position.clone(),q:V.quaternion.clone(),t:0}),Yi.get(M).t=0,V.wakeUp(),V.angularVelocity.x+=L*6,V.angularVelocity.z-=b*6,V.velocity.x+=b*.1,V.velocity.z+=L*.1}function Mp(M){for(let[b,L]of Yi){if(!P.has(b.id)||on===b||b.b.position.distanceTo(L.p)>.3){Yi.delete(b);continue}if(L.t+=M,L.t<1.5)continue;let V=Math.min(1,(L.t-1.5)/.8),K=b.b.position;K.x+=(L.p.x-K.x)*V*.2,K.z+=(L.p.z-K.z)*V*.2,b.b.quaternion.slerp(L.q,V*.2,b.b.quaternion),V===1&&(K.copy(L.p),b.b.quaternion.copy(L.q),b.b.velocity.setZero(),b.b.angularVelocity.setZero(),b.b.sleep(),b.puesto=!1,Yi.delete(b),Xn(!1))}}let bp=new $,Sp=new $,Ln=Df(Ro,{tramo:It.pasa,ocupado:vp,sitios:_p,camara:h,toque:yp,cuerpo:Ft,cima(M){if(!P.has(M.id))return null;let b=M.b.position,L=(.985-Tn)*M.h;return M.b.quaternion.vmult(Y,it),{x:b.x+it.x*L,y:b.y+it.y*L,z:b.z+it.z*L,ux:it.x,uy:it.y,uz:it.z}},corre(M,b){b?M.corrido=null:M.corrido||={p:M.b.position.clone(),q:M.b.quaternion.clone()}},solo:()=>Is>150,darumas:()=>H.map(M=>({d:M,x:M.b.position.x,y:M.b.position.y-Tn*M.h,z:M.b.position.z,h:M.h,v:M.b.sleepState===Zt.SLEEPING||Yi.has(M)?0:M.b.velocity.length(),preso:M===on})),alto:(M,b,L)=>bu(bp.set(M,b,L),Sp.set(M,-.2,L))?.y??0,pasa:(M,b)=>!bu(M,b)},gt,{quieto:Xi}),rc=0,Io=!1;async function Su(){if(!(Date.now()-ce<15*6e4)){ce=Date.now(),Nt=ap(new Date),Ot.conSol.value=re()?1:0,Mu();for(let M of Object.keys(le))await Xe(M).catch(()=>{});for(let M of Cs.values())for(let b of M.grupo.children)b.material.uniforms?.base&&(b.material.uniforms.base=le.papel.mat.uniforms.base,b.material.uniforms.sol=le.papel.mat.uniforms.sol);await xu().catch(()=>{}),await ze().catch(()=>{}),Xn(!0),Io&&Ln.volverALuz(),sn()}}document.addEventListener("visibilitychange",()=>{!document.hidden&&x&&Su()}),r.append(o,a);let Po=2,Br=Po,Lo=Po,oc=0,wu=!0,ac=0,No=[],ci=0,Fo=0,lc=.4,Au=.05;function Eu(){if(!(Xi||!Io))try{let M=Date.now(),b=Number(localStorage.getItem("illumi.taller.visita"));b&&M-b>=4*36e5&&Ln.bienvenida(),localStorage.setItem("illumi.taller.visita",String(M))}catch{}}function Tu(M){Lo=M,l.setPixelRatio(Math.min(devicePixelRatio,M)),l.setSize(y,g,!1)}function cc(){y=r.clientWidth||1,g=r.clientHeight||1,Tu(Lo),h.aspect=y/g;let M=y<g?62:Math.min(58,2*Math.atan(Math.tan(31*Math.PI/180)/h.aspect)*180/Math.PI+4);h.fov=M,h.updateProjectionMatrix();let b=Math.atan(Math.tan(M*Math.PI/360)*h.aspect),L=M*Math.PI/360;lc=Math.max(.04,41.3*Math.PI/180-b),Au=Math.max(.01,34.4*Math.PI/180-L),sn()}function wp(M){if(ci&&M-ci<400&&No.push(M-ci),No.length<50)return;let b=No.sort((L,V)=>L-V)[25];No=[],!(b<=26||!wu||devicePixelRatio<=1)&&(oc&&b>oc*.85?(Br=Math.min(Po,Br+.5),wu=!1):Br>1.5&&(oc=b,Br-=.5))}let Do=new $,Ge=new $,Cu=IM.clone().sub(Es),Ap=Math.atan2(Cu.y,-Cu.z);function Ep(){if(m)m.camino.getPoint(ec(m.t),h.position),Do.lerpVectors(m.desde,m.hasta,ec(Math.min(1,m.t*1.25)));else{let M=S.x*lc,b=Ap-S.y*Au;h.position.set(Es.x+S.x*.2,Es.y+S.y*.06,Es.z),Do.set(Math.sin(M)*Math.cos(b),Math.sin(b),-Math.cos(M)*Math.cos(b)).multiplyScalar(4).add(h.position)}h.lookAt(Do),h.updateMatrixWorld()}function Tp(){for(let[M,b]of Pt){let L=P.get(M);if(!L)continue;Ge.copy(L.b.position),Ge.y+=(1.02-Tn)*L.h,Ge.project(h);let V=b.offsetWidth/2,K=Math.abs(Ge.x)>1.25||Ge.z>1,pt=Jn((Ge.x+1)/2*y,V+10,y-V-10);b.style.visibility=K?"hidden":"",b.style.transform=`translate(${pt-V}px,${(1-Ge.y)/2*g-b.offsetHeight-5}px)`}}function Cp(){if(!zt)return;let{d:M,b}=zt;Ge.copy(M.b.position),Ge.y+=(1.05-Tn)*M.h,Ge.project(h);let L=b.offsetWidth/2,V=Jn((Ge.x+1)/2*y,L+10,y-L-10);b.style.transform=`translate(${V-L}px,${(1-Ge.y)/2*g-b.offsetHeight-6}px)`}let hc=1/120,uc=!1,$s=!1,Is=0,dc=16;function Ru(M){if(p=0,!x)return;if($s&&!En&&!m&&ci&&M-ci<(Ln.calma()?46:dc>21||Is>60?30:12))return sn();$s&&Is<60&&!Ln.calma()&&ci&&M-ci<200&&(dc+=(M-ci-dc)*.03),(En||m)&&(Is=0);let b=Math.min(.05,(M-(ci||M-16))/1e3);$s||wp(M),ci=M;let L=1-Math.exp(-b*9);S.x+=(S.tx-S.x)*L,S.y+=(S.ty-S.y)*L;let V=Math.abs(S.tx-S.x)+Math.abs(S.ty-S.y)>8e-4||!!En,K=m&&m.t<1&&m;K&&(K.t=Xi?1:Math.min(1,K.t+b/K.dura),V=!0);let pt=on||Ln.fisico()||H.some(Rt=>Rt.b.sleepState!==Zt.SLEEPING||Rt.crece!==1||Rt.seVa);if(pt){for(Fo=Math.min(Fo+b,.034);Fo>=hc;)on&&Np(),dt.step(hc),Fo-=hc;for(let Rt of[...H])Rt.seVa?(Rt.seVa.t+=b/1.3,Rt.crece=Math.max(.001,1-ec(Math.min(1,Rt.seVa.t))),Rt.seVa.t>=1&&(Ye(Rt),Ue(),Xn(!0),Rt.seVa.fin())):Rt.crece<1&&(Rt.crece=Math.min(1,Rt.crece+b*3.4)),(Rt.b.position.y<-1||Math.abs(Rt.b.position.x)>3.2)&&Ht(Rt),Rt.b.sleepState===Zt.SLEEPING||Rt===on||Yi.has(Rt)||!Rt.ancla||Rt.ancla.p.distanceTo(Rt.b.position)>.012?Rt.ancla={p:Rt.b.position.clone(),t:0}:(Rt.ancla.t+=b)>6&&(Rt.b.sleep(),Rt.ancla=null);St&&(St.b.sleepState===Zt.SLEEPING||!P.has(St.id)||M-St.cuando>5e3)&&wt(),Xn(!1),V=!0,li=!0}else li&&(q(),Oo());let yt=Ln.paso(rc?Math.min(.05,(M-rc)/1e3):.016);rc=M,yt&&(Is+=b,Ot.conSol.value&&!pt&&_e()),Yi.size&&(Mp(b),V=!0),$s=yt&&!V,V||=yt,ac=$s?ac+b:0;let Wt=!V||ac>.25?Po:V&&!$s?Br:Lo;Wt!==Lo&&Tu(Wt),Ep(),Tp(),Cp(),l.render(c,h),K&&K.t===1&&K.fin?.(),V?sn():ci=0}function sn(){p||=requestAnimationFrame(Ru)}function Rp(M,b,L,V){r.classList.add("yendo"),m={t:0,dura:L,desde:Do.clone(),hasta:b,fin:V,camino:new xs([h.position.clone(),...M])},sn()}function fc(M){if(m||!M)return;M.fijo||Ht(M);let b=new $().copy(M.b.position);b.y+=(.52-Tn)*M.h;let L=Math.tan(h.fov/2*Math.PI/180),V=Math.max(M.h*.86/L,M.h*.62/(L*Math.min(1,h.aspect))),K=new $(Math.sin(M.vuelta),0,Math.cos(M.vuelta)),pt=Es.clone().sub(b).setY(0).normalize(),yt=K.multiplyScalar(.55).add(pt).normalize(),Wt=b.clone().addScaledVector(yt,V);Wt.y+=M.h*.16;let Rt=h.position.clone().lerp(Wt,.55);Rt.y+=.12,b.y-=M.h*.1,Rp([Rt,Wt],b,1.4,()=>{_=M,r.classList.add("cerca"),n(M.id)})}function Iu(){if(!m)return;_&&(_=null,r.classList.remove("cerca"),n(null));let M=m;m={t:0,dura:1.1,desde:M.hasta,hasta:M.desde,camino:new xs([...M.camino.points].reverse()),fin:()=>{m=null,r.classList.remove("yendo"),sn()}},sn()}let Pu=new fe,Yn=new $,En=null,Rn=null,on=null;function Or(M){let b=o.getBoundingClientRect();Pu.set((M.clientX-b.left)/b.width*2-1,1-(M.clientY-b.top)/b.height*2),f.setFromCamera(Pu,h)}let fn=f.ray;function Uo(){Qn.copy(fn.origin),nn.copy(fn.origin).vadd(new T(fn.direction.x*9,fn.direction.y*9,fn.direction.z*9),nn);let M=null;return dt.raycastAll(Qn,nn,{skipBackfaces:!0},b=>{b.body===xt&&(!M||b.distance<M.d)&&(M={d:b.distance,p:b.hitPointWorld.clone(),n:b.hitNormalWorld.clone()})}),M}function Bo(M=!0){let b=null,L=1/0,V=Uo()?.d??99;for(let K of[...H,An]){Ge.copy(K.b.position),Ge.y+=(.53-Tn)*K.h;let pt=Ge.distanceTo(fn.origin),yt=fn.distanceToPoint(Ge)-K.h*.47,Wt=M&&!K.fijo?pt*.012:0;if(yt>Wt||pt>V+K.h*(K.fijo?1:.9))continue;let Rt=pt+Math.max(0,yt)*20;Rt<L&&(L=Rt,b=K)}return b}function Ip(){let M=null,b=1/0,L=Uo()?.d??99,V=Bo(!1),K=V?V.b.position.distanceTo(fn.origin):99;for(let pt of Ln.grupo){let yt=pt.c.distanceTo(fn.origin),Wt=fn.distanceToPoint(pt.c)-pt.R*1.3;Wt>yt*.012||yt>L+.15||yt>K||yt+Wt*20<b&&(b=yt+Wt*20,M=pt)}return M}function Pp(){let M=null,b=1/0;for(let[L,V]of Cs){if(!V.p)continue;let K=Ge.set(0,0,1).applyQuaternion(V.q),pt=V.p.clone().sub(fn.origin).dot(K)/fn.direction.dot(K);if(pt<=0||pt>=b)continue;let yt=fn.origin.clone().addScaledVector(fn.direction,pt).sub(V.p).applyQuaternion(V.q.clone().invert());Math.abs(yt.x)<V.w/2&&Math.abs(yt.y)<V.h/2&&(b=pt,M={n:L,vacio:V.clave==="vacio",mio:V.clave!==V.a.f})}return M}function Lu(M,b){Or(M);for(let L=0;L<2;L++){let V=b.ojos.ojos[L].disco,K=V.visible;V.visible=!0;let pt=f.intersectObject(V)[0]?.uv;if(V.visible=K,pt)return{i:L,p:[Math.round((pt.x*2-1)*100),Math.round((1-pt.y*2)*100)]}}return null}function Lp(){let M=Uo(),b=on.h;if(M){if(Yn.set(M.p.x,M.p.y,M.p.z),M.n.y>.6?Yn.y+=b*.3+.06:Yn.addScaledVector(Ge.set(M.n.x,M.n.y,M.n.z),b*.5),on!==Tt){let L=Ln.grupo[0].c,V=fn.direction.dot(Ge.copy(L).sub(fn.origin)),K=ec(Jn(1.6-fn.distanceToPoint(L)/(b*.43+.12),0,1));K&&V>0&&V<M.d&&(fn.at(V,Ge),Yn.lerp(Ge,K))}Yn.x=Jn(Yn.x,-qi+b*.5,qi-b*.5),Yn.y=Jn(Yn.y,b*.3,3),Yn.z=Jn(Yn.z,-ou+b*.5,2.6)}}function Np(){let M=on.b,b=Yn.x-M.position.x,L=Yn.z-M.position.z,V=Math.hypot(b,L),K=Math.min(V,.16)/(V||1),pt=Yn.y,yt=!1;for(let Wt of et){let Rt=Wt.b.position,ae=(Wt.h+on.h)*.45,Ne=Rt.y+(1-Tn)*Wt.h+on.h*.3;Rt.y>M.position.y+Wt.h||Ne<Yn.y||Math.min(Math.hypot(Rt.x-M.position.x,Rt.z-M.position.z),Math.hypot(Rt.x-M.position.x-b*K,Rt.z-M.position.z-L*K))<ae&&(pt=Math.max(pt,Ne),M.position.y<Ne-.04&&(yt=!0))}Ge.set(yt?b*.12:b,pt-M.position.y,yt?L*.12:L).multiplyScalar(12).clampLength(0,3.4),on!==Tt&&(M.angularVelocity.x+=(Ge.z-M.velocity.z)*.1,M.angularVelocity.z-=(Ge.x-M.velocity.x)*.1),M.angularVelocity.scale(.985,M.angularVelocity),M.quaternion.vmult(Y,it),M.angularVelocity.x-=it.z*.4,M.angularVelocity.z+=it.x*.4,M.velocity.set(Ge.x,Ge.y,Ge.z),M.wakeUp()}function Oo(){let M=H.some(b=>!b.corrido&&Math.hypot(b.b.position.x-b.ideal.p.x,b.b.position.z-b.ideal.p.z)>.06);M!==uc&&(uc=M,i(M))}return o.onpointerdown=M=>{if(En)return;if(o.setPointerCapture(M.pointerId),_){let L=_.terminado?null:Lu(M,_);L&&(En={ojo:!0},Rn={d:_,ojo:L.i,puntos:[L.p]});return}if(m)return;Or(M);let b=Ip();En={x:M.clientX,y:M.clientY,gx:S.tx,gy:S.ty,d:b?null:Bo(),tocado:b,movido:!1},sn()},o.onpointermove=M=>{if(!En)return;if(Rn){let K=Lu(M,Rn.d),pt=Rn.puntos.at(-1);if(K?.i!==Rn.ojo||Math.hypot(K.p[0]-pt[0],K.p[1]-pt[1])<7)return;Rn.puntos.length===1&&Rn.d.ojos.trazos.push({ojo:Rn.ojo,puntos:Rn.puntos}),Rn.puntos.push(K.p),hs(Rn.d.ojos,Rn.ojo);return}let b=M.clientX-En.x,L=M.clientY-En.y;if(!En.movido&&Math.hypot(b,L)<8)return;En.movido=!0;let V=En.tocado&&!Xi?Tt:En.d;if(V&&!V.fijo)on!==V&&(on=V,kt(on),V===Tt&&Ln.agarrar()),Or(M),Lp(),on.b.wakeUp();else{let K=Math.min(y,520);S.tx=Jn(En.gx-b/K*1.5,-1,1),S.ty=Jn(En.gy+L/K*1.6,-1,1)}sn()},o.onpointerup=o.onpointercancel=M=>{if(!En)return;let b=En;if(En=null,Rn){let V=Rn;if(Rn=null,V.puntos.length===1){if(M.type!=="pointerup")return;V.d.ojos.trazos.push({ojo:V.ojo,puntos:V.puntos}),lp(V.d.ojos,V.ojo)}e(V.d.id,structuredClone(V.d.ojos.trazos));return}if(on===Tt){let V=rt.velocity;return on=null,wt(),Ln.soltar(Math.hypot(V.x,V.z)),sn()}if(on){let V=on.b;return Math.hypot(V.velocity.x,V.velocity.z)>1.3?wt():(St=on,St.cuando=performance.now()),on=null,setTimeout(Oo,60),setTimeout(()=>{Oo(),q()},2500),sn()}if(b.movido||M.type!=="pointerup")return;if(b.tocado)return Is=0,Xi||Ln.asustar(),sn();if(b.d){if(b.d.tam==="g")return fc(b.d);et.length&&wt();let V=b.d.b;return V.wakeUp(),V.angularVelocity.x+=fn.direction.z*6,V.angularVelocity.z-=fn.direction.x*6+Math.random()*2-1,sn(),t({id:b.d.id})}Or(M);let L=Pp();t(L&&{afiche:L})},document.addEventListener("visibilitychange",()=>{document.hidden&&li&&q()}),new ResizeObserver(()=>{x&&r.clientWidth&&cc()}).observe(r),cc(),Xi||(S.x=-.6,S.y=.4),{lienzo:o,poner:ge,afiches:fp,regresar:Iu,acercar:M=>fc(M==="daruma"?An:P.get(M)),ordenar(){wt();for(let M of H)M.corrido=null,M.casa=M.ideal.p,M.vuelta=M.ideal.r,Ht(M);q(),Xn(!0),uc=!1,i(!1),sn()},borrarUltimo(){if(!_)return;let M=_.ojos,b=M.trazos.pop();b&&(hs(M,b.ojo),e(_.id,structuredClone(M.trazos)))},despedir(M){let b=P.get(M);return new Promise(L=>{if(!b||Xi)return L();b.b.wakeUp(),b.b.angularVelocity.set(4.5,0,0),setTimeout(()=>{b.seVa={t:0,fin:L},b.b.wakeUp(),sn()},900),sn()})},brincar(M){let b=P.get(M);!b||Xi||(b.b.wakeUp(),b.b.velocity.y=1.6,b.b.angularVelocity.set(0,0,1.5),sn())},mostrar(M){!M&&li&&q(),x!==M&&M&&Eu(),x=M,ci=0,M&&(Is=0,cc(),Su(),m?.t===1&&Iu())},pruebas:{espiritu:Ln,arte:Ro,cuadro:Ru,escena:c,rayo(M,b){return Or({clientX:M,clientY:b}),[Uo()?.d,Bo()?.id,Bo()?.tam]},mundo:dt,lista:()=>H,giro:S,camara:h,pintor:l,todos:P,despertar:sn}}}export{ZA as montar};
