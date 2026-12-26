function Lu(){let r=[];function t(n,i,s,o,a,l,c=0){r.push({x:n,y:i,z:s,a:o/2,b:l/2,c:a/2,co:Math.cos(c),si:Math.sin(c)})}function e(n,i,s=.11,o=.34){let a=i.x-n.x,l=i.y-n.y,c=i.z-n.z;for(let h of r){let x=function(_,I,S){if(Math.abs(_)>=S&&(y=!1),_*I>0&&Math.abs(_)>S-.045&&(g=!0),Math.abs(I)<1e-9)return Math.abs(_)<S;let R=(-S-_)/I,A=(S-_)/I;return p=Math.max(p,Math.min(R,A)),m=Math.min(m,Math.max(R,A)),p<m};if(Math.min(n.y,i.y)>=h.y+h.b-.002||Math.max(n.y,i.y)+o<=h.y-h.b)continue;let f=n.x-h.x,u=n.z-h.z,p=0,m=1,y=!0,g=!1;if(x(n.y-h.y+o/2+.001,l,h.b+o/2-.001)&&x(f*h.co-u*h.si,a*h.co-c*h.si,h.a+s)&&x(f*h.si+u*h.co,a*h.si+c*h.co,h.c+s)&&!(y&&g))return!1}return!0}return{agregar:t,pasa:e}}var hd=0,jc=1,ud=2;var lo=1,dd=2,Mr=3,_s=0,kn=1,Cn=2,Os=0,br=1,Zc=2,$c=3,Jc=4,fd=5;var zs=100,pd=101,md=102,gd=103,xd=104,vd=200,_d=201,yd=202,Md=203,Kc=204,Qc=205,bd=206,Sd=207,wd=208,Ad=209,Ed=210,Td=211,Cd=212,Rd=213,Id=214,pa=0,ma=1,ga=2,ur=3,xa=4,va=5,_a=6,ya=7,th=0,Pd=1,Ld=2,di=0,eh=1,nh=2,ih=3,sh=4,rh=5,oh=6,ah=7;var lh=300,Ki=301,ys=302,co=303,ho=304,dr=1e3,Ri=1001,Ma=1002,ke=1003,Ha=1004;var ch=1005;var pn=1006,Nd=1007;var Mi=1008;var ei=1009,hh=1010,uh=1011,Sr=1012,Wa=1013,ni=1014,ii=1015,bi=1016,qa=1017,Xa=1018,Vs=1020,dh=35902,fh=35899,ph=1021,mh=1022,Si=1023,Pi=1026,Di=1027,Ya=1028,ja=1029,Ms=1030,Za=1031;var $a=1033,uo=33776,fo=33777,po=33778,mo=33779,Ja=35840,Ka=35841,Qa=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37488,rl=37489,go=37490,ol=37491,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,_l=37820,yl=37821,Ml=36492,bl=36494,Sl=36495,wl=36283,Al=36284,xo=36285,El=36286;var qr=2300,ba=2301,ua=2302,kc=2303,Gc=2400,Hc=2401,Wc=2402;var Fd=3200;var gh=0,Dd=1,Qi="",On="srgb",Xr="srgb-linear",Yr="linear",Pe="srgb";var da=7680;var Ud=519,Bd=512,Od=513,zd=514,xh=515,Vd=516,kd=517,vh=518,_h=519,Gd=35044,wr=35048;var yh="300 es",ci=2e3,jr=2001;function Np(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Fp.Float16Array=Float16Array);function Dp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function fr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Hd(){let r=fr("canvas");return r.style.display="block",r}var Nu={},pr=null;function Mh(...r){let t="THREE."+r.shift();pr?pr("log",t,...r):console.log(t,...r)}function Wd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Kt(...r){r=Wd(r);let t="THREE."+r.shift();if(pr)pr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function $t(...r){r=Wd(r);let t="THREE."+r.shift();if(pr)pr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Ii(...r){let t=r.join(" ");t in Nu||(Nu[t]=!0,Kt(...r))}function qd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Xd={[pa]:pa,[ga]:_a,[xa]:xa,[ur]:va,[ma]:ma,[_a]:ga,[ya]:ya,[va]:ur},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Sa=180/Math.PI;function vo(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function pe(r,t,e){return Math.max(t,Math.min(e,r))}function Up(r,t){return(r%t+t)%t}function gc(r,t,e){return(1-e)*r+e*t}function Tl(r){return Math.pow(2,Math.floor(Math.log2(r)))}function bh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Op(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var le=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],f=n[i+3],u=s[o+0],p=s[o+1],m=s[o+2],y=s[o+3];if(f!==y||l!==u||c!==p||h!==m){let g=l*u+c*p+h*m+f*y;g<0&&(u=-u,p=-p,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),I=Math.sin(_);x=Math.sin(x*_)/I,a=Math.sin(a*_)/I,l=l*x+u*a,c=c*x+p*a,h=h*x+m*a,f=f*x+y*a}else{l=l*x+u*a,c=c*x+p*a,h=h*x+m*a,f=f*x+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],f=s[o],u=s[o+1],p=s[o+2],m=s[o+3];return t[e]=a*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-a*p,t[e+2]=c*m+h*p+a*u-l*f,t[e+3]=h*m-a*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),f=a(s/2),u=l(n/2),p=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:Kt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-i)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-i)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-s*l,this._y=i*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-s*i),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-s*f,this.z=i+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xc.copy(this).projectOnVector(t),this.sub(xc)}reflect(t){return this.sub(xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new $,Fu=new rn,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],p=n[5],m=n[8],y=i[0],g=i[3],x=i[6],_=i[1],I=i[4],S=i[7],R=i[2],A=i[5],v=i[8];return s[0]=o*y+a*_+l*R,s[3]=o*g+a*I+l*A,s[6]=o*x+a*S+l*v,s[1]=c*y+h*_+f*R,s[4]=c*g+h*I+f*A,s[7]=c*x+h*S+f*v,s[2]=u*y+p*_+m*R,s[5]=u*g+p*I+m*A,s[8]=u*x+p*S+m*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*s*h+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*s,p=c*s-o*l,m=e*f+n*u+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=f*y,t[1]=(i*c-h*n)*y,t[2]=(a*n-i*o)*y,t[3]=u*y,t[4]=(h*e-i*l)*y,t[5]=(i*s-a*e)*y,t[6]=p*y,t[7]=(n*l-c*e)*y,t[8]=(o*e-n*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return Ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return Ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vc=new te,Du=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zp(){let r={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Pe&&(i.r=Zi(i.r),i.g=Zi(i.g),i.b=Zi(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pe&&(i.r=hr(i.r),i.g=hr(i.g),i.b=hr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Qi?Yr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Xr]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:Du,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:Du,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),r}var ge=zp();function Zi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function hr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Zs,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=fr("canvas")),Zs.width=t.width,Zs.height=t.height;let i=Zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Zi(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zi(e[n]/255)*255):e[n]=Zi(e[n]);return{data:e,width:t.width,height:t.height}}else return Kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Vp=0,mr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=vo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(_c(i[o].image)):s.push(_c(i[o]))}else s=_c(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function _c(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?wa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Kt("Texture: Unable to serialize Texture."),{})}var kp=0,yc=new $,Ln=class r extends Li{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=Ri,i=Ri,s=pn,o=Mi,a=Si,l=ei,c=r.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=vo(),this.name="",this.source=new mr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=lh;Ln.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=pe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,S=(p+1)/2,R=(x+1)/2,A=(h+u)/4,v=(f+y)/4,C=(m+g)/4;return I>S&&I>R?I<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(I),i=A/n,s=v/n):S>R?S<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(S),n=A/i,s=C/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=v/s,i=C/s),this.set(n,i,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Aa=class extends Li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ln({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new mr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Zr=class extends Ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ea=class extends Ln{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xe=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,h,f,u,p,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,h,f,u,p,m,y,g)}set(t,e,n,i,s,o,a,l,c,h,f,u,p,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=i,x[1]=s,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=u,x[3]=p,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/$s.setFromMatrixColumn(t,0).length(),s=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let u=o*h,p=o*f,m=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-y*c,e[9]=-a*l,e[2]=y-u*c,e[6]=m+p*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,y=c*f;e[0]=u+y*a,e[4]=m*a-p,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-m,e[6]=y+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,y=c*f;e[0]=u-y*a,e[4]=-o*f,e[8]=m+p*a,e[1]=p+m*a,e[5]=o*h,e[9]=y-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,p=o*f,m=a*h,y=a*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+y,e[1]=l*f,e[5]=y*c+u,e[9]=p*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-u*f,e[8]=m*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-y*f}else if(t.order==="XZY"){let u=o*l,p=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=o*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=a*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Hp)}lookAt(t,e,n){let i=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),cs.crossVectors(n,Jn),cs.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),cs.crossVectors(n,Jn)),cs.normalize(),zo.crossVectors(Jn,cs),i[0]=cs.x,i[4]=zo.x,i[8]=Jn.x,i[1]=cs.y,i[5]=zo.y,i[9]=Jn.y,i[2]=cs.z,i[6]=zo.z,i[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],p=n[13],m=n[2],y=n[6],g=n[10],x=n[14],_=n[3],I=n[7],S=n[11],R=n[15],A=i[0],v=i[4],C=i[8],d=i[12],D=i[1],q=i[5],J=i[9],F=i[13],U=i[2],H=i[6],V=i[10],W=i[14],st=i[3],Z=i[7],lt=i[11],vt=i[15];return s[0]=o*A+a*D+l*U+c*st,s[4]=o*v+a*q+l*H+c*Z,s[8]=o*C+a*J+l*V+c*lt,s[12]=o*d+a*F+l*W+c*vt,s[1]=h*A+f*D+u*U+p*st,s[5]=h*v+f*q+u*H+p*Z,s[9]=h*C+f*J+u*V+p*lt,s[13]=h*d+f*F+u*W+p*vt,s[2]=m*A+y*D+g*U+x*st,s[6]=m*v+y*q+g*H+x*Z,s[10]=m*C+y*J+g*V+x*lt,s[14]=m*d+y*F+g*W+x*vt,s[3]=_*A+I*D+S*U+R*st,s[7]=_*v+I*q+S*H+R*Z,s[11]=_*C+I*J+S*V+R*lt,s[15]=_*d+I*F+S*W+R*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],y=t[7],g=t[11],x=t[15],_=l*p-c*u,I=a*p-c*f,S=a*u-l*f,R=o*p-c*h,A=o*u-l*h,v=o*f-a*h;return e*(y*_-g*I+x*S)-n*(m*_-g*R+x*A)+i*(m*I-y*R+x*v)-s*(m*S-y*A+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(s*h-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],y=t[13],g=t[14],x=t[15],_=e*a-n*o,I=e*l-i*o,S=e*c-s*o,R=n*l-i*a,A=n*c-s*a,v=i*c-s*l,C=h*y-f*m,d=h*g-u*m,D=h*x-p*m,q=f*g-u*y,J=f*x-p*y,F=u*x-p*g,U=_*F-I*J+S*q+R*D-A*d+v*C;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/U;return t[0]=(a*F-l*J+c*q)*H,t[1]=(i*J-n*F-s*q)*H,t[2]=(y*v-g*A+x*R)*H,t[3]=(u*A-f*v-p*R)*H,t[4]=(l*D-o*F-c*d)*H,t[5]=(e*F-i*D+s*d)*H,t[6]=(g*S-m*v-x*I)*H,t[7]=(h*v-u*S+p*I)*H,t[8]=(o*J-a*D+c*C)*H,t[9]=(n*D-e*J-s*C)*H,t[10]=(m*A-y*S+x*_)*H,t[11]=(f*S-h*A-p*_)*H,t[12]=(a*d-o*q-l*C)*H,t[13]=(e*q-n*d+i*C)*H,t[14]=(y*I-m*R-g*_)*H,t[15]=(h*R-f*I+u*_)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,f=a+a,u=s*c,p=s*h,m=s*f,y=o*h,g=o*f,x=a*f,_=l*c,I=l*h,S=l*f,R=n.x,A=n.y,v=n.z;return i[0]=(1-(y+x))*R,i[1]=(p+S)*R,i[2]=(m-I)*R,i[3]=0,i[4]=(p-S)*A,i[5]=(1-(u+x))*A,i[6]=(g+_)*A,i[7]=0,i[8]=(m+I)*v,i[9]=(g-_)*v,i[10]=(1-(u+y))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=$s.set(i[0],i[1],i[2]).length(),a=$s.set(i[4],i[5],i[6]).length(),l=$s.set(i[8],i[9],i[10]).length();s<0&&(o=-o),pi.copy(this);let c=1/o,h=1/a,f=1/l;return pi.elements[0]*=c,pi.elements[1]*=c,pi.elements[2]*=c,pi.elements[4]*=h,pi.elements[5]*=h,pi.elements[6]*=h,pi.elements[8]*=f,pi.elements[9]*=f,pi.elements[10]*=f,e.setFromRotationMatrix(pi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=ci,l=!1){let c=this.elements,h=2*s/(e-t),f=2*s/(n-i),u=(e+t)/(e-t),p=(n+i)/(n-i),m,y;if(l)m=s/(o-s),y=o*s/(o-s);else if(a===ci)m=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===jr)m=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=ci,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-i),u=-(e+t)/(e-t),p=-(n+i)/(n-i),m,y;if(l)m=1/(o-s),y=o/(o-s);else if(a===ci)m=-2/(o-s),y=-(o+s)/(o-s);else if(a===jr)m=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},$s=new $,pi=new xe,Gp=new $(0,0,0),Hp=new $(1,1,1),cs=new $,zo=new $,Jn=new $,Bu=new xe,Ou=new rn,ui=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],f=i[2],u=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ui.DEFAULT_ORDER="XYZ";var gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Wp=0,zu=new $,Js=new rn,Wi=new xe,Vo=new $,zr=new $,qp=new $,Xp=new rn,Vu=new $(1,0,0),ku=new $(0,1,0),Gu=new $(0,0,1),Hu={type:"added"},Yp={type:"removed"},Ks={type:"childadded",child:null},Mc={type:"childremoved",child:null},bc=!0,Sc=!0,Ni=class r extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new $,e=new ui,n=new rn,i=new $(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new te}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=Sc,this.matrixWorldNeedsUpdate=!1,this.layers=new gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(Vu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Vo.copy(t):Vo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(zr,Vo,this.up):Wi.lookAt(Vo,zr,this.up),this.quaternion.setFromRotationMatrix(Wi),i&&(Wi.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(Wi),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yp),Mc.child=t,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hu),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),p=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Sc=t}};Ni.DEFAULT_UP=new $(0,1,0);var hi=class extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},jp={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,n),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function wc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=Up(t,1),e=pe(e,0,1),n=pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=wc(o,s,t+1/3),this.g=wc(o,s,t),this.b=wc(o,s,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=On){function n(s){s!==void 0&&parseFloat(s)<1&&Kt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Kt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=Yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return ge.workingToColorSpace(Pn.copy(this),t),Math.round(pe(Pn.r*255,0,255))*65536+Math.round(pe(Pn.g*255,0,255))*256+Math.round(pe(Pn.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,i=Pn.g,s=Pn.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(i-s)/f+(i<s?6:0);break;case i:l=(s-n)/f+2;break;case s:l=(n-i)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=On){ge.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,i=Pn.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Cs),mi.s===0&&(mi.h=Cs.h),Cs.s===0&&(Cs.h=mi.h);let n=gc(mi.h,Cs.h,e),i=gc(mi.s,Cs.s,e),s=gc(mi.l,Cs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new be;be.NAMES=Yd;var fs=class extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gi=new $,qi=new $,Ac=new $,Xi=new $,Qs=new $,tr=new $,Wu=new $,Ec=new $,Tc=new $,Cc=new $,Rc=new Te,Ic=new Te,Pc=new Te,$r=class r{constructor(t=new $,e=new $,n=new $){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gi.subVectors(t,e),i.cross(gi);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){gi.subVectors(i,e),qi.subVectors(n,e),Ac.subVectors(t,e);let o=gi.dot(gi),a=gi.dot(qi),l=gi.dot(Ac),c=qi.dot(qi),h=qi.dot(Ac),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let u=1/f,p=(c*l-a*h)*u,m=(o*h-a*l)*u;return s.set(1-p-m,m,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(o,Xi.y),l.addScaledVector(a,Xi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Rc.setScalar(0),Ic.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Rc,s.x),o.addScaledVector(Ic,s.y),o.addScaledVector(Pc,s.z),o}static isFrontFacing(t,e,n,i){return gi.subVectors(n,e),qi.subVectors(t,e),gi.cross(qi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),gi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Qs.subVectors(i,n),tr.subVectors(s,n),Ec.subVectors(t,n);let l=Qs.dot(Ec),c=tr.dot(Ec);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,i);let h=Qs.dot(Tc),f=tr.dot(Tc);if(h>=0&&f<=h)return e.copy(i);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Qs,o);Cc.subVectors(t,s);let p=Qs.dot(Cc),m=tr.dot(Cc);if(m>=0&&p<=m)return e.copy(s);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(tr,a);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return Wu.subVectors(s,i),a=(f-h)/(f-h+(p-m)),e.copy(i).addScaledVector(Wu,a);let x=1/(g+y+u);return o=y*x,a=u*x,e.copy(n).addScaledVector(Qs,o).addScaledVector(tr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(s,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ko.copy(n.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),Go.subVectors(this.max,Vr),er.subVectors(t.a,Vr),nr.subVectors(t.b,Vr),ir.subVectors(t.c,Vr),!Lc(Zp,er,nr,ir,Go)))return!1;hs.subVectors(nr,er),us.subVectors(ir,nr),Rs.subVectors(er,ir);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Rs.z,Rs.y,hs.z,0,-hs.x,us.z,0,-us.x,Rs.z,0,-Rs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Rs.y,Rs.x,0];return Lc(e,er,nr,ir,Go)?(Ho.crossVectors(hs,us),e=[Ho.x,Ho.y,Ho.z],Lc(e,er,nr,ir,Go)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yi=[new $,new $,new $,new $,new $,new $,new $,new $],xi=new $,ko=new Fi,er=new $,nr=new $,ir=new $,hs=new $,us=new $,Rs=new $,Vr=new $,Go=new $,Ho=new $,Is=new $,Zp=[1,0,0,0,1,0,0,0,1];function Lc(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Is.fromArray(r,s);let a=i.x*Math.abs(Is.x)+i.y*Math.abs(Is.y)+i.z*Math.abs(Is.z),l=t.dot(Is),c=e.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var dn=new $,Wo=new le,$p=0,fn=class extends Li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gd,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=t!==void 0?bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wo.fromBufferAttribute(this,e),Wo.applyMatrix3(t),this.setXY(e,Wo.x,Wo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Op(t,this.array)}};var Jr=class extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Kr=class extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vn=class extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Jp=new Fi,kr=new $,Nc=new $,ps=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Jp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(kr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(Nc)),this.expandByPoint(kr.copy(t.center).sub(Nc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Kp=0,li=new xe,Fc=new Ni,sr=new $,Kn=new Fi,Gr=new Fi,Ti=new $,qo=new $,Xo=new $,Qn=class r extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?Kr:Jr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new te().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return Fc.lookAt(t),Fc.updateMatrix(),this.applyMatrix4(Fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sr).negate(),this.translate(sr.x,sr.y,sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vn(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&Kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(qo.addVectors(this.boundingBox.min,Kn.min),Xo.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(qo),this.boundingBox.expandByPoint(Xo)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(qo.addVectors(Kn.min,Gr.min),Xo.addVectors(Kn.max,Gr.max),Kn.expandByPoint(qo),Kn.expandByPoint(Xo)):(Kn.expandByPoint(Gr.min),Kn.expandByPoint(Gr.max))}Kn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ti.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ti));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ti.fromBufferAttribute(a,c),l&&(sr.fromBufferAttribute(t,c),Ti.add(sr)),i=Math.max(i,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let d=0;d<n.count;d++)a[d]=new $,l[d]=new $;let h=new $,f=new $,u=new $,p=new le,m=new le,y=new le,g=new $,x=new $;function _(d,D,q){c[d]=c[D]=c[q]=1,h.fromBufferAttribute(n,d),f.fromBufferAttribute(n,D),u.fromBufferAttribute(n,q),p.fromBufferAttribute(s,d),m.fromBufferAttribute(s,D),y.fromBufferAttribute(s,q),f.sub(h),u.sub(h),m.sub(p),y.sub(p);let J=1/(m.x*y.y-y.x*m.y);isFinite(J)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-m.y).multiplyScalar(J),x.copy(u).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(J),a[d].add(g),a[D].add(g),a[q].add(g),l[d].add(x),l[D].add(x),l[q].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let d=0,D=I.length;d<D;++d){let q=I[d],J=q.start,F=q.count;for(let U=J,H=Math.min(t.count,J+F);U<H;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let S=new $,R=new $,A=new $,v=new $;function C(d){A.fromBufferAttribute(i,d),v.copy(A);let D=a[d];S.copy(D),S.sub(A.multiplyScalar(A.dot(D))).normalize(),S.lengthSq()===0&&(Math.abs(v.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(v,S).normalize()),R.crossVectors(v,D);let J=R.dot(l[d])<0?-1:1;o.setXYZW(d,S.x,S.y,S.z,J)}for(let d=0,D=n.count;d<D;++d)c[d]&&C(d);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let i=new $,s=new $,o=new $,a=new $,l=new $,c=new $,h=new $,f=new $;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);i.fromBufferAttribute(e,m),s.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),f.subVectors(i,s),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ti.fromBufferAttribute(t,e),Ti.normalize(),t.setXYZ(e,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let x=0;x<h;x++)u[m++]=c[p++]}return new fn(u,h,f)}if(this.index===null)return Kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],f=s[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Dc=new $,Qp=new $,tm=new te,vi=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Dc.subVectors(n,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Dc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||tm.getNormalMatrix(t),i=this.coplanarPoint(Dc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},em=0,Ns=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=br,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kc,this.blendDst=Qc,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Kt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ji=new $,Uc=new $,Yo=new $,jo=new $,Qr=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ji.copy(this.origin).addScaledVector(this.direction,e),ji.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Uc.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),jo.copy(this.origin).sub(Uc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Yo),a=jo.dot(this.direction),l=-jo.dot(Yo),c=jo.lengthSq(),h=Math.abs(1-o*o),f,u,p,m;if(h>0)if(f=o*l-a,u=o*a-l,m=s*h,f>=0)if(u>=-m)if(u<=m){let y=1/h;f*=y,u*=y,p=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u=-s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*s+a)),u=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(f=Math.max(0,-(o*s+a)),u=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+u*(u+2*l)+c);else u=o>0?-s:s,f=Math.max(0,-(o*u+a)),p=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Uc).addScaledVector(Yo,u),p}intersectSphere(t,e){if(t.radius<0)return null;ji.subVectors(t.center,this.origin);let n=ji.dot(this.direction),i=ji.dot(ji)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ji)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,p=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=n.x-o.x,_=n.y-o.y,I=n.z-o.z,S=Math.abs(l),R=Math.abs(c),A=Math.abs(h),v,C,d,D,q,J,F,U,H,V,W,st;if(S>=R&&S>=A?(d=l,J=f,H=m,st=x,l>=0?(v=c,C=h,D=u,q=p,F=y,U=g,V=_,W=I):(v=h,C=c,D=p,q=u,F=g,U=y,V=I,W=_)):R>=A?(d=c,J=u,H=y,st=_,c>=0?(v=h,C=l,D=p,q=f,F=g,U=m,V=I,W=x):(v=l,C=h,D=f,q=p,F=m,U=g,V=x,W=I)):(d=h,J=p,H=g,st=I,h>=0?(v=l,C=c,D=f,q=u,F=m,U=y,V=x,W=_):(v=c,C=l,D=u,q=f,F=y,U=m,V=_,W=x)),d===0)return null;let Z=v/d,lt=C/d,vt=1/d,mt=D-Z*J,Jt=q-lt*J,ct=F-Z*H,Tt=U-lt*H,Nt=V-Z*st,Ut=W-lt*st,St=Nt*Tt-Ut*ct,Qt=mt*Ut-Jt*Nt,ze=ct*Jt-Tt*mt;if(i){if(St<0||Qt<0||ze<0)return null}else if((St<0||Qt<0||ze<0)&&(St>0||Qt>0||ze>0))return null;let Lt=St+Qt+ze;if(Lt===0)return null;let oe=vt*(St*J+Qt*H+ze*st);return(Lt>0?oe<0:oe>0)?null:this.at(oe/Lt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_i=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qu=new xe,Ps=new Qr,Zo=new ps,Xu=new $,$o=new $,Jo=new $,Ko=new $,Yu=new $,ju=new $,Zu=new $,Qo=new le,ta=new le,ea=new le,Bc=new Te,na=new Te,$u=new $,ia=new $,Xe=class extends Ni{constructor(t=new Qn,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){na.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Bc.fromBufferAttribute(o[c],e),a?na.addScaledVector(Bc,f):na.addScaledVector(Bc.sub(n),f))}n.add(na)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(s),Ps.copy(t.ray).recast(t.near),!(Zo.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(Zo,Xu)===null||Ps.origin.distanceToSquared(Xu)>(t.far-t.near)**2))&&(qu.copy(s).invert(),Ps.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,u=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=o[g.materialIndex],_=Math.max(g.start,p.start),I=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let S=_,R=I;S<R;S+=3){let A=a.getX(S),v=a.getX(S+1),C=a.getX(S+2);i=sa(this,x,t,n,c,h,f,A,v,C),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let _=a.getX(g),I=a.getX(g+1),S=a.getX(g+2);i=sa(this,o,t,n,c,h,f,_,I,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=u.length;m<y;m++){let g=u[m],x=o[g.materialIndex],_=Math.max(g.start,p.start),I=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=_,R=I;S<R;S+=3){let A=S,v=S+1,C=S+2;i=sa(this,x,t,n,c,h,f,A,v,C),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=m,x=y;g<x;g+=3){let _=g,I=g+1,S=g+2;i=sa(this,o,t,n,c,h,f,_,I,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function nm(r,t,e,n,i,s,o,a){let l;if(t.side===kn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===_s,a),l===null)return null;ia.copy(a),ia.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ia);return c<e.near||c>e.far?null:{distance:c,point:ia.clone(),object:r}}function sa(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,$o),r.getVertexAttribute("position",l,Jo),r.getVertexAttribute("position",c,Ko);let h=nm(r,t,e,n,$o,Jo,Ko,$u);if(h){let f=new $;$r.getBarycoord($u,$o,Jo,Ko,f),i&&(r.getVertexAttribute("uv",a,Qo),r.getVertexAttribute("uv",l,ta),r.getVertexAttribute("uv",c,ea),h.uv=new le().addScaledVector(Qo,f.x).addScaledVector(ta,f.y).addScaledVector(ea,f.z)),s&&(r.getVertexAttribute("uv1",a,Qo),r.getVertexAttribute("uv1",l,ta),r.getVertexAttribute("uv1",c,ea),h.uv1=new le().addScaledVector(Qo,f.x).addScaledVector(ta,f.y).addScaledVector(ea,f.z)),o&&(r.getVertexAttribute("normal",a,Yu),r.getVertexAttribute("normal",l,ju),r.getVertexAttribute("normal",c,Zu),h.normal=new $().addScaledVector(Yu,f.x).addScaledVector(ju,f.y).addScaledVector(Zu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new $,materialIndex:0};$r.getNormal($o,Jo,Ko,u.normal),h.face=u,h.barycoord=f}return h}var $i=class extends Ln{constructor(t=null,e=1,n=1,i,s,o,a,l,c=ke,h=ke,f,u){super(null,o,a,l,c,h,i,s,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fs=class extends fn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},rr=new xe,Ju=new xe,ra=[],Ku=new Fi,im=new xe,Hr=new Xe,Wr=new ps,Ds=class extends Xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,im)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Ku.copy(t.boundingBox).applyMatrix4(rr),this.boundingBox.union(Ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,rr),Wr.copy(t.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Wr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),t.ray.intersectsSphere(Wr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,rr),Ju.multiplyMatrices(n,rr),Hr.matrixWorld=Ju,Hr.raycast(t,ra);for(let o=0,a=ra.length;o<a;o++){let l=ra[o];l.instanceId=s,l.object=this,e.push(l)}ra.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new $i(new Float32Array(i*this.count),i,this.count,Ya,ii));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ls=new ps,sm=new le(.5,.5),oa=new $,Us=class{constructor(t=new vi,e=new vi,n=new vi,i=new vi,s=new vi,o=new vi){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],f=s[5],u=s[6],p=s[7],m=s[8],y=s[9],g=s[10],x=s[11],_=s[12],I=s[13],S=s[14],R=s[15];if(i[0].setComponents(c-o,p-h,x-m,R-_).normalize(),i[1].setComponents(c+o,p+h,x+m,R+_).normalize(),i[2].setComponents(c+a,p+f,x+y,R+I).normalize(),i[3].setComponents(c-a,p-f,x-y,R-I).normalize(),n)i[4].setComponents(l,u,g,S).normalize(),i[5].setComponents(c-l,p-u,x-g,R-S).normalize();else if(i[4].setComponents(c-l,p-u,x-g,R-S).normalize(),e===ci)i[5].setComponents(c+l,p+u,x+g,R+S).normalize();else if(e===jr)i[5].setComponents(l,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(t){Ls.center.set(0,0,0);let e=sm.distanceTo(t.center);return Ls.radius=.7071067811865476+e,Ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(oa.x=i.normal.x>0?t.max.x:t.min.x,oa.y=i.normal.y>0?t.max.y:t.min.y,oa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qu=new xe,Ta=class r{constructor(){this.coordinateSystem=ci,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Qu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new Us),n[i].setFromProjectionMatrix(Qu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Us),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var to=class extends Ln{constructor(t=[],e=Ki,n,i,s,o,a,l,c,h){super(t,e,n,i,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},vr=class extends Ln{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends Ln{constructor(t,e,n=ni,i,s,o,a=ke,l=ke,c,h=Pi,f=1){if(h!==Pi&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,i,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},eo=class extends yi{constructor(t,e=ni,n=Ki,i,s,o=ke,a=ke,l,c=Pi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,i,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},no=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ji=class r extends Qn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,n,e,t,o,s,0),m("z","y","x",1,-1,n,e,-t,o,s,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,s,4),m("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Vn(c,3)),this.setAttribute("normal",new Vn(h,3)),this.setAttribute("uv",new Vn(f,2));function m(y,g,x,_,I,S,R,A,v,C,d){let D=S/v,q=R/C,J=S/2,F=R/2,U=A/2,H=v+1,V=C+1,W=0,st=0,Z=new $;for(let lt=0;lt<V;lt++){let vt=lt*q-F;for(let mt=0;mt<H;mt++){let Jt=mt*D-J;Z[y]=Jt*_,Z[g]=vt*I,Z[x]=U,c.push(Z.x,Z.y,Z.z),Z[y]=0,Z[g]=0,Z[x]=A>0?1:-1,h.push(Z.x,Z.y,Z.z),f.push(mt/v),f.push(1-lt/C),W+=1}}for(let lt=0;lt<C;lt++)for(let vt=0;vt<v;vt++){let mt=u+vt+H*lt,Jt=u+vt+H*(lt+1),ct=u+(vt+1)+H*(lt+1),Tt=u+(vt+1)+H*lt;l.push(mt,Jt,Tt),l.push(Jt,ct,Tt),st+=6}a.addGroup(p,st,d),p+=st,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var io=class r extends Qn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new $,h=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let p=n+f/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Vn(o,3)),this.setAttribute("normal",new Vn(a,3)),this.setAttribute("uv",new Vn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ca=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let h=n[i],u=n[i+1]-h,p=(o-h)/u;return(i+p)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new le:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new $,i=[],s=[],o=[],a=new $,l=new xe;for(let p=0;p<=t;p++){let m=p/t;i[p]=this.getTangentAt(m,new $)}s[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),f=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let p=1;p<=t;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(pe(i[p-1].dot(i[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,m))}o[p].crossVectors(i[p],s[p])}if(e===!0){let p=Math.acos(pe(s[0].dot(s[t]),-1,1));p/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(p=-p);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(i[m],p*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Sh(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let u=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,p*=h,i(o,a,u,p)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var td=new $,ed=new $,Oc=new Sh,zc=new Sh,Vc=new Sh,ms=class extends Ca{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new $){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%s]:(ed.subVectors(i[0],i[1]).add(i[0]),c=ed);let f=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s?h=i[(a+2)%s]:(td.subVectors(i[s-1],i[s-2]).add(i[s-1]),h=td),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Oc.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,y,g),zc.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,y,g),Vc.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),zc.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Vc.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Oc.calc(l),zc.calc(l),Vc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new $().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var qn=class r extends Qn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,f=t/a,u=e/l,p=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let _=x*u-o;for(let I=0;I<c;I++){let S=I*f-s;m.push(S,-_,0),y.push(0,0,1),g.push(I/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let I=_+c*x,S=_+c*(x+1),R=_+1+c*(x+1),A=_+1+c*x;p.push(I,S,A),p.push(S,R,A)}this.setIndex(p),this.setAttribute("position",new Vn(m,3)),this.setAttribute("normal",new Vn(y,3)),this.setAttribute("uv",new Vn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};function ks(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(nd(i))i.isRenderTargetTexture?(Kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(nd(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Fn(r){let t={};for(let e=0;e<r.length;e++){let n=ks(r[e]);for(let i in n)t[i]=n[i]}return t}function nd(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function rm(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function wh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var jd={clone:ks,merge:Fn},om=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=om,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ks(t.uniforms),this.uniformsGroups=rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new be().setHex(i.value);break;case"v2":this.uniforms[n].value=new le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new $().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(i.value);break;case"m3":this.uniforms[n].value=new te().fromArray(i.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ra=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ia=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function or(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function aa(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var gs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends gs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gc,endingEnd:Gc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Hc:s=t,a=2*e-n;break;case Wc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hc:o=t,l=2*n-e;break;case Wc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-e)/(i-e),y=m*m,g=y*m,x=-u*g+2*u*y-u*m,_=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*m+1,I=(-1-p)*g+(1.5+p)*y+.5*m,S=p*g-p*y;for(let R=0;R!==a;++R)s[R]=x*o[h+R]+_*o[c+R]+I*o[l+R]+S*o[f+R];return s}},Na=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),f=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*f+o[l+u]*h;return s}},Fa=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Da=class extends gs{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(i-e),y=1-m;for(let g=0;g!==a;++g)s[g]=o[c+g]*y+o[l+g]*m;return s}let u=a*2,p=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=p*u+m*2,_=f[x],I=f[x+1],S=t*u+m*2,R=h[S],A=h[S+1],v=cm(n,e,_,R,i);s[m]=Zd(v,y,I,A,g)}return s}};function Zd(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function lm(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function cm(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Zd(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=lm(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ti=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),aa(t.settings)&&(n.settings={inTangents:or(t.settings.inTangents,Array),outTangents:or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Da(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case ba:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break;case kc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Kt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return ba;case this.InterpolantFactoryMethodSmooth:return ua;case this.InterpolantFactoryMethodBezier:return kc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;aa(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;aa(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){$t("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){$t("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Dp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ua,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let f=a*n,u=f-n,p=f+n;for(let m=0;m!==n;++m){let y=e[f+m];if(y!==e[u+m]||y!==e[p+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let p=0;p!==n;++p)e[u+p]=e[f+p]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,aa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function id(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function sd(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=ba;var xs=class extends ti{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=qr;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Ua.prototype.ValueTypeName="color";var Ba=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};Ba.prototype.ValueTypeName="number";var Oa=class extends gs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)rn.slerpFlat(s,0,o,c-a,o,c,l);return s}},so=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ti{constructor(t,e,n){super(t,e,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=qr;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends ti{constructor(t,e,n,i){super(t,e,n,i)}};za.prototype.ValueTypeName="vector";var fa={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(rd(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!rd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function rd(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Va=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&i.onStart!==void 0&&i.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$d=new Va,_r=class{constructor(t){this.manager=t!==void 0?t:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_r.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=new WeakMap,ka=class extends _r{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=fa.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=ar.get(o);f===void 0&&(f=[],ar.set(o,f)),f.push({onLoad:e,onError:i})}return o}let a=fr("img");function l(){h(),e&&e(this);let f=ar.get(this)||[];for(let u=0;u<f.length;u++){let p=f[u];p.onLoad&&p.onLoad(this)}ar.delete(this),s.manager.itemEnd(t)}function c(f){h(),i&&i(f),fa.remove(`image:${t}`);let u=ar.get(this)||[];for(let p=0;p<u.length;p++){let m=u[p];m.onError&&m.onError(f)}ar.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fa.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ro=class extends _r{constructor(t){super(t)}load(t,e,n,i){let s=new Ln,o=new ka(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}};var la=new $,ca=new rn,Ci=new $,oo=class extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(la,ca,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(la,ca,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(la,ca,Ci.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ds=new $,od=new le,ad=new le,zn=class extends oo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sa*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ds.x,ds.y).multiplyScalar(-t/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-t/ds.z)}getViewSize(t,e){return this.getViewBounds(t,od,ad),e.subVectors(ad,od)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bs=class extends oo{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var lr=-90,cr=1,yr=class extends Ni{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zn(lr,cr,t,e);i.layers=this.layers,this.add(i);let s=new zn(lr,cr,t,e);s.layers=this.layers,this.add(s);let o=new zn(lr,cr,t,e);o.layers=this.layers,this.add(o);let a=new zn(lr,cr,t,e);a.layers=this.layers,this.add(a);let l=new zn(lr,cr,t,e);l.layers=this.layers,this.add(l);let c=new zn(lr,cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,i),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ga=class extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ah="\\[\\]\\.:\\/",hm=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",um="[^"+Ah.replace("\\.","")+"]",dm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),fm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),gm=new RegExp("^"+dm+fm+pm+mm+"$"),xm=["material","materials","bones","map"],ha=["__proto__","constructor","prototype"],qc=class{constructor(t,e,n){let i=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(t){let e=gm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);xm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ha.includes(n)||ha.includes(e.objectIndex)||ha.includes(i)||ha.includes(s)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=qc;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kM=new Float32Array(1);var ld=new xe,ao=class{constructor(t,e,n=0,i=1/0){this.ray=new Qr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ld.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ld),this}intersectObject(t,e=!0,n=[]){return Xc(t,this,n,e),n.sort(cd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)Xc(t[i],this,n,e);return n.sort(cd),n}};function cd(r,t){return r.distance-t.distance}function Xc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)Xc(s[o],t,e,!0)}}var Yc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function Th(r,t,e,n){let i=vm(n);switch(e){case ph:return r*t;case Ya:return r*t/i.components*i.byteLength;case ja:return r*t/i.components*i.byteLength;case Ms:return r*t*2/i.components*i.byteLength;case Za:return r*t*2/i.components*i.byteLength;case mh:return r*t*3/i.components*i.byteLength;case Si:return r*t*4/i.components*i.byteLength;case $a:return r*t*4/i.components*i.byteLength;case uo:case fo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ka:case tl:return Math.max(r,16)*Math.max(t,8)/4;case Ja:case Qa:return Math.max(r,8)*Math.max(t,8)/2;case el:case nl:case sl:case rl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case il:case go:case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ml:case bl:case Sl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case wl:case Al:return Math.ceil(r/4)*Math.ceil(t/4)*8;case xo:case El:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vm(r){switch(r){case ei:case hh:return{byteLength:1,components:1};case Sr:case uh:case bi:return{byteLength:2,components:1};case qa:case Xa:return{byteLength:2,components:4};case ni:case Wa:case ii:return{byteLength:4,components:1};case dh:case fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _f(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function ym(r){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,p=r.createBuffer();r.bindBuffer(c,p),r.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=r.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=r.HALF_FLOAT;else if(h instanceof Uint16Array)m=r.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=r.SHORT;else if(h instanceof Uint32Array)m=r.UNSIGNED_INT;else if(h instanceof Int32Array)m=r.INT;else if(h instanceof Int8Array)m=r.BYTE;else if(h instanceof Uint8Array)m=r.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(r.bindBuffer(h,l),u.length===0)r.bufferSubData(h,0,f);else{u.sort(i);let p=0;for(let m=1;m<u.length;m++){let y=u[p],g=u[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,y=u.length;m<y;m++){let g=u[m];r.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:o,update:a}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tm=`#ifdef USE_AOMAP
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
#endif`,Cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Dm=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,qm=`vec3 transformedNormal = objectNormal;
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
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dg=`#ifdef USE_ANISOTROPY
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
#endif`,fg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,vg=`uniform sampler2D dfgLUT;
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
}`,_g=`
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$g=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform float backgroundBlurriness;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,T0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,R0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,F0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,U0=`#define LAMBERT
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
}`,B0=`#define LAMBERT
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
}`,O0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,H0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,X0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,j0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,J0=`uniform vec3 color;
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
}`,K0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:Mm,alphahash_pars_fragment:bm,alphamap_fragment:Sm,alphamap_pars_fragment:wm,alphatest_fragment:Am,alphatest_pars_fragment:Em,aomap_fragment:Tm,aomap_pars_fragment:Cm,batching_pars_vertex:Rm,batching_vertex:Im,begin_vertex:Pm,beginnormal_vertex:Lm,bsdfs:Nm,iridescence_fragment:Fm,bumpmap_pars_fragment:Dm,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:Om,clipping_planes_vertex:zm,color_fragment:Vm,color_pars_fragment:km,color_pars_vertex:Gm,color_vertex:Hm,common:Wm,defaultnormal_vertex:qm,displacementmap_pars_vertex:Xm,displacementmap_vertex:Ym,emissivemap_fragment:jm,emissivemap_pars_fragment:Zm,colorspace_fragment:$m,colorspace_pars_fragment:Jm,envmap_fragment:Km,envmap_common_pars_fragment:Qm,envmap_pars_fragment:tg,envmap_pars_vertex:eg,envmap_physical_pars_fragment:dg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:og,gradientmap_pars_fragment:ag,lightmap_pars_fragment:lg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:fg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:xg,lights_physical_pars_fragment:vg,lights_fragment_begin:_g,lights_fragment_maps:yg,lights_fragment_end:Mg,lightprobes_pars_fragment:bg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Eg,map_fragment:Tg,map_pars_fragment:Cg,map_particle_fragment:Rg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Dg,morphtarget_pars_vertex:Ug,morphtarget_vertex:Bg,normal_fragment_begin:Og,normal_fragment_maps:zg,normal_pars_fragment:Vg,normal_pars_vertex:kg,normal_vertex:Gg,normalmap_pars_fragment:Hg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:Yg,opaque_fragment:jg,packing:Zg,premultiplied_alpha_fragment:$g,project_vertex:Jg,dithering_fragment:Kg,dithering_pars_fragment:Qg,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:o0,skinning_pars_vertex:a0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:d0,tonemapping_pars_fragment:f0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:x0,uv_vertex:v0,worldpos_vertex:_0,background_vert:y0,background_frag:M0,backgroundCube_vert:b0,backgroundCube_frag:S0,cube_vert:w0,cube_frag:A0,depth_vert:E0,depth_frag:T0,distance_vert:C0,distance_frag:R0,equirect_vert:I0,equirect_frag:P0,linedashed_vert:L0,linedashed_frag:N0,meshbasic_vert:F0,meshbasic_frag:D0,meshlambert_vert:U0,meshlambert_frag:B0,meshmatcap_vert:O0,meshmatcap_frag:z0,meshnormal_vert:V0,meshnormal_frag:k0,meshphong_vert:G0,meshphong_frag:H0,meshphysical_vert:W0,meshphysical_frag:q0,meshtoon_vert:X0,meshtoon_frag:Y0,points_vert:j0,points_frag:Z0,shadow_vert:$0,shadow_frag:J0,sprite_vert:K0,sprite_frag:Q0},Mo=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new to(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ji(5,5,5),s=new mn({name:"CubemapFromEquirect",uniforms:ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:Os});s.uniforms.tEquirect.value=e;let o=new Xe(i,s),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=pn),new yr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Il=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Xe(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ki||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Pl(r,t,e){return new Mo(r,{minFilter:Mi,generateMipmaps:t,type:bi,colorSpace:Xr,depthBuffer:e})}function Er(r,t,e){return new mn({name:r,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:kn,blending:Os,depthTest:!1,depthWrite:!1})}function Jd(r){return Er(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kd(r){return Er(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tx=256,Qd=256,ex=512,Ih=class{constructor(t){this._cubeMapGenerator=new Il(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Tl(6/s),16),tx),a=Math.min(2*o,Qd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Pl(o,!1,!1),n.texture.minFilter=pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=nx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ki||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Tl(i),Qd),ex);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Pl(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function nx(){return Er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Bi={basic:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Fn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Fn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Fn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new be(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Fn([Pt.points,Pt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Fn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Fn([Pt.common,Pt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Fn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Fn([Pt.sprite,Pt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Fn([Pt.common,Pt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Fn([Pt.lights,Pt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Bi.physical={uniforms:Fn([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Cl={r:0,b:0,g:0},ix=new xe,yf=new te;yf.set(-1,0,0,0,1,0,0,0,1);function sx(r,t,e,n,i,s){let o=new be(0),a=i===!0?0:1,l,c,h=null,f=0,u=null,p=new WeakMap,m=null;function y(R){let A=R.isScene===!0?R.background:null;if(A&&A.isTexture){let v=A.mapping;(v===Ki||v===ys||v===co||v===ho)&&R.backgroundBlurriness>0&&A.isPMREMTexture===!1?A=g(R):A=t.get(A)}return A}function g(R){let A=R.background,v=p.get(R);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(R,v));let C=R.backgroundBlurriness;if(v.texture!==A||v.version!==A.pmremVersion||v.blurriness!==C){let d=A.image;if(!(d&&(A.isCubeTexture===!0?d.length===6&&d.includes(void 0)===!1:d.height>0)))return null;m===null&&(m=new Ih(r)),v.renderTarget=m.fromTexture(A,C,v.renderTarget),v.texture!==A&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),A.addEventListener("dispose",v.onTextureDispose),v.texture=A),v.version=A.pmremVersion,v.blurriness=C}return v.renderTarget.texture}function x(R){let A=!1,v=y(R);v===null?I(o,a):v&&v.isColor&&(I(v,1),A=!0);let C=r.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,s):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(R,A){let v=y(A);v&&v.isCubeTexture?(c===void 0&&(c=new Xe(new Ji(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:ks(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,d,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(A.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yf),c.material.toneMapped=ge.getTransfer(v.colorSpace)!==Pe,(h!==v||f!==v.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Xe(new qn(2,2),new mn({name:"BackgroundMaterial",uniforms:ks(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=ge.getTransfer(v.colorSpace)!==Pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,u=r.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function I(R,A){R.getRGB(Cl,wh(r)),e.buffers.color.setClear(Cl.r,Cl.g,Cl.b,A,s)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(R,A=1){o.set(R),a=A,I(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,I(o,a)},render:x,addToRenderList:_,dispose:S}}function rx(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=u(null),s=i,o=!1;function a(q,J,F,U,H){let V=!1,W=f(q,U,F,J);s!==W&&(s=W,c(s.object)),V=p(q,U,F,H),V&&m(q,U,F,H),H!==null&&t.update(H,r.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(q,J,F,U),H!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return r.createVertexArray()}function c(q){return r.bindVertexArray(q)}function h(q){return r.deleteVertexArray(q)}function f(q,J,F,U){let H=U.wireframe===!0,V=n[J.id];V===void 0&&(V={},n[J.id]=V);let W=q.isInstancedMesh===!0?q.id:0,st=V[W];st===void 0&&(st={},V[W]=st);let Z=st[F.id];Z===void 0&&(Z={},st[F.id]=Z);let lt=Z[H];return lt===void 0&&(lt=u(l()),Z[H]=lt),lt}function u(q){let J=[],F=[],U=[];for(let H=0;H<e;H++)J[H]=0,F[H]=0,U[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:F,attributeDivisors:U,object:q,attributes:{},index:null}}function p(q,J,F,U){let H=s.attributes,V=J.attributes,W=0,st=F.getAttributes();for(let Z in st)if(st[Z].location>=0){let vt=H[Z],mt=V[Z];if(mt===void 0&&(Z==="instanceMatrix"&&q.instanceMatrix&&(mt=q.instanceMatrix),Z==="instanceColor"&&q.instanceColor&&(mt=q.instanceColor)),vt===void 0||vt.attribute!==mt||mt&&vt.data!==mt.data)return!0;W++}return s.attributesNum!==W||s.index!==U}function m(q,J,F,U){let H={},V=J.attributes,W=0,st=F.getAttributes();for(let Z in st)if(st[Z].location>=0){let vt=V[Z];vt===void 0&&(Z==="instanceMatrix"&&q.instanceMatrix&&(vt=q.instanceMatrix),Z==="instanceColor"&&q.instanceColor&&(vt=q.instanceColor));let mt={};mt.attribute=vt,vt&&vt.data&&(mt.data=vt.data),H[Z]=mt,W++}s.attributes=H,s.attributesNum=W,s.index=U}function y(){let q=s.newAttributes;for(let J=0,F=q.length;J<F;J++)q[J]=0}function g(q){x(q,0)}function x(q,J){let F=s.newAttributes,U=s.enabledAttributes,H=s.attributeDivisors;F[q]=1,U[q]===0&&(r.enableVertexAttribArray(q),U[q]=1),H[q]!==J&&(r.vertexAttribDivisor(q,J),H[q]=J)}function _(){let q=s.newAttributes,J=s.enabledAttributes;for(let F=0,U=J.length;F<U;F++)J[F]!==q[F]&&(r.disableVertexAttribArray(F),J[F]=0)}function I(q,J,F,U,H,V,W){W===!0?r.vertexAttribIPointer(q,J,F,H,V):r.vertexAttribPointer(q,J,F,U,H,V)}function S(q,J,F,U){y();let H=U.attributes,V=F.getAttributes(),W=J.defaultAttributeValues;for(let st in V){let Z=V[st];if(Z.location>=0){let lt=H[st];if(lt===void 0&&(st==="instanceMatrix"&&q.instanceMatrix&&(lt=q.instanceMatrix),st==="instanceColor"&&q.instanceColor&&(lt=q.instanceColor)),lt!==void 0){let vt=lt.normalized,mt=lt.itemSize,Jt=t.get(lt);if(Jt===void 0)continue;let ct=Jt.buffer,Tt=Jt.type,Nt=Jt.bytesPerElement,Ut=Tt===r.INT||Tt===r.UNSIGNED_INT||lt.gpuType===Wa;if(lt.isInterleavedBufferAttribute){let St=lt.data,Qt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,ze=lt.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Lt=0;Lt<Z.locationSize;Lt++)x(Z.location+Lt,St.meshPerAttribute);q.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Lt=0;Lt<Z.locationSize;Lt++)g(Z.location+Lt);r.bindBuffer(r.ARRAY_BUFFER,ct);for(let Lt=0;Lt<Z.locationSize;Lt++)I(Z.location+Lt,mt/Z.locationSize,Tt,vt,Qt*Nt,(ze+mt/Z.locationSize*Lt)*Nt,Ut)}else{if(lt.isInstancedBufferAttribute){for(let St=0;St<Z.locationSize;St++)x(Z.location+St,lt.meshPerAttribute);q.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let St=0;St<Z.locationSize;St++)g(Z.location+St);r.bindBuffer(r.ARRAY_BUFFER,ct);for(let St=0;St<Z.locationSize;St++)I(Z.location+St,mt/Z.locationSize,Tt,vt,mt*Nt,mt/Z.locationSize*St*Nt,Ut)}}else if(W!==void 0){let vt=W[st];if(vt!==void 0)switch(vt.length){case 2:r.vertexAttrib2fv(Z.location,vt);break;case 3:r.vertexAttrib3fv(Z.location,vt);break;case 4:r.vertexAttrib4fv(Z.location,vt);break;default:r.vertexAttrib1fv(Z.location,vt)}}}}_()}function R(){d();for(let q in n){let J=n[q];for(let F in J){let U=J[F];for(let H in U){let V=U[H];for(let W in V)h(V[W].object),delete V[W];delete U[H]}}delete n[q]}}function A(q){if(n[q.id]===void 0)return;let J=n[q.id];for(let F in J){let U=J[F];for(let H in U){let V=U[H];for(let W in V)h(V[W].object),delete V[W];delete U[H]}}delete n[q.id]}function v(q){for(let J in n){let F=n[J];for(let U in F){let H=F[U];if(H[q.id]===void 0)continue;let V=H[q.id];for(let W in V)h(V[W].object),delete V[W];delete H[q.id]}}}function C(q){for(let J in n){let F=n[J],U=q.isInstancedMesh===!0?q.id:0,H=F[U];if(H!==void 0){for(let V in H){let W=H[V];for(let st in W)h(W[st].object),delete W[st];delete H[V]}delete F[U],Object.keys(F).length===0&&delete n[J]}}}function d(){D(),o=!0,s!==i&&(s=i,c(s.object))}function D(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:d,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function ox(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];e.update(u,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function ax(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Si&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let C=v===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ei&&v!==ii&&!C&&n.convert(v)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),I=r.getParameter(r.MAX_VARYING_VECTORS),S=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),R=r.getParameter(r.MAX_SAMPLES),A=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:I,maxFragmentUniforms:S,maxSamples:R,samples:A}}function lx(r){let t=this,e=null,n=0,i=!1,s=!1,o=new vi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||n!==0||i;return i=u,n=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=r.get(f);if(!i||m===null||m.length===0||s&&!g)s?h(null):c();else{let _=s?0:n,I=_*4,S=x.clippingState||null;l.value=S,S=h(m,u,I,p);for(let R=0;R!==I;++R)S[R]=e[R];x.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,p,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=p+y*4,_=u.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let I=0,S=p;I!==y;++I,S+=4)o.copy(f[I]).applyMatrix4(_,a),o.normal.toArray(g,S),g[S+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var tf=256,cx=3,hx=20,Mf=256,bf=16,ux=3,dx=new $,fx=new be,Ll=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=dx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(fx));let g=new yr(n,i,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tf,Tl(t))}_fromTexture(t,e){t.mapping===Ki||t.mapping===ys?this._setSize(t.image.length===0?tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Pl(t,!1,!1),n=Math.log2(t)-cx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=px(),this._integrationMaterial=mx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/bf);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-ux)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Mf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gx());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function px(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Mf}u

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
	`)}function mx(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bf}},`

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
	`)}function gx(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hx}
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
	`)}function xx(r){let t=new WeakMap,e=new WeakMap,n=null;function i(u,p=!1){return u==null?null:p?o(u):s(u)}function s(u){if(u&&u.isTexture){let p=u.mapping;if(p===co||p===ho)if(t.has(u)){let m=t.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let y=new Mo(m.height);return y.fromEquirectangularTexture(r,u),t.set(u,y),u.addEventListener("dispose",c),a(y.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===co||p===ho,y=p===Ki||p===ys;if(m||y){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return n===null&&(n=new Ll(r)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return m&&_&&_.height>0||y&&_&&l(_)?(n===null&&(n=new Ll(r)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function a(u,p){return p===co?u.mapping=Ki:p===ho&&(u.mapping=ys),u}function l(u){let p=0,m=6;for(let y=0;y<m;y++)u[y]!==void 0&&p++;return p===m}function c(u){let p=u.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:f}}function vx(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ii("WebGLRenderer: "+n+" extension not supported."),i}}}function _x(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let y=s.get(m);y&&(t.remove(y),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return i[y.id]!==void 0||(y.addEventListener("dispose",a),i[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],r.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,I=g.count>=65535?Kr:Jr,S=new I(Math.ceil(_/3)*6,1),R=S.array;if(y!==null){let v=y.array;x=y.version;for(let C=0,d=0;C<_;C+=3){let D=v[C+0],q=v[C+1],J=v[C+2];R[d++]=D,R[d++]=q,R[d++]=q,R[d++]=J,R[d++]=J,R[d++]=D}}else{x=g.version;for(let v=0,C=0;v<_;v+=3){let d=v+0,D=v+1,q=v+2;R[C++]=d,R[C++]=D,R[C++]=D,R[C++]=q,R[C++]=q,R[C++]=d}}S.version=x;let A=s.get(m);A&&t.remove(A),s.set(m,S)}function u(m){let y=s.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return s.get(m)}function p(){for(let m in i){let y=i[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:p}}function yx(r,t,e){let n;function i(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,u){r.drawElements(n,u,s,f*o),e.update(u,n,1)}function c(f,u,p){p!==0&&(r.drawElementsInstanced(n,u,s,f*o,p),e.update(u,n,p))}function h(f,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,s,f,0,p);let y=0;for(let g=0;g<p;g++)y+=u[g];e.update(y,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Mx(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function bx(r,t,e){let n=new WeakMap,i=new Te;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let d=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",d)};u!==void 0&&u.texture.dispose();let p=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],I=0;p===!0&&(I=1),m===!0&&(I=2),y===!0&&(I=3);let S=a.attributes.position.count*I,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let A=new Float32Array(S*R*4*f),v=new Zr(A,S,R,f);v.type=ii,v.needsUpdate=!0;let C=I*4;for(let D=0;D<f;D++){let q=g[D],J=x[D],F=_[D],U=S*R*4*D;for(let H=0;H<q.count;H++){let V=H*C;p===!0&&(i.fromBufferAttribute(q,H),A[U+V+0]=i.x,A[U+V+1]=i.y,A[U+V+2]=i.z,A[U+V+3]=0),m===!0&&(i.fromBufferAttribute(J,H),A[U+V+4]=i.x,A[U+V+5]=i.y,A[U+V+6]=i.z,A[U+V+7]=0),y===!0&&(i.fromBufferAttribute(F,H),A[U+V+8]=i.x,A[U+V+9]=i.y,A[U+V+10]=i.z,A[U+V+11]=F.itemSize===4?i.w:1)}}u={count:f,texture:v,size:new le(S,R)},n.set(a,u),a.addEventListener("dispose",d)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function Sx(r,t,e,n,i){let s=new WeakMap;function o(c){let h=i.render.frame,f=c.geometry,u=t.get(c,f);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var wx={[eh]:"LINEAR_TONE_MAPPING",[nh]:"REINHARD_TONE_MAPPING",[ih]:"CINEON_TONE_MAPPING",[sh]:"ACES_FILMIC_TONE_MAPPING",[oh]:"AGX_TONE_MAPPING",[ah]:"NEUTRAL_TONE_MAPPING",[rh]:"CUSTOM_TONE_MAPPING"};function Ax(r,t,e,n,i,s){let o=new Nn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Qn;h.setAttribute("position",new Vn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vn([0,2,0,0,2,0],2));let f=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xe(h,f),p=new Bs(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,_=null,I=[],S=!1,R=performance.now();this.setSize=function(A,v){o.setSize(A,v),a!==null&&a.setSize(A,v),l!==null&&l.setSize(A,v);for(let C=0;C<I.length;C++){let d=I[C];d.setSize&&d.setSize(A,v)}},this.setEffects=function(A){I=A,S=I.length>0&&I[0].isRenderPass===!0;let v=o.width,C=o.height;I.length>0&&a===null&&(a=new Nn(v,C,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Nn(v,C,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let d=i===!0&&I.some(D=>D.needsDepthTexture===!0);d!==(o.depthTexture!==null)&&(d===!0&&c===null&&(c=new yi(v,C),s===!0&&(c.format=Di,c.type=Vs)),o.dispose(),o.depthTexture=d?c:null,o.resolveDepthBuffer=d,o.storeMultisampledDepthBuffer=d);for(let D=0;D<I.length;D++){let q=I[D];q.setSize&&q.setSize(v,C),d&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(c)}},this.begin=function(A,v){if(g||A.toneMapping===di&&I.length===0)return!1;if(_=v,v!==null){let C=v.width,d=v.height;(o.width!==C||o.height!==d)&&this.setSize(C,d)}return S===!1&&A.setRenderTarget(o),x=A.toneMapping,A.toneMapping=di,!0},this.hasRenderPass=function(){return S},this.end=function(A){A.toneMapping=x,g=!0;let v=performance.now(),C=(v-R)/1e3;R=v;let d=o,D=a;for(let q=0;q<I.length;q++){let J=I[q];J.enabled!==!1&&(J.render(A,D,d,C),J.needsSwap!==!1&&(d=D,D=D===a?l:a))}if(m!==A.outputColorSpace||y!==A.toneMapping){m=A.outputColorSpace,y=A.toneMapping,f.defines={},ge.getTransfer(m)===Pe&&(f.defines.SRGB_TRANSFER="");let q=wx[y];q&&(f.defines[q]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=d.texture,A.setRenderTarget(_),A.render(u,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Sf=new Ln,wf=new yi(1,1),Af=new eo(1),Ef=new Zr,Tf=new Ea,Cf=new to,ef=[],nf=[],sf=new Float32Array(16),rf=new Float32Array(9),of=new Float32Array(4);function Tr(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=ef[i];if(s===void 0&&(s=new Float32Array(i),ef[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function vn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function _n(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Fl(r,t){let e=nf[t];e===void 0&&(e=new Int32Array(t),nf[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function Ex(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Tx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;r.uniform2fv(this.addr,t),_n(e,t)}}function Cx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;r.uniform3fv(this.addr,t),_n(e,t)}}function Rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;r.uniform4fv(this.addr,t),_n(e,t)}}function Ix(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;of.set(n),r.uniformMatrix2fv(this.addr,!1,of),_n(e,n)}}function Px(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;rf.set(n),r.uniformMatrix3fv(this.addr,!1,rf),_n(e,n)}}function Lx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(vn(e,n))return;sf.set(n),r.uniformMatrix4fv(this.addr,!1,sf),_n(e,n)}}function Nx(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Fx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;r.uniform2iv(this.addr,t),_n(e,t)}}function Dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;r.uniform3iv(this.addr,t),_n(e,t)}}function Ux(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;r.uniform4iv(this.addr,t),_n(e,t)}}function Bx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Ox(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;r.uniform2uiv(this.addr,t),_n(e,t)}}function zx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;r.uniform3uiv(this.addr,t),_n(e,t)}}function Vx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;r.uniform4uiv(this.addr,t),_n(e,t)}}function Dl(r){return r.version===0&&(r.compareFunction=_h,r.needsUpdate=!0),r}function kx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Dl(wf):s=Sf,e.setTexture2D(t||s,i)}function Gx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Tf,i)}function Hx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Dl(Af):s=Cf,e.setTextureCube(t||s,i)}function Wx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ef,i)}function qx(r){switch(r){case 5126:return Ex;case 35664:return Tx;case 35665:return Cx;case 35666:return Rx;case 35674:return Ix;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Nx;case 35667:case 35671:return Fx;case 35668:case 35672:return Dx;case 35669:case 35673:return Ux;case 5125:return Bx;case 36294:return Ox;case 36295:return zx;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return kx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Wx}}function Xx(r,t){r.uniform1fv(this.addr,t)}function Yx(r,t){let e=Tr(t,this.size,2);r.uniform2fv(this.addr,e)}function jx(r,t){let e=Tr(t,this.size,3);r.uniform3fv(this.addr,e)}function Zx(r,t){let e=Tr(t,this.size,4);r.uniform4fv(this.addr,e)}function $x(r,t){let e=Tr(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Jx(r,t){let e=Tr(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Kx(r,t){let e=Tr(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Qx(r,t){r.uniform1iv(this.addr,t)}function tv(r,t){r.uniform2iv(this.addr,t)}function ev(r,t){r.uniform3iv(this.addr,t)}function nv(r,t){r.uniform4iv(this.addr,t)}function iv(r,t){r.uniform1uiv(this.addr,t)}function sv(r,t){r.uniform2uiv(this.addr,t)}function rv(r,t){r.uniform3uiv(this.addr,t)}function ov(r,t){r.uniform4uiv(this.addr,t)}function av(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);vn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Dl(wf):o=Sf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function lv(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);vn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Tf,s[o])}function cv(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);vn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Dl(Af):o=Cf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function hv(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);vn(n,s)||(r.uniform1iv(this.addr,s),_n(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ef,s[o])}function uv(r){switch(r){case 5126:return Xx;case 35664:return Yx;case 35665:return jx;case 35666:return Zx;case 35674:return $x;case 35675:return Jx;case 35676:return Kx;case 5124:case 35670:return Qx;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return ov;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return lv;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return hv}}var Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qx(e.type)}},Lh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uv(e.type)}},Nh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function af(r,t){r.seq.push(t),r.map[t.id]=t}function dv(r,t,e){let n=r.name,i=n.length;for(Ch.lastIndex=0;;){let s=Ch.exec(n),o=Ch.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){af(e,c===void 0?new Ph(a,r,t):new Lh(a,r,t));break}else{let f=e.map[a];f===void 0&&(f=new Nh(a),af(e,f)),e=f}}}var Ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);dv(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function lf(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var fv=37297,pv=0;function mv(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var cf=new te;function gv(r){ge._getMatrix(cf,ge.workingColorSpace,r);let t=`mat3( ${cf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(r)){case Yr:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return Kt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function hf(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+mv(r.getShaderSource(t),a)}else return s}function xv(r,t){let e=gv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vv={[eh]:"Linear",[nh]:"Reinhard",[ih]:"Cineon",[sh]:"ACESFilmic",[oh]:"AgX",[ah]:"Neutral",[rh]:"Custom"};function _v(r,t){let e=vv[t];return e===void 0?(Kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rl=new $;function yv(){ge.getLuminanceCoefficients(Rl);let r=Rl.x.toFixed(4),t=Rl.y.toFixed(4),e=Rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function bv(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sv(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function yo(r){return r!==""}function uf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function df(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(r){return r.replace(wv,Av)}function Av(r,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fh(e)}var Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ff(r){return r.replace(Ev,Tv)}function Tv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function pf(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Cv={[lo]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Rv(r){return Cv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Iv={[ys]:"ENVMAP_MODE_REFRACTION"};function Pv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Iv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lv={[th]:"ENVMAP_BLENDING_MULTIPLY",[Pd]:"ENVMAP_BLENDING_MIX",[Ld]:"ENVMAP_BLENDING_ADD"};function Nv(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Lv[r.combine]||"ENVMAP_BLENDING_NONE"}function Fv(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Rv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Pv(e),f=Nv(e),u=Mv(e),p=bv(s),m=i.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(y=[pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?ce.tonemapping_pars_fragment:"",e.toneMapping!==di?_v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,xv("linearToOutputTexel",e.outputColorSpace),yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),o=Fh(o),o=uf(o,e),o=df(o,e),a=Fh(a),a=uf(a,e),a=df(a,e),o=ff(o),a=ff(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+y+o,I=x+g+a,S=lf(i,i.VERTEX_SHADER,_),R=lf(i,i.FRAGMENT_SHADER,I);i.attachShader(m,S),i.attachShader(m,R),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function A(D){if(r.debug.checkShaderErrors){let q=i.getProgramInfoLog(m)||"",J=i.getShaderInfoLog(S)||"",F=i.getShaderInfoLog(R)||"",U=q.trim(),H=J.trim(),V=F.trim(),W=!0,st=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(W=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,m,S,R);else{let Z=hf(i,S,"vertex"),lt=hf(i,R,"fragment");$t("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+U+`
`+Z+`
`+lt)}else U!==""?Kt("WebGLProgram: Program Info Log:",U):(H===""||V==="")&&(st=!1);st&&(D.diagnostics={runnable:W,programLog:U,vertexShader:{log:H,prefix:y},fragmentShader:{log:V,prefix:g}})}i.deleteShader(S),i.deleteShader(R),v=new Ar(i,m),C=Sv(i,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let C;this.getAttributes=function(){return C===void 0&&A(this),C};let d=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return d===!1&&(d=i.getProgramParameter(m,fv)),d},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=R,this}var Dv=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uh(t),e.set(t,n)),n}},Uh=class{constructor(t){this.id=Dv++,this.code=t,this.usedTimes=0}};function Uv(r){return r===Ms||r===go||r===xo}function Bv(r,t,e,n,i,s){let o=new gr,a=new Dh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,C,d,D,q,J){let F=D.fog,U=q.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=t.get(v.envMap||H,V),st=u[v.type],Z=n.precision;v.precision!==null&&(Z=n.getMaxPrecision(v.precision),Z!==v.precision&&Kt("WebGLProgram.getParameters:",v.precision,"not supported, using",Z,"instead."));let lt=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,vt=lt!==void 0?lt.length:0,mt=0;U.morphAttributes.position!==void 0&&(mt=1),U.morphAttributes.normal!==void 0&&(mt=2),U.morphAttributes.color!==void 0&&(mt=3);let Jt,ct,Tt,Nt;if(st){let rt=Bi[st];Jt=rt.vertexShader,ct=rt.fragmentShader}else{Jt=v.vertexShader,ct=v.fragmentShader;let rt=a.getVertexShaderStage(v),ft=a.getFragmentShaderStage(v);a.update(v,rt,ft),Tt=rt.id,Nt=ft.id}let Ut=r.getRenderTarget(),St=r.state.buffers.depth.getReversed(),Qt=q.isInstancedMesh===!0,ze=q.isBatchedMesh===!0,Lt=!!v.map,oe=!!v.matcap,Se=!!W,ie=Se&&W.isPMREMTexture===!0,Ge=!!v.aoMap,Ce=!!v.lightMap,Qe=!!v.bumpMap&&v.wireframe===!1,ee=!!v.normalMap,Mn=!!v.displacementMap,Ye=!!v.emissiveMap,an=!!v.metalnessMap,gn=!!v.roughnessMap,xn=v.anisotropy>0,j=v.clearcoat>0,Ae=v.diffuseRoughness>0,ve=v.dispersion>0,Ne=v.retroreflectivity>0,Ct=v.iridescence>0,He=v.sheen>0,Yt=v.transmission>0,jt=xn&&!!v.anisotropyMap,L=j&&!!v.clearcoatMap,w=j&&!!v.clearcoatNormalMap,Q=j&&!!v.clearcoatRoughnessMap,xt=Ae&&!!v.diffuseRoughnessMap,ut=Ct&&!!v.iridescenceMap,Mt=Ct&&!!v.iridescenceThicknessMap,Et=He&&!!v.sheenColorMap,dt=He&&!!v.sheenRoughnessMap,ht=!!v.specularMap,bt=!!v.specularColorMap,Ft=!!v.specularIntensityMap,z=Yt&&!!v.transmissionMap,at=Yt&&!!v.thicknessMap,pt=!!v.gradientMap,P=!!v.alphaMap,B=v.alphaTest>0,O=!!v.alphaHash,X=!!v.extensions,k=di;v.toneMapped&&(Ut===null||Ut.isXRRenderTarget===!0)&&(k=r.toneMapping);let tt=ie?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,et={shaderID:st,shaderType:v.type,shaderName:v.name,vertexShader:Jt,fragmentShader:ct,defines:v.defines,customVertexShaderID:Tt,customFragmentShaderID:Nt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Z,batching:ze,batchingColor:ze&&q._colorsTexture!==null,instancing:Qt,instancingColor:Qt&&q.instanceColor!==null,instancingMorph:Qt&&q.morphTexture!==null,outputColorSpace:Ut===null?r.outputColorSpace:Ut.isXRRenderTarget===!0?Ut.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Lt,matcap:oe,envMap:Se,envMapMode:Se&&W.mapping,envMapPMREM:ie,envMapMaxLod:ie?tt.length-1:null,envMapSize:ie?tt[0].width:null,aoMap:Ge,lightMap:Ce,bumpMap:Qe,normalMap:ee,displacementMap:Mn,emissiveMap:Ye,normalMapObjectSpace:ee&&v.normalMapType===Dd,normalMapTangentSpace:ee&&v.normalMapType===gh,packedNormalMap:ee&&v.normalMapType===gh&&Uv(v.normalMap.format),metalnessMap:an,roughnessMap:gn,anisotropy:xn,anisotropyMap:jt,clearcoat:j,clearcoatMap:L,clearcoatNormalMap:w,clearcoatRoughnessMap:Q,diffuseRoughness:Ae,diffuseRoughnessMap:xt,dispersion:ve,retroreflection:Ne,iridescence:Ct,iridescenceMap:ut,iridescenceThicknessMap:Mt,sheen:He,sheenColorMap:Et,sheenRoughnessMap:dt,specularMap:ht,specularColorMap:bt,specularIntensityMap:Ft,transmission:Yt,transmissionMap:z,thicknessMap:at,gradientMap:pt,opaque:v.transparent===!1&&v.blending===br&&v.alphaToCoverage===!1,alphaMap:P,alphaTest:B,alphaHash:O,combine:v.combine,mapUv:Lt&&p(v.map.channel),aoMapUv:Ge&&p(v.aoMap.channel),lightMapUv:Ce&&p(v.lightMap.channel),bumpMapUv:Qe&&p(v.bumpMap.channel),normalMapUv:ee&&p(v.normalMap.channel),displacementMapUv:Mn&&p(v.displacementMap.channel),emissiveMapUv:Ye&&p(v.emissiveMap.channel),metalnessMapUv:an&&p(v.metalnessMap.channel),roughnessMapUv:gn&&p(v.roughnessMap.channel),anisotropyMapUv:jt&&p(v.anisotropyMap.channel),clearcoatMapUv:L&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(v.sheenRoughnessMap.channel),specularMapUv:ht&&p(v.specularMap.channel),specularColorMapUv:bt&&p(v.specularColorMap.channel),specularIntensityMapUv:Ft&&p(v.specularIntensityMap.channel),transmissionMapUv:z&&p(v.transmissionMap.channel),thicknessMapUv:at&&p(v.thicknessMap.channel),alphaMapUv:P&&p(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ee||xn),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!U.attributes.uv&&(Lt||P),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&ee===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:St,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:mt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:J.filter(rt=>rt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:r.shadowMap.enabled&&d.length>0,shadowMapType:r.shadowMap.type,toneMapping:k,decodeVideoTexture:Lt&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===Pe,decodeVideoTextureEmissive:Ye&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===Pe,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Cn,flipSided:v.side===kn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:X&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&v.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function y(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let d in v.defines)C.push(d),C.push(v.defines[d]);return v.isRawShaderMaterial===!1&&(g(C,v),x(C,v)),C.push(v.customProgramCacheKey),C.join()}function g(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function x(v,C){o.disableAll(),C.instancing&&o.enable(0),C.instancingColor&&o.enable(1),C.instancingMorph&&o.enable(2),C.matcap&&o.enable(3),C.envMap&&o.enable(4),C.normalMapObjectSpace&&o.enable(5),C.normalMapTangentSpace&&o.enable(6),C.clearcoat&&o.enable(7),C.iridescence&&o.enable(8),C.alphaTest&&o.enable(9),C.vertexColors&&o.enable(10),C.vertexAlphas&&o.enable(11),C.vertexUv1s&&o.enable(12),C.vertexUv2s&&o.enable(13),C.vertexUv3s&&o.enable(14),C.vertexTangents&&o.enable(15),C.anisotropy&&o.enable(16),C.alphaHash&&o.enable(17),C.batching&&o.enable(18),C.dispersion&&o.enable(19),C.retroreflection&&o.enable(24),C.diffuseRoughness&&o.enable(25),C.batchingColor&&o.enable(20),C.gradientMap&&o.enable(21),C.packedNormalMap&&o.enable(22),C.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reversedDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),C.numLightProbeGrids>0&&o.enable(22),C.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let C=u[v.type],d;if(C){let D=Bi[C];d=jd.clone(D.uniforms)}else d=v.uniforms;return d}function I(v,C){let d=h.get(C);return d!==void 0?++d.usedTimes:(d=new Fv(r,C,v,i),c.push(d),h.set(C,d)),d}function S(v){if(--v.usedTimes===0){let C=c.indexOf(v);c[C]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){a.remove(v)}function A(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:I,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:A}}function Ov(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function zv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function mf(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function gf(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function a(u,p,m,y,g,x){let _=r[t];return _===void 0?(_={id:u.id,object:u,geometry:p,material:m,materialVariant:o(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:x},r[t]=_):(_.id=u.id,_.object=u,_.geometry=p,_.material=m,_.materialVariant=o(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=g,_.group=x),t++,_}function l(u,p,m,y,g,x,_){_.reversedDepth===!0&&(g=-g);let I=a(u,p,m,y,g,x);m.transmission>0?n.push(I):m.transparent===!0?i.push(I):e.push(I)}function c(u,p,m,y,g,x){let _=a(u,p,m,y,g,x);m.transmission>0?n.unshift(_):m.transparent===!0?i.unshift(_):e.unshift(_)}function h(u,p){e.length>1&&e.sort(u||zv),n.length>1&&n.sort(p||mf),i.length>1&&i.sort(p||mf)}function f(){for(let u=t,p=r.length;u<p;u++){let m=r[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:f,sort:h}}function Vv(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new gf,r.set(n,[o])):i>=s.length?(o=new gf,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function kv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new be};break;case"SpotLight":e={position:new $,direction:new $,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new $,halfWidth:new $,halfHeight:new $};break}return r[t.id]=e,e}}}function Gv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Hv=0;function Wv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function qv(r){let t=new kv,e=Gv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new $,s=new xe,o=new xe;function a(c){let h=0,f=0,u=0,p=0,m=0,y=0,g=0,x=0,_=0,I=0,S=0,R=0,A=0,v=0,C=0,d=0;c.sort(Wv);for(let q=0,J=c.length;q<J;q++){let F=c[q],U=F.color,H=F.intensity,V=F.distance,W=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Ms?W=F.shadow.map.texture:W=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=U.r*H,f+=U.g*H,u+=U.b*H;else if(F.isSunLight){let st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Z=F.shadow,lt=e.get(F);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[m]=lt,n.sunShadowMap[m]=W;let vt=Z.getViewportCount();for(let mt=0;mt<vt;mt++)n.sunShadowMatrix[y+mt]=Z.getMatrix(mt),n.sunShadowCascade[y+mt]=Z._cascadeData[mt];y+=vt,m++}n.sun[p]=st,p++}else if(F.isDirectionalLight){let st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Z=F.shadow,lt=e.get(F);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,n.directionalShadow[g]=lt,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=F.shadow.matrix,R++}n.directional[g]=st,g++}else if(F.isSpotLight){let st=t.get(F);st.position.setFromMatrixPosition(F.matrixWorld),st.color.copy(U).multiplyScalar(H),st.distance=V,st.coneCos=Math.cos(F.angle),st.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),st.decay=F.decay,n.spot[_]=st;let Z=F.shadow;if(F.map&&(n.spotLightMap[C]=F.map,C++,Z.updateMatrices(F),F.castShadow&&d++),n.spotLightMatrix[_]=Z.matrix,F.castShadow){let lt=e.get(F);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,n.spotShadow[_]=lt,n.spotShadowMap[_]=W,v++}_++}else if(F.isRectAreaLight){let st=t.get(F);st.color.copy(U).multiplyScalar(H),st.halfWidth.set(F.width*.5,0,0),st.halfHeight.set(0,F.height*.5,0),n.rectArea[I]=st,I++}else if(F.isPointLight){let st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),st.distance=F.distance,st.decay=F.decay,F.castShadow){let Z=F.shadow,lt=e.get(F);lt.shadowIntensity=Z.intensity,lt.shadowBias=Z.bias,lt.shadowNormalBias=Z.normalBias,lt.shadowRadius=Z.radius,lt.shadowMapSize=Z.mapSize,lt.shadowCameraNear=Z.camera.near,lt.shadowCameraFar=Z.camera.far,n.pointShadow[x]=lt,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=F.shadow.matrix,A++}n.point[x]=st,x++}else if(F.isHemisphereLight){let st=t.get(F);st.skyColor.copy(F.color).multiplyScalar(H),st.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[S]=st,S++}}I>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let D=n.hash;(D.sunLength!==p||D.directionalLength!==g||D.pointLength!==x||D.spotLength!==_||D.rectAreaLength!==I||D.hemiLength!==S||D.numSunShadows!==m||D.numDirectionalShadows!==R||D.numPointShadows!==A||D.numSpotShadows!==v||D.numSpotMaps!==C)&&(n.sun.length=p,n.directional.length=g,n.spot.length=_,n.rectArea.length=I,n.point.length=x,n.hemi.length=S,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+C-d,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=d,D.sunLength=p,D.directionalLength=g,D.pointLength=x,D.spotLength=_,D.rectAreaLength=I,D.hemiLength=S,D.numSunShadows=m,D.numDirectionalShadows=R,D.numPointShadows=A,D.numSpotShadows=v,D.numSpotMaps=C,n.version=Hv++)}function l(c,h){let f=0,u=0,p=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let _=0,I=c.length;_<I;_++){let S=c[_];if(S.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),f++}else if(S.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),u++}else if(S.isSpotLight){let R=n.spot[m];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(S.matrixWorld),i.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(i),R.direction.transformDirection(x),m++}else if(S.isRectAreaLight){let R=n.rectArea[y];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),o.identity(),s.copy(S.matrixWorld),s.premultiply(x),o.extractRotation(s),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),y++}else if(S.isPointLight){let R=n.point[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),p++}else if(S.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function xf(r){let t=new qv(r),e=[],n=[],i=[];function s(f){h.camera=f,e.length=0,n.length=0,i.length=0}function o(f){f.isLightProbeGrid?i.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),i.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Xv(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new xf(r),t.set(i,[a])):s>=o.length?(a=new xf(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jv=`uniform sampler2D shadow_pass;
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
}`,Zv=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],$v=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],vf=new xe,_o=new $,Rh=new $;function Jv(r,t,e){let n=new Us,i=new le,s=new le,o=new Te,a=new Ia,l=new Pa,c={},h=e.maxTextureSize,f={[_s]:kn,[kn]:_s,[Cn]:Cn},u=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Yv,fragmentShader:jv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Qn;m.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Xe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lo;let x=this.type;this.render=function(A,v,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===dd&&(Kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lo);let d=r.getRenderTarget(),D=r.getActiveCubeFace(),q=r.getActiveMipmapLevel(),J=r.state;J.setBlending(Os),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let F=x!==this.type;F&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(H=>H.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,H=A.length;U<H;U++){let V=A[U],W=V.shadow;if(W===void 0){Kt("WebGLShadowMap:",V,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let st=W.getFrameExtents();i.multiply(st),s.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/st.x),i.x=s.x*st.x,W.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/st.y),i.y=s.y*st.y,W.mapSize.y=s.y));let Z=r.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Z,W.map===null||F===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Mr){if(V.isPointLight){Kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Nn(i.x,i.y,{format:Ms,type:bi,minFilter:pn,magFilter:pn,generateMipmaps:!1}),W.map.texture.name=V.name+".shadowMap",W.map.depthTexture=new yi(i.x,i.y,ii),W.map.depthTexture.name=V.name+".shadowMapDepth",W.map.depthTexture.format=Pi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke}else V.isPointLight?(W.map=new Mo(i.x),W.map.depthTexture=new eo(i.x,ni)):(W.map=new Nn(i.x,i.y),W.map.depthTexture=new yi(i.x,i.y,ni)),W.map.depthTexture.name=V.name+".shadowMap",W.map.depthTexture.format=Pi,this.type===lo?(W.map.depthTexture.compareFunction=Z?vh:xh,W.map.depthTexture.minFilter=pn,W.map.depthTexture.magFilter=pn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let lt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();V.isPointLight!==!0&&W.updateMatrices(V,C);let vt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:C.layers;for(let mt=0;mt<lt;mt++){let Jt=W.getCamera(mt);if(V.isPointLight){let ct=W.camera,Tt=W.matrix,Nt=V.distance||ct.far;Nt!==ct.far&&(ct.far=Nt,ct.updateProjectionMatrix()),_o.setFromMatrixPosition(V.matrixWorld),ct.position.copy(_o),Rh.copy(ct.position),Rh.add(Zv[mt]),ct.up.copy($v[mt]),ct.lookAt(Rh),ct.updateMatrixWorld(),Tt.makeTranslation(-_o.x,-_o.y,-_o.z),vf.multiplyMatrices(ct.projectionMatrix,ct.matrixWorldInverse),W._frustum.setFromProjectionMatrix(vf,ct.coordinateSystem,ct.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)r.setRenderTarget(W.map,mt),r.clear();else{mt===0&&(r.setRenderTarget(W.map),r.clear());let ct=W.getViewport(mt);o.set(s.x*ct.x,s.y*ct.y,s.x*ct.z,s.y*ct.w),J.viewport(o)}n=W.getFrustum(mt),S(v,C,Jt,V,vt,this.type)}W.isPointLightShadow!==!0&&this.type===Mr&&_(W,C),W.needsUpdate=!1}x=this.type,g.needsUpdate=!1,r.setRenderTarget(d,D,q)};function _(A,v){let C=t.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null?A.mapPass=new Nn(i.x,i.y,{format:Ms,type:bi}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(v,null,C,u,y,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value.set(A.map.width,A.map.height),p.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(v,null,C,p,y,null)}function I(A,v,C,d){let D=null,q=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(q!==void 0)D=q;else if(D=C.isPointLight===!0?l:a,r.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let J=D.uuid,F=v.uuid,U=c[J];U===void 0&&(U={},c[J]=U);let H=U[F];H===void 0&&(H=D.clone(),U[F]=H,v.addEventListener("dispose",R)),D=H}if(D.visible=v.visible,D.wireframe=v.wireframe,d===Mr?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:f[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,C.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let J=r.properties.get(D);J.light=C}return D}function S(A,v,C,d,D,q){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&q===Mr)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);let U=t.update(A),H=A.material;if(Array.isArray(H)){let V=U.groups;for(let W=0,st=V.length;W<st;W++){let Z=V[W],lt=H[Z.materialIndex];if(lt&&lt.visible){let vt=I(A,lt,d,q);A.onBeforeShadow(r,A,v,C,U,vt,Z),r.renderBufferDirect(C,null,U,vt,A,Z),A.onAfterShadow(r,A,v,C,U,vt,Z)}}}else if(H.visible){let V=I(A,H,d,q);A.onBeforeShadow(r,A,v,C,U,V,null),r.renderBufferDirect(C,null,U,V,A,null),A.onAfterShadow(r,A,v,C,U,V,null)}}let F=A.children;for(let U=0,H=F.length;U<H;U++)S(F[U],v,C,d,D,q)}function R(A){A.target.removeEventListener("dispose",R);for(let C in c){let d=c[C],D=A.target.uuid;D in d&&(d[D].dispose(),delete d[D])}}}function Kv(r,t){function e(){let z=!1,at=new Te,pt=null,P=new Te(0,0,0,0);return{setMask:function(B){pt!==B&&!z&&(r.colorMask(B,B,B,B),pt=B)},setLocked:function(B){z=B},setClear:function(B,O,X,k,tt){tt===!0&&(B*=k,O*=k,X*=k),at.set(B,O,X,k),P.equals(at)===!1&&(r.clearColor(B,O,X,k),P.copy(at))},reset:function(){z=!1,pt=null,P.set(-1,0,0,0)}}}function n(){let z=!1,at=!1,pt=null,P=null,B=null;return{setReversed:function(O){if(at!==O){let X=t.get("EXT_clip_control");O?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),at=O;let k=B;B=null,this.setClear(k)}},getReversed:function(){return at},setTest:function(O){O?St(r.DEPTH_TEST):Qt(r.DEPTH_TEST)},setMask:function(O){pt!==O&&!z&&(r.depthMask(O),pt=O)},setFunc:function(O){if(at&&(O=Xd[O]),P!==O){switch(O){case pa:r.depthFunc(r.NEVER);break;case ma:r.depthFunc(r.ALWAYS);break;case ga:r.depthFunc(r.LESS);break;case ur:r.depthFunc(r.LEQUAL);break;case xa:r.depthFunc(r.EQUAL);break;case va:r.depthFunc(r.GEQUAL);break;case _a:r.depthFunc(r.GREATER);break;case ya:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}P=O}},setLocked:function(O){z=O},setClear:function(O){B!==O&&(B=O,at&&(O=1-O),r.clearDepth(O))},reset:function(){z=!1,pt=null,P=null,B=null,at=!1}}}function i(){let z=!1,at=null,pt=null,P=null,B=null,O=null,X=null,k=null,tt=null;return{setTest:function(et){z||(et?St(r.STENCIL_TEST):Qt(r.STENCIL_TEST))},setMask:function(et){at!==et&&!z&&(r.stencilMask(et),at=et)},setFunc:function(et,rt,ft){(pt!==et||P!==rt||B!==ft)&&(r.stencilFunc(et,rt,ft),pt=et,P=rt,B=ft)},setOp:function(et,rt,ft){(O!==et||X!==rt||k!==ft)&&(r.stencilOp(et,rt,ft),O=et,X=rt,k=ft)},setLocked:function(et){z=et},setClear:function(et){tt!==et&&(r.clearStencil(et),tt=et)},reset:function(){z=!1,at=null,pt=null,P=null,B=null,O=null,X=null,k=null,tt=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,h={},f={},u={},p=new WeakMap,m=[],y=null,g=!1,x=null,_=null,I=null,S=null,R=null,A=null,v=null,C=new be(0,0,0),d=0,D=!1,q=null,J=null,F=null,U=null,H=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,st=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Z)[1]),W=st>=1):Z.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),W=st>=2);let lt=null,vt={},mt=r.getParameter(r.SCISSOR_BOX),Jt=r.getParameter(r.VIEWPORT),ct=new Te().fromArray(mt),Tt=new Te().fromArray(Jt);function Nt(z,at,pt,P){let B=new Uint8Array(4),O=r.createTexture();r.bindTexture(z,O),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let X=0;X<pt;X++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(at,0,r.RGBA,1,1,P,0,r.RGBA,r.UNSIGNED_BYTE,B):r.texImage2D(at+X,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,B);return O}let Ut={};Ut[r.TEXTURE_2D]=Nt(r.TEXTURE_2D,r.TEXTURE_2D,1),Ut[r.TEXTURE_CUBE_MAP]=Nt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ut[r.TEXTURE_2D_ARRAY]=Nt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ut[r.TEXTURE_3D]=Nt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),St(r.DEPTH_TEST),o.setFunc(ur),ee(!1),Mn(jc),St(r.CULL_FACE),Ce(Os);function St(z){h[z]!==!0&&(r.enable(z),h[z]=!0)}function Qt(z){h[z]!==!1&&(r.disable(z),h[z]=!1)}function ze(z,at){return z===r.FRAMEBUFFER?u[r.DRAW_FRAMEBUFFER]===at&&u[r.READ_FRAMEBUFFER]===at?!1:(r.bindFramebuffer(r.FRAMEBUFFER,at),u[r.DRAW_FRAMEBUFFER]=at,u[r.READ_FRAMEBUFFER]=at,!0):u[z]===at?!1:(r.bindFramebuffer(z,at),u[z]=at,!0)}function Lt(z){return z===r.FRAMEBUFFER&&(z=r.DRAW_FRAMEBUFFER),u[z]||null}function oe(z,at){let pt=m,P=!1;if(z){pt=p.get(at),pt===void 0&&(pt=[],p.set(at,pt));let B=z.textures;if(pt.length!==B.length||pt[0]!==r.COLOR_ATTACHMENT0){for(let O=0,X=B.length;O<X;O++)pt[O]=r.COLOR_ATTACHMENT0+O;pt.length=B.length,P=!0}}else pt[0]!==r.BACK&&(pt[0]=r.BACK,P=!0);P&&r.drawBuffers(pt)}function Se(z){return y!==z?(r.useProgram(z),y=z,!0):!1}let ie={[zs]:r.FUNC_ADD,[pd]:r.FUNC_SUBTRACT,[md]:r.FUNC_REVERSE_SUBTRACT};ie[gd]=r.MIN,ie[xd]=r.MAX;let Ge={[vd]:r.ZERO,[_d]:r.ONE,[yd]:r.SRC_COLOR,[Kc]:r.SRC_ALPHA,[Ed]:r.SRC_ALPHA_SATURATE,[wd]:r.DST_COLOR,[bd]:r.DST_ALPHA,[Md]:r.ONE_MINUS_SRC_COLOR,[Qc]:r.ONE_MINUS_SRC_ALPHA,[Ad]:r.ONE_MINUS_DST_COLOR,[Sd]:r.ONE_MINUS_DST_ALPHA,[Td]:r.CONSTANT_COLOR,[Cd]:r.ONE_MINUS_CONSTANT_COLOR,[Rd]:r.CONSTANT_ALPHA,[Id]:r.ONE_MINUS_CONSTANT_ALPHA};function Ce(z,at,pt,P,B,O,X,k,tt,et){if(z===Os){g===!0&&(Qt(r.BLEND),g=!1);return}if(g===!1&&(St(r.BLEND),g=!0),z!==fd){if(z!==x||et!==D){if((_!==zs||R!==zs)&&(r.blendEquation(r.FUNC_ADD),_=zs,R=zs),et)switch(z){case br:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zc:r.blendFunc(r.ONE,r.ONE);break;case $c:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Jc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:$t("WebGLState: Invalid blending: ",z);break}else switch(z){case br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case $c:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",z);break}I=null,S=null,A=null,v=null,C.set(0,0,0),d=0,x=z,D=et}return}B=B||at,O=O||pt,X=X||P,(at!==_||B!==R)&&(r.blendEquationSeparate(ie[at],ie[B]),_=at,R=B),(pt!==I||P!==S||O!==A||X!==v)&&(r.blendFuncSeparate(Ge[pt],Ge[P],Ge[O],Ge[X]),I=pt,S=P,A=O,v=X),(k.equals(C)===!1||tt!==d)&&(r.blendColor(k.r,k.g,k.b,tt),C.copy(k),d=tt),x=z,D=!1}function Qe(z,at){z.side===Cn?Qt(r.CULL_FACE):St(r.CULL_FACE);let pt=z.side===kn;at&&(pt=!pt),ee(pt),z.blending===br&&z.transparent===!1?Ce(Os):Ce(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let P=z.stencilWrite;a.setTest(P),P&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),an(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?St(r.SAMPLE_ALPHA_TO_COVERAGE):Qt(r.SAMPLE_ALPHA_TO_COVERAGE)}function ee(z){q!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),q=z)}function Mn(z){z!==hd?(St(r.CULL_FACE),z!==J&&(z===jc?r.cullFace(r.BACK):z===ud?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Qt(r.CULL_FACE),J=z}function Ye(z){z!==F&&(W&&r.lineWidth(z),F=z)}function an(z,at,pt){z?(St(r.POLYGON_OFFSET_FILL),(U!==at||H!==pt)&&(U=at,H=pt,o.getReversed()&&(at=-at,pt=-pt),r.polygonOffset(at,pt))):Qt(r.POLYGON_OFFSET_FILL)}function gn(z){z?St(r.SCISSOR_TEST):Qt(r.SCISSOR_TEST)}function xn(z){z===void 0&&(z=r.TEXTURE0+V-1),lt!==z&&(r.activeTexture(z),lt=z)}function j(z,at,pt){pt===void 0&&(lt===null?pt=r.TEXTURE0+V-1:pt=lt);let P=vt[pt];P===void 0&&(P={type:void 0,texture:void 0},vt[pt]=P),(P.type!==z||P.texture!==at)&&(lt!==pt&&(r.activeTexture(pt),lt=pt),r.bindTexture(z,at||Ut[z]),P.type=z,P.texture=at)}function Ae(){let z=vt[lt];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function ve(){try{r.compressedTexImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function Ne(){try{r.compressedTexImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function Ct(){try{r.texSubImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function He(){try{r.texSubImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function Yt(){try{r.compressedTexSubImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function jt(){try{r.compressedTexSubImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function L(){try{r.texStorage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function w(){try{r.texStorage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function Q(){try{r.texImage2D(...arguments)}catch(z){$t("WebGLState:",z)}}function xt(){try{r.texImage3D(...arguments)}catch(z){$t("WebGLState:",z)}}function ut(z){return f[z]!==void 0?f[z]:r.getParameter(z)}function Mt(z,at){f[z]!==at&&(r.pixelStorei(z,at),f[z]=at)}function Et(z){ct.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),ct.copy(z))}function dt(z){Tt.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),Tt.copy(z))}function ht(z,at){let pt=c.get(at);pt===void 0&&(pt=new WeakMap,c.set(at,pt));let P=pt.get(z);P===void 0&&(P=r.getUniformBlockIndex(at,z.name),r.uniformBlockBinding(at,P,P),pt.set(z,P))}function bt(z,at,pt){let B=c.get(at).get(z);l[B]!==pt&&(r.bindBufferBase(r.UNIFORM_BUFFER,B,pt),l[B]=pt)}function Ft(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},f={},lt=null,vt={},u={},l={},p=new WeakMap,m=[],y=null,g=!1,x=null,_=null,I=null,S=null,R=null,A=null,v=null,C=new be(0,0,0),d=0,D=!1,q=null,J=null,F=null,U=null,H=null,ct.set(0,0,r.canvas.width,r.canvas.height),Tt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:St,disable:Qt,bindFramebuffer:ze,getBoundFramebuffer:Lt,drawBuffers:oe,useProgram:Se,setBlending:Ce,setMaterial:Qe,setFlipSided:ee,setCullFace:Mn,setLineWidth:Ye,setPolygonOffset:an,setScissorTest:gn,activeTexture:xn,bindTexture:j,unbindTexture:Ae,compressedTexImage2D:ve,compressedTexImage3D:Ne,texImage2D:Q,texImage3D:xt,pixelStorei:Mt,getParameter:ut,updateUBOMapping:ht,uniformBlockBinding:bt,texStorage2D:L,texStorage3D:w,texSubImage2D:Ct,texSubImage3D:He,compressedTexSubImage2D:Yt,compressedTexSubImage3D:jt,scissor:Et,viewport:dt,reset:Ft}}function Qv(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,f=new Set,u,p=new WeakMap,m=new Set,y=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,w){return g?new OffscreenCanvas(L,w):fr("canvas")}function _(L,w,Q){let xt=1,ut=jt(L);if((ut.width>Q||ut.height>Q)&&(xt=Q/Math.max(ut.width,ut.height)),xt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Mt=Math.floor(xt*ut.width),Et=Math.floor(xt*ut.height);u===void 0&&(u=x(Mt,Et));let dt=w?x(Mt,Et):u;return dt.width=Mt,dt.height=Et,dt.getContext("2d").drawImage(L,0,0,Mt,Et),Kt("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Mt+"x"+Et+")."),dt}else return"data"in L&&Kt("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),L;return L}function I(L){return L.type===ii&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function S(L){r.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function A(L,w,Q,xt,ut,Mt=!1){if(L!==null){if(r[L]!==void 0)return r[L];Kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Et;xt&&(Et=t.get("EXT_texture_norm16"),Et||Kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=w;if(w===r.RED&&(Q===r.FLOAT&&(dt=r.R32F),Q===r.HALF_FLOAT&&(dt=r.R16F),Q===r.UNSIGNED_BYTE&&(dt=r.R8),Q===r.UNSIGNED_SHORT&&Et&&(dt=Et.R16_EXT),Q===r.SHORT&&Et&&(dt=Et.R16_SNORM_EXT)),w===r.RED_INTEGER&&(Q===r.UNSIGNED_BYTE&&(dt=r.R8UI),Q===r.UNSIGNED_SHORT&&(dt=r.R16UI),Q===r.UNSIGNED_INT&&(dt=r.R32UI),Q===r.BYTE&&(dt=r.R8I),Q===r.SHORT&&(dt=r.R16I),Q===r.INT&&(dt=r.R32I)),w===r.RG&&(Q===r.FLOAT&&(dt=r.RG32F),Q===r.HALF_FLOAT&&(dt=r.RG16F),Q===r.UNSIGNED_BYTE&&(dt=r.RG8),Q===r.UNSIGNED_SHORT&&Et&&(dt=Et.RG16_EXT),Q===r.SHORT&&Et&&(dt=Et.RG16_SNORM_EXT)),w===r.RG_INTEGER&&(Q===r.UNSIGNED_BYTE&&(dt=r.RG8UI),Q===r.UNSIGNED_SHORT&&(dt=r.RG16UI),Q===r.UNSIGNED_INT&&(dt=r.RG32UI),Q===r.BYTE&&(dt=r.RG8I),Q===r.SHORT&&(dt=r.RG16I),Q===r.INT&&(dt=r.RG32I)),w===r.RGB_INTEGER&&(Q===r.UNSIGNED_BYTE&&(dt=r.RGB8UI),Q===r.UNSIGNED_SHORT&&(dt=r.RGB16UI),Q===r.UNSIGNED_INT&&(dt=r.RGB32UI),Q===r.BYTE&&(dt=r.RGB8I),Q===r.SHORT&&(dt=r.RGB16I),Q===r.INT&&(dt=r.RGB32I)),w===r.RGBA_INTEGER&&(Q===r.UNSIGNED_BYTE&&(dt=r.RGBA8UI),Q===r.UNSIGNED_SHORT&&(dt=r.RGBA16UI),Q===r.UNSIGNED_INT&&(dt=r.RGBA32UI),Q===r.BYTE&&(dt=r.RGBA8I),Q===r.SHORT&&(dt=r.RGBA16I),Q===r.INT&&(dt=r.RGBA32I)),w===r.RGB&&(Q===r.UNSIGNED_SHORT&&Et&&(dt=Et.RGB16_EXT),Q===r.SHORT&&Et&&(dt=Et.RGB16_SNORM_EXT),Q===r.UNSIGNED_INT_5_9_9_9_REV&&(dt=r.RGB9_E5),Q===r.UNSIGNED_INT_10F_11F_11F_REV&&(dt=r.R11F_G11F_B10F)),w===r.RGBA){let ht=Mt?Yr:ge.getTransfer(ut);Q===r.FLOAT&&(dt=r.RGBA32F),Q===r.HALF_FLOAT&&(dt=r.RGBA16F),Q===r.UNSIGNED_BYTE&&(dt=ht===Pe?r.SRGB8_ALPHA8:r.RGBA8),Q===r.UNSIGNED_SHORT&&Et&&(dt=Et.RGBA16_EXT),Q===r.SHORT&&Et&&(dt=Et.RGBA16_SNORM_EXT),Q===r.UNSIGNED_SHORT_4_4_4_4&&(dt=r.RGBA4),Q===r.UNSIGNED_SHORT_5_5_5_1&&(dt=r.RGB5_A1)}return(dt===r.R16F||dt===r.R32F||dt===r.RG16F||dt===r.RG32F||dt===r.RGBA16F||dt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function v(L,w){let Q;return L?w===null||w===ni||w===Vs?Q=r.DEPTH24_STENCIL8:w===ii?Q=r.DEPTH32F_STENCIL8:w===Sr&&(Q=r.DEPTH24_STENCIL8,Kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ni||w===Vs?Q=r.DEPTH_COMPONENT24:w===ii?Q=r.DEPTH_COMPONENT32F:w===Sr&&(Q=r.DEPTH_COMPONENT16),Q}function C(L,w){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==ke&&L.minFilter!==pn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function d(L){let w=new WeakRef(L);n.get(L).__ref=w,m.add(w),y.register(L,w,w)}function D(L){let w=n.get(L).__ref;w!==void 0&&(m.delete(w),y.unregister(w))}function q(L){F(L.target)}function J(L){U(L.target)}function F(L){L.removeEventListener("dispose",q),D(L),V(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function U(L){L.removeEventListener("dispose",J),D(L),st(L)}function H(){for(let L of m){let w=L.deref();w!==void 0&&(w.isRenderTarget===!0?U(w):F(w))}m.clear(),f.clear()}function V(L){let w=n.get(L);if(w.__webglInit===void 0)return;let Q=L.source,xt=p.get(Q);if(xt){let ut=xt[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&W(L),Object.keys(xt).length===0&&p.delete(Q)}n.remove(L)}function W(L){let w=n.get(L);r.deleteTexture(w.__webglTexture);let Q=L.source,xt=p.get(Q);delete xt[w.__cacheKey],o.memory.textures--}function st(L){let w=n.get(L);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Q=L.depthTexture;if(Q&&Q.renderTarget===L&&F(Q),L.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(w.__webglFramebuffer[ut]))for(let Mt=0;Mt<w.__webglFramebuffer[ut].length;Mt++)r.deleteFramebuffer(w.__webglFramebuffer[ut][Mt]);else r.deleteFramebuffer(w.__webglFramebuffer[ut]);w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer[ut])}else{if(Array.isArray(w.__webglFramebuffer))for(let ut=0;ut<w.__webglFramebuffer.length;ut++)r.deleteFramebuffer(w.__webglFramebuffer[ut]);else r.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&r.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&r.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ut=0;ut<w.__webglColorRenderbuffer.length;ut++)w.__webglColorRenderbuffer[ut]&&r.deleteRenderbuffer(w.__webglColorRenderbuffer[ut]);w.__webglDepthRenderbuffer&&r.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let xt=L.textures;for(let ut=0,Mt=xt.length;ut<Mt;ut++){let Et=n.get(xt[ut]);Et.__webglTexture&&(r.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(xt[ut])}n.remove(L)}let Z=0;function lt(){Z=0}function vt(){return Z}function mt(L){Z=L}function Jt(){let L=Z;return L>=i.maxTextures&&Kt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),Z+=1,L}function ct(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.mipmapsAutoUpdate),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function Tt(L,w){let Q=n.get(L);if(L.isVideoTexture&&He(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Q.__version!==L.version){let xt=L.image;if(xt===null)Kt("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)Kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ce(Q,L,w);return}}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,Q.__webglTexture,r.TEXTURE0+w)}function Nt(L,w){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Ce(Q,L,w);return}else L.isExternalTexture&&(Q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,Q.__webglTexture,r.TEXTURE0+w)}function Ut(L,w){let Q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){Ce(Q,L,w);return}e.bindTexture(r.TEXTURE_3D,Q.__webglTexture,r.TEXTURE0+w)}function St(L,w){let Q=n.get(L);if(L.version>0&&Q.__version!==L.version){Qe(Q,L,w);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Q.__webglTexture,r.TEXTURE0+w)}let Qt={[dr]:r.REPEAT,[Ri]:r.CLAMP_TO_EDGE,[Ma]:r.MIRRORED_REPEAT},ze={[ke]:r.NEAREST,[Ha]:r.NEAREST_MIPMAP_NEAREST,[ch]:r.NEAREST_MIPMAP_LINEAR,[pn]:r.LINEAR,[Nd]:r.LINEAR_MIPMAP_NEAREST,[Mi]:r.LINEAR_MIPMAP_LINEAR},Lt={[Bd]:r.NEVER,[_h]:r.ALWAYS,[Od]:r.LESS,[xh]:r.LEQUAL,[zd]:r.EQUAL,[vh]:r.GEQUAL,[Vd]:r.GREATER,[kd]:r.NOTEQUAL};function oe(L,w){let Q=w.magFilter,xt=w.minFilter;if(w.type===ii&&w.format!==Pi&&w.format!==Di&&t.has("OES_texture_float_linear")===!1&&((Q!==ke||xt!==ke&&xt!==Ha)&&Ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=ke,xt=xt!==ke&&xt!==pn&&w.mipmaps.length>0?Ha:ke),r.texParameteri(L,r.TEXTURE_WRAP_S,Qt[w.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,Qt[w.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,Qt[w.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ze[Q]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ze[xt]),w.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ke||w.minFilter!==ch&&w.minFilter!==Mi||w.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let ut=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Se(L,w){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",q),d(w));let xt=w.source,ut=p.get(xt);ut===void 0&&(ut={},p.set(xt,ut));let Mt=ct(w);if(Mt!==L.__cacheKey){ut[Mt]===void 0&&(ut[Mt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ut[Mt].usedTimes++;let Et=ut[L.__cacheKey];Et!==void 0&&(ut[L.__cacheKey].usedTimes--,Et.usedTimes===0&&W(w)),L.__cacheKey=Mt,L.__webglTexture=ut[Mt].texture}return Q}function ie(L,w,Q){return Math.floor(Math.floor(L/Q)/w)}function Ge(L,w,Q,xt){let Mt=L.updateRanges;if(Mt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,w.width,w.height,Q,xt,w.data);else{Mt.sort((Ft,z)=>Ft.start-z.start);let Et=0;for(let Ft=1;Ft<Mt.length;Ft++){let z=Mt[Et],at=Mt[Ft],pt=z.start+z.count,P=ie(at.start,w.width,4),B=ie(z.start,w.width,4);at.start<=pt+1&&P===B&&ie(at.start+at.count-1,w.width,4)===P?z.count=Math.max(z.count,at.start+at.count-z.start):(++Et,Mt[Et]=at)}Mt.length=Et+1;let dt=e.getParameter(r.UNPACK_ROW_LENGTH),ht=e.getParameter(r.UNPACK_SKIP_PIXELS),bt=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,w.width);for(let Ft=0,z=Mt.length;Ft<z;Ft++){let at=Mt[Ft],pt=Math.floor(at.start/4),P=Math.ceil(at.count/4),B=pt%w.width,O=Math.floor(pt/w.width),X=P,k=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,B),e.pixelStorei(r.UNPACK_SKIP_ROWS,O),e.texSubImage2D(r.TEXTURE_2D,0,B,O,X,k,Q,xt,w.data)}L.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,dt),e.pixelStorei(r.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(r.UNPACK_SKIP_ROWS,bt)}}function Ce(L,w,Q){let xt=r.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(xt=r.TEXTURE_2D_ARRAY),w.isData3DTexture&&(xt=r.TEXTURE_3D);let ut=Se(L,w),Mt=w.source;e.bindTexture(xt,L.__webglTexture,r.TEXTURE0+Q);let Et=n.get(Mt);if(Mt.version!==Et.__version||ut===!0){if(e.activeTexture(r.TEXTURE0+Q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let k=ge.getPrimaries(ge.workingColorSpace),tt=w.colorSpace===Qi?null:ge.getPrimaries(w.colorSpace),et=w.colorSpace===Qi||k===tt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment);let ht=_(w.image,!1,i.maxTextureSize);ht=Yt(w,ht);let bt=s.convert(w.format,w.colorSpace),Ft=s.convert(w.type),z=A(w.internalFormat,bt,Ft,w.normalized,w.colorSpace,w.isVideoTexture);oe(xt,w);let at,pt=w.mipmaps,P=w.isVideoTexture!==!0,B=Et.__version===void 0||ut===!0,O=Mt.dataReady,X=C(w,ht);if(w.isDepthTexture)z=v(w.format===Di,w.type),B&&(P?e.texStorage2D(r.TEXTURE_2D,1,z,ht.width,ht.height):e.texImage2D(r.TEXTURE_2D,0,z,ht.width,ht.height,0,bt,Ft,null));else if(w.isDataTexture)if(pt.length>0){P&&B&&e.texStorage2D(r.TEXTURE_2D,X,z,pt[0].width,pt[0].height);for(let k=0,tt=pt.length;k<tt;k++)at=pt[k],P?O&&e.texSubImage2D(r.TEXTURE_2D,k,0,0,at.width,at.height,bt,Ft,at.data):e.texImage2D(r.TEXTURE_2D,k,z,at.width,at.height,0,bt,Ft,at.data);w.generateMipmaps=!1}else P?(B&&e.texStorage2D(r.TEXTURE_2D,X,z,ht.width,ht.height),O&&Ge(w,ht,bt,Ft)):e.texImage2D(r.TEXTURE_2D,0,z,ht.width,ht.height,0,bt,Ft,ht.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){P&&B&&e.texStorage3D(r.TEXTURE_2D_ARRAY,X,z,pt[0].width,pt[0].height,ht.depth);for(let k=0,tt=pt.length;k<tt;k++)if(at=pt[k],w.format!==Si)if(bt!==null)if(P){if(O)if(w.layerUpdates.size>0){let et=Th(at.width,at.height,w.format,w.type);for(let rt of w.layerUpdates){let ft=at.data.subarray(rt*et/at.data.BYTES_PER_ELEMENT,(rt+1)*et/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,k,0,0,rt,at.width,at.height,1,bt,ft)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,k,0,0,0,at.width,at.height,ht.depth,bt,at.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,k,z,at.width,at.height,ht.depth,0,at.data,0,0);else Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,k,0,0,0,at.width,at.height,ht.depth,bt,Ft,at.data):e.texImage3D(r.TEXTURE_2D_ARRAY,k,z,at.width,at.height,ht.depth,0,bt,Ft,at.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{P&&B&&e.texStorage2D(r.TEXTURE_2D,X,z,pt[0].width,pt[0].height);for(let k=0,tt=pt.length;k<tt;k++)at=pt[k],w.format!==Si?bt!==null?P?O&&e.compressedTexSubImage2D(r.TEXTURE_2D,k,0,0,at.width,at.height,bt,at.data):e.compressedTexImage2D(r.TEXTURE_2D,k,z,at.width,at.height,0,at.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?O&&e.texSubImage2D(r.TEXTURE_2D,k,0,0,at.width,at.height,bt,Ft,at.data):e.texImage2D(r.TEXTURE_2D,k,z,at.width,at.height,0,bt,Ft,at.data)}else if(w.isDataArrayTexture)if(P){if(B&&e.texStorage3D(r.TEXTURE_2D_ARRAY,X,z,ht.width,ht.height,ht.depth),O)if(w.layerUpdates.size>0){let k=Th(ht.width,ht.height,w.format,w.type);for(let tt of w.layerUpdates){let et=ht.data.subarray(tt*k/ht.data.BYTES_PER_ELEMENT,(tt+1)*k/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,tt,ht.width,ht.height,1,bt,Ft,et)}w.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,bt,Ft,ht.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,z,ht.width,ht.height,ht.depth,0,bt,Ft,ht.data);else if(w.isData3DTexture)P?(B&&e.texStorage3D(r.TEXTURE_3D,X,z,ht.width,ht.height,ht.depth),O&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,bt,Ft,ht.data)):e.texImage3D(r.TEXTURE_3D,0,z,ht.width,ht.height,ht.depth,0,bt,Ft,ht.data);else if(w.isFramebufferTexture){if(B)if(P)e.texStorage2D(r.TEXTURE_2D,X,z,ht.width,ht.height);else{let k=ht.width,tt=ht.height;for(let et=0;et<X;et++)e.texImage2D(r.TEXTURE_2D,et,z,k,tt,0,bt,Ft,null),k>>=1,tt>>=1}}else if(w.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let k=r.canvas;if(k.getAttribute("content")!=="drawable"&&k.setAttribute("content","drawable"),ht.hasAttribute("drawable")||ht.setAttribute("drawable",""),ht.parentNode!==k){k.appendChild(ht),f.add(w),k.onpaint=ft=>{let yt=ft.changedElements;for(let Vt of f)yt.includes(Vt.image)&&(Vt.needsUpdate=!0)},k.requestPaint();return}let tt;try{tt=k.getElementImageDefaultSize(ht)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;k.requestPaint();return}let et=Math.ceil(tt.width),rt=Math.ceil(tt.height);if(et===0||rt===0)return;(B||L.__width!==et||L.__height!==rt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,et,rt,0,r.RGBA,r.UNSIGNED_BYTE,null),L.__width=et,L.__height=rt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,ht,{width:et,height:rt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(pt.length>0){if(P&&B){let k=jt(pt[0]);e.texStorage2D(r.TEXTURE_2D,X,z,k.width,k.height)}for(let k=0,tt=pt.length;k<tt;k++)at=pt[k],P?O&&e.texSubImage2D(r.TEXTURE_2D,k,0,0,bt,Ft,at):e.texImage2D(r.TEXTURE_2D,k,z,bt,Ft,at);w.generateMipmaps=!1}else if(P){if(B){let k=jt(ht);e.texStorage2D(r.TEXTURE_2D,X,z,k.width,k.height)}O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,bt,Ft,ht)}else e.texImage2D(r.TEXTURE_2D,0,z,bt,Ft,ht);I(w)&&w.mipmapsAutoUpdate===!0&&S(xt),Et.__version=Mt.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Qe(L,w,Q){if(w.image.length!==6)return;let xt=Se(L,w),ut=w.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+Q);let Mt=n.get(ut);if(ut.version!==Mt.__version||xt===!0){e.activeTexture(r.TEXTURE0+Q);let Et=ge.getPrimaries(ge.workingColorSpace),dt=w.colorSpace===Qi?null:ge.getPrimaries(w.colorSpace),ht=w.colorSpace===Qi||Et===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let bt=w.isCompressedTexture||w.image[0].isCompressedTexture,Ft=w.image[0]&&w.image[0].isDataTexture,z=[];for(let rt=0;rt<6;rt++)!bt&&!Ft?z[rt]=_(w.image[rt],!0,i.maxCubemapSize):z[rt]=Ft?w.image[rt].image:w.image[rt],z[rt]=Yt(w,z[rt]);let at=z[0],pt=s.convert(w.format,w.colorSpace),P=s.convert(w.type),B=A(w.internalFormat,pt,P,w.normalized,w.colorSpace),O=w.isVideoTexture!==!0,X=Mt.__version===void 0||xt===!0,k=ut.dataReady,tt=C(w,at);oe(r.TEXTURE_CUBE_MAP,w);let et;if(w.isDepthTexture){if(B=v(w.format===Di,w.type),X)if(O)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,B,at.width,at.height);else for(let rt=0;rt<6;rt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,B,at.width,at.height,0,pt,P,null)}else if(bt){O&&X&&e.texStorage2D(r.TEXTURE_CUBE_MAP,tt,B,at.width,at.height);for(let rt=0;rt<6;rt++){et=z[rt].mipmaps;for(let ft=0;ft<et.length;ft++){let yt=et[ft];w.format!==Si?pt!==null?O?k&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,0,0,yt.width,yt.height,pt,yt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,B,yt.width,yt.height,0,yt.data):Kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,0,0,yt.width,yt.height,pt,P,yt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft,B,yt.width,yt.height,0,pt,P,yt.data)}}}else{if(et=w.mipmaps,O&&X){et.length>0&&tt++;let rt=jt(z[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,tt,B,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(Ft){O?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,z[rt].width,z[rt].height,pt,P,z[rt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,B,z[rt].width,z[rt].height,0,pt,P,z[rt].data);for(let ft=0;ft<et.length;ft++){let Vt=et[ft].image[rt].image;O?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,0,0,Vt.width,Vt.height,pt,P,Vt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,B,Vt.width,Vt.height,0,pt,P,Vt.data)}}else{O?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,pt,P,z[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,B,pt,P,z[rt]);for(let ft=0;ft<et.length;ft++){let yt=et[ft];O?k&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,0,0,pt,P,yt.image[rt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ft+1,B,pt,P,yt.image[rt])}}}I(w)&&w.mipmapsAutoUpdate===!0&&S(r.TEXTURE_CUBE_MAP),Mt.__version=ut.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ee(L,w,Q,xt,ut,Mt){let Et=s.convert(Q.format,Q.colorSpace),dt=s.convert(Q.type),ht=A(Q.internalFormat,Et,dt,Q.normalized,Q.colorSpace),bt=n.get(w),Ft=n.get(Q);if(Ft.__renderTarget=w,!bt.__hasExternalTextures){let z=Math.max(1,w.width>>Mt),at=Math.max(1,w.height>>Mt);ut===r.TEXTURE_3D||ut===r.TEXTURE_2D_ARRAY?e.texImage3D(ut,Mt,ht,z,at,w.depth,0,Et,dt,null):e.texImage2D(ut,Mt,ht,z,at,0,Et,dt,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),Ct(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,xt,ut,Ft.__webglTexture,0,Ne(w)):(ut===r.TEXTURE_2D||ut>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,xt,ut,Ft.__webglTexture,Mt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Mn(L,w,Q){if(r.bindRenderbuffer(r.RENDERBUFFER,L),w.depthBuffer){let xt=w.depthTexture,ut=xt&&xt.isDepthTexture?xt.type:null,Mt=v(w.stencilBuffer,ut),Et=w.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Ct(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ne(w),Mt,w.width,w.height):Q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne(w),Mt,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,Mt,w.width,w.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Et,r.RENDERBUFFER,L)}else{let xt=w.textures;for(let ut=0;ut<xt.length;ut++){let Mt=xt[ut],Et=s.convert(Mt.format,Mt.colorSpace),dt=s.convert(Mt.type),ht=A(Mt.internalFormat,Et,dt,Mt.normalized,Mt.colorSpace);Ct(w)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ne(w),ht,w.width,w.height):Q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ne(w),ht,w.width,w.height):r.renderbufferStorage(r.RENDERBUFFER,ht,w.width,w.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ye(L,w,Q){let xt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(w.depthTexture);ut.__renderTarget=w;let Mt=xt?w.depthTexture.image[0]:w.depthTexture.image;(!ut.__webglTexture||Mt.width!==w.width||Mt.height!==w.height)&&(Mt.width=w.width,Mt.height=w.height,w.depthTexture.needsUpdate=!0),xt?St(w.depthTexture,0):Tt(w.depthTexture,0);let Et=ut.__webglTexture,dt=Ne(w),ht=xt?r.TEXTURE_CUBE_MAP_POSITIVE_X+Q:r.TEXTURE_2D,bt=w.depthTexture.format===Di?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(w.depthTexture.format===Pi)Ct(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,bt,ht,Et,0,dt):r.framebufferTexture2D(r.FRAMEBUFFER,bt,ht,Et,0);else if(w.depthTexture.format===Di)Ct(w)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,bt,ht,Et,0,dt):r.framebufferTexture2D(r.FRAMEBUFFER,bt,ht,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(L){let w=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){let xt=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),xt){let ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,xt.removeEventListener("dispose",ut)};xt.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=xt}if(L.depthTexture&&!w.__autoAllocateDepthBuffer)if(Q)for(let xt=0;xt<6;xt++)Ye(w.__webglFramebuffer[xt],L,xt);else L.texture.mipmaps.length>0?Ye(w.__webglFramebuffer[0],L,0):Ye(w.__webglFramebuffer,L,0);else if(Q){w.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[xt]),w.__webglDepthbuffer[xt]===void 0)w.__webglDepthbuffer[xt]=r.createRenderbuffer(),Mn(w.__webglDepthbuffer[xt],L,!1);else{let ut=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer[xt];r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,Mt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=r.createRenderbuffer(),Mn(w.__webglDepthbuffer,L,!1);else{let ut=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Mt=w.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,ut,r.RENDERBUFFER,Mt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function gn(L,w,Q){let xt=n.get(L);w!==void 0&&ee(xt.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Q!==void 0&&an(L)}function xn(L){let w=L.texture,Q=n.get(L),xt=n.get(w);L.addEventListener("dispose",J),d(L);let ut=L.textures,Mt=L.isWebGLCubeRenderTarget===!0,Et=ut.length>1;if(Et||(xt.__webglTexture===void 0&&(xt.__webglTexture=r.createTexture()),xt.__version=w.version,o.memory.textures++),Mt){Q.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0){Q.__webglFramebuffer[dt]=[];for(let ht=0;ht<w.mipmaps.length;ht++)Q.__webglFramebuffer[dt][ht]=r.createFramebuffer()}else Q.__webglFramebuffer[dt]=r.createFramebuffer()}else{if(w.mipmaps.length>0){Q.__webglFramebuffer=[];for(let dt=0;dt<w.mipmaps.length;dt++)Q.__webglFramebuffer[dt]=r.createFramebuffer()}else Q.__webglFramebuffer=r.createFramebuffer();if(Et)for(let dt=0,ht=ut.length;dt<ht;dt++){let bt=n.get(ut[dt]);bt.__webglTexture===void 0&&(bt.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&Ct(L)===!1){Q.__webglMultisampledFramebuffer=r.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let dt=0;dt<ut.length;dt++){let ht=ut[dt];Q.__webglColorRenderbuffer[dt]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Q.__webglColorRenderbuffer[dt]);let bt=s.convert(ht.format,ht.colorSpace),Ft=s.convert(ht.type),z=A(ht.internalFormat,bt,Ft,ht.normalized,ht.colorSpace,L.isXRRenderTarget===!0),at=Ne(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,at,z,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+dt,r.RENDERBUFFER,Q.__webglColorRenderbuffer[dt])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=r.createRenderbuffer(),Mn(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(r.TEXTURE_CUBE_MAP,xt.__webglTexture),oe(r.TEXTURE_CUBE_MAP,w);for(let dt=0;dt<6;dt++)if(w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)ee(Q.__webglFramebuffer[dt][ht],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,ht);else ee(Q.__webglFramebuffer[dt],L,w,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);I(w)?S(r.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let dt=0,ht=ut.length;dt<ht;dt++){let bt=ut[dt],Ft=n.get(bt),z=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(z,Ft.__webglTexture),oe(z,bt),ee(Q.__webglFramebuffer,L,bt,r.COLOR_ATTACHMENT0+dt,z,0),I(bt)&&S(z)}e.unbindTexture()}else{let dt=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(dt,xt.__webglTexture),oe(dt,w),w.mipmaps.length>0)for(let ht=0;ht<w.mipmaps.length;ht++)ee(Q.__webglFramebuffer[ht],L,w,r.COLOR_ATTACHMENT0,dt,ht);else ee(Q.__webglFramebuffer,L,w,r.COLOR_ATTACHMENT0,dt,0);I(w)?S(dt):w.mipmaps.length>0&&r.texParameteri(dt,r.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&an(L)}function j(L){let w=L.textures;for(let Q=0,xt=w.length;Q<xt;Q++){let ut=w[Q];if(I(ut)&&ut.mipmapsAutoUpdate===!0){let Mt=R(L),Et=n.get(ut).__webglTexture;e.bindTexture(Mt,Et),S(Mt),e.unbindTexture()}}}let Ae=[];function ve(L){if(L.samples>0){if(Ct(L)===!1){let w=L.textures,Q=L.width,xt=L.height,ut=r.COLOR_BUFFER_BIT,Mt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Et=n.get(L),dt=w.length>1;if(dt)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ut|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ut|=r.STENCIL_BUFFER_BIT)),dt){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);let Ft=n.get(w[bt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ft,0)}r.blitFramebuffer(0,0,Q,xt,0,0,Q,xt,ut,r.NEAREST),l===!0&&(Ae.length=0,Ae.push(r.COLOR_ATTACHMENT0+bt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ae.push(Mt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,Ae))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),dt)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.RENDERBUFFER,Et.__webglColorRenderbuffer[bt]);let Ft=n.get(w[bt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,Et.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+bt,r.TEXTURE_2D,Ft,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let w=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[w])}}}function Ne(L){return Math.min(i.maxSamples,L.samples)}function Ct(L){let w=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function He(L){let w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Yt(L,w){let Q=L.colorSpace,xt=L.format,ut=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==Xr&&Q!==Qi&&(ge.getTransfer(Q)===Pe?(xt!==Si||ut!==ei)&&Kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",Q)),w}function jt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=lt,this.getTextureUnits=vt,this.setTextureUnits=mt,this.setTexture2D=Tt,this.setTexture2DArray=Nt,this.setTexture3D=Ut,this.setTextureCube=St,this.rebindTextures=gn,this.setupRenderTarget=xn,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ct,this.dispose=H}function t_(r,t){function e(n,i=Qi){let s,o=ge.getTransfer(i);if(n===ei)return r.UNSIGNED_BYTE;if(n===qa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return r.UNSIGNED_SHORT_5_5_5_1;if(n===dh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===hh)return r.BYTE;if(n===uh)return r.SHORT;if(n===Sr)return r.UNSIGNED_SHORT;if(n===Wa)return r.INT;if(n===ni)return r.UNSIGNED_INT;if(n===ii)return r.FLOAT;if(n===bi)return r.HALF_FLOAT;if(n===ph)return r.ALPHA;if(n===mh)return r.RGB;if(n===Si)return r.RGBA;if(n===Pi)return r.DEPTH_COMPONENT;if(n===Di)return r.DEPTH_STENCIL;if(n===Ya)return r.RED;if(n===ja)return r.RED_INTEGER;if(n===Ms)return r.RG;if(n===Za)return r.RG_INTEGER;if(n===$a)return r.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===Pe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===uo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===uo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===Qa||n===tl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ja)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===go||n===ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===el||n===nl)return o===Pe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===il)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return s.COMPRESSED_R11_EAC;if(n===rl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===go)return s.COMPRESSED_RG11_EAC;if(n===ol)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===al)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===Pe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===bl||n===Sl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ml)return o===Pe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Al||n===xo||n===El)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,Bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new no(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new mn({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new qn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oh=class extends Li{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,y=typeof XRWebGLBinding<"u",g=new Bh,x={},_=e.getContextAttributes(),I=null,S=null,R=[],A=[],v=new le,C=null,d=null,D=new zn;D.viewport=new Te;let q=new zn;q.viewport=new Te;let J=[D,q],F=new Ga,U=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ct){let Tt=R[ct];return Tt===void 0&&(Tt=new xr,R[ct]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(ct){let Tt=R[ct];return Tt===void 0&&(Tt=new xr,R[ct]=Tt),Tt.getGripSpace()},this.getHand=function(ct){let Tt=R[ct];return Tt===void 0&&(Tt=new xr,R[ct]=Tt),Tt.getHandSpace()};function V(ct){let Tt=A.indexOf(ct.inputSource);if(Tt===-1)return;let Nt=R[Tt];Nt!==void 0&&(Nt.update(ct.inputSource,ct.frame,c||o),Nt.dispatchEvent({type:ct.type,data:ct.inputSource}))}function W(){i.removeEventListener("select",V),i.removeEventListener("selectstart",V),i.removeEventListener("selectend",V),i.removeEventListener("squeeze",V),i.removeEventListener("squeezestart",V),i.removeEventListener("squeezeend",V),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",st);for(let ct=0;ct<R.length;ct++){let Tt=A[ct];Tt!==null&&(A[ct]=null,R[ct].disconnect(Tt))}U=null,H=null,g.reset();for(let ct in x)delete x[ct];if(t.setRenderTarget(I),p=null,u=null,f=null,i=null,S=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(v.width,v.height,!1),d!==null){let ct=d.camera;ct.fov=d.fov,ct.zoom=d.zoom,ct.updateProjectionMatrix(),d=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ct){s=ct,n.isPresenting===!0&&Kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ct){a=ct,n.isPresenting===!0&&Kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ct){c=ct},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(i,e)),f},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(ct){if(i=ct,i!==null){if(I=t.getRenderTarget(),i.addEventListener("select",V),i.addEventListener("selectstart",V),i.addEventListener("selectend",V),i.addEventListener("squeeze",V),i.addEventListener("squeezestart",V),i.addEventListener("squeezeend",V),i.addEventListener("end",W),i.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,Ut=null,St=null;_.depth&&(St=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Nt=_.stencil?Di:Pi,Ut=_.stencil?Vs:ni);let Qt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:s};f=this.getBinding(),u=f.createProjectionLayer(Qt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Nn(u.textureWidth,u.textureHeight,{format:Si,type:ei,depthTexture:new yi(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Nt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,e,Nt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Nn(p.framebufferWidth,p.framebufferHeight,{format:Si,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function st(ct){for(let Tt=0;Tt<ct.removed.length;Tt++){let Nt=ct.removed[Tt],Ut=A.indexOf(Nt);Ut>=0&&(A[Ut]=null,R[Ut].disconnect(Nt))}for(let Tt=0;Tt<ct.added.length;Tt++){let Nt=ct.added[Tt],Ut=A.indexOf(Nt);if(Ut===-1){for(let Qt=0;Qt<R.length;Qt++)if(Qt>=A.length){A.push(Nt),Ut=Qt;break}else if(A[Qt]===null){A[Qt]=Nt,Ut=Qt;break}if(Ut===-1)break}let St=R[Ut];St&&St.connect(Nt)}}function Z(ct,Tt){Tt===null?ct.matrixWorld.copy(ct.matrix):ct.matrixWorld.multiplyMatrices(Tt.matrixWorld,ct.matrix),ct.matrixWorldInverse.copy(ct.matrixWorld).invert()}this.updateCamera=function(ct){if(i===null)return;let Tt=ct.near,Nt=ct.far;g.texture!==null&&(g.depthNear>0&&(Tt=g.depthNear),g.depthFar>0&&(Nt=g.depthFar)),F.near=q.near=D.near=Tt,F.far=q.far=D.far=Nt,(U!==F.near||H!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,H=F.far),F.layers.mask=ct.layers.mask|6,D.layers.mask=F.layers.mask&-5,q.layers.mask=F.layers.mask&-3;let Ut=ct.parent,St=F.cameras;Z(F,Ut);for(let Qt=0;Qt<St.length;Qt++)Z(St[Qt],Ut);F.projectionMatrix.copy(D.projectionMatrix),F.projectionMatrixInverse.copy(D.projectionMatrixInverse),d===null&&ct.isPerspectiveCamera&&(d={camera:ct,fov:ct.fov,zoom:ct.zoom}),lt(ct,F,Ut)};function lt(ct,Tt,Nt){Nt===null?ct.matrix.copy(Tt.matrixWorld):(ct.matrix.copy(Nt.matrixWorld),ct.matrix.invert(),ct.matrix.multiply(Tt.matrixWorld)),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.updateMatrixWorld(!0),ct.projectionMatrix.copy(Tt.projectionMatrix),ct.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),ct.isPerspectiveCamera&&(ct.fov=Sa*2*Math.atan(1/ct.projectionMatrix.elements[5]),ct.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ct){l=ct,u!==null&&(u.fixedFoveation=ct),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ct)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(ct){return x[ct]};let vt=null;function mt(ct,Tt){if(h=Tt.getViewerPose(c||o),m=Tt,h!==null){let Nt=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Ut=!1;Nt.length!==F.cameras.length&&(F.cameras.length=0,Ut=!0);for(let Lt=0;Lt<Nt.length;Lt++){let oe=Nt[Lt],Se=null;if(p!==null)Se=p.getViewport(oe);else{let Ge=f.getViewSubImage(u,oe);Se=Ge.viewport,Lt===0&&(t.setRenderTargetTextures(S,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(S))}let ie=J[Lt];ie===void 0&&(ie=new zn,ie.layers.enable(Lt),ie.viewport=new Te,J[Lt]=ie),ie.matrix.fromArray(oe.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(oe.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Se.x,Se.y,Se.width,Se.height),Lt===0&&(F.matrix.copy(ie.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ut===!0&&F.cameras.push(ie)}let St=i.enabledFeatures;if(St&&St.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Lt=f.getDepthInformation(Nt[0]);Lt&&Lt.isValid&&Lt.texture&&g.init(Lt,i.renderState)}if(St&&St.includes("camera-access")&&y){t.state.unbindTexture(),f=n.getBinding();for(let Lt=0;Lt<Nt.length;Lt++){let oe=Nt[Lt].camera;if(oe){let Se=x[oe];Se||(Se=new no,x[oe]=Se);let ie=f.getCameraImage(oe);Se.sourceTexture=ie}}}}for(let Nt=0;Nt<R.length;Nt++){let Ut=A[Nt],St=R[Nt];Ut!==null&&St!==void 0&&St.update(Ut,Tt,c||o)}vt&&vt(ct,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),m=null}let Jt=new _f;Jt.setAnimationLoop(mt),this.setAnimationLoop=function(ct){vt=ct},this.dispose=function(){}}},i_=new xe,Rf=new te;Rf.set(-1,0,0,0,1,0,0,0,1);function s_(r,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function n(g,x){x.color.getRGB(g.fogColor.value,wh(r)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function i(g,x,_,I,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(g,x):x.isMeshLambertMaterial?(s(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(g,x),f(g,x)):x.isMeshPhongMaterial?(s(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(g,x),u(g,x),x.isMeshPhysicalMaterial&&p(g,x,S)):x.isMeshMatcapMaterial?(s(g,x),m(g,x)):x.isMeshDepthMaterial?s(g,x):x.isMeshDistanceMaterial?(s(g,x),y(g,x)):x.isMeshNormalMaterial?s(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,I):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===kn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===kn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),I=_.envMap,S=_.envMapRotation;I&&(g.envMap.value=I,g.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(S)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Rf),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,I){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=I*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function p(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===kn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function r_(r,t,e,n){let i={},s={};function o(_,I){let S=I.program;n.uniformBlockBinding(_,S,i[_.id])}function a(_,I){let S=i[_.id];S===void 0&&(m(_),S=l(_),i[_.id]=S,_.addEventListener("dispose",g));let R=I.program;n.updateUBOMapping(_,R);let A=t.render.frame;s[_.id]!==A&&(c(_),s[_.id]=A)}function l(_){let I=r.createBuffer(),S=_.__size,R=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,I),r.bufferData(r.UNIFORM_BUFFER,S,R),r.bindBuffer(r.UNIFORM_BUFFER,null),I}function c(_){let I=i[_.id],S=_.uniforms,R=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,I);for(let A=0,v=S.length;A<v;A++){let C=S[A];if(Array.isArray(C))for(let d=0,D=C.length;d<D;d++)h(C[d],A,d,R);else h(C,A,0,R)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(_,I,S,R){if(u(_,I,S,R)===!0){let A=_.__offset,v=_.value;if(Array.isArray(v)){let C=0;for(let d=0;d<v.length;d++){let D=v[d],q=y(D,!0);f(D,_.__data,C),C+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,A,_.__data)}}function f(_,I,S){typeof _=="number"||typeof _=="boolean"?I[S]=_:_.isMatrix3?(I[S]=_.elements[0],I[S+1]=_.elements[1],I[S+2]=_.elements[2],I[S+3]=0,I[S+4]=_.elements[3],I[S+5]=_.elements[4],I[S+6]=_.elements[5],I[S+7]=0,I[S+8]=_.elements[6],I[S+9]=_.elements[7],I[S+10]=_.elements[8],I[S+11]=0):ArrayBuffer.isView(_)?I.set(_.subarray(0,I.length-S),S):_.toArray(I,S)}function u(_,I,S,R){let A=_.value,v=I+"_"+S;if(Array.isArray(A)){R[v]===void 0&&(R[v]=[]);let C=R[v],d=!1;for(let D=0;D<A.length;D++)p(A[D],C,D)===!0&&(d=!0);return d}return p(A,R,v)}function p(_,I,S){if(I[S]===void 0)return typeof _=="number"||typeof _=="boolean"?I[S]=_:ArrayBuffer.isView(_)?I[S]=_.slice():I[S]=_.clone(),!0;{let R=I[S];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return I[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){let I=_.uniforms,S=0,R=16;for(let v=0,C=I.length;v<C;v++){let d=Array.isArray(I[v])?I[v]:[I[v]];for(let D=0,q=d.length;D<q;D++){let J=d[D],F=Array.isArray(J.value)?J.value:[J.value],U=Array.isArray(I[v])||Array.isArray(J.value),H=S;for(let W=0,st=F.length;W<st;W++){let Z=F[W],lt=y(Z,U),vt=S%R,mt=vt%lt.boundary,Jt=vt+mt;S+=mt,Jt!==0&&R-Jt<lt.storage&&(S+=R-Jt),W===0&&(H=S),S+=lt.storage}let V=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new V((S-H)/Float32Array.BYTES_PER_ELEMENT),J.__offset=H}}let A=S%R;return A>0&&(S+=R-A),_.__size=S,_.__cache={},this}function y(_,I){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Kt("WebGLRenderer: Unsupported uniform value type.",_),I===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(_){let I=_.target;I.removeEventListener("dispose",g),r.deleteBuffer(i[I.id]),delete i[I.id],delete s[I.id]}function x(){for(let _ in i)r.deleteBuffer(i[_]);i={},s={}}return{bind:o,update:a,dispose:x}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function a_(){return Ui===null&&(Ui=new $i(o_,16,16,Ms,bi),Ui.name="DFG_LUT",Ui.minFilter=pn,Ui.magFilter=pn,Ui.wrapS=Ri,Ui.wrapT=Ri,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Nl=class{constructor(t={}){let{canvas:e=Hd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ei}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let y=p,g=new Set([$a,Za,ja]),x=new Set([ei,ni,Sr,Vs,qa,Xa]),_=new Uint32Array(4),I=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,A=null,v=[],C=[],d=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,q=!1,J=null,F=null,U=null,H=null;this._outputColorSpace=On;let V=0,W=0,st=null,Z=-1,lt=null,vt=new Te,mt=new Te,Jt=null,ct=new be(0),Tt=0,Nt=e.width,Ut=e.height,St=1,Qt=null,ze=null,Lt=new Te(0,0,Nt,Ut),oe=new Te(0,0,Nt,Ut),Se=!1,ie=new Us,Ge=new Ta,Ce=!1,Qe=!1,ee=new xe,Mn=new $,Ye=new Te,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function xn(){return st===null?St:1}let j=n;function Ae(E,Y){return e.getContext(E,Y)}let ve,Ne,Ct,He,Yt,jt,L,w,Q,xt,ut,Mt,Et,dt,ht,bt,Ft,z,at,pt,P,B,O;try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",et,!1),e.addEventListener("webglcontextcreationerror",rt,!1),j===null){let Y="webgl2";if(j=Ae(Y,E),j===null)throw Ae(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}X()}catch(E){throw e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),$t("WebGLRenderer: "+E.message),E}function X(){ve=new vx(j),ve.init(),P=new t_(j,ve),Ne=new ax(j,ve,t,P),Ct=new Kv(j,ve),Ne.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),F=j.createFramebuffer(),U=j.createFramebuffer(),H=j.createFramebuffer(),He=new Mx(j),Yt=new Ov,jt=new Qv(j,ve,Ct,Yt,Ne,P,He),L=new xx(D),w=new ym(j),B=new rx(j,w),Q=new _x(j,w,He,B),xt=new Sx(j,Q,w,B,He),z=new bx(j,Ne,jt),ht=new lx(Yt),ut=new Bv(D,L,ve,Ne,B,ht),Mt=new s_(D,Yt),Et=new Vv,dt=new Xv(ve),Ft=new sx(D,L,Ct,xt,m,l),bt=new Jv(D,xt,Ne),O=new r_(j,He,Ne,Ct),at=new ox(j,ve,He),pt=new yx(j,ve,He),He.programs=ut.programs,D.capabilities=Ne,D.extensions=ve,D.properties=Yt,D.renderLists=Et,D.shadowMap=bt,D.state=Ct,D.info=He}y!==ei&&(d=new Ax(y,e.width,e.height,a,i,s));let k=new Oh(D,j);this.xr=k,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let E=ve.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ve.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(E){E===void 0||E===St||(St=E,this.setSize(Nt,Ut,!1))},this.getSize=function(E){return E.set(Nt,Ut)},this.setSize=function(E,Y,ot=!0){if(k.isPresenting){Kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=E,Ut=Y,e.width=Math.floor(E*St),e.height=Math.floor(Y*St),ot===!0&&(e.style.width=E+"px",e.style.height=Y+"px"),d!==null&&d.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.getDrawingBufferSize=function(E){return E.set(Nt*St,Ut*St).floor()},this.setDrawingBufferSize=function(E,Y,ot){Nt=E,Ut=Y,St=ot,e.width=Math.floor(E*ot),e.height=Math.floor(Y*ot),d!==null&&d.setSize(e.width,e.height),this.setViewport(0,0,E,Y)},this.setEffects=function(E){if(y===ei){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let Y=0;Y<E.length;Y++)if(E[Y].isOutputPass===!0){Kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}d.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(vt)},this.getViewport=function(E){return E.copy(Lt)},this.setViewport=function(E,Y,ot,nt){E.isVector4?Lt.set(E.x,E.y,E.z,E.w):Lt.set(E,Y,ot,nt),Ct.viewport(vt.copy(Lt).multiplyScalar(xn()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,Y,ot,nt){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,Y,ot,nt),Ct.scissor(mt.copy(oe).multiplyScalar(xn()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(E){Ct.setScissorTest(Se=E)},this.setOpaqueSort=function(E){Qt=E},this.setTransparentSort=function(E){ze=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(E=!0,Y=!0,ot=!0){let nt=0;if(E){let it=!1;if(st!==null){let wt=st.texture.format;it=g.has(wt)}if(it){let wt=st.texture.type,zt=x.has(wt),At=Ft.getClearColor(),It=Ft.getClearAlpha(),Ht=At.r,Zt=At.g,fe=At.b;zt?(_[0]=Ht,_[1]=Zt,_[2]=fe,_[3]=It,j.clearBufferuiv(j.COLOR,0,_)):(I[0]=Ht,I[1]=Zt,I[2]=fe,I[3]=It,j.clearBufferiv(j.COLOR,0,I))}else nt|=j.COLOR_BUFFER_BIT}Y&&(nt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(nt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&j.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),J=E},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",et,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),d!==null&&d.dispose(),Ft.dispose(),Et.dispose(),dt.dispose(),jt.dispose(),Yt.dispose(),L.dispose(),xt.dispose(),Q.dispose(),B.dispose(),O.dispose(),ut.dispose(),k.dispose(),k.removeEventListener("sessionstart",ue),k.removeEventListener("sessionend",bn),Ue.stop()};function tt(E){E.preventDefault(),Mh("WebGLRenderer: Context Lost."),q=!0}function et(){Mh("WebGLRenderer: Context Restored."),q=!1;let E=He.autoReset,Y=bt.enabled,ot=bt.autoUpdate,nt=bt.needsUpdate,it=bt.type;X(),He.autoReset=E,bt.enabled=Y,bt.autoUpdate=ot,bt.needsUpdate=nt,bt.type=it}function rt(E){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){let Y=E.target;Y.removeEventListener("dispose",ft),yt(Y)}function yt(E){Vt(E),Yt.remove(E)}function Vt(E){let Y=Yt.get(E).programs;Y!==void 0&&(Y.forEach(function(ot){ut.releaseProgram(ot)}),(E.isShaderMaterial||E.isNodeMaterial)&&ut.releaseShaderCache(E))}this.renderBufferDirect=function(E,Y,ot,nt,it,wt){Y===null&&(Y=an);let zt=it.isMesh&&it.matrixWorld.determinantAffine()<0,At=Xs(E,Y,ot,nt,it);Ct.setMaterial(nt,zt);let It=ot.index,Ht=1;if(nt.wireframe===!0){if(It=Q.getWireframeAttribute(ot),It===void 0)return;Ht=2}let Zt=ot.drawRange,fe=ot.attributes.position,Bt=Zt.start*Ht,ae=(Zt.start+Zt.count)*Ht;wt!==null&&(Bt=Math.max(Bt,wt.start*Ht),ae=Math.min(ae,(wt.start+wt.count)*Ht)),It!==null?(Bt=Math.max(Bt,0),ae=Math.min(ae,It.count)):fe!=null&&(Bt=Math.max(Bt,0),ae=Math.min(ae,fe.count));let qe=ae-Bt;if(qe<0||qe===1/0)return;B.setup(it,nt,At,ot,It);let Fe,Ee=at;if(It!==null&&(Fe=w.get(It),Ee=pt,Ee.setIndex(Fe)),it.isMesh)nt.wireframe===!0?(Ct.setLineWidth(nt.wireframeLinewidth*xn()),Ee.setMode(j.LINES)):Ee.setMode(j.TRIANGLES);else if(it.isLine){let je=nt.linewidth;je===void 0&&(je=1),Ct.setLineWidth(je*xn()),it.isLineSegments?Ee.setMode(j.LINES):it.isLineLoop?Ee.setMode(j.LINE_LOOP):Ee.setMode(j.LINE_STRIP)}else it.isPoints?Ee.setMode(j.POINTS):it.isSprite&&Ee.setMode(j.TRIANGLES);if(it.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Ee.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let je=it._multiDrawStarts,Ot=it._multiDrawCounts,Sn=it._multiDrawCount,Me=It?w.get(It).bytesPerElement:1,Zn=Yt.get(nt).currentProgram.getUniforms();for(let tn=0;tn<Sn;tn++)Zn.setValue(j,"_gl_DrawID",tn),Ee.render(je[tn]/Me,Ot[tn])}else if(it.isInstancedMesh)Ee.renderInstances(Bt,qe,it.count);else if(ot.isInstancedBufferGeometry){let je=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Ot=Math.min(ot.instanceCount,je);Ee.renderInstances(Bt,qe,Ot)}else Ee.render(Bt,qe)};function he(E,Y,ot,nt){J!==null&&E.isNodeMaterial&&J.setObject(nt,E),Ce===!0&&ht.setState(E,ot,!1),E.transparent===!0&&E.side===Cn&&E.forceSinglePass===!1?(E.side=kn,E.needsUpdate=!0,ye(E,Y,nt),E.side=_s,E.needsUpdate=!0,ye(E,Y,nt),E.side=Cn):ye(E,Y,nt)}this.compile=function(E,Y,ot=null){ot===null&&(ot=E),J!==null&&J.renderStart(E,Y,ot),A=dt.get(ot),A.init(Y),C.push(A),ot.traverseVisible(function(it){it.isLight&&it.layers.test(Y.layers)&&(A.pushLight(it),it.castShadow&&A.pushShadow(it))}),E!==ot&&E.traverseVisible(function(it){it.isLight&&it.layers.test(Y.layers)&&(A.pushLight(it),it.castShadow&&A.pushShadow(it))}),A.setupLights(),J!==null&&J.updateLights(A.state.lightsArray),Qe=this.localClippingEnabled,Ce=ht.init(this.clippingPlanes,Qe),Ce===!0&&ht.setGlobalState(this.clippingPlanes,Y),J!==null&&bt.render(A.state.shadowsArray,ot,Y);let nt=new Set;return E.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let wt=it.material;if(wt)if(Array.isArray(wt))for(let zt=0;zt<wt.length;zt++){let At=wt[zt];he(At,ot,Y,it),nt.add(At)}else he(wt,ot,Y,it),nt.add(wt)}),A=C.pop(),J!==null&&J.renderEnd(),nt},this.compileAsync=function(E,Y,ot=null){let nt=this.compile(E,Y,ot);return new Promise(it=>{function wt(){if(nt.forEach(function(zt){let It=Yt.get(zt).currentProgram;(It===void 0||It.isReady())&&nt.delete(zt)}),nt.size===0){it(E);return}setTimeout(wt,10)}ve.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let ne=null;function Je(E){ne&&ne(E)}function ue(){Ue.stop()}function bn(){Ue.start()}let Ue=new _f;Ue.setAnimationLoop(Je),typeof self<"u"&&Ue.setContext(self),this.setAnimationLoop=function(E){ne=E,k.setAnimationLoop(E),E===null?Ue.stop():Ue.start()},k.addEventListener("sessionstart",ue),k.addEventListener("sessionend",bn),this.render=function(E,Y){if(Y!==void 0&&Y.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;J!==null&&J.renderStart(E,Y);let ot=k.enabled===!0&&k.isPresenting===!0,nt=d!==null&&(st===null||ot)&&d.begin(D,st);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(d===null||d.isCompositing()===!1)&&(k.cameraAutoUpdate===!0&&k.updateCamera(Y),Y=k.getCamera()),E.isScene===!0&&E.onBeforeRender(D,E,Y,st),A=dt.get(E,C.length),A.init(Y),A.state.textureUnits=jt.getTextureUnits(),C.push(A),ee.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Ge.setFromArrayCamera(Y):ie.setFromProjectionMatrix(ee,ci,Y.reversedDepth),Qe=this.localClippingEnabled,Ce=ht.init(this.clippingPlanes,Qe),R=Et.get(E,v.length),R.init(),v.push(R),this.info.render.frame++,k.enabled===!0&&k.isPresenting===!0){let zt=D.xr.getDepthSensingMesh();zt!==null&&re(zt,Y,-1/0,D.sortObjects)}re(E,Y,0,D.sortObjects),R.finish(),J!==null&&J.updateLights(A.state.lightsArray),D.sortObjects===!0&&R.sort(Qt,ze),gn=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,gn&&Ft.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&ht.beginShadows();let it=A.state.shadowsArray;if(bt.render(it,E,Y),Ce===!0&&ht.endShadows(),(nt&&d.hasRenderPass())===!1){let zt=R.opaque,At=R.transmissive;if(A.setupLights(),Y.isArrayCamera){let It=Y.cameras;if(At.length>0)for(let Ht=0,Zt=It.length;Ht<Zt;Ht++){let fe=It[Ht];cn(zt,At,E,fe)}gn&&Ft.render(E);for(let Ht=0,Zt=It.length;Ht<Zt;Ht++){let fe=It[Ht];de(R,E,fe,fe.viewport)}}else At.length>0&&cn(zt,At,E,Y),gn&&Ft.render(E),de(R,E,Y)}st!==null&&W===0&&(jt.updateMultisampleRenderTarget(st),jt.updateRenderTargetMipmap(st)),nt&&d.end(D),E.isScene===!0&&E.onAfterRender(D,E,Y),B.resetDefaultState(),Z=-1,lt=null,C.pop(),C.length>0?(A=C[C.length-1],jt.setTextureUnits(A.state.textureUnits),Ce===!0&&ht.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,J!==null&&J.renderEnd()};function re(E,Y,ot,nt){if(E.visible===!1)return;if(E.layers.test(Y.layers)){if(E.isGroup)ot=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(Y);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){let zt=Y.isArrayCamera?Ge:ie;if(!E.frustumCulled||E.intersectsFrustum(zt)){nt&&Ye.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ee);let At=xt.update(E),It=E.material;It.visible&&R.push(E,At,It,ot,Ye.z,null,Y)}}else if(E.isMesh||E.isLine||E.isPoints){let zt=Y.isArrayCamera?Ge:ie;if(!E.frustumCulled||E.intersectsFrustum(zt)){let At=xt.update(E),It=E.material;if(nt&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ye.copy(E.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ye.copy(At.boundingSphere.center)),Ye.applyMatrix4(E.matrixWorld).applyMatrix4(ee)),Array.isArray(It)){let Ht=At.groups;for(let Zt=0,fe=Ht.length;Zt<fe;Zt++){let Bt=Ht[Zt],ae=It[Bt.materialIndex];ae&&ae.visible&&R.push(E,At,ae,ot,Ye.z,Bt,Y)}}else It.visible&&R.push(E,At,It,ot,Ye.z,null,Y)}}}let wt=E.children;for(let zt=0,At=wt.length;zt<At;zt++)re(wt[zt],Y,ot,nt)}function de(E,Y,ot,nt){let{opaque:it,transmissive:wt,transparent:zt}=E;A.setupLightsView(ot),Ce===!0&&ht.setGlobalState(D.clippingPlanes,ot),nt&&Ct.viewport(vt.copy(nt)),it.length>0&&Re(it,Y,ot),wt.length>0&&Re(wt,Y,ot),zt.length>0&&Re(zt,Y,ot),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function cn(E,Y,ot,nt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[nt.id]===void 0){let Bt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[nt.id]=new Nn(1,1,{generateMipmaps:!0,type:Bt?bi:ei,minFilter:Mi,samples:Math.max(4,Ne.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let wt=A.state.transmissionRenderTarget[nt.id],zt=nt.viewport||vt;wt.setSize(zt.z*D.transmissionResolutionScale,zt.w*D.transmissionResolutionScale);let At=D.getRenderTarget(),It=D.getActiveCubeFace(),Ht=D.getActiveMipmapLevel();D.setRenderTarget(wt),D.getClearColor(ct),Tt=D.getClearAlpha(),Tt<1&&D.setClearColor(16777215,.5),D.clear(),gn&&Ft.render(ot);let Zt=D.toneMapping;D.toneMapping=di;let fe=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),A.setupLightsView(nt),Ce===!0&&ht.setGlobalState(D.clippingPlanes,nt),Re(E,ot,nt),jt.updateMultisampleRenderTarget(wt),jt.updateRenderTargetMipmap(wt),ve.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let ae=0,qe=Y.length;ae<qe;ae++){let Fe=Y[ae],{object:Ee,geometry:je,material:Ot,group:Sn}=Fe;if(Ot.side===Cn&&Ee.layers.test(nt.layers)){let Me=Ot.side;Ot.side=kn,Ot.needsUpdate=!0,Wt(Ee,ot,nt,je,Ot,Sn),Ot.side=Me,Ot.needsUpdate=!0,Bt=!0}}Bt===!0&&(jt.updateMultisampleRenderTarget(wt),jt.updateRenderTargetMipmap(wt))}D.setRenderTarget(At,It,Ht),D.setClearColor(ct,Tt),fe!==void 0&&(nt.viewport=fe),D.toneMapping=Zt}function Re(E,Y,ot){let nt=Y.isScene===!0?Y.overrideMaterial:null;for(let it=0,wt=E.length;it<wt;it++){let zt=E[it],{object:At,geometry:It,group:Ht}=zt,Zt=zt.material;Zt.allowOverride===!0&&nt!==null&&(Zt=nt),At.layers.test(ot.layers)&&Wt(At,Y,ot,It,Zt,Ht)}}function Wt(E,Y,ot,nt,it,wt){J!==null&&it.isNodeMaterial&&J.setObject(E,it),E.onBeforeRender(D,Y,ot,nt,it,wt),E.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),it.onBeforeRender(D,Y,ot,nt,E,wt),it.transparent===!0&&it.side===Cn&&it.forceSinglePass===!1?(it.side=kn,it.needsUpdate=!0,D.renderBufferDirect(ot,Y,nt,it,E,wt),it.side=_s,it.needsUpdate=!0,D.renderBufferDirect(ot,Y,nt,it,E,wt),it.side=Cn):D.renderBufferDirect(ot,Y,nt,it,E,wt),E.onAfterRender(D,Y,ot,nt,it,wt)}function _e(E){let Y=0;for(let ot of E)ot.texture!==null&&Y++;return Y}function ye(E,Y,ot){Y.isScene!==!0&&(Y=an);let nt=Yt.get(E),it=A.state.lights,wt=A.state.shadowsArray,zt=it.state.version,At=ut.getParameters(E,it.state,wt,Y,ot,A.state.lightProbeGridArray),It=ut.getProgramCacheKey(At),Ht=nt.programs;nt.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?Y.environment:null,nt.fog=Y.fog;let Zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;nt.envMap=L.get(E.envMap||nt.environment,Zt),nt.envMapRotation=nt.environment!==null&&E.envMap===null?Y.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",ft),Ht=new Map,nt.programs=Ht,nt.programVariants=new Map);let fe=Ht.get(It);if(fe!==void 0){if(nt.currentProgram===fe&&nt.lightsStateVersion===zt)return ri(E,At),fe}else At.uniforms=ut.getUniforms(E),J!==null&&E.isNodeMaterial&&J.build(E,ot,At),E.onBeforeCompile(At,D),fe=ut.acquireProgram(At,It),Ht.set(It,fe),nt.uniforms=At.uniforms;let Bt=nt.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Bt.clippingPlanes=ht.uniform),ri(E,At),nt.needsLights=As(E),nt.lightsStateVersion=zt,nt.needsLights&&(Bt.ambientLightColor.value=it.state.ambient,Bt.sunLights.value=it.state.sun,Bt.sunLightShadows.value=it.state.sunShadow,Bt.directionalLights.value=it.state.directional,Bt.directionalLightShadows.value=it.state.directionalShadow,Bt.spotLights.value=it.state.spot,Bt.spotLightShadows.value=it.state.spotShadow,Bt.rectAreaLights.value=it.state.rectArea,Bt.ltc_1.value=it.state.rectAreaLTC1,Bt.ltc_2.value=it.state.rectAreaLTC2,Bt.pointLights.value=it.state.point,Bt.pointLightShadows.value=it.state.pointShadow,Bt.hemisphereLights.value=it.state.hemi,Bt.sunShadowMatrix.value=it.state.sunShadowMatrix,Bt.sunShadowCascade.value=it.state.sunShadowCascade,Bt.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Bt.spotLightMatrix.value=it.state.spotLightMatrix,Bt.spotLightMap.value=it.state.spotLightMap,Bt.pointShadowMatrix.value=it.state.pointShadowMatrix),nt.numLightProbeGrids=_e(A.state.lightProbeGridArray),nt.currentProgram=fe,nt.uniformsList=null,fe}function Un(E,Y,ot,nt,it){let wt=Yt.get(E),zt=wt.currentProgram.id+","+nt+","+it,At=wt.programVariants.get(zt);return At===void 0?(At=ye(E,Y,ot),wt.programVariants.set(zt,At)):(wt.currentProgram=At,wt.uniformsList=null,wt.outputColorSpace=nt,wt.toneMapping=it),At}function We(E){if(E.uniformsList===null){let Y=E.currentProgram.getUniforms();E.uniformsList=Ar.seqWithValue(Y.seq,E.uniforms)}return E.uniformsList}function ri(E,Y){let ot=Yt.get(E);ot.outputColorSpace=Y.outputColorSpace,ot.batching=Y.batching,ot.batchingColor=Y.batchingColor,ot.instancing=Y.instancing,ot.instancingColor=Y.instancingColor,ot.instancingMorph=Y.instancingMorph,ot.skinning=Y.skinning,ot.morphTargets=Y.morphTargets,ot.morphNormals=Y.morphNormals,ot.morphColors=Y.morphColors,ot.morphTargetsCount=Y.morphTargetsCount,ot.numClippingPlanes=Y.numClippingPlanes,ot.numIntersection=Y.numClipIntersection,ot.vertexAlphas=Y.vertexAlphas,ot.vertexTangents=Y.vertexTangents,ot.toneMapping=Y.toneMapping}function Xs(E,Y,ot,nt,it){Y.isScene!==!0&&(Y=an),jt.resetTextureUnits();let wt=Y.fog,zt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?Y.environment:null,At=st===null?D.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ge.workingColorSpace,It=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,Ht=L.get(nt.envMap||zt,It),Zt=nt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,fe=!!ot.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),Bt=!!ot.morphAttributes.position,ae=!!ot.morphAttributes.normal,qe=!!ot.morphAttributes.color,Fe=di;nt.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Fe=D.toneMapping);let Ee=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,je=Ee!==void 0?Ee.length:0,Ot=Yt.get(nt),Sn=A.state.lights;if(Ce===!0&&(Qe===!0||E!==lt)){let Be=E===lt&&nt.id===Z;ht.setState(nt,E,Be)}let Me=!1,Zn=!1;nt.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==Sn.state.version||it.isBatchedMesh&&Ot.batching===!1||!it.isBatchedMesh&&Ot.batching===!0||it.isBatchedMesh&&Ot.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Ot.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Ot.instancing===!1||!it.isInstancedMesh&&Ot.instancing===!0||it.isSkinnedMesh&&Ot.skinning===!1||!it.isSkinnedMesh&&Ot.skinning===!0||it.isInstancedMesh&&Ot.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Ot.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Ot.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Ot.instancingMorph===!1&&it.morphTexture!==null||Ot.envMap!==Ht||nt.fog===!0&&Ot.fog!==wt||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ht.numPlanes||Ot.numIntersection!==ht.numIntersection)||Ot.vertexAlphas!==Zt||Ot.vertexTangents!==fe||Ot.morphTargets!==Bt||Ot.morphNormals!==ae||Ot.morphColors!==qe||Ot.morphTargetsCount!==je||Ot.numLightProbeGrids!==_e(A.state.lightProbeGridArray)?Me=!0:(Ot.outputColorSpace!==At||Ot.toneMapping!==Fe)&&(Zn=!0):(Me=!0,Ot.__version=nt.version);let tn=Ot.currentProgram;(Me===!0||Zn===!0)&&(tn=Zn===!0?Un(nt,Y,it,At,Fe):ye(nt,Y,it),J&&nt.isNodeMaterial&&J.onUpdateProgram(nt,tn,Ot));let Nr=!1,Ai=!1,Gn=!1,me=tn.getUniforms(),ln=Ot.uniforms;if(Ct.useProgram(tn.program)&&(Nr=!0,Ai=!0,Gn=!0),nt.id!==Z&&(Z=nt.id,Ai=!0),Nr||lt!==E){Ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),me.setValue(j,"projectionMatrix",E.projectionMatrix),me.setValue(j,"viewMatrix",E.matrixWorldInverse);let nn=me.map.cameraPosition;nn!==void 0&&nn.setValue(j,Mn.setFromMatrixPosition(E.matrixWorld)),Ne.logarithmicDepthBuffer&&me.setValue(j,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&me.setValue(j,"isOrthographic",E.isOrthographicCamera===!0),lt!==E&&(lt=E,Ai=!0,Gn=!0)}if(Ot.needsLights&&(Sn.state.sunShadowMap.length>0&&me.setValue(j,"sunShadowMap",Sn.state.sunShadowMap,jt),Sn.state.directionalShadowMap.length>0&&me.setValue(j,"directionalShadowMap",Sn.state.directionalShadowMap,jt),Sn.state.spotShadowMap.length>0&&me.setValue(j,"spotShadowMap",Sn.state.spotShadowMap,jt),Sn.state.pointShadowMap.length>0&&me.setValue(j,"pointShadowMap",Sn.state.pointShadowMap,jt)),it.isSkinnedMesh){me.setOptional(j,it,"bindMatrix"),me.setOptional(j,it,"bindMatrixInverse");let Be=it.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),me.setValue(j,"boneTexture",Be.boneTexture,jt))}it.isBatchedMesh&&(me.setOptional(j,it,"batchingTexture"),me.setValue(j,"batchingTexture",it._matricesTexture,jt),me.setOptional(j,it,"batchingIdTexture"),me.setValue(j,"batchingIdTexture",it._indirectTexture,jt),me.setOptional(j,it,"batchingColorTexture"),it._colorsTexture!==null&&me.setValue(j,"batchingColorTexture",it._colorsTexture,jt));let Bn=ot.morphAttributes;if((Bn.position!==void 0||Bn.normal!==void 0||Bn.color!==void 0)&&z.update(it,ot,tn),(Ai||Ot.receiveShadow!==it.receiveShadow)&&(Ot.receiveShadow=it.receiveShadow,me.setValue(j,"receiveShadow",it.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&Y.environment!==null&&(ln.envMapIntensity.value=Y.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=a_()),Ai){if(me.setValue(j,"toneMappingExposure",D.toneMappingExposure),Ot.needsLights&&as(ln,Gn),wt&&nt.fog===!0&&Mt.refreshFogUniforms(ln,wt),Mt.refreshMaterialUniforms(ln,nt,St,Ut,A.state.transmissionRenderTarget[E.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Be=S,nn=0;for(let wn of A.state.lightProbeGridArray)wn.texture!==null&&(Be.textures[nn]=wn.texture,Be.min[nn]=wn.boundingBox.min,Be.max[nn]=wn.boundingBox.max,Be.resolution[nn]=wn.resolution,Be.intensity[nn]=wn.intensity,nn++);for(let wn in Be)Be[wn].length=nn;ln.probesSH.value=Be.textures,ln.probesMin.value=Be.min,ln.probesMax.value=Be.max,ln.probesResolution.value=Be.resolution,ln.probesIntensity.value=Be.intensity}Ar.upload(j,We(Ot),ln,jt)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Ar.upload(j,We(Ot),ln,jt),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&me.setValue(j,"center",it.center),me.setValue(j,"modelViewMatrix",it.modelViewMatrix),me.setValue(j,"normalMatrix",it.normalMatrix),me.setValue(j,"modelMatrix",it.matrixWorld),nt.uniformsGroups!==void 0){let Be=nt.uniformsGroups;for(let nn=0,wn=Be.length;nn<wn;nn++){let ls=Be[nn];O.update(ls,tn),O.bind(ls,tn)}}return tn}function as(E,Y){E.ambientLightColor.needsUpdate=Y,E.sunLights.needsUpdate=Y,E.sunLightShadows.needsUpdate=Y,E.directionalLights.needsUpdate=Y,E.directionalLightShadows.needsUpdate=Y,E.pointLights.needsUpdate=Y,E.pointLightShadows.needsUpdate=Y,E.spotLights.needsUpdate=Y,E.spotLightShadows.needsUpdate=Y,E.rectAreaLights.needsUpdate=Y,E.hemisphereLights.needsUpdate=Y}function As(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(E,Y,ot){let nt=Yt.get(E);nt.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),Yt.get(E.texture).__webglTexture=Y,Yt.get(E.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ot,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,Y){let ot=Yt.get(E);ot.__webglFramebuffer=Y,ot.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(E,Y=0,ot=0){st=E,V=Y,W=ot;let nt=null,it=!1,wt=!1;if(E){let At=Yt.get(E);if(At.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(j.FRAMEBUFFER,At.__webglFramebuffer),vt.copy(E.viewport),mt.copy(E.scissor),Jt=E.scissorTest,Ct.viewport(vt),Ct.scissor(mt),Ct.setScissorTest(Jt),Z=-1;return}else if(At.__webglFramebuffer===void 0)jt.setupRenderTarget(E);else if(At.__hasExternalTextures)jt.rebindTextures(E,Yt.get(E.texture).__webglTexture,Yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Zt=E.depthTexture;if(At.__boundDepthTexture!==Zt){if(Zt!==null&&Yt.has(Zt)&&(E.width!==Zt.image.width||E.height!==Zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(E)}}let It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(wt=!0);let Ht=Yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[Y])?nt=Ht[Y][ot]:nt=Ht[Y],it=!0):E.samples>0&&jt.useMultisampledRTT(E)===!1?nt=Yt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?nt=Ht[ot]:nt=Ht,vt.copy(E.viewport),mt.copy(E.scissor),Jt=E.scissorTest}else vt.copy(Lt).multiplyScalar(St).round(),mt.copy(oe).multiplyScalar(St).round(),Jt=Se;if(ot!==0&&(nt=F),Ct.bindFramebuffer(j.FRAMEBUFFER,nt)&&Ct.drawBuffers(E,nt),Ct.viewport(vt),Ct.scissor(mt),Ct.setScissorTest(Jt),it){let At=Yt.get(E.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+Y,At.__webglTexture,ot)}else if(wt){let At=Y;for(let It=0;It<E.textures.length;It++){let Ht=Yt.get(E.textures[It]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+It,Ht.__webglTexture,ot,At)}}else if(E!==null&&ot!==0){let At=Yt.get(E.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,At.__webglTexture,ot)}Z=-1};function oi(E){let Y=Yt.get(E);return(Y.__readFormat!==E.format||Y.__readType!==E.type)&&(Y.__readFormat=E.format,Y.__readType=E.type,Y.__formatReadable=Ne.textureFormatReadable(E.format),Y.__typeReadable=Ne.textureTypeReadable(E.type)),Y}this.readRenderTargetPixels=function(E,Y,ot,nt,it,wt,zt,At=0){if(!(E&&E.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(It=It[zt]),Array.isArray(It)&&(It=It[0]),It){let Ht=Ct.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,It);try{let Zt=E.textures[At],fe=Zt.format,Bt=Zt.type;E.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+At);let ae=oi(Zt);if(ae.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=E.width-nt&&ot>=0&&ot<=E.height-it&&j.readPixels(Y,ot,nt,it,P.convert(fe),P.convert(Bt),wt)}finally{Ct.bindFramebuffer(j.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,Y,ot,nt,it,wt,zt,At=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&zt!==void 0&&(It=It[zt]),Array.isArray(It)&&(It=It[0]),It)if(Y>=0&&Y<=E.width-nt&&ot>=0&&ot<=E.height-it){let Ht=Ct.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,It);let Zt=E.textures[At],fe=Zt.format,Bt=Zt.type;E.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+At);let ae=oi(Zt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,qe),j.bufferData(j.PIXEL_PACK_BUFFER,wt.byteLength,j.STREAM_READ),j.readPixels(Y,ot,nt,it,P.convert(fe),P.convert(Bt),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Ct.bindFramebuffer(j.READ_FRAMEBUFFER,Ht);let Fe=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await qd(j,Fe,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,qe),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,wt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(qe),j.deleteSync(Fe),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,Y=null,ot=0){let nt=Math.pow(2,-ot),it=Math.floor(E.image.width*nt),wt=Math.floor(E.image.height*nt),zt=Y!==null?Y.x:0,At=Y!==null?Y.y:0;jt.setTexture2D(E,0),Ct.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,ot,0,0,zt,At,it,wt),Ct.unbindTexture()},this.copyTextureToTexture=function(E,Y,ot=null,nt=null,it=0,wt=0){let zt,At,It,Ht,Zt,fe,Bt,ae,qe,Fe=E.isCompressedTexture?E.mipmaps[wt]:E.image;if(ot!==null)zt=ot.max.x-ot.min.x,At=ot.max.y-ot.min.y,It=ot.isBox3?ot.max.z-ot.min.z:1,Ht=ot.min.x,Zt=ot.min.y,fe=ot.isBox3?ot.min.z:0;else{let me=Math.pow(2,-it);zt=Math.floor(E.width*me),At=Math.floor(E.height*me),E.isDataArrayTexture?It=Fe.depth:E.isData3DTexture?It=Math.floor(Fe.depth*me):It=1,Ht=0,Zt=0,fe=0}nt!==null?(Bt=nt.x,ae=nt.y,qe=nt.z):(Bt=0,ae=0,qe=0);let Ee=P.convert(Y.format),je=P.convert(Y.type),Ot;Y.isData3DTexture?(jt.setTexture3D(Y,0),Ot=j.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(jt.setTexture2DArray(Y,0),Ot=j.TEXTURE_2D_ARRAY):(jt.setTexture2D(Y,0),Ot=j.TEXTURE_2D),Ct.activeTexture(j.TEXTURE0),Ct.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,Y.flipY),Ct.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Ct.pixelStorei(j.UNPACK_ALIGNMENT,Y.unpackAlignment);let Sn=Ct.getParameter(j.UNPACK_ROW_LENGTH),Me=Ct.getParameter(j.UNPACK_IMAGE_HEIGHT),Zn=Ct.getParameter(j.UNPACK_SKIP_PIXELS),tn=Ct.getParameter(j.UNPACK_SKIP_ROWS),Nr=Ct.getParameter(j.UNPACK_SKIP_IMAGES);Ct.pixelStorei(j.UNPACK_ROW_LENGTH,Fe.width),Ct.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Fe.height),Ct.pixelStorei(j.UNPACK_SKIP_PIXELS,Ht),Ct.pixelStorei(j.UNPACK_SKIP_ROWS,Zt),Ct.pixelStorei(j.UNPACK_SKIP_IMAGES,fe);let Ai=E.isDataArrayTexture||E.isData3DTexture,Gn=Y.isDataArrayTexture||Y.isData3DTexture;if(E.isDepthTexture){let me=Yt.get(E),ln=Yt.get(Y),Bn=Yt.get(me.__renderTarget),Be=Yt.get(ln.__renderTarget);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,Bn.__webglFramebuffer),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let nn=0;nn<It;nn++)Ai&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Yt.get(E).__webglTexture,it,fe+nn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Yt.get(Y).__webglTexture,wt,qe+nn)),j.blitFramebuffer(Ht,Zt,Ht+zt,Zt+At,Bt,ae,Bt+zt,ae+At,j.DEPTH_BUFFER_BIT,j.NEAREST);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(it!==0||E.isRenderTargetTexture||Yt.has(E)){let me=Yt.get(E),ln=Yt.get(Y);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,U),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,H);for(let Bn=0;Bn<It;Bn++)Ai?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,me.__webglTexture,it,fe+Bn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,me.__webglTexture,it),Gn?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ln.__webglTexture,wt,qe+Bn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ln.__webglTexture,wt),it!==0?j.blitFramebuffer(Ht,Zt,Ht+zt,Zt+At,Bt,ae,Bt+zt,ae+At,j.COLOR_BUFFER_BIT,j.NEAREST):Gn?j.copyTexSubImage3D(Ot,wt,Bt,ae,qe+Bn,Ht,Zt,zt,At):j.copyTexSubImage2D(Ot,wt,Bt,ae,Ht,Zt,zt,At);Ct.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Gn?E.isDataTexture||E.isData3DTexture?j.texSubImage3D(Ot,wt,Bt,ae,qe,zt,At,It,Ee,je,Fe.data):Y.isCompressedArrayTexture?j.compressedTexSubImage3D(Ot,wt,Bt,ae,qe,Fe.width,Fe.height,It,Ee,Fe.data):j.texSubImage3D(Ot,wt,Bt,ae,qe,zt,At,It,Ee,je,Fe):E.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,wt,Bt,ae,zt,At,Ee,je,Fe.data):E.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,wt,Bt,ae,Fe.width,Fe.height,Ee,Fe.data):j.texSubImage2D(j.TEXTURE_2D,wt,Bt,ae,zt,At,Ee,je,Fe);Ct.pixelStorei(j.UNPACK_ROW_LENGTH,Sn),Ct.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Me),Ct.pixelStorei(j.UNPACK_SKIP_PIXELS,Zn),Ct.pixelStorei(j.UNPACK_SKIP_ROWS,tn),Ct.pixelStorei(j.UNPACK_SKIP_IMAGES,Nr),wt===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&j.generateMipmap(Ot),Ct.unbindTexture()},this.initRenderTarget=function(E){Yt.get(E).__webglFramebuffer===void 0&&jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?jt.setTextureCube(E,0):E.isData3DTexture?jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?jt.setTexture2DArray(E,0):jt.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){V=0,W=0,st=null,Ct.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Oe=(r,t,e)=>new $(r,t,e),l_=Math.PI*2,De=(r,t,e)=>r+(t-r)*e,on=(r,t,e)=>Math.min(e,Math.max(t,r)),ts=r=>r*r*(3-2*r),Ul=(r,t)=>Math.atan2(Math.sin(t-r),Math.cos(t-r)),Gs=.34,Vh={frente:[[0,.53,.09],[0,.27,.1],[0,.5,.07]],nuca:[[0,.55,-.12],[0,.29,-.1],[0,.53,-.09]],solapa:[[0,.535,.128],[0,.275,.135],[0,.505,.1]],pico:[[0,.17,.186],[0,.07,.262],[0,.16,.1]],hombroL:[[-.25,.5,-.03],[-.31,.19,-.06],[-.24,.5,-.03]],cuelloL:[[-.215,.5,.022],[-.25,.205,.03],[-.2,.495,.01]],baseL:[[-.33,0,.05],[-.46,0,.03],[-.17,-.04,-.01]],proa:[[0,0,.215],[0,0,.3],[0,-.1,.07]],popa:[[0,0,-.2],[0,0,-.3],[0,-.1,-.08]],manoL:[[-.47,.27,.13],[-.56,.012,.17],[-.8,.43,-.1]],codoL:[[-.27,.24,.06],[-.37,.03,.11],[-.27,.17,-.05]]},bo={cima:[0,.4,-.08],sienL:[-.215,.155,-.03],barba:[0,-.03,.085],nariz:[0,.2,.105],atras:[0,.1,-.2],puntaA:[-.045,.335,-.05],puntaB:[.05,.315,-.045],punta:[.1,.45,.05]},If=[.8,.755,.655],Pf=[.5,.035,.022],c_=[["cima","sienL","nariz",0,[1,1,1],1],["sienL","barba","nariz",0,[1,.88,1],1],["cima","atras","sienL",0],["sienL","atras","barba",0,[.9,.6,.6]],["frente","hombroL","baseL",0,[.5,.8,1]],["frente","baseL","proa",0,[.55,1,1]],["nuca","baseL","hombroL",0],["nuca","popa","baseL",0],["frente","nuca","hombroL",1,[.4,.5,.6]],["solapa","cuelloL","pico",1,[.5,.8,1]],["hombroL","manoL","codoL",0,[.8,1,.9]]],zh=r=>r.endsWith("L")?r.slice(0,-1)+"R":r,Bl=[...c_.flatMap(([r,t,e,n,i=[1,1,1],s=0])=>[[r,t,e,n,i,s],[zh(r),zh(e),zh(t),n,[i[0],i[2],i[1]],s]]),["puntaA","puntaB","punta",1,[.8,.8,1],0]],Lf=[...new Set(Bl.flatMap(r=>r.slice(0,3)))];function Nf({TONO:r,SOMBRA:t,uniformes:e,mancha:n}){let i=Bl.length*3,s=Object.fromEntries(Lf.map(x=>[x,Oe(0,0,0)])),o={},a=new Qn;for(let x of Lf){let _=x.endsWith("R")?x.slice(0,-1)+"L":x,I=Vh[_]?.[0]||[bo[_][0],bo[_][1]+.5,bo[_][2]+.05];o[x]=Oe(x===_?I[0]:-I[0],I[1],I[2])}let l=(x,_,I)=>a.setAttribute(x,new fn(new Float32Array(_),I)),c={h:[],b:[],q:[],a:[],d:[]};for(let[x,_,I,S,R,A]of Bl){let v=[x,_,I].map(d=>o[d]),C=Oe(0,0,0).crossVectors(v[1].clone().sub(v[0]),v[2].clone().sub(v[0])).length();v.forEach((d,D)=>{c.h.push(d.x,d.y,d.z),c.a.push(...S?Pf:If),c.d.push(...S?If:Pf),c.q.push(R[D],A),c.b.push(...[0,1,2].map(q=>q===D?C/v[(D+1)%3].distanceTo(v[(D+2)%3]):0))})}let h=new fn(new Float32Array(i*3),3);h.setUsage(wr),a.setAttribute("position",h),l("hoja",c.h,3),l("fuera",c.a,3),l("dentro",c.d,3),l("doblez",c.b,3),l("marca",c.q,2);let f={...e,vr:{value:new Te},vg:{value:new Te},vb:{value:new Te},mirada:{value:new $}},u=new Xe(a,new mn({side:Cn,uniforms:f,vertexShader:"attribute vec3 hoja, fuera, dentro, doblez; attribute vec2 marca; varying vec3 w, h, a1, b1, d; varying vec2 m; void main(){ w = position; h = hoja; a1 = fuera; b1 = dentro; d = doblez; m = marca; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 w, h, a1, b1, d; varying vec2 m; uniform vec4 vr, vg, vb; uniform vec3 mirada, aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], conSol; ${r} ${t}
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
      gl_FragColor = vec4(tono(x / 3.14159), 1.); }`}));u.frustumCulled=!1;let p=new Xe(a,new mn({side:Cn,vertexShader:"void main(){ gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:"void main(){ gl_FragColor = vec4(1.); }"}));p.frustumCulled=!1;let m=new Xe(new qn(1,1).rotateX(-Math.PI/2),new _i({map:n,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.renderOrder=1;let y=new hi;y.add(u,m),y.visible=p.visible=!1;function g(){let x=0;for(let _ of Bl)for(let I=0;I<3;I++){let S=s[_[I]];h.setXYZ(x++,S.x,S.y,S.z)}h.needsUpdate=!0}return{todo:y,eco:p,pisada:m,donde:s,doblar:g,luz:f,mirada:f.mirada.value}}function Ff(r,t,e,{quieto:n=!1,azar:i=Math.random}={}){let s=(P,B)=>De(P,B,i()),o=P=>P[Math.floor(i()*P.length)],l=Gs*.45,c=-2.35,h=.09,f=53,u=36,p=-1.15,m=(P,B)=>[Math.round((P-c)/h),Math.round((B-p)/h)],y=(P,B)=>[c+P*h,p+B*h],g=[],x=0,_=0,I=0,S=()=>[...t.ocupado,...g.filter(P=>P.y<.25).map(P=>[P.x,P.z,P.h*.43])],R=(P,B,O,X)=>P>c&&P<2.4&&B>p&&B<1.95&&O.every(k=>k.length===4?Math.abs(P-k[0])>k[2]+X||Math.abs(B-k[1])>k[3]+X:Math.hypot(P-k[0],B-k[1])>k[2]+X);function A(P,B,O,X){let k=S(),tt=.11*.85,[et,rt]=m(P,B),[ft,yt]=m(O,X),Vt=(re,de)=>de*f+re;if(et<0||rt<0||et>=f||rt>=u||ft<0||yt<0||ft>=f||yt>=u)return null;let he=new Float32Array(f*u).fill(1/0),ne=new Int32Array(f*u).fill(-1),Je=[[0,et,rt]];for(he[Vt(et,rt)]=0;Je.length;){let re=0;for(let Re=1;Re<Je.length;Re++)Je[Re][0]<Je[re][0]&&(re=Re);let[,de,cn]=Je.splice(re,1)[0];if(de===ft&&cn===yt)break;for(let Re=-1;Re<2;Re++)for(let Wt=-1;Wt<2;Wt++){let _e=de+Re,ye=cn+Wt;if(!Re&&!Wt||_e<0||ye<0||_e>=f||ye>=u)continue;let[Un,We]=y(_e,ye);if(!R(Un,We,k,tt)||Re&&Wt&&(!R(Un-Re*h,We,k,tt)||!R(Un,We-Wt*h,k,tt)))continue;let ri=he[Vt(de,cn)]+Math.hypot(Re,Wt);ri<he[Vt(_e,ye)]-1e-4&&(he[Vt(_e,ye)]=ri,ne[Vt(_e,ye)]=Vt(de,cn),Je.push([ri+Math.hypot(_e-ft,ye-yt),_e,ye]))}}if(ne[Vt(ft,yt)]<0)return null;let ue=[[O,X]];for(let re=ne[Vt(ft,yt)];re>=0&&re!==Vt(et,rt);re=ne[re])ue.push(y(re%f,Math.floor(re/f)));ue.push([P,B]),ue.reverse();let bn=(re,de)=>{if(!t.tramo(Oe(re[0],0,re[1]),Oe(de[0],0,de[1])))return!1;let cn=Math.ceil(Math.hypot(de[0]-re[0],de[1]-re[1])/.04);for(let Re=1;Re<=cn;Re++)if(!R(De(re[0],de[0],Re/cn),De(re[1],de[1],Re/cn),k,tt))return!1;return!0},Ue=[ue[0]];for(let re=0;re<ue.length-1;){let de=ue.length-1;for(;de>re+1&&!bn(ue[re],ue[de]);)de--;Ue.push(ue[de]),re=de}return Ue}let v={duerme:0,vuela:0,agacha:0,inclina:0,cae:0,manoL:0,manoR:0,mx:0,my:0,ladea:0},C={duerme:[3.6,.82],vuela:[9,.8],agacha:[13,.62],inclina:[7.5,.72],cae:[8,.78],manoL:[14,.5],manoR:[14,.5],mx:[8.5,.85],my:[8.5,.85],ladea:[7,.62]},d={R:.15,c:Oe(0,0,0),p:Oe(0,0,0),rumbo:0,omega:0,v:0,meta:0,fase:0,anda:0,alza:0,va:0,chata:0,vchata:0,plan:null,pausa:4,mira:null,quiere:{...v},esta:{...v},va_:{...v},guia:null,brisa:0,atento:0,aletea:0,pest:0,parpadeo:2,cierra:0,rabo:Oe(0,0,0),vrabo:Oe(0,0,0),antes:Oe(0,0,0),cambia:0,nuevo:!0,hizo:"",suelo:0,fis:null,sube:null,sobre:null,empuja:null,interes:null,decide:null,alerta:!1,golpes:0,centro:Oe(0,l,0),gq:new rn},D=t.cuerpo,q=()=>d.p.y<.05,J=(P,B,O)=>g.every(X=>Math.abs(X.y-O)>.34||Math.hypot(X.x-P,X.z-B)>X.h*.43+.11),F=(P,B,O)=>[[0,0],[.07,0],[-.07,0],[0,.07],[0,-.07]].every(([X,k])=>Math.abs(t.alto(P+X,O+.12,B+k)-O)<.03),U=P=>{let B=0;return O=>(B+=O)>=P},H=P=>()=>(P(),!0),V=P=>H(()=>{d.mira=P}),W=P=>H(()=>Object.assign(d.quiere,P)),st=(P,B)=>{let O=Ul(d.rumbo,P);return d.omega=De(d.omega,on(O*7,-4.5,4.5),1-Math.exp(-B*10)),d.rumbo+=d.omega*B,Math.abs(O)},Z=P=>{let B=0;return O=>{let X=P();return B+=O,d.fase+=O*1.5,d.anda=De(d.anda,.55,1-Math.exp(-O*8)),!X||st(Math.atan2(X.x-d.p.x,X.z-d.p.z),O)<.1||B>2}},lt=(P,B,O=.26)=>{let X=null,k=1,tt=0;return et=>{if(!X&&(X=d.p.y>.05?[[d.p.x,d.p.z],[P,B]]:A(d.p.x,d.p.z,P,B),!X))return"no";tt+=et;let[rt,ft]=X[k],yt=rt-d.p.x,Vt=ft-d.p.z,he=Math.hypot(yt,Vt),ne=k===X.length-1;if(he<(ne?.03:.035))return ne?!0:(k++,!1);if(tt>14)return"no";let Je=st(Math.atan2(yt,Vt),et);return d.guia=Oe(rt,d.p.y+.12,ft),d.meta=O*on(1.2-Je,.05,1)*(ne?on(he/.14,.3,1):1),!1}},vt=(P=1.2)=>{let B=1;return()=>d.alza>.002||d.va>0?!1:B-- >0?(d.va=P,d.vchata+=3,!1):!0};function mt(P,B,O){let X=d.p.clone(),k=Oe(P,B,O),tt=Math.max(X.y,k.y);for(let et of[.35,.55,.8,1.05,1.3]){let rt=X.clone().lerp(k,.22).setY(tt+et),ft=X.clone().lerp(k,.72).setY(De(tt+et,k.y,.35)),yt=new ms([X,rt,ft,k],!1,"catmullrom",.5),Vt=yt.getPoints(18).map(he=>he.setY(he.y+.15));if(Vt.every((he,ne)=>!ne||t.pasa(Vt[ne-1],he)&&t.tramo(yt.getPoint((ne-1)/18),yt.getPoint(ne/18),.11+.15*Math.sin(Math.PI*(ne-1)/17)))&&Vt.every((he,ne)=>ne<2||ne>16||g.every(Je=>Math.hypot(Je.x-he.x,Je.y+Je.h*.5-he.y,Je.z-he.z)>Je.h*.5+.13)))return yt}return null}let Jt=(P,B,O)=>{let X=null,k=0,tt=1;return et=>{if(!X){if(X=mt(P,B,O),!X)return"no";tt=X.getLength(),d.vchata+=2,d.sobre=null}let rt=De(.16,.62,ts(on(Math.sin(Math.PI*Math.min(1,k*1.02))*1.6,0,1)));k=Math.min(1,k+rt*et/tt),d.p.copy(X.getPointAt(k));let ft=X.getTangentAt(Math.min(.97,Math.max(.02,k))),yt=Ul(d.rumbo,Math.atan2(ft.x,ft.z)),Vt=ts(on(Math.min(k*6,(1-k)*5),0,1));Math.hypot(ft.x,ft.z)>.2&&k<.9&&(d.rumbo+=on(yt*3,-2.4,2.4)*et);let he=ts(on((k-.8)/.14,0,1));return Object.assign(d.quiere,{vuela:Vt*(1-he*.6),cae:De(Vt*on(.75-ft.y*.9,.18,1.25),-.22,he),inclina:on(-yt*.55,-.45,.45)*Vt*(1-he),manoL:he*.7,manoR:he*.7,agacha:0}),d.aletea=De(d.aletea,Math.max(Vt*on(ft.y*1.8,.05,1),he*.35),1-Math.exp(-et*6)),k<1?!1:(d.p.y=B,d.aletea=0,d.vchata-=1.9,Object.assign(d.quiere,{vuela:0,cae:0,inclina:0,manoL:0,manoR:0}),!0)}},ct=(P,B,O=.7)=>{let X=0;return k=>{let tt=ts(Math.min(1,X/O));X+=k;let et=ts(Math.min(1,X/O));return d.p.x+=P*(et-tt),d.p.z+=B*(et-tt),d.fase+=k*2.2,d.anda=De(d.anda,X<O?.5:0,1-Math.exp(-k*10)),X>=O}},Tt=()=>{let P=0;return B=>(P+=B,d.quiere.manoR=P<1.7?.75+Math.sin(P*9)*.25:0,P>2)},Nt=()=>[W({cae:.42}),U(1),W({cae:0}),U(.7)],Ut=()=>t.camara.position,St=(P=0)=>()=>{let B=Ut(),O=Math.atan2(B.x-d.p.x,B.z-d.p.z)+P;return{x:d.p.x+Math.sin(O),z:d.p.z+Math.cos(O)}},Qt=()=>[V(null),W({duerme:1}),U(s(18,34)),W({duerme:0}),U(1.4),W({ladea:.25}),U(.7),W({ladea:0})],ze=()=>{let P=S();for(let B=0;B<40;B++){let O=s(-1.7,1.5),X=s(-.7,1.2),k=Math.hypot(O-d.p.x,X-d.p.z);if(R(O,X,P,.11*1.1)&&k>.4&&(k<1.5||d.nuevo||!q()))return[O,X]}return null},Lt=(P,B,O)=>[V(()=>Oe(P,B+.3,O)),U(.7),Z(()=>({x:P,z:O})),W({agacha:.9,manoL:-.25,manoR:-.25}),U(.42),V(null),W({agacha:0,manoL:.5,manoR:.5}),Jt(P,B,O),W({agacha:.45}),U(.16),W({agacha:0}),U(.6)];function oe([P,B,O=0],X){return Math.hypot(P-d.p.x,B-d.p.z,O-d.p.y)<.08?[]:!t.tramo(Oe(P,O,B),Oe(P,O,B))||!J(P,B,O)||!F(P,B,O)?null:!O&&q()&&Math.hypot(P-d.p.x,B-d.p.z)<1.7&&A(d.p.x,d.p.z,P,B)?[V(null),lt(P,B,X)]:Lt(P,O,B)}function Se(){let P=[...Array.from({length:8},ze).filter(Boolean).map(([B,O])=>[B,O,0]),...[...t.sitios.mesa,...t.sitios.ventana].sort(()=>i()-.5)];for(let[B,O,X]of P)if(J(B,O,X)&&(!X||F(B,O,X))&&mt(B,X,O))return Lt(B,X,O);return[vt(2),U(1)]}function ie(P,B=1.25){let O=S(),X=[];for(let k of g)if(k.y<.2&&!k.preso&&P(k))for(let tt=0;tt<8;tt++){let et=tt*l_/8,rt=k.h*.43+.11*B,ft=k.x+Math.sin(et)*rt,yt=k.z+Math.cos(et)*rt;R(ft,yt,Ge(O,k),.11*.8)&&X.push([k,ft,yt,Math.hypot(ft-d.p.x,yt-d.p.z)*.4+i()+(Math.cos(et)>-.3?1.2:0),et])}return X.sort((k,tt)=>k[3]-tt[3])}let Ge=(P,B)=>P.filter(O=>Math.hypot(O[0]-B.x,O[1]-B.z)>.01),Ce=()=>{let P=0;return B=>(P+=B,d.quiere.ladea=Math.sin(P*19)*.5*Math.max(0,1-P/.8),P>.8)},Qe=P=>{for(let B of[...P].sort(()=>i()-.5)){let O=oe(B);if(O)return O}return null},ee={pasea(){let P=ze(),B=P&&oe(P);return B&&[...B,Z(St(s(-.9,.9))),U(.4),W({ladea:s(-.3,.3)}),U(1.6),W({ladea:0})]},ventana(){let P=Qe(t.sitios.ventana);return P&&[...P,Z(()=>({x:d.p.x-1,z:d.p.z+.55})),V(()=>Oe(d.p.x-3,d.p.y+.5,d.p.z-.6)),H(()=>{d.brisa=1}),U(s(6,10)),W({ladea:-.3}),U(2.5),W({ladea:0}),H(()=>{d.brisa=0}),V(null)]},afiches(){let P=Qe(t.sitios.vista);if(!P)return null;let B=[[-.55,1.95],[-.1,2.3],[.5,2.05],[-.15,1.95]].sort(()=>i()-.5).slice(0,2);return[...P,...B.flatMap(([O,X])=>[Z(()=>({x:d.p.x+Math.sign(O-d.p.x)*1,z:d.p.z+.12})),V(()=>Oe(O,X,-2.45)),U(1.5),W({ladea:s(.2,.35)*(i()<.5?-1:1)}),U(s(2.4,4)),W({ladea:0})]),V(null),Z(St(s(-.5,.5)))]},duerme(){let P=Qe(t.sitios.mesa);return P&&[...P,Z(St(s(-.5,.3))),U(.8),...Qt()]},papeles(){let P=Qe(t.sitios.papeles);return P&&[...P,Z(St(.25)),V("yo"),U(.9),V(null),W({duerme:1}),U(s(5,8)),W({duerme:0,manoL:1,manoR:1}),V("yo"),U(.12),vt(1.7),U(.9),W({manoL:0,manoR:0,ladea:.25}),U(1.3),W({ladea:0}),V(null)]},asoma(){let P=S(),B=[],O=Ut();for(let X of g)if(X.y<.2&&X.h>.22&&!X.preso)for(let k of[-1,1]){let tt=Math.hypot(X.x-O.x,X.z-O.z),et=(X.x-O.x)/tt,rt=(X.z-O.z)/tt,ft=X.h*.43+.11*1.02,yt=X.x+et*ft*.95-rt*k*ft*.3,Vt=X.z+rt*ft*.95+et*k*ft*.3,he=-rt*k,ne=et*k;R(yt,Vt,Ge(P,X),.11*.8)&&B.push({s:[yt,Vt,0],lado:Math.sign(he),dx:he*X.h*.2,dz:ne*X.h*.2})}for(let[X,k,tt]of t.sitios.escondite)B.push({s:[X,k,tt],lado:tt?Math.sign(X):0,dx:tt?Math.sign(X)*.07:0,dz:0});for(let X of B.sort(()=>i()-.5)){let k=oe(X.s);if(!k)continue;let tt=X.lado>0?"manoR":"manoL",et=()=>X.lado?[ct(X.dx,X.dz),W({inclina:-.26*X.lado,agacha:0,ladea:.16*X.lado,[tt]:.45})]:[W({agacha:0})],rt=()=>X.lado?[W({inclina:.06*X.lado,agacha:.55,ladea:0,[tt]:0}),ct(-X.dx,-X.dz,.32)]:[W({agacha:1})];return[...k,Z(St()),...X.lado?[W({agacha:.55})]:rt(),U(1.5),V("yo"),...et(),U(1.9),...rt(),U(1.1),...et(),U(2.4),W({inclina:0,agacha:0,ladea:0,[tt]:0}),U(.6),...i()<.5?[Tt()]:[],V(null),U(.4)]}return null},daruma(P){for(let[B,O,X]of ie(k=>k.h<.3&&(!P||k.d===P)).slice(0,4)){let k=oe([O,X,0]);if(!k)continue;let tt=B.d.b.position,et=0,rt=null;return[...k,Z(()=>tt),V(()=>tt),U(.8),...Nt(),()=>{let ft=Math.max(0,Math.hypot(tt.x-d.p.x,tt.z-d.p.z)-B.h*.43-.0825);return rt=ct(Math.sin(d.rumbo)*ft,Math.cos(d.rumbo)*ft,.5),!0},ft=>rt(ft),W({cae:.62,manoL:.35,manoR:.35}),U(.24),H(()=>{let ft=tt.x-d.p.x,yt=tt.z-d.p.z,Vt=Math.hypot(ft,yt)||1;Vt<B.h*.43+.11*2.4&&t.toque(B.d,ft/Vt,yt/Vt)}),W({cae:-.08,manoL:0,manoR:0}),U(.45),ft=>(et+=ft,d.quiere.cae=0,d.quiere.inclina=Math.sin(et*6)*.2*Math.exp(-et*.7),et>2.8),W({inclina:0}),U(.6),V(null)]}return null},empuja(P){let B=S();for(let[O,X,k,,tt]of ie(et=>et.h<.2&&et.y<.05&&et.v<.05&&(!P||et.d===P)).slice(0,10)){let et=O.d.b.position,rt=O.d.corrido?.p,ft=-Math.sin(tt),yt=-Math.cos(tt),Vt=s(.09,.16);if(rt){let Ue=rt.x-et.x,re=rt.z-et.z,de=Math.hypot(Ue,re);if(de>.03){if((Ue*ft+re*yt)/de<.6)continue;Vt=Math.min(de,.25),ft=Ue/de,yt=re/de}}if(!R(O.x+ft*(Vt+.05),O.z+yt*(Vt+.05),Ge(B,O),O.h*.43+.02))continue;let he=oe([X,k,0]);if(!he)continue;let ne=0,Je,ue,bn=Ue=>{ne||(Je=et.x,ue=et.z,t.corre(O.d)),d.empuja=O.d,O.d.b.wakeUp(),ne+=Ue;let re=(et.x-Je)*ft+(et.z-ue)*yt,de=.13*ts(Math.min(1,ne*2)),cn=et.x-d.p.x,Re=et.z-d.p.z,Wt=cn*yt-Re*ft;return d.p.x+=(ft*de+yt*on(Wt*3,-.06,.06))*Ue,d.p.z+=(yt*de-ft*on(Wt*3,-.06,.06))*Ue,st(Math.atan2(ft,yt),Ue),d.fase+=de*Ue/.1,d.anda=De(d.anda,.9,1-Math.exp(-Ue*8)),re<Vt&&ne<4&&Math.hypot(cn,Re)<O.h*.43+.11*3?!1:(d.empuja=null,rt&&t.corre(O.d,!0),!0)};return[...he,Z(()=>et),V(()=>et),U(.8),W({agacha:.3,cae:.26,manoL:.35,manoR:.35}),U(.35),bn,W({agacha:0,cae:-.08,manoL:0,manoR:0}),U(.3),W({cae:0}),U(.8),W({ladea:s(.2,.3)*o([-1,1])}),U(1.3),W({ladea:0}),V(null)]}return null},monta(P){for(let B of g.filter(O=>O.h>.25&&O.y<1.5&&!O.preso&&O.v<.05&&(!P||O.d===P)&&t.cima(O.d).uy>.96).sort(()=>i()-.5).slice(0,4)){let O=t.cima(B.d);if(mt(O.x,O.y,O.z))return[...Lt(O.x,O.y,O.z).slice(0,-3),H(()=>{d.sobre=B.d,t.toque(B.d,Math.sin(d.rumbo)*.5,Math.cos(d.rumbo)*.5)}),W({agacha:.5,manoL:.8,manoR:.8}),U(.7),W({agacha:0,manoL:0,manoR:0}),U(.6),Z(St(s(-.4,.4))),V(()=>Oe(B.d.b.position.x,B.d.b.position.y-.3,B.d.b.position.z+.3)),U(1.6),V("yo"),U(1.2),...i()<.5?[Tt()]:[],V(null),U(s(5,9))]}return null},banco(){let P=oe([.62,1.05,.491]);return P&&[...P,Z(()=>({x:.1,z:1.28})),V(()=>Oe(.1,.01,1.28)),W({cae:.28,ladea:.17}),U(2),W({cae:0,ladea:0}),V(null),U(.5)]},saluda:()=>[V("yo"),Z(St()),U(.7),Tt(),U(1),V(null)]};function Mn(){let P=new Date().getHours(),B=P>=22||P<6,O=[["ventana",2.4],["afiches",2],["asoma",2],["duerme",B?4:1.4],["daruma",1.5],["empuja",1.5],["monta",1.7],["papeles",1.3],["banco",1],["pasea",1.2],["saluda",.6]].filter(([X])=>X!==d.hizo).map(([X,k])=>[X,i()**(1/k)]).sort((X,k)=>k[1]-X[1]);if(d.interes){let X=d.interes;d.interes=null;let k=o(["daruma","empuja"]),tt=ee[k](X)||ee.daruma(X);if(tt){d.plan=tt,d.hizo=k;return}}for(let[X]of O){let k=ee[X]();if(k?.length){d.plan=k,d.hizo=X;return}}d.pausa=s(3,6)}function Ye(P,B,O){if(d.quiere.vuela||d.fis||d.sube)return;let X=d.esta.duerme>.5;if(Object.assign(d.quiere,v),d.aletea=d.brisa=0,X){d.plan=[V("yo"),U(1.1),an(),...ee.saluda()],d.pausa=6;return}let k=[...t.sitios.ventana,...t.sitios.mesa,...t.sitios.vista].filter(([rt,ft,yt])=>Math.hypot(rt-d.p.x,ft-d.p.z,yt-d.p.y)>.7),tt=O&&Qe(k),et=!tt&&q()&&ze();d.plan=[V(O?"yo":()=>Oe(P,.1,B)),W({manoL:1,manoR:1}),vt(O?1.5:1),U(.3),W({manoL:0,manoR:0}),...tt?tt.slice(-9):et?oe(et,.45)||[]:[],Z(St()),V("yo"),U(1.6),V(null)]}let an=()=>{let P=0;return B=>(P+=B,d.quiere.ladea=P<1?.3:0,P>1.3)},gn=new rn,xn=Oe(0,1,0),j=new rn,Ae=Oe(0,0,0);function ve(P,B){let O=D.b;d.fis||(d.sube||(d.centro.set(d.p.x,d.p.y+d.alza+l,d.p.z),d.gq.identity()),O.position.set(d.centro.x,d.centro.y,d.centro.z),O.quaternion.set(d.gq.x,d.gq.y,d.gq.z,d.gq.w),O.angularVelocity.setZero()),d.dormia=d.esta.duerme>.5,d.plan=d.sube=d.sobre=d.empuja=null,d.alza=d.va=d.brisa=d.meta=d.v=0,Object.assign(d.quiere,v),d.fis={modo:P,t:0,quieto:0,o:B,fuerza:0},D.soltar(P!=="empujado")}function Ne(P,B,O,X,k){if(n||d.nuevo||d.empuja===P||d.sobre===P||d.fis?.modo==="mano"||O<.05&&!d.fis)return;let tt=B*Math.sqrt(Math.min(4,P.b.mass/D.b.mass)),et=tt>1.15||d.esta.vuela>.3;if(d.fis?.modo==="rueda"||d.fis&&!et){d.fis.quieto=0;return}if(ve(et?"rueda":"empujado",P),d.fis.fuerza=tt,d.mira=()=>P.b.position,et){let rt=Math.min(3,tt);d.golpes++,D.b.velocity.y+=rt*.32,D.b.angularVelocity.x+=k*rt*3,D.b.angularVelocity.z-=X*rt*3,d.vchata+=2}}function Ct({modo:P,o:B,fuerza:O}){let X=B?.b.position,k=d.p.y>.05&&!F(d.p.x,d.p.z,d.p.y)||!J(d.p.x,d.p.z,d.p.y);if(B&&(d.interes=null),P==="planea")return[V("yo"),U(.5),...k?Se():[W({ladea:.28}),U(1.2),W({ladea:0}),...i()<.5?[Tt()]:[]],V(null)];if(P==="empujado")return[V(()=>X),U(.6),W({ladea:.25}),U(1),W({ladea:0}),...k?Se():i()<.4&&!B.fijo&&ee.empuja(B)||[],V(null)];if(d.golpes>2){d.golpes=0;let tt=Qe([...t.sitios.ventana,...t.sitios.vista]);return[Ce(),V("yo"),U(1),...tt||Se(),Z(St()),V("yo"),U(2.5),V(null)]}return[Ce(),U(.3),...X?[Z(()=>X),V(()=>X),U(.7)]:[],...k?Se():O>2?[V("yo"),W({manoL:1,manoR:1}),U(.35),vt(.9),U(.25),W({manoL:0,manoR:0}),U(.8)]:B&&ee.empuja(B)||[W({ladea:.3}),U(1),W({ladea:0})],V(null)]}function He(){let P=d.fis;D.tomar(),d.fis=null,j.setFromAxisAngle(xn,d.rumbo),d.gq.multiply(j),Ae.set(0,0,1).applyQuaternion(d.gq),Math.hypot(Ae.x,Ae.z)<.35&&Ae.set(0,Ae.y>0?-1:1,0).applyQuaternion(d.gq),d.rumbo=Math.atan2(Ae.x,Ae.z),d.gq.multiply(j.setFromAxisAngle(xn,d.rumbo).invert()),d.omega=0;let B=t.alto(d.centro.x,d.centro.y+.05,d.centro.z),O=d.centro.y-B>.24?d.centro.y-.1:B;d.sube={k:0,F:P,y:O,c:d.centro.clone(),q:d.gq.clone(),dura:d.gq.angleTo(gn)>.3?.62:.16},d.quiere.agacha=d.sube.dura>.3?.6:0}function Yt(P){let B=d.fis,O=D.b,X=O.velocity,k=O.angularVelocity,tt=X.length();if(B.t+=P,!(O.position.y>-.5)||Math.abs(O.position.x)>3||Math.abs(O.position.z)>3)return D.tomar(),d.fis=null,pt();d.centro.set(O.position.x,O.position.y,O.position.z),d.gq.set(O.quaternion.x,O.quaternion.y,O.quaternion.z,O.quaternion.w),d.p.set(d.centro.x,d.centro.y-l,d.centro.z);let et=d.quiere;if(B.modo==="empujado"){let rt=Ul(d.rumbo,Math.atan2(X.x,X.z)),ft=Math.min(.42,tt*.7);et.cae=-Math.cos(rt)*ft,et.inclina=Math.sin(rt)*ft,et.manoL=et.manoR=Math.min(.8,tt*2),d.fase+=tt*P/.11,d.anda=De(d.anda,tt>.05?.9:0,1-Math.exp(-P*9)),B.quieto=tt<.07?B.quieto+P:0,B.quieto>.3&&He();return}if(d.anda*=Math.exp(-P*9),B.modo==="mano"){Ae.copy(xn).applyQuaternion(d.gq),k.x-=Ae.z*P*45,k.z+=Ae.x*P*45,k.scale(Math.exp(-P*9),k),d.mira="yo";let rt=Math.sin(x*13)*.35+.55;et.manoL=rt,et.manoR=1.1-rt,d.fase+=P*3,d.anda=.5;return}if(B.modo==="planea"){X.y=Math.max(X.y,-.55),Ae.copy(xn).applyQuaternion(d.gq),k.x-=Ae.z*P*40,k.z+=Ae.x*P*40,k.scale(Math.exp(-P*7),k),X.x=X.x*Math.exp(-P*1.5)+Math.cos(B.t*4)*.5*P,et.vuela=.75,et.cae=.12,et.inclina=Math.sin(B.t*4)*.2,d.aletea=.12,B.quieto=Math.abs(X.y)<.06&&B.t>.12?B.quieto+P:0,B.quieto>.07&&(Object.assign(et,{vuela:0,cae:0,inclina:0}),d.aletea=0,He(),d.vchata-=1.7);return}B.t>.5&&(k.scale(Math.exp(-P*3),k),X.x*=Math.exp(-P*2),X.z*=Math.exp(-P*2)),X.y=Math.max(X.y,-2.2),et.manoL=et.manoR=Math.min(1,tt*.9),B.quieto=tt<.2&&k.length()<1.2?B.quieto+P:0,(B.quieto>.6||B.t>4)&&He()}function jt(P){let B=d.sube;B.k=Math.min(1,B.k+P/B.dura);let O=ts(B.k);d.gq.copy(B.q).slerp(gn,O),d.p.set(B.c.x,B.y,B.c.z),d.centro.set(B.c.x,De(B.c.y,B.y+l,O)+Math.sin(Math.PI*O)*(B.dura>.3?.035:0),B.c.z),!(B.k<1)&&(d.sube=null,d.quiere.agacha=0,B.dura>.3&&(d.vchata-=1.4),d.plan=Ct(B.F))}function L(){let P=t.cima(d.sobre);if(!P)return ve("planea");let B=d.sobre.b,O=B.sleepState===2?0:B.velocity.length(),X=Math.hypot(P.ux,P.uz);d.p.set(P.x,P.y,P.z);let k=g.some(rt=>rt.d===d.sobre&&rt.preso);if(P.uy<(k?.3:.8)||O>(k?4:1.7)){let rt=d.sobre;ve(O>1.7?"rueda":"planea",rt),D.b.velocity.set(B.velocity.x*.7,Math.max(.6,B.velocity.y+.5),B.velocity.z*.7);return}let tt=Math.sin(d.rumbo),et=Math.cos(d.rumbo);X>.02||O>.1?(d.quiere.cae=(P.uz*et+P.ux*tt)*.9,d.quiere.inclina=-(P.ux*et-P.uz*tt)*.9,d.quiere.manoL=d.quiere.manoR=Math.min(1,X*5+O*.9),d.vaiven=!0):d.vaiven&&(d.vaiven=!1,Object.assign(d.quiere,{cae:0,inclina:0,manoL:0,manoR:0}))}function w(P){d.fis?Yt(P):d.sube?jt(P):Q(P);for(let B=0;B<2;B++){let O=P/2;d.vchata=(d.vchata-d.chata*260*O)*Math.exp(-11*O),d.chata=on(d.chata+d.vchata*O,-.22,.16)}d.parpadeo-=P,d.parpadeo<0&&(d.pest=.17,d.parpadeo=s(2,6)),d.pest=Math.max(0,d.pest-P),d.golpes=Math.max(0,d.golpes-P/25),d.fis||D.seguir(d.p.x,d.p.y+(d.sube?d.centro.y-d.p.y:d.alza+l),d.p.z,d.nuevo?0:P),D.tapa(!d.sobre,d.esta.duerme<.5)}function Q(P){let B=d.p.clone();d.meta=0,d.guia=null;let O=I&&!d.plan;if(d.plan){let tt=d.plan[0](P);tt==="no"?(d.plan=null,Object.assign(d.quiere,v),d.mira=null,d.brisa=d.aletea=0,d.pausa=1):tt&&(d.plan.shift(),d.plan.length||(d.plan=null,d.pausa=s(8,18)))}else O?d.quiere.duerme=1:(d.quiere.duerme&&(d.quiere.duerme=0),(d.pausa-=P)<0&&Mn());if(!d.plan&&!O&&!d.quiere.duerme){let tt=null;for(let et of g)et.v>.12&&(!tt||et.v>tt.v)&&(tt=et);if(tt){d.atento=1.6;let et=tt.d.b.position;d.mira=()=>et,d.pausa=Math.max(d.pausa,1.5)}else d.atento>0&&(d.atento-=P)<=0&&(d.mira=null)}let X=!1,k=!1;for(let tt of g){let et=d.p.x-tt.x,rt=d.p.z-tt.z,ft=Math.hypot(et,rt)||1,yt=Math.abs(tt.y-d.p.y);if(tt.preso)ft<.55&&yt<.6&&(X=!0);else if(tt.v>.6&&yt<.4){if(d.interes=tt.d,ft>tt.h*.5+.55)continue;k=!0;let Vt=tt.d.b.velocity;d.decide!==tt.d&&d.esta.duerme<.3&&!d.alza&&!d.sobre&&(Vt.x*et+Vt.z*rt)/ft>.6&&(d.decide=tt.d,i()<.35&&Ye(tt.x,tt.z,!1))}}if(k||(d.decide=null),!d.plan&&X!==d.alerta&&!d.quiere.duerme&&!d.sobre&&(d.alerta=X,Object.assign(d.quiere,{agacha:X?.32:0,manoL:X?.3:0,manoR:X?.3:0})),d.interes&&!d.plan&&(d.pausa=Math.min(d.pausa,2.2)),!(d.sobre&&(L(),d.fis))){if(d.v=De(d.v,d.meta,1-Math.exp(-P*9)),d.v<.008&&(d.v=0),d.meta||(d.omega*=Math.exp(-P*10)),d.v&&!d.quiere.vuela){if(d.p.x+=Math.sin(d.rumbo)*d.v*P,d.p.z+=Math.cos(d.rumbo)*d.v*P,q()){for(let tt of g)if(tt.y<.25&&tt.d!==d.empuja){let et=d.p.x-tt.x,rt=d.p.z-tt.z,ft=Math.hypot(et,rt)||1,yt=tt.h*.43+.11*.8-ft;yt>0&&(d.p.x+=et/ft*yt,d.p.z+=rt/ft*yt)}}}else if(!d.v&&!d.quiere.vuela&&!d.sobre&&!d.empuja&&!d.alza)for(let tt of g){let et=d.p.x-tt.x,rt=d.p.z-tt.z,ft=Math.hypot(et,rt),yt=tt.h*.43+.11*.5-ft;if(yt<.002||Math.abs(tt.y-d.p.y)>.2)continue;let Vt=Math.min(yt,.16*P),he=ft>.01?et/ft:1,ne=ft>.01?rt/ft:0;d.p.y>.05&&!F(d.p.x+he*.05,d.p.z+ne*.05,d.p.y)||(d.p.x+=he*Vt,d.p.z+=ne*Vt,d.fase+=Vt/.06,d.anda=Math.max(d.anda,.45))}!d.sobre&&!d.p.equals(B)&&(!t.tramo(B,d.p)||B.y>.05&&B.y===d.p.y&&!d.quiere.vuela&&!F(d.p.x,d.p.z,d.p.y))&&(d.p.copy(B),d.v=d.meta=d.aletea=0,d.plan=d.empuja=d.mira=null,Object.assign(d.quiere,v),d.pausa=.4,d.p.y>.05&&!F(d.p.x,d.p.z,d.p.y)&&(d.plan=Se())),d.fase+=d.v*P/.17,d.anda=De(d.anda,d.v>.03?1:0,1-Math.exp(-P*8)),d.anda<.004&&(d.anda=0),(d.va||d.alza)&&(d.va-=7*P,d.alza+=d.va*P,d.alza<=0&&(d.vchata-=2,d.alza=d.va=0))}}let xt=new ui,ut=new rn,Mt=new xe,Et=new xe,dt=new rn,ht=Oe(0,0,0),bt=Oe(0,0,0),Ft=Oe(1,1,1);function z(P){let B=d.mira==="yo"?Ut():d.mira?.()||d.guia,O=d.quiere,X=d.esta;if(B){let Wt=Ul(d.rumbo,Math.atan2(B.x-d.p.x,B.z-d.p.z)),_e=Math.hypot(B.x-d.p.x,B.z-d.p.z);O.mx=on(Wt,-1.15,1.15),O.my=on(Math.atan2(B.y-d.p.y-Gs*.68,_e),-.5,.6)}else O.mx=Math.sin(x*.23)*Math.sin(x*.11+2)*.5,O.my=Math.sin(x*.17+1)*.06;d.cambia=0;for(let Wt in X){if(d.nuevo){X[Wt]=O[Wt],d.va_[Wt]=0;continue}let[_e,ye]=C[Wt],Un=P/3;for(let We=0;We<3;We++)d.va_[Wt]+=(_e*_e*(O[Wt]-X[Wt])-2*ye*_e*d.va_[Wt])*Un,X[Wt]+=d.va_[Wt]*Un;d.cambia=Math.max(d.cambia,Math.abs(d.va_[Wt]))}let k=d.fase*Math.PI,tt=d.anda,et=ts(on(X.duerme,0,1)),rt=on(X.vuela,0,1),ft=on(X.agacha,0,1)*(1-et),yt=Math.sin(x*De(1.9,1.1,et))*De(.006,.02,et),Vt=Math.sin(k)*.17*tt+X.inclina,he=Math.abs(Math.sin(Vt))*.3*(1-rt),ne=Gs,Je=(1-ft*.38)*(1+d.chata+yt),ue=1+ft*.12-d.chata*.4;ut.setFromEuler(xt.set(X.cae*De(.8,1,rt),d.rumbo+Math.cos(k)*.16*tt,Vt,"YXZ")),Mt.compose(ht.set(0,.4*rt,0).applyQuaternion(ut).multiplyScalar(-ne).add(bt.set(d.p.x,d.p.y+d.alza+(he+.4*rt+Math.sin(x*2.1)*.02*rt)*ne,d.p.z)),ut,Ft),(d.fis||d.sube)&&(ut.premultiply(d.gq),Mt.compose(ht.set(0,-l,0).applyQuaternion(ut).add(d.centro),ut,Ft));let bn=r.donde,Ue=Math.sin(x*17)*d.aletea;for(let Wt in Vh)for(let _e of Wt.endsWith("L")?[1,-1]:[1]){let[ye,Un,We]=Vh[Wt],ri=bn[_e<0?Wt.slice(0,-1)+"R":Wt],Xs=De(De(ye[0],Un[0],et),We[0],rt),as=De(De(ye[1],Un[1],et),We[1],rt),As=De(De(ye[2],Un[2],et),We[2],rt);if(Wt==="manoL"){let oi=_e>0?X.manoL:X.manoR;as+=oi*.34+Ue*.24+Math.sin(k)*_e*.07*tt+Math.sin(x*7.3+_e)*.016*d.brisa,Xs-=oi*.02+Math.abs(Ue)*.05,As+=Math.cos(k)*_e*.06*tt}Wt==="codoL"&&(as+=Ue*.05),ri.set(Xs*_e*ue,as*Je,As*ue).multiplyScalar(ne).applyMatrix4(Mt)}dt.setFromEuler(xt.set(-X.my*(1-et)-X.cae*.55*rt+et*.1,X.mx*(1-et)*(1-rt*.6)-et*.25,-X.ladea-Vt*.62-et*.18,"YXZ")),Et.compose(ht.set(De(0,-.22,et),De(.5*Je,.045,et)+yt*.4,De(.05,.24,et)),dt,Ft);let re=d.antes;if(P>0&&!d.nuevo){bt.copy(bn.cima),d.brisa>.01&&(d.vrabo.x+=Math.sin(x*5.1)*Math.sin(x*1.7)*.9*d.brisa*P);for(let Wt=0;Wt<2;Wt++){let _e=P/2;d.vrabo.addScaledVector(d.rabo,-190*_e).multiplyScalar(Math.exp(-7*_e)),d.rabo.addScaledVector(d.vrabo,_e).clampLength(0,.035)}}for(let Wt in bo)for(let _e of Wt.endsWith("L")?[1,-1]:[1]){let ye=bo[Wt];bn[_e<0?Wt.slice(0,-1)+"R":Wt].set(ye[0]*_e,ye[1],ye[2]).applyMatrix4(Et).multiplyScalar(ne).applyMatrix4(Mt)}d.nuevo?(re.copy(bn.cima),d.rabo.set(0,0,0),d.vrabo.set(0,0,0)):P>0&&(d.vrabo.addScaledVector(ht.copy(bn.cima).sub(re).clampLength(0,.05),-14),re.copy(bn.cima)),bn.punta.add(d.rabo),d.cierra=Math.max(d.pest?Math.sin(Math.PI*d.pest/.17):0,ts(on(et*1.3-.2,0,1))),r.mirada.set(on(X.mx,-1,1)*.022,on(X.my,-.6,.6)*.02,d.cierra),r.doblar(),d.fis||d.sube?d.c.copy(d.centro):d.c.set(d.p.x,d.p.y+d.alza+ne*De(.45,.2,et),d.p.z),(rt>.02||d.fis||d.sube||d.nuevo||_%6===0)&&(d.suelo=rt>.02||d.alza||d.fis||d.sube?t.alto(d.p.x,d.c.y,d.p.z):d.p.y);let de=Math.max(0,d.p.y+d.alza-d.suelo),cn=ne*De(1,1.3,et)*on(1.1-de*1.3,.001,1),Re=Math.sign(Vt)*Math.min(1,Math.abs(Vt)*4)*.16*ne*(1-rt);if(r.pisada.position.set(d.p.x-Math.cos(d.rumbo)*Re,d.suelo+.0035,d.p.z+Math.sin(d.rumbo)*Re),r.pisada.scale.set(cn,1,cn),d.nuevo||_%5===0){let Wt=e(d.c);r.luz.vr.value.set(Wt[0],Wt[1],Wt[2],Wt[3]),r.luz.vg.value.set(Wt[4],Wt[5],Wt[6],Wt[7]),r.luz.vb.value.set(Wt[8],Wt[9],Wt[10],Wt[11])}d.nuevo=!1,_++}function at(P){if(n)return!1;let B=t.solo();return B&&I&&!d.plan&&!d.fis&&!d.sube&&d.esta.duerme>.995?(D.seguir(d.p.x,d.p.y+l,d.p.z,0),!1):(I=B?1:0,x+=P,g=t.darumas(),w(P),z(P),!0)}function pt(){g=t.darumas();let P=[...t.sitios.mesa,...t.sitios.ventana].sort(()=>i()-.5).find(([O,X,k])=>t.tramo(Oe(O,k,X),Oe(O,k,X))&&J(O,X,k)&&F(O,X,k))||[...ze()||[-.5,.9],0];d.p.set(P[0],P[2],P[1]);let B=St(s(-.4,.4))();d.rumbo=Math.atan2(B.x-d.p.x,B.z-d.p.z),d.nuevo=!0,d.plan=d.sobre=d.empuja=d.sube=null,Object.assign(d.quiere,v),r.todo.visible=r.eco.visible=!0,z(0)}return{grupo:[d],paso:at,empezar:pt,planes:ee,llegar:oe,calma:()=>!d.fis&&!d.sube&&!d.empuja&&!d.v&&!d.alza&&!d.quiere.vuela&&d.cambia<.12&&d.anda<.05,volverALuz(){d.nuevo=!0,z(0)},dormidos:()=>I===1&&!d.plan&&!d.fis&&!d.sube&&d.esta.duerme>.995,asustar(){Ye(d.p.x,d.p.z+.1,!0)},golpe:Ne,fisico:()=>!!(d.fis||d.sube||d.empuja),agarrar(){ve("mano"),d.vchata+=2},soltar(P){d.fis?.modo==="mano"&&(ve(P>1.7?"rueda":"planea"),d.mira=null)}}}var Ss=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new T);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new T);let n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],f=n[5],u=n[6],p=n[7],m=n[8],y=i[0],g=i[1],x=i[2],_=i[3],I=i[4],S=i[5],R=i[6],A=i[7],v=i[8];return s[0]=o*y+a*_+l*R,s[1]=o*g+a*I+l*A,s[2]=o*x+a*S+l*v,s[3]=c*y+h*_+f*R,s[4]=c*g+h*I+f*A,s[5]=c*x+h*S+f*v,s[6]=u*y+p*_+m*R,s[7]=u*g+p*I+m*A,s[8]=u*x+p*S+m*v,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new T);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3,c=l,h,f=4,u;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){h=f;do u=f-h,s[u+i*o]+=s[u+i*a];while(--h);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){let p=s[o+i*a]/s[o+i*o];h=f;do u=f-h,s[u+i*a]=u<=o?0:s[u+i*a]-s[u+i*o]*p;while(--h)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=h_,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,f;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=h;do f=h-c,i[f+n*s]+=i[f+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){let u=i[s+n*o]/i[s+n*s];c=h;do f=h-c,i[f+n*o]=f<=s?0:i[f+n*o]-i[f+n*s]*u;while(--c)}}while(--a);s=2;do{o=s-1;do{let u=i[s+n*o]/i[s+n*s];c=n;do f=n-c,i[f+n*o]=i[f+n*o]-i[f+n*s]*u;while(--c)}while(o--)}while(--s);s=2;do{let u=1/i[s+n*s];c=n;do f=n-c,i[f+n*s]=i[f+n*s]*u;while(--c)}while(s--);s=2;do{o=2;do{if(f=i[e+o+n*s],isNaN(f)||f===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,f)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,h=e*a,f=e*l,u=n*a,p=n*l,m=i*l,y=s*o,g=s*a,x=s*l,_=this.elements;return _[0]=1-(u+m),_[1]=h-x,_[2]=f+g,_[3]=h+x,_[4]=1-(c+m),_[5]=p-y,_[6]=f-g,_[7]=p+y,_[8]=1-(c+u),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},h_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],T=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new Ss([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=u_,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=d_;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Df),Df.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};T.ZERO=new T(0,0,0);T.UNIT_X=new T(1,0,0);T.UNIT_Y=new T(0,1,0);T.UNIT_Z=new T(0,0,1);var u_=new T,d_=new T,Df=new T,si=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new T,this.upperBound=new T,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,Uf),c=Uf),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){let c=this.lowerBound,h=this.upperBound;t.copy(c),e.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),s.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(t,e){let n=Bf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(i,s,o,a,l,c,h,f);for(let u=0;u!==8;u++){let p=n[u];t.pointToLocal(p,p)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Bf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],f=n[7];this.getCorners(i,s,o,a,l,c,h,f);for(let u=0;u!==8;u++){let p=n[u];t.pointToWorld(p,p)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,f=(this.lowerBound.z-n.z)*o,u=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(f,u)),m=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(f,u));return!(m<0||p>m)}},Uf=new T,Bf=[new T,new T,new T,new T,new T,new T,new T,new T],Hl=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Wl=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},Rn=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new T),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=f_,i=p_;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,h=t.w;return e.x=n*h+o*a+i*c-s*l,e.y=i*h+o*l+s*a-n*c,e.z=s*h+o*c+n*l-i*a,e.w=o*h-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new T);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*s-l*i,f=c*i+l*n-o*s,u=c*s+o*i-a*n,p=-o*n-a*i-l*s;return e.x=h*c+p*-o+f*-l-u*-a,e.y=f*c+p*-a+u*-o-h*-l,e.z=u*c+p*-l+h*-a-f*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){let f=o*o,u=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*u-2*p),i=Math.asin(2*h),s=Math.atan2(2*o*c-2*a*l,1-2*f-2*p)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+s*c*h,this.y=s*c*a+l*o*h,this.z=s*o*h-l*c*a,this.w=s*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-s*c*h,this.y=s*c*a-l*o*h,this.z=s*o*h+l*c*a,this.w=s*o*a+l*c*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,l=t.x,c=t.y,h=t.z,f=t.w,u,p,m,y,g;return p=i*l+s*c+o*h+a*f,p<0&&(p=-p,l=-l,c=-c,h=-h,f=-f),1-p>1e-6?(u=Math.acos(p),m=Math.sin(u),y=Math.sin((1-e)*u)/m,g=Math.sin(e*u)/m):(y=1-e,g=e),n.x=y*i+g*l,n.y=y*s+g*c,n.z=y*o+g*h,n.w=y*a+g*f,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,h=this.z,f=this.w,u=e*.5;return i.x+=u*(s*f+o*h-a*c),i.y+=u*(o*f+a*l-s*h),i.z+=u*(a*f+s*c-o*l),i.w+=u*(-s*l-o*c-a*h),i}},f_=new T,p_=new T,m_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},kt=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};kt.idCounter=0;kt.types=m_;var Le=class r{constructor(t){t===void 0&&(t={}),this.position=new T,this.quaternion=new Rn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new T),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new T),n.vsub(t,i),e.conjugate(Of),Of.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new T),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new T),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new T),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Of=new Rn,Yh=class r extends kt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:kt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new T;for(let s=0;s!==t.length;s++){let o=t[s],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let h=!1;for(let f=0;f!==n.length;f++)if(n[f].almostEquals(i)||n[f].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new T;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){let s=new T,o=new T;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){let h=new T,f=-1,u=-Number.MAX_VALUE;for(let m=0;m<n.faces.length;m++){h.copy(n.faceNormals[m]),s.vmult(h,h);let y=h.dot(o);y>u&&(u=y,f=m)}let p=[];for(let m=0;m<n.faces[f].length;m++){let y=n.vertices[n.faces[f][m]],g=new T;g.copy(y),s.vmult(g,g),i.vadd(g,g),p.push(g)}f>=0&&this.clipFaceAgainstHull(o,t,e,p,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){let c=new T,h=new T,f=new T,u=new T,p=new T,m=new T,y=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let x=0;x!==g.uniqueAxes.length;x++){n.vmult(g.uniqueAxes[x],c);let _=g.testSepAxis(c,t,e,n,i,s);if(_===!1)return!1;_<y&&(y=_,o.copy(c))}else{let x=a?a.length:g.faces.length;for(let _=0;_<x;_++){let I=a?a[_]:_;c.copy(g.faceNormals[I]),n.vmult(c,c);let S=g.testSepAxis(c,t,e,n,i,s);if(S===!1)return!1;S<y&&(y=S,o.copy(c))}}if(t.uniqueAxes)for(let x=0;x!==t.uniqueAxes.length;x++){s.vmult(t.uniqueAxes[x],h);let _=g.testSepAxis(h,t,e,n,i,s);if(_===!1)return!1;_<y&&(y=_,o.copy(h))}else{let x=l?l.length:t.faces.length;for(let _=0;_<x;_++){let I=l?l[_]:_;h.copy(t.faceNormals[I]),s.vmult(h,h);let S=g.testSepAxis(h,t,e,n,i,s);if(S===!1)return!1;S<y&&(y=S,o.copy(h))}}for(let x=0;x!==g.uniqueEdges.length;x++){n.vmult(g.uniqueEdges[x],u);for(let _=0;_!==t.uniqueEdges.length;_++)if(s.vmult(t.uniqueEdges[_],p),u.cross(p,m),!m.almostZero()){m.normalize();let I=g.testSepAxis(m,t,e,n,i,s);if(I===!1)return!1;I<y&&(y=I,o.copy(m))}}return i.vsub(e,f),f.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){let a=this;r.project(a,t,n,i,kh),r.project(e,t,s,o,Gh);let l=kh[0],c=kh[1],h=Gh[0],f=Gh[1];if(l<f||h<c)return!1;let u=l-f,p=h-c;return u<p?u:p}calculateLocalInertia(t,e){let n=new T,i=new T;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){let l=new T,c=new T,h=new T,f=new T,u=new T,p=new T,m=new T,y=new T,g=this,x=[],_=i,I=x,S=-1,R=Number.MAX_VALUE;for(let D=0;D<g.faces.length;D++){l.copy(g.faceNormals[D]),n.vmult(l,l);let q=l.dot(t);q<R&&(R=q,S=D)}if(S<0)return;let A=g.faces[S];A.connectedFaces=[];for(let D=0;D<g.faces.length;D++)for(let q=0;q<g.faces[D].length;q++)A.indexOf(g.faces[D][q])!==-1&&D!==S&&A.connectedFaces.indexOf(D)===-1&&A.connectedFaces.push(D);let v=A.length;for(let D=0;D<v;D++){let q=g.vertices[A[D]],J=g.vertices[A[(D+1)%v]];q.vsub(J,c),h.copy(c),n.vmult(h,h),e.vadd(h,h),f.copy(this.faceNormals[S]),n.vmult(f,f),e.vadd(f,f),h.cross(f,u),u.negate(u),p.copy(q),n.vmult(p,p),e.vadd(p,p);let F=A.connectedFaces[D];m.copy(this.faceNormals[F]);let U=this.getPlaneConstantOfFace(F);y.copy(m),n.vmult(y,y);let H=U-y.dot(e);for(this.clipFaceAgainstPlane(_,I,y,H);_.length;)_.shift();for(;I.length;)_.push(I.shift())}m.copy(this.faceNormals[S]);let C=this.getPlaneConstantOfFace(S);y.copy(m),n.vmult(y,y);let d=C-y.dot(e);for(let D=0;D<_.length;D++){let q=y.dot(_[D])+d;if(q<=s&&(console.log(`clamped: depth=${q} to minDist=${s}`),q=s),q<=o){let J=_[D];if(q<=1e-6){let F={point:J,normal:y,depth:q};a.push(F)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let h=0;h<a;h++){if(c=t[h],o=n.dot(c)+i,s<0)if(o<0){let f=new T;f.copy(c),e.push(f)}else{let f=new T;l.lerp(c,s/(s-o),f),e.push(f)}else if(o<0){let f=new T;l.lerp(c,s/(s-o),f),e.push(f),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new T);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new T);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,o,a,l,c,h,f,u=new T;for(let p=0;p<s.length;p++){u.copy(s[p]),e.vmult(u,u),t.vadd(u,u);let m=u;(o===void 0||m.x<o)&&(o=m.x),(c===void 0||m.x>c)&&(c=m.x),(a===void 0||m.y<a)&&(a=m.y),(h===void 0||m.y>h)&&(h=m.y),(l===void 0||m.z<l)&&(l=m.z),(f===void 0||m.z>f)&&(f=m.z)}n.set(o,a,l),i.set(c,h,f)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new T);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){let o=i[s];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new T;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],h=new T;t.vsub(c,h);let f=l.dot(h),u=new T;o.vsub(c,u);let p=l.dot(u);if(f<0&&p>0||f>0&&p<0)return!1}return s?1:-1}static project(t,e,n,i,s){let o=t.vertices.length,a=x_,l=0,c=0,h=v_,f=t.vertices;h.setZero(),Le.vectorToLocalFrame(n,i,e,a),Le.pointToLocalFrame(n,i,h,h);let u=h.dot(a);c=l=f[0].dot(a);for(let p=1;p<o;p++){let m=f[p].dot(a);m>l&&(l=m),m<c&&(c=m)}if(c-=u,l-=u,c>l){let p=c;c=l,l=p}s[0]=l,s[1]=c}},kh=[],Gh=[],g_=new T,x_=new T,v_=new T,Ir=class r extends kt{constructor(t){super({type:kt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=T,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new Yh({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new T),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)bs.set(s[o][0],s[o][1],s[o][2]),e.vmult(bs,bs),t.vadd(bs,bs),n(bs.x,bs.y,bs.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;Oi[0].set(s.x,s.y,s.z),Oi[1].set(-s.x,s.y,s.z),Oi[2].set(-s.x,-s.y,s.z),Oi[3].set(-s.x,-s.y,-s.z),Oi[4].set(s.x,-s.y,-s.z),Oi[5].set(s.x,s.y,-s.z),Oi[6].set(-s.x,s.y,-s.z),Oi[7].set(s.x,-s.y,s.z);let o=Oi[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=Oi[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,h=l.y,f=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),f>i.z&&(i.z=f),c<n.x&&(n.x=c),h<n.y&&(n.y=h),f<n.z&&(n.z=f)}}},bs=new T,Oi=[new T,new T,new T,new T,new T,new T,new T,new T],iu={DYNAMIC:1,STATIC:2,KINEMATIC:4},su={AWAKE:0,SLEEPY:1,SLEEPING:2},Xt=class r extends Wl{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new T,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new T,this.previousPosition=new T,this.interpolatedPosition=new T,this.initPosition=new T,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new T,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new T,this.force=new T;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new T,this.quaternion=new Rn,this.initQuaternion=new Rn,this.previousQuaternion=new Rn,this.interpolatedQuaternion=new Rn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new T,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new T,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new T,this.invInertia=new T,this.invInertiaWorld=new Ss,this.invMassSolve=0,this.invInertiaSolve=new T,this.invInertiaWorldSolve=new Ss,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new T(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new T(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new si,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new T,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new T),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new T),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new T),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new T),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new T,s=new Rn;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let o=t[s];o.updateBoundingSphereRadius();let a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=__,o=y_,a=this.quaternion,l=this.aabb,c=M_;for(let h=0;h!==i;h++){let f=t[h];a.vmult(e[h],s),s.vadd(this.position,s),a.mult(n[h],o),f.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=b_,i=S_;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=A_;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;let n=E_,i=T_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=C_;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=R_;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new T),this.type!==r.DYNAMIC)return;let n=I_,i=P_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=L_;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ir.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new T;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,f=this.invInertiaWorld,u=this.linearFactor,p=h*t;i.x+=a.x*p*u.x,i.y+=a.y*p*u.y,i.z+=a.z*p*u.z;let m=f.elements,y=this.angularFactor,g=l.x*y.x,x=l.y*y.y,_=l.z*y.z;s.x+=t*(m[0]*g+m[1]*x+m[2]*_),s.y+=t*(m[3]*g+m[4]*x+m[5]*_),s.z+=t*(m[6]*g+m[7]*x+m[8]*_),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Xt.idCounter=0;Xt.COLLIDE_EVENT_NAME="collide";Xt.DYNAMIC=iu.DYNAMIC;Xt.STATIC=iu.STATIC;Xt.KINEMATIC=iu.KINEMATIC;Xt.AWAKE=su.AWAKE;Xt.SLEEPY=su.SLEEPY;Xt.SLEEPING=su.SLEEPING;Xt.wakeupEvent={type:"wakeup"};Xt.sleepyEvent={type:"sleepy"};Xt.sleepEvent={type:"sleep"};var __=new T,y_=new Rn,M_=new si,b_=new Ss,S_=new Ss,w_=new Ss,A_=new T,E_=new T,T_=new T,C_=new T,R_=new T,I_=new T,P_=new T,L_=new T,ql=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&Xt.STATIC)!==0||t.sleepState===Xt.SLEEPING)&&((e.type&Xt.STATIC)!==0||e.sleepState===Xt.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=N_;e.position.vsub(t.position,s);let o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=F_,i=D_,s=U_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=s[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new T;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},N_=new T;new T;new Rn;new T;var F_={keys:[]},D_=[],U_=[];new T;var Sw=new T;new T;var jh=class extends ql{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},Pr=class{constructor(){this.rayFromWorld=new T,this.rayToWorld=new T,this.hitNormalWorld=new T,this.hitPointWorld=new T,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},$f,Jf,Kf,Qf,tp,ep,np,ru={CLOSEST:1,ANY:2,ALL:4};$f=kt.types.SPHERE;Jf=kt.types.PLANE;Kf=kt.types.BOX;Qf=kt.types.CYLINDER;tp=kt.types.CONVEXPOLYHEDRON;ep=kt.types.HEIGHTFIELD;np=kt.types.TRIMESH;var fi=class r{get[$f](){return this._intersectSphere}get[Jf](){return this._intersectPlane}get[Kf](){return this._intersectBox}get[Qf](){return this._intersectConvex}get[tp](){return this._intersectConvex}get[ep](){return this._intersectHeightfield}get[np](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new T),e===void 0&&(e=new T),this.from=t.clone(),this.to=e.clone(),this.direction=new T,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new Pr,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new Pr,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(zf),Hh.length=0,t.broadphase.aabbQuery(t,zf,Hh),this.intersectBodies(Hh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=B_,s=O_;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(ty(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let o=this.from,a=this.to,l=this.direction,c=new T(0,0,1);e.vmult(c,c);let h=new T;o.vsub(n,h);let f=h.dot(c);a.vsub(n,h);let u=h.dot(c);if(f*u>0||o.distanceTo(a)<f)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let m=new T,y=new T,g=new T;o.vsub(n,m);let x=-c.dot(m)/p;l.scale(x,y),o.vadd(y,g),this.reportIntersection(c,g,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let o=z_;o.from.copy(this.from),o.to.copy(this.to),Le.pointToLocalFrame(n,e,o.from,o.from),Le.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=V_,l,c,h,f;l=c=0,h=f=t.data.length-1;let u=new si;o.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,a,!0),h=Math.min(h,a[0]+1),f=Math.min(f,a[1]+1);for(let p=l;p<h;p++)for(let m=c;m<f;m++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(p,m,u),!!u.overlapsRay(o)){if(t.getConvexTrianglePillar(p,m,!1),Le.pointToWorldFrame(n,e,t.pillarOffset,Ol),this._intersectConvex(t.pillarConvex,e,Ol,i,s,Vf),this.result.shouldStop)return;t.getConvexTrianglePillar(p,m,!0),Le.pointToWorldFrame(n,e,t.pillarOffset,Ol),this._intersectConvex(t.pillarConvex,e,Ol,i,s,Vf)}}}_intersectSphere(t,e,n,i,s){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),f=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,u=h**2-4*c*f,p=k_,m=G_;if(!(u<0))if(u===0)o.lerp(a,u,p),p.vsub(n,m),m.normalize(),this.reportIntersection(m,p,s,i,-1);else{let y=(-h-Math.sqrt(u))/(2*c),g=(-h+Math.sqrt(u))/(2*c);if(y>=0&&y<=1&&(o.lerp(a,y,p),p.vsub(n,m),m.normalize(),this.reportIntersection(m,p,s,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,p),p.vsub(n,m),m.normalize(),this.reportIntersection(m,p,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){let a=H_,l=kf,c=o&&o.faceList||null,h=t.faces,f=t.vertices,u=t.faceNormals,p=this.direction,m=this.from,y=this.to,g=m.distanceTo(y),x=c?c.length:h.length,_=this.result;for(let I=0;!_.shouldStop&&I<x;I++){let S=c?c[I]:I,R=h[S],A=u[S],v=e,C=n;l.copy(f[R[0]]),v.vmult(l,l),l.vadd(C,l),l.vsub(m,l),v.vmult(A,a);let d=p.dot(a);if(Math.abs(d)<this.precision)continue;let D=a.dot(l)/d;if(!(D<0)){p.scale(D,Xn),Xn.vadd(m,Xn),wi.copy(f[R[0]]),v.vmult(wi,wi),C.vadd(wi,wi);for(let q=1;!_.shouldStop&&q<R.length-1;q++){zi.copy(f[R[q]]),Vi.copy(f[R[q+1]]),v.vmult(zi,zi),v.vmult(Vi,Vi),C.vadd(zi,zi),C.vadd(Vi,Vi);let J=Xn.distanceTo(m);!(r.pointInTriangle(Xn,wi,zi,Vi)||r.pointInTriangle(Xn,zi,wi,Vi))||J>g||this.reportIntersection(a,Xn,s,i,S)}}}}_intersectTrimesh(t,e,n,i,s,o){let a=X_,l=K_,c=Q_,h=kf,f=Y_,u=j_,p=Z_,m=J_,y=$_,g=t.indices;t.vertices;let x=this.from,_=this.to,I=this.direction;c.position.copy(n),c.quaternion.copy(e),Le.vectorToLocalFrame(n,e,I,f),Le.pointToLocalFrame(n,e,x,u),Le.pointToLocalFrame(n,e,_,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,p.vsub(u,f),f.normalize();let S=u.distanceSquared(p);t.tree.rayQuery(this,c,l);for(let R=0,A=l.length;!this.result.shouldStop&&R!==A;R++){let v=l[R];t.getNormal(v,a),t.getVertex(g[v*3],wi),wi.vsub(u,h);let C=f.dot(a),d=a.dot(h)/C;if(d<0)continue;f.scale(d,Xn),Xn.vadd(u,Xn),t.getVertex(g[v*3+1],zi),t.getVertex(g[v*3+2],Vi);let D=Xn.distanceSquared(u);!(r.pointInTriangle(Xn,zi,wi,Vi)||r.pointInTriangle(Xn,wi,zi,Vi))||D>S||(Le.vectorToWorldFrame(e,a,y),Le.pointToWorldFrame(n,e,Xn,m),this.reportIntersection(y,m,s,i,v))}l.length=0}reportIntersection(t,e,n,i,s){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case r.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case r.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Ws),n.vsub(e,So),t.vsub(e,Wh);let s=Ws.dot(Ws),o=Ws.dot(So),a=Ws.dot(Wh),l=So.dot(So),c=So.dot(Wh),h,f;return(h=l*a-o*c)>=0&&(f=s*c-o*a)>=0&&h+f<s*l-o*o}};fi.CLOSEST=ru.CLOSEST;fi.ANY=ru.ANY;fi.ALL=ru.ALL;var zf=new si,Hh=[],So=new T,Wh=new T,B_=new T,O_=new Rn,Xn=new T,wi=new T,zi=new T,Vi=new T;new T;new Pr;var Vf={faceList:[0]},Ol=new T,z_=new fi,V_=[],k_=new T,G_=new T,H_=new T,W_=new T,q_=new T,kf=new T,X_=new T,Y_=new T,j_=new T,Z_=new T,$_=new T,J_=new T;new si;var K_=[],Q_=new Le,Ws=new T,zl=new T;function ty(r,t,e){e.vsub(r,Ws);let n=Ws.dot(t);return t.scale(n,zl),zl.vadd(r,zl),e.distanceTo(zl)}var Xl=class r extends ql{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!r.checkBounds(c,h,o))break;this.intersectionTest(c,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let m=a[p],y=m.position.x;t+=y,e+=y*y;let g=m.position.y;n+=g,i+=g*g;let x=m.position.z;s+=x,o+=x*x}let h=e-t*t*c,f=i-n*n*c,u=o-s*s*c;h>f?h>u?this.axisIndex=0:this.axisIndex=2:f>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},Yl=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Zh=class r{constructor(t,e,n){n===void 0&&(n={}),n=Yl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Zh.idCounter=0;var jl=class{constructor(){this.spatial=new T,this.rotational=new T}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},To=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new jl,this.jacobianElementB=new jl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return s.scale(c,Gf),a.scale(h,Hf),n.invInertiaWorldSolve.vmult(o,Wf),i.invInertiaWorldSolve.vmult(l,qf),t.multiplyVectors(Gf,Wf)+e.multiplyVectors(Hf,qf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+o;return a.vmult(t.rotational,Vl),c+=Vl.dot(t.rotational),l.vmult(e.rotational,Vl),c+=Vl.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=ey;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};To.idCounter=0;var Gf=new T,Hf=new T,Wf=new T,qf=new T,Vl=new T,ey=new T,$h=class extends To{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new T,this.rj=new T,this.ni=new T}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=ny,c=iy,h=i.velocity,f=i.angularVelocity;i.force,i.torque;let u=s.velocity,p=s.angularVelocity;s.force,s.torque;let m=sy,y=this.jacobianElementA,g=this.jacobianElementB,x=this.ni;o.cross(x,l),a.cross(x,c),x.negate(y.spatial),l.negate(y.rotational),g.spatial.copy(x),g.rotational.copy(c),m.copy(s.position),m.vadd(a,m),m.vsub(i.position,m),m.vsub(o,m);let _=x.dot(m),I=this.restitution+1,S=I*u.dot(x)-I*h.dot(x)+p.dot(c)-f.dot(l),R=this.computeGiMf();return-_*e-S*n-t*R}getImpactVelocityAlongNormal(){let t=ry,e=oy,n=ay,i=ly,s=cy;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},ny=new T,iy=new T,sy=new T,ry=new T,oy=new T,ay=new T,ly=new T,cy=new T;var ww=new T,Aw=new T;var Ew=new T,Tw=new T;new T;new T;var Cw=new T,Rw=new T;var Iw=new T,Pw=new T,Zl=class extends To{constructor(t,e,n){super(t,e,-n,n),this.ri=new T,this.rj=new T,this.t=new T}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=hy,o=uy,a=this.t;n.cross(a,s),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),f=this.computeGiMf();return-h*e-t*f}},hy=new T,uy=new T,$l=class r{constructor(t,e,n){n=Yl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};$l.idCounter=0;var Jl=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Jl.idCounter=0;var Lw=new T,Nw=new T,Fw=new T,Dw=new T,Uw=new T,Bw=new T,Ow=new T,zw=new T,Vw=new T,kw=new T,Gw=new T;var Hw=new T,Ww=new T;new T;new T;new T;var qw=new T,Xw=new T,Yw=new T;new fi;new T;var jw=new T,Zw=new T,$w=[new T(1,0,0),new T(0,1,0),new T(0,0,1)],Jw=new T;var Kw=new T,Qw=new T,tA=new T;var eA=new T,nA=new T,iA=new T,sA=new T;var rA=new T,oA=new T,aA=new T;var ki=class extends kt{constructor(t){if(super({type:kt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new T);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var lA=new T,cA=new T;var hA=new T,uA=new T,dA=new T,fA=new T,pA=new T,mA=new T,gA=new T;var xA=new T;var vA=new T,_A=new T,yA=new T,MA=new T,bA=new T,SA=new T,wA=new T,AA=new T,EA=new T;var TA=new T,CA=new si;var RA=new T,IA=new si,PA=new T,LA=new T,NA=new T,FA=new T,DA=new T,UA=new T,BA=new T,OA=new si,zA=new T,VA=new Le,kA=new si,Jh=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},Kh=class extends Jh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,h=t,f,u,p,m,y,g;if(a!==0)for(let S=0;S!==c;S++)l[S].updateSolveMassProperties();let x=fy,_=py,I=dy;x.length=a,_.length=a,I.length=a;for(let S=0;S!==a;S++){let R=o[S];I[S]=0,_[S]=R.computeB(h),x[S]=1/R.computeC()}if(a!==0){for(let A=0;A!==c;A++){let v=l[A],C=v.vlambda,d=v.wlambda;C.set(0,0,0),d.set(0,0,0)}for(n=0;n!==i;n++){m=0;for(let A=0;A!==a;A++){let v=o[A];f=_[A],u=x[A],g=I[A],y=v.computeGWlambda(),p=u*(f-y-v.eps*g),g+p<v.minForce?p=v.minForce-g:g+p>v.maxForce&&(p=v.maxForce-g),I[A]+=p,m+=p>0?p:-p,v.addToWlambda(p)}if(m*m<s)break}for(let A=0;A!==c;A++){let v=l[A],C=v.velocity,d=v.angularVelocity;v.vlambda.vmul(v.linearFactor,v.vlambda),C.vadd(v.vlambda,C),v.wlambda.vmul(v.angularFactor,v.wlambda),d.vadd(v.wlambda,d)}let S=o.length,R=1/h;for(;S--;)o[S].multiplier=I[S]*R}return n}},dy=[],fy=[],py=[];var GA=Xt.STATIC;var Qh=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},tu=class extends Qh{constructor(){super(...arguments),this.type=T}constructObject(){return new T}},$e={sphereSphere:kt.types.SPHERE,spherePlane:kt.types.SPHERE|kt.types.PLANE,boxBox:kt.types.BOX|kt.types.BOX,sphereBox:kt.types.SPHERE|kt.types.BOX,planeBox:kt.types.PLANE|kt.types.BOX,convexConvex:kt.types.CONVEXPOLYHEDRON,sphereConvex:kt.types.SPHERE|kt.types.CONVEXPOLYHEDRON,planeConvex:kt.types.PLANE|kt.types.CONVEXPOLYHEDRON,boxConvex:kt.types.BOX|kt.types.CONVEXPOLYHEDRON,sphereHeightfield:kt.types.SPHERE|kt.types.HEIGHTFIELD,boxHeightfield:kt.types.BOX|kt.types.HEIGHTFIELD,convexHeightfield:kt.types.CONVEXPOLYHEDRON|kt.types.HEIGHTFIELD,sphereParticle:kt.types.PARTICLE|kt.types.SPHERE,planeParticle:kt.types.PLANE|kt.types.PARTICLE,boxParticle:kt.types.BOX|kt.types.PARTICLE,convexParticle:kt.types.PARTICLE|kt.types.CONVEXPOLYHEDRON,cylinderCylinder:kt.types.CYLINDER,sphereCylinder:kt.types.SPHERE|kt.types.CYLINDER,planeCylinder:kt.types.PLANE|kt.types.CYLINDER,boxCylinder:kt.types.BOX|kt.types.CYLINDER,convexCylinder:kt.types.CONVEXPOLYHEDRON|kt.types.CYLINDER,heightfieldCylinder:kt.types.HEIGHTFIELD|kt.types.CYLINDER,particleCylinder:kt.types.PARTICLE|kt.types.CYLINDER,sphereTrimesh:kt.types.SPHERE|kt.types.TRIMESH,planeTrimesh:kt.types.PLANE|kt.types.TRIMESH},eu=class{get[$e.sphereSphere](){return this.sphereSphere}get[$e.spherePlane](){return this.spherePlane}get[$e.boxBox](){return this.boxBox}get[$e.sphereBox](){return this.sphereBox}get[$e.planeBox](){return this.planeBox}get[$e.convexConvex](){return this.convexConvex}get[$e.sphereConvex](){return this.sphereConvex}get[$e.planeConvex](){return this.planeConvex}get[$e.boxConvex](){return this.boxConvex}get[$e.sphereHeightfield](){return this.sphereHeightfield}get[$e.boxHeightfield](){return this.boxHeightfield}get[$e.convexHeightfield](){return this.convexHeightfield}get[$e.sphereParticle](){return this.sphereParticle}get[$e.planeParticle](){return this.planeParticle}get[$e.boxParticle](){return this.boxParticle}get[$e.convexParticle](){return this.convexParticle}get[$e.cylinderCylinder](){return this.convexConvex}get[$e.sphereCylinder](){return this.sphereConvex}get[$e.planeCylinder](){return this.planeConvex}get[$e.boxCylinder](){return this.boxConvex}get[$e.convexCylinder](){return this.convexConvex}get[$e.heightfieldCylinder](){return this.heightfieldCylinder}get[$e.particleCylinder](){return this.particleCylinder}get[$e.sphereTrimesh](){return this.sphereTrimesh}get[$e.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new tu,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new $h(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,h=i.material||e.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=s.material||n.material,f=o.material||i.material;if(h&&f&&h.friction>=0&&f.friction>=0&&(c=h.friction*f.friction),c>0){let u=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+i.invMass;p>0&&(p=1/p);let m=this.frictionEquationPool,y=m.length?m.pop():new Zl(n,i,u*p),g=m.length?m.pop():new Zl(n,i,u*p);return y.bi=g.bi=n,y.bj=g.bj=i,y.minForce=g.minForce=-u*p,y.maxForce=g.maxForce=u*p,y.ri.copy(t.ri),y.rj.copy(t.rj),g.ri.copy(t.ri),g.rj.copy(t.rj),t.ni.tangents(y.t,g.t),y.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),y.enabled=g.enabled=t.enabled,e.push(y,g),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Hs.setZero(),Cr.setZero(),Rr.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Hs.vadd(e.ni,Hs),Cr.vadd(e.ri,Cr),Rr.vadd(e.rj,Rr)):(Hs.vsub(e.ni,Hs),Cr.vadd(e.rj,Cr),Rr.vadd(e.ri,Rr));let o=1/t;Cr.scale(o,n.ri),Rr.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Hs.normalize(),Hs.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=xy,c=vy,h=my,f=gy;for(let u=0,p=t.length;u!==p;u++){let m=t[u],y=e[u],g=null;m.material&&y.material&&(g=n.getContactMaterial(m.material,y.material)||null);let x=m.type&Xt.KINEMATIC&&y.type&Xt.STATIC||m.type&Xt.STATIC&&y.type&Xt.KINEMATIC||m.type&Xt.KINEMATIC&&y.type&Xt.KINEMATIC;for(let _=0;_<m.shapes.length;_++){m.quaternion.mult(m.shapeOrientations[_],l),m.quaternion.vmult(m.shapeOffsets[_],h),h.vadd(m.position,h);let I=m.shapes[_];for(let S=0;S<y.shapes.length;S++){y.quaternion.mult(y.shapeOrientations[S],c),y.quaternion.vmult(y.shapeOffsets[S],f),f.vadd(y.position,f);let R=y.shapes[S];if(!(I.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&I.collisionFilterGroup)||h.distanceTo(f)>I.boundingSphereRadius+R.boundingSphereRadius)continue;let A=null;I.material&&R.material&&(A=n.getContactMaterial(I.material,R.material)||null),this.currentContactMaterial=A||g||n.defaultContactMaterial;let v=I.type|R.type,C=this[v];if(C){let d=!1;I.type<R.type?d=C.call(this,I,R,h,f,l,c,m,y,I,R,x):d=C.call(this,R,I,f,h,c,l,y,m,I,R,x),d&&x&&(n.shapeOverlapKeeper.set(I.id,R.id),n.bodyOverlapKeeper.set(m.id,y.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,h,f){if(f)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(a,l,t,e,c,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(a.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(l.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,h,f){let u=this.createContactEquation(a,l,t,e,c,h);if(u.ni.set(0,0,1),o.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,kl),u.ni.scale(u.ni.dot(kl),Xf),kl.vsub(Xf,u.rj),-kl.dot(u.ni)<=t.radius){if(f)return!0;let p=u.ri,m=u.rj;p.vadd(n,p),p.vsub(a.position,p),m.vadd(i,m),m.vsub(l.position,m),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,f)}sphereBox(t,e,n,i,s,o,a,l,c,h,f){let u=this.v3pool,p=Wy;n.vsub(i,Gl),e.getSideNormals(p,o);let m=t.radius,y=!1,g=Xy,x=Yy,_=jy,I=null,S=0,R=0,A=0,v=null;for(let V=0,W=p.length;V!==W&&y===!1;V++){let st=ky;st.copy(p[V]);let Z=st.length();st.normalize();let lt=Gl.dot(st);if(lt<Z+m&&lt>0){let vt=Gy,mt=Hy;vt.copy(p[(V+1)%3]),mt.copy(p[(V+2)%3]);let Jt=vt.length(),ct=mt.length();vt.normalize(),mt.normalize();let Tt=Gl.dot(vt),Nt=Gl.dot(mt);if(Tt<Jt&&Tt>-Jt&&Nt<ct&&Nt>-ct){let Ut=Math.abs(lt-Z-m);if((v===null||Ut<v)&&(v=Ut,R=Tt,A=Nt,I=Z,g.copy(st),x.copy(vt),_.copy(mt),S++,f))return!0}}}if(S){y=!0;let V=this.createContactEquation(a,l,t,e,c,h);g.scale(-m,V.ri),V.ni.copy(g),V.ni.negate(V.ni),g.scale(I,g),x.scale(R,x),g.vadd(x,g),_.scale(A,_),g.vadd(_,V.rj),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),V.rj.vadd(i,V.rj),V.rj.vsub(l.position,V.rj),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}let C=u.get(),d=qy;for(let V=0;V!==2&&!y;V++)for(let W=0;W!==2&&!y;W++)for(let st=0;st!==2&&!y;st++)if(C.set(0,0,0),V?C.vadd(p[0],C):C.vsub(p[0],C),W?C.vadd(p[1],C):C.vsub(p[1],C),st?C.vadd(p[2],C):C.vsub(p[2],C),i.vadd(C,d),d.vsub(n,d),d.lengthSquared()<m*m){if(f)return!0;y=!0;let Z=this.createContactEquation(a,l,t,e,c,h);Z.ri.copy(d),Z.ri.normalize(),Z.ni.copy(Z.ri),Z.ri.scale(m,Z.ri),Z.rj.copy(C),Z.ri.vadd(n,Z.ri),Z.ri.vsub(a.position,Z.ri),Z.rj.vadd(i,Z.rj),Z.rj.vsub(l.position,Z.rj),this.result.push(Z),this.createFrictionEquationsFromContact(Z,this.frictionResult)}u.release(C),C=null;let D=u.get(),q=u.get(),J=u.get(),F=u.get(),U=u.get(),H=p.length;for(let V=0;V!==H&&!y;V++)for(let W=0;W!==H&&!y;W++)if(V%3!==W%3){p[W].cross(p[V],D),D.normalize(),p[V].vadd(p[W],q),J.copy(n),J.vsub(q,J),J.vsub(i,J);let st=J.dot(D);D.scale(st,F);let Z=0;for(;Z===V%3||Z===W%3;)Z++;U.copy(n),U.vsub(F,U),U.vsub(q,U),U.vsub(i,U);let lt=Math.abs(st),vt=U.length();if(lt<p[Z].length()&&vt<m){if(f)return!0;y=!0;let mt=this.createContactEquation(a,l,t,e,c,h);q.vadd(F,mt.rj),mt.rj.copy(mt.rj),U.negate(mt.ni),mt.ni.normalize(),mt.ri.copy(mt.rj),mt.ri.vadd(i,mt.ri),mt.ri.vsub(n,mt.ri),mt.ri.normalize(),mt.ri.scale(m,mt.ri),mt.ri.vadd(n,mt.ri),mt.ri.vsub(a.position,mt.ri),mt.rj.vadd(i,mt.rj),mt.rj.vsub(l.position,mt.rj),this.result.push(mt),this.createFrictionEquationsFromContact(mt,this.frictionResult)}}u.release(D,q,J,F,U)}planeBox(t,e,n,i,s,o,a,l,c,h,f){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,f)}convexConvex(t,e,n,i,s,o,a,l,c,h,f,u,p){let m=cM;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,m,u,p)){let y=[],g=hM;t.clipAgainstHull(n,s,e,i,o,m,-100,100,y);let x=0;for(let _=0;_!==y.length;_++){if(f)return!0;let I=this.createContactEquation(a,l,t,e,c,h),S=I.ri,R=I.rj;m.negate(I.ni),y[_].normal.negate(g),g.scale(y[_].depth,g),y[_].point.vadd(g,S),R.copy(y[_].point),S.vsub(n,S),R.vsub(i,R),S.vadd(n,S),S.vsub(a.position,S),R.vadd(i,R),R.vsub(l.position,R),this.result.push(I),x++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(I,this.frictionResult)}this.enableFrictionReduction&&x&&this.createFrictionFromAverage(x)}}sphereConvex(t,e,n,i,s,o,a,l,c,h,f){let u=this.v3pool;n.vsub(i,Zy);let p=e.faceNormals,m=e.faces,y=e.vertices,g=t.radius,x=!1;for(let _=0;_!==y.length;_++){let I=y[_],S=Qy;o.vmult(I,S),i.vadd(S,S);let R=Ky;if(S.vsub(n,R),R.lengthSquared()<g*g){if(f)return!0;x=!0;let A=this.createContactEquation(a,l,t,e,c,h);A.ri.copy(R),A.ri.normalize(),A.ni.copy(A.ri),A.ri.scale(g,A.ri),S.vsub(i,A.rj),A.ri.vadd(n,A.ri),A.ri.vsub(a.position,A.ri),A.rj.vadd(i,A.rj),A.rj.vsub(l.position,A.rj),this.result.push(A),this.createFrictionEquationsFromContact(A,this.frictionResult);return}}for(let _=0,I=m.length;_!==I&&x===!1;_++){let S=p[_],R=m[_],A=tM;o.vmult(S,A);let v=eM;o.vmult(y[R[0]],v),v.vadd(i,v);let C=nM;A.scale(-g,C),n.vadd(C,C);let d=iM;C.vsub(v,d);let D=d.dot(A),q=sM;if(n.vsub(v,q),D<0&&q.dot(A)>0){let J=[];for(let F=0,U=R.length;F!==U;F++){let H=u.get();o.vmult(y[R[F]],H),i.vadd(H,H),J.push(H)}if(Vy(J,A,n)){if(f)return!0;x=!0;let F=this.createContactEquation(a,l,t,e,c,h);A.scale(-g,F.ri),A.negate(F.ni);let U=u.get();A.scale(-D,U);let H=u.get();A.scale(-g,H),n.vsub(i,F.rj),F.rj.vadd(H,F.rj),F.rj.vadd(U,F.rj),F.rj.vadd(i,F.rj),F.rj.vsub(l.position,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),u.release(U),u.release(H),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let V=0,W=J.length;V!==W;V++)u.release(J[V]);return}else for(let F=0;F!==R.length;F++){let U=u.get(),H=u.get();o.vmult(y[R[(F+1)%R.length]],U),o.vmult(y[R[(F+2)%R.length]],H),i.vadd(U,U),i.vadd(H,H);let V=$y;H.vsub(U,V);let W=Jy;V.unit(W);let st=u.get(),Z=u.get();n.vsub(U,Z);let lt=Z.dot(W);W.scale(lt,st),st.vadd(U,st);let vt=u.get();if(st.vsub(n,vt),lt>0&&lt*lt<V.lengthSquared()&&vt.lengthSquared()<g*g){if(f)return!0;let mt=this.createContactEquation(a,l,t,e,c,h);st.vsub(i,mt.rj),st.vsub(n,mt.ni),mt.ni.normalize(),mt.ni.scale(g,mt.ri),mt.rj.vadd(i,mt.rj),mt.rj.vsub(l.position,mt.rj),mt.ri.vadd(n,mt.ri),mt.ri.vsub(a.position,mt.ri),this.result.push(mt),this.createFrictionEquationsFromContact(mt,this.frictionResult);for(let Jt=0,ct=J.length;Jt!==ct;Jt++)u.release(J[Jt]);u.release(U),u.release(H),u.release(st),u.release(vt),u.release(Z);return}u.release(U),u.release(H),u.release(st),u.release(vt),u.release(Z)}for(let F=0,U=J.length;F!==U;F++)u.release(J[F])}}}planeConvex(t,e,n,i,s,o,a,l,c,h,f){let u=rM,p=oM;p.set(0,0,1),s.vmult(p,p);let m=0,y=aM;for(let g=0;g!==e.vertices.length;g++)if(u.copy(e.vertices[g]),o.vmult(u,u),i.vadd(u,u),u.vsub(n,y),p.dot(y)<=0){if(f)return!0;let _=this.createContactEquation(a,l,t,e,c,h),I=lM;p.scale(p.dot(y),I),u.vsub(I,I),I.vsub(n,_.ri),_.ni.copy(p),u.vsub(i,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(i,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}boxConvex(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,f)}sphereHeightfield(t,e,n,i,s,o,a,l,c,h,f){let u=e.data,p=t.radius,m=e.elementSize,y=bM,g=MM;Le.pointToLocalFrame(i,o,n,g);let x=Math.floor((g.x-p)/m)-1,_=Math.ceil((g.x+p)/m)+1,I=Math.floor((g.y-p)/m)-1,S=Math.ceil((g.y+p)/m)+1;if(_<0||S<0||x>u.length||I>u[0].length)return;x<0&&(x=0),_<0&&(_=0),I<0&&(I=0),S<0&&(S=0),x>=u.length&&(x=u.length-1),_>=u.length&&(_=u.length-1),S>=u[0].length&&(S=u[0].length-1),I>=u[0].length&&(I=u[0].length-1);let R=[];e.getRectMinMax(x,I,_,S,R);let A=R[0],v=R[1];if(g.z-p>v||g.z+p<A)return;let C=this.result;for(let d=x;d<_;d++)for(let D=I;D<S;D++){let q=C.length,J=!1;if(e.getConvexTrianglePillar(d,D,!1),Le.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(J=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,f)),f&&J||(e.getConvexTrianglePillar(d,D,!0),Le.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(J=this.sphereConvex(t,e.pillarConvex,n,y,s,o,a,l,t,e,f)),f&&J))return!0;if(C.length-q>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,f)}convexHeightfield(t,e,n,i,s,o,a,l,c,h,f){let u=e.data,p=e.elementSize,m=t.boundingSphereRadius,y=_M,g=yM,x=vM;Le.pointToLocalFrame(i,o,n,x);let _=Math.floor((x.x-m)/p)-1,I=Math.ceil((x.x+m)/p)+1,S=Math.floor((x.y-m)/p)-1,R=Math.ceil((x.y+m)/p)+1;if(I<0||R<0||_>u.length||S>u[0].length)return;_<0&&(_=0),I<0&&(I=0),S<0&&(S=0),R<0&&(R=0),_>=u.length&&(_=u.length-1),I>=u.length&&(I=u.length-1),R>=u[0].length&&(R=u[0].length-1),S>=u[0].length&&(S=u[0].length-1);let A=[];e.getRectMinMax(_,S,I,R,A);let v=A[0],C=A[1];if(!(x.z-m>C||x.z+m<v))for(let d=_;d<I;d++)for(let D=S;D<R;D++){let q=!1;if(e.getConvexTrianglePillar(d,D,!1),Le.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(q=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,f,g,null)),f&&q||(e.getConvexTrianglePillar(d,D,!0),Le.pointToWorldFrame(i,o,e.pillarOffset,y),n.distanceTo(y)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(q=this.convexConvex(t,e.pillarConvex,n,y,s,o,a,l,null,null,f,g,null)),f&&q))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,h,f){let u=pM;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(f)return!0;let m=this.createContactEquation(l,a,e,t,c,h);u.normalize(),m.rj.copy(u),m.rj.scale(t.radius,m.rj),m.ni.copy(u),m.ni.negate(m.ni),m.ri.set(0,0,0),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,h,f){let u=uM;u.set(0,0,1),a.quaternion.vmult(u,u);let p=dM;if(i.vsub(a.position,p),u.dot(p)<=0){if(f)return!0;let y=this.createContactEquation(l,a,e,t,c,h);y.ni.copy(u),y.ni.negate(y.ni),y.ri.set(0,0,0);let g=fM;u.scale(u.dot(i),g),i.vsub(g,g),y.rj.copy(g),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,h,f){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,f)}convexParticle(t,e,n,i,s,o,a,l,c,h,f){let u=-1,p=gM,m=xM,y=null,g=mM;if(g.copy(i),g.vsub(n,g),s.conjugate(Yf),Yf.vmult(g,g),t.pointIsInside(g)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let x=0,_=t.faces.length;x!==_;x++){let I=[t.worldVertices[t.faces[x][0]]],S=t.worldFaceNormals[x];i.vsub(I[0],jf);let R=-S.dot(jf);if(y===null||Math.abs(R)<Math.abs(y)){if(f)return!0;y=R,u=x,p.copy(S)}}if(u!==-1){let x=this.createContactEquation(l,a,e,t,c,h);p.scale(y,m),m.vadd(i,m),m.vsub(n,m),x.rj.copy(m),p.negate(x.ni),x.ri.set(0,0,0);let _=x.ri,I=x.rj;_.vadd(i,_),_.vsub(l.position,_),I.vadd(n,I),I.vsub(a.position,I),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,h,f){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,h,f)}particleCylinder(t,e,n,i,s,o,a,l,c,h,f){return this.convexParticle(e,t,i,n,o,s,l,a,c,h,f)}sphereTrimesh(t,e,n,i,s,o,a,l,c,h,f){let u=Ey,p=Ty,m=Cy,y=Ry,g=Iy,x=Py,_=Dy,I=Ay,S=Sy,R=Uy;Le.pointToLocalFrame(i,o,n,g);let A=t.radius;_.lowerBound.set(g.x-A,g.y-A,g.z-A),_.upperBound.set(g.x+A,g.y+A,g.z+A),e.getTrianglesInAABB(_,R);let v=wy,C=t.radius*t.radius;for(let F=0;F<R.length;F++)for(let U=0;U<3;U++)if(e.getVertex(e.indices[R[F]*3+U],v),v.vsub(g,S),S.lengthSquared()<=C){if(I.copy(v),Le.pointToWorldFrame(i,o,I,v),v.vsub(n,S),f)return!0;let H=this.createContactEquation(a,l,t,e,c,h);H.ni.copy(S),H.ni.normalize(),H.ri.copy(H.ni),H.ri.scale(t.radius,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),H.rj.copy(v),H.rj.vsub(l.position,H.rj),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}for(let F=0;F<R.length;F++)for(let U=0;U<3;U++){e.getVertex(e.indices[R[F]*3+U],u),e.getVertex(e.indices[R[F]*3+(U+1)%3],p),p.vsub(u,m),g.vsub(p,x);let H=x.dot(m);g.vsub(u,x);let V=x.dot(m);if(V>0&&H<0&&(g.vsub(u,x),y.copy(m),y.normalize(),V=x.dot(y),y.scale(V,x),x.vadd(u,x),x.distanceTo(g)<t.radius)){if(f)return!0;let st=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,st.ni),st.ni.normalize(),st.ni.scale(t.radius,st.ri),st.ri.vadd(n,st.ri),st.ri.vsub(a.position,st.ri),Le.pointToWorldFrame(i,o,x,x),x.vsub(l.position,st.rj),Le.vectorToWorldFrame(o,st.ni,st.ni),Le.vectorToWorldFrame(o,st.ri,st.ri),this.result.push(st),this.createFrictionEquationsFromContact(st,this.frictionResult)}}let d=Ly,D=Ny,q=Fy,J=by;for(let F=0,U=R.length;F!==U;F++){e.getTriangleVertices(R[F],d,D,q),e.getNormal(R[F],J),g.vsub(d,x);let H=x.dot(J);if(J.scale(H,x),g.vsub(x,x),H=x.distanceTo(g),fi.pointInTriangle(x,d,D,q)&&H<t.radius){if(f)return!0;let V=this.createContactEquation(a,l,t,e,c,h);x.vsub(g,V.ni),V.ni.normalize(),V.ni.scale(t.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),Le.pointToWorldFrame(i,o,x,x),x.vsub(l.position,V.rj),Le.vectorToWorldFrame(o,V.ni,V.ni),Le.vectorToWorldFrame(o,V.ri,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}R.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,h,f){let u=new T,p=_y;p.set(0,0,1),s.vmult(p,p);for(let m=0;m<e.vertices.length/3;m++){e.getVertex(m,u);let y=new T;y.copy(u),Le.pointToWorldFrame(i,o,y,u);let g=yy;if(u.vsub(n,g),p.dot(g)<=0){if(f)return!0;let _=this.createContactEquation(a,l,t,e,c,h);_.ni.copy(p);let I=My;p.scale(g.dot(p),I),u.vsub(I,I),_.ri.copy(I),_.ri.vsub(a.position,_.ri),_.rj.copy(u),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},Hs=new T,Cr=new T,Rr=new T,my=new T,gy=new T,xy=new Rn,vy=new Rn,_y=new T,yy=new T,My=new T,by=new T,Sy=new T;new T;var wy=new T,Ay=new T,Ey=new T,Ty=new T,Cy=new T,Ry=new T,Iy=new T,Py=new T,Ly=new T,Ny=new T,Fy=new T,Dy=new si,Uy=[],kl=new T,Xf=new T,By=new T,Oy=new T,zy=new T;function Vy(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=By;r[(s+1)%i].vsub(o,a);let l=Oy;a.cross(t,l);let c=zy;e.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Gl=new T,ky=new T,Gy=new T,Hy=new T,Wy=[new T,new T,new T,new T,new T,new T],qy=new T,Xy=new T,Yy=new T,jy=new T,Zy=new T,$y=new T,Jy=new T,Ky=new T,Qy=new T,tM=new T,eM=new T,nM=new T,iM=new T,sM=new T;new T;new T;var rM=new T,oM=new T,aM=new T,lM=new T,cM=new T,hM=new T,uM=new T,dM=new T,fM=new T,pM=new T,Yf=new Rn,mM=new T;new T;var gM=new T,jf=new T,xM=new T,vM=new T,_M=new T,yM=[0],MM=new T,bM=new T,Kl=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let l=0;l<s;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||Zf(t,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||Zf(e,h)}}};function Zf(r,t){r.push((t&4294901760)>>16,t&65535)}var qh=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,nu=class{constructor(){this.data={keys:[]}}get(t,e){let n=qh(t,e);return this.data[n]}set(t,e,n){let i=qh(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=qh(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Ql=class extends Wl{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new T,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new T,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new jh,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new Kh,this.constraints=[],this.narrowphase=new eu(this),this.collisionMatrix=new Hl,this.collisionMatrixPrevious=new Hl,this.bodyOverlapKeeper=new Kl,this.shapeOverlapKeeper=new Kl,this.contactmaterials=[],this.contactMaterialTable=new nu,this.defaultMaterial=new Jl("default"),this.defaultContactMaterial=new $l(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof Pr?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=fi.ALL,n.from=t,n.to=e,n.callback=i,Xh.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=fi.ANY,n.from=t,n.to=e,n.result=i,Xh.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=fi.CLOSEST,n.from=t,n.to=e,n.result=i,Xh.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof Xt&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=yn.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=yn.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(yn.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=TM,i=CM,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,f=Xt.DYNAMIC,u=-1/0,p=this.constraints,m=EM;l.length();let y=l.x,g=l.y,x=l.z,_=0;for(c&&(u=yn.now()),_=0;_!==s;_++){let F=o[_];if(F.type===f){let U=F.force,H=F.mass;U.x+=H*y,U.y+=H*g,U.z+=H*x}}for(let F=0,U=this.subsystems.length;F!==U;F++)this.subsystems[F].update();c&&(u=yn.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=yn.now()-u);let I=p.length;for(_=0;_!==I;_++){let F=p[_];if(!F.collideConnected)for(let U=n.length-1;U>=0;U-=1)(F.bodyA===n[U]&&F.bodyB===i[U]||F.bodyB===n[U]&&F.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(u=yn.now());let S=AM,R=e.length;for(_=0;_!==R;_++)S.push(e[_]);e.length=0;let A=this.frictionEquations.length;for(_=0;_!==A;_++)m.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,S,this.frictionEquations,m),c&&(h.narrowphase=yn.now()-u),c&&(u=yn.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);let v=e.length;for(let F=0;F!==v;F++){let U=e[F],H=U.bi,V=U.bj,W=U.si,st=U.sj,Z;if(H.material&&V.material?Z=this.getContactMaterial(H.material,V.material)||this.defaultContactMaterial:Z=this.defaultContactMaterial,Z.friction,H.material&&V.material&&(H.material.friction>=0&&V.material.friction>=0&&H.material.friction*V.material.friction,H.material.restitution>=0&&V.material.restitution>=0&&(U.restitution=H.material.restitution*V.material.restitution)),a.addEquation(U),H.allowSleep&&H.type===Xt.DYNAMIC&&H.sleepState===Xt.SLEEPING&&V.sleepState===Xt.AWAKE&&V.type!==Xt.STATIC){let lt=V.velocity.lengthSquared()+V.angularVelocity.lengthSquared(),vt=V.sleepSpeedLimit**2;lt>=vt*2&&(H.wakeUpAfterNarrowphase=!0)}if(V.allowSleep&&V.type===Xt.DYNAMIC&&V.sleepState===Xt.SLEEPING&&H.sleepState===Xt.AWAKE&&H.type!==Xt.STATIC){let lt=H.velocity.lengthSquared()+H.angularVelocity.lengthSquared(),vt=H.sleepSpeedLimit**2;lt>=vt*2&&(V.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(H,V,!0),this.collisionMatrixPrevious.get(H,V)||(wo.body=V,wo.contact=U,H.dispatchEvent(wo),wo.body=H,V.dispatchEvent(wo)),this.bodyOverlapKeeper.set(H.id,V.id),this.shapeOverlapKeeper.set(W.id,st.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=yn.now()-u,u=yn.now()),_=0;_!==s;_++){let F=o[_];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(I=p.length,_=0;_!==I;_++){let F=p[_];F.update();for(let U=0,H=F.equations.length;U!==H;U++){let V=F.equations[U];a.addEquation(V)}}a.solve(t,this),c&&(h.solve=yn.now()-u),a.removeAllEquations();let C=Math.pow;for(_=0;_!==s;_++){let F=o[_];if(F.type&f){let U=C(1-F.linearDamping,t),H=F.velocity;H.scale(U,H);let V=F.angularVelocity;if(V){let W=C(1-F.angularDamping,t);V.scale(W,V)}}}this.dispatchEvent(wM),c&&(u=yn.now());let D=this.stepnumber%(this.quatNormalizeSkip+1)===0,q=this.quatNormalizeFast;for(_=0;_!==s;_++)o[_].integrate(t,D,q);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=yn.now()-u),this.stepnumber+=1,this.dispatchEvent(SM);let J=!0;if(this.allowSleep)for(J=!1,_=0;_!==s;_++){let F=o[_];F.sleepTick(this.time),F.sleepState!==Xt.SLEEPING&&(J=!0)}this.hasActiveBodies=J}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(es,ns),t){for(let s=0,o=es.length;s<o;s+=2)Ao.bodyA=this.getBodyById(es[s]),Ao.bodyB=this.getBodyById(es[s+1]),this.dispatchEvent(Ao);Ao.bodyA=Ao.bodyB=null}if(e){for(let s=0,o=ns.length;s<o;s+=2)Eo.bodyA=this.getBodyById(ns[s]),Eo.bodyB=this.getBodyById(ns[s+1]),this.dispatchEvent(Eo);Eo.bodyA=Eo.bodyB=null}es.length=ns.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(es,ns),n){for(let s=0,o=es.length;s<o;s+=2){let a=this.getShapeById(es[s]),l=this.getShapeById(es[s+1]);is.shapeA=a,is.shapeB=l,a&&(is.bodyA=a.body),l&&(is.bodyB=l.body),this.dispatchEvent(is)}is.bodyA=is.bodyB=is.shapeA=is.shapeB=null}if(i){for(let s=0,o=ns.length;s<o;s+=2){let a=this.getShapeById(ns[s]),l=this.getShapeById(ns[s+1]);ss.shapeA=a,ss.shapeB=l,a&&(ss.bodyA=a.body),l&&(ss.bodyB=l.body),this.dispatchEvent(ss)}ss.bodyA=ss.bodyB=ss.shapeA=ss.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new si;var Xh=new fi,yn=globalThis.performance||{};if(!yn.now){let r=Date.now();yn.timing&&yn.timing.navigationStart&&(r=yn.timing.navigationStart),yn.now=()=>Date.now()-r}new T;var SM={type:"postStep"},wM={type:"preStep"},wo={type:Xt.COLLIDE_EVENT_NAME,body:null,contact:null},AM=[],EM=[],TM=[],CM=[],es=[],ns=[],Ao={type:"beginContact",bodyA:null,bodyB:null},Eo={type:"endContact",bodyA:null,bodyB:null},is={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ss={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var rs=new URL("modelo/",import.meta.url).href,jn=(r,t,e)=>new $(r,e,-t),ws=jn(0,-4.35,1.62),RM=jn(0,1.5,1.3),ou=2.45,Gi=2.75,qs=[-1.13,-.28,.03],Lr=[1.16,-.34,-.045],os=matchMedia("(prefers-reduced-motion:reduce)").matches,tc=r=>r*r*(3-2*r),Yn=(r,t,e)=>Math.min(e,Math.max(t,r)),IM="#15110f",ip=.86,En=.2,PM={g:2.2,m:.5,p:.1},au={g:.47,m:.28,p:.127},LM=[{x:-.165,y:.672,r:.06},{x:.1562,y:.6791,r:.0625}],Dn={p:jn(0,1.62,.182),h:1.42},sp=jn(.8,.5,-.36).normalize(),NM=[7.5,5.2,3.15],rp=[[jn(-1.05,-.35,2.2),4.8],[jn(1.12,-.45,2.28),4.8],[jn(-1.24,.3,1.24),1.6]],lu=[[0,[.05,.07,.14],[0,0,0],1.5],[5.2,[.05,.07,.14],[0,0,0],1.5],[6.4,[.3,.36,.55],[.12,.05,.03],1.05],[7.6,[.8,.88,1.05],[.55,.5,.5],.6],[10,[1.35,1.35,1.38],[.8,.95,1.25],.4],[14,[1.3,1.3,1.3],[.95,1.05,1.25],.5],[16.4,[1,1,1],[1,1,1],1],[17.8,[.62,.55,.66],[.9,.55,.32],1.15],[18.8,[.2,.22,.44],[.1,.03,.012],1.35],[20,[.05,.07,.14],[0,0,0],1.5],[24,[.05,.07,.14],[0,0,0],1.5]];function op(r){let t=r.getHours()+r.getMinutes()/60,e=lu.findIndex(l=>l[0]>t),[n,i]=[lu[e-1],lu[e]],s=(t-n[0])/(i[0]-n[0]),o=(l,c)=>l+(c-l)*s,a=o(n[3],i[3]);return{cielo:n[1].map((l,c)=>o(l,i[1][c])),sol:n[2].map((l,c)=>o(l,i[2][c])),lampara:[a,a,a]}}var Co=`uniform sampler2D color;
  vec3 corte(vec3 p, float b){ return texture2D(color, vec2((b * 32. + p.r * 31. + .5) / 1024., (p.g * 31. + .5) / 32.)).rgb; }
  vec3 tono(vec3 x){ vec3 p = clamp((log2(max(x, 0.) + 1. / 1024.) + 10.) / 16., 0., 1.); float b = p.b * 31., i = min(floor(b), 30.); return mix(corte(p, i), corte(p, i + 1.), b - i); }`,cu=`uniform sampler2D fija, viva; uniform mat4 aSol; uniform vec2 paso;
  float tapa(sampler2D m, vec3 s, float e){ float r = 0.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) r += step(s.z - e, texture2D(m, s.xy + vec2(i, j) * paso * 1.3).r); return r / 9.; }`,FM="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",DM="uniform mat4 vista; varying vec4 q; varying vec3 w; varying vec2 v; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; v = uv; q = vista * p; gl_Position = projectionMatrix * viewMatrix * p; }",UM=`varying vec4 q; varying vec3 w; varying vec2 v; uniform sampler2D base, sol, mascara, mapa, tabla, tablaSol; uniform vec4 recorte; uniform vec3 tinte; uniform float escala, conSol; ${Co} ${cu}
  void main(){
    vec2 u = (q.xy / q.w * .5 + .5 - recorte.xy) / recorte.zw;
    #ifdef MASCARA
      if (texture2D(mascara, u).r < .5) discard;
    #endif
    vec3 x = texture2D(base, u).rgb, xs = texture2D(sol, u).rgb;
    #ifdef MESAS
      // Las mesas se hornearon desde arriba: vistas desde la entrada, lo que tienen encima quedaba impreso en la madera.
      bool der = w.x > 0.; vec3 c = der ? vec3(${Lr.join(", ")}) : vec3(${qs.join(", ")}); vec2 d = vec2(w.x, -w.z) - c.xy;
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
  }`,BM=`attribute vec4 rr, gg, bb; varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto;
  void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec4 p = m * vec4(position, 1.); w = p.xyz; n = normalize(mat3(m) * normal); v = uv; r4 = rr; g4 = gg; b4 = bb; alto = position.y + ${En.toFixed(2)}; gl_Position = projectionMatrix * viewMatrix * p; }`,OM=`varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto; uniform sampler2D mapa, ambiente; uniform vec3 aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], rango, conSol; ${Co} ${cu}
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
  }`,zM=`void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.); }`;async function jA(r,{alTocar:t,alPintar:e,alAcercar:n,alDesordenar:i,alAvanzar:s}){let o=document.createElement("canvas"),a=document.createElement("div");o.setAttribute("aria-hidden","true"),a.className="letreros";let l=new Nl({canvas:o,antialias:!0,powerPreference:"high-performance"});l.toneMapping=di,l.autoClear=!0,l.setClearColor("#0d0d0e");let c=new fs,h=new zn(62,1,.05,30),f=new ao,u=new ro,p=0,m=null,y=1,g=1,x=!0,_=null,I=!1,S={x:0,y:0,tx:0,ty:0},R=async M=>{let b=await fetch(rs+M);if(!b.ok)throw new Error("No est\xE1 "+M);return b},[A,v,C]=await Promise.all([R("taller.json").then(M=>M.json()),R("formas.bin").then(M=>M.arrayBuffer()),u.loadAsync(rs+"tono.png")]);C.generateMipmaps=!1,C.minFilter=C.magFilter=pn;let d=new Uint32Array(v,0,1)[0],D=JSON.parse(new TextDecoder().decode(new Uint8Array(v,4,d))),q={u2:Uint16Array,u4:Uint32Array,f4:Float32Array},J=([M,b,N])=>new q[N](v,4+d+M,b);function F(M){let b=D[M],N=new Qn,G=J(b.p);if(b.s){let K=new Float32Array(G.length);for(let gt=0;gt<G.length;gt++)K[gt]=G[gt]/65535*b.s[gt%3]+b.a[gt%3];N.setAttribute("position",new fn(K,3))}else{let K=new Float32Array(G);for(let gt=1;gt<K.length;gt+=3)K[gt]-=En;N.setAttribute("position",new fn(K,3)),N.setAttribute("normal",new fn(J(b.n),3)),N.setAttribute("uv",new fn(J(b.u),2))}return N.setIndex(new fn(J(b.i),1)),N}let U=M=>new xe().set(...M.flat()).multiply(new xe().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1)),H=U(A.entrada),V=U(A.cara),W=new $i(new Uint8Array([255,255,255,255]),1,1),st=new $i(new Uint8Array([0,0,0,255]),1,1);W.needsUpdate=st.needsUpdate=!0;let Z=2048,lt=new Bs(-4.2,4.2,4.2,-4.2,.1,16),vt=jn(0,.2,1.2);lt.position.copy(vt).addScaledVector(sp,-8),lt.lookAt(vt),lt.updateMatrixWorld(),lt.updateProjectionMatrix();let mt=new xe().multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),Jt=M=>{let b=new Nn(M,M,{depthTexture:new yi(M,M,ni),minFilter:ke,magFilter:ke});return b.depthTexture.minFilter=b.depthTexture.magFilter=ke,b},ct=Jt(Z),Tt=Jt(Z),Nt=new mn({vertexShader:zM,fragmentShader:"void main(){ gl_FragColor = vec4(1.); }",side:Cn}),Ut={color:{value:C},fija:{value:ct.depthTexture},viva:{value:Tt.depthTexture},aSol:{value:mt},paso:{value:new le(1/Z,1/Z)},conSol:{value:0}},St=new Xe(new qn(2,2),new mn({vertexShader:FM,depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},c:{value:null},ka:{value:new $},kb:{value:new $},kc:{value:new $},e:{value:1},raiz:{value:1/2.2}},fragmentShader:"varying vec2 v; uniform sampler2D a, b, c; uniform vec3 ka, kb, kc; uniform float e, raiz; vec3 l(sampler2D t){ return pow(texture2D(t, v).rgb, vec3(2.2)); } void main(){ gl_FragColor = vec4(pow(min((l(a) * ka + l(b) * kb + l(c) * kc) / e, 1.), vec3(raiz)), 1.); }"}));St.frustumCulled=!1;let Qt=new fs,ze=new Bs(-1,1,1,-1,0,1);Qt.add(St);let Lt=op(new Date),oe=Date.now(),Se=M=>Math.max(...Lt[M])>=.2,ie=()=>Math.max(...Lt.sol)>.02,Ge=async(M,b)=>{let N=!Se(b)&&M!=="papel"&&M!=="ambiente",G=gt=>u.loadAsync(`${rs}${M}-${b}${gt?"-s":""}.jpg`),K=await G(N).catch(()=>G(!N));return K.generateMipmaps=!1,K.minFilter=pn,K};function Ce(M,b,N,G=1/2.2){let K=St.material.uniforms;["a","b","c"].forEach((gt,_t)=>{K[gt].value=b[_t]?.[0]||st,K["k"+gt].value.set(...b[_t]?.[1]||[0,0,0])}),K.e.value=N,K.raiz.value=G,l.setRenderTarget(M),l.render(Qt,ze),l.setRenderTarget(null)}let Qe=5,ee={},Mn=(M,b,N={})=>new Nn(M,b,{depthBuffer:!1,minFilter:pn,magFilter:pn,...N});async function Ye(M){let b=A.capas[M].k,N=Ke=>Lt[Ke].map(un=>un*b[Ke]),G=ee[M],[K,gt,_t]=await Promise.all([Ge(M,"cielo"),Ge(M,"lampara"),ie()?Ge(M,"sol"):null]),Gt=Math.max(K.image.width,gt.image.width),Rt=Math.max(K.image.height,gt.image.height),se=G.mat.uniforms;G.base?.dispose(),G.sol?.dispose();let Ie=["mesas","capa4","papel"].includes(M)?{generateMipmaps:!0,minFilter:Mi,anisotropy:M==="mesas"?8:4}:{};G.base=Mn(Gt,Rt,Ie),Ce(G.base,[[K,N("cielo")],[gt,N("lampara")]],Qe),se.base.value=G.base.texture,_t?(G.sol=Mn(_t.image.width,_t.image.height,Ie),Ce(G.sol,[[_t,N("sol")]],Qe),se.sol.value=G.sol.texture):(G.sol=null,se.sol.value=st);for(let Ke of[K,gt,_t])Ke?.dispose()}let an=(M,b,N={},G={})=>new mn({vertexShader:DM,fragmentShader:UM,side:Cn,defines:G,uniforms:{...Ut,vista:{value:b},recorte:{value:new Te(...A.capas[M].r)},base:{value:st},sol:{value:st},escala:{value:Qe},tinte:{value:new $(1,1,1)},...N}}),gn=[],xn=0,j=8,Ae=()=>s(Math.min(1,++xn/j)),ve=[["capa0",H],["capa1",H],["capa2",H],["capa4",H],["cara",V]].map(async([M,b])=>{let N=M==="capa1"||M==="capa2",G=N&&await u.loadAsync(rs+M+"-m.png");ee[M]={mat:an(M,b,G?{mascara:{value:G}}:{},G?{MASCARA:1}:{})},await Ye(M);let K=new Xe(F(M==="cara"?"capa3":M),ee[M].mat);K.frustumCulled=!1,c.add(K),gn.push(K),Ae()});ee.papel={mat:an("papel",H,{},{MAPA:1})};let Ne=Mn(1024,512,{generateMipmaps:!0,minFilter:Mi,wrapS:dr}),Ct=12;async function He(){let[M,b,N]=await Promise.all(["cielo","lampara","sol"].map(K=>Ge("ambiente",K))),G=A.capas.ambiente.k;Ce(Ne,[[M,Lt.cielo.map(K=>K*G.cielo)],[b,Lt.lampara.map(K=>K*G.lampara)],[N,Lt.sol.map(K=>K*G.sol)]],Ct,.5);for(let K of[M,b,N])K.dispose()}ee.mesas={mat:an("mesas",H)},ve.push(Promise.all([Ye("mesas"),ve[3]]).then(()=>{let M=ee.capa4.mat.uniforms,b=new Xe(F("capa5"),an("capa4",H,{base:M.base,sol:M.sol,tabla:ee.mesas.mat.uniforms.base,tablaSol:ee.mesas.mat.uniforms.sol},{MESAS:1}));b.frustumCulled=!1,c.add(b),gn.push(b),Ae()})),await Promise.all([...ve,Ye("papel").then(Ae),He().then(Ae)]),Ut.conSol.value=ie()?1:0;let Yt=new fs;for(let M of gn){let b=new Xe(M.geometry,Nt);b.frustumCulled=!1,Yt.add(b)}l.setRenderTarget(ct),l.render(Yt,lt),l.setRenderTarget(Tt),l.clear(),l.setRenderTarget(null);let jt={g:F("dg"),m:F("dm"),p:F("dp")},L={...Ut,ambiente:{value:Ne.texture},rango:{value:Ct},aLuz:{value:sp.clone().negate()},kSol:{value:new $},kLam:{value:new $},focos:{value:rp.map(M=>M[0])},fuerza:{value:rp.map(M=>M[1])}},w=A.sondas.map(M=>({p:jn(...M.p),c:M.c})),Q=new Float32Array(12);function xt(M){let b=0;Q.fill(0);for(let N of w){let G=1/(N.p.distanceToSquared(M)+.06)**2;b+=G;for(let K of["cielo","sol","lampara"])for(let gt=0;gt<3;gt++)for(let _t=0;_t<4;_t++)Q[gt*4+_t]+=G*Lt[K][gt]*N.c[K][gt][_t]}for(let N=0;N<12;N++)Q[N]/=b;return Q}let ut=new Map,Mt="abcdefgh",Et=new Map,dt=(M,b)=>{let N=`d-${Mt[M%8]}-${b==="g"?"0":b==="m"?"2m":"2"}.jpg`;if(!Et.has(N)){let G=u.load(rs+N,()=>en());G.anisotropy=4,G.flipY=!0,Et.set(N,G)}return Et.get(N)};function ht(M,b,N){let G=M+b,K=ut.get(G);if(K&&K.malla.instanceMatrix.count>=N)return K;let gt=Math.max(8,Math.ceil(N*1.5)),_t=jt[M].clone(),Gt={};for(let Ie of["rr","gg","bb"])Gt[Ie]=new Fs(new Float32Array(gt*4),4),Gt[Ie].setUsage(wr),_t.setAttribute(Ie,Gt[Ie]);let Rt=new Ds(_t,K?.malla.material||new mn({vertexShader:BM,fragmentShader:OM,uniforms:{...L,mapa:{value:dt(b,M)}}}),gt);Rt.frustumCulled=!1,Rt.count=0,Rt.instanceMatrix.setUsage(wr);let se=new Ds(jt[M==="g"?"m":M],Nt,gt);return se.instanceMatrix=Rt.instanceMatrix,se.frustumCulled=!1,se.count=0,K&&(c.remove(K.malla),bt.remove(K.eco),K.malla.dispose()),K={malla:Rt,eco:se,at:Gt,lista:[]},c.add(Rt),bt.add(se),ut.set(G,K),K}let bt=new fs,Ft=(()=>{let M=document.createElement("canvas");M.width=M.height=64;let b=M.getContext("2d"),N=b.createRadialGradient(32,32,0,32,32,32);return N.addColorStop(0,"rgba(0,0,0,.8)"),N.addColorStop(.35,"rgba(0,0,0,.55)"),N.addColorStop(.7,"rgba(0,0,0,.16)"),N.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=N,b.fillRect(0,0,64,64),new vr(M)})(),z=null,at=new qn(1,1).rotateX(-Math.PI/2),pt=new Ql({gravity:new T(0,-9.8,0)});pt.broadphase=new Xl(pt),pt.allowSleep=!0,pt.solver.iterations=10,pt.defaultContactMaterial.friction=.5,pt.defaultContactMaterial.restitution=.18,pt.defaultContactMaterial.contactEquationStiffness=5e6;let P=new Xt({mass:0}),B=Lu(),O=(M,b,N,G,K,gt,_t=0)=>{B.agregar(M,N,-b,G,K,gt,_t),P.addShape(new Ir(new T(G/2,gt/2,K/2)),new T(M,N,-b),new Rn().setFromEuler(0,_t,0))};O(0,0,-.5,9,14,1),O(0,0,4.05,9,14,1),O(0,ou+.5,2,9,1,6),O(-Gi-.5,0,2,1,14,6),O(Gi+.5,0,2,1,14,6);let X=new Xt({mass:0});X.addShape(new Ir(new T(4.5,3,.5)),new T(0,2,3.5)),pt.addBody(X);for(let[M,b,N]of[qs,Lr]){O(M,b,.724,.92,2.05,.042,N);for(let G of[-1,1])O(M-Math.sin(N)*G*.82,b+G*.82,.35,.74,.06,.7,N)}O(.08,1.632,.09,1.62,1.14,.182);for(let M of[.12,.52,.92,1.36,1.8,2.2])O(1.47,2.25,M,1.04,.34,.03);O(1.47,2.3,.3,1,.28,.33),O(1.32,2.3,.7,.68,.28,.33),O(1.24,2.33,1.07,.54,.2,.27),O(1.72,2.33,1.51,.46,.2,.27),O(1.65,2.25,2.26,.42,.32,.1);for(let M of[.28,.58,.88,1.18,1.48,1.78,2.08])O(Gi-.155,.535,M,.3,2.97,.026),O(Gi-.31,.535,M+.02,.012,2.97,.03);for(let[M,b,N]of[[1.45,1.95,.293],[-.92,-.62,.893],[1.5,1.98,1.193],[1.38,1.95,1.793],[1.55,1.9,.593],[1.6,1.9,1.493]])O(Gi-.14,(M+b)/2,N+.12,.22,b-M,.24);O(Gi-.16,-.72,2.17,.2,.2,.17),O(-.99,2.05,.4,.5,.44,.82),O(-2.67,-.5,.5,.26,4.2,.1),O(.62,-1.05,.245,.3,.3,.49),O(-1.43,-.17,.83,.22,.28,.165),O(-1.42,-1,.775,.22,.28,.06),O(1.45,.07,.82,.22,.28,.15),O(1.11,-.36,.82,.5,.36,.15,.06),O(.85,-.83,.83,.15,.15,.17),O(-.9,-.7,.82,.09,.09,.15),O(-1.35,-.7,.8,.16,.22,.1),P.addShape(new ki(.44*Dn.h),new T(0,Dn.p.y+.56*Dn.h,Dn.p.z)),P.addShape(new ki(.3*Dn.h),new T(0,Dn.p.y+.3*Dn.h,Dn.p.z)),pt.addBody(P);let k=new Map,tt=[];function et(M,b){let N=new Xt({mass:PM[M]*(b/au[M])**3,linearDamping:.2,angularDamping:.5,sleepSpeedLimit:.2,sleepTimeLimit:.45});N.addShape(new ki(.425*b),new T(0,(.565-En)*b,0)),N.addShape(new ki(.32*b),new T(0,(.36-En)*b,0));for(let[G,K]of[[1,1],[1,-1],[-1,1],[-1,-1]])N.addShape(new ki(.05*b),new T(G*.13*b,(.05-En)*b,K*.13*b));return N}let rt=new T(0,1,0),ft=new T;pt.addEventListener("preStep",()=>{for(let M of tt){let b=M.b;b.sleepState!==Xt.SLEEPING&&(b.quaternion.vmult(rt,ft),ft.y<.985?(b.angularVelocity.x-=ft.z*.11,b.angularVelocity.z+=ft.x*.11,b.sleepState&&ft.y<.95&&(M.terco=(M.terco||0)+1)<600&&b.wakeUp(),b.velocity.lengthSquared()>.09&&(M.terco=0)):M.terco=0)}});let yt=new Xt({mass:.16,linearDamping:.3,angularDamping:.55,allowSleep:!1,type:Xt.KINEMATIC}),Vt={id:"espiritu",b:yt,h:Gs};yt.addShape(new ki(.085),new T(0,.085-Gs*.45,0)),yt.addShape(new ki(.065),new T(0,.225-Gs*.45,0)),yt.addEventListener("collide",M=>{let b=tt.find(Ke=>Ke.b===M.body);if(!b)return;let N=b.b.position,G=yt.position,K=G.x-N.x,gt=G.y-N.y,_t=G.z-N.z,Gt=Math.hypot(K,gt,_t)||1,Rt=b.b.velocity,se=yt.velocity,Ie=(Rt.x*K+Rt.y*gt+Rt.z*_t)/Gt;$n.golpe(b,Ie-(se.x*K+se.y*gt+se.z*_t)/Gt,Ie,K/Gt,_t/Gt)});let he={b:yt,soltar(M){yt.type=Xt.DYNAMIC,yt.fixedRotation=!M,yt.updateMassProperties()},tomar(){yt.type=Xt.KINEMATIC,yt.velocity.setZero(),yt.angularVelocity.setZero(),yt.quaternion.set(0,0,0,1)},seguir(M,b,N,G){let K=yt.position,gt=G?1/G:0;yt.velocity.set(Yn((M-K.x)*gt,-1,1),Yn((b-K.y)*gt,-1,1),Yn((N-K.z)*gt,-1,1)),K.set(M,b,N),yt.aabbNeedsUpdate=!0},tapa(M,b){yt.shapes[0].collisionFilterMask=M?-1:0,yt.shapes[1].collisionFilterMask=M&&b?-1:0}};function ne(M){M.b.velocity.setZero(),M.b.angularVelocity.setZero(),M.b.position.set(M.casa.x,M.casa.y+En*M.h+.001,M.casa.z),M.b.quaternion.setFromEuler(0,M.vuelta,0),M.b.sleep()}let Je=A.sitios,ue=(M,b,N,G=0)=>({p:jn(M,b,N),r:G}),bn=[ue(-1.155,.54,.745,.31),ue(1.216,.458,.745,-.345),ue(.2,-.02,0,-.12),ue(.62,-1.05,.491,-.2),ue(1.95,.95,0,-.6),ue(-2.15,-.55,0,.75),ue(1.95,-.2,0,-.7),ue(-2.1,-1.4,0,.8)],Ue=[ue(1.2,2.23,2.215,0),ue(2.555,1.75,2.093,-.9),ue(2.555,1.25,2.093,-.95),ue(2.555,.75,2.093,-1),ue(2.555,.25,2.093,-1.1),ue(-2.1,1.75,0,.4),ue(-1.75,-2,0,.6),ue(1.85,1.7,0,-.5)],re=41,de=(M,b)=>(re=re*16807%2147483647,M+(b-M)*re/2147483647),cn=([M,b,N],G,K)=>[M+G*Math.cos(N)-K*Math.sin(N),b+G*Math.sin(N)+K*Math.cos(N)],Re=qs,Wt=Lr,_e={piso:[[-.55,.62,.13],[-.36,.55,.11],[.62,-1.05,.24],[.2,-.02,.3],[-.22,-.75,.2],[-2.12,.95,.3],[-1.05,.95,.2],...[.54,-1.1].flatMap(M=>[-1.5,-1.3,-1.1,-.9,-.75].map(b=>[b,M,.1])),...[.48,-1.16].flatMap(M=>[.78,.95,1.15,1.35,1.54].map(b=>[b,M,.1])),[1.35,1.75,.2]],m1:[[-.3,.12,.19],[-.31,-.72,.19],[.27,.33,.08],[-.12,.38,.08],[.24,-.42,.1],[-.22,-.42,.17],[.31,.12,.1],[-.34,.62,.14],[.02,-.9,.08],[.02,-.68,.1],[0,.82,.29]],m2:[[-.2,.06,.21],[.1,.06,.21],[-.2,-.12,.2],[.1,-.12,.2],[-.29,-.5,.15],[.29,.42,.19],[-.33,.36,.08],[.27,-.72,.1],[0,-.72,.17],[.33,-.04,.12],[.02,.8,.29]]},ye=[],Un={piso:[],m1:[],m2:[]};function We(M,b,N,G,K,gt){for(let _t=0,Gt=0;_t<b*40&&Gt<b;_t++){let Rt=de(N,G),se=de(K,gt);if(_e[M].some(Wn=>Math.hypot(Rt-Wn[0],se-Wn[1])<Wn[2]+.055)||Un[M].some(Wn=>Math.hypot(Rt-Wn[0],se-Wn[1])<.142))continue;Un[M].push([Rt,se]),Gt++;let[Ie,Ke,un]=M==="piso"?[Rt,se,0]:[...cn(M==="m1"?Re:Wt,Rt,se),.746];ye.push(ue(Ie,Ke,un,Math.atan2(-Ie,Ke+4.35)*.75+de(-.45,.45)))}}let ri=M=>M.forEach(b=>ye.push(ue(...b)));We("piso",5,-.62,.72,-.7,1),We("m1",2,0,.38,-.9,.9),We("m2",2,-.38,.1,-.9,.9),ri([[-.42,1.18,.182,.3],[.42,1.12,.182,-.2],[-2.65,1.05,.55,.9]]),We("piso",7,-.7,.75,-1.35,1),We("m1",3,-.38,.38,-.92,.92),We("m2",3,-.38,.38,-.92,.92),ri([[-2.65,.5,.55,1.1],[1.1,2.17,1.815,.05],[1.3,2.17,1.815,-.25],[.6,1.62,.182,-.4]]),We("piso",14,-.75,.8,-1.7,1),We("m1",4,-.38,.38,-.92,.92),We("m2",4,-.38,.38,-.92,.92),ri([[-2.65,-.15,.55,1.2],[-.64,1.62,.182,.4],[1.5,2.17,1.815,-.5],[1.77,2.17,.535,-.4],[1.61,2.17,.935,-.1],[1.35,2.17,1.375,0],[-2.65,-.7,.55,1.2]]),We("piso",34,-1.6,1.75,-1.9,1),We("piso",26,-2.35,2.2,-2.1,1.5);let Xs=[[1.4,2.02,.293],[-.96,-.56,.893],[1.45,2.02,1.193],[1.33,2.02,1.793],[1.5,2.02,.593],[1.55,2.02,1.493]];for(let M of[2.53,2.665])for(let b of[1.193,.893,1.493,.593,1.793,.293])for(let N=-.86,G=0;N<1.98;N+=.149,G++)Xs.some(K=>K[2]===b&&N>K[0]-.05&&N<K[1]+.05)||ye.push(ue(M,N,b,-1.25+(G*37%9-4)*.06));We("piso",90,-2.4,2.35,-2.5,1.9);let as=[[-.61,1.3,.182,.35],[.73,1.3,.182,-.4],[1.81,2.23,1.815,-.4],[-1.05,.95,0,.4],[2.58,-.3,2.093,-1.1],[-1.05,-1.9,0,.4],[.95,-1.75,0,-.35],[1.35,1.75,0,-.2],[-1.6,1.2,0,.5],[2.05,.4,0,-.8],[-2.2,.1,0,.9],[2.05,-.75,0,-.8],[-2.2,-1.05,0,.9],[1.7,-1.75,0,-.6],[-1.7,-1.9,0,.6]].map(M=>ue(...M)),As="illumi.taller.sitios",oi=!1;function E(){try{let M=JSON.parse(localStorage.getItem(As))||{};for(let b in M){let N=M[b];(!Array.isArray(N)||N.length!==8||!N.every(Number.isFinite)||Math.abs(N[0])>3||N[1]<0||N[1]>3.2||Math.abs(N[2])>3.2)&&delete M[b]}return M}catch{return{}}}function Y(){oi=!1;let M={},b=N=>Math.round(N*1e4)/1e4;for(let N of tt)if(!N.seVa){let{p:G,q:K}=N.corrido||{p:N.b.position,q:N.b.quaternion};M[N.id]=[b(G.x),b(G.y),b(G.z),b(K.x),b(K.y),b(K.z),b(K.w),(N.terminado?1:0)+(N.b.sleepState===Xt.SLEEPING?0:2)]}try{localStorage.setItem(As,JSON.stringify(M))}catch{}}function ot(M,b){for(let N of k.values()){let G=N.b.position;if(Math.hypot(G.x-M.p.x,G.y-En*N.h-M.p.y,G.z-M.p.z)<(b+N.h)*.43)return!1}return!0}function nt(M,b=new Set([M])){for(let N of tt)!b.has(N)&&N.b.position.y-M.b.position.y>M.h*.35&&N.b.position.distanceTo(M.b.position)<(N.h+M.h)*.56&&(b.add(N),nt(N,b));return b}let it=[],wt=null;function zt(M){At(),M.corrido=null;let b=nt(M);for(let N of tt)!b.has(N)&&N.b.sleepState===Xt.SLEEPING?(N.b.type=Xt.KINEMATIC,it.push(N)):N!==M&&b.has(N)&&N.b.wakeUp()}function At(){for(let M of it)M.b.type=Xt.DYNAMIC,M.b.velocity.setZero(),M.b.angularVelocity.setZero();it=[],wt=null}let It=new Map,Ht=new Map;function Zt(M){if(M==null)return[];if(!Ht.has(M)){let b=bn[M].p;Ht.set(M,ye.filter(N=>N.p.distanceTo(b)<.95).sort((N,G)=>N.p.distanceTo(b)-G.p.distanceTo(b)))}return Ht.get(M)}function fe({grandes:M,hechos:b,viejo:N},G){let K=E(),gt=new Map,_t=new Set,Gt=(Dt,qt)=>{for(let we of Dt)if(!_t.has(we))return _t.add(we),we;return null},Rt=0,se=0,Ie=new Map;for(let Dt of M){let qt=Dt.terminado?se++:Rt++,we=(Dt.terminado?Ue:bn)[qt];we&&(Dt.terminado||Ie.set(Dt.id,qt),gt.set(Dt.id,{...Dt,tam:"g",h:Dt.terminado?.42:au.g,s:we,otros:Dt.terminado?Ue:bn}))}let Ke=0;for(let Dt of b){let qt=au[Dt.tam]*(.96+Dt.id.charCodeAt(Dt.id.length-1)%9/100),we=Zt(Ie.get(Dt.proyecto)),Ei=Dt.tam==="p"?Gt(we)||Gt(ye):Gt(as);if(!Ei){let Ts=ye[ye.length-1-Ke%100];Ei={p:Ts.p.clone().setY(.13*(1+Math.floor(Ke/100))),r:Ts.r},Ke++}gt.set(Dt.id,{...Dt,h:qt,s:Ei,otros:Dt.tam==="p"?[...we,...ye]:as})}for(let[Dt,qt]of k)!gt.has(Dt)&&!qt.seVa&&qe(qt);let un=[];for(let[Dt,qt]of gt){let we=k.get(Dt),Ei=we&&(we.tam!==qt.tam||!!we.terminado!=!!qt.terminado);Ei&&(qe(we),we=null),we||(we={id:Dt,tam:qt.tam,h:qt.h,b:et(qt.tam,qt.h),crece:1},qt.tam==="g"&&(we.ojos=Be()),un.push({d:we,q:qt,cambia:Ei})),we.kanji=qt.kanji||0,we.nombre=qt.nombre,we.titulo=qt.titulo,we.terminado=qt.terminado,we.ideal=qt.s,we.ojos&&Tn?.d!==we&&hu(we.ojos,qt.trazos||[])}let Wn=Dt=>{pt.addBody(Dt.b),k.set(Dt.id,Dt)};for(let Dt of un){let qt=!Dt.cambia&&K[Dt.d.id];!qt||!!(qt[7]&1)!=!!Dt.d.terminado||(Dt.listo=!0,Dt.d.casa=Dt.q.s.p,Dt.d.vuelta=Dt.q.s.r,Wn(Dt.d),ne(Dt.d),Dt.d.b.position.set(qt[0],qt[1],qt[2]),Dt.d.b.quaternion.set(qt[3],qt[4],qt[5],qt[6]),Dt.d.b.quaternion.normalize(),qt[7]&2&&Dt.d.b.wakeUp())}for(let{d:Dt,q:qt,cambia:we,listo:Ei}of un){if(Ei)continue;let Ts=ot(qt.s,Dt.h)?qt.s:qt.otros.find(pc=>ot(pc,Dt.h))||qt.s;Dt.casa=Ts.p,Dt.vuelta=Ts.r,Wn(Dt),ne(Dt),(Dt.id===G||we)&&!os&&(Dt.b.position.y+=.55,Dt.crece=we?1:.02,Dt.b.wakeUp(),Dt.b.angularVelocity.set(Math.random()*5-2.5,0,Math.random()*5-2.5))}Tn?.d!==wn&&hu(wn.ojos,N||[]),tt=[...k.values()];for(let[Dt,qt]of It)(!k.has(Dt)||k.get(Dt).terminado)&&(qt.remove(),It.delete(Dt));for(let Dt of tt)if(Dt.tam==="g"&&!Dt.terminado){let qt=It.get(Dt.id);qt||(qt=document.createElement("button"),qt.type="button",qt.append(document.createElement("span")),qt.onclick=()=>fc(k.get(Dt.id)),a.append(qt),It.set(Dt.id,qt)),qt.firstChild.textContent=Dt.nombre}Fe(),Gn(!0),rc||(rc=!0,$n.empezar(),pt.addBody(yt)),Bo(),un.length&&(oi=!0),en(),k.has(G)&&!m&&ae(k.get(G))}let Bt=null;function ae(M){if(M.tam==="g")return;let b=Math.atan2(M.casa.x-ws.x,ws.z-M.casa.z),N=Math.atan(Math.tan(h.fov*Math.PI/360)*h.aspect);S.tx=Math.abs(b)>N*.72?Yn((b-Math.sign(b)*N*.25)/lc,-1,1):0,S.ty=0,Bt?.b.remove();let G=document.createElement("span");G.className="recien",G.textContent=M.titulo,a.append(G),Bt={d:M,b:G},setTimeout(()=>{Bt?.b===G&&(Bt=null),G.remove()},5e3)}function qe(M){for(let b of nt(M))b!==M&&b.b.wakeUp();if(it.length&&At(),pt.removeBody(M.b),k.delete(M.id),tt=tt.filter(b=>b!==M),M.ojos)for(let b of M.ojos.ojos)c.remove(b.disco),b.t.dispose()}function Fe(){for(let b of ut.values())b.lista=[];let M=new Map;for(let b of tt){let N=b.tam+b.kanji;M.set(N,(M.get(N)||0)+1)}for(let[b,N]of M)ht(b[0],+b.slice(1),N).lista=[];for(let b of tt)b.g=ut.get(b.tam+b.kanji),b.n=b.g.lista.push(b)-1;for(let b of ut.values())b.malla.count=b.eco.count=b.lista.length;(!z||z.instanceMatrix.count<tt.length)&&(z&&c.remove(z),z=new Ds(at,new _i({map:Ft,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Math.max(40,tt.length*2)),z.frustumCulled=!1,z.renderOrder=1,c.add(z)),z.count=tt.length}let Ee=new xe,je=new $,Ot=new rn,Sn=new $,Me=new rn,Zn=new T,tn=new T,Nr={hit:null};function Ai(M,b,N){Zn.set(M,b,N),tn.set(M,b-3.2,N);let G=0,K=1/0;return pt.raycastAll(Zn,tn,{skipBackfaces:!0},gt=>{gt.body===P&&gt.distance<K&&(K=gt.distance,G=gt.hitPointWorld.y)}),G}function Gn(M){tt.forEach((b,N)=>{if(!M&&b.b.sleepState===Xt.SLEEPING&&b.puesto&&b.crece===1)return;b.puesto=b.b.sleepState===Xt.SLEEPING;let G=b.h*b.crece;je.copy(b.b.position),Ot.copy(b.b.quaternion),Ee.compose(je,Ot,Sn.setScalar(G)),b.g.malla.setMatrixAt(b.n,Ee),b.g.malla.instanceMatrix.needsUpdate=!0;let K=xt(je);b.g.at.rr.setXYZW(b.n,K[0],K[1],K[2],K[3]),b.g.at.gg.setXYZW(b.n,K[4],K[5],K[6],K[7]),b.g.at.bb.setXYZW(b.n,K[8],K[9],K[10],K[11]),b.g.at.rr.needsUpdate=b.g.at.gg.needsUpdate=b.g.at.bb.needsUpdate=!0;let gt=Ai(je.x,je.y,je.z),_t=Math.max(0,je.y-En*b.h-gt),Gt=b.h*b.crece*(.82+_t*1.4)*Math.max(0,1-_t*1.6);z.setMatrixAt(N,Ee.compose(je.setY(gt+.003),Me,Sn.set(Gt,1,Gt))),b.ojos&&nn(b.ojos,b.b.position,b.b.quaternion,G)}),z&&(z.instanceMatrix.needsUpdate=!0),Ut.conSol.value&&me()}function me(){l.setRenderTarget(Tt),l.clear(),l.render(bt,lt),l.setRenderTarget(null)}let ln=new Xe(jt.g,new _i({side:Cn}));ln.updateMatrixWorld();let Bn=LM.map(M=>{let b=(_t,Gt)=>(f.set(new $(M.x+_t,M.y+Gt-En,3),new $(0,0,-1)),f.intersectObject(ln)[0]?.point.clone()||new $(M.x+_t,M.y+Gt-En,.4)),N=M.r*.9,G=b(-N,-N/2),K=b(N,-N/2).sub(G).cross(b(0,N).sub(G)).normalize();return{p:b(0,0).addScaledVector(K,.006),q:new rn().setFromUnitVectors(new $(0,0,1),K),r:M.r}});function Be(){return{trazos:[],ojos:Bn.map(M=>{let b=document.createElement("canvas");b.width=b.height=192;let N=new vr(b);N.colorSpace=On;let G=new Xe(new io(M.r,36),new _i({map:N,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return G.renderOrder=2,G.visible=!1,c.add(G),{hoja:b,t:N,disco:G}})}}function nn(M,b,N,G){M.ojos.forEach((K,gt)=>{K.disco.position.copy(Bn[gt].p).multiplyScalar(G).applyQuaternion(N).add(b),K.disco.quaternion.copy(N).multiply(Bn[gt].q),K.disco.scale.setScalar(G),K.disco.updateMatrixWorld()})}let wn={id:"daruma",tam:"g",h:Dn.h,ojos:Be(),b:{position:Dn.p.clone().setY(Dn.p.y+En*Dn.h),quaternion:new rn},vuelta:0,fijo:!0};nn(wn.ojos,wn.b.position,wn.b.quaternion,Dn.h);function ls(M,b,N=1){let{hoja:G,t:K,disco:gt}=M.ojos[b],_t=G.getContext("2d"),Gt=M.trazos.filter(Rt=>Rt.ojo===b);_t.setTransform(1,0,0,1,0,0),_t.clearRect(0,0,192,192),_t.translate(96,96),_t.scale(96,96),_t.save(),_t.beginPath(),_t.arc(0,0,ip+.02,0,7),_t.clip(),_t.fillStyle=_t.strokeStyle=IM,_t.lineCap=_t.lineJoin="round",Gt.forEach((Rt,se)=>{let Ie=se===Gt.length-1?N:1;if(_t.beginPath(),Rt.puntos.length<2){for(let Ke=0;Ke<=48;Ke++){let un=Ke/48*Math.PI*2,Wn=Ie*(ip-.03+.013*Math.sin(un*3+1)+.009*Math.sin(un*7));_t.lineTo(Math.cos(un)*Wn,Math.sin(un)*Wn)}_t.fill()}else _t.lineWidth=.36,Rt.puntos.forEach(([Ke,un])=>_t.lineTo(Ke/100,un/100)),_t.stroke()}),_t.restore(),K.needsUpdate=!0,gt.visible=Gt.length>0,en()}function hu(M,b){JSON.stringify(b)!==JSON.stringify(M.trazos)&&(M.trazos=structuredClone(b),M.ojos.forEach((N,G)=>ls(M,G)))}function ap(M,b){if(os)return ls(M,b);let N=performance.now(),G=()=>{let K=Math.min(1,(performance.now()-N)/450);ls(M,b,.15+.85*(1-(1-K)**3)),K<1&&requestAnimationFrame(G)};G()}let Ys=new Map,uu=new $i(new Uint8Array([214,198,158,255]),1,1);uu.needsUpdate=!0;let lp=[...Je.afiches.map((M,b)=>({...M,n:b})),{n:24,f:"p_atkins.jpg",w:.5,z:2.88,y:1.35,muro:1},{n:25,f:"q_senal.jpg",w:.6,z:2.86,y:.55,muro:1},{n:26,f:"q_ventana.jpg",w:.5,z:2.88,y:-.25,muro:1}],ec=(M,b=1)=>{let N=an("papel",H,{},{MAPA:1});return N.uniforms={...ee.papel.mat.uniforms,mapa:{value:M},tinte:{value:new $(b,b,b)}},N},cp=ec(uu),hp=ec(W,.012),up=new _i({map:Ft,transparent:!0,depthWrite:!1,opacity:.5});async function dp(M){for(let b of lp){let N=M.get(b.n),G=N?.vacio?"vacio":N?.src||b.f,K=Ys.get(b.n);if(K?.clave===G)continue;if(K){c.remove(K.grupo);for(let _t of K.grupo.children)_t.geometry.dispose();K.t?.dispose()}let gt={clave:G,grupo:new hi,a:b,cuando:N?.src?N.cuando||"0":""};if(Ys.set(b.n,gt),G==="vacio"){gt.w=b.w,gt.h=b.w*1.3,du(),en();continue}u.loadAsync(N?.src||new URL("afiches/"+b.f,import.meta.url).href).then(_t=>{if(Ys.get(b.n)!==gt)return _t.dispose();let Gt=_t.image.naturalHeight/_t.image.naturalWidth,Rt=b.w*b.w*(N?1.35:Gt),se=N?Math.sqrt(Rt/Gt):b.w,Ie=se*Gt,Ke=b.marco&&!N;gt.t=_t,_t.anisotropy=4,gt.w=se,gt.h=Ie,gt.grueso=Ke?.026:fp;let un=(Dt,qt,we,Ei,Ts,pc=0)=>{let Oo=new Xe(Dt,qt);return Oo.position.set(we,Ei,Ts),Oo.rotation.z=pc,gt.grupo.add(Oo),Oo},Wn=un(new qn(se*1.16,Ie*1.12),up,.012,-.018,.001);if(Wn.renderOrder=0,Ke&&un(new Ji(se+.05,Ie+.05,.02),hp,0,0,.012),un(new qn(se,Ie),ec(_t),0,0,Ke?.0235:.0025),!Ke)for(let[Dt,qt]of[[-1,1],[1,1],[-1,-1],[1,-1]])(qt>0||(b.n*7+Dt)%5>1)&&un(new qn(.056,.02),cp,Dt*(se/2-.012),qt*(Ie/2-.008),.0037,-Dt*qt*(.55+b.n*13%7*.08));du(),c.add(gt.grupo),en()}).catch(()=>{})}}let fp=.005;function du(){let M=[];for(let b of[...Ys.values()].filter(N=>N.w).sort((N,G)=>(N.cuando?1:0)-(G.cuando?1:0)||(N.cuando<G.cuando?-1:N.cuando>G.cuando?1:0)||(G.a.y||0)*!G.a.muro-(N.a.y||0)*!N.a.muro||N.a.n-G.a.n)){let N=b.a,G=Math.abs(Math.sin(N.r||0)),K=Math.cos(N.r||0),gt=(b.w*K+b.h*G)/2+.03,_t=(b.h*K+b.w*G)/2+.03,Gt=N.muro?N.y:N.x,Rt=0;if(b.clave!=="vacio"){for(let se of M)!se.muro==!N.muro&&Math.abs(se.x-Gt)<se.an+gt&&Math.abs(se.z-N.z)<se.al+_t&&(Rt=Math.max(Rt,se.sale+se.grueso));M.push({muro:N.muro,x:Gt,z:N.z,an:gt,al:_t,sale:Rt,grueso:b.grueso})}pp(b,Rt)}}function pp(M,b){let N=M.a,G=.004+b;M.p=N.muro?jn(Gi-G,N.y,N.z):jn(N.x,ou-G,N.z),M.q=new rn().setFromEuler(new ui(0,N.muro?-Math.PI/2:0,-(N.r||0),"YXZ")),M.grupo.position.copy(M.p),M.grupo.quaternion.copy(M.q)}let mp={cielo:[.4089,.5839,.4384],sol:[.6534,.7216,.5954],luces:[.1817,3.146,1.1823]},fu=2.4,pu=[null,null,null],mu=await u.loadAsync(rs+"afuera-m.webp");mu.anisotropy=4;let gu=()=>Yn((.62-Lt.cielo[0])/.5,0,1);async function xu(){let M=gu();await Promise.all(pu.map(async(b,N)=>{let[G,K,gt]=await Promise.all([u.loadAsync(`${rs}afuera-cielo${N}.webp`),ie()?u.loadAsync(`${rs}afuera-sol${N}.webp`):null,M>0?u.loadAsync(`${rs}afuera-luces${N}.webp`):null]),_t=Mn(G.image.width,G.image.height,{generateMipmaps:!0,minFilter:Mi,anisotropy:4}),Gt=(Rt,se)=>Rt.map(Ie=>Ie*mp[se][N]);Ce(_t,[[G,Gt(Lt.cielo.map(Rt=>Rt*.58),"cielo")],K&&[K,Gt(Lt.sol,"sol").map(Rt=>Rt*2.1)],gt&&[gt,Gt([.85*M,.85*M,.85*M],"luces")]].map(Rt=>Rt||void 0),fu);for(let Rt of[G,K,gt])Rt?.dispose();b?.dispose(),pu[N]=_t,Dr.material.uniforms["f"+N].value=_t.texture}))}let Fr=[33.5,5].map(M=>M*Math.PI/180),nc=new $(-Math.sin(Fr[0])*Math.cos(Fr[1]),Math.sin(Fr[1]),-Math.cos(Fr[0])*Math.cos(Fr[1])),vu=new $().crossVectors(nc,new $(0,1,0)).normalize(),gp=new $().crossVectors(vu,nc),Dr=new Xe(new qn(14,9),new mn({uniforms:{color:Ut.color,f0:{value:st},f1:{value:st},f2:{value:st},m:{value:mu},ojo:{value:ws},fr:{value:nc},de:{value:vu},ar:{value:gp},alto:{value:new $},bajo:{value:new $},n:{value:0},lam:{value:new $}},vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 w; uniform sampler2D f0, f1, f2, m; uniform vec3 ojo, fr, de, ar, alto, bajo, lam; uniform float n; ${Co}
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
      }`}));Dr.position.copy(jn(-3.1,.5,2.4)),Dr.rotation.y=Math.PI/2,c.add(Dr);let _u=new hi,ic=new mn({uniforms:{color:Ut.color,cie:{value:new $},lam:{value:new $}},vertexShader:"varying vec3 n; void main(){ n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n; uniform vec3 cie, lam; ${Co} void main(){ gl_FragColor = vec4(tono(.0015 + cie * (abs(n.z) > .5 ? .014 : .003) + lam * vec3(.0025, .0017, .001)), 1.); }`}),yu=(M,b,N,G)=>{let K=new Xe(new Ji(.058,G,N),ic);K.position.copy(jn(-2.78,M,b)),_u.add(K)};for(let M=0;M<6;M++)yu(-2.6+4.15*M/5,1.825,.04,2.55);for(let M of[.565,1.75,3.085])yu(-.525,M,4.15,.04);c.add(_u);function Mu(){L.kSol.value.set(...NM.map((Rt,se)=>Rt*Lt.sol[se])),L.kLam.value.set(...Lt.lampara);let M=Dr.material.uniforms,b=gu(),N=Lt.sol[0],G=Yn(1.15-Math.abs(Lt.cielo[0]-.8)*1.9,0,1)*(N>.02?1:.3),[K,gt,_t]=Lt.cielo,Gt=1-.55*b;M.alto.value.set(Gt*K*(.13+.12*G),Gt*gt*(.31+.02*G),Gt*_t*.74),M.bajo.value.set(K*(.6+.7*G)+b*.05,gt*(.86-.02*G)+b*.034,_t*(1.08-.62*G)+b*.032),M.n.value=b,M.lam.value.set(...Lt.lampara),ic.uniforms.cie.value.set(...Lt.cielo),ic.uniforms.lam.value.set(...Lt.lampara)}Mu(),await xu();let Ro=Nf({TONO:Co,SOMBRA:cu,uniformes:L,mancha:Ft});c.add(Ro.todo),bt.add(Ro.eco);let xp=[..._e.piso.filter(M=>M[2]!==.3||M[0]<0).map(([M,b,N])=>[M,-b,N]),...[qs,Lr].flatMap(([M,b,N])=>[-1,1].map(G=>[M-Math.sin(N)*G*.82,-(b+G*.82),.37,.04])),[.08,-1.632,.81,.57],[1.47,-2.25,.55,.2],[Gi-.2,-.535,.2,1.5]],Ur=(M,b,N)=>{let[G,K]=cn(M,b,N);return[G,-K,.745]},vp={ventana:[-.3,.2,.75,1.3].map(M=>[-2.61,M,.55]),mesa:[Ur(qs,.1,-.2),Ur(qs,.38,-.55),Ur(qs,.36,.55),Ur(Lr,-.36,-.72),Ur(Lr,-.1,.42),[.62,1.05,.491]],vista:[[0,Dn.p.z+.06,Dn.p.y+Dn.h],[1.3,-2.17,1.815]],escondite:[[.55,-1.98,.182],[-.55,-1.98,.182],[-.45,-.86,0]],papeles:[[-.28,1.12,0],[.1,1.28,0],[-.42,.92,0]]},bu=(M,b)=>{let N=null;return pt.raycastAll(Zn.copy(M),tn.copy(b),{},G=>{G.body===P&&(!N||G.distance<N.distance)&&(N={distance:G.distance,y:G.hitPointWorld.y})}),N},Hi=new Map;function _p(M,b,N){if(!k.has(M.id)||sn===M)return;let G=M.b;Hi.has(M)||Hi.set(M,{p:G.position.clone(),q:G.quaternion.clone(),t:0}),Hi.get(M).t=0,G.wakeUp(),G.angularVelocity.x+=N*6,G.angularVelocity.z-=b*6,G.velocity.x+=b*.1,G.velocity.z+=N*.1}function yp(M){for(let[b,N]of Hi){if(!k.has(b.id)||sn===b||b.b.position.distanceTo(N.p)>.3){Hi.delete(b);continue}if(N.t+=M,N.t<1.5)continue;let G=Math.min(1,(N.t-1.5)/.8),K=b.b.position;K.x+=(N.p.x-K.x)*G*.2,K.z+=(N.p.z-K.z)*G*.2,b.b.quaternion.slerp(N.q,G*.2,b.b.quaternion),G===1&&(K.copy(N.p),b.b.quaternion.copy(N.q),b.b.velocity.setZero(),b.b.angularVelocity.setZero(),b.b.sleep(),b.puesto=!1,Hi.delete(b),Gn(!1))}}let Mp=new $,bp=new $,$n=Ff(Ro,{tramo:B.pasa,ocupado:xp,sitios:vp,camara:h,toque:_p,cuerpo:he,cima(M){if(!k.has(M.id))return null;let b=M.b.position,N=(.985-En)*M.h;return M.b.quaternion.vmult(rt,ft),{x:b.x+ft.x*N,y:b.y+ft.y*N,z:b.z+ft.z*N,ux:ft.x,uy:ft.y,uz:ft.z}},corre(M,b){b?M.corrido=null:M.corrido||={p:M.b.position.clone(),q:M.b.quaternion.clone()}},solo:()=>Es>150,darumas:()=>tt.map(M=>({d:M,x:M.b.position.x,y:M.b.position.y-En*M.h,z:M.b.position.z,h:M.h,v:M.b.sleepState===Xt.SLEEPING||Hi.has(M)?0:M.b.velocity.length(),preso:M===sn})),alto:(M,b,N)=>bu(Mp.set(M,b,N),bp.set(M,-.2,N))?.y??0,pasa:(M,b)=>!bu(M,b)},xt,{quieto:os}),sc=0,rc=!1;async function Su(){if(!(Date.now()-oe<15*6e4)){oe=Date.now(),Lt=op(new Date),Ut.conSol.value=ie()?1:0,Mu();for(let M of Object.keys(ee))await Ye(M).catch(()=>{});for(let M of Ys.values())for(let b of M.grupo.children)b.material.uniforms?.base&&(b.material.uniforms.base=ee.papel.mat.uniforms.base,b.material.uniforms.sol=ee.papel.mat.uniforms.sol);await xu().catch(()=>{}),await He().catch(()=>{}),Gn(!0),rc&&$n.volverALuz(),en()}}document.addEventListener("visibilitychange",()=>{!document.hidden&&x&&Su()}),r.append(o,a);let Io=2,Br=Io,Po=Io,oc=0,wu=!0,ac=0,Lo=[],ai=0,No=0,lc=.4,Au=.05;function Eu(M){Po=M,l.setPixelRatio(Math.min(devicePixelRatio,M)),l.setSize(y,g,!1)}function cc(){y=r.clientWidth||1,g=r.clientHeight||1,Eu(Po),h.aspect=y/g;let M=y<g?62:Math.min(58,2*Math.atan(Math.tan(31*Math.PI/180)/h.aspect)*180/Math.PI+4);h.fov=M,h.updateProjectionMatrix();let b=Math.atan(Math.tan(M*Math.PI/360)*h.aspect),N=M*Math.PI/360;lc=Math.max(.04,41.3*Math.PI/180-b),Au=Math.max(.01,34.4*Math.PI/180-N),en()}function Sp(M){if(ai&&M-ai<400&&Lo.push(M-ai),Lo.length<50)return;let b=Lo.sort((N,G)=>N-G)[25];Lo=[],!(b<=26||!wu||devicePixelRatio<=1)&&(oc&&b>oc*.85?(Br=Math.min(Io,Br+.5),wu=!1):Br>1.5&&(oc=b,Br-=.5))}let Fo=new $,Ve=new $,Tu=RM.clone().sub(ws),wp=Math.atan2(Tu.y,-Tu.z);function Ap(){if(m)m.camino.getPoint(tc(m.t),h.position),Fo.lerpVectors(m.desde,m.hasta,tc(Math.min(1,m.t*1.25)));else{let M=S.x*lc,b=wp-S.y*Au;h.position.set(ws.x+S.x*.2,ws.y+S.y*.06,ws.z),Fo.set(Math.sin(M)*Math.cos(b),Math.sin(b),-Math.cos(M)*Math.cos(b)).multiplyScalar(4).add(h.position)}h.lookAt(Fo),h.updateMatrixWorld()}function Ep(){for(let[M,b]of It){let N=k.get(M);if(!N)continue;Ve.copy(N.b.position),Ve.y+=(1.02-En)*N.h,Ve.project(h);let G=b.offsetWidth/2,K=Math.abs(Ve.x)>1.25||Ve.z>1,gt=Yn((Ve.x+1)/2*y,G+10,y-G-10);b.style.visibility=K?"hidden":"",b.style.transform=`translate(${gt-G}px,${(1-Ve.y)/2*g-b.offsetHeight-5}px)`}}function Tp(){if(!Bt)return;let{d:M,b}=Bt;Ve.copy(M.b.position),Ve.y+=(1.05-En)*M.h,Ve.project(h);let N=b.offsetWidth/2,G=Yn((Ve.x+1)/2*y,N+10,y-N-10);b.style.transform=`translate(${G-N}px,${(1-Ve.y)/2*g-b.offsetHeight-6}px)`}let hc=1/120,uc=!1,js=!1,Es=0,dc=16;function Cu(M){if(p=0,!x)return;if(js&&!An&&!m&&ai&&M-ai<($n.calma()?46:dc>21||Es>60?30:12))return en();js&&Es<60&&!$n.calma()&&ai&&M-ai<200&&(dc+=(M-ai-dc)*.03),(An||m)&&(Es=0);let b=Math.min(.05,(M-(ai||M-16))/1e3);js||Sp(M),ai=M;let N=1-Math.exp(-b*9);S.x+=(S.tx-S.x)*N,S.y+=(S.ty-S.y)*N;let G=Math.abs(S.tx-S.x)+Math.abs(S.ty-S.y)>8e-4||!!An,K=m&&m.t<1&&m;K&&(K.t=os?1:Math.min(1,K.t+b/K.dura),G=!0);let gt=sn||$n.fisico()||tt.some(Rt=>Rt.b.sleepState!==Xt.SLEEPING||Rt.crece!==1||Rt.seVa);if(gt){for(No=Math.min(No+b,.034);No>=hc;)sn&&Lp(),pt.step(hc),No-=hc;for(let Rt of[...tt])Rt.seVa?(Rt.seVa.t+=b/1.3,Rt.crece=Math.max(.001,1-tc(Math.min(1,Rt.seVa.t))),Rt.seVa.t>=1&&(qe(Rt),Fe(),Gn(!0),Rt.seVa.fin())):Rt.crece<1&&(Rt.crece=Math.min(1,Rt.crece+b*3.4)),(Rt.b.position.y<-1||Math.abs(Rt.b.position.x)>3.2)&&ne(Rt),Rt.b.sleepState===Xt.SLEEPING||Rt===sn||Hi.has(Rt)||!Rt.ancla||Rt.ancla.p.distanceTo(Rt.b.position)>.012?Rt.ancla={p:Rt.b.position.clone(),t:0}:(Rt.ancla.t+=b)>6&&(Rt.b.sleep(),Rt.ancla=null);wt&&(wt.b.sleepState===Xt.SLEEPING||!k.has(wt.id)||M-wt.cuando>5e3)&&At(),Gn(!1),G=!0,oi=!0}else oi&&(Y(),Bo());let _t=$n.paso(sc?Math.min(.05,(M-sc)/1e3):.016);sc=M,_t&&(Es+=b,Ut.conSol.value&&!gt&&me()),Hi.size&&(yp(b),G=!0),js=_t&&!G,G||=_t,ac=js?ac+b:0;let Gt=!G||ac>.25?Io:G&&!js?Br:Po;Gt!==Po&&Eu(Gt),Ap(),Ep(),Tp(),l.render(c,h),K&&K.t===1&&K.fin?.(),G?en():ai=0}function en(){p||=requestAnimationFrame(Cu)}function Cp(M,b,N,G){r.classList.add("yendo"),m={t:0,dura:N,desde:Fo.clone(),hasta:b,fin:G,camino:new ms([h.position.clone(),...M])},en()}function fc(M){if(m||!M)return;M.fijo||ne(M);let b=new $().copy(M.b.position);b.y+=(.52-En)*M.h;let N=Math.tan(h.fov/2*Math.PI/180),G=Math.max(M.h*.86/N,M.h*.62/(N*Math.min(1,h.aspect))),K=new $(Math.sin(M.vuelta),0,Math.cos(M.vuelta)),gt=ws.clone().sub(b).setY(0).normalize(),_t=K.multiplyScalar(.55).add(gt).normalize(),Gt=b.clone().addScaledVector(_t,G);Gt.y+=M.h*.16;let Rt=h.position.clone().lerp(Gt,.55);Rt.y+=.12,b.y-=M.h*.1,Cp([Rt,Gt],b,1.4,()=>{_=M,r.classList.add("cerca"),n(M.id)})}function Ru(){if(!m)return;_&&(_=null,r.classList.remove("cerca"),n(null));let M=m;m={t:0,dura:1.1,desde:M.hasta,hasta:M.desde,camino:new ms([...M.camino.points].reverse()),fin:()=>{m=null,r.classList.remove("yendo"),en()}},en()}let Iu=new le,Hn=new $,An=null,Tn=null,sn=null;function Or(M){let b=o.getBoundingClientRect();Iu.set((M.clientX-b.left)/b.width*2-1,1-(M.clientY-b.top)/b.height*2),f.setFromCamera(Iu,h)}let hn=f.ray;function Do(){Zn.copy(hn.origin),tn.copy(hn.origin).vadd(new T(hn.direction.x*9,hn.direction.y*9,hn.direction.z*9),tn);let M=null;return pt.raycastAll(Zn,tn,{skipBackfaces:!0},b=>{b.body===P&&(!M||b.distance<M.d)&&(M={d:b.distance,p:b.hitPointWorld.clone(),n:b.hitNormalWorld.clone()})}),M}function Uo(M=!0){let b=null,N=1/0,G=Do()?.d??99;for(let K of[...tt,wn]){Ve.copy(K.b.position),Ve.y+=(.53-En)*K.h;let gt=Ve.distanceTo(hn.origin),_t=hn.distanceToPoint(Ve)-K.h*.47,Gt=M&&!K.fijo?gt*.012:0;if(_t>Gt||gt>G+K.h*(K.fijo?1:.9))continue;let Rt=gt+Math.max(0,_t)*20;Rt<N&&(N=Rt,b=K)}return b}function Rp(){let M=null,b=1/0,N=Do()?.d??99,G=Uo(!1),K=G?G.b.position.distanceTo(hn.origin):99;for(let gt of $n.grupo){let _t=gt.c.distanceTo(hn.origin),Gt=hn.distanceToPoint(gt.c)-gt.R*1.3;Gt>_t*.012||_t>N+.15||_t>K||_t+Gt*20<b&&(b=_t+Gt*20,M=gt)}return M}function Ip(){let M=null,b=1/0;for(let[N,G]of Ys){if(!G.p)continue;let K=Ve.set(0,0,1).applyQuaternion(G.q),gt=G.p.clone().sub(hn.origin).dot(K)/hn.direction.dot(K);if(gt<=0||gt>=b)continue;let _t=hn.origin.clone().addScaledVector(hn.direction,gt).sub(G.p).applyQuaternion(G.q.clone().invert());Math.abs(_t.x)<G.w/2&&Math.abs(_t.y)<G.h/2&&(b=gt,M={n:N,vacio:G.clave==="vacio",mio:G.clave!==G.a.f})}return M}function Pu(M,b){Or(M);for(let N=0;N<2;N++){let G=b.ojos.ojos[N].disco,K=G.visible;G.visible=!0;let gt=f.intersectObject(G)[0]?.uv;if(G.visible=K,gt)return{i:N,p:[Math.round((gt.x*2-1)*100),Math.round((1-gt.y*2)*100)]}}return null}function Pp(){let M=Do(),b=sn.h;if(M){if(Hn.set(M.p.x,M.p.y,M.p.z),M.n.y>.6?Hn.y+=b*.3+.06:Hn.addScaledVector(Ve.set(M.n.x,M.n.y,M.n.z),b*.5),sn!==Vt){let N=$n.grupo[0].c,G=hn.direction.dot(Ve.copy(N).sub(hn.origin)),K=tc(Yn(1.6-hn.distanceToPoint(N)/(b*.43+.12),0,1));K&&G>0&&G<M.d&&(hn.at(G,Ve),Hn.lerp(Ve,K))}Hn.x=Yn(Hn.x,-Gi+b*.5,Gi-b*.5),Hn.y=Yn(Hn.y,b*.3,3),Hn.z=Yn(Hn.z,-ou+b*.5,2.6)}}function Lp(){let M=sn.b,b=Hn.x-M.position.x,N=Hn.z-M.position.z,G=Math.hypot(b,N),K=Math.min(G,.16)/(G||1),gt=Hn.y,_t=!1;for(let Gt of it){let Rt=Gt.b.position,se=(Gt.h+sn.h)*.45,Ie=Rt.y+(1-En)*Gt.h+sn.h*.3;Rt.y>M.position.y+Gt.h||Ie<Hn.y||Math.min(Math.hypot(Rt.x-M.position.x,Rt.z-M.position.z),Math.hypot(Rt.x-M.position.x-b*K,Rt.z-M.position.z-N*K))<se&&(gt=Math.max(gt,Ie),M.position.y<Ie-.04&&(_t=!0))}Ve.set(_t?b*.12:b,gt-M.position.y,_t?N*.12:N).multiplyScalar(12).clampLength(0,3.4),sn!==Vt&&(M.angularVelocity.x+=(Ve.z-M.velocity.z)*.1,M.angularVelocity.z-=(Ve.x-M.velocity.x)*.1),M.angularVelocity.scale(.985,M.angularVelocity),M.quaternion.vmult(rt,ft),M.angularVelocity.x-=ft.z*.4,M.angularVelocity.z+=ft.x*.4,M.velocity.set(Ve.x,Ve.y,Ve.z),M.wakeUp()}function Bo(){let M=tt.some(b=>!b.corrido&&Math.hypot(b.b.position.x-b.ideal.p.x,b.b.position.z-b.ideal.p.z)>.06);M!==uc&&(uc=M,i(M))}return o.onpointerdown=M=>{if(An)return;if(o.setPointerCapture(M.pointerId),_){let N=_.terminado?null:Pu(M,_);N&&(An={ojo:!0},Tn={d:_,ojo:N.i,puntos:[N.p]});return}if(m)return;Or(M);let b=Rp();An={x:M.clientX,y:M.clientY,gx:S.tx,gy:S.ty,d:b?null:Uo(),tocado:b,movido:!1},en()},o.onpointermove=M=>{if(!An)return;if(Tn){let K=Pu(M,Tn.d),gt=Tn.puntos.at(-1);if(K?.i!==Tn.ojo||Math.hypot(K.p[0]-gt[0],K.p[1]-gt[1])<7)return;Tn.puntos.length===1&&Tn.d.ojos.trazos.push({ojo:Tn.ojo,puntos:Tn.puntos}),Tn.puntos.push(K.p),ls(Tn.d.ojos,Tn.ojo);return}let b=M.clientX-An.x,N=M.clientY-An.y;if(!An.movido&&Math.hypot(b,N)<8)return;An.movido=!0;let G=An.tocado&&!os?Vt:An.d;if(G&&!G.fijo)sn!==G&&(sn=G,zt(sn),G===Vt&&$n.agarrar()),Or(M),Pp(),sn.b.wakeUp();else{let K=Math.min(y,520);S.tx=Yn(An.gx-b/K*1.5,-1,1),S.ty=Yn(An.gy+N/K*1.6,-1,1)}en()},o.onpointerup=o.onpointercancel=M=>{if(!An)return;let b=An;if(An=null,Tn){let G=Tn;if(Tn=null,G.puntos.length===1){if(M.type!=="pointerup")return;G.d.ojos.trazos.push({ojo:G.ojo,puntos:G.puntos}),ap(G.d.ojos,G.ojo)}e(G.d.id,structuredClone(G.d.ojos.trazos));return}if(sn===Vt){let G=yt.velocity;return sn=null,At(),$n.soltar(Math.hypot(G.x,G.z)),en()}if(sn){let G=sn.b;return Math.hypot(G.velocity.x,G.velocity.z)>1.3?At():(wt=sn,wt.cuando=performance.now()),sn=null,setTimeout(Bo,60),setTimeout(()=>{Bo(),Y()},2500),en()}if(b.movido||M.type!=="pointerup")return;if(b.tocado)return Es=0,os||$n.asustar(),en();if(b.d){if(b.d.tam==="g")return fc(b.d);it.length&&At();let G=b.d.b;return G.wakeUp(),G.angularVelocity.x+=hn.direction.z*6,G.angularVelocity.z-=hn.direction.x*6+Math.random()*2-1,en(),t({id:b.d.id})}Or(M);let N=Ip();t(N&&{afiche:N})},document.addEventListener("visibilitychange",()=>{document.hidden&&oi&&Y()}),new ResizeObserver(()=>{x&&r.clientWidth&&cc()}).observe(r),cc(),os||(S.x=-.6,S.y=.4),{lienzo:o,poner:fe,afiches:dp,regresar:Ru,acercar:M=>fc(M==="daruma"?wn:k.get(M)),ordenar(){At();for(let M of tt)M.corrido=null,M.casa=M.ideal.p,M.vuelta=M.ideal.r,ne(M);Y(),Gn(!0),uc=!1,i(!1),en()},borrarUltimo(){if(!_)return;let M=_.ojos,b=M.trazos.pop();b&&(ls(M,b.ojo),e(_.id,structuredClone(M.trazos)))},despedir(M){let b=k.get(M);return new Promise(N=>{if(!b||os)return N();b.b.wakeUp(),b.b.angularVelocity.set(4.5,0,0),setTimeout(()=>{b.seVa={t:0,fin:N},b.b.wakeUp(),en()},900),en()})},brincar(M){let b=k.get(M);!b||os||(b.b.wakeUp(),b.b.velocity.y=1.6,b.b.angularVelocity.set(0,0,1.5),en())},mostrar(M){!M&&oi&&Y(),x=M,ai=0,M&&(Es=0,cc(),Su(),m?.t===1&&Ru())},pruebas:{espiritu:$n,arte:Ro,cuadro:Cu,escena:c,rayo(M,b){return Or({clientX:M,clientY:b}),[Do()?.d,Uo()?.id,Uo()?.tam]},mundo:pt,lista:()=>tt,giro:S,camara:h,pintor:l,todos:k,despertar:en}}}export{jA as montar};
