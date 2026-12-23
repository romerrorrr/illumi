var ad=0,Yc=1,ld=2;var so=1,cd=2,pr=3,ns=0,Cn=1,sn=2,As=0,mr=1,Zc=2,jc=3,$c=4,hd=5;var Es=100,ud=101,dd=102,fd=103,pd=104,md=200,gd=201,xd=202,vd=203,Jc=204,Kc=205,_d=206,yd=207,Md=208,Sd=209,bd=210,wd=211,Ad=212,Ed=213,Td=214,da=0,fa=1,pa=2,er=3,ma=4,ga=5,xa=6,va=7,Qc=0,Cd=1,Rd=2,Zn=0,th=1,eh=2,nh=3,ih=4,sh=5,rh=6,oh=7;var ah=300,Oi=301,is=302,ro=303,oo=304,nr=1e3,fi=1001,_a=1002,Le=1003,Ha=1004;var lh=1005;var tn=1006,Id=1007;var ri=1008;var Bn=1009,ch=1010,hh=1011,gr=1012,Wa=1013,On=1014,zn=1015,oi=1016,qa=1017,Xa=1018,Ts=1020,uh=35902,dh=35899,fh=1021,ph=1022,ai=1023,mi=1026,_i=1027,Ya=1028,Za=1029,ss=1030,ja=1031;var $a=1033,ao=33776,lo=33777,co=33778,ho=33779,Ja=35840,Ka=35841,Qa=35842,tl=35843,el=36196,nl=37492,il=37496,sl=37488,rl=37489,uo=37490,ol=37491,al=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,_l=37820,yl=37821,Ml=36492,Sl=36494,bl=36495,wl=36283,Al=36284,fo=36285,El=36286;var Vr=2300,ya=2301,ca=2302,zc=2303,Vc=2400,kc=2401,Gc=2402;var Pd=3200;var mh=0,Ld=1,zi="",An="srgb",kr="srgb-linear",Gr="linear",Ae="srgb";var ha=7680;var Nd=519,Dd=512,Fd=513,Ud=514,gh=515,Bd=516,Od=517,xh=518,vh=519,zd=35044,Tl=35048;var _h="300 es",qn=2e3,Hr=2001;function Ep(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}var Tp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tp.Float16Array=Float16Array);function Cp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ir(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vd(){let r=ir("canvas");return r.style.display="block",r}var Cu={},sr=null;function yh(...r){let t="THREE."+r.shift();sr?sr("log",t,...r):console.log(t,...r)}function kd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function se(...r){r=kd(r);let t="THREE."+r.shift();if(sr)sr("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function te(...r){r=kd(r);let t="THREE."+r.shift();if(sr)sr("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function pi(...r){let t=r.join(" ");t in Cu||(Cu[t]=!0,se(...r))}function Gd(r,t,e){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Hd={[da]:da,[pa]:xa,[ma]:ma,[er]:ga,[fa]:fa,[xa]:pa,[va]:va,[ga]:er},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,Ma=180/Math.PI;function po(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[r&255]+vn[r>>8&255]+vn[r>>16&255]+vn[r>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function me(r,t,e){return Math.max(t,Math.min(e,r))}function Rp(r,t){return(r%t+t)%t}function pc(r,t,e){return(1-e)*r+e*t}function Cl(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Mh(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ip(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/e,-1)}function Pp(r,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return r;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*e)}var ce=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],h=s[o+0],f=s[o+1],p=s[o+2],_=s[o+3];if(d!==_||l!==h||c!==f||u!==p){let m=l*h+c*f+u*p+d*_;m<0&&(h=-h,f=-f,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),R=Math.sin(v);g=Math.sin(g*v)/R,a=Math.sin(a*v)/R,l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+p*a,d=d*g+_*a;let v=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=v,c*=v,u*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=s[o],h=s[o+1],f=s[o+2],p=s[o+3];return t[e]=a*p+u*d+l*f-c*h,t[e+1]=l*p+u*h+c*d-a*f,t[e+2]=c*p+u*f+a*h-l*d,t[e+3]=u*p-a*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(s/2),h=l(n/2),f=l(i/2),p=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d+h*f*p;break;case"YZX":this._x=h*u*d+c*f*p,this._y=c*f*d+h*u*p,this._z=c*u*p-h*f*d,this._w=c*u*d-h*f*p;break;case"XZY":this._x=h*u*d-c*f*p,this._y=c*f*d-h*u*p,this._z=c*u*p+h*f*d,this._w=c*u*d+h*f*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),u=2*(a*e-s*i),d=2*(s*n-o*e);return this.x=e+l*c+o*d-a*u,this.y=n+l*u+a*c-s*d,this.z=i+l*d+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mc=new W,Ru=new nn,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c)}set(t,e,n,i,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=i,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],_=i[0],m=i[3],g=i[6],v=i[1],R=i[4],M=i[7],I=i[2],b=i[5],x=i[8];return s[0]=o*_+a*v+l*I,s[3]=o*m+a*R+l*b,s[6]=o*g+a*M+l*x,s[1]=c*_+u*v+d*I,s[4]=c*m+u*R+d*b,s[7]=c*g+u*M+d*x,s[2]=h*_+f*v+p*I,s[5]=h*m+f*R+p*b,s[8]=h*g+f*M+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,p=e*d+n*h+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=d*_,t[1]=(i*c-u*n)*_,t[2]=(a*n-i*o)*_,t[3]=h*_,t[4]=(u*e-i*l)*_,t[5]=(i*s-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*s)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gc=new le,Iu=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let r={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ae&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===zi?Gr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[kr]:{primaries:t,whitePoint:n,transfer:Gr,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Iu,fromXYZ:Pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),r}var xe=Lp();function Di(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function tr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var zs,Sa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=ir("canvas")),zs.width=t.width,zs.height=t.height;let i=zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Di(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Np=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=po(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(xc(i[o].image)):s.push(xc(i[o]))}else s=xc(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function xc(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Sa.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}var Dp=0,vc=new W,yn=class r extends gi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=fi,i=fi,s=tn,o=ri,a=ai,l=Bn,c=r.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=po(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nr:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case _a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nr:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case _a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=ah;yn.DEFAULT_ANISOTROPY=1;var Me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=me(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,M=(f+1)/2,I=(g+1)/2,b=(u+h)/4,x=(d+_)/4,T=(p+m)/4;return R>M&&R>I?R<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(R),i=b/n,s=x/n):M>I?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=b/i,s=T/i):I<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(I),n=x/s,i=T/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-_)/v,this.z=(h-u)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ba=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new yn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Wr=class extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wa=class extends yn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Le,this.minFilter=Le,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ve=class r{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,o,a,l,c,u,d,h,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,a,l,c,u,d,h,f,p,_,m)}set(t,e,n,i,s,o,a,l,c,u,d,h,f,p,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Vs.setFromMatrixColumn(t,0).length(),s=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let h=o*u,f=o*d,p=a*u,_=a*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=h-_*c,e[9]=-a*l,e[2]=_-h*c,e[6]=p+f*c,e[10]=o*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,p=c*u,_=c*d;e[0]=h+_*a,e[4]=p*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*u,e[9]=-a,e[2]=f*a-p,e[6]=_+h*a,e[10]=o*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,p=c*u,_=c*d;e[0]=h-_*a,e[4]=-o*d,e[8]=p+f*a,e[1]=f+p*a,e[5]=o*u,e[9]=_-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let h=o*u,f=o*d,p=a*u,_=a*d;e[0]=l*u,e[4]=p*c-f,e[8]=h*c+_,e[1]=l*d,e[5]=_*c+h,e[9]=f*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let h=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=_-h*d,e[8]=p*d+f,e[1]=d,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=f*d+p,e[10]=h-_*d}else if(t.order==="XZY"){let h=o*l,f=o*c,p=a*l,_=a*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+_,e[5]=o*u,e[9]=f*d-p,e[2]=p*d-f,e[6]=a*u,e[10]=_*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,Up)}lookAt(t,e,n){let i=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Xi.crossVectors(n,Dn),Xi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Xi.crossVectors(n,Dn)),Xi.normalize(),Fo.crossVectors(Dn,Xi),i[0]=Xi.x,i[4]=Fo.x,i[8]=Dn.x,i[1]=Xi.y,i[5]=Fo.y,i[9]=Dn.y,i[2]=Xi.z,i[6]=Fo.z,i[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],v=n[3],R=n[7],M=n[11],I=n[15],b=i[0],x=i[4],T=i[8],B=i[12],N=i[1],k=i[5],X=i[9],D=i[13],O=i[2],z=i[6],H=i[10],Y=i[14],j=i[3],Z=i[7],at=i[11],bt=i[15];return s[0]=o*b+a*N+l*O+c*j,s[4]=o*x+a*k+l*z+c*Z,s[8]=o*T+a*X+l*H+c*at,s[12]=o*B+a*D+l*Y+c*bt,s[1]=u*b+d*N+h*O+f*j,s[5]=u*x+d*k+h*z+f*Z,s[9]=u*T+d*X+h*H+f*at,s[13]=u*B+d*D+h*Y+f*bt,s[2]=p*b+_*N+m*O+g*j,s[6]=p*x+_*k+m*z+g*Z,s[10]=p*T+_*X+m*H+g*at,s[14]=p*B+_*D+m*Y+g*bt,s[3]=v*b+R*N+M*O+I*j,s[7]=v*x+R*k+M*z+I*Z,s[11]=v*T+R*X+M*H+I*at,s[15]=v*B+R*D+M*Y+I*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],p=t[3],_=t[7],m=t[11],g=t[15],v=l*f-c*h,R=a*f-c*d,M=a*h-l*d,I=o*f-c*u,b=o*h-l*u,x=o*d-a*u;return e*(_*v-m*R+g*M)-n*(p*v-m*I+g*b)+i*(p*R-_*I+g*x)-s*(p*M-_*b+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],u=t[10];return e*(o*u-a*c)-n*(s*u-a*l)+i*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],p=t[12],_=t[13],m=t[14],g=t[15],v=e*a-n*o,R=e*l-i*o,M=e*c-s*o,I=n*l-i*a,b=n*c-s*a,x=i*c-s*l,T=u*_-d*p,B=u*m-h*p,N=u*g-f*p,k=d*m-h*_,X=d*g-f*_,D=h*g-f*m,O=v*D-R*X+M*k+I*N-b*B+x*T;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/O;return t[0]=(a*D-l*X+c*k)*z,t[1]=(i*X-n*D-s*k)*z,t[2]=(_*x-m*b+g*I)*z,t[3]=(h*b-d*x-f*I)*z,t[4]=(l*N-o*D-c*B)*z,t[5]=(e*D-i*N+s*B)*z,t[6]=(m*M-p*x-g*R)*z,t[7]=(u*x-h*M+f*R)*z,t[8]=(o*X-a*N+c*T)*z,t[9]=(n*N-e*X-s*T)*z,t[10]=(p*b-_*M+g*v)*z,t[11]=(d*M-u*b-f*v)*z,t[12]=(a*B-o*k-l*T)*z,t[13]=(e*k-n*B+i*T)*z,t[14]=(_*R-p*I-m*v)*z,t[15]=(u*I-d*R+h*v)*z,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,p=s*d,_=o*u,m=o*d,g=a*d,v=l*c,R=l*u,M=l*d,I=n.x,b=n.y,x=n.z;return i[0]=(1-(_+g))*I,i[1]=(f+M)*I,i[2]=(p-R)*I,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(h+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+R)*x,i[9]=(m-v)*x,i[10]=(1-(h+_))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Vs.set(i[0],i[1],i[2]).length(),a=Vs.set(i[4],i[5],i[6]).length(),l=Vs.set(i[8],i[9],i[10]).length();s<0&&(o=-o),Jn.copy(this);let c=1/o,u=1/a,d=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,e.setFromRotationMatrix(Jn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,s,o,a=qn,l=!1){let c=this.elements,u=2*s/(e-t),d=2*s/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===qn)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Hr)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,o,a=qn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-i),h=-(e+t)/(e-t),f=-(n+i)/(n-i),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===qn)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===Hr)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vs=new W,Jn=new ve,Fp=new W(0,0,0),Up=new W(1,1,1),Xi=new W,Fo=new W,Dn=new W,Lu=new ve,Nu=new nn,Yn=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(me(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,Du=new W,ks=new nn,Ri=new ve,Uo=new W,Dr=new W,Op=new W,zp=new nn,Fu=new W(1,0,0),Uu=new W(0,1,0),Bu=new W(0,0,1),Ou={type:"added"},Vp={type:"removed"},Gs={type:"childadded",child:null},_c={type:"childremoved",child:null},yc=!0,Mc=!0,ni=class r extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new W,e=new Yn,n=new nn,i=new W(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new le}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=yc,this.matrixWorldAutoUpdate=Mc,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(Fu,t)}rotateY(t){return this.rotateOnAxis(Uu,t)}rotateZ(t){return this.rotateOnAxis(Bu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fu,t)}translateY(t){return this.translateOnAxis(Uu,t)}translateZ(t){return this.translateOnAxis(Bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Uo.copy(t):Uo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Dr,Uo,this.up):Ri.lookAt(Uo,Dr,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),ks.setFromRotationMatrix(Ri),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,Op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,zp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),d=o(t.shapes),h=o(t.skeletons),f=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),yc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Mc=t}};ni.DEFAULT_UP=new W(0,1,0);var Xn=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&h>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},xs={h:0,s:0,l:0};function Sc(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Rp(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=Sc(o,s,t+1/3),this.g=Sc(o,s,t),this.b=Sc(o,s,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=An){function n(s){s!==void 0&&parseFloat(s)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let n=Wd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return xe.workingToColorSpace(_n.copy(this),t),Math.round(me(_n.r*255,0,255))*65536+Math.round(me(_n.g*255,0,255))*256+Math.round(me(_n.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(_n.copy(this),e);let n=_n.r,i=_n.g,s=_n.b,o=Math.max(n,i,s),a=Math.min(n,i,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-s)/d+(i<s?6:0);break;case i:l=(s-n)/d+2;break;case s:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=An){xe.workingToColorSpace(_n.copy(this),t);let e=_n.r,n=_n.g,i=_n.b;return t!==An?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(xs),Kn.s===0&&(Kn.h=xs.h),xs.s===0&&(xs.h=Kn.h);let n=pc(Kn.h,xs.h,e),i=pc(Kn.s,xs.s,e),s=pc(Kn.l,xs.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new _e;_e.NAMES=Wd;var $i=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qn=new W,Ii=new W,bc=new W,Pi=new W,Hs=new W,Ws=new W,zu=new W,wc=new W,Ac=new W,Ec=new W,Tc=new Me,Cc=new Me,Rc=new Me,qr=class r{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Qn.subVectors(t,e),i.cross(Qn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Qn.subVectors(i,e),Ii.subVectors(n,e),bc.subVectors(t,e);let o=Qn.dot(Qn),a=Qn.dot(Ii),l=Qn.dot(bc),c=Ii.dot(Ii),u=Ii.dot(bc),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,p=(o*u-a*l)*h;return s.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,s,o,a,l){return this.getBarycoord(t,e,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,i,s,o){return Tc.setScalar(0),Cc.setScalar(0),Rc.setScalar(0),Tc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Rc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Tc,s.x),o.addScaledVector(Cc,s.y),o.addScaledVector(Rc,s.z),o}static isFrontFacing(t,e,n,i){return Qn.subVectors(n,e),Ii.subVectors(t,e),Qn.cross(Ii).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Qn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,a;Hs.subVectors(i,n),Ws.subVectors(s,n),wc.subVectors(t,n);let l=Hs.dot(wc),c=Ws.dot(wc);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,i);let u=Hs.dot(Ac),d=Ws.dot(Ac);if(u>=0&&d<=u)return e.copy(i);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),e.copy(n).addScaledVector(Hs,o);Ec.subVectors(t,s);let f=Hs.dot(Ec),p=Ws.dot(Ec);if(p>=0&&f<=p)return e.copy(s);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Ws,a);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return zu.subVectors(s,i),a=(d-u)/(d-u+(f-p)),e.copy(i).addScaledVector(zu,a);let g=1/(m+_+h);return o=_*g,a=h*g,e.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(s,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(t.matrixWorld),this.union(Bo)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fr),Oo.subVectors(this.max,Fr),qs.subVectors(t.a,Fr),Xs.subVectors(t.b,Fr),Ys.subVectors(t.c,Fr),!Ic(Gp,qs,Xs,Ys,Oo)))return!1;Yi.subVectors(Xs,qs),Zi.subVectors(Ys,Xs),vs.subVectors(qs,Ys);let e=[0,-Yi.z,Yi.y,0,-Zi.z,Zi.y,0,-vs.z,vs.y,Yi.z,0,-Yi.x,Zi.z,0,-Zi.x,vs.z,0,-vs.x,-Yi.y,Yi.x,0,-Zi.y,Zi.x,0,-vs.y,vs.x,0];return Ic(e,qs,Xs,Ys,Oo)?(zo.crossVectors(Yi,Zi),e=[zo.x,zo.y,zo.z],Ic(e,qs,Xs,Ys,Oo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new W,new W,new W,new W,new W,new W,new W,new W],ti=new W,Bo=new xi,qs=new W,Xs=new W,Ys=new W,Yi=new W,Zi=new W,vs=new W,Fr=new W,Oo=new W,zo=new W,_s=new W,Gp=[1,0,0,0,1,0,0,0,1];function Ic(r,t,e,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){_s.fromArray(r,s);let a=i.x*Math.abs(_s.x)+i.y*Math.abs(_s.y)+i.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),u=n.dot(_s);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Qe=new W,Vo=new ce,Hp=0,Ye=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Vo.fromBufferAttribute(this,e),Vo.applyMatrix3(t),this.setXY(e,Vo.x,Vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix3(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyMatrix4(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.applyNormalMatrix(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Qe.fromBufferAttribute(this,e),Qe.transformDirection(t),this.setXYZ(e,Qe.x,Qe.y,Qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ip(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pp(t,this.array)}};var Xr=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ze=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new xi,Ur=new W,Pc=new W,Fi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ur,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(Pc)),this.expandByPoint(Ur.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qp=0,Wn=new ve,Lc=new ni,Zs=new W,Fn=new xi,Br=new xi,ui=new W,ko=new W,Go=new W,dn=class r extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ep(t)?Yr:Xr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new le().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zs).negate(),this.translate(Zs.x,Zs.y,Zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Fn.setFromBufferAttribute(s),this.morphTargetsRelative?(ko.addVectors(this.boundingBox.min,Fn.min),Go.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(ko),this.boundingBox.expandByPoint(Go)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Br.setFromBufferAttribute(a),this.morphTargetsRelative?(ko.addVectors(Fn.min,Br.min),Go.addVectors(Fn.max,Br.max),Fn.expandByPoint(ko),Fn.expandByPoint(Go)):(Fn.expandByPoint(Br.min),Fn.expandByPoint(Br.max))}Fn.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)ui.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(ui));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)ui.fromBufferAttribute(a,c),l&&(Zs.fromBufferAttribute(t,c),ui.add(Zs)),i=Math.max(i,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let B=0;B<n.count;B++)a[B]=new W,l[B]=new W;let u=new W,d=new W,h=new W,f=new ce,p=new ce,_=new ce,m=new W,g=new W;function v(B,N,k){c[B]=c[N]=c[k]=1,u.fromBufferAttribute(n,B),d.fromBufferAttribute(n,N),h.fromBufferAttribute(n,k),f.fromBufferAttribute(s,B),p.fromBufferAttribute(s,N),_.fromBufferAttribute(s,k),d.sub(u),h.sub(u),p.sub(f),_.sub(f);let X=1/(p.x*_.y-_.x*p.y);isFinite(X)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(X),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(X),a[B].add(m),a[N].add(m),a[k].add(m),l[B].add(g),l[N].add(g),l[k].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let B=0,N=R.length;B<N;++B){let k=R[B],X=k.start,D=k.count;for(let O=X,z=Math.min(t.count,X+D);O<z;O+=3)v(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new W,I=new W,b=new W,x=new W;function T(B){b.fromBufferAttribute(i,B),x.copy(b);let N=a[B];M.copy(N),M.sub(b.multiplyScalar(b.dot(N))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),I.crossVectors(x,N);let X=I.dot(l[B])<0?-1:1;o.setXYZW(B,M.x,M.y,M.z,X)}for(let B=0,N=n.count;B<N;++B)c[B]&&T(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,d=new W;if(t)for(let h=0,f=t.count;h<f;h+=3){let p=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),u.subVectors(o,s),d.subVectors(i,s),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*u;for(let g=0;g<u;g++)h[p++]=c[f++]}return new Ye(h,u,d)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(i[l]=u,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nc=new W,Xp=new W,Yp=new le,ei=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Nc.subVectors(n,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Nc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yp.getNormalMatrix(t),i=this.coplanarPoint(Nc).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zp=0,Ji=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=po(),this.name="",this.type="Material",this.blending=mr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=Kc,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new W,Dc=new W,Ho=new W,Wo=new W,lr=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Dc.copy(t).add(e).multiplyScalar(.5),Ho.copy(e).sub(t).normalize(),Wo.copy(this.origin).sub(Dc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Ho),a=Wo.dot(this.direction),l=-Wo.dot(Ho),c=Wo.lengthSq(),u=Math.abs(1-o*o),d,h,f,p;if(u>0)if(d=o*l-a,h=o*a-l,p=s*u,d>=0)if(h>=-p)if(h<=p){let _=1/u;d*=_,h*=_,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Dc).addScaledVector(Ho,h),f}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),i=Ni.dot(Ni)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),u>=0?(s=(t.min.y-h.y)*u,o=(t.max.y-h.y)*u):(s=(t.max.y-h.y)*u,o=(t.min.y-h.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(a=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,i,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=t.x-o.x,h=t.y-o.y,f=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,v=n.y-o.y,R=n.z-o.z,M=Math.abs(l),I=Math.abs(c),b=Math.abs(u),x,T,B,N,k,X,D,O,z,H,Y,j;if(M>=I&&M>=b?(B=l,X=d,z=p,j=g,l>=0?(x=c,T=u,N=h,k=f,D=_,O=m,H=v,Y=R):(x=u,T=c,N=f,k=h,D=m,O=_,H=R,Y=v)):I>=b?(B=c,X=h,z=_,j=v,c>=0?(x=u,T=l,N=f,k=d,D=m,O=p,H=R,Y=g):(x=l,T=u,N=d,k=f,D=p,O=m,H=g,Y=R)):(B=u,X=f,z=m,j=R,u>=0?(x=l,T=c,N=d,k=h,D=p,O=_,H=g,Y=v):(x=c,T=l,N=h,k=d,D=_,O=p,H=v,Y=g)),B===0)return null;let Z=x/B,at=T/B,bt=1/B,dt=N-Z*X,Ft=k-at*X,et=D-Z*z,_t=O-at*z,yt=H-Z*j,Mt=Y-at*j,wt=yt*_t-Mt*et,$t=dt*Mt-Ft*yt,de=et*Ft-_t*dt;if(i){if(wt<0||$t<0||de<0)return null}else if((wt<0||$t<0||de<0)&&(wt>0||$t>0||de>0))return null;let Ot=wt+$t+de;if(Ot===0)return null;let ne=bt*(wt*X+$t*z+de*j);return(Ot>0?ne<0:ne>0)?null:this.at(ne/Ot,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ii=class extends Ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vu=new ve,ys=new lr,qo=new Fi,ku=new W,Xo=new W,Yo=new W,Zo=new W,Gu=new W,Hu=new W,Wu=new W,jo=new ce,$o=new ce,Jo=new ce,Fc=new Me,Ko=new Me,qu=new W,Qo=new W,Ve=class extends ni{constructor(t=new dn,e=new ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let l=this.morphTargetInfluences;if(o&&l){Ko.setScalar(0);for(let c=0,u=o.length;c<u;c++){let d=l[c];d!==0&&(Fc.fromBufferAttribute(o[c],e),a?Ko.addScaledVector(Fc,d):Ko.addScaledVector(Fc.sub(n),d))}n.add(Ko)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),ys.copy(t.ray).recast(t.near),!(qo.containsPoint(ys.origin)===!1&&(ys.intersectSphere(qo,ku)===null||ys.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(Vu.copy(s).invert(),ys.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ys)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),R=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,I=R;M<I;M+=3){let b=a.getX(M),x=a.getX(M+1),T=a.getX(M+2);i=ta(this,g,t,n,c,u,d,b,x,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=a.getX(m),R=a.getX(m+1),M=a.getX(m+2);i=ta(this,o,t,n,c,u,d,v,R,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=h.length;p<_;p++){let m=h[p],g=o[m.materialIndex],v=Math.max(m.start,f.start),R=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,I=R;M<I;M+=3){let b=M,x=M+1,T=M+2;i=ta(this,g,t,n,c,u,d,b,x,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){let v=m,R=m+1,M=m+2;i=ta(this,o,t,n,c,u,d,v,R,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function jp(r,t,e,n,i,s,o,a){let l;if(t.side===Cn?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,t.side===ns,a),l===null)return null;Qo.copy(a),Qo.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(Qo);return c<e.near||c>e.far?null:{distance:c,point:Qo.clone(),object:r}}function ta(r,t,e,n,i,s,o,a,l,c){r.getVertexAttribute("position",a,Xo),r.getVertexAttribute("position",l,Yo),r.getVertexAttribute("position",c,Zo);let u=jp(r,t,e,n,Xo,Yo,Zo,qu);if(u){let d=new W;qr.getBarycoord(qu,Xo,Yo,Zo,d),i&&(r.getVertexAttribute("uv",a,jo),r.getVertexAttribute("uv",l,$o),r.getVertexAttribute("uv",c,Jo),u.uv=new ce().addScaledVector(jo,d.x).addScaledVector($o,d.y).addScaledVector(Jo,d.z)),s&&(r.getVertexAttribute("uv1",a,jo),r.getVertexAttribute("uv1",l,$o),r.getVertexAttribute("uv1",c,Jo),u.uv1=new ce().addScaledVector(jo,d.x).addScaledVector($o,d.y).addScaledVector(Jo,d.z)),o&&(r.getVertexAttribute("normal",a,Gu),r.getVertexAttribute("normal",l,Hu),r.getVertexAttribute("normal",c,Wu),u.normal=new W().addScaledVector(Gu,d.x).addScaledVector(Hu,d.y).addScaledVector(Wu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new W,materialIndex:0};qr.getNormal(Xo,Yo,Zo,h.normal),u.face=h,u.barycoord=d}return u}var Ui=class extends yn{constructor(t=null,e=1,n=1,i,s,o,a,l,c=Le,u=Le,d,h){super(null,o,a,l,c,u,i,s,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends Ye{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new ve,Xu=new ve,ea=[],Yu=new xi,$p=new ve,Or=new Ve,zr=new Fi,vi=class extends Ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Yu.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),zr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Or.geometry=this.geometry,Or.material=this.material,Or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,js),Xu.multiplyMatrices(n,js),Or.matrixWorld=Xu,Or.raycast(t,ea);for(let o=0,a=ea.length;o<a;o++){let l=ea[o];l.instanceId=s,l.object=this,e.push(l)}ea.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ui(new Float32Array(i*this.count),i,this.count,Ya,zn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return s[l]=a,s.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ms=new Fi,Jp=new ce(.5,.5),na=new W,bs=class{constructor(t=new ei,e=new ei,n=new ei,i=new ei,s=new ei,o=new ei){this.planes=[t,e,n,i,s,o]}set(t,e,n,i,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let i=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],p=s[8],_=s[9],m=s[10],g=s[11],v=s[12],R=s[13],M=s[14],I=s[15];if(i[0].setComponents(c-o,f-u,g-p,I-v).normalize(),i[1].setComponents(c+o,f+u,g+p,I+v).normalize(),i[2].setComponents(c+a,f+d,g+_,I+R).normalize(),i[3].setComponents(c-a,f-d,g-_,I-R).normalize(),n)i[4].setComponents(l,h,m,M).normalize(),i[5].setComponents(c-l,f-h,g-m,I-M).normalize();else if(i[4].setComponents(c-l,f-h,g-m,I-M).normalize(),e===qn)i[5].setComponents(c+l,f+h,g+m,I+M).normalize();else if(e===Hr)i[5].setComponents(l,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ms.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ms.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ms)}intersectsSprite(t){Ms.center.set(0,0,0);let e=Jp.distanceTo(t.center);return Ms.radius=.7071067811865476+e,Ms.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ms)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(na.x=i.normal.x>0?t.max.x:t.min.x,na.y=i.normal.y>0?t.max.y:t.min.y,na.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(na)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new ve,Aa=class r{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];Zu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0&&(n[i]=new bs),n[i].setFromProjectionMatrix(Zu,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new bs),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new r().copy(this)}};var Ea=class extends Ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ju=new ve,Hc=new lr,ia=new Fi,sa=new W,Zr=class extends ni{constructor(t=new dn,e=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(i),ia.radius+=s,t.ray.intersectsSphere(ia)===!1)return;ju.copy(i).invert(),Hc.copy(t.ray).applyMatrix4(ju);let a=s/i.getMaxScaleOnAxis(),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let p=h,_=f;p<_;p++){let m=c.getX(p);sa.fromBufferAttribute(d,m),$u(sa,m,l,i,t,e,this)}}else{let h=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let p=h,_=f;p<_;p++)sa.fromBufferAttribute(d,p),$u(sa,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function $u(r,t,e,n,i,s,o){let a=Hc.distanceSqToPoint(r);if(a<e){let l=new W;Hc.closestPointToPoint(r,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var jr=class extends yn{constructor(t=[],e=Oi,n,i,s,o,a,l,c,u){super(t,e,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cr=class extends yn{constructor(t,e,n,i,s,o,a,l,c){super(t,e,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var si=class extends yn{constructor(t,e,n=On,i,s,o,a=Le,l=Le,c,u=mi,d=1){if(u!==mi&&u!==_i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},$r=class extends si{constructor(t,e=On,n=Oi,i,s,o=Le,a=Le,l,c=mi){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,i,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bi=class r extends dn{constructor(t=1,e=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};let a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,e,t,o,s,0),p("z","y","x",1,-1,n,e,-t,o,s,1),p("x","z","y",1,1,t,n,e,i,o,2),p("x","z","y",1,-1,t,n,-e,i,o,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(d,2));function p(_,m,g,v,R,M,I,b,x,T,B){let N=M/x,k=I/T,X=M/2,D=I/2,O=b/2,z=x+1,H=T+1,Y=0,j=0,Z=new W;for(let at=0;at<H;at++){let bt=at*k-D;for(let dt=0;dt<z;dt++){let Ft=dt*N-X;Z[_]=Ft*v,Z[m]=bt*R,Z[g]=O,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[g]=b>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(dt/x),d.push(1-at/T),Y+=1}}for(let at=0;at<T;at++)for(let bt=0;bt<x;bt++){let dt=h+bt+z*at,Ft=h+bt+z*(at+1),et=h+(bt+1)+z*(at+1),_t=h+(bt+1)+z*at;l.push(dt,Ft,_t),l.push(Ft,et,_t),j+=6}a.addGroup(f,j,B),f+=j,h+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Kr=class r extends dn{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new W,u=new ce;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[h]/t+1)/2,u.y=(o[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Ta=class r extends dn{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Ze(s,3)),this.setAttribute("normal",new Ze(s.slice(),3)),this.setAttribute("uv",new Ze(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let R=new W,M=new W,I=new W;for(let b=0;b<e.length;b+=3)f(e[b+0],R),f(e[b+1],M),f(e[b+2],I),l(R,M,I,v)}function l(v,R,M,I){let b=I+1,x=[];for(let T=0;T<=b;T++){x[T]=[];let B=v.clone().lerp(M,T/b),N=R.clone().lerp(M,T/b),k=b-T;for(let X=0;X<=k;X++)X===0&&T===b?x[T][X]=B:x[T][X]=B.clone().lerp(N,X/k)}for(let T=0;T<b;T++)for(let B=0;B<2*(b-T)-1;B++){let N=Math.floor(B/2);B%2===0?(h(x[T][N+1]),h(x[T+1][N]),h(x[T][N])):(h(x[T][N+1]),h(x[T+1][N+1]),h(x[T+1][N]))}}function c(v){let R=new W;for(let M=0;M<s.length;M+=3)R.x=s[M+0],R.y=s[M+1],R.z=s[M+2],R.normalize().multiplyScalar(v),s[M+0]=R.x,s[M+1]=R.y,s[M+2]=R.z}function u(){let v=new W;for(let R=0;R<s.length;R+=3){v.x=s[R+0],v.y=s[R+1],v.z=s[R+2];let M=m(v)/2/Math.PI+.5,I=g(v)/Math.PI+.5;o.push(M,1-I)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let R=o[v+0],M=o[v+2],I=o[v+4],b=Math.max(R,M,I),x=Math.min(R,M,I);b>.9&&x<.1&&(R<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function h(v){s.push(v.x,v.y,v.z)}function f(v,R){let M=v*3;R.x=t[M+0],R.y=t[M+1],R.z=t[M+2]}function p(){let v=new W,R=new W,M=new W,I=new W,b=new ce,x=new ce,T=new ce;for(let B=0,N=0;B<s.length;B+=9,N+=6){v.set(s[B+0],s[B+1],s[B+2]),R.set(s[B+3],s[B+4],s[B+5]),M.set(s[B+6],s[B+7],s[B+8]),b.set(o[N+0],o[N+1]),x.set(o[N+2],o[N+3]),T.set(o[N+4],o[N+5]),I.copy(v).add(R).add(M).divideScalar(3);let k=m(I);_(b,N+0,v,k),_(x,N+2,R,k),_(T,N+4,M,k)}}function _(v,R,M,I){I<0&&v.x===1&&(o[R]=v.x-1),M.x===0&&M.z===0&&(o[R]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}};var Ca=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(s-1);let u=n[i],h=n[i+1]-u,f=(o-u)/h;return(i+f)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),a=this.getPoint(s),l=e||(o.isVector2?new ce:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,i=[],s=[],o=[],a=new W,l=new ve;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),o[0].crossVectors(i[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(me(i[f-1].dot(i[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(i[f],s[f])}if(e===!0){let f=Math.acos(me(s[0].dot(s[t]),-1,1));f/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let p=1;p<=t;p++)s[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),o[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Sh(){let r=0,t=0,e=0,n=0;function i(s,o,a,l){r=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){i(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,i(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return r+t*s+e*o+n*a}}}var Ju=new W,Ku=new W,Uc=new Sh,Bc=new Sh,Oc=new Sh,Ki=class extends Ca{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new W){let n=e,i=this.points,s=i.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%s]:(Ku.subVectors(i[0],i[1]).add(i[0]),c=Ku);let d=i[a%s],h=i[(a+1)%s];if(this.closed||a+2<s?u=i[(a+2)%s]:(Ju.subVectors(i[s-1],i[s-2]).add(i[s-1]),u=Ju),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Uc.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,p,_,m),Bc.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,p,_,m),Oc.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),Bc.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),Oc.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return n.set(Uc.calc(l),Bc.calc(l),Oc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new W().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Qr=class r extends Ta{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Tn=class r extends dn{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=t/a,h=e/l,f=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let v=g*h-o;for(let R=0;R<c;R++){let M=R*d-s;p.push(M,-v,0),_.push(0,0,1),m.push(R/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let R=v+c*g,M=v+c*(g+1),I=v+1+c*(g+1),b=v+1+c*g;f.push(R,M,b),f.push(M,I,b)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}};var hr=class r extends dn{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new W,h=new W,f=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let v=[],R=g/n,M=o+R*a,I=t*Math.cos(M),b=Math.sqrt(t*t-I*I),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let B=T/e,N=i+B*s;d.x=-b*Math.cos(N),d.y=I,d.z=b*Math.sin(N),p.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),m.push(B+x,1-R),v.push(c++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){let R=u[g][v+1],M=u[g][v],I=u[g+1][v],b=u[g+1][v+1];(g!==0||o>0)&&f.push(R,M,b),(g!==n-1||l<Math.PI)&&f.push(M,I,b)}this.setIndex(f),this.setAttribute("position",new Ze(p,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Cs(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];if(Qu(i))i.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Qu(i[0])){let s=[];for(let o=0,a=i.length;o<a;o++)s[o]=i[o].clone();t[e][n]=s}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Sn(r){let t={};for(let e=0;e<r.length;e++){let n=Cs(r[e]);for(let i in n)t[i]=n[i]}return t}function Qu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Kp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function bh(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var qd={clone:Cs,merge:Sn},Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends Ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=tm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new W().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(i.value);break;case"m3":this.uniforms[n].value=new le().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ra=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ia=class extends Ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pa=class extends Ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $s(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ra(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends Qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,a=i[s],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case kc:s=t,a=2*e-n;break;case Gc:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kc:o=t,l=2*n-e;break;case Gc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),_=p*p,m=_*p,g=-h*m+2*h*_-h*p,v=(1+h)*m+(-1.5-2*h)*_+(-.5+h)*p+1,R=(-1-f)*m+(1.5+f)*_+.5*p,M=f*m-f*_;for(let I=0;I!==a;++I)s[I]=g*o[u+I]+v*o[c+I]+R*o[l+I]+M*o[d+I];return s}},Na=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},Da=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends Qi{interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-e)/(i-e),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let h=a*2,f=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=f*h+p*2,v=d[g],R=d[g+1],M=t*h+p*2,I=u[M],b=u[M+1],x=nm(n,e,v,I,i);s[p]=Xd(x,_,R,b,m)}return s}};function Xd(r,t,e,n,i){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*n+r*r*r*i}function em(r,t,e,n,i){let s=1-r;return 3*s*s*(e-t)+6*s*r*(n-e)+3*r*r*(i-n)}function nm(r,t,e,n,i){let s=(r-t)/(i-t);for(let o=0;o<8;o++){let a=Xd(s,t,e,n,i)-r;if(Math.abs(a)<1e-10)break;let l=em(s,t,e,n,i);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var Un=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$s(e,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:$s(t.times,Array),values:$s(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ra(t.settings)&&(n.settings={inTangents:$s(t.settings.inTangents,Array),outTangents:$s(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case ca:e=this.InterpolantFactoryMethodSmooth;break;case zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ca;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ra(this.settings)&&(td(this.settings.inTangents,t),td(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ra(this.settings)&&(ed(this.settings.inTangents,t),ed(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){te("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Cp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ca,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(i)l=!0;else{let d=a*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let _=e[d+p];if(_!==e[h+p]||_!==e[f+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ra(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function td(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]+=t}function ed(r,t){for(let e=0,n=r.length;e!==n;e+=2)r[e]*=t}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=ya;var ts=class extends Un{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Vr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}};Ua.prototype.ValueTypeName="color";var Ba=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}};Ba.prototype.ValueTypeName="number";var Oa=class extends Qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let u=c+a;c!==u;c+=4)nn.slerpFlat(s,0,o,c-a,o,c,l);return s}},to=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};to.prototype.ValueTypeName="quaternion";to.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Un{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Vr;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends Un{constructor(t,e,n,i){super(t,e,n,i)}};za.prototype.ValueTypeName="vector";var ua={enabled:!1,files:{},add:function(r,t){this.enabled!==!1&&(nd(r)||(this.files[r]=t))},get:function(r){if(this.enabled!==!1&&!nd(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function nd(r){try{let t=r.slice(r.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Va=class{constructor(t,e,n){let i=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,s===!1&&i.onStart!==void 0&&i.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yd=new Va,ur=class{constructor(t){this.manager=t!==void 0?t:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=new WeakMap,ka=class extends ur{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=ua.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let d=Js.get(o);d===void 0&&(d=[],Js.set(o,d)),d.push({onLoad:e,onError:i})}return o}let a=ir("img");function l(){u(),e&&e(this);let d=Js.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Js.delete(this),s.manager.itemEnd(t)}function c(d){u(),i&&i(d),ua.remove(`image:${t}`);let h=Js.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Js.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ua.add(`image:${t}`,a),s.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var eo=class extends ur{constructor(t){super(t)}load(t,e,n,i){let s=new yn,o=new ka(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,i),s}};var oa=new W,aa=new nn,di=new W,no=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,aa,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,aa,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(oa,aa,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,aa,di.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ji=new W,id=new ce,sd=new ce,En=class extends no{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ma*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ma*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,id,sd),e.subVectors(sd,id)}setViewOffset(t,e,n,i,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ws=class extends no{constructor(t=-1,e=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var dr=class extends dn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ks=-90,Qs=1,fr=class extends ni{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new En(Ks,Qs,t,e);i.layers=this.layers,this.add(i);let s=new En(Ks,Qs,t,e);s.layers=this.layers,this.add(s);let o=new En(Ks,Qs,t,e);o.layers=this.layers,this.add(o);let a=new En(Ks,Qs,t,e);a.layers=this.layers,this.add(a);let l=new En(Ks,Qs,t,e);l.layers=this.layers,this.add(l);let c=new En(Ks,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ga=class extends En{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var wh="\\[\\]\\.:\\/",im=new RegExp("["+wh+"]","g"),Ah="[^"+wh+"]",sm="[^"+wh.replace("\\.","")+"]",rm=/((?:WC+[\/:])*)/.source.replace("WC",Ah),om=/(WCOD+)?/.source.replace("WCOD",sm),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),lm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),cm=new RegExp("^"+rm+om+am+lm+"$"),hm=["material","materials","bones","map"],la=["__proto__","constructor","prototype"],Wc=class{constructor(t,e,n){let i=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(im,"")}static parseTrackName(t){let e=cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);hm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(la.includes(n)||la.includes(e.objectIndex)||la.includes(i)||la.includes(s)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}if(o[s]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Wc;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LM=new Float32Array(1);var rd=new ve,io=class{constructor(t,e,n=0,i=1/0){this.ray=new lr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return rd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(rd),this}intersectObject(t,e=!0,n=[]){return qc(t,this,n,e),n.sort(od),n}intersectObjects(t,e=!0,n=[]){for(let i=0,s=t.length;i<s;i++)qc(t[i],this,n,e);return n.sort(od),n}};function od(r,t){return r.distance-t.distance}function qc(r,t,e,n){let i=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)qc(s[o],t,e,!0)}}var Xc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}};function Eh(r,t,e,n){let i=um(n);switch(e){case fh:return r*t;case Ya:return r*t/i.components*i.byteLength;case Za:return r*t/i.components*i.byteLength;case ss:return r*t*2/i.components*i.byteLength;case ja:return r*t*2/i.components*i.byteLength;case ph:return r*t*3/i.components*i.byteLength;case ai:return r*t*4/i.components*i.byteLength;case $a:return r*t*4/i.components*i.byteLength;case ao:case lo:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case co:case ho:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ka:case tl:return Math.max(r,16)*Math.max(t,8)/4;case Ja:case Qa:return Math.max(r,8)*Math.max(t,8)/2;case el:case nl:case sl:case rl:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case il:case uo:case ol:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case cl:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case ul:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case fl:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case pl:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ml:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case gl:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case xl:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case vl:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case _l:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case yl:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ml:case Sl:case bl:return Math.ceil(r/4)*Math.ceil(t/4)*16;case wl:case Al:return Math.ceil(r/4)*Math.ceil(t/4)*8;case fo:case El:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function um(r){switch(r){case Bn:case ch:return{byteLength:1,components:1};case gr:case hh:case oi:return{byteLength:2,components:1};case qa:case Xa:return{byteLength:2,components:4};case On:case Wa:case zn:return{byteLength:4,components:1};case uh:case dh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function gf(){let r=null,t=!1,e=null,n=null;function i(s,o){n=r.requestAnimationFrame(i),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function fm(r){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=r.createBuffer();r.bindBuffer(c,f),r.bufferData(c,u,d),l.onUploadCallback();let p;if(u instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=r.HALF_FLOAT;else if(u instanceof Uint16Array)p=r.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=r.SHORT;else if(u instanceof Uint32Array)p=r.UNSIGNED_INT;else if(u instanceof Int32Array)p=r.INT;else if(u instanceof Int8Array)p=r.BYTE;else if(u instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(r.bindBuffer(u,l),h.length===0)r.bufferSubData(u,0,d);else{h.sort(i);let f=0;for(let p=1;p<h.length;p++){let _=h[f],m=h[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,_=h.length;p<_;p++){let m=h[p];r.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(r.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Em=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,Cm=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tg=`#ifdef USE_GRADIENTMAP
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
}`,eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,og=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,dg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Eg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ug=`#ifdef USE_NORMALMAP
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
#endif`,Bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kg=`float getShadowMask() {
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
}`,Qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform float backgroundBlurriness;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,V0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,W0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:xm,alphatest_fragment:vm,alphatest_pars_fragment:_m,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:bm,begin_vertex:wm,beginnormal_vertex:Am,bsdfs:Em,iridescence_fragment:Tm,bumpmap_pars_fragment:Cm,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Nm,color_pars_fragment:Dm,color_pars_vertex:Fm,color_vertex:Um,common:Bm,defaultnormal_vertex:Om,displacementmap_pars_vertex:zm,displacementmap_vertex:Vm,emissivemap_fragment:km,emissivemap_pars_fragment:Gm,colorspace_fragment:Hm,colorspace_pars_fragment:Wm,envmap_fragment:qm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:Ym,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:rg,envmap_vertex:jm,fog_vertex:$m,fog_pars_vertex:Jm,fog_fragment:Km,fog_pars_fragment:Qm,gradientmap_pars_fragment:tg,lightmap_pars_fragment:eg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:og,lights_toon_pars_fragment:ag,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:dg,lights_fragment_maps:fg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:xg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:_g,map_fragment:yg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:bg,metalnessmap_fragment:wg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Eg,morphcolor_vertex:Tg,morphnormal_vertex:Cg,morphtarget_pars_vertex:Rg,morphtarget_vertex:Ig,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Ng,normal_pars_vertex:Dg,normal_vertex:Fg,normalmap_pars_fragment:Ug,clearcoat_normal_fragment_begin:Bg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Vg,opaque_fragment:kg,packing:Gg,premultiplied_alpha_fragment:Hg,project_vertex:Wg,dithering_fragment:qg,dithering_pars_fragment:Xg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:jg,shadowmap_pars_vertex:$g,shadowmap_vertex:Jg,shadowmask_pars_fragment:Kg,skinbase_vertex:Qg,skinning_pars_vertex:t0,skinning_vertex:e0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:o0,transmission_fragment:a0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:x0,cube_frag:v0,depth_vert:_0,depth_frag:y0,distance_vert:M0,distance_frag:S0,equirect_vert:b0,equirect_frag:w0,linedashed_vert:A0,linedashed_frag:E0,meshbasic_vert:T0,meshbasic_frag:C0,meshlambert_vert:R0,meshlambert_frag:I0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:N0,meshnormal_frag:D0,meshphong_vert:F0,meshphong_frag:U0,meshphysical_vert:B0,meshphysical_frag:O0,meshtoon_vert:z0,meshtoon_frag:V0,points_vert:k0,points_frag:G0,shadow_vert:H0,shadow_frag:W0,sprite_vert:q0,sprite_frag:X0},xo=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new jr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Bi(5,5,5),s=new je({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:As});s.uniforms.tEquirect.value=e;let o=new Ve(i,s),a=e.minFilter;return e.minFilter===ri&&(e.minFilter=tn),new fr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(s)}},Pl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Ve(new Bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=jd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(r,t,e){return new xo(r,{minFilter:ri,generateMipmaps:t,type:oi,colorSpace:kr,depthBuffer:e})}function vr(r,t,e){return new je({name:r,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:Cn,blending:As,depthTest:!1,depthWrite:!1})}function Zd(r){return vr(r+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function jd(r){return vr(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Y0=256,$d=256,Z0=512,Rh=class{constructor(t){this._cubeMapGenerator=new Pl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Cl(6/s),16),Y0),a=Math.min(2*o,$d),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ll(o,!1,!1),n.texture.minFilter=tn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=j0());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Oi||t.mapping===is?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Cl(i),$d),Z0);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(s,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function j0(){return vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Bt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Mi={basic:{uniforms:Sn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Sn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Sn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Sn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Sn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new _e(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Sn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Sn([Bt.points,Bt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Sn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Sn([Bt.common,Bt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Sn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Sn([Bt.sprite,Bt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Sn([Bt.common,Bt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Sn([Bt.lights,Bt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Mi.physical={uniforms:Sn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Rl={r:0,b:0,g:0},$0=new ve,xf=new le;xf.set(-1,0,0,0,1,0,0,0,1);function J0(r,t,e,n,i,s){let o=new _e(0),a=i===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,p=null;function _(I){let b=I.isScene===!0?I.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Oi||x===is||x===ro||x===oo)&&I.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(I):b=t.get(b)}return b}function m(I){let b=I.background,x=f.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(I,x));let T=I.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==T){let B=b.image;if(!(B&&(b.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;p===null&&(p=new Rh(r)),x.renderTarget=p.fromTexture(b,T,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(I){let b=!1,x=_(I);x===null?R(o,a):x&&x.isColor&&(R(x,1),b=!0);let T=r.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(I,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new Ve(new Bi(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Cs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,B,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xf),c.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ae,(u!==x||d!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=r.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ve(new Tn(2,2),new je({name:"BackgroundMaterial",uniforms:Cs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(x.colorSpace)!==Ae,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=r.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function R(I,b){I.getRGB(Rl,bh(r)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,b,s)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(I,b=1){o.set(I),a=b,R(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,R(o,a)},render:g,addToRenderList:v,dispose:M}}function K0(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=h(null),s=i,o=!1;function a(k,X,D,O,z){let H=!1,Y=d(k,O,D,X);s!==Y&&(s=Y,c(s.object)),H=f(k,O,D,z),H&&p(k,O,D,z),z!==null&&t.update(z,r.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,M(k,X,D,O),z!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return r.createVertexArray()}function c(k){return r.bindVertexArray(k)}function u(k){return r.deleteVertexArray(k)}function d(k,X,D,O){let z=O.wireframe===!0,H=n[X.id];H===void 0&&(H={},n[X.id]=H);let Y=k.isInstancedMesh===!0?k.id:0,j=H[Y];j===void 0&&(j={},H[Y]=j);let Z=j[D.id];Z===void 0&&(Z={},j[D.id]=Z);let at=Z[z];return at===void 0&&(at=h(l()),Z[z]=at),at}function h(k){let X=[],D=[],O=[];for(let z=0;z<e;z++)X[z]=0,D[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:D,attributeDivisors:O,object:k,attributes:{},index:null}}function f(k,X,D,O){let z=s.attributes,H=X.attributes,Y=0,j=D.getAttributes();for(let Z in j)if(j[Z].location>=0){let bt=z[Z],dt=H[Z];if(dt===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(dt=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(dt=k.instanceColor)),bt===void 0||bt.attribute!==dt||dt&&bt.data!==dt.data)return!0;Y++}return s.attributesNum!==Y||s.index!==O}function p(k,X,D,O){let z={},H=X.attributes,Y=0,j=D.getAttributes();for(let Z in j)if(j[Z].location>=0){let bt=H[Z];bt===void 0&&(Z==="instanceMatrix"&&k.instanceMatrix&&(bt=k.instanceMatrix),Z==="instanceColor"&&k.instanceColor&&(bt=k.instanceColor));let dt={};dt.attribute=bt,bt&&bt.data&&(dt.data=bt.data),z[Z]=dt,Y++}s.attributes=z,s.attributesNum=Y,s.index=O}function _(){let k=s.newAttributes;for(let X=0,D=k.length;X<D;X++)k[X]=0}function m(k){g(k,0)}function g(k,X){let D=s.newAttributes,O=s.enabledAttributes,z=s.attributeDivisors;D[k]=1,O[k]===0&&(r.enableVertexAttribArray(k),O[k]=1),z[k]!==X&&(r.vertexAttribDivisor(k,X),z[k]=X)}function v(){let k=s.newAttributes,X=s.enabledAttributes;for(let D=0,O=X.length;D<O;D++)X[D]!==k[D]&&(r.disableVertexAttribArray(D),X[D]=0)}function R(k,X,D,O,z,H,Y){Y===!0?r.vertexAttribIPointer(k,X,D,z,H):r.vertexAttribPointer(k,X,D,O,z,H)}function M(k,X,D,O){_();let z=O.attributes,H=D.getAttributes(),Y=X.defaultAttributeValues;for(let j in H){let Z=H[j];if(Z.location>=0){let at=z[j];if(at===void 0&&(j==="instanceMatrix"&&k.instanceMatrix&&(at=k.instanceMatrix),j==="instanceColor"&&k.instanceColor&&(at=k.instanceColor)),at!==void 0){let bt=at.normalized,dt=at.itemSize,Ft=t.get(at);if(Ft===void 0)continue;let et=Ft.buffer,_t=Ft.type,yt=Ft.bytesPerElement,Mt=_t===r.INT||_t===r.UNSIGNED_INT||at.gpuType===Wa;if(at.isInterleavedBufferAttribute){let wt=at.data,$t=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,de=at.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Ot=0;Ot<Z.locationSize;Ot++)g(Z.location+Ot,wt.meshPerAttribute);k.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Ot=0;Ot<Z.locationSize;Ot++)m(Z.location+Ot);r.bindBuffer(r.ARRAY_BUFFER,et);for(let Ot=0;Ot<Z.locationSize;Ot++)R(Z.location+Ot,dt/Z.locationSize,_t,bt,$t*yt,(de+dt/Z.locationSize*Ot)*yt,Mt)}else{if(at.isInstancedBufferAttribute){for(let wt=0;wt<Z.locationSize;wt++)g(Z.location+wt,at.meshPerAttribute);k.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let wt=0;wt<Z.locationSize;wt++)m(Z.location+wt);r.bindBuffer(r.ARRAY_BUFFER,et);for(let wt=0;wt<Z.locationSize;wt++)R(Z.location+wt,dt/Z.locationSize,_t,bt,dt*yt,dt/Z.locationSize*wt*yt,Mt)}}else if(Y!==void 0){let bt=Y[j];if(bt!==void 0)switch(bt.length){case 2:r.vertexAttrib2fv(Z.location,bt);break;case 3:r.vertexAttrib3fv(Z.location,bt);break;case 4:r.vertexAttrib4fv(Z.location,bt);break;default:r.vertexAttrib1fv(Z.location,bt)}}}}v()}function I(){B();for(let k in n){let X=n[k];for(let D in X){let O=X[D];for(let z in O){let H=O[z];for(let Y in H)u(H[Y].object),delete H[Y];delete O[z]}}delete n[k]}}function b(k){if(n[k.id]===void 0)return;let X=n[k.id];for(let D in X){let O=X[D];for(let z in O){let H=O[z];for(let Y in H)u(H[Y].object),delete H[Y];delete O[z]}}delete n[k.id]}function x(k){for(let X in n){let D=n[X];for(let O in D){let z=D[O];if(z[k.id]===void 0)continue;let H=z[k.id];for(let Y in H)u(H[Y].object),delete H[Y];delete z[k.id]}}}function T(k){for(let X in n){let D=n[X],O=k.isInstancedMesh===!0?k.id:0,z=D[O];if(z!==void 0){for(let H in z){let Y=z[H];for(let j in Y)u(Y[j].object),delete Y[j];delete z[H]}delete D[O],Object.keys(D).length===0&&delete n[X]}}}function B(){N(),o=!0,s!==i&&(s=i,c(s.object))}function N(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:B,resetDefaultState:N,dispose:I,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Q0(r,t,e){let n;function i(l){n=l}function s(l,c){r.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,u){u!==0&&(r.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function a(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function tx(r,t,e,n){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==ai&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Bn&&x!==zn&&!T&&n.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(se("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),v=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),R=r.getParameter(r.MAX_VARYING_VECTORS),M=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),I=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:R,maxFragmentUniforms:M,maxSamples:I,samples:b}}function ex(r){let t=this,e=null,n=0,i=!1,s=!1,o=new ei,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||i;return i=h,n=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!i||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:n,R=v*4,M=g.clippingState||null;l.value=M,M=u(p,h,R,f);for(let I=0;I!==R;++I)M[I]=e[I];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=h.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,M=f;R!==_;++R,M+=4)o.copy(d[R]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Jd=256,nx=3,ix=20,vf=256,_f=16,sx=3,rx=new W,ox=new _e,Nl=class r{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:o=256,position:a=rx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(ox));let m=new fr(n,i,u);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Jd,Cl(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===is?this._setSize(t.image.length===0?Jd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ll(t,!1,!1),n=Math.log2(t)-nx;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=lx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/_f);for(let o=0;o<=n;o++){let a=r.lodToRoughness(o,n);if(o>n-sx)s.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(vf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cx());let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}};function ax(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vf}u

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
	`)}function lx(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_f}},`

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
	`)}function cx(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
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
	`)}function hx(r){let t=new WeakMap,e=new WeakMap,n=null;function i(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===ro||f===oo)if(t.has(h)){let p=t.get(h).texture;return a(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new xo(p.height);return _.fromEquirectangularTexture(r,h),t.set(h,_),h.addEventListener("dispose",c),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===ro||f===oo,_=f===Oi||f===is;if(p||_){let m=e.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Nl(r)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Nl(r)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,e.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function a(h,f){return f===ro?h.mapping=Oi:f===oo&&(h.mapping=is),h}function l(h){let f=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&f++;return f===p}function c(h){let f=h.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function ux(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=r.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&pi("WebGLRenderer: "+n+" extension not supported."),i}}}function dx(r,t,e,n){let i={},s=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=s.get(p);_&&(t.remove(_),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)t.update(_[m],r.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,R=m.count>=65535?Yr:Xr,M=new R(Math.ceil(v/3)*6,1),I=M.array;if(_!==null){let x=_.array;g=_.version;for(let T=0,B=0;T<v;T+=3){let N=x[T+0],k=x[T+1],X=x[T+2];I[B++]=N,I[B++]=k,I[B++]=k,I[B++]=X,I[B++]=X,I[B++]=N}}else{g=m.version;for(let x=0,T=0;x<v;x+=3){let B=x+0,N=x+1,k=x+2;I[T++]=B,I[T++]=N,I[T++]=N,I[T++]=k,I[T++]=k,I[T++]=B}}M.version=g;let b=s.get(p);b&&t.remove(b),s.set(p,M)}function h(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return s.get(p)}function f(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function fx(r,t,e){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){r.drawElements(n,h,s,d*o),e.update(h,n,1)}function c(d,h,f){f!==0&&(r.drawElementsInstanced(n,h,s,d*o,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,d,0,f);let _=0;for(let m=0;m<f;m++)_+=h[m];e.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function px(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:te("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function mx(r,t,e){let n=new WeakMap,i=new Me;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(a);if(h===void 0||h.count!==d){let B=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],R=0;f===!0&&(R=1),p===!0&&(R=2),_===!0&&(R=3);let M=a.attributes.position.count*R,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*I*4*d),x=new Wr(b,M,I,d);x.type=zn,x.needsUpdate=!0;let T=R*4;for(let N=0;N<d;N++){let k=m[N],X=g[N],D=v[N],O=M*I*4*N;for(let z=0;z<k.count;z++){let H=z*T;f===!0&&(i.fromBufferAttribute(k,z),b[O+H+0]=i.x,b[O+H+1]=i.y,b[O+H+2]=i.z,b[O+H+3]=0),p===!0&&(i.fromBufferAttribute(X,z),b[O+H+4]=i.x,b[O+H+5]=i.y,b[O+H+6]=i.z,b[O+H+7]=0),_===!0&&(i.fromBufferAttribute(D,z),b[O+H+8]=i.x,b[O+H+9]=i.y,b[O+H+10]=i.z,b[O+H+11]=D.itemSize===4?i.w:1)}}h={count:d,texture:x,size:new ce(M,I)},n.set(a,h),a.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:s}}function gx(r,t,e,n,i){let s=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==u&&(t.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:o,dispose:a}}var xx={[th]:"LINEAR_TONE_MAPPING",[eh]:"REINHARD_TONE_MAPPING",[nh]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[rh]:"AGX_TONE_MAPPING",[oh]:"NEUTRAL_TONE_MAPPING",[sh]:"CUSTOM_TONE_MAPPING"};function vx(r,t,e,n,i,s){let o=new Mn(t,e,{type:r,depthBuffer:i,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new dn;u.setAttribute("position",new Ze([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ze([0,2,0,0,2,0],2));let d=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ve(u,d),f=new ws(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,R=[],M=!1,I=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let T=0;T<R.length;T++){let B=R[T];B.setSize&&B.setSize(b,x)}},this.setEffects=function(b){R=b,M=R.length>0&&R[0].isRenderPass===!0;let x=o.width,T=o.height;R.length>0&&a===null&&(a=new Mn(x,T,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new Mn(x,T,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let B=i===!0&&R.some(N=>N.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&c===null&&(c=new si(x,T),s===!0&&(c.format=_i,c.type=Ts)),o.dispose(),o.depthTexture=B?c:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let N=0;N<R.length;N++){let k=R[N];k.setSize&&k.setSize(x,T),B&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(b,x){if(m||b.toneMapping===Zn&&R.length===0)return!1;if(v=x,x!==null){let T=x.width,B=x.height;(o.width!==T||o.height!==B)&&this.setSize(T,B)}return M===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Zn,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,m=!0;let x=performance.now(),T=(x-I)/1e3;I=x;let B=o,N=a;for(let k=0;k<R.length;k++){let X=R[k];X.enabled!==!1&&(X.render(b,N,B,T),X.needsSwap!==!1&&(B=N,N=N===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},xe.getTransfer(p)===Ae&&(d.defines.SRGB_TRANSFER="");let k=xx[_];k&&(d.defines[k]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=B.texture,b.setRenderTarget(v),b.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var yf=new yn,Mf=new si(1,1),Sf=new $r(1),bf=new Wr,wf=new wa,Af=new jr,Kd=[],Qd=[],tf=new Float32Array(16),ef=new Float32Array(9),nf=new Float32Array(4);function _r(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Kd[i];if(s===void 0&&(s=new Float32Array(i),Kd[i]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function rn(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function on(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function Fl(r,t){let e=Qd[t];e===void 0&&(e=new Int32Array(t),Qd[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function _x(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function yx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;r.uniform2fv(this.addr,t),on(e,t)}}function Mx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;r.uniform3fv(this.addr,t),on(e,t)}}function Sx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;r.uniform4fv(this.addr,t),on(e,t)}}function bx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;nf.set(n),r.uniformMatrix2fv(this.addr,!1,nf),on(e,n)}}function wx(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;ef.set(n),r.uniformMatrix3fv(this.addr,!1,ef),on(e,n)}}function Ax(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;tf.set(n),r.uniformMatrix4fv(this.addr,!1,tf),on(e,n)}}function Ex(r,t){let e=this.cache;t=Number(t),e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Tx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;r.uniform2iv(this.addr,t),on(e,t)}}function Cx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;r.uniform3iv(this.addr,t),on(e,t)}}function Rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;r.uniform4iv(this.addr,t),on(e,t)}}function Ix(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Px(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;r.uniform2uiv(this.addr,t),on(e,t)}}function Lx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;r.uniform3uiv(this.addr,t),on(e,t)}}function Nx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;r.uniform4uiv(this.addr,t),on(e,t)}}function Ul(r){return r.version===0&&(r.compareFunction=vh,r.needsUpdate=!0),r}function Dx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?s=Ul(Mf):s=yf,e.setTexture2D(t||s,i)}function Fx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||wf,i)}function Ux(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=Ul(Sf):s=Af,e.setTextureCube(t||s,i)}function Bx(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||bf,i)}function Ox(r){switch(r){case 5126:return _x;case 35664:return yx;case 35665:return Mx;case 35666:return Sx;case 35674:return bx;case 35675:return wx;case 35676:return Ax;case 5124:case 35670:return Ex;case 35667:case 35671:return Tx;case 35668:case 35672:return Cx;case 35669:case 35673:return Rx;case 5125:return Ix;case 36294:return Px;case 36295:return Lx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Fx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Bx}}function zx(r,t){r.uniform1fv(this.addr,t)}function Vx(r,t){let e=_r(t,this.size,2);r.uniform2fv(this.addr,e)}function kx(r,t){let e=_r(t,this.size,3);r.uniform3fv(this.addr,e)}function Gx(r,t){let e=_r(t,this.size,4);r.uniform4fv(this.addr,e)}function Hx(r,t){let e=_r(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Wx(r,t){let e=_r(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function qx(r,t){let e=_r(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Xx(r,t){r.uniform1iv(this.addr,t)}function Yx(r,t){r.uniform2iv(this.addr,t)}function Zx(r,t){r.uniform3iv(this.addr,t)}function jx(r,t){r.uniform4iv(this.addr,t)}function $x(r,t){r.uniform1uiv(this.addr,t)}function Jx(r,t){r.uniform2uiv(this.addr,t)}function Kx(r,t){r.uniform3uiv(this.addr,t)}function Qx(r,t){r.uniform4uiv(this.addr,t)}function tv(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=Ul(Mf):o=yf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,s[a])}function ev(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||wf,s[o])}function nv(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=Ul(Sf):o=Af;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,s[a])}function iv(r,t,e){let n=this.cache,i=t.length,s=Fl(e,i);rn(n,s)||(r.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||bf,s[o])}function sv(r){switch(r){case 5126:return zx;case 35664:return Vx;case 35665:return kx;case 35666:return Gx;case 35674:return Hx;case 35675:return Wx;case 35676:return qx;case 5124:case 35670:return Xx;case 35667:case 35671:return Yx;case 35668:case 35672:return Zx;case 35669:case 35673:return jx;case 5125:return $x;case 36294:return Jx;case 36295:return Kx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var Ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ox(e.type)}},Ph=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let a=i[s];a.setValue(t,e[a.id],n)}}},Th=/(\w+)(\])?(\[|\.)?/g;function sf(r,t){r.seq.push(t),r.map[t.id]=t}function rv(r,t,e){let n=r.name,i=n.length;for(Th.lastIndex=0;;){let s=Th.exec(n),o=Th.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){sf(e,c===void 0?new Ih(a,r,t):new Ph(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new Lh(a),sf(e,d)),e=d}}}var xr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);rv(a,l,this)}let i=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):s.push(o);i.length>0&&(this.seq=i.concat(s))}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function rf(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var ov=37297,av=0;function lv(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=i;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var of=new le;function cv(r){xe._getMatrix(of,xe.workingColorSpace,r);let t=`mat3( ${of.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(r)){case Gr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function af(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+lv(r.getShaderSource(t),a)}else return s}function hv(r,t){let e=cv(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uv={[th]:"Linear",[eh]:"Reinhard",[nh]:"Cineon",[ih]:"ACESFilmic",[rh]:"AgX",[oh]:"Neutral",[sh]:"Custom"};function dv(r,t){let e=uv[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new W;function fv(){xe.getLuminanceCoefficients(Il);let r=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pv(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function mv(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gv(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function go(r){return r!==""}function lf(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cf(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var xv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nh(r){return r.replace(xv,vv)}function vv(r,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nh(e)}var _v=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(r){return r.replace(_v,yv)}function yv(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function uf(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var Mv={[so]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function Sv(r){return Mv[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bv={[is]:"ENVMAP_MODE_REFRACTION"};function wv(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":bv[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Av={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[Cd]:"ENVMAP_BLENDING_MIX",[Rd]:"ENVMAP_BLENDING_ADD"};function Ev(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Av[r.combine]||"ENVMAP_BLENDING_NONE"}function Tv(r,t,e,n){let i=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Sv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=wv(e),d=Ev(e),h=pv(e),f=mv(s),p=i.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(go).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(go).join(`
`),m.length>0&&(m+=`
`)):(_=[uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),m=[uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?ue.tonemapping_pars_fragment:"",e.toneMapping!==Zn?dv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,hv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(go).join(`
`)),o=Nh(o),o=lf(o,e),o=cf(o,e),a=Nh(a),a=lf(a,e),a=cf(a,e),o=hf(o),a=hf(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+_+o,R=g+m+a,M=rf(i,i.VERTEX_SHADER,v),I=rf(i,i.FRAGMENT_SHADER,R);i.attachShader(p,M),i.attachShader(p,I),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(N){if(r.debug.checkShaderErrors){let k=i.getProgramInfoLog(p)||"",X=i.getShaderInfoLog(M)||"",D=i.getShaderInfoLog(I)||"",O=k.trim(),z=X.trim(),H=D.trim(),Y=!0,j=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,M,I);else{let Z=af(i,M,"vertex"),at=af(i,I,"fragment");te("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+O+`
`+Z+`
`+at)}else O!==""?se("WebGLProgram: Program Info Log:",O):(z===""||H==="")&&(j=!1);j&&(N.diagnostics={runnable:Y,programLog:O,vertexShader:{log:z,prefix:_},fragmentShader:{log:H,prefix:m}})}i.deleteShader(M),i.deleteShader(I),x=new xr(i,p),T=gv(i,p)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=i.getProgramParameter(p,ov)),B},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=I,this}var Cv=0,Dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fh(t),e.set(t,n)),n}},Fh=class{constructor(t){this.id=Cv++,this.code=t,this.usedTimes=0}};function Rv(r){return r===ss||r===uo||r===fo}function Iv(r,t,e,n,i,s){let o=new or,a=new Dh,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,B,N,k,X){let D=N.fog,O=k.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=t.get(x.envMap||z,H),j=h[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&se("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let at=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,bt=at!==void 0?at.length:0,dt=0;O.morphAttributes.position!==void 0&&(dt=1),O.morphAttributes.normal!==void 0&&(dt=2),O.morphAttributes.color!==void 0&&(dt=3);let Ft,et,_t,yt;if(j){let Tt=Mi[j];Ft=Tt.vertexShader,et=Tt.fragmentShader}else{Ft=x.vertexShader,et=x.fragmentShader;let Tt=a.getVertexShaderStage(x),ie=a.getFragmentShaderStage(x);a.update(x,Tt,ie),_t=Tt.id,yt=ie.id}let Mt=r.getRenderTarget(),wt=r.state.buffers.depth.getReversed(),$t=k.isInstancedMesh===!0,de=k.isBatchedMesh===!0,Ot=!!x.map,ne=!!x.matcap,Se=!!Y,re=Se&&Y.isPMREMTexture===!0,Fe=!!x.aoMap,Te=!!x.lightMap,$e=!!x.bumpMap&&x.wireframe===!1,fe=!!x.normalMap,ln=!!x.displacementMap,A=!!x.emissiveMap,J=!!x.metalnessMap,ht=!!x.roughnessMap,lt=x.anisotropy>0,P=x.clearcoat>0,zt=x.diffuseRoughness>0,Et=x.dispersion>0,Ut=x.retroreflectivity>0,ct=x.iridescence>0,Kt=x.sheen>0,Lt=x.transmission>0,It=lt&&!!x.anisotropyMap,L=P&&!!x.clearcoatMap,S=P&&!!x.clearcoatNormalMap,q=P&&!!x.clearcoatRoughnessMap,ft=zt&&!!x.diffuseRoughnessMap,rt=ct&&!!x.iridescenceMap,mt=ct&&!!x.iridescenceThicknessMap,xt=Kt&&!!x.sheenColorMap,Q=Kt&&!!x.sheenRoughnessMap,nt=!!x.specularMap,St=!!x.specularColorMap,Rt=!!x.specularIntensityMap,U=Lt&&!!x.transmissionMap,it=Lt&&!!x.thicknessMap,ot=!!x.gradientMap,gt=!!x.alphaMap,pt=x.alphaTest>0,Nt=!!x.alphaHash,Vt=!!x.extensions,ut=Zn;x.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ut=r.toneMapping);let ae=re?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Wt={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Ft,fragmentShader:et,defines:x.defines,customVertexShaderID:_t,customFragmentShaderID:yt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:de,batchingColor:de&&k._colorsTexture!==null,instancing:$t,instancingColor:$t&&k.instanceColor!==null,instancingMorph:$t&&k.morphTexture!==null,outputColorSpace:Mt===null?r.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:ne,envMap:Se,envMapMode:Se&&Y.mapping,envMapPMREM:re,envMapMaxLod:re?ae.length-1:null,envMapSize:re?ae[0].width:null,aoMap:Fe,lightMap:Te,bumpMap:$e,normalMap:fe,displacementMap:ln,emissiveMap:A,normalMapObjectSpace:fe&&x.normalMapType===Ld,normalMapTangentSpace:fe&&x.normalMapType===mh,packedNormalMap:fe&&x.normalMapType===mh&&Rv(x.normalMap.format),metalnessMap:J,roughnessMap:ht,anisotropy:lt,anisotropyMap:It,clearcoat:P,clearcoatMap:L,clearcoatNormalMap:S,clearcoatRoughnessMap:q,diffuseRoughness:zt,diffuseRoughnessMap:ft,dispersion:Et,retroreflection:Ut,iridescence:ct,iridescenceMap:rt,iridescenceThicknessMap:mt,sheen:Kt,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:nt,specularColorMap:St,specularIntensityMap:Rt,transmission:Lt,transmissionMap:U,thicknessMap:it,gradientMap:ot,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:pt,alphaHash:Nt,combine:x.combine,mapUv:Ot&&f(x.map.channel),aoMapUv:Fe&&f(x.aoMap.channel),lightMapUv:Te&&f(x.lightMap.channel),bumpMapUv:$e&&f(x.bumpMap.channel),normalMapUv:fe&&f(x.normalMap.channel),displacementMapUv:ln&&f(x.displacementMap.channel),emissiveMapUv:A&&f(x.emissiveMap.channel),metalnessMapUv:J&&f(x.metalnessMap.channel),roughnessMapUv:ht&&f(x.roughnessMap.channel),anisotropyMapUv:It&&f(x.anisotropyMap.channel),clearcoatMapUv:L&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:nt&&f(x.specularMap.channel),specularColorMapUv:St&&f(x.specularColorMap.channel),specularIntensityMapUv:Rt&&f(x.specularIntensityMap.channel),transmissionMapUv:U&&f(x.transmissionMap.channel),thicknessMapUv:it&&f(x.thicknessMap.channel),alphaMapUv:gt&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(fe||lt),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!O.attributes.uv&&(Ot||gt),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&fe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:wt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:dt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&B.length>0,shadowMapType:r.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&xe.getTransfer(x.map.colorSpace)===Ae,decodeVideoTextureEmissive:A&&x.emissiveMap.isVideoTexture===!0&&xe.getTransfer(x.emissiveMap.colorSpace)===Ae,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===sn,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||de)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Wt.vertexUv1s=l.has(1),Wt.vertexUv2s=l.has(2),Wt.vertexUv3s=l.has(3),l.clear(),Wt}function _(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)T.push(B),T.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(m(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let T=h[x.type],B;if(T){let N=Mi[T];B=qd.clone(N.uniforms)}else B=x.uniforms;return B}function R(x,T){let B=u.get(T);return B!==void 0?++B.usedTimes:(B=new Tv(r,T,x,i),c.push(B),u.set(T,B)),B}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function I(x){a.remove(x)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:R,releaseProgram:M,releaseShaderCache:I,programs:c,dispose:b}}function Pv(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:s}}function Lv(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function df(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function ff(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,p,_,m,g){let v=r[t];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:m,group:g},r[t]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=o(h),v.groupOrder=_,v.renderOrder=h.renderOrder,v.z=m,v.group=g),t++,v}function l(h,f,p,_,m,g,v){v.reversedDepth===!0&&(m=-m);let R=a(h,f,p,_,m,g);p.transmission>0?n.push(R):p.transparent===!0?i.push(R):e.push(R)}function c(h,f,p,_,m,g){let v=a(h,f,p,_,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):e.unshift(v)}function u(h,f){e.length>1&&e.sort(h||Lv),n.length>1&&n.sort(f||df),i.length>1&&i.sort(f||df)}function d(){for(let h=t,f=r.length;h<f;h++){let p=r[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:l,unshift:c,finish:d,sort:u}}function Nv(){let r=new WeakMap;function t(n,i){let s=r.get(n),o;return s===void 0?(o=new ff,r.set(n,[o])):i>=s.length?(o=new ff,s.push(o)):o=s[i],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function Dv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new _e};break;case"SpotLight":e={position:new W,direction:new W,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new W,halfWidth:new W,halfHeight:new W};break}return r[t.id]=e,e}}}function Fv(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var Uv=0;function Bv(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function Ov(r){let t=new Dv,e=Fv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,s=new ve,o=new ve;function a(c){let u=0,d=0,h=0,f=0,p=0,_=0,m=0,g=0,v=0,R=0,M=0,I=0,b=0,x=0,T=0,B=0;c.sort(Bv);for(let k=0,X=c.length;k<X;k++){let D=c[k],O=D.color,z=D.intensity,H=D.distance,Y=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ss?Y=D.shadow.map.texture:Y=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=O.r*z,d+=O.g*z,h+=O.b*z;else if(D.isSunLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,at=e.get(D);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[p]=at,n.sunShadowMap[p]=Y;let bt=Z.getViewportCount();for(let dt=0;dt<bt;dt++)n.sunShadowMatrix[_+dt]=Z.getMatrix(dt),n.sunShadowCascade[_+dt]=Z._cascadeData[dt];_+=bt,p++}n.sun[f]=j,f++}else if(D.isDirectionalLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Z=D.shadow,at=e.get(D);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,n.directionalShadow[m]=at,n.directionalShadowMap[m]=Y,n.directionalShadowMatrix[m]=D.shadow.matrix,I++}n.directional[m]=j,m++}else if(D.isSpotLight){let j=t.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(O).multiplyScalar(z),j.distance=H,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[v]=j;let Z=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,Z.updateMatrices(D),D.castShadow&&B++),n.spotLightMatrix[v]=Z.matrix,D.castShadow){let at=e.get(D);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,n.spotShadow[v]=at,n.spotShadowMap[v]=Y,x++}v++}else if(D.isRectAreaLight){let j=t.get(D);j.color.copy(O).multiplyScalar(z),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[R]=j,R++}else if(D.isPointLight){let j=t.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let Z=D.shadow,at=e.get(D);at.shadowIntensity=Z.intensity,at.shadowBias=Z.bias,at.shadowNormalBias=Z.normalBias,at.shadowRadius=Z.radius,at.shadowMapSize=Z.mapSize,at.shadowCameraNear=Z.camera.near,at.shadowCameraFar=Z.camera.far,n.pointShadow[g]=at,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=j,g++}else if(D.isHemisphereLight){let j=t.get(D);j.skyColor.copy(D.color).multiplyScalar(z),j.groundColor.copy(D.groundColor).multiplyScalar(z),n.hemi[M]=j,M++}}R>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==R||N.hemiLength!==M||N.numSunShadows!==p||N.numDirectionalShadows!==I||N.numPointShadows!==b||N.numSpotShadows!==x||N.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=R,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-B,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=B,N.sunLength=f,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=R,N.hemiLength=M,N.numSunShadows=p,N.numDirectionalShadows=I,N.numPointShadows=b,N.numSpotShadows=x,N.numSpotMaps=T,n.version=Uv++)}function l(c,u){let d=0,h=0,f=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let v=0,R=c.length;v<R;v++){let M=c[v];if(M.isSunLight){let I=n.sun[d];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let I=n.directional[h];I.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(g),h++}else if(M.isSpotLight){let I=n.spot[p];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(i),I.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let I=n.rectArea[_];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),o.identity(),s.copy(M.matrixWorld),s.premultiply(g),o.extractRotation(s),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let I=n.point[f];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function pf(r){let t=new Ov(r),e=[],n=[],i=[];function s(d){u.camera=d,e.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):e.push(d)}function a(d){n.push(d)}function l(){t.setup(e),i.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function zv(r){let t=new WeakMap;function e(i,s=0){let o=t.get(i),a;return o===void 0?(a=new pf(r),t.set(i,[a])):s>=o.length?(a=new pf(r),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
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
}`,Gv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Hv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],mf=new ve,mo=new W,Ch=new W;function Wv(r,t,e){let n=new bs,i=new ce,s=new ce,o=new Me,a=new Ia,l=new Pa,c={},u=e.maxTextureSize,d={[ns]:Cn,[Cn]:ns,[sn]:sn},h=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Vv,fragmentShader:kv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new dn;p.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ve(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=so;let g=this.type;this.render=function(b,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===cd&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=so);let B=r.getRenderTarget(),N=r.getActiveCubeFace(),k=r.getActiveMipmapLevel(),X=r.state;X.setBlending(As),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let D=g!==this.type;D&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(z=>z.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,z=b.length;O<z;O++){let H=b[O],Y=H.shadow;if(Y===void 0){se("WebGLShadowMap:",H,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let j=Y.getFrameExtents();i.multiply(j),s.copy(Y.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/j.x),i.x=s.x*j.x,Y.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/j.y),i.y=s.y*j.y,Y.mapSize.y=s.y));let Z=r.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Z,Y.map===null||D===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===pr){if(H.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new Mn(i.x,i.y,{format:ss,type:oi,minFilter:tn,magFilter:tn,generateMipmaps:!1}),Y.map.texture.name=H.name+".shadowMap",Y.map.depthTexture=new si(i.x,i.y,zn),Y.map.depthTexture.name=H.name+".shadowMapDepth",Y.map.depthTexture.format=mi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Le,Y.map.depthTexture.magFilter=Le}else H.isPointLight?(Y.map=new xo(i.x),Y.map.depthTexture=new $r(i.x,On)):(Y.map=new Mn(i.x,i.y),Y.map.depthTexture=new si(i.x,i.y,On)),Y.map.depthTexture.name=H.name+".shadowMap",Y.map.depthTexture.format=mi,this.type===so?(Y.map.depthTexture.compareFunction=Z?xh:gh,Y.map.depthTexture.minFilter=tn,Y.map.depthTexture.magFilter=tn):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Le,Y.map.depthTexture.magFilter=Le);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==i.x||Y.map.height!==i.y)&&Y.map.setSize(i.x,i.y);let at=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();H.isPointLight!==!0&&Y.updateMatrices(H,T);let bt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let dt=0;dt<at;dt++){let Ft=Y.getCamera(dt);if(H.isPointLight){let et=Y.camera,_t=Y.matrix,yt=H.distance||et.far;yt!==et.far&&(et.far=yt,et.updateProjectionMatrix()),mo.setFromMatrixPosition(H.matrixWorld),et.position.copy(mo),Ch.copy(et.position),Ch.add(Gv[dt]),et.up.copy(Hv[dt]),et.lookAt(Ch),et.updateMatrixWorld(),_t.makeTranslation(-mo.x,-mo.y,-mo.z),mf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(mf,et.coordinateSystem,et.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)r.setRenderTarget(Y.map,dt),r.clear();else{dt===0&&(r.setRenderTarget(Y.map),r.clear());let et=Y.getViewport(dt);o.set(s.x*et.x,s.y*et.y,s.x*et.z,s.y*et.w),X.viewport(o)}n=Y.getFrustum(dt),M(x,T,Ft,H,bt,this.type)}Y.isPointLightShadow!==!0&&this.type===pr&&v(Y,T),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(B,N,k)};function v(b,x){let T=t.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Mn(i.x,i.y,{format:ss,type:oi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(x,null,T,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(x,null,T,f,_,null)}function R(b,x,T,B){let N=null,k=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(k!==void 0)N=k;else if(N=T.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let X=N.uuid,D=x.uuid,O=c[X];O===void 0&&(O={},c[X]=O);let z=O[D];z===void 0&&(z=N.clone(),O[D]=z,x.addEventListener("dispose",I)),N=z}if(N.visible=x.visible,N.wireframe=x.wireframe,B===pr?N.side=x.shadowSide!==null?x.shadowSide:x.side:N.side=x.shadowSide!==null?x.shadowSide:d[x.side],N.alphaMap=x.alphaMap,N.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,N.map=x.map,N.clipShadows=x.clipShadows,N.clippingPlanes=x.clippingPlanes,N.clipIntersection=x.clipIntersection,N.displacementMap=x.displacementMap,N.displacementScale=x.displacementScale,N.displacementBias=x.displacementBias,N.wireframeLinewidth=x.wireframeLinewidth,N.linewidth=x.linewidth,T.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let X=r.properties.get(N);X.light=T}return N}function M(b,x,T,B,N,k){if(b.visible===!1)return;if(b.layers.test(N)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&k===pr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let O=t.update(b),z=b.material;if(Array.isArray(z)){let H=O.groups;for(let Y=0,j=H.length;Y<j;Y++){let Z=H[Y],at=z[Z.materialIndex];if(at&&at.visible){let bt=R(b,at,B,k);b.onBeforeShadow(r,b,x,T,O,bt,Z),r.renderBufferDirect(T,null,O,bt,b,Z),b.onAfterShadow(r,b,x,T,O,bt,Z)}}}else if(z.visible){let H=R(b,z,B,k);b.onBeforeShadow(r,b,x,T,O,H,null),r.renderBufferDirect(T,null,O,H,b,null),b.onAfterShadow(r,b,x,T,O,H,null)}}let D=b.children;for(let O=0,z=D.length;O<z;O++)M(D[O],x,T,B,N,k)}function I(b){b.target.removeEventListener("dispose",I);for(let T in c){let B=c[T],N=b.target.uuid;N in B&&(B[N].dispose(),delete B[N])}}}function qv(r,t){function e(){let U=!1,it=new Me,ot=null,gt=new Me(0,0,0,0);return{setMask:function(pt){ot!==pt&&!U&&(r.colorMask(pt,pt,pt,pt),ot=pt)},setLocked:function(pt){U=pt},setClear:function(pt,Nt,Vt,ut,ae){ae===!0&&(pt*=ut,Nt*=ut,Vt*=ut),it.set(pt,Nt,Vt,ut),gt.equals(it)===!1&&(r.clearColor(pt,Nt,Vt,ut),gt.copy(it))},reset:function(){U=!1,ot=null,gt.set(-1,0,0,0)}}}function n(){let U=!1,it=!1,ot=null,gt=null,pt=null;return{setReversed:function(Nt){if(it!==Nt){let Vt=t.get("EXT_clip_control");Nt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT),it=Nt;let ut=pt;pt=null,this.setClear(ut)}},getReversed:function(){return it},setTest:function(Nt){Nt?wt(r.DEPTH_TEST):$t(r.DEPTH_TEST)},setMask:function(Nt){ot!==Nt&&!U&&(r.depthMask(Nt),ot=Nt)},setFunc:function(Nt){if(it&&(Nt=Hd[Nt]),gt!==Nt){switch(Nt){case da:r.depthFunc(r.NEVER);break;case fa:r.depthFunc(r.ALWAYS);break;case pa:r.depthFunc(r.LESS);break;case er:r.depthFunc(r.LEQUAL);break;case ma:r.depthFunc(r.EQUAL);break;case ga:r.depthFunc(r.GEQUAL);break;case xa:r.depthFunc(r.GREATER);break;case va:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}gt=Nt}},setLocked:function(Nt){U=Nt},setClear:function(Nt){pt!==Nt&&(pt=Nt,it&&(Nt=1-Nt),r.clearDepth(Nt))},reset:function(){U=!1,ot=null,gt=null,pt=null,it=!1}}}function i(){let U=!1,it=null,ot=null,gt=null,pt=null,Nt=null,Vt=null,ut=null,ae=null;return{setTest:function(Wt){U||(Wt?wt(r.STENCIL_TEST):$t(r.STENCIL_TEST))},setMask:function(Wt){it!==Wt&&!U&&(r.stencilMask(Wt),it=Wt)},setFunc:function(Wt,Tt,ie){(ot!==Wt||gt!==Tt||pt!==ie)&&(r.stencilFunc(Wt,Tt,ie),ot=Wt,gt=Tt,pt=ie)},setOp:function(Wt,Tt,ie){(Nt!==Wt||Vt!==Tt||ut!==ie)&&(r.stencilOp(Wt,Tt,ie),Nt=Wt,Vt=Tt,ut=ie)},setLocked:function(Wt){U=Wt},setClear:function(Wt){ae!==Wt&&(r.clearStencil(Wt),ae=Wt)},reset:function(){U=!1,it=null,ot=null,gt=null,pt=null,Nt=null,Vt=null,ut=null,ae=null}}}let s=new e,o=new n,a=new i,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,R=null,M=null,I=null,b=null,x=null,T=new _e(0,0,0),B=0,N=!1,k=null,X=null,D=null,O=null,z=null,H=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,j=0,Z=r.getParameter(r.VERSION);Z.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=j>=1):Z.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=j>=2);let at=null,bt={},dt=r.getParameter(r.SCISSOR_BOX),Ft=r.getParameter(r.VIEWPORT),et=new Me().fromArray(dt),_t=new Me().fromArray(Ft);function yt(U,it,ot,gt){let pt=new Uint8Array(4),Nt=r.createTexture();r.bindTexture(U,Nt),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Vt=0;Vt<ot;Vt++)U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY?r.texImage3D(it,0,r.RGBA,1,1,gt,0,r.RGBA,r.UNSIGNED_BYTE,pt):r.texImage2D(it+Vt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,pt);return Nt}let Mt={};Mt[r.TEXTURE_2D]=yt(r.TEXTURE_2D,r.TEXTURE_2D,1),Mt[r.TEXTURE_CUBE_MAP]=yt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[r.TEXTURE_2D_ARRAY]=yt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Mt[r.TEXTURE_3D]=yt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),wt(r.DEPTH_TEST),o.setFunc(er),fe(!1),ln(Yc),wt(r.CULL_FACE),Te(As);function wt(U){u[U]!==!0&&(r.enable(U),u[U]=!0)}function $t(U){u[U]!==!1&&(r.disable(U),u[U]=!1)}function de(U,it){return U===r.FRAMEBUFFER?h[r.DRAW_FRAMEBUFFER]===it&&h[r.READ_FRAMEBUFFER]===it?!1:(r.bindFramebuffer(r.FRAMEBUFFER,it),h[r.DRAW_FRAMEBUFFER]=it,h[r.READ_FRAMEBUFFER]=it,!0):h[U]===it?!1:(r.bindFramebuffer(U,it),h[U]=it,!0)}function Ot(U){return U===r.FRAMEBUFFER&&(U=r.DRAW_FRAMEBUFFER),h[U]||null}function ne(U,it){let ot=p,gt=!1;if(U){ot=f.get(it),ot===void 0&&(ot=[],f.set(it,ot));let pt=U.textures;if(ot.length!==pt.length||ot[0]!==r.COLOR_ATTACHMENT0){for(let Nt=0,Vt=pt.length;Nt<Vt;Nt++)ot[Nt]=r.COLOR_ATTACHMENT0+Nt;ot.length=pt.length,gt=!0}}else ot[0]!==r.BACK&&(ot[0]=r.BACK,gt=!0);gt&&r.drawBuffers(ot)}function Se(U){return _!==U?(r.useProgram(U),_=U,!0):!1}let re={[Es]:r.FUNC_ADD,[ud]:r.FUNC_SUBTRACT,[dd]:r.FUNC_REVERSE_SUBTRACT};re[fd]=r.MIN,re[pd]=r.MAX;let Fe={[md]:r.ZERO,[gd]:r.ONE,[xd]:r.SRC_COLOR,[Jc]:r.SRC_ALPHA,[bd]:r.SRC_ALPHA_SATURATE,[Md]:r.DST_COLOR,[_d]:r.DST_ALPHA,[vd]:r.ONE_MINUS_SRC_COLOR,[Kc]:r.ONE_MINUS_SRC_ALPHA,[Sd]:r.ONE_MINUS_DST_COLOR,[yd]:r.ONE_MINUS_DST_ALPHA,[wd]:r.CONSTANT_COLOR,[Ad]:r.ONE_MINUS_CONSTANT_COLOR,[Ed]:r.CONSTANT_ALPHA,[Td]:r.ONE_MINUS_CONSTANT_ALPHA};function Te(U,it,ot,gt,pt,Nt,Vt,ut,ae,Wt){if(U===As){m===!0&&($t(r.BLEND),m=!1);return}if(m===!1&&(wt(r.BLEND),m=!0),U!==hd){if(U!==g||Wt!==N){if((v!==Es||I!==Es)&&(r.blendEquation(r.FUNC_ADD),v=Es,I=Es),Wt)switch(U){case mr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zc:r.blendFunc(r.ONE,r.ONE);break;case jc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case $c:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:te("WebGLState: Invalid blending: ",U);break}else switch(U){case mr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Zc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case jc:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $c:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",U);break}R=null,M=null,b=null,x=null,T.set(0,0,0),B=0,g=U,N=Wt}return}pt=pt||it,Nt=Nt||ot,Vt=Vt||gt,(it!==v||pt!==I)&&(r.blendEquationSeparate(re[it],re[pt]),v=it,I=pt),(ot!==R||gt!==M||Nt!==b||Vt!==x)&&(r.blendFuncSeparate(Fe[ot],Fe[gt],Fe[Nt],Fe[Vt]),R=ot,M=gt,b=Nt,x=Vt),(ut.equals(T)===!1||ae!==B)&&(r.blendColor(ut.r,ut.g,ut.b,ae),T.copy(ut),B=ae),g=U,N=!1}function $e(U,it){U.side===sn?$t(r.CULL_FACE):wt(r.CULL_FACE);let ot=U.side===Cn;it&&(ot=!ot),fe(ot),U.blending===mr&&U.transparent===!1?Te(As):Te(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let gt=U.stencilWrite;a.setTest(gt),gt&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),J(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?wt(r.SAMPLE_ALPHA_TO_COVERAGE):$t(r.SAMPLE_ALPHA_TO_COVERAGE)}function fe(U){k!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),k=U)}function ln(U){U!==ad?(wt(r.CULL_FACE),U!==X&&(U===Yc?r.cullFace(r.BACK):U===ld?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):$t(r.CULL_FACE),X=U}function A(U){U!==D&&(Y&&r.lineWidth(U),D=U)}function J(U,it,ot){U?(wt(r.POLYGON_OFFSET_FILL),(O!==it||z!==ot)&&(O=it,z=ot,o.getReversed()&&(it=-it,ot=-ot),r.polygonOffset(it,ot))):$t(r.POLYGON_OFFSET_FILL)}function ht(U){U?wt(r.SCISSOR_TEST):$t(r.SCISSOR_TEST)}function lt(U){U===void 0&&(U=r.TEXTURE0+H-1),at!==U&&(r.activeTexture(U),at=U)}function P(U,it,ot){ot===void 0&&(at===null?ot=r.TEXTURE0+H-1:ot=at);let gt=bt[ot];gt===void 0&&(gt={type:void 0,texture:void 0},bt[ot]=gt),(gt.type!==U||gt.texture!==it)&&(at!==ot&&(r.activeTexture(ot),at=ot),r.bindTexture(U,it||Mt[U]),gt.type=U,gt.texture=it)}function zt(){let U=bt[at];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Et(){try{r.compressedTexImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Ut(){try{r.compressedTexImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function ct(){try{r.texSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function Kt(){try{r.texSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Lt(){try{r.compressedTexSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function It(){try{r.compressedTexSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function L(){try{r.texStorage2D(...arguments)}catch(U){te("WebGLState:",U)}}function S(){try{r.texStorage3D(...arguments)}catch(U){te("WebGLState:",U)}}function q(){try{r.texImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function ft(){try{r.texImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function rt(U){return d[U]!==void 0?d[U]:r.getParameter(U)}function mt(U,it){d[U]!==it&&(r.pixelStorei(U,it),d[U]=it)}function xt(U){et.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),et.copy(U))}function Q(U){_t.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function nt(U,it){let ot=c.get(it);ot===void 0&&(ot=new WeakMap,c.set(it,ot));let gt=ot.get(U);gt===void 0&&(gt=r.getUniformBlockIndex(it,U.name),r.uniformBlockBinding(it,gt,gt),ot.set(U,gt))}function St(U,it,ot){let pt=c.get(it).get(U);l[pt]!==ot&&(r.bindBufferBase(r.UNIFORM_BUFFER,pt,ot),l[pt]=ot)}function Rt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),u={},d={},at=null,bt={},h={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,R=null,M=null,I=null,b=null,x=null,T=new _e(0,0,0),B=0,N=!1,k=null,X=null,D=null,O=null,z=null,et.set(0,0,r.canvas.width,r.canvas.height),_t.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:wt,disable:$t,bindFramebuffer:de,getBoundFramebuffer:Ot,drawBuffers:ne,useProgram:Se,setBlending:Te,setMaterial:$e,setFlipSided:fe,setCullFace:ln,setLineWidth:A,setPolygonOffset:J,setScissorTest:ht,activeTexture:lt,bindTexture:P,unbindTexture:zt,compressedTexImage2D:Et,compressedTexImage3D:Ut,texImage2D:q,texImage3D:ft,pixelStorei:mt,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:St,texStorage2D:L,texStorage3D:S,texSubImage2D:ct,texSubImage3D:Kt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:It,scissor:xt,viewport:Q,reset:Rt}}function Xv(r,t,e,n,i,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,_=new FinalizationRegistry(L=>p.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return m?new OffscreenCanvas(L,S):ir("canvas")}function v(L,S,q){let ft=1,rt=It(L);if((rt.width>q||rt.height>q)&&(ft=q/Math.max(rt.width,rt.height)),ft<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let mt=Math.floor(ft*rt.width),xt=Math.floor(ft*rt.height);h===void 0&&(h=g(mt,xt));let Q=S?g(mt,xt):h;return Q.width=mt,Q.height=xt,Q.getContext("2d").drawImage(L,0,0,mt,xt),se("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+mt+"x"+xt+")."),Q}else return"data"in L&&se("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function R(L){return L.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){r.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function b(L,S,q,ft,rt,mt=!1){if(L!==null){if(r[L]!==void 0)return r[L];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let xt;ft&&(xt=t.get("EXT_texture_norm16"),xt||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=S;if(S===r.RED&&(q===r.FLOAT&&(Q=r.R32F),q===r.HALF_FLOAT&&(Q=r.R16F),q===r.UNSIGNED_BYTE&&(Q=r.R8),q===r.UNSIGNED_SHORT&&xt&&(Q=xt.R16_EXT),q===r.SHORT&&xt&&(Q=xt.R16_SNORM_EXT)),S===r.RED_INTEGER&&(q===r.UNSIGNED_BYTE&&(Q=r.R8UI),q===r.UNSIGNED_SHORT&&(Q=r.R16UI),q===r.UNSIGNED_INT&&(Q=r.R32UI),q===r.BYTE&&(Q=r.R8I),q===r.SHORT&&(Q=r.R16I),q===r.INT&&(Q=r.R32I)),S===r.RG&&(q===r.FLOAT&&(Q=r.RG32F),q===r.HALF_FLOAT&&(Q=r.RG16F),q===r.UNSIGNED_BYTE&&(Q=r.RG8),q===r.UNSIGNED_SHORT&&xt&&(Q=xt.RG16_EXT),q===r.SHORT&&xt&&(Q=xt.RG16_SNORM_EXT)),S===r.RG_INTEGER&&(q===r.UNSIGNED_BYTE&&(Q=r.RG8UI),q===r.UNSIGNED_SHORT&&(Q=r.RG16UI),q===r.UNSIGNED_INT&&(Q=r.RG32UI),q===r.BYTE&&(Q=r.RG8I),q===r.SHORT&&(Q=r.RG16I),q===r.INT&&(Q=r.RG32I)),S===r.RGB_INTEGER&&(q===r.UNSIGNED_BYTE&&(Q=r.RGB8UI),q===r.UNSIGNED_SHORT&&(Q=r.RGB16UI),q===r.UNSIGNED_INT&&(Q=r.RGB32UI),q===r.BYTE&&(Q=r.RGB8I),q===r.SHORT&&(Q=r.RGB16I),q===r.INT&&(Q=r.RGB32I)),S===r.RGBA_INTEGER&&(q===r.UNSIGNED_BYTE&&(Q=r.RGBA8UI),q===r.UNSIGNED_SHORT&&(Q=r.RGBA16UI),q===r.UNSIGNED_INT&&(Q=r.RGBA32UI),q===r.BYTE&&(Q=r.RGBA8I),q===r.SHORT&&(Q=r.RGBA16I),q===r.INT&&(Q=r.RGBA32I)),S===r.RGB&&(q===r.UNSIGNED_SHORT&&xt&&(Q=xt.RGB16_EXT),q===r.SHORT&&xt&&(Q=xt.RGB16_SNORM_EXT),q===r.UNSIGNED_INT_5_9_9_9_REV&&(Q=r.RGB9_E5),q===r.UNSIGNED_INT_10F_11F_11F_REV&&(Q=r.R11F_G11F_B10F)),S===r.RGBA){let nt=mt?Gr:xe.getTransfer(rt);q===r.FLOAT&&(Q=r.RGBA32F),q===r.HALF_FLOAT&&(Q=r.RGBA16F),q===r.UNSIGNED_BYTE&&(Q=nt===Ae?r.SRGB8_ALPHA8:r.RGBA8),q===r.UNSIGNED_SHORT&&xt&&(Q=xt.RGBA16_EXT),q===r.SHORT&&xt&&(Q=xt.RGBA16_SNORM_EXT),q===r.UNSIGNED_SHORT_4_4_4_4&&(Q=r.RGBA4),q===r.UNSIGNED_SHORT_5_5_5_1&&(Q=r.RGB5_A1)}return(Q===r.R16F||Q===r.R32F||Q===r.RG16F||Q===r.RG32F||Q===r.RGBA16F||Q===r.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(L,S){let q;return L?S===null||S===On||S===Ts?q=r.DEPTH24_STENCIL8:S===zn?q=r.DEPTH32F_STENCIL8:S===gr&&(q=r.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===On||S===Ts?q=r.DEPTH_COMPONENT24:S===zn?q=r.DEPTH_COMPONENT32F:S===gr&&(q=r.DEPTH_COMPONENT16),q}function T(L,S){return R(L)===!0||L.isFramebufferTexture&&L.minFilter!==Le&&L.minFilter!==tn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function B(L){let S=new WeakRef(L);n.get(L).__ref=S,p.add(S),_.register(L,S,S)}function N(L){let S=n.get(L).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function k(L){D(L.target)}function X(L){O(L.target)}function D(L){L.removeEventListener("dispose",k),N(L),H(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&d.delete(L)}function O(L){L.removeEventListener("dispose",X),N(L),j(L)}function z(){for(let L of p){let S=L.deref();S!==void 0&&(S.isRenderTarget===!0?O(S):D(S))}p.clear(),d.clear()}function H(L){let S=n.get(L);if(S.__webglInit===void 0)return;let q=L.source,ft=f.get(q);if(ft){let rt=ft[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&Y(L),Object.keys(ft).length===0&&f.delete(q)}n.remove(L)}function Y(L){let S=n.get(L);r.deleteTexture(S.__webglTexture);let q=L.source,ft=f.get(q);delete ft[S.__cacheKey],o.memory.textures--}function j(L){let S=n.get(L);S.__depthDisposeCallback&&S.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&D(q),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let mt=0;mt<S.__webglFramebuffer[rt].length;mt++)r.deleteFramebuffer(S.__webglFramebuffer[rt][mt]);else r.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)r.deleteFramebuffer(S.__webglFramebuffer[rt]);else r.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&r.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&r.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&r.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&r.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ft=L.textures;for(let rt=0,mt=ft.length;rt<mt;rt++){let xt=n.get(ft[rt]);xt.__webglTexture&&(r.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(ft[rt])}n.remove(L)}let Z=0;function at(){Z=0}function bt(){return Z}function dt(L){Z=L}function Ft(){let L=Z;return L>=i.maxTextures&&se("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),Z+=1,L}function et(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.mipmapsAutoUpdate),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function _t(L,S){let q=n.get(L);if(L.isVideoTexture&&Kt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ft=L.image;if(ft===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(q,L,S);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,q.__webglTexture,r.TEXTURE0+S)}function yt(L,S){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Te(q,L,S);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,q.__webglTexture,r.TEXTURE0+S)}function Mt(L,S){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Te(q,L,S);return}e.bindTexture(r.TEXTURE_3D,q.__webglTexture,r.TEXTURE0+S)}function wt(L,S){let q=n.get(L);if(L.version>0&&q.__version!==L.version){$e(q,L,S);return}e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture,r.TEXTURE0+S)}let $t={[nr]:r.REPEAT,[fi]:r.CLAMP_TO_EDGE,[_a]:r.MIRRORED_REPEAT},de={[Le]:r.NEAREST,[Ha]:r.NEAREST_MIPMAP_NEAREST,[lh]:r.NEAREST_MIPMAP_LINEAR,[tn]:r.LINEAR,[Id]:r.LINEAR_MIPMAP_NEAREST,[ri]:r.LINEAR_MIPMAP_LINEAR},Ot={[Dd]:r.NEVER,[vh]:r.ALWAYS,[Fd]:r.LESS,[gh]:r.LEQUAL,[Ud]:r.EQUAL,[xh]:r.GEQUAL,[Bd]:r.GREATER,[Od]:r.NOTEQUAL};function ne(L,S){let q=S.magFilter,ft=S.minFilter;if(S.type===zn&&S.format!==mi&&S.format!==_i&&t.has("OES_texture_float_linear")===!1&&((q!==Le||ft!==Le&&ft!==Ha)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Le,ft=ft!==Le&&ft!==tn&&S.mipmaps.length>0?Ha:Le),r.texParameteri(L,r.TEXTURE_WRAP_S,$t[S.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,$t[S.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,$t[S.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,de[q]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,de[ft]),S.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Le||S.minFilter!==lh&&S.minFilter!==ri||S.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");r.texParameterf(L,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Se(L,S){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",k),B(S));let ft=S.source,rt=f.get(ft);rt===void 0&&(rt={},f.set(ft,rt));let mt=et(S);if(mt!==L.__cacheKey){rt[mt]===void 0&&(rt[mt]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,q=!0),rt[mt].usedTimes++;let xt=rt[L.__cacheKey];xt!==void 0&&(rt[L.__cacheKey].usedTimes--,xt.usedTimes===0&&Y(S)),L.__cacheKey=mt,L.__webglTexture=rt[mt].texture}return q}function re(L,S,q){return Math.floor(Math.floor(L/q)/S)}function Fe(L,S,q,ft){let mt=L.updateRanges;if(mt.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,S.width,S.height,q,ft,S.data);else{mt.sort((Rt,U)=>Rt.start-U.start);let xt=0;for(let Rt=1;Rt<mt.length;Rt++){let U=mt[xt],it=mt[Rt],ot=U.start+U.count,gt=re(it.start,S.width,4),pt=re(U.start,S.width,4);it.start<=ot+1&&gt===pt&&re(it.start+it.count-1,S.width,4)===gt?U.count=Math.max(U.count,it.start+it.count-U.start):(++xt,mt[xt]=it)}mt.length=xt+1;let Q=e.getParameter(r.UNPACK_ROW_LENGTH),nt=e.getParameter(r.UNPACK_SKIP_PIXELS),St=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,S.width);for(let Rt=0,U=mt.length;Rt<U;Rt++){let it=mt[Rt],ot=Math.floor(it.start/4),gt=Math.ceil(it.count/4),pt=ot%S.width,Nt=Math.floor(ot/S.width),Vt=gt,ut=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(r.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(r.TEXTURE_2D,0,pt,Nt,Vt,ut,q,ft,S.data)}L.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,Q),e.pixelStorei(r.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(r.UNPACK_SKIP_ROWS,St)}}function Te(L,S,q){let ft=r.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ft=r.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ft=r.TEXTURE_3D);let rt=Se(L,S),mt=S.source;e.bindTexture(ft,L.__webglTexture,r.TEXTURE0+q);let xt=n.get(mt);if(mt.version!==xt.__version||rt===!0){if(e.activeTexture(r.TEXTURE0+q),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ut=xe.getPrimaries(xe.workingColorSpace),ae=S.colorSpace===zi?null:xe.getPrimaries(S.colorSpace),Wt=S.colorSpace===zi||ut===ae?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt)}e.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=v(S.image,!1,i.maxTextureSize);nt=Lt(S,nt);let St=s.convert(S.format,S.colorSpace),Rt=s.convert(S.type),U=b(S.internalFormat,St,Rt,S.normalized,S.colorSpace,S.isVideoTexture);ne(ft,S);let it,ot=S.mipmaps,gt=S.isVideoTexture!==!0,pt=xt.__version===void 0||rt===!0,Nt=mt.dataReady,Vt=T(S,nt);if(S.isDepthTexture)U=x(S.format===_i,S.type),pt&&(gt?e.texStorage2D(r.TEXTURE_2D,1,U,nt.width,nt.height):e.texImage2D(r.TEXTURE_2D,0,U,nt.width,nt.height,0,St,Rt,null));else if(S.isDataTexture)if(ot.length>0){gt&&pt&&e.texStorage2D(r.TEXTURE_2D,Vt,U,ot[0].width,ot[0].height);for(let ut=0,ae=ot.length;ut<ae;ut++)it=ot[ut],gt?Nt&&e.texSubImage2D(r.TEXTURE_2D,ut,0,0,it.width,it.height,St,Rt,it.data):e.texImage2D(r.TEXTURE_2D,ut,U,it.width,it.height,0,St,Rt,it.data);S.generateMipmaps=!1}else gt?(pt&&e.texStorage2D(r.TEXTURE_2D,Vt,U,nt.width,nt.height),Nt&&Fe(S,nt,St,Rt)):e.texImage2D(r.TEXTURE_2D,0,U,nt.width,nt.height,0,St,Rt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){gt&&pt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,U,ot[0].width,ot[0].height,nt.depth);for(let ut=0,ae=ot.length;ut<ae;ut++)if(it=ot[ut],S.format!==ai)if(St!==null)if(gt){if(Nt)if(S.layerUpdates.size>0){let Wt=Eh(it.width,it.height,S.format,S.type);for(let Tt of S.layerUpdates){let ie=it.data.subarray(Tt*Wt/it.data.BYTES_PER_ELEMENT,(Tt+1)*Wt/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,Tt,it.width,it.height,1,St,ie)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,nt.depth,St,it.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ut,U,it.width,it.height,nt.depth,0,it.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Nt&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,nt.depth,St,Rt,it.data):e.texImage3D(r.TEXTURE_2D_ARRAY,ut,U,it.width,it.height,nt.depth,0,St,Rt,it.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{gt&&pt&&e.texStorage2D(r.TEXTURE_2D,Vt,U,ot[0].width,ot[0].height);for(let ut=0,ae=ot.length;ut<ae;ut++)it=ot[ut],S.format!==ai?St!==null?gt?Nt&&e.compressedTexSubImage2D(r.TEXTURE_2D,ut,0,0,it.width,it.height,St,it.data):e.compressedTexImage2D(r.TEXTURE_2D,ut,U,it.width,it.height,0,it.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Nt&&e.texSubImage2D(r.TEXTURE_2D,ut,0,0,it.width,it.height,St,Rt,it.data):e.texImage2D(r.TEXTURE_2D,ut,U,it.width,it.height,0,St,Rt,it.data)}else if(S.isDataArrayTexture)if(gt){if(pt&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Vt,U,nt.width,nt.height,nt.depth),Nt)if(S.layerUpdates.size>0){let ut=Eh(nt.width,nt.height,S.format,S.type);for(let ae of S.layerUpdates){let Wt=nt.data.subarray(ae*ut/nt.data.BYTES_PER_ELEMENT,(ae+1)*ut/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ae,nt.width,nt.height,1,St,Rt,Wt)}S.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,St,Rt,nt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,U,nt.width,nt.height,nt.depth,0,St,Rt,nt.data);else if(S.isData3DTexture)gt?(pt&&e.texStorage3D(r.TEXTURE_3D,Vt,U,nt.width,nt.height,nt.depth),Nt&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,St,Rt,nt.data)):e.texImage3D(r.TEXTURE_3D,0,U,nt.width,nt.height,nt.depth,0,St,Rt,nt.data);else if(S.isFramebufferTexture){if(pt)if(gt)e.texStorage2D(r.TEXTURE_2D,Vt,U,nt.width,nt.height);else{let ut=nt.width,ae=nt.height;for(let Wt=0;Wt<Vt;Wt++)e.texImage2D(r.TEXTURE_2D,Wt,U,ut,ae,0,St,Rt,null),ut>>=1,ae>>=1}}else if(S.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){let ut=r.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ut){ut.appendChild(nt),d.add(S),ut.onpaint=ie=>{let Ne=ie.changedElements;for(let be of d)Ne.includes(be.image)&&(be.needsUpdate=!0)},ut.requestPaint();return}let ae;try{ae=ut.getElementImageDefaultSize(nt)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;ut.requestPaint();return}let Wt=Math.ceil(ae.width),Tt=Math.ceil(ae.height);if(Wt===0||Tt===0)return;(pt||L.__width!==Wt||L.__height!==Tt)&&(e.texImage2D(r.TEXTURE_2D,0,r.RGBA8,Wt,Tt,0,r.RGBA,r.UNSIGNED_BYTE,null),L.__width=Wt,L.__height=Tt),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,nt,{width:Wt,height:Tt}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ot.length>0){if(gt&&pt){let ut=It(ot[0]);e.texStorage2D(r.TEXTURE_2D,Vt,U,ut.width,ut.height)}for(let ut=0,ae=ot.length;ut<ae;ut++)it=ot[ut],gt?Nt&&e.texSubImage2D(r.TEXTURE_2D,ut,0,0,St,Rt,it):e.texImage2D(r.TEXTURE_2D,ut,U,St,Rt,it);S.generateMipmaps=!1}else if(gt){if(pt){let ut=It(nt);e.texStorage2D(r.TEXTURE_2D,Vt,U,ut.width,ut.height)}Nt&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,St,Rt,nt)}else e.texImage2D(r.TEXTURE_2D,0,U,St,Rt,nt);R(S)&&S.mipmapsAutoUpdate===!0&&M(ft),xt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function $e(L,S,q){if(S.image.length!==6)return;let ft=Se(L,S),rt=S.source;e.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+q);let mt=n.get(rt);if(rt.version!==mt.__version||ft===!0){e.activeTexture(r.TEXTURE0+q);let xt=xe.getPrimaries(xe.workingColorSpace),Q=S.colorSpace===zi?null:xe.getPrimaries(S.colorSpace),nt=S.colorSpace===zi||xt===Q?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let St=S.isCompressedTexture||S.image[0].isCompressedTexture,Rt=S.image[0]&&S.image[0].isDataTexture,U=[];for(let Tt=0;Tt<6;Tt++)!St&&!Rt?U[Tt]=v(S.image[Tt],!0,i.maxCubemapSize):U[Tt]=Rt?S.image[Tt].image:S.image[Tt],U[Tt]=Lt(S,U[Tt]);let it=U[0],ot=s.convert(S.format,S.colorSpace),gt=s.convert(S.type),pt=b(S.internalFormat,ot,gt,S.normalized,S.colorSpace),Nt=S.isVideoTexture!==!0,Vt=mt.__version===void 0||ft===!0,ut=rt.dataReady,ae=T(S,it);ne(r.TEXTURE_CUBE_MAP,S);let Wt;if(S.isDepthTexture){if(pt=x(S.format===_i,S.type),Vt)if(Nt)e.texStorage2D(r.TEXTURE_CUBE_MAP,1,pt,it.width,it.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,pt,it.width,it.height,0,ot,gt,null)}else if(St){Nt&&Vt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,pt,it.width,it.height);for(let Tt=0;Tt<6;Tt++){Wt=U[Tt].mipmaps;for(let ie=0;ie<Wt.length;ie++){let Ne=Wt[ie];S.format!==ai?ot!==null?Nt?ut&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,0,0,Ne.width,Ne.height,ot,Ne.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,pt,Ne.width,Ne.height,0,Ne.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,0,0,Ne.width,Ne.height,ot,gt,Ne.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie,pt,Ne.width,Ne.height,0,ot,gt,Ne.data)}}}else{if(Wt=S.mipmaps,Nt&&Vt){Wt.length>0&&ae++;let Tt=It(U[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,ae,pt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Rt){Nt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,U[Tt].width,U[Tt].height,ot,gt,U[Tt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,pt,U[Tt].width,U[Tt].height,0,ot,gt,U[Tt].data);for(let ie=0;ie<Wt.length;ie++){let be=Wt[ie].image[Tt].image;Nt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,0,0,be.width,be.height,ot,gt,be.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,pt,be.width,be.height,0,ot,gt,be.data)}}else{Nt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ot,gt,U[Tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,pt,ot,gt,U[Tt]);for(let ie=0;ie<Wt.length;ie++){let Ne=Wt[ie];Nt?ut&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,0,0,ot,gt,Ne.image[Tt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ie+1,pt,ot,gt,Ne.image[Tt])}}}R(S)&&S.mipmapsAutoUpdate===!0&&M(r.TEXTURE_CUBE_MAP),mt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function fe(L,S,q,ft,rt,mt){let xt=s.convert(q.format,q.colorSpace),Q=s.convert(q.type),nt=b(q.internalFormat,xt,Q,q.normalized,q.colorSpace),St=n.get(S),Rt=n.get(q);if(Rt.__renderTarget=S,!St.__hasExternalTextures){let U=Math.max(1,S.width>>mt),it=Math.max(1,S.height>>mt);rt===r.TEXTURE_3D||rt===r.TEXTURE_2D_ARRAY?e.texImage3D(rt,mt,nt,U,it,S.depth,0,xt,Q,null):e.texImage2D(rt,mt,nt,U,it,0,xt,Q,null)}e.bindFramebuffer(r.FRAMEBUFFER,L),ct(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ft,rt,Rt.__webglTexture,0,Ut(S)):(rt===r.TEXTURE_2D||rt>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ft,rt,Rt.__webglTexture,mt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function ln(L,S,q){if(r.bindRenderbuffer(r.RENDERBUFFER,L),S.depthBuffer){let ft=S.depthTexture,rt=ft&&ft.isDepthTexture?ft.type:null,mt=x(S.stencilBuffer,rt),xt=S.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ct(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut(S),mt,S.width,S.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut(S),mt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,mt,S.width,S.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,xt,r.RENDERBUFFER,L)}else{let ft=S.textures;for(let rt=0;rt<ft.length;rt++){let mt=ft[rt],xt=s.convert(mt.format,mt.colorSpace),Q=s.convert(mt.type),nt=b(mt.internalFormat,xt,Q,mt.normalized,mt.colorSpace);ct(S)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Ut(S),nt,S.width,S.height):q?r.renderbufferStorageMultisample(r.RENDERBUFFER,Ut(S),nt,S.width,S.height):r.renderbufferStorage(r.RENDERBUFFER,nt,S.width,S.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function A(L,S,q){let ft=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(S.depthTexture);rt.__renderTarget=S;let mt=ft?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||mt.width!==S.width||mt.height!==S.height)&&(mt.width=S.width,mt.height=S.height,S.depthTexture.needsUpdate=!0),ft?wt(S.depthTexture,0):_t(S.depthTexture,0);let xt=rt.__webglTexture,Q=Ut(S),nt=ft?r.TEXTURE_CUBE_MAP_POSITIVE_X+q:r.TEXTURE_2D,St=S.depthTexture.format===_i?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(S.depthTexture.format===mi)ct(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,St,nt,xt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,St,nt,xt,0);else if(S.depthTexture.format===_i)ct(S)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,St,nt,xt,0,Q):r.framebufferTexture2D(r.FRAMEBUFFER,St,nt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function J(L){let S=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){let ft=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ft){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ft.removeEventListener("dispose",rt)};ft.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=ft}if(L.depthTexture&&!S.__autoAllocateDepthBuffer)if(q)for(let ft=0;ft<6;ft++)A(S.__webglFramebuffer[ft],L,ft);else L.texture.mipmaps.length>0?A(S.__webglFramebuffer[0],L,0):A(S.__webglFramebuffer,L,0);else if(q){S.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[ft]),S.__webglDepthbuffer[ft]===void 0)S.__webglDepthbuffer[ft]=r.createRenderbuffer(),ln(S.__webglDepthbuffer[ft],L,!1);else{let rt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer[ft];r.bindRenderbuffer(r.RENDERBUFFER,mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,mt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=r.createRenderbuffer(),ln(S.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,mt),r.framebufferRenderbuffer(r.FRAMEBUFFER,rt,r.RENDERBUFFER,mt)}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ht(L,S,q){let ft=n.get(L);S!==void 0&&fe(ft.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),q!==void 0&&J(L)}function lt(L){let S=L.texture,q=n.get(L),ft=n.get(S);L.addEventListener("dispose",X),B(L);let rt=L.textures,mt=L.isWebGLCubeRenderTarget===!0,xt=rt.length>1;if(xt||(ft.__webglTexture===void 0&&(ft.__webglTexture=r.createTexture()),ft.__version=S.version,o.memory.textures++),mt){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let nt=0;nt<S.mipmaps.length;nt++)q.__webglFramebuffer[Q][nt]=r.createFramebuffer()}else q.__webglFramebuffer[Q]=r.createFramebuffer()}else{if(S.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)q.__webglFramebuffer[Q]=r.createFramebuffer()}else q.__webglFramebuffer=r.createFramebuffer();if(xt)for(let Q=0,nt=rt.length;Q<nt;Q++){let St=n.get(rt[Q]);St.__webglTexture===void 0&&(St.__webglTexture=r.createTexture(),o.memory.textures++)}if(L.samples>0&&ct(L)===!1){q.__webglMultisampledFramebuffer=r.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<rt.length;Q++){let nt=rt[Q];q.__webglColorRenderbuffer[Q]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let St=s.convert(nt.format,nt.colorSpace),Rt=s.convert(nt.type),U=b(nt.internalFormat,St,Rt,nt.normalized,nt.colorSpace,L.isXRRenderTarget===!0),it=Ut(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,it,U,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Q,r.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=r.createRenderbuffer(),ln(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(mt){e.bindTexture(r.TEXTURE_CUBE_MAP,ft.__webglTexture),ne(r.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)fe(q.__webglFramebuffer[Q][nt],L,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else fe(q.__webglFramebuffer[Q],L,S,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);R(S)?M(r.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let Q=0,nt=rt.length;Q<nt;Q++){let St=rt[Q],Rt=n.get(St),U=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(U,Rt.__webglTexture),ne(U,St),fe(q.__webglFramebuffer,L,St,r.COLOR_ATTACHMENT0+Q,U,0),R(St)&&M(U)}e.unbindTexture()}else{let Q=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(Q,ft.__webglTexture),ne(Q,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)fe(q.__webglFramebuffer[nt],L,S,r.COLOR_ATTACHMENT0,Q,nt);else fe(q.__webglFramebuffer,L,S,r.COLOR_ATTACHMENT0,Q,0);R(S)?M(Q):S.mipmaps.length>0&&r.texParameteri(Q,r.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&J(L)}function P(L){let S=L.textures;for(let q=0,ft=S.length;q<ft;q++){let rt=S[q];if(R(rt)&&rt.mipmapsAutoUpdate===!0){let mt=I(L),xt=n.get(rt).__webglTexture;e.bindTexture(mt,xt),M(mt),e.unbindTexture()}}}let zt=[];function Et(L){if(L.samples>0){if(ct(L)===!1){let S=L.textures,q=L.width,ft=L.height,rt=r.COLOR_BUFFER_BIT,mt=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,xt=n.get(L),Q=S.length>1;if(Q)for(let St=0;St<S.length;St++)e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let St=0;St<S.length;St++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=r.STENCIL_BUFFER_BIT)),Q){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,xt.__webglColorRenderbuffer[St]);let Rt=n.get(S[St]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Rt,0)}r.blitFramebuffer(0,0,q,ft,0,0,q,ft,rt,r.NEAREST),l===!0&&(zt.length=0,zt.push(r.COLOR_ATTACHMENT0+St),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&zt.push(mt),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Q)for(let St=0;St<S.length;St++){e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.RENDERBUFFER,xt.__webglColorRenderbuffer[St]);let Rt=n.get(S[St]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,xt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+St,r.TEXTURE_2D,Rt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let S=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[S])}}}function Ut(L){return Math.min(i.maxSamples,L.samples)}function ct(L){let S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Kt(L){let S=o.render.frame;u.get(L)!==S&&(u.set(L,S),L.update())}function Lt(L,S){let q=L.colorSpace,ft=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==kr&&q!==zi&&(xe.getTransfer(q)===Ae?(ft!==ai||rt!==Bn)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",q)),S}function It(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=at,this.getTextureUnits=bt,this.setTextureUnits=dt,this.setTexture2D=_t,this.setTexture2DArray=yt,this.setTexture3D=Mt,this.setTextureCube=wt,this.rebindTextures=ht,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ct,this.dispose=z}function Yv(r,t){function e(n,i=zi){let s,o=xe.getTransfer(i);if(n===Bn)return r.UNSIGNED_BYTE;if(n===qa)return r.UNSIGNED_SHORT_4_4_4_4;if(n===Xa)return r.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return r.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return r.BYTE;if(n===hh)return r.SHORT;if(n===gr)return r.UNSIGNED_SHORT;if(n===Wa)return r.INT;if(n===On)return r.UNSIGNED_INT;if(n===zn)return r.FLOAT;if(n===oi)return r.HALF_FLOAT;if(n===fh)return r.ALPHA;if(n===ph)return r.RGB;if(n===ai)return r.RGBA;if(n===mi)return r.DEPTH_COMPONENT;if(n===_i)return r.DEPTH_STENCIL;if(n===Ya)return r.RED;if(n===Za)return r.RED_INTEGER;if(n===ss)return r.RG;if(n===ja)return r.RG_INTEGER;if(n===$a)return r.RGBA_INTEGER;if(n===ao||n===lo||n===co||n===ho)if(o===Ae)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===ao)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ho)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===ao)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ho)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ja||n===Ka||n===Qa||n===tl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ja)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===uo||n===ol)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===el||n===nl)return o===Ae?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===il)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===sl)return s.COMPRESSED_R11_EAC;if(n===rl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===uo)return s.COMPRESSED_RG11_EAC;if(n===ol)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===al)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yl)return o===Ae?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Sl||n===bl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Ml)return o===Ae?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Al||n===fo||n===El)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===wl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:e}}var Zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jv=`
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

}`,Uh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:Zv,fragmentShader:jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ve(new Tn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bh=class extends gi{constructor(t,e){super();let n=this,i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,p=null,_=typeof XRWebGLBinding<"u",m=new Uh,g={},v=e.getContextAttributes(),R=null,M=null,I=[],b=[],x=new ce,T=null,B=null,N=new En;N.viewport=new Me;let k=new En;k.viewport=new Me;let X=[N,k],D=new Ga,O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let _t=I[et];return _t===void 0&&(_t=new ar,I[et]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(et){let _t=I[et];return _t===void 0&&(_t=new ar,I[et]=_t),_t.getGripSpace()},this.getHand=function(et){let _t=I[et];return _t===void 0&&(_t=new ar,I[et]=_t),_t.getHandSpace()};function H(et){let _t=b.indexOf(et.inputSource);if(_t===-1)return;let yt=I[_t];yt!==void 0&&(yt.update(et.inputSource,et.frame,c||o),yt.dispatchEvent({type:et.type,data:et.inputSource}))}function Y(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",j);for(let et=0;et<I.length;et++){let _t=b[et];_t!==null&&(b[et]=null,I[et].disconnect(_t))}O=null,z=null,m.reset();for(let et in g)delete g[et];if(t.setRenderTarget(R),f=null,h=null,d=null,i=null,M=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),B!==null){let et=B.camera;et.fov=B.fov,et.zoom=B.zoom,et.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(R=t.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",j),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Mt=null,wt=null;v.depth&&(wt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=v.stencil?_i:mi,Mt=v.stencil?Ts:On);let $t={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer($t),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Mn(h.textureWidth,h.textureHeight,{format:ai,type:Bn,depthTexture:new si(h.textureWidth,h.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let yt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Mn(f.framebufferWidth,f.framebufferHeight,{format:ai,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function j(et){for(let _t=0;_t<et.removed.length;_t++){let yt=et.removed[_t],Mt=b.indexOf(yt);Mt>=0&&(b[Mt]=null,I[Mt].disconnect(yt))}for(let _t=0;_t<et.added.length;_t++){let yt=et.added[_t],Mt=b.indexOf(yt);if(Mt===-1){for(let $t=0;$t<I.length;$t++)if($t>=b.length){b.push(yt),Mt=$t;break}else if(b[$t]===null){b[$t]=yt,Mt=$t;break}if(Mt===-1)break}let wt=I[Mt];wt&&wt.connect(yt)}}function Z(et,_t){_t===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(_t.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let _t=et.near,yt=et.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),D.near=k.near=N.near=_t,D.far=k.far=N.far=yt,(O!==D.near||z!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),O=D.near,z=D.far),D.layers.mask=et.layers.mask|6,N.layers.mask=D.layers.mask&-5,k.layers.mask=D.layers.mask&-3;let Mt=et.parent,wt=D.cameras;Z(D,Mt);for(let $t=0;$t<wt.length;$t++)Z(wt[$t],Mt);D.projectionMatrix.copy(N.projectionMatrix),D.projectionMatrixInverse.copy(N.projectionMatrixInverse),B===null&&et.isPerspectiveCamera&&(B={camera:et,fov:et.fov,zoom:et.zoom}),at(et,D,Mt)};function at(et,_t,yt){yt===null?et.matrix.copy(_t.matrixWorld):(et.matrix.copy(yt.matrixWorld),et.matrix.invert(),et.matrix.multiply(_t.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(_t.projectionMatrix),et.projectionMatrixInverse.copy(_t.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Ma*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(et){l=et,h!==null&&(h.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(et){return g[et]};let bt=null;function dt(et,_t){if(u=_t.getViewerPose(c||o),p=_t,u!==null){let yt=u.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Mt=!1;yt.length!==D.cameras.length&&(D.cameras.length=0,Mt=!0);for(let Ot=0;Ot<yt.length;Ot++){let ne=yt[Ot],Se=null;if(f!==null)Se=f.getViewport(ne);else{let Fe=d.getViewSubImage(h,ne);Se=Fe.viewport,Ot===0&&(t.setRenderTargetTextures(M,Fe.colorTexture,Fe.depthStencilTexture),t.setRenderTarget(M))}let re=X[Ot];re===void 0&&(re=new En,re.layers.enable(Ot),re.viewport=new Me,X[Ot]=re),re.matrix.fromArray(ne.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ne.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Se.x,Se.y,Se.width,Se.height),Ot===0&&(D.matrix.copy(re.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Mt===!0&&D.cameras.push(re)}let wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ot=d.getDepthInformation(yt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,i.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ot=0;Ot<yt.length;Ot++){let ne=yt[Ot].camera;if(ne){let Se=g[ne];Se||(Se=new Jr,g[ne]=Se);let re=d.getCameraImage(ne);Se.sourceTexture=re}}}}for(let yt=0;yt<I.length;yt++){let Mt=b[yt],wt=I[yt];Mt!==null&&wt!==void 0&&wt.update(Mt,_t,c||o)}bt&&bt(et,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Ft=new gf;Ft.setAnimationLoop(dt),this.setAnimationLoop=function(et){bt=et},this.dispose=function(){}}},$v=new ve,Ef=new le;Ef.set(-1,0,0,0,1,0,0,0,1);function Jv(r,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bh(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,R,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),R=v.envMap,M=v.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4($v.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ef),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=R*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kv(r,t,e,n){let i={},s={};function o(v,R){let M=R.program;n.uniformBlockBinding(v,M,i[v.id])}function a(v,R){let M=i[v.id];M===void 0&&(p(v),M=l(v),i[v.id]=M,v.addEventListener("dispose",m));let I=R.program;n.updateUBOMapping(v,I);let b=t.render.frame;s[v.id]!==b&&(c(v),s[v.id]=b)}function l(v){let R=r.createBuffer(),M=v.__size,I=v.usage;return r.bindBuffer(r.UNIFORM_BUFFER,R),r.bufferData(r.UNIFORM_BUFFER,M,I),r.bindBuffer(r.UNIFORM_BUFFER,null),R}function c(v){let R=i[v.id],M=v.uniforms,I=v.__cache;r.bindBuffer(r.UNIFORM_BUFFER,R);for(let b=0,x=M.length;b<x;b++){let T=M[b];if(Array.isArray(T))for(let B=0,N=T.length;B<N;B++)u(T[B],b,B,I);else u(T,b,0,I)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function u(v,R,M,I){if(h(v,R,M,I)===!0){let b=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let B=0;B<x.length;B++){let N=x[B],k=_(N,!0);d(N,v.__data,T),T+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,b,v.__data)}}function d(v,R,M){typeof v=="number"||typeof v=="boolean"?R[M]=v:v.isMatrix3?(R[M]=v.elements[0],R[M+1]=v.elements[1],R[M+2]=v.elements[2],R[M+3]=0,R[M+4]=v.elements[3],R[M+5]=v.elements[4],R[M+6]=v.elements[5],R[M+7]=0,R[M+8]=v.elements[6],R[M+9]=v.elements[7],R[M+10]=v.elements[8],R[M+11]=0):ArrayBuffer.isView(v)?R.set(v.subarray(0,R.length-M),M):v.toArray(R,M)}function h(v,R,M,I){let b=v.value,x=R+"_"+M;if(Array.isArray(b)){I[x]===void 0&&(I[x]=[]);let T=I[x],B=!1;for(let N=0;N<b.length;N++)f(b[N],T,N)===!0&&(B=!0);return B}return f(b,I,x)}function f(v,R,M){if(R[M]===void 0)return typeof v=="number"||typeof v=="boolean"?R[M]=v:ArrayBuffer.isView(v)?R[M]=v.slice():R[M]=v.clone(),!0;{let I=R[M];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return R[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function p(v){let R=v.uniforms,M=0,I=16;for(let x=0,T=R.length;x<T;x++){let B=Array.isArray(R[x])?R[x]:[R[x]];for(let N=0,k=B.length;N<k;N++){let X=B[N],D=Array.isArray(X.value)?X.value:[X.value],O=Array.isArray(R[x])||Array.isArray(X.value),z=M;for(let Y=0,j=D.length;Y<j;Y++){let Z=D[Y],at=_(Z,O),bt=M%I,dt=bt%at.boundary,Ft=bt+dt;M+=dt,Ft!==0&&I-Ft<at.storage&&(M+=I-Ft),Y===0&&(z=M),M+=at.storage}let H=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new H((M-z)/Float32Array.BYTES_PER_ELEMENT),X.__offset=z}}let b=M%I;return b>0&&(M+=I-b),v.__size=M,v.__cache={},this}function _(v,R){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):se("WebGLRenderer: Unsupported uniform value type.",v),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let R=v.target;R.removeEventListener("dispose",m),r.deleteBuffer(i[R.id]),delete i[R.id],delete s[R.id]}function g(){for(let v in i)r.deleteBuffer(i[v]);i={},s={}}return{bind:o,update:a,dispose:g}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function t_(){return yi===null&&(yi=new Ui(Qv,16,16,ss,oi),yi.name="DFG_LUT",yi.minFilter=tn,yi.magFilter=tn,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Dl=class{constructor(t={}){let{canvas:e=Vd(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=f,m=new Set([$a,ja,Za]),g=new Set([Bn,On,gr,Ts,qa,Xa]),v=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,b=null,x=[],T=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,k=!1,X=null,D=null,O=null,z=null;this._outputColorSpace=An;let H=0,Y=0,j=null,Z=-1,at=null,bt=new Me,dt=new Me,Ft=null,et=new _e(0),_t=0,yt=e.width,Mt=e.height,wt=1,$t=null,de=null,Ot=new Me(0,0,yt,Mt),ne=new Me(0,0,yt,Mt),Se=!1,re=new bs,Fe=new Aa,Te=!1,$e=!1,fe=new ve,ln=new W,A=new Me,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ht=!1;function lt(){return j===null?wt:1}let P=n;function zt(E,G){return e.getContext(E,G)}let Et,Ut,ct,Kt,Lt,It,L,S,q,ft,rt,mt,xt,Q,nt,St,Rt,U,it,ot,gt,pt,Nt;try{let E={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),P===null){let G="webgl2";if(P=zt(G,E),P===null)throw zt(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vt()}catch(E){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),te("WebGLRenderer: "+E.message),E}function Vt(){Et=new ux(P),Et.init(),gt=new Yv(P,Et),Ut=new tx(P,Et,t,gt),ct=new qv(P,Et),Ut.reversedDepthBuffer&&h&&ct.buffers.depth.setReversed(!0),D=P.createFramebuffer(),O=P.createFramebuffer(),z=P.createFramebuffer(),Kt=new px(P),Lt=new Pv,It=new Xv(P,Et,ct,Lt,Ut,gt,Kt),L=new hx(N),S=new fm(P),pt=new K0(P,S),q=new dx(P,S,Kt,pt),ft=new gx(P,q,S,pt,Kt),U=new mx(P,Ut,It),nt=new ex(Lt),rt=new Iv(N,L,Et,Ut,pt,nt),mt=new Jv(N,Lt),xt=new Nv,Q=new zv(Et),Rt=new J0(N,L,ct,ft,p,l),St=new Wv(N,ft,Ut),Nt=new Kv(P,Kt,Ut,ct),it=new Q0(P,Et,Kt),ot=new fx(P,Et,Kt),Kt.programs=rt.programs,N.capabilities=Ut,N.extensions=Et,N.properties=Lt,N.renderLists=xt,N.shadowMap=St,N.state=ct,N.info=Kt}_!==Bn&&(B=new vx(_,e.width,e.height,a,i,s));let ut=new Bh(N,P);this.xr=ut,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let E=Et.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Et.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(E){E===void 0||E===wt||(wt=E,this.setSize(yt,Mt,!1))},this.getSize=function(E){return E.set(yt,Mt)},this.setSize=function(E,G,st=!0){if(ut.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}yt=E,Mt=G,e.width=Math.floor(E*wt),e.height=Math.floor(G*wt),st===!0&&(e.style.width=E+"px",e.style.height=G+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(yt*wt,Mt*wt).floor()},this.setDrawingBufferSize=function(E,G,st){yt=E,Mt=G,wt=st,e.width=Math.floor(E*st),e.height=Math.floor(G*st),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,E,G)},this.setEffects=function(E){if(_===Bn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let G=0;G<E.length;G++)if(E[G].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(bt)},this.getViewport=function(E){return E.copy(Ot)},this.setViewport=function(E,G,st,$){E.isVector4?Ot.set(E.x,E.y,E.z,E.w):Ot.set(E,G,st,$),ct.viewport(bt.copy(Ot).multiplyScalar(lt()).round())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,G,st,$){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,G,st,$),ct.scissor(dt.copy(ne).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(E){ct.setScissorTest(Se=E)},this.setOpaqueSort=function(E){$t=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(E=!0,G=!0,st=!0){let $=0;if(E){let K=!1;if(j!==null){let Ct=j.texture.format;K=m.has(Ct)}if(K){let Ct=j.texture.type,qt=g.has(Ct),Pt=Rt.getClearColor(),Dt=Rt.getClearAlpha(),Zt=Pt.r,Qt=Pt.g,pe=Pt.b;qt?(v[0]=Zt,v[1]=Qt,v[2]=pe,v[3]=Dt,P.clearBufferuiv(P.COLOR,0,v)):(R[0]=Zt,R[1]=Qt,R[2]=pe,R[3]=Dt,P.clearBufferiv(P.COLOR,0,R))}else $|=P.COLOR_BUFFER_BIT}G&&($|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&($|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&P.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),X=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),B!==null&&B.dispose(),Rt.dispose(),xt.dispose(),Q.dispose(),It.dispose(),Lt.dispose(),L.dispose(),ft.dispose(),q.dispose(),pt.dispose(),Nt.dispose(),rt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Fs),ut.removeEventListener("sessionend",Ar),Ti.stop()};function ae(E){E.preventDefault(),yh("WebGLRenderer: Context Lost."),k=!0}function Wt(){yh("WebGLRenderer: Context Restored."),k=!1;let E=Kt.autoReset,G=St.enabled,st=St.autoUpdate,$=St.needsUpdate,K=St.type;Vt(),Kt.autoReset=E,St.enabled=G,St.autoUpdate=st,St.needsUpdate=$,St.type=K}function Tt(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ie(E){let G=E.target;G.removeEventListener("dispose",ie),Ne(G)}function Ne(E){be(E),Lt.remove(E)}function be(E){let G=Lt.get(E).programs;G!==void 0&&(G.forEach(function(st){rt.releaseProgram(st)}),(E.isShaderMaterial||E.isNodeMaterial)&&rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,st,$,K,Ct){G===null&&(G=J);let qt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Pt=tc(E,G,st,$,K);ct.setMaterial($,qt);let Dt=st.index,Zt=1;if($.wireframe===!0){if(Dt=q.getWireframeAttribute(st),Dt===void 0)return;Zt=2}let Qt=st.drawRange,pe=st.attributes.position,Xt=Qt.start*Zt,oe=(Qt.start+Qt.count)*Zt;Ct!==null&&(Xt=Math.max(Xt,Ct.start*Zt),oe=Math.min(oe,(Ct.start+Ct.count)*Zt)),Dt!==null?(Xt=Math.max(Xt,0),oe=Math.min(oe,Dt.count)):pe!=null&&(Xt=Math.max(Xt,0),oe=Math.min(oe,pe.count));let Ue=oe-Xt;if(Ue<0||Ue===1/0)return;pt.setup(K,$,Pt,st,Dt);let Ce,Re=it;if(Dt!==null&&(Ce=S.get(Dt),Re=ot,Re.setIndex(Ce)),K.isMesh)$.wireframe===!0?(ct.setLineWidth($.wireframeLinewidth*lt()),Re.setMode(P.LINES)):Re.setMode(P.TRIANGLES);else if(K.isLine){let Ge=$.linewidth;Ge===void 0&&(Ge=1),ct.setLineWidth(Ge*lt()),K.isLineSegments?Re.setMode(P.LINES):K.isLineLoop?Re.setMode(P.LINE_LOOP):Re.setMode(P.LINE_STRIP)}else K.isPoints?Re.setMode(P.POINTS):K.isSprite&&Re.setMode(P.TRIANGLES);if(K.isBatchedMesh)if(Et.get("WEBGL_multi_draw"))Re.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ge=K._multiDrawStarts,Ht=K._multiDrawCounts,mn=K._multiDrawCount,ye=Dt?S.get(Dt).bytesPerElement:1,Rn=Lt.get($).currentProgram.getUniforms();for(let en=0;en<mn;en++)Rn.setValue(P,"_gl_DrawID",en),Re.render(Ge[en]/ye,Ht[en])}else if(K.isInstancedMesh)Re.renderInstances(Xt,Ue,K.count);else if(st.isInstancedBufferGeometry){let Ge=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Ht=Math.min(st.instanceCount,Ge);Re.renderInstances(Xt,Ue,Ht)}else Re.render(Xt,Ue)};function Ns(E,G,st,$){X!==null&&E.isNodeMaterial&&X.setObject($,E),Te===!0&&nt.setState(E,st,!1),E.transparent===!0&&E.side===sn&&E.forceSinglePass===!1?(E.side=Cn,E.needsUpdate=!0,ds(E,G,$),E.side=ns,E.needsUpdate=!0,ds(E,G,$),E.side=sn):ds(E,G,$)}this.compile=function(E,G,st=null){st===null&&(st=E),X!==null&&X.renderStart(E,G,st),b=Q.get(st),b.init(G),T.push(b),st.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),E!==st&&E.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),X!==null&&X.updateLights(b.state.lightsArray),$e=this.localClippingEnabled,Te=nt.init(this.clippingPlanes,$e),Te===!0&&nt.setGlobalState(this.clippingPlanes,G),X!==null&&St.render(b.state.shadowsArray,st,G);let $=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ct=K.material;if(Ct)if(Array.isArray(Ct))for(let qt=0;qt<Ct.length;qt++){let Pt=Ct[qt];Ns(Pt,st,G,K),$.add(Pt)}else Ns(Ct,st,G,K),$.add(Ct)}),b=T.pop(),X!==null&&X.renderEnd(),$},this.compileAsync=function(E,G,st=null){let $=this.compile(E,G,st);return new Promise(K=>{function Ct(){if($.forEach(function(qt){let Dt=Lt.get(qt).currentProgram;(Dt===void 0||Dt.isReady())&&$.delete(qt)}),$.size===0){K(E);return}setTimeout(Ct,10)}Et.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Ds=null;function wr(E){Ds&&Ds(E)}function Fs(){Ti.stop()}function Ar(){Ti.start()}let Ti=new gf;Ti.setAnimationLoop(wr),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(E){Ds=E,ut.setAnimationLoop(E),E===null?Ti.stop():Ti.start()},ut.addEventListener("sessionstart",Fs),ut.addEventListener("sessionend",Ar),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;X!==null&&X.renderStart(E,G);let st=ut.enabled===!0&&ut.isPresenting===!0,$=B!==null&&(j===null||st)&&B.begin(N,j);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(G),G=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(N,E,G,j),b=Q.get(E,T.length),b.init(G),b.state.textureUnits=It.getTextureUnits(),T.push(b),fe.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Fe.setFromArrayCamera(G):re.setFromProjectionMatrix(fe,qn,G.reversedDepth),$e=this.localClippingEnabled,Te=nt.init(this.clippingPlanes,$e),I=xt.get(E,x.length),I.init(),x.push(I),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let qt=N.xr.getDepthSensingMesh();qt!==null&&Er(qt,G,-1/0,N.sortObjects)}Er(E,G,0,N.sortObjects),I.finish(),X!==null&&X.updateLights(b.state.lightsArray),N.sortObjects===!0&&I.sort($t,de),ht=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ht&&Rt.addToRenderList(I,E),this.info.autoReset===!0&&this.info.reset(),Te===!0&&nt.beginShadows();let K=b.state.shadowsArray;if(St.render(K,E,G),Te===!0&&nt.endShadows(),($&&B.hasRenderPass())===!1){let qt=I.opaque,Pt=I.transmissive;if(b.setupLights(),G.isArrayCamera){let Dt=G.cameras;if(Pt.length>0)for(let Zt=0,Qt=Dt.length;Zt<Qt;Zt++){let pe=Dt[Zt];$n(qt,Pt,E,pe)}ht&&Rt.render(E);for(let Zt=0,Qt=Dt.length;Zt<Qt;Zt++){let pe=Dt[Zt];Tr(I,E,pe,pe.viewport)}}else Pt.length>0&&$n(qt,Pt,E,G),ht&&Rt.render(E),Tr(I,E,G)}j!==null&&Y===0&&(It.updateMultisampleRenderTarget(j),It.updateRenderTargetMipmap(j)),$&&B.end(N),E.isScene===!0&&E.onAfterRender(N,E,G),pt.resetDefaultState(),Z=-1,at=null,T.pop(),T.length>0?(b=T[T.length-1],It.setTextureUnits(b.state.textureUnits),Te===!0&&nt.setGlobalState(N.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,X!==null&&X.renderEnd()};function Er(E,G,st,$){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)st=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let qt=G.isArrayCamera?Fe:re;if(!E.frustumCulled||E.intersectsFrustum(qt)){$&&A.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);let Pt=ft.update(E),Dt=E.material;Dt.visible&&I.push(E,Pt,Dt,st,A.z,null,G)}}else if(E.isMesh||E.isLine||E.isPoints){let qt=G.isArrayCamera?Fe:re;if(!E.frustumCulled||E.intersectsFrustum(qt)){let Pt=ft.update(E),Dt=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),A.copy(E.boundingSphere.center)):(Pt.boundingSphere===null&&Pt.computeBoundingSphere(),A.copy(Pt.boundingSphere.center)),A.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(Dt)){let Zt=Pt.groups;for(let Qt=0,pe=Zt.length;Qt<pe;Qt++){let Xt=Zt[Qt],oe=Dt[Xt.materialIndex];oe&&oe.visible&&I.push(E,Pt,oe,st,A.z,Xt,G)}}else Dt.visible&&I.push(E,Pt,Dt,st,A.z,null,G)}}}let Ct=E.children;for(let qt=0,Pt=Ct.length;qt<Pt;qt++)Er(Ct[qt],G,st,$)}function Tr(E,G,st,$){let{opaque:K,transmissive:Ct,transparent:qt}=E;b.setupLightsView(st),Te===!0&&nt.setGlobalState(N.clippingPlanes,st),$&&ct.viewport(bt.copy($)),K.length>0&&us(K,G,st),Ct.length>0&&us(Ct,G,st),qt.length>0&&us(qt,G,st),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function $n(E,G,st,$){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){let Xt=Et.has("EXT_color_buffer_half_float")||Et.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new Mn(1,1,{generateMipmaps:!0,type:Xt?oi:Bn,minFilter:ri,samples:Math.max(4,Ut.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Ct=b.state.transmissionRenderTarget[$.id],qt=$.viewport||bt;Ct.setSize(qt.z*N.transmissionResolutionScale,qt.w*N.transmissionResolutionScale);let Pt=N.getRenderTarget(),Dt=N.getActiveCubeFace(),Zt=N.getActiveMipmapLevel();N.setRenderTarget(Ct),N.getClearColor(et),_t=N.getClearAlpha(),_t<1&&N.setClearColor(16777215,.5),N.clear(),ht&&Rt.render(st);let Qt=N.toneMapping;N.toneMapping=Zn;let pe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),Te===!0&&nt.setGlobalState(N.clippingPlanes,$),us(E,st,$),It.updateMultisampleRenderTarget(Ct),It.updateRenderTargetMipmap(Ct),Et.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let oe=0,Ue=G.length;oe<Ue;oe++){let Ce=G[oe],{object:Re,geometry:Ge,material:Ht,group:mn}=Ce;if(Ht.side===sn&&Re.layers.test($.layers)){let ye=Ht.side;Ht.side=Cn,Ht.needsUpdate=!0,wn(Re,st,$,Ge,Ht,mn),Ht.side=ye,Ht.needsUpdate=!0,Xt=!0}}Xt===!0&&(It.updateMultisampleRenderTarget(Ct),It.updateRenderTargetMipmap(Ct))}N.setRenderTarget(Pt,Dt,Zt),N.setClearColor(et,_t),pe!==void 0&&($.viewport=pe),N.toneMapping=Qt}function us(E,G,st){let $=G.isScene===!0?G.overrideMaterial:null;for(let K=0,Ct=E.length;K<Ct;K++){let qt=E[K],{object:Pt,geometry:Dt,group:Zt}=qt,Qt=qt.material;Qt.allowOverride===!0&&$!==null&&(Qt=$),Pt.layers.test(st.layers)&&wn(Pt,G,st,Dt,Qt,Zt)}}function wn(E,G,st,$,K,Ct){X!==null&&K.isNodeMaterial&&X.setObject(E,K),E.onBeforeRender(N,G,st,$,K,Ct),E.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(N,G,st,$,E,Ct),K.transparent===!0&&K.side===sn&&K.forceSinglePass===!1?(K.side=Cn,K.needsUpdate=!0,N.renderBufferDirect(st,G,$,K,E,Ct),K.side=ns,K.needsUpdate=!0,N.renderBufferDirect(st,G,$,K,E,Ct),K.side=sn):N.renderBufferDirect(st,G,$,K,E,Ct),E.onAfterRender(N,G,st,$,K,Ct)}function Us(E){let G=0;for(let st of E)st.texture!==null&&G++;return G}function ds(E,G,st){G.isScene!==!0&&(G=J);let $=Lt.get(E),K=b.state.lights,Ct=b.state.shadowsArray,qt=K.state.version,Pt=rt.getParameters(E,K.state,Ct,G,st,b.state.lightProbeGridArray),Dt=rt.getProgramCacheKey(Pt),Zt=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?G.environment:null,$.fog=G.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=L.get(E.envMap||$.environment,Qt),$.envMapRotation=$.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,Zt===void 0&&(E.addEventListener("dispose",ie),Zt=new Map,$.programs=Zt,$.programVariants=new Map);let pe=Zt.get(Dt);if(pe!==void 0){if($.currentProgram===pe&&$.lightsStateVersion===qt)return Ci(E,Pt),pe}else Pt.uniforms=rt.getUniforms(E),X!==null&&E.isNodeMaterial&&X.build(E,st,Pt),E.onBeforeCompile(Pt,N),pe=rt.acquireProgram(Pt,Dt),Zt.set(Dt,pe),$.uniforms=Pt.uniforms;let Xt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xt.clippingPlanes=nt.uniform),Ci(E,Pt),$.needsLights=Ao(E),$.lightsStateVersion=qt,$.needsLights&&(Xt.ambientLightColor.value=K.state.ambient,Xt.sunLights.value=K.state.sun,Xt.sunLightShadows.value=K.state.sunShadow,Xt.directionalLights.value=K.state.directional,Xt.directionalLightShadows.value=K.state.directionalShadow,Xt.spotLights.value=K.state.spot,Xt.spotLightShadows.value=K.state.spotShadow,Xt.rectAreaLights.value=K.state.rectArea,Xt.ltc_1.value=K.state.rectAreaLTC1,Xt.ltc_2.value=K.state.rectAreaLTC2,Xt.pointLights.value=K.state.point,Xt.pointLightShadows.value=K.state.pointShadow,Xt.hemisphereLights.value=K.state.hemi,Xt.sunShadowMatrix.value=K.state.sunShadowMatrix,Xt.sunShadowCascade.value=K.state.sunShadowCascade,Xt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Xt.spotLightMatrix.value=K.state.spotLightMatrix,Xt.spotLightMap.value=K.state.spotLightMap,Xt.pointShadowMatrix.value=K.state.pointShadowMatrix),$.numLightProbeGrids=Us(b.state.lightProbeGridArray),$.currentProgram=pe,$.uniformsList=null,pe}function wo(E,G,st,$,K){let Ct=Lt.get(E),qt=Ct.currentProgram.id+","+$+","+K,Pt=Ct.programVariants.get(qt);return Pt===void 0?(Pt=ds(E,G,st),Ct.programVariants.set(qt,Pt)):(Ct.currentProgram=Pt,Ct.uniformsList=null,Ct.outputColorSpace=$,Ct.toneMapping=K),Pt}function Cr(E){if(E.uniformsList===null){let G=E.currentProgram.getUniforms();E.uniformsList=xr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Ci(E,G){let st=Lt.get(E);st.outputColorSpace=G.outputColorSpace,st.batching=G.batching,st.batchingColor=G.batchingColor,st.instancing=G.instancing,st.instancingColor=G.instancingColor,st.instancingMorph=G.instancingMorph,st.skinning=G.skinning,st.morphTargets=G.morphTargets,st.morphNormals=G.morphNormals,st.morphColors=G.morphColors,st.morphTargetsCount=G.morphTargetsCount,st.numClippingPlanes=G.numClippingPlanes,st.numIntersection=G.numClipIntersection,st.vertexAlphas=G.vertexAlphas,st.vertexTangents=G.vertexTangents,st.toneMapping=G.toneMapping}function tc(E,G,st,$,K){G.isScene!==!0&&(G=J),It.resetTextureUnits();let Ct=G.fog,qt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?G.environment:null,Pt=j===null?N.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xe.workingColorSpace,Dt=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Zt=L.get($.envMap||qt,Dt),Qt=$.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pe=!!st.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!st.morphAttributes.position,oe=!!st.morphAttributes.normal,Ue=!!st.morphAttributes.color,Ce=Zn;$.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ce=N.toneMapping);let Re=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,Ge=Re!==void 0?Re.length:0,Ht=Lt.get($),mn=b.state.lights;if(Te===!0&&($e===!0||E!==at)){let Ie=E===at&&$.id===Z;nt.setState($,E,Ie)}let ye=!1,Rn=!1;$.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==mn.state.version||K.isBatchedMesh&&Ht.batching===!1||!K.isBatchedMesh&&Ht.batching===!0||K.isBatchedMesh&&Ht.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ht.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ht.instancing===!1||!K.isInstancedMesh&&Ht.instancing===!0||K.isSkinnedMesh&&Ht.skinning===!1||!K.isSkinnedMesh&&Ht.skinning===!0||K.isInstancedMesh&&Ht.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ht.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ht.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ht.instancingMorph===!1&&K.morphTexture!==null||Ht.envMap!==Zt||$.fog===!0&&Ht.fog!==Ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==nt.numPlanes||Ht.numIntersection!==nt.numIntersection)||Ht.vertexAlphas!==Qt||Ht.vertexTangents!==pe||Ht.morphTargets!==Xt||Ht.morphNormals!==oe||Ht.morphColors!==Ue||Ht.morphTargetsCount!==Ge||Ht.numLightProbeGrids!==Us(b.state.lightProbeGridArray)?ye=!0:(Ht.outputColorSpace!==Pt||Ht.toneMapping!==Ce)&&(Rn=!0):(ye=!0,Ht.__version=$.version);let en=Ht.currentProgram;(ye===!0||Rn===!0)&&(en=Rn===!0?wo($,G,K,Pt,Ce):ds($,G,K),X&&$.isNodeMaterial&&X.onUpdateProgram($,en,Ht));let ps=!1,Gn=!1,ci=!1,ge=en.getUniforms(),De=Ht.uniforms;if(ct.useProgram(en.program)&&(ps=!0,Gn=!0,ci=!0),$.id!==Z&&(Z=$.id,Gn=!0),ps||at!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ge.setValue(P,"projectionMatrix",E.projectionMatrix),ge.setValue(P,"viewMatrix",E.matrixWorldInverse);let Xe=ge.map.cameraPosition;Xe!==void 0&&Xe.setValue(P,ln.setFromMatrixPosition(E.matrixWorld)),Ut.logarithmicDepthBuffer&&ge.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ge.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),at!==E&&(at=E,Gn=!0,ci=!0)}if(Ht.needsLights&&(mn.state.sunShadowMap.length>0&&ge.setValue(P,"sunShadowMap",mn.state.sunShadowMap,It),mn.state.directionalShadowMap.length>0&&ge.setValue(P,"directionalShadowMap",mn.state.directionalShadowMap,It),mn.state.spotShadowMap.length>0&&ge.setValue(P,"spotShadowMap",mn.state.spotShadowMap,It),mn.state.pointShadowMap.length>0&&ge.setValue(P,"pointShadowMap",mn.state.pointShadowMap,It)),K.isSkinnedMesh){ge.setOptional(P,K,"bindMatrix"),ge.setOptional(P,K,"bindMatrixInverse");let Ie=K.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ge.setValue(P,"boneTexture",Ie.boneTexture,It))}K.isBatchedMesh&&(ge.setOptional(P,K,"batchingTexture"),ge.setValue(P,"batchingTexture",K._matricesTexture,It),ge.setOptional(P,K,"batchingIdTexture"),ge.setValue(P,"batchingIdTexture",K._indirectTexture,It),ge.setOptional(P,K,"batchingColorTexture"),K._colorsTexture!==null&&ge.setValue(P,"batchingColorTexture",K._colorsTexture,It));let cn=st.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&U.update(K,st,en),(Gn||Ht.receiveShadow!==K.receiveShadow)&&(Ht.receiveShadow=K.receiveShadow,ge.setValue(P,"receiveShadow",K.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&G.environment!==null&&(De.envMapIntensity.value=G.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=t_()),Gn){if(ge.setValue(P,"toneMappingExposure",N.toneMappingExposure),Ht.needsLights&&fs(De,ci),Ct&&$.fog===!0&&mt.refreshFogUniforms(De,Ct),mt.refreshMaterialUniforms(De,$,wt,Mt,b.state.transmissionRenderTarget[E.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Ie=M,Xe=0;for(let hn of b.state.lightProbeGridArray)hn.texture!==null&&(Ie.textures[Xe]=hn.texture,Ie.min[Xe]=hn.boundingBox.min,Ie.max[Xe]=hn.boundingBox.max,Ie.resolution[Xe]=hn.resolution,Ie.intensity[Xe]=hn.intensity,Xe++);for(let hn in Ie)Ie[hn].length=Xe;De.probesSH.value=Ie.textures,De.probesMin.value=Ie.min,De.probesMax.value=Ie.max,De.probesResolution.value=Ie.resolution,De.probesIntensity.value=Ie.intensity}xr.upload(P,Cr(Ht),De,It)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(xr.upload(P,Cr(Ht),De,It),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ge.setValue(P,"center",K.center),ge.setValue(P,"modelViewMatrix",K.modelViewMatrix),ge.setValue(P,"normalMatrix",K.normalMatrix),ge.setValue(P,"modelMatrix",K.matrixWorld),$.uniformsGroups!==void 0){let Ie=$.uniformsGroups;for(let Xe=0,hn=Ie.length;Xe<hn;Xe++){let Rr=Ie[Xe];Nt.update(Rr,en),Nt.bind(Rr,en)}}return en}function fs(E,G){E.ambientLightColor.needsUpdate=G,E.sunLights.needsUpdate=G,E.sunLightShadows.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function Ao(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(E,G,st){let $=Lt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Lt.get(E.texture).__webglTexture=G,Lt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:st,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,G){let st=Lt.get(E);st.__webglFramebuffer=G,st.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,st=0){j=E,H=G,Y=st;let $=null,K=!1,Ct=!1;if(E){let Pt=Lt.get(E);if(Pt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(P.FRAMEBUFFER,Pt.__webglFramebuffer),bt.copy(E.viewport),dt.copy(E.scissor),Ft=E.scissorTest,ct.viewport(bt),ct.scissor(dt),ct.setScissorTest(Ft),Z=-1;return}else if(Pt.__webglFramebuffer===void 0)It.setupRenderTarget(E);else if(Pt.__hasExternalTextures)It.rebindTextures(E,Lt.get(E.texture).__webglTexture,Lt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(Pt.__boundDepthTexture!==Qt){if(Qt!==null&&Lt.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");It.setupDepthRenderbuffer(E)}}let Dt=E.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Ct=!0);let Zt=Lt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[G])?$=Zt[G][st]:$=Zt[G],K=!0):E.samples>0&&It.useMultisampledRTT(E)===!1?$=Lt.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?$=Zt[st]:$=Zt,bt.copy(E.viewport),dt.copy(E.scissor),Ft=E.scissorTest}else bt.copy(Ot).multiplyScalar(wt).round(),dt.copy(ne).multiplyScalar(wt).round(),Ft=Se;if(st!==0&&($=D),ct.bindFramebuffer(P.FRAMEBUFFER,$)&&ct.drawBuffers(E,$),ct.viewport(bt),ct.scissor(dt),ct.setScissorTest(Ft),K){let Pt=Lt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+G,Pt.__webglTexture,st)}else if(Ct){let Pt=G;for(let Dt=0;Dt<E.textures.length;Dt++){let Zt=Lt.get(E.textures[Dt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Dt,Zt.__webglTexture,st,Pt)}}else if(E!==null&&st!==0){let Pt=Lt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Pt.__webglTexture,st)}Z=-1};function Bs(E){let G=Lt.get(E);return(G.__readFormat!==E.format||G.__readType!==E.type)&&(G.__readFormat=E.format,G.__readType=E.type,G.__formatReadable=Ut.textureFormatReadable(E.format),G.__typeReadable=Ut.textureTypeReadable(E.type)),G}this.readRenderTargetPixels=function(E,G,st,$,K,Ct,qt,Pt=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qt!==void 0&&(Dt=Dt[qt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let Zt=ct.getBoundFramebuffer(P.READ_FRAMEBUFFER);ct.bindFramebuffer(P.READ_FRAMEBUFFER,Dt);try{let Qt=E.textures[Pt],pe=Qt.format,Xt=Qt.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt);let oe=Bs(Qt);if(oe.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(oe.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-$&&st>=0&&st<=E.height-K&&P.readPixels(G,st,$,K,gt.convert(pe),gt.convert(Xt),Ct)}finally{ct.bindFramebuffer(P.READ_FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(E,G,st,$,K,Ct,qt,Pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Lt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&qt!==void 0&&(Dt=Dt[qt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(G>=0&&G<=E.width-$&&st>=0&&st<=E.height-K){let Zt=ct.getBoundFramebuffer(P.READ_FRAMEBUFFER);ct.bindFramebuffer(P.READ_FRAMEBUFFER,Dt);let Qt=E.textures[Pt],pe=Qt.format,Xt=Qt.type;E.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pt);let oe=Bs(Qt);if(oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.bufferData(P.PIXEL_PACK_BUFFER,Ct.byteLength,P.STREAM_READ),P.readPixels(G,st,$,K,gt.convert(pe),gt.convert(Xt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(P.READ_FRAMEBUFFER,Zt);let Ce=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Gd(P,Ce,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ct),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ue),P.deleteSync(Ce),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,G=null,st=0){let $=Math.pow(2,-st),K=Math.floor(E.image.width*$),Ct=Math.floor(E.image.height*$),qt=G!==null?G.x:0,Pt=G!==null?G.y:0;It.setTexture2D(E,0),ct.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,st,0,0,qt,Pt,K,Ct),ct.unbindTexture()},this.copyTextureToTexture=function(E,G,st=null,$=null,K=0,Ct=0){let qt,Pt,Dt,Zt,Qt,pe,Xt,oe,Ue,Ce=E.isCompressedTexture?E.mipmaps[Ct]:E.image;if(st!==null)qt=st.max.x-st.min.x,Pt=st.max.y-st.min.y,Dt=st.isBox3?st.max.z-st.min.z:1,Zt=st.min.x,Qt=st.min.y,pe=st.isBox3?st.min.z:0;else{let ge=Math.pow(2,-K);qt=Math.floor(E.width*ge),Pt=Math.floor(E.height*ge),E.isDataArrayTexture?Dt=Ce.depth:E.isData3DTexture?Dt=Math.floor(Ce.depth*ge):Dt=1,Zt=0,Qt=0,pe=0}$!==null?(Xt=$.x,oe=$.y,Ue=$.z):(Xt=0,oe=0,Ue=0);let Re=gt.convert(G.format),Ge=gt.convert(G.type),Ht;G.isData3DTexture?(It.setTexture3D(G,0),Ht=P.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(It.setTexture2DArray(G,0),Ht=P.TEXTURE_2D_ARRAY):(It.setTexture2D(G,0),Ht=P.TEXTURE_2D),ct.activeTexture(P.TEXTURE0),ct.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),ct.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),ct.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let mn=ct.getParameter(P.UNPACK_ROW_LENGTH),ye=ct.getParameter(P.UNPACK_IMAGE_HEIGHT),Rn=ct.getParameter(P.UNPACK_SKIP_PIXELS),en=ct.getParameter(P.UNPACK_SKIP_ROWS),ps=ct.getParameter(P.UNPACK_SKIP_IMAGES);ct.pixelStorei(P.UNPACK_ROW_LENGTH,Ce.width),ct.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ce.height),ct.pixelStorei(P.UNPACK_SKIP_PIXELS,Zt),ct.pixelStorei(P.UNPACK_SKIP_ROWS,Qt),ct.pixelStorei(P.UNPACK_SKIP_IMAGES,pe);let Gn=E.isDataArrayTexture||E.isData3DTexture,ci=G.isDataArrayTexture||G.isData3DTexture;if(E.isDepthTexture){let ge=Lt.get(E),De=Lt.get(G),cn=Lt.get(ge.__renderTarget),Ie=Lt.get(De.__renderTarget);ct.bindFramebuffer(P.READ_FRAMEBUFFER,cn.__webglFramebuffer),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Xe=0;Xe<Dt;Xe++)Gn&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(E).__webglTexture,K,pe+Xe),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(G).__webglTexture,Ct,Ue+Xe)),P.blitFramebuffer(Zt,Qt,Zt+qt,Qt+Pt,Xt,oe,Xt+qt,oe+Pt,P.DEPTH_BUFFER_BIT,P.NEAREST);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Lt.has(E)){let ge=Lt.get(E),De=Lt.get(G);ct.bindFramebuffer(P.READ_FRAMEBUFFER,O),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,z);for(let cn=0;cn<Dt;cn++)Gn?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ge.__webglTexture,K,pe+cn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ge.__webglTexture,K),ci?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,De.__webglTexture,Ct,Ue+cn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,De.__webglTexture,Ct),K!==0?P.blitFramebuffer(Zt,Qt,Zt+qt,Qt+Pt,Xt,oe,Xt+qt,oe+Pt,P.COLOR_BUFFER_BIT,P.NEAREST):ci?P.copyTexSubImage3D(Ht,Ct,Xt,oe,Ue+cn,Zt,Qt,qt,Pt):P.copyTexSubImage2D(Ht,Ct,Xt,oe,Zt,Qt,qt,Pt);ct.bindFramebuffer(P.READ_FRAMEBUFFER,null),ct.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ci?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Ht,Ct,Xt,oe,Ue,qt,Pt,Dt,Re,Ge,Ce.data):G.isCompressedArrayTexture?P.compressedTexSubImage3D(Ht,Ct,Xt,oe,Ue,Ce.width,Ce.height,Dt,Re,Ce.data):P.texSubImage3D(Ht,Ct,Xt,oe,Ue,qt,Pt,Dt,Re,Ge,Ce):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ct,Xt,oe,qt,Pt,Re,Ge,Ce.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ct,Xt,oe,Ce.width,Ce.height,Re,Ce.data):P.texSubImage2D(P.TEXTURE_2D,Ct,Xt,oe,qt,Pt,Re,Ge,Ce);ct.pixelStorei(P.UNPACK_ROW_LENGTH,mn),ct.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ye),ct.pixelStorei(P.UNPACK_SKIP_PIXELS,Rn),ct.pixelStorei(P.UNPACK_SKIP_ROWS,en),ct.pixelStorei(P.UNPACK_SKIP_IMAGES,ps),Ct===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&P.generateMipmap(Ht),ct.unbindTexture()},this.initRenderTarget=function(E){Lt.get(E).__webglFramebuffer===void 0&&It.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?It.setTextureCube(E,0):E.isData3DTexture?It.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?It.setTexture2DArray(E,0):It.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){H=0,Y=0,j=null,ct.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var qe=(r,t,e)=>new W(r,t,e),Bl=r=>r*r*(3-2*r),Vn=(r,t,e)=>Math.min(e,Math.max(t,r)),ke=(r,t,e)=>r+(t-r)*e,rs=Math.PI*2,e_=qe(0,1,0),Oh=(r,t)=>{let e=(t-r)%rs;return e>Math.PI&&(e-=rs),e<-Math.PI&&(e+=rs),e};function Tf({n:r,TONO:t,SOMBRA:e,uniformes:n,mancha:i}){let s=(Ft,et)=>Array.from({length:Ft},et),o={M:{value:s(r,()=>new ve)},r4:{value:s(r,()=>new Me)},g4:{value:s(r,()=>new Me)},b4:{value:s(r,()=>new Me)},aire:{value:s(r,()=>new Me(0,0,0,1))},ojo:{value:s(r,()=>new Me(0,0,0,1))},pt:{value:s(r*12,()=>new W)},pata:{value:new Float32Array(r)},px:{value:.001},reloj:{value:0}},a={...n,...o},c=`${`#define N ${r}
`} uniform mat4 M[N]; uniform vec4 r4[N], g4[N], b4[N], aire[N], ojo[N]; uniform float px, reloj; varying vec4 vr, vg, vb; varying vec3 n, w; void luces(){ vr = r4[gl_InstanceID]; vg = g4[gl_InstanceID]; vb = b4[gl_InstanceID]; }`,u=`varying vec4 vr, vg, vb; varying vec3 n, w; uniform vec3 aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], conSol; ${t} ${e}
    vec3 luz(vec3 N, float envuelve){ vec4 q = vec4(1., N); vec3 e = max(vec3(dot(vr, q), dot(vg, q), dot(vb, q)), 0.);
      for (int i = 0; i < 3; i++) { vec3 d = focos[i] - w; float l2 = dot(d, d); d /= sqrt(l2); e += kLam * vec3(1., .74, .5) * min(6., fuerza[i] / l2) * smoothstep(.3, .75, d.y) * max(0., (dot(N, d) + envuelve) / (1. + envuelve)); }
      if (conSol > 0.) { vec4 z = aSol * vec4(w, 1.); e += kSol * tapa(fija, z.xyz * .5 + .5, .012) * max(0., (dot(N, aLuz) + envuelve) / (1. + envuelve)); } return e; }`,d=new Xn,h=(Ft,et,_t,yt,Mt)=>{let wt=new dr;for(let de in Ft.attributes)wt.setAttribute(de,Ft.attributes[de]);wt.setIndex(Ft.index),wt.instanceCount=r;let $t=new Ve(wt,new je({...Mt,side:yt,uniforms:a,vertexShader:c+et,fragmentShader:u+_t}));return $t.frustumCulled=!1,d.add($t),$t},f="float az(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); } float ru(vec3 p){ vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(mix(az(i), az(i + vec3(1,0,0)), f.x), mix(az(i + vec3(0,1,0)), az(i + vec3(1,1,0)), f.x), f.y), mix(mix(az(i + vec3(0,0,1)), az(i + vec3(1,0,1)), f.x), mix(az(i + vec3(0,1,1)), az(i + vec3(1,1,1)), f.x), f.y), f.z); }",p=h(new Qr(.7,5),"varying vec3 o; void main(){ luces(); o = position + float(gl_InstanceID) * 3.; mat4 m = M[gl_InstanceID]; vec4 p = m * vec4(position, 1.); w = p.xyz; n = normalize(mat3(m) * position); gl_Position = projectionMatrix * viewMatrix * p; }",`varying vec3 o; ${f} void main(){ float g = ru(o * 7.) * .6 + ru(o * 19.) * .4; vec3 N = normalize(n); gl_FragColor = vec4(tono(luz(N, .45) * vec3(.0112, .0106, .0110) * (.45 + 1.1 * g) / 3.14159), 1.); }`);p.onBeforeRender=(Ft,et,_t)=>{let yt=Ft.getRenderTarget();o.px.value=2/(_t.projectionMatrix.elements[5]*(yt?yt.height:Ft.domElement.height))};let _=7,m=()=>(_=_*16807%2147483647)/2147483647,g=[qe(.315,.17,.66),qe(-.315,.17,.66)],v=[],R=[],M=[],I=3400,b=5;for(let Ft=0;Ft<I;Ft++){let et=1-2*(Ft+.5)/I,_t=Math.sqrt(1-et*et),yt=Ft*2.39996+m()*.6,Mt=qe(Math.cos(yt)*_t,et,Math.sin(yt)*_t);if(g.some(ne=>ne.clone().normalize().angleTo(Mt)<.4))continue;let wt=m()<.025,$t=wt?ke(.46,.62,m()):ke(.17,.42,m()**1.3),de=v.length/4,Ot=m();for(let ne=0;ne<=b;ne++){for(let Se of ne<b?[-1,1]:[0])v.push(ne/b,Se,$t,Ot),R.push(Mt.x,Mt.y,Mt.z);ne&&ne<b&&M.push(de+ne*2-2,de+ne*2-1,de+ne*2,de+ne*2,de+ne*2-1,de+ne*2+1)}M.push(de+b*2-2,de+b*2-1,de+b*2)}let x=(Ft,et)=>{let _t=new dr;for(let yt in Ft)_t.setAttribute(yt,new Ye(new Float32Array(Ft[yt][0]),Ft[yt][1]));return _t.setIndex(et),_t};h(x({position:[R,3],pelo:[v,4]},M),`attribute vec4 pelo; varying vec3 fibra; void main(){
      luces(); mat4 m = M[gl_InstanceID]; vec4 a = aire[gl_InstanceID]; float t = pelo.x, s = pelo.w * 6.2832, L = pelo.z; vec3 q = position, t1 = normalize(cross(q, vec3(sin(s * 7.), cos(s * 5.), sin(s * 3.)))), t2 = cross(q, t1);
      vec3 tiembla = vec3(sin(reloj * 5. + s * 5.), sin(reloj * 6. + s * 9.), sin(reloj * 5.5 + s * 13.)) * .05;
      vec3 c = q * (.60 + L * a.w * t * (1. - .22 * t)) + (t1 * sin(t * (1.8 + 2.4 * fract(s * 3.7)) + s) - t1 * sin(s) + t2 * t * (fract(s * 5.3) - .5) * 1.7) * L * .50 + (tiembla + a.xyz * (.5 + .9 * pelo.w)) * t * t * (L + .22);
      vec4 g = m * vec4(c, 1.); vec3 dir = normalize(mat3(m) * q), ver = normalize(cameraPosition - g.xyz), eje = normalize(mat3(m) * (q + t2 * (fract(s * 5.3) - .5) * .8)), lado = normalize(cross(eje, ver) + 1e-5); float R = length(m[1].xyz), fino = .0088 * R * (1. - t * .4), an = max(fino, px * distance(cameraPosition, g.xyz) * .5);
      w = g.xyz + lado * pelo.y * an; n = normalize(dir + ver * .25 + lado * pelo.y * .3); fibra = vec3(t, clamp(fino / an * 1.6, .30, 1.), fract(s * 9.1)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,"varying vec3 fibra; void main(){ float t = fibra.x; vec3 a = mix(vec3(.0062, .0059, .0062), vec3(.037, .0345, .034), t * t) * (.65 + .7 * fibra.z); gl_FragColor = vec4(tono(luz(normalize(n), .6) * a / 3.14159), (1. - .92 * smoothstep(.15, 1., t)) * mix(1., fibra.y, smoothstep(0., .5, t))); }",sn,{alphaToCoverage:!0});let T=h(new Tn(2,2),"varying vec3 o; void main(){ luces(); mat4 m = M[gl_InstanceID]; vec3 c = m[3].xyz, z = normalize(cameraPosition - c), x = normalize(cross(vec3(0., 1., 0.), z)), y = cross(z, x); float R = length(m[1].xyz); o = vec3(position.xy * 1.16, float(gl_InstanceID)); w = c + (x * position.x + y * position.y) * R * 1.16; n = normalize(x * position.x + y * position.y + z * .5); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }",`varying vec3 o; uniform float reloj; ${f} void main(){ float r = length(o.xy), g = ru(vec3(o.xy * 5., o.z * 7. + reloj * .25)) * .6 + ru(vec3(o.xy * 13., o.z * 3. - reloj * .3)) * .4, a = smoothstep(1.14, .66, r + (g - .5) * .34) * .5; if (a < .01) discard; gl_FragColor = vec4(tono(luz(normalize(n), .6) * vec3(.017, .016, .016) / 3.14159), a); }`,sn,{transparent:!0,depthWrite:!1});T.renderOrder=2;let B=[],N=[],k=[],X=new hr(1,28,18,0,rs,0,1.5).rotateX(Math.PI/2);g.forEach((Ft,et)=>{let _t=B.length/4,yt=X.attributes.position;for(let Mt=0;Mt<yt.count;Mt++)B.push(yt.getX(Mt),yt.getY(Mt),yt.getZ(Mt),et?-1:1),N.push(0,0,0);for(let Mt of X.index.array)k.push(Mt+_t)}),h(x({position:[N,3],plato:[B,4]},k),`attribute vec4 plato; varying vec3 q; varying vec4 mi; void main(){ luces(); mat4 m = M[gl_InstanceID]; mi = ojo[gl_InstanceID]; q = plato.xyz; float s = plato.w; vec3 eje = normalize(vec3(s * .30, .13, 1.)), x = normalize(cross(vec3(0., 1., 0.), eje)), y = cross(eje, x); mat3 b = mat3(x, y, eje);
      vec4 p = m * vec4(vec3(s * .315, .17, .70) + b * (q * vec3(.292, .305 , .20)), 1.); w = p.xyz; n = normalize(mat3(m) * (b * (q / vec3(1., 1., .7)))); gl_Position = projectionMatrix * viewMatrix * p; }`,`varying vec3 q; varying vec4 mi; void main(){ vec3 N = normalize(n); float aa = fwidth(q.y) + .004; vec3 e = luz(N, .6), V_ = normalize(cameraPosition - w); float r = length(q.xy);
      vec2 c = q.xy - mi.xy; float ap = fwidth(length(c)) + .004, pu = smoothstep(.52 * mi.w + ap, .52 * mi.w - ap, length(c)); vec3 a = mix(vec3(.80, .775, .69), vec3(.55, .50, .42), smoothstep(.72, 1., r)); a = mix(a, vec3(.006), pu);
      vec3 x = (e + .10) * a / 3.14159 * mix(.72, 1.05, smoothstep(.95, -.1, q.y)); x += (e * .22 + .05) * (smoothstep(.125 + aa, .125 - aa, length(q.xy - mi.xy - vec2(-.17, .18) * mi.w)) + .35 * smoothstep(.055 + aa, .055 - aa, length(q.xy - mi.xy - vec2(.16, -.17) * mi.w)));
      float parp = max(smoothstep(-aa, aa, q.y - mix(1.05, -.26, mi.z) + q.x * q.x * .12), smoothstep(-aa, aa, mix(-1.05, -.16, mi.z) - q.y)); x = mix(x, e * vec3(.012) / 3.14159, parp); gl_FragColor = vec4(tono(x), 1.); }`);let D=[],O=[],z=(Ft,et,_t)=>{let yt=D.length/4;for(let Mt=0;Mt<=_t;Mt++){for(let wt of[-1,1])D.push(Ft,et,Mt/_t,wt);Mt&&O.push(yt+Mt*2-2,yt+Mt*2-1,yt+Mt*2,yt+Mt*2,yt+Mt*2-1,yt+Mt*2+1)}};for(let Ft=0;Ft<4;Ft++){z(Ft,0,12);for(let et=1;et<4;et++)z(Ft,et,1)}h(x({position:[D.flatMap((Ft,et)=>et%4?[]:[0,0,0]),3],trazo:[D,4]},O),`attribute vec4 trazo; uniform vec3 pt[N * 12]; uniform float pata[N]; void main(){
      luces(); float sale = pata[gl_InstanceID]; if (sale < .03) { gl_Position = vec4(2., 2., 2., 1.); return; } mat4 m = M[gl_InstanceID]; int k = gl_InstanceID * 12 + int(trazo.x + .5) * 3; vec3 A = pt[k], K = pt[k + 1], F = pt[k + 2], C = 2. * K - (A + F) * .5, p, tg; float t = trazo.z, R = length(m[1].xyz), an = .040;
      if (trazo.y < .5) { p = mix(mix(A, C, t), mix(C, F, t), t); tg = mix(C - A, F - C, t); }
      else { vec3 baja = normalize(F - C), fr = normalize(vec3(m[2].x, 0., m[2].z)), la = vec3(fr.z, 0., -fr.x); float j = trazo.y - 2.; vec3 dd = trazo.x < 1.5 ? normalize(fr + la * j * .85 + vec3(0., -.05, 0.)) : normalize(baja + normalize(cross(baja, cameraPosition - F)) * j * .75); tg = dd; p = F + dd * R * .19 * t * sale; an = .030 * (1. - t * .5); }
      vec3 ver = normalize(cameraPosition - p), lado = normalize(cross(tg, ver) + 1e-6); w = p + lado * trazo.w * max(an * R * min(1., sale * 1.6), px * distance(cameraPosition, p) * .55); n = normalize(ver + lado * trazo.w * .7 + vec3(0., .4, 0.)); gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,"void main(){ gl_FragColor = vec4(tono(luz(normalize(n), .4) * vec3(.010, .0095, .010) / 3.14159), 1.); }",sn);let H=new vi(new hr(.92,14,10),new je({side:sn,vertexShader:"void main(){ gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:"void main(){ gl_FragColor = vec4(1.); }"}),r);H.frustumCulled=!1;let Y=new vi(new Tn(1,1).rotateX(-Math.PI/2),new ii({map:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),r);Y.frustumCulled=!1,Y.renderOrder=1,d.add(Y);let j=90,Z=new Float32Array(j*3),at=new Float32Array(j*4),bt=new dn;bt.setAttribute("position",new Ye(Z,3)),bt.setAttribute("mota",new Ye(at,4));let dt=new Zr(bt,new je({transparent:!0,depthWrite:!1,uniforms:a,vertexShader:"attribute vec4 mota; uniform float px; varying vec4 m; void main(){ m = mota; vec4 p = viewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = max(1.5, mota.w / (px * -p.z)); }",fragmentShader:`varying vec4 m; ${t} void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = fract(m.z) * smoothstep(1., .1, r); if (a < .01) discard; gl_FragColor = vec4(tono(vec3(m.x, m.y, m.y * .95)), a); }`}));return dt.frustumCulled=!1,dt.renderOrder=3,d.add(dt),{todo:d,eco:H,manchas:Y,datos:o,polvo:dt,MOTAS:j}}function Cf(r,t,e,{n,quieto:i=!1,azar:s=Math.random}={}){let{datos:o}=r,a=(A,J)=>ke(A,J,s()),l=A=>A[Math.floor(s()*A.length)],c=-2.35,u=.09,d=53,h=36,f=-1.15,p=(A,J)=>[Math.round((A-c)/u),Math.round((J-f)/u)],_=(A,J)=>[c+A*u,f+J*u],m=[],g=0,v=0,R=0,M=()=>[...t.ocupado,...m.filter(A=>A.y<.25).map(A=>[A.x,A.z,A.h*.43])],I=(A,J,ht,lt)=>A>c&&A<2.4&&J>f&&J<1.95&&ht.every(P=>P.length===4?Math.abs(A-P[0])>P[2]+lt||Math.abs(J-P[1])>P[3]+lt:Math.hypot(A-P[0],J-P[1])>P[2]+lt);function b(A,J,ht,lt){let P=M(),zt=.075,[Et,Ut]=p(A,J),[ct,Kt]=p(ht,lt),Lt=(mt,xt)=>xt*d+mt;if(Et<0||Ut<0||Et>=d||Ut>=h||ct<0||Kt<0||ct>=d||Kt>=h)return null;let It=new Float32Array(d*h).fill(1/0),L=new Int32Array(d*h).fill(-1),S=[[0,Et,Ut]];for(It[Lt(Et,Ut)]=0;S.length;){let mt=0;for(let nt=1;nt<S.length;nt++)S[nt][0]<S[mt][0]&&(mt=nt);let[,xt,Q]=S.splice(mt,1)[0];if(xt===ct&&Q===Kt)break;for(let nt=-1;nt<2;nt++)for(let St=-1;St<2;St++){let Rt=xt+nt,U=Q+St;if(!nt&&!St||Rt<0||U<0||Rt>=d||U>=h)continue;let[it,ot]=_(Rt,U);if(!I(it,ot,P,zt)&&!(Rt===ct&&U===Kt)&&Math.hypot(Rt-Et,U-Ut)>1.5)continue;let gt=It[Lt(xt,Q)]+Math.hypot(nt,St);gt<It[Lt(Rt,U)]-1e-4&&(It[Lt(Rt,U)]=gt,L[Lt(Rt,U)]=Lt(xt,Q),S.push([gt+Math.hypot(Rt-ct,U-Kt),Rt,U]))}}if(L[Lt(ct,Kt)]<0)return null;let q=[[ht,lt]];for(let mt=L[Lt(ct,Kt)];mt>=0&&mt!==Lt(Et,Ut);mt=L[mt])q.push(_(mt%d,Math.floor(mt/d)));q.push([A,J]),q.reverse();let ft=(mt,xt)=>{let Q=Math.ceil(Math.hypot(xt[0]-mt[0],xt[1]-mt[1])/.04);for(let nt=1;nt<Q;nt++)if(!I(ke(mt[0],xt[0],nt/Q),ke(mt[1],xt[1],nt/Q),P,zt)&&nt>3)return!1;return!0},rt=[q[0]];for(let mt=0;mt<q.length-1;){let xt=q.length-1;for(;xt>mt+1&&!ft(q[mt],q[xt]);)xt--;rt.push(q[xt]),mt=xt}return rt}let x=Array.from({length:n},(A,J)=>({i:J,R:ke(.046,.066,J*.618%1),p:qe(0,0,0),v:0,rumbo:0,omega:0,fase:J*.37,corre:0,vuela:0,alza:0,va:0,chata:0,vchata:0,susto:0,sienta:0,lado:0,plan:null,pausa:a(.2,2.5),mira:null,mx:0,my:0,parp:0,parpadeo:a(1,5),pest:0,manos:0,viento:qe(0,0,0),antes:qe(0,0,0),c:qe(0,0,0),m:[0,1].map(()=>qe(0,0,0)),nuevo:!0,q:new nn,patas:0,sigue:0,mece:0,topa:0,tierra:0})),T=(A,J,ht,lt=0)=>Math.hypot(A.p.x-J,A.p.z-ht,A.p.y-lt),B=(A,J,ht,lt)=>x.every(P=>P===A||T(P,J,ht,lt)>(P.R+A.R)*1.3)&&m.every(P=>Math.abs(P.y-lt)>.3||Math.hypot(P.x-J,P.z-ht)>P.h*.43+A.R*1.35),N=Array.from({length:r.MOTAS??0},()=>({v:qe(0,0,0),vida:0,dura:1,r:0,luz:0})),k=0;function X(A,J,ht){for(;J>0;J--){let lt=k++%N.length,P=N[lt],zt=s()*rs,Et=o.r4.value[A.i];r.polvo.geometry.attributes.position.setXYZ(lt,A.c.x+Math.sin(zt)*A.R*.8,A.c.y+a(-.8,.3)*A.R*(A.vuela?1:1.2),A.c.z+Math.cos(zt)*A.R*.8),P.v.set(Math.sin(zt)*ht*a(.3,1),ht*a(.1,.7),Math.cos(zt)*ht*a(.3,1)),P.vida=P.dura=a(.7,1.7),P.r=a(.004,.011),P.luz=.01+Math.max(0,Et.x)*.03}}function D(A){let J=r.polvo.geometry.attributes.position,ht=r.polvo.geometry.attributes.mota;N.forEach((lt,P)=>{if(lt.vida<=0){ht.setXYZW(P,0,0,0,0);return}lt.vida-=A,lt.v.multiplyScalar(Math.exp(-A*3.2)),J.setXYZ(P,J.getX(P)+(lt.v.x+Math.sin(g*2+P)*.02)*A,J.getY(P)+(lt.v.y+.012)*A,J.getZ(P)+lt.v.z*A);let zt=Math.max(0,lt.vida/lt.dura);ht.setXYZW(P,lt.luz*1.05,lt.luz,Math.min(.98,Math.sin(Math.PI*zt**.7)*.42||0),lt.r*(1.7-zt*.7))}),J.needsUpdate=ht.needsUpdate=!0}let O=A=>{let J=0;return(ht,lt)=>(J+=lt)>=A},z=A=>J=>(J.mira=A,!0),H=(A,J,ht,lt=9)=>{let P=Oh(J.rumbo,A);return J.omega=ke(J.omega,Vn(P*11,-lt,lt),1-Math.exp(-ht*16)),J.rumbo+=J.omega*ht,Math.abs(P)},Y=A=>{let J=0;return(ht,lt)=>{let P=A(ht);return J+=lt,ht.fase+=lt*2.6,ht.corre=ke(ht.corre,.35,1-Math.exp(-lt*12)),!P||H(Math.atan2(P.x-ht.p.x,P.z-ht.p.z),ht,lt)<.12||J>1.2}},j=(A,J,ht)=>{let lt=null,P=1,zt=0;return(Et,Ut)=>{if(!lt&&(lt=Et.p.y>.05?[[Et.p.x,Et.p.z],[A,J]]:b(Et.p.x,Et.p.z,A,J),!lt))return"no";zt+=Ut;let[ct,Kt]=lt[P],Lt=ct-Et.p.x,It=Kt-Et.p.z,L=Math.hypot(Lt,It),S=P===lt.length-1;if(L<(S?.03:.09))return S?!0:(P++,!1);if(zt>9)return"no";let q=H(Math.atan2(Lt,It),Et,Ut);return Et.meta=ht*Vn(1.25-q,.1,1)*(S?Vn(L/.14,.3,1):1),!1}},Z=(A=1,J=1)=>{let ht=J;return lt=>lt.alza>.002||lt.va>0?!1:ht-- >0?(lt.va=A,lt.vchata+=5,!1):!0},at=(A,J,ht)=>{let lt=null,P=0,zt=1,Et=s()*9;return(Ut,ct)=>{if(!lt){let q=Ut.p.clone(),ft=qe(A,J,ht),rt=null;for(let mt of[.55,.8,1.05,1.25,1.45]){let xt=Math.max(q.y,ft.y)+mt*(Math.max(q.y,ft.y)>.5?.45:1),Q=q.clone().lerp(ft,.15).setY(xt),nt=q.clone().lerp(ft,.5).setY(xt+.06),St=q.clone().lerp(ft,.86).setY(xt-.04),Rt=[q,Q,nt,St,ft],U=new Ki(Rt,!1,"catmullrom",.4),it=U.getPoints(14);if(it[0].y+=.06,it[14].y+=.06,it.every((ot,gt)=>!gt||t.pasa(it[gt-1],ot))&&it.every((ot,gt)=>gt<1||gt>13||m.every(pt=>Math.hypot(pt.x-ot.x,pt.y+pt.h*.5-ot.y,pt.z-ot.z)>pt.h*.5+.05))){rt=U;break}}if(!rt)return"no";lt=rt,zt=lt.getLength(),Ut.vchata+=4}Ut.vuela=Math.min(1,Ut.vuela+ct*3);let Kt=ke(.16,.4,Bl(Vn(Math.sin(Math.PI*P)*1.7,0,1)))*Vn(P*14+.25,0,1);P=Math.min(1,P+Kt*ct/zt);let Lt=Math.sin(Math.PI*P),It=lt.getPointAt(P);Et+=ct,It.x+=Math.sin(Et*1.7)*.035*Lt,It.y+=Math.sin(Et*2.3+1)*.03*Lt,It.z+=Math.sin(Et*1.3+2)*.035*Lt,Ut.p.copy(It);let L=lt.getTangentAt(Math.min(.98,P)),S=Math.atan2(t.camara.position.x-It.x,t.camara.position.z-It.z);return Ut.rumbo+=Oh(Ut.rumbo,S+Vn(Oh(S,Math.atan2(L.x,L.z)),-.8,.8)+Math.sin(Et*.9)*.5)*(1-Math.exp(-ct*2.2)),s()<ct*1.5&&X(Ut,1,.05),P<1?!1:(Ut.p.y=J,Ut.vchata-=5,X(Ut,4,.2),!0)}},bt=()=>(A,J)=>(A.vuela=Math.max(0,A.vuela-J*6),A.vuela===0),dt=A=>{let J=0;return(ht,lt)=>(J+=lt,ht.mece=Bl(Math.min(1,J/.2))*Bl(Vn((A-J)/.25,0,1)),J>=A)},Ft=A=>{let J=0,ht=!1;return(lt,P)=>(J+=P,lt.topa=Math.sin(Math.PI*Math.min(1,J/.34)),!ht&&J>.15&&(ht=!0,et(A)(lt)),J<.34?!1:(lt.topa=0,!0))},et=A=>J=>{let ht=A.x-J.p.x,lt=A.z-J.p.z,P=Math.hypot(ht,lt)||1;return P<A.h*.43+J.R*3&&t.toque(A.d,ht/P,lt/P),!0},_t=A=>{let J=M();for(let ht=0;ht<40;ht++){let lt=a(-1.9,1.7),P=a(-.75,1.75);if(I(lt,P,J,.09)&&Math.hypot(lt-A.p.x,P-A.p.z)>.5&&B(A,lt,P,0))return[lt,P]}return null},yt=()=>{let A=a(-1.6,1.6),J=a(-1.1,1.1);return[...s()<.7?[Y(ht=>{let lt=t.camara.position,P=Math.atan2(lt.x-ht.p.x,lt.z-ht.p.z)+J;return{x:ht.p.x+Math.sin(P),z:ht.p.z+Math.cos(P)}})]:[],z(ht=>qe(ht.p.x+Math.sin(ht.rumbo+A),ht.p.y+a(-.1,.5),ht.p.z+Math.cos(ht.rumbo+A))),O(a(.25,.8))]},Mt=A=>A.p.y<.05,wt={explora(A){if(!Mt(A)){for(let zt=0;zt<14;zt++){let Et=s()*rs,Ut=a(.15,.5),ct=A.p.x+Math.sin(Et)*Ut,Kt=A.p.z+Math.cos(Et)*Ut,Lt=Math.abs(ct)<2.67&&Math.abs(Kt)<2.25;for(let It=1;It<=8&&Lt;It++){let L=It/7,S=ke(A.p.x,ct,L),q=ke(A.p.z,Kt,L);Lt=B(A,S,q,A.p.y)&&[[0,0],[.05,0],[-.05,0],[0,.05],[0,-.05]].every(([ft,rt])=>Math.abs(t.alto(S+ft,A.p.y+.1,q+rt)-A.p.y)<.012)}if(Lt)return[z(null),j(ct,Kt,.32),...yt(),O(.3)]}return null}let J=_t(A);if(!J)return null;let ht=b(A.p.x,A.p.z,J[0],J[1]);if(!ht)return null;let lt=ht.length>2?ht[Math.floor(ht.length/2)]:[ke(A.p.x,J[0],.5),ke(A.p.z,J[1],.5)],P=a(.45,.8);return[z(null),j(...lt,P),...yt(),...s()<.5?yt():[],z(null),j(...J,P),...yt(),...s()<.3?[Z(1,2)]:[]]},daruma(A){if(!Mt(A))return null;let J=M(),ht=[];for(let ct of m)if(ct.y<.2&&ct.h<.45&&!ct.d.preso)for(let Kt=0;Kt<8;Kt++){let Lt=Kt*rs/8,It=ct.h*.43+A.R*1.35,L=ct.x+Math.sin(Lt)*It,S=ct.z+Math.cos(Lt)*It;I(L,S,J.filter(q=>Math.hypot(q[0]-ct.x,q[1]-ct.z)>.01),.07)&&B(A,L,S,0)&&ht.push([ct,L,S,Math.hypot(L-A.p.x,S-A.p.z)*.4+s()+(Math.cos(Lt)<-.3?.6:0)])}if(!ht.length)return null;let[lt,P,zt]=ht.sort((ct,Kt)=>ct[3]-Kt[3])[0],Et=lt.d.b.position,Ut=lt.h<.2;return[z(null),j(P,zt,a(.5,.8)),Y(()=>Et),z(()=>Et),O(a(.5,1)),...Ut?[Ft(lt),O(.9),Ft(lt),Z(.8),O(.9)]:[Z(1,3),O(.8)],z(null)]},flota(A){let J=t.perchas.filter(([Et,Ut,ct])=>B(A,Et,Ut,ct)&&Math.hypot(Et-A.p.x,Ut-A.p.z,ct-A.p.y)>.6).sort(()=>s()-.5).slice(0,3),ht=s()<(Mt(A)?.4:.75)?_t(A):null;if(ht&&J.unshift([ht[0],ht[1],0]),!J.length)return null;let[lt,P,zt]=J[0];return[z(()=>qe(lt,zt+.3,P)),Y(()=>({x:lt,z:P})),O(.25),z(null),at(lt,zt,P),bt(),O(a(.3,1)),...yt(),...yt()]},amigo(A){if(!Mt(A))return null;let J=l(x.filter(Et=>Et!==A&&!Et.plan&&Mt(Et)&&T(Et,A.p.x,A.p.z)<2));if(!J)return null;let ht=Math.atan2(A.p.x-J.p.x,A.p.z-J.p.z),lt=(A.R+J.R)*1.9,P=J.p.x+Math.sin(ht)*lt,zt=J.p.z+Math.cos(ht)*lt;return I(P,zt,M(),.07)?(J.plan=[z(()=>A.p),O(.5),Y(()=>A.p),O(1.1),Z(1,3),O(.4),z(null)],[z(()=>J.p),j(P,zt,.7),Y(()=>J.p),Z(1,3),dt(.9),O(.3),z(null)]):null},fila(A){if(!Mt(A))return null;let J=l(x.filter(P=>P!==A&&Mt(P)&&P.corre>.4&&T(P,A.p.x,A.p.z)<1.4));if(!J)return null;let ht=0,lt=a(3,6);return[z(null),(P,zt)=>{ht+=zt;let Et=J.p.x-Math.sin(J.rumbo)*(J.R+P.R)*1.8,Ut=J.p.z-Math.cos(J.rumbo)*(J.R+P.R)*1.8,ct=Math.hypot(Et-P.p.x,Ut-P.p.z);return ct>.05&&(H(Math.atan2(Et-P.p.x,Ut-P.p.z),P,zt),P.meta=Vn(ct*3,0,.85)),ht>lt||!Mt(J)},...yt()]},saluda:A=>[z("yo"),Y(()=>t.camara.position),O(.4),dt(1.5),...s()<.5?[Z(1,2)]:[],O(.4),z(null)]};function $t(A){let J=(Mt(A)?["explora","explora","explora","daruma","daruma","flota","flota","amigo","fila","saluda"]:["explora","flota","flota","saluda"]).sort(()=>s()-.5);for(let ht of J){if(ht==="saluda"&&s()<.5)continue;let lt=wt[ht](A);if(lt){A.plan=lt;return}}A.pausa=1}function de(A,J,ht,lt=!0){if(A.susto=1,A.sienta=0,A.vchata+=7,A.mece=A.topa=0,X(A,9,.5),A.mira=lt?"yo":null,A.vuela)return;let P=M(),zt=Math.atan2(A.p.x-J,A.p.z-ht),Et=null,Ut=-1;if(Mt(A))for(let Kt=0;Kt<24;Kt++){let Lt=zt+a(-1.3,1.3),It=a(.5,1.2),L=A.p.x+Math.sin(Lt)*It,S=A.p.z+Math.cos(Lt)*It,q=Math.hypot(L-J,S-ht);q>Ut&&S<1.8&&I(L,S,P,.08)&&B(A,L,S,0)&&(Ut=q,Et=[L,S])}let ct=lt?wt.flota(A):null;A.plan=[...lt?[Z(2.1),O(.12)]:[Z(1.1)],...lt&&ct?[z(null),...ct.slice(4)]:Et?[z(null),j(...Et,1.15),Y(()=>({x:J,z:ht})),z(()=>qe(J,.1,ht)),O(1.2),z(null)]:[O(.6)]]}function Ot(A,J){A.meta=0;let ht=R&&!A.plan;if(A.plan){let P=A.plan[0](A,J);P==="no"?(A.plan=A.vuela?[bt()]:null,A.pausa=.4):P&&(A.plan.shift(),A.plan.length||(A.plan=null,A.pausa=a(.2,2.2)))}else!ht&&(A.pausa-=J)<0&&$t(A);if(Mt(A)&&!A.susto){for(let P of m)if(P.v>.35&&P.y<.5&&Math.hypot(P.x-A.p.x,P.z-A.p.z)<P.h*.5+.22){de(A,P.x,P.z,!1);break}}if(A.v=ke(A.v,A.meta,1-Math.exp(-J*(A.meta>A.v?12:16))),A.v<.01&&(A.v=0),!A.meta&&!A.plan&&(A.omega*=Math.exp(-J*14)),A.v&&!A.vuela){A.p.x+=Math.sin(A.rumbo)*A.v*J,A.p.z+=Math.cos(A.rumbo)*A.v*J;for(let P of x)if(P!==A&&Math.abs(P.p.y-A.p.y)<.1){let zt=A.p.x-P.p.x,Et=A.p.z-P.p.z,Ut=Math.hypot(zt,Et)||1,ct=(P.R+A.R)*1.15-Ut;ct>0&&(A.p.x+=zt/Ut*ct*.35,A.p.z+=Et/Ut*ct*.35)}if(Mt(A)){for(let P of m)if(P.y<.25){let zt=A.p.x-P.x,Et=A.p.z-P.z,Ut=Math.hypot(zt,Et)||1,ct=P.h*.43+A.R*1.05-Ut;ct>0&&(A.p.x+=zt/Ut*ct,A.p.z+=Et/Ut*ct)}}}let lt=A.R*4.4;A.fase+=A.v*J/lt,A.corre=ke(A.corre,A.v>.03?1:0,1-Math.exp(-J*14)),A.sigue=A.v>.05&&!A.vuela?.16:Math.max(0,A.sigue-J),A.patas=ke(A.patas,A.sigue&&!A.vuela&&A.alza<.03?1:0,1-Math.exp(-J*(A.vuela||A.alza?26:15))),A.patas<.01&&(A.patas=0),A.corre>.5&&(A.tierra-=J*A.v)<0&&(A.tierra=a(.05,.16),X(A,1,.12)),(A.va||A.alza)&&(A.va-=9*J,A.alza+=A.va*J,A.alza<=0&&(A.va<-.4&&(A.vchata-=4.5,X(A,3,.25)),A.alza=0,A.va=0));for(let P=0;P<2;P++){let zt=J/2;A.vchata=(A.vchata-A.chata*420*zt)*Math.exp(-13*zt),A.chata=Vn(A.chata+A.vchata*zt,-.3,.3)}A.susto=Math.max(0,A.susto-J*.9),A.sienta=ke(A.sienta,ht?1:0,1-Math.exp(-J*4)),A.parpadeo-=J,A.parpadeo<0&&(A.pest=.16,A.parpadeo=a(1.2,5)),A.pest=Math.max(0,A.pest-J)}let ne=new Yn,Se=new nn,re=new ve,Fe=qe(0,0,0);function Te(A,J){let{R:ht,i:lt}=A,P=A.fase*rs,zt=A.patas,Et=A.corre*zt,Ut=A.vuela,ct=Math.sin(g*3+lt)*.018,Kt=A.sienta,Lt=Math.abs(Math.sin(P))*.16*Et,It=qe(A.p.x,A.p.y+A.alza+ht*(ke(ke(.92,.82,Kt),1.72,zt)+Lt+ct+A.chata*.8+Ut*.25+A.topa*.1),A.p.z).addScaledVector(qe(Math.sin(A.rumbo),0,Math.cos(A.rumbo)),A.topa*ht*.7);Se.setFromEuler(ne.set(Math.min(.24,A.v*.34)*Et+Kt*.06+A.topa*.35,A.rumbo+A.corre*(1-zt)*Math.sin(P)*.06,Math.sin(P)*.11*Et-A.omega*.02+Math.sin(g*1.6+lt*2)*.2*Ut+Math.sin(g*13)*.3*A.mece,"YXZ")),A.nuevo&&(A.antes.copy(It),A.q.copy(Se)),A.q.slerp(Se,A.nuevo?1:1-Math.exp(-J*22));let L=1+A.chata+ct;if(re.compose(It,A.q,Fe.set(ht/Math.sqrt(L),ht*L,ht/Math.sqrt(L))),o.M.value[lt].copy(re),J>0){let Q=It.clone().sub(A.antes).divideScalar(J).multiplyScalar(-.62).clampLength(0,.62).applyQuaternion(A.q.clone().invert());A.viento.lerp(Q,1-Math.exp(-J*9))}A.antes.copy(It),A.c.copy(It),o.aire.value[lt].set(A.viento.x,A.viento.y-.05,A.viento.z,1+A.susto*.55+Ut*.16-Kt*.1);let S=A.mira==="yo"?t.camara.position:A.mira?.(A),q=Math.sin(g*.7+lt*3)*.06,ft=0;if(S){let Q=Fe.copy(S).sub(It).applyQuaternion(A.q.clone().invert()).normalize();q=Vn(Q.x*.9,-.36,.36),ft=Vn(Q.y*.75,-.32,.34),Q.z<0&&(q=Math.sign(Q.x||1)*.36)}(A.mira===null||!S)&&(ft+=A.corre*-.05);let rt=1-Math.exp(-J*20);if(A.mx=ke(A.mx,q,rt),A.my=ke(A.my,ft,rt),A.parp=Math.max(A.pest?Math.sin(Math.PI*A.pest/.16):0,Bl(Vn(Kt*1.15-.1,0,1))),o.ojo.value[lt].set(A.mx,A.my,A.parp,ke(1,.62,A.susto)),o.pata.value[lt]=zt,zt){let Q=qe(Math.cos(A.rumbo),0,-Math.sin(A.rumbo)),nt=qe(Math.sin(A.rumbo),0,Math.cos(A.rumbo)),St=o.pt.value,Rt=(U,it,ot,gt)=>{ot.lerpVectors(it,ot,zt),St[lt*12+U*3].copy(it),St[lt*12+U*3+2].copy(ot),St[lt*12+U*3+1].copy(it).lerp(ot,.5).addScaledVector(nt,gt*ht*zt)};for(let U=0;U<2;U++){let it=U?-1:1,ot=((A.fase+U*.5)%1+1)%1,gt=ot<.5,pt=gt?ot*2:ot*2-1,Nt=gt?.5-pt:pt-.5,Vt=gt?0:Math.sin(Math.PI*pt),ut=qe(it*.27,-.52,.02).applyMatrix4(re),ae=qe(A.p.x,A.p.y+A.alza+.006,A.p.z).addScaledVector(Q,it*ht*.34).addScaledVector(nt,Nt*ht*2.2*Et+ht*.05);ae.y+=Vt*ht*.42*Et,Rt(U,ut,ae,Vt*.16*Et);let Wt=qe(it*.56,-.12,.06).applyMatrix4(re),Tt=Math.cos(P+U*Math.PI)*-.75*Et,ie=Q.clone().multiplyScalar(it*.8).addScaledVector(e_,-.52).addScaledVector(nt,Tt).normalize(),Ne=A.m[U];A.nuevo||zt<.1?Ne.copy(ie):Ne.lerp(ie,1-Math.exp(-J*24)).normalize(),Rt(U+2,Wt,Wt.clone().addScaledVector(Ne,ht*1.12),0)}}(Ut||A.nuevo||v%6===lt%6)&&(A.suelo=A.vuela?t.alto(A.p.x,A.p.y+.05,A.p.z):A.p.y);let mt=It.y-ht-(A.suelo??0),xt=ht*ke(2.9,3.3,zt)*Vn(1.15-mt*1.7,.001,1);if(r.manchas.setMatrixAt(lt,re.makeScale(xt,1,xt).setPosition(A.p.x,(A.suelo??0)+.0035,A.p.z)),r.eco.setMatrixAt(lt,o.M.value[lt]),A.nuevo||(v+lt)%5===0){let Q=e(It);o.r4.value[lt].set(Q[0],Q[1],Q[2],Q[3]),o.g4.value[lt].set(Q[4],Q[5],Q[6],Q[7]),o.b4.value[lt].set(Q[8],Q[9],Q[10],Q[11])}A.nuevo=!1}function $e(A){v++,D(A),o.reloj.value=g;for(let J of x)Te(J,A);r.manchas.instanceMatrix.needsUpdate=r.eco.instanceMatrix.needsUpdate=!0}function fe(A){if(i)return!1;let J=t.solo();if(J&&R&&x.every(ht=>!ht.plan&&ht.sienta>.995))return!1;R=J?1:0,g+=A,m=t.darumas();for(let ht of x)Ot(ht,A);return $e(A),!0}function ln(){m=t.darumas(),x.forEach((A,J)=>{let ht=J%3===2&&t.perchas.filter(([P,zt,Et])=>B(A,P,zt,Et)),lt=ht?.length?l(ht):null;if(!lt){let P=_t(A);lt=P?[P[0],P[1],0]:[J*.15-.5,1.2,0]}A.p.set(lt[0],lt[2],lt[1]),A.rumbo=a(-.7,.7),A.nuevo=!0}),$e(0)}return{grupo:x,paso:fe,empezar:ln,volverALuz(){for(let A of x)A.nuevo=!0;$e(0)},dormidos:()=>R===1&&x.every(A=>!A.plan&&A.sienta>.995),planes:wt,asustar(A){de(A,A.p.x+a(-.1,.1),A.p.z+.1);for(let J of x)J!==A&&T(J,A.p.x,A.p.z,A.p.y)<.75&&de(J,A.p.x,A.p.z,!1)}}}var as=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new C);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new C);let n=this.elements,i=t.x,s=t.y,o=t.z;return e.x=n[0]*i+n[1]*s+n[2]*o,e.y=n[3]*i+n[4]*s+n[5]*o,e.z=n[6]*i+n[7]*s+n[8]*o,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,o=n[0],a=n[1],l=n[2],c=n[3],u=n[4],d=n[5],h=n[6],f=n[7],p=n[8],_=i[0],m=i[1],g=i[2],v=i[3],R=i[4],M=i[5],I=i[6],b=i[7],x=i[8];return s[0]=o*_+a*v+l*I,s[1]=o*m+a*R+l*b,s[2]=o*g+a*M+l*x,s[3]=c*_+u*v+d*I,s[4]=c*m+u*R+d*b,s[5]=c*g+u*M+d*x,s[6]=h*_+f*v+p*I,s[7]=h*m+f*R+p*b,s[8]=h*g+f*M+p*x,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new C);let n=3,i=4,s=[],o,a;for(o=0;o<n*i;o++)s.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)s[o+i*a]=this.elements[o+3*a];s[3]=t.x,s[7]=t.y,s[11]=t.z;let l=3,c=l,u,d=4,h;do{if(o=c-l,s[o+i*o]===0){for(a=o+1;a<c;a++)if(s[o+i*a]!==0){u=d;do h=d-u,s[h+i*o]+=s[h+i*a];while(--u);break}}if(s[o+i*o]!==0)for(a=o+1;a<c;a++){let f=s[o+i*a]/s[o+i*o];u=d;do h=d-u,s[h+i*a]=h<=o?0:s[h+i*a]-s[h+i*o]*f;while(--u)}}while(--l);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="";for(let n=0;n<9;n++)t+=this.elements[n]+",";return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=n_,s,o;for(s=0;s<3;s++)for(o=0;o<3;o++)i[s+n*o]=this.elements[s+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,u=n,d;do{if(s=l-a,i[s+n*s]===0){for(o=s+1;o<l;o++)if(i[s+n*o]!==0){c=u;do d=u-c,i[d+n*s]+=i[d+n*o];while(--c);break}}if(i[s+n*s]!==0)for(o=s+1;o<l;o++){let h=i[s+n*o]/i[s+n*s];c=u;do d=u-c,i[d+n*o]=d<=s?0:i[d+n*o]-i[d+n*s]*h;while(--c)}}while(--a);s=2;do{o=s-1;do{let h=i[s+n*o]/i[s+n*s];c=n;do d=n-c,i[d+n*o]=i[d+n*o]-i[d+n*s]*h;while(--c)}while(o--)}while(--s);s=2;do{let h=1/i[s+n*s];c=n;do d=n-c,i[d+n*s]=i[d+n*s]*h;while(--c)}while(s--);s=2;do{o=2;do{if(d=i[e+o+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,o,d)}while(o--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,o=e+e,a=n+n,l=i+i,c=e*o,u=e*a,d=e*l,h=n*a,f=n*l,p=i*l,_=s*o,m=s*a,g=s*l,v=this.elements;return v[0]=1-(h+p),v[1]=u-g,v[2]=d+m,v[3]=u+g,v[4]=1-(c+p),v[5]=f-_,v[6]=d-m,v[7]=f+_,v[8]=1-(c+h),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},n_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],C=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z;return e.x=a*s-l*i,e.y=l*n-o*s,e.z=o*i-a*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new as([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return Math.sqrt((s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,a=t.z;return(s-e)*(s-e)+(o-n)*(o-n)+(a-i)*(a-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=i_,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let o=s_;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,t)):(o.set(0,1,0),i.cross(o,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,o=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=o+(t.z-o)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Rf),Rf.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};C.ZERO=new C(0,0,0);C.UNIT_X=new C(1,0,0);C.UNIT_Y=new C(0,1,0);C.UNIT_Z=new C(0,0,1);var i_=new C,s_=new C,Rf=new C,kn=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new C,this.upperBound=new C,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,o=this.upperBound,a=n;s.copy(t[0]),a&&a.vmult(s,s),o.copy(s);for(let l=1;l<t.length;l++){let c=t[l];a&&(a.vmult(c,If),c=If),c.x>o.x&&(o.x=c.x),c.x<s.x&&(s.x=c.x),c.y>o.y&&(o.y=c.y),c.y<s.y&&(s.y=c.y),c.z>o.z&&(o.z=c.z),c.z<s.z&&(s.z=c.z)}return e&&(e.vadd(s,s),e.vadd(o,o)),i&&(s.x-=i,s.y-=i,s.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,o=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,a=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,l=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return o&&a&&l}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,o,a,l){let c=this.lowerBound,u=this.upperBound;t.copy(c),e.set(u.x,c.y,c.z),n.set(u.x,u.y,c.z),i.set(c.x,u.y,u.z),s.set(u.x,c.y,u.z),o.set(c.x,u.y,c.z),a.set(c.x,c.y,u.z),l.copy(u)}toLocalFrame(t,e){let n=Pf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,u,d);for(let h=0;h!==8;h++){let f=n[h];t.pointToLocal(f,f)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Pf,i=n[0],s=n[1],o=n[2],a=n[3],l=n[4],c=n[5],u=n[6],d=n[7];this.getCorners(i,s,o,a,l,c,u,d);for(let h=0;h!==8;h++){let f=n[h];t.pointToWorld(f,f)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,o=1/e.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*s,u=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*o,h=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,u)),Math.min(d,h)),p=Math.min(Math.min(Math.max(a,l),Math.max(c,u)),Math.max(d,h));return!(p<0||f>p)}},If=new C,Pf=[new C,new C,new C,new C,new C,new C,new C,new C],Hl=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let o=s;s=i,i=o}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Wl=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},fn=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new C),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=r_,i=o_;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,o=this.w,a=t.x,l=t.y,c=t.z,u=t.w;return e.x=n*u+o*a+i*c-s*l,e.y=i*u+o*l+s*a-n*c,e.z=s*u+o*c+n*l-i*a,e.w=o*u-n*a-i*l-s*c,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let o=1/(e*e+n*n+i*i+s*s);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new C);let n=t.x,i=t.y,s=t.z,o=this.x,a=this.y,l=this.z,c=this.w,u=c*n+a*s-l*i,d=c*i+l*n-o*s,h=c*s+o*i-a*n,f=-o*n-a*i-l*s;return e.x=u*c+f*-o+d*-l-h*-a,e.y=d*c+f*-a+h*-o-u*-l,e.z=h*c+f*-l+u*-a-d*-o,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,o=this.x,a=this.y,l=this.z,c=this.w;switch(e){case"YZX":let u=o*a+l*c;if(u>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,s=0),u<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,s=0),n===void 0){let d=o*o,h=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*h-2*f),i=Math.asin(2*u),s=Math.atan2(2*o*c-2*a*l,1-2*d-2*f)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),o=Math.cos(e/2),a=Math.cos(n/2),l=Math.sin(t/2),c=Math.sin(e/2),u=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+s*c*u,this.y=s*c*a-l*o*u,this.z=s*o*u+l*c*a,this.w=s*o*a-l*c*u):i==="YXZ"?(this.x=l*o*a+s*c*u,this.y=s*c*a-l*o*u,this.z=s*o*u-l*c*a,this.w=s*o*a+l*c*u):i==="ZXY"?(this.x=l*o*a-s*c*u,this.y=s*c*a+l*o*u,this.z=s*o*u+l*c*a,this.w=s*o*a-l*c*u):i==="ZYX"?(this.x=l*o*a-s*c*u,this.y=s*c*a+l*o*u,this.z=s*o*u-l*c*a,this.w=s*o*a+l*c*u):i==="YZX"?(this.x=l*o*a+s*c*u,this.y=s*c*a+l*o*u,this.z=s*o*u-l*c*a,this.w=s*o*a-l*c*u):i==="XZY"&&(this.x=l*o*a-s*c*u,this.y=s*c*a-l*o*u,this.z=s*o*u+l*c*a,this.w=s*o*a+l*c*u),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,o=this.z,a=this.w,l=t.x,c=t.y,u=t.z,d=t.w,h,f,p,_,m;return f=i*l+s*c+o*u+a*d,f<0&&(f=-f,l=-l,c=-c,u=-u,d=-d),1-f>1e-6?(h=Math.acos(f),p=Math.sin(h),_=Math.sin((1-e)*h)/p,m=Math.sin(e*h)/p):(_=1-e,m=e),n.x=_*i+m*l,n.y=_*s+m*c,n.z=_*o+m*u,n.w=_*a+m*d,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,o=t.y*n.y,a=t.z*n.z,l=this.x,c=this.y,u=this.z,d=this.w,h=e*.5;return i.x+=h*(s*d+o*u-a*c),i.y+=h*(o*d+a*l-s*u),i.z+=h*(a*d+s*c-o*l),i.w+=h*(-s*l-o*c-a*u),i}},r_=new C,o_=new C,a_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Yt=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Yt.idCounter=0;Yt.types=a_;var Ee=class r{constructor(t){t===void 0&&(t={}),this.position=new C,this.quaternion=new fn,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new C),n.vsub(t,i),e.conjugate(Lf),Lf.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new C),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new C),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new C),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Lf=new fn,qh=class r extends Yt{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:o}=t;super({type:Yt.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new C;for(let s=0;s!==t.length;s++){let o=t[s],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;e[o[l]].vsub(e[o[c]],i),i.normalize();let u=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){u=!0;break}u||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new C;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],o=this.vertices[n[2]];r.computeNormal(i,s,o,e)}static computeNormal(t,e,n,i){let s=new C,o=new C;e.vsub(t,o),n.vsub(e,s),s.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,o,a,l,c){let u=new C,d=-1,h=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){u.copy(n.faceNormals[p]),s.vmult(u,u);let _=u.dot(o);_>h&&(h=_,d=p)}let f=[];for(let p=0;p<n.faces[d].length;p++){let _=n.vertices[n.faces[d][p]],m=new C;m.copy(_),s.vmult(m,m),i.vadd(m,m),f.push(m)}d>=0&&this.clipFaceAgainstHull(o,t,e,f,a,l,c)}findSeparatingAxis(t,e,n,i,s,o,a,l){let c=new C,u=new C,d=new C,h=new C,f=new C,p=new C,_=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let v=m.testSepAxis(c,t,e,n,i,s);if(v===!1)return!1;v<_&&(_=v,o.copy(c))}else{let g=a?a.length:m.faces.length;for(let v=0;v<g;v++){let R=a?a[v]:v;c.copy(m.faceNormals[R]),n.vmult(c,c);let M=m.testSepAxis(c,t,e,n,i,s);if(M===!1)return!1;M<_&&(_=M,o.copy(c))}}if(t.uniqueAxes)for(let g=0;g!==t.uniqueAxes.length;g++){s.vmult(t.uniqueAxes[g],u);let v=m.testSepAxis(u,t,e,n,i,s);if(v===!1)return!1;v<_&&(_=v,o.copy(u))}else{let g=l?l.length:t.faces.length;for(let v=0;v<g;v++){let R=l?l[v]:v;u.copy(t.faceNormals[R]),s.vmult(u,u);let M=m.testSepAxis(u,t,e,n,i,s);if(M===!1)return!1;M<_&&(_=M,o.copy(u))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],h);for(let v=0;v!==t.uniqueEdges.length;v++)if(s.vmult(t.uniqueEdges[v],f),h.cross(f,p),!p.almostZero()){p.normalize();let R=m.testSepAxis(p,t,e,n,i,s);if(R===!1)return!1;R<_&&(_=R,o.copy(p))}}return i.vsub(e,d),d.dot(o)>0&&o.negate(o),!0}testSepAxis(t,e,n,i,s,o){let a=this;r.project(a,t,n,i,zh),r.project(e,t,s,o,Vh);let l=zh[0],c=zh[1],u=Vh[0],d=Vh[1];if(l<d||u<c)return!1;let h=l-d,f=u-c;return h<f?h:f}calculateLocalInertia(t,e){let n=new C,i=new C;this.computeLocalAABB(i,n);let s=n.x-i.x,o=n.y-i.y,a=n.z-i.z;e.x=1/12*t*(2*o*2*o+2*a*2*a),e.y=1/12*t*(2*s*2*s+2*a*2*a),e.z=1/12*t*(2*o*2*o+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,o,a){let l=new C,c=new C,u=new C,d=new C,h=new C,f=new C,p=new C,_=new C,m=this,g=[],v=i,R=g,M=-1,I=Number.MAX_VALUE;for(let N=0;N<m.faces.length;N++){l.copy(m.faceNormals[N]),n.vmult(l,l);let k=l.dot(t);k<I&&(I=k,M=N)}if(M<0)return;let b=m.faces[M];b.connectedFaces=[];for(let N=0;N<m.faces.length;N++)for(let k=0;k<m.faces[N].length;k++)b.indexOf(m.faces[N][k])!==-1&&N!==M&&b.connectedFaces.indexOf(N)===-1&&b.connectedFaces.push(N);let x=b.length;for(let N=0;N<x;N++){let k=m.vertices[b[N]],X=m.vertices[b[(N+1)%x]];k.vsub(X,c),u.copy(c),n.vmult(u,u),e.vadd(u,u),d.copy(this.faceNormals[M]),n.vmult(d,d),e.vadd(d,d),u.cross(d,h),h.negate(h),f.copy(k),n.vmult(f,f),e.vadd(f,f);let D=b.connectedFaces[N];p.copy(this.faceNormals[D]);let O=this.getPlaneConstantOfFace(D);_.copy(p),n.vmult(_,_);let z=O-_.dot(e);for(this.clipFaceAgainstPlane(v,R,_,z);v.length;)v.shift();for(;R.length;)v.push(R.shift())}p.copy(this.faceNormals[M]);let T=this.getPlaneConstantOfFace(M);_.copy(p),n.vmult(_,_);let B=T-_.dot(e);for(let N=0;N<v.length;N++){let k=_.dot(v[N])+B;if(k<=s&&(console.log(`clamped: depth=${k} to minDist=${s}`),k=s),k<=o){let X=v[N];if(k<=1e-6){let D={point:X,normal:_,depth:k};a.push(D)}}}}clipFaceAgainstPlane(t,e,n,i){let s,o,a=t.length;if(a<2)return e;let l=t[t.length-1],c=t[0];s=n.dot(l)+i;for(let u=0;u<a;u++){if(c=t[u],o=n.dot(c)+i,s<0)if(o<0){let d=new C;d.copy(c),e.push(d)}else{let d=new C;l.lerp(c,s/(s-o),d),e.push(d)}else if(o<0){let d=new C;l.lerp(c,s/(s-o),d),e.push(d),e.push(c)}l=c,s=o}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new C);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new C);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,o,a,l,c,u,d,h=new C;for(let f=0;f<s.length;f++){h.copy(s[f]),e.vmult(h,h),t.vadd(h,h);let p=h;(o===void 0||p.x<o)&&(o=p.x),(c===void 0||p.x>c)&&(c=p.x),(a===void 0||p.y<a)&&(a=p.y),(u===void 0||p.y>u)&&(u=p.y),(l===void 0||p.z<l)&&(l=p.z),(d===void 0||p.z>d)&&(d=p.z)}n.set(o,a,l),i.set(c,u,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new C);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let o=i[s];e.vmult(o,o)}for(let s=0;s<this.faceNormals.length;s++){let o=this.faceNormals[s];e.vmult(o,o)}}if(t)for(let s=0;s<n;s++){let o=i[s];o.vadd(t,o)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,o=new C;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=e[n[a][0]],u=new C;t.vsub(c,u);let d=l.dot(u),h=new C;o.vsub(c,h);let f=l.dot(h);if(d<0&&f>0||d>0&&f<0)return!1}return s?1:-1}static project(t,e,n,i,s){let o=t.vertices.length,a=c_,l=0,c=0,u=h_,d=t.vertices;u.setZero(),Ee.vectorToLocalFrame(n,i,e,a),Ee.pointToLocalFrame(n,i,u,u);let h=u.dot(a);c=l=d[0].dot(a);for(let f=1;f<o;f++){let p=d[f].dot(a);p>l&&(l=p),p<c&&(c=p)}if(c-=h,l-=h,c>l){let f=c;c=l,l=f}s[0]=l,s[1]=c}},zh=[],Vh=[],l_=new C,c_=new C,h_=new C,Sr=class r extends Yt{constructor(t){super({type:Yt.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=C,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new qh({vertices:s,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new C),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<s.length;o++)os.set(s[o][0],s[o][1],s[o][2]),e.vmult(os,os),t.vadd(os,os),n(os.x,os.y,os.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;Si[0].set(s.x,s.y,s.z),Si[1].set(-s.x,s.y,s.z),Si[2].set(-s.x,-s.y,s.z),Si[3].set(-s.x,-s.y,-s.z),Si[4].set(s.x,-s.y,-s.z),Si[5].set(s.x,s.y,-s.z),Si[6].set(-s.x,s.y,-s.z),Si[7].set(s.x,-s.y,s.z);let o=Si[0];e.vmult(o,o),t.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=Si[a];e.vmult(l,l),t.vadd(l,l);let c=l.x,u=l.y,d=l.z;c>i.x&&(i.x=c),u>i.y&&(i.y=u),d>i.z&&(i.z=d),c<n.x&&(n.x=c),u<n.y&&(n.y=u),d<n.z&&(n.z=d)}}},os=new C,Si=[new C,new C,new C,new C,new C,new C,new C,new C],eu={DYNAMIC:1,STATIC:2,KINEMATIC:4},nu={AWAKE:0,SLEEPY:1,SLEEPING:2},ee=class r extends Wl{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new C,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new C,this.previousPosition=new C,this.interpolatedPosition=new C,this.initPosition=new C,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new C,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new C,this.force=new C;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new C,this.quaternion=new fn,this.initQuaternion=new fn,this.previousQuaternion=new fn,this.interpolatedQuaternion=new fn,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new C,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new C,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new C,this.invInertia=new C,this.invInertiaWorld=new as,this.invMassSolve=0,this.invInertiaSolve=new C,this.invInertiaWorldSolve=new as,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new C(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new C(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new kn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new C,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new C),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new C),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new C),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new C,s=new fn;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let o=t[s];o.updateBoundingSphereRadius();let a=e[s].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=u_,o=d_,a=this.quaternion,l=this.aabb,c=f_;for(let u=0;u!==i;u++){let d=t[u];a.vmult(e[u],s),s.vadd(this.position,s),a.mult(n[u],o),d.calculateWorldAABB(s,o,c.lowerBound,c.upperBound),u===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=p_,i=m_;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new C),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=x_;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new C),this.type!==r.DYNAMIC)return;let n=v_,i=__;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new C),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=y_;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=M_;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new C),this.type!==r.DYNAMIC)return;let n=S_,i=b_;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=w_;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Sr.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new C;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,u=this.invMass,d=this.invInertiaWorld,h=this.linearFactor,f=u*t;i.x+=a.x*f*h.x,i.y+=a.y*f*h.y,i.z+=a.z*f*h.z;let p=d.elements,_=this.angularFactor,m=l.x*_.x,g=l.y*_.y,v=l.z*_.z;s.x+=t*(p[0]*m+p[1]*g+p[2]*v),s.y+=t*(p[3]*m+p[4]*g+p[5]*v),s.z+=t*(p[6]*m+p[7]*g+p[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,c.integrate(this.angularVelocity,t,this.angularFactor,c),e&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};ee.idCounter=0;ee.COLLIDE_EVENT_NAME="collide";ee.DYNAMIC=eu.DYNAMIC;ee.STATIC=eu.STATIC;ee.KINEMATIC=eu.KINEMATIC;ee.AWAKE=nu.AWAKE;ee.SLEEPY=nu.SLEEPY;ee.SLEEPING=nu.SLEEPING;ee.wakeupEvent={type:"wakeup"};ee.sleepyEvent={type:"sleepy"};ee.sleepEvent={type:"sleep"};var u_=new C,d_=new fn,f_=new kn,p_=new as,m_=new as,g_=new as,x_=new C,v_=new C,__=new C,y_=new C,M_=new C,S_=new C,b_=new C,w_=new C,ql=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!((t.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&t.collisionFilterMask)===0||((t.type&ee.STATIC)!==0||t.sleepState===ee.SLEEPING)&&((e.type&ee.STATIC)!==0||e.sleepState===ee.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=A_;e.position.vsub(t.position,s);let o=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<o&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=E_,i=T_,s=C_,o=t.length;for(let a=0;a!==o;a++)i[a]=t[a],s[a]=e[a];t.length=0,e.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=s[a].id,u=l<c?`${l},${c}`:`${c},${l}`;n[u]=a,n.keys.push(u)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];t.push(i[c]),e.push(s[c]),delete n[l]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new C;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},A_=new C;new C;new fn;new C;var E_={keys:[]},T_=[],C_=[];new C;var lw=new C;new C;var Xh=class extends ql{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,o,a;for(let l=0;l!==s;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},br=class{constructor(){this.rayFromWorld=new C,this.rayToWorld=new C,this.hitNormalWorld=new C,this.hitPointWorld=new C,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,o,a){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=o,this.distance=a}},Wf,qf,Xf,Yf,Zf,jf,$f,iu={CLOSEST:1,ANY:2,ALL:4};Wf=Yt.types.SPHERE;qf=Yt.types.PLANE;Xf=Yt.types.BOX;Yf=Yt.types.CYLINDER;Zf=Yt.types.CONVEXPOLYHEDRON;jf=Yt.types.HEIGHTFIELD;$f=Yt.types.TRIMESH;var jn=class r{get[Wf](){return this._intersectSphere}get[qf](){return this._intersectPlane}get[Xf](){return this._intersectBox}get[Yf](){return this._intersectConvex}get[Zf](){return this._intersectConvex}get[jf](){return this._intersectHeightfield}get[$f](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new C),e===void 0&&(e=new C),this.from=t.clone(),this.to=e.clone(),this.direction=new C,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new br,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new br,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Nf),kh.length=0,t.broadphase.aabbQuery(t,Nf,kh),this.intersectBodies(kh),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||(this.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=R_,s=I_;for(let o=0,a=t.shapes.length;o<a;o++){let l=t.shapes[o];if(!(n&&!l.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[o],s),t.quaternion.vmult(t.shapeOffsets[o],i),i.vadd(t.position,i),this.intersectShape(l,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(X_(s,this.direction,n)>t.boundingSphereRadius)return;let a=this[t.type];a&&a.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let o=this.from,a=this.to,l=this.direction,c=new C(0,0,1);e.vmult(c,c);let u=new C;o.vsub(n,u);let d=u.dot(c);a.vsub(n,u);let h=u.dot(c);if(d*h>0||o.distanceTo(a)<d)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let p=new C,_=new C,m=new C;o.vsub(n,p);let g=-c.dot(p)/f;l.scale(g,_),o.vadd(_,m),this.reportIntersection(c,m,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let o=P_;o.from.copy(this.from),o.to.copy(this.to),Ee.pointToLocalFrame(n,e,o.from,o.from),Ee.pointToLocalFrame(n,e,o.to,o.to),o.updateDirection();let a=L_,l,c,u,d;l=c=0,u=d=t.data.length-1;let h=new kn;o.getAABB(h),t.getIndexOfPosition(h.lowerBound.x,h.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),t.getIndexOfPosition(h.upperBound.x,h.upperBound.y,a,!0),u=Math.min(u,a[0]+1),d=Math.min(d,a[1]+1);for(let f=l;f<u;f++)for(let p=c;p<d;p++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(f,p,h),!!h.overlapsRay(o)){if(t.getConvexTrianglePillar(f,p,!1),Ee.pointToWorldFrame(n,e,t.pillarOffset,Ol),this._intersectConvex(t.pillarConvex,e,Ol,i,s,Df),this.result.shouldStop)return;t.getConvexTrianglePillar(f,p,!0),Ee.pointToWorldFrame(n,e,t.pillarOffset,Ol),this._intersectConvex(t.pillarConvex,e,Ol,i,s,Df)}}}_intersectSphere(t,e,n,i,s){let o=this.from,a=this.to,l=t.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,u=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),d=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,h=u**2-4*c*d,f=N_,p=D_;if(!(h<0))if(h===0)o.lerp(a,h,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1);else{let _=(-u-Math.sqrt(h))/(2*c),m=(-u+Math.sqrt(h))/(2*c);if(_>=0&&_<=1&&(o.lerp(a,_,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,s,i,-1))}}_intersectConvex(t,e,n,i,s,o){let a=F_,l=Ff,c=o&&o.faceList||null,u=t.faces,d=t.vertices,h=t.faceNormals,f=this.direction,p=this.from,_=this.to,m=p.distanceTo(_),g=c?c.length:u.length,v=this.result;for(let R=0;!v.shouldStop&&R<g;R++){let M=c?c[R]:R,I=u[M],b=h[M],x=e,T=n;l.copy(d[I[0]]),x.vmult(l,l),l.vadd(T,l),l.vsub(p,l),x.vmult(b,a);let B=f.dot(a);if(Math.abs(B)<this.precision)continue;let N=a.dot(l)/B;if(!(N<0)){f.scale(N,Pn),Pn.vadd(p,Pn),li.copy(d[I[0]]),x.vmult(li,li),T.vadd(li,li);for(let k=1;!v.shouldStop&&k<I.length-1;k++){bi.copy(d[I[k]]),wi.copy(d[I[k+1]]),x.vmult(bi,bi),x.vmult(wi,wi),T.vadd(bi,bi),T.vadd(wi,wi);let X=Pn.distanceTo(p);!(r.pointInTriangle(Pn,li,bi,wi)||r.pointInTriangle(Pn,bi,li,wi))||X>m||this.reportIntersection(a,Pn,s,i,M)}}}}_intersectTrimesh(t,e,n,i,s,o){let a=O_,l=W_,c=q_,u=Ff,d=z_,h=V_,f=k_,p=H_,_=G_,m=t.indices;t.vertices;let g=this.from,v=this.to,R=this.direction;c.position.copy(n),c.quaternion.copy(e),Ee.vectorToLocalFrame(n,e,R,d),Ee.pointToLocalFrame(n,e,g,h),Ee.pointToLocalFrame(n,e,v,f),f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,h.x*=t.scale.x,h.y*=t.scale.y,h.z*=t.scale.z,f.vsub(h,d),d.normalize();let M=h.distanceSquared(f);t.tree.rayQuery(this,c,l);for(let I=0,b=l.length;!this.result.shouldStop&&I!==b;I++){let x=l[I];t.getNormal(x,a),t.getVertex(m[x*3],li),li.vsub(h,u);let T=d.dot(a),B=a.dot(u)/T;if(B<0)continue;d.scale(B,Pn),Pn.vadd(h,Pn),t.getVertex(m[x*3+1],bi),t.getVertex(m[x*3+2],wi);let N=Pn.distanceSquared(h);!(r.pointInTriangle(Pn,bi,li,wi)||r.pointInTriangle(Pn,li,bi,wi))||N>M||(Ee.vectorToWorldFrame(e,a,_),Ee.pointToWorldFrame(n,e,Pn,p),this.reportIntersection(_,p,s,i,x))}l.length=0}reportIntersection(t,e,n,i,s){let o=this.from,a=this.to,l=o.distanceTo(e),c=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(c.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,c.set(o,a,t,e,n,i,l),c.hasHit=!0,this.callback(c);break;case r.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l));break;case r.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,t,e,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Is),n.vsub(e,vo),t.vsub(e,Gh);let s=Is.dot(Is),o=Is.dot(vo),a=Is.dot(Gh),l=vo.dot(vo),c=vo.dot(Gh),u,d;return(u=l*a-o*c)>=0&&(d=s*c-o*a)>=0&&u+d<s*l-o*o}};jn.CLOSEST=iu.CLOSEST;jn.ANY=iu.ANY;jn.ALL=iu.ALL;var Nf=new kn,kh=[],vo=new C,Gh=new C,R_=new C,I_=new fn,Pn=new C,li=new C,bi=new C,wi=new C;new C;new br;var Df={faceList:[0]},Ol=new C,P_=new jn,L_=[],N_=new C,D_=new C,F_=new C,U_=new C,B_=new C,Ff=new C,O_=new C,z_=new C,V_=new C,k_=new C,G_=new C,H_=new C;new kn;var W_=[],q_=new Ee,Is=new C,zl=new C;function X_(r,t,e){e.vsub(r,Is);let n=Is.dot(t);return t.scale(n,zl),zl.vadd(r,zl),e.distanceTo(zl)}var Xl=class r extends ql{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let o=t.boundingRadius,a=e.boundingRadius,l=i+o;return s-a<l}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==s;a++){let c=i[a];for(l=a+1;l<s;l++){let u=i[l];if(this.needBroadphaseCollision(c,u)){if(!r.checkBounds(c,u,o))break;this.intersectionTest(c,u,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let p=a[f],_=p.position.x;t+=_,e+=_*_;let m=p.position.y;n+=m,i+=m*m;let g=p.position.z;s+=g,o+=g*g}let u=e-t*t*c,d=i-n*n*c,h=o-s*s*c;u>d?u>h?this.axisIndex=0:this.axisIndex=2:d>h?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let o=this.axisList;e.lowerBound[s],e.upperBound[s];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(e)&&n.push(l)}return n}},Yl=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},Yh=class r{constructor(t,e,n){n===void 0&&(n={}),n=Yl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};Yh.idCounter=0;var Zl=class{constructor(){this.spatial=new C,this.rotational=new C}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},So=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Zl,this.jacobianElementB=new Zl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),o=this.computeGiMf();return-s*t-i*e-o*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,o=i.position;return t.spatial.dot(s)+e.spatial.dot(o)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return t.multiplyVectors(s,a)+e.multiplyVectors(o,l)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,u=i.invMassSolve;return s.scale(c,Uf),a.scale(u,Bf),n.invInertiaWorldSolve.vmult(o,Of),i.invInertiaWorldSolve.vmult(l,zf),t.multiplyVectors(Uf,Of)+e.multiplyVectors(Bf,zf)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=s+o;return a.vmult(t.rotational,Vl),c+=Vl.dot(t.rotational),l.vmult(e.rotational,Vl),c+=Vl.dot(e.rotational),c}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,o=Y_;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,o),i.wlambda.addScaledVector(t,o,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,o),s.wlambda.addScaledVector(t,o,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};So.idCounter=0;var Uf=new C,Bf=new C,Of=new C,zf=new C,Vl=new C,Y_=new C,Zh=class extends So{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new C,this.rj=new C,this.ni=new C}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,o=this.ri,a=this.rj,l=Z_,c=j_,u=i.velocity,d=i.angularVelocity;i.force,i.torque;let h=s.velocity,f=s.angularVelocity;s.force,s.torque;let p=$_,_=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(_.spatial),l.negate(_.rotational),m.spatial.copy(g),m.rotational.copy(c),p.copy(s.position),p.vadd(a,p),p.vsub(i.position,p),p.vsub(o,p);let v=g.dot(p),R=this.restitution+1,M=R*h.dot(g)-R*u.dot(g)+f.dot(c)-d.dot(l),I=this.computeGiMf();return-v*e-M*n-t*I}getImpactVelocityAlongNormal(){let t=J_,e=K_,n=Q_,i=ty,s=ey;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},Z_=new C,j_=new C,$_=new C,J_=new C,K_=new C,Q_=new C,ty=new C,ey=new C;var cw=new C,hw=new C;var uw=new C,dw=new C;new C;new C;var fw=new C,pw=new C;var mw=new C,gw=new C,jl=class extends So{constructor(t,e,n){super(t,e,-n,n),this.ri=new C,this.rj=new C,this.t=new C}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=ny,o=iy,a=this.t;n.cross(a,s),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),s.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let u=this.computeGW(),d=this.computeGiMf();return-u*e-t*d}},ny=new C,iy=new C,$l=class r{constructor(t,e,n){n=Yl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};$l.idCounter=0;var Jl=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};Jl.idCounter=0;var xw=new C,vw=new C,_w=new C,yw=new C,Mw=new C,Sw=new C,bw=new C,ww=new C,Aw=new C,Ew=new C,Tw=new C;var Cw=new C,Rw=new C;new C;new C;new C;var Iw=new C,Pw=new C,Lw=new C;new jn;new C;var Nw=new C,Dw=new C,Fw=[new C(1,0,0),new C(0,1,0),new C(0,0,1)],Uw=new C;var Bw=new C,Ow=new C,zw=new C;var Vw=new C,kw=new C,Gw=new C,Hw=new C;var Ww=new C,qw=new C,Xw=new C;var ls=class extends Yt{constructor(t){if(super({type:Yt.types.SPHERE}),this.radius=t!==void 0?t:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(t,e){e===void 0&&(e=new C);let n=2*t*this.radius*this.radius/5;return e.x=n,e.y=n,e.z=n,e}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(t,e,n,i){let s=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=t[l]-s,i[l]=t[l]+s}}};var Yw=new C,Zw=new C;var jw=new C,$w=new C,Jw=new C,Kw=new C,Qw=new C,tA=new C,eA=new C;var nA=new C;var iA=new C,sA=new C,rA=new C,oA=new C,aA=new C,lA=new C,cA=new C,hA=new C,uA=new C;var dA=new C,fA=new kn;var pA=new C,mA=new kn,gA=new C,xA=new C,vA=new C,_A=new C,yA=new C,MA=new C,SA=new C,bA=new kn,wA=new C,AA=new Ee,EA=new kn,jh=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},$h=class extends jh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=e.bodies,c=l.length,u=t,d,h,f,p,_,m;if(a!==0)for(let M=0;M!==c;M++)l[M].updateSolveMassProperties();let g=ry,v=oy,R=sy;g.length=a,v.length=a,R.length=a;for(let M=0;M!==a;M++){let I=o[M];R[M]=0,v[M]=I.computeB(u),g[M]=1/I.computeC()}if(a!==0){for(let b=0;b!==c;b++){let x=l[b],T=x.vlambda,B=x.wlambda;T.set(0,0,0),B.set(0,0,0)}for(n=0;n!==i;n++){p=0;for(let b=0;b!==a;b++){let x=o[b];d=v[b],h=g[b],m=R[b],_=x.computeGWlambda(),f=h*(d-_-x.eps*m),m+f<x.minForce?f=x.minForce-m:m+f>x.maxForce&&(f=x.maxForce-m),R[b]+=f,p+=f>0?f:-f,x.addToWlambda(f)}if(p*p<s)break}for(let b=0;b!==c;b++){let x=l[b],T=x.velocity,B=x.angularVelocity;x.vlambda.vmul(x.linearFactor,x.vlambda),T.vadd(x.vlambda,T),x.wlambda.vmul(x.angularFactor,x.wlambda),B.vadd(x.wlambda,B)}let M=o.length,I=1/u;for(;M--;)o[M].multiplier=R[M]*I}return n}},sy=[],ry=[],oy=[];var TA=ee.STATIC;var Jh=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},Kh=class extends Jh{constructor(){super(...arguments),this.type=C}constructObject(){return new C}},Oe={sphereSphere:Yt.types.SPHERE,spherePlane:Yt.types.SPHERE|Yt.types.PLANE,boxBox:Yt.types.BOX|Yt.types.BOX,sphereBox:Yt.types.SPHERE|Yt.types.BOX,planeBox:Yt.types.PLANE|Yt.types.BOX,convexConvex:Yt.types.CONVEXPOLYHEDRON,sphereConvex:Yt.types.SPHERE|Yt.types.CONVEXPOLYHEDRON,planeConvex:Yt.types.PLANE|Yt.types.CONVEXPOLYHEDRON,boxConvex:Yt.types.BOX|Yt.types.CONVEXPOLYHEDRON,sphereHeightfield:Yt.types.SPHERE|Yt.types.HEIGHTFIELD,boxHeightfield:Yt.types.BOX|Yt.types.HEIGHTFIELD,convexHeightfield:Yt.types.CONVEXPOLYHEDRON|Yt.types.HEIGHTFIELD,sphereParticle:Yt.types.PARTICLE|Yt.types.SPHERE,planeParticle:Yt.types.PLANE|Yt.types.PARTICLE,boxParticle:Yt.types.BOX|Yt.types.PARTICLE,convexParticle:Yt.types.PARTICLE|Yt.types.CONVEXPOLYHEDRON,cylinderCylinder:Yt.types.CYLINDER,sphereCylinder:Yt.types.SPHERE|Yt.types.CYLINDER,planeCylinder:Yt.types.PLANE|Yt.types.CYLINDER,boxCylinder:Yt.types.BOX|Yt.types.CYLINDER,convexCylinder:Yt.types.CONVEXPOLYHEDRON|Yt.types.CYLINDER,heightfieldCylinder:Yt.types.HEIGHTFIELD|Yt.types.CYLINDER,particleCylinder:Yt.types.PARTICLE|Yt.types.CYLINDER,sphereTrimesh:Yt.types.SPHERE|Yt.types.TRIMESH,planeTrimesh:Yt.types.PLANE|Yt.types.TRIMESH},Qh=class{get[Oe.sphereSphere](){return this.sphereSphere}get[Oe.spherePlane](){return this.spherePlane}get[Oe.boxBox](){return this.boxBox}get[Oe.sphereBox](){return this.sphereBox}get[Oe.planeBox](){return this.planeBox}get[Oe.convexConvex](){return this.convexConvex}get[Oe.sphereConvex](){return this.sphereConvex}get[Oe.planeConvex](){return this.planeConvex}get[Oe.boxConvex](){return this.boxConvex}get[Oe.sphereHeightfield](){return this.sphereHeightfield}get[Oe.boxHeightfield](){return this.boxHeightfield}get[Oe.convexHeightfield](){return this.convexHeightfield}get[Oe.sphereParticle](){return this.sphereParticle}get[Oe.planeParticle](){return this.planeParticle}get[Oe.boxParticle](){return this.boxParticle}get[Oe.convexParticle](){return this.convexParticle}get[Oe.cylinderCylinder](){return this.convexConvex}get[Oe.sphereCylinder](){return this.sphereConvex}get[Oe.planeCylinder](){return this.planeConvex}get[Oe.boxCylinder](){return this.boxConvex}get[Oe.convexCylinder](){return this.convexConvex}get[Oe.heightfieldCylinder](){return this.heightfieldCylinder}get[Oe.particleCylinder](){return this.particleCylinder}get[Oe.sphereTrimesh](){return this.sphereTrimesh}get[Oe.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Kh,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=t,a.bj=e):a=new Zh(t,e),a.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||t.material,u=i.material||e.material;return c&&u&&c.restitution>=0&&u.restitution>=0&&(a.restitution=c.restitution*u.restitution),a.si=s||n,a.sj=o||i,a}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,o=t.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,u=s.material||n.material,d=o.material||i.material;if(u&&d&&u.friction>=0&&d.friction>=0&&(c=u.friction*d.friction),c>0){let h=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,_=p.length?p.pop():new jl(n,i,h*f),m=p.length?p.pop():new jl(n,i,h*f);return _.bi=m.bi=n,_.bj=m.bj=i,_.minForce=m.minForce=-h*f,_.maxForce=m.maxForce=h*f,_.ri.copy(t.ri),_.rj.copy(t.rj),m.ri.copy(t.ri),m.rj.copy(t.rj),t.ni.tangents(_.t,m.t),_.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),_.enabled=m.enabled=t.enabled,e.push(_,m),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Rs.setZero(),yr.setZero(),Mr.setZero();let s=e.bi;e.bj;for(let a=0;a!==t;a++)e=this.result[this.result.length-1-a],e.bi!==s?(Rs.vadd(e.ni,Rs),yr.vadd(e.ri,yr),Mr.vadd(e.rj,Mr)):(Rs.vsub(e.ni,Rs),yr.vadd(e.rj,yr),Mr.vadd(e.ri,Mr));let o=1/t;yr.scale(o,n.ri),Mr.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Rs.normalize(),Rs.tangents(n.t,i.t)}getContacts(t,e,n,i,s,o,a){this.contactPointPool=s,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=cy,c=hy,u=ay,d=ly;for(let h=0,f=t.length;h!==f;h++){let p=t[h],_=e[h],m=null;p.material&&_.material&&(m=n.getContactMaterial(p.material,_.material)||null);let g=p.type&ee.KINEMATIC&&_.type&ee.STATIC||p.type&ee.STATIC&&_.type&ee.KINEMATIC||p.type&ee.KINEMATIC&&_.type&ee.KINEMATIC;for(let v=0;v<p.shapes.length;v++){p.quaternion.mult(p.shapeOrientations[v],l),p.quaternion.vmult(p.shapeOffsets[v],u),u.vadd(p.position,u);let R=p.shapes[v];for(let M=0;M<_.shapes.length;M++){_.quaternion.mult(_.shapeOrientations[M],c),_.quaternion.vmult(_.shapeOffsets[M],d),d.vadd(_.position,d);let I=_.shapes[M];if(!(R.collisionFilterMask&I.collisionFilterGroup&&I.collisionFilterMask&R.collisionFilterGroup)||u.distanceTo(d)>R.boundingSphereRadius+I.boundingSphereRadius)continue;let b=null;R.material&&I.material&&(b=n.getContactMaterial(R.material,I.material)||null),this.currentContactMaterial=b||m||n.defaultContactMaterial;let x=R.type|I.type,T=this[x];if(T){let B=!1;R.type<I.type?B=T.call(this,R,I,u,d,l,c,p,_,R,I,g):B=T.call(this,I,R,d,u,c,l,_,p,R,I,g),B&&g&&(n.shapeOverlapKeeper.set(R.id,I.id),n.bodyOverlapKeeper.set(p.id,_.id))}}}}}sphereSphere(t,e,n,i,s,o,a,l,c,u,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let h=this.createContactEquation(a,l,t,e,c,u);i.vsub(n,h.ni),h.ni.normalize(),h.ri.copy(h.ni),h.rj.copy(h.ni),h.ri.scale(t.radius,h.ri),h.rj.scale(-e.radius,h.rj),h.ri.vadd(n,h.ri),h.ri.vsub(a.position,h.ri),h.rj.vadd(i,h.rj),h.rj.vsub(l.position,h.rj),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}spherePlane(t,e,n,i,s,o,a,l,c,u,d){let h=this.createContactEquation(a,l,t,e,c,u);if(h.ni.set(0,0,1),o.vmult(h.ni,h.ni),h.ni.negate(h.ni),h.ni.normalize(),h.ni.scale(t.radius,h.ri),n.vsub(i,kl),h.ni.scale(h.ni.dot(kl),Vf),kl.vsub(Vf,h.rj),-kl.dot(h.ni)<=t.radius){if(d)return!0;let f=h.ri,p=h.rj;f.vadd(n,f),f.vsub(a.position,f),p.vadd(i,p),p.vsub(l.position,p),this.result.push(h),this.createFrictionEquationsFromContact(h,this.frictionResult)}}boxBox(t,e,n,i,s,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}sphereBox(t,e,n,i,s,o,a,l,c,u,d){let h=this.v3pool,f=Uy;n.vsub(i,Gl),e.getSideNormals(f,o);let p=t.radius,_=!1,m=Oy,g=zy,v=Vy,R=null,M=0,I=0,b=0,x=null;for(let H=0,Y=f.length;H!==Y&&_===!1;H++){let j=Ny;j.copy(f[H]);let Z=j.length();j.normalize();let at=Gl.dot(j);if(at<Z+p&&at>0){let bt=Dy,dt=Fy;bt.copy(f[(H+1)%3]),dt.copy(f[(H+2)%3]);let Ft=bt.length(),et=dt.length();bt.normalize(),dt.normalize();let _t=Gl.dot(bt),yt=Gl.dot(dt);if(_t<Ft&&_t>-Ft&&yt<et&&yt>-et){let Mt=Math.abs(at-Z-p);if((x===null||Mt<x)&&(x=Mt,I=_t,b=yt,R=Z,m.copy(j),g.copy(bt),v.copy(dt),M++,d))return!0}}}if(M){_=!0;let H=this.createContactEquation(a,l,t,e,c,u);m.scale(-p,H.ri),H.ni.copy(m),H.ni.negate(H.ni),m.scale(R,m),g.scale(I,g),m.vadd(g,m),v.scale(b,v),m.vadd(v,H.rj),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),H.rj.vadd(i,H.rj),H.rj.vsub(l.position,H.rj),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}let T=h.get(),B=By;for(let H=0;H!==2&&!_;H++)for(let Y=0;Y!==2&&!_;Y++)for(let j=0;j!==2&&!_;j++)if(T.set(0,0,0),H?T.vadd(f[0],T):T.vsub(f[0],T),Y?T.vadd(f[1],T):T.vsub(f[1],T),j?T.vadd(f[2],T):T.vsub(f[2],T),i.vadd(T,B),B.vsub(n,B),B.lengthSquared()<p*p){if(d)return!0;_=!0;let Z=this.createContactEquation(a,l,t,e,c,u);Z.ri.copy(B),Z.ri.normalize(),Z.ni.copy(Z.ri),Z.ri.scale(p,Z.ri),Z.rj.copy(T),Z.ri.vadd(n,Z.ri),Z.ri.vsub(a.position,Z.ri),Z.rj.vadd(i,Z.rj),Z.rj.vsub(l.position,Z.rj),this.result.push(Z),this.createFrictionEquationsFromContact(Z,this.frictionResult)}h.release(T),T=null;let N=h.get(),k=h.get(),X=h.get(),D=h.get(),O=h.get(),z=f.length;for(let H=0;H!==z&&!_;H++)for(let Y=0;Y!==z&&!_;Y++)if(H%3!==Y%3){f[Y].cross(f[H],N),N.normalize(),f[H].vadd(f[Y],k),X.copy(n),X.vsub(k,X),X.vsub(i,X);let j=X.dot(N);N.scale(j,D);let Z=0;for(;Z===H%3||Z===Y%3;)Z++;O.copy(n),O.vsub(D,O),O.vsub(k,O),O.vsub(i,O);let at=Math.abs(j),bt=O.length();if(at<f[Z].length()&&bt<p){if(d)return!0;_=!0;let dt=this.createContactEquation(a,l,t,e,c,u);k.vadd(D,dt.rj),dt.rj.copy(dt.rj),O.negate(dt.ni),dt.ni.normalize(),dt.ri.copy(dt.rj),dt.ri.vadd(i,dt.ri),dt.ri.vsub(n,dt.ri),dt.ri.normalize(),dt.ri.scale(p,dt.ri),dt.ri.vadd(n,dt.ri),dt.ri.vsub(a.position,dt.ri),dt.rj.vadd(i,dt.rj),dt.rj.vsub(l.position,dt.rj),this.result.push(dt),this.createFrictionEquationsFromContact(dt,this.frictionResult)}}h.release(N,k,X,D,O)}planeBox(t,e,n,i,s,o,a,l,c,u,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,o,a,l,t,e,d)}convexConvex(t,e,n,i,s,o,a,l,c,u,d,h,f){let p=eM;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,o,p,h,f)){let _=[],m=nM;t.clipAgainstHull(n,s,e,i,o,p,-100,100,_);let g=0;for(let v=0;v!==_.length;v++){if(d)return!0;let R=this.createContactEquation(a,l,t,e,c,u),M=R.ri,I=R.rj;p.negate(R.ni),_[v].normal.negate(m),m.scale(_[v].depth,m),_[v].point.vadd(m,M),I.copy(_[v].point),M.vsub(n,M),I.vsub(i,I),M.vadd(n,M),M.vsub(a.position,M),I.vadd(i,I),I.vsub(l.position,I),this.result.push(R),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(R,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(t,e,n,i,s,o,a,l,c,u,d){let h=this.v3pool;n.vsub(i,ky);let f=e.faceNormals,p=e.faces,_=e.vertices,m=t.radius,g=!1;for(let v=0;v!==_.length;v++){let R=_[v],M=qy;o.vmult(R,M),i.vadd(M,M);let I=Wy;if(M.vsub(n,I),I.lengthSquared()<m*m){if(d)return!0;g=!0;let b=this.createContactEquation(a,l,t,e,c,u);b.ri.copy(I),b.ri.normalize(),b.ni.copy(b.ri),b.ri.scale(m,b.ri),M.vsub(i,b.rj),b.ri.vadd(n,b.ri),b.ri.vsub(a.position,b.ri),b.rj.vadd(i,b.rj),b.rj.vsub(l.position,b.rj),this.result.push(b),this.createFrictionEquationsFromContact(b,this.frictionResult);return}}for(let v=0,R=p.length;v!==R&&g===!1;v++){let M=f[v],I=p[v],b=Xy;o.vmult(M,b);let x=Yy;o.vmult(_[I[0]],x),x.vadd(i,x);let T=Zy;b.scale(-m,T),n.vadd(T,T);let B=jy;T.vsub(x,B);let N=B.dot(b),k=$y;if(n.vsub(x,k),N<0&&k.dot(b)>0){let X=[];for(let D=0,O=I.length;D!==O;D++){let z=h.get();o.vmult(_[I[D]],z),i.vadd(z,z),X.push(z)}if(Ly(X,b,n)){if(d)return!0;g=!0;let D=this.createContactEquation(a,l,t,e,c,u);b.scale(-m,D.ri),b.negate(D.ni);let O=h.get();b.scale(-N,O);let z=h.get();b.scale(-m,z),n.vsub(i,D.rj),D.rj.vadd(z,D.rj),D.rj.vadd(O,D.rj),D.rj.vadd(i,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),h.release(O),h.release(z),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let H=0,Y=X.length;H!==Y;H++)h.release(X[H]);return}else for(let D=0;D!==I.length;D++){let O=h.get(),z=h.get();o.vmult(_[I[(D+1)%I.length]],O),o.vmult(_[I[(D+2)%I.length]],z),i.vadd(O,O),i.vadd(z,z);let H=Gy;z.vsub(O,H);let Y=Hy;H.unit(Y);let j=h.get(),Z=h.get();n.vsub(O,Z);let at=Z.dot(Y);Y.scale(at,j),j.vadd(O,j);let bt=h.get();if(j.vsub(n,bt),at>0&&at*at<H.lengthSquared()&&bt.lengthSquared()<m*m){if(d)return!0;let dt=this.createContactEquation(a,l,t,e,c,u);j.vsub(i,dt.rj),j.vsub(n,dt.ni),dt.ni.normalize(),dt.ni.scale(m,dt.ri),dt.rj.vadd(i,dt.rj),dt.rj.vsub(l.position,dt.rj),dt.ri.vadd(n,dt.ri),dt.ri.vsub(a.position,dt.ri),this.result.push(dt),this.createFrictionEquationsFromContact(dt,this.frictionResult);for(let Ft=0,et=X.length;Ft!==et;Ft++)h.release(X[Ft]);h.release(O),h.release(z),h.release(j),h.release(bt),h.release(Z);return}h.release(O),h.release(z),h.release(j),h.release(bt),h.release(Z)}for(let D=0,O=X.length;D!==O;D++)h.release(X[D])}}}planeConvex(t,e,n,i,s,o,a,l,c,u,d){let h=Jy,f=Ky;f.set(0,0,1),s.vmult(f,f);let p=0,_=Qy;for(let m=0;m!==e.vertices.length;m++)if(h.copy(e.vertices[m]),o.vmult(h,h),i.vadd(h,h),h.vsub(n,_),f.dot(_)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,u),R=tM;f.scale(f.dot(_),R),h.vsub(R,R),R.vsub(n,v.ri),v.ni.copy(f),h.vsub(i,v.rj),v.ri.vadd(n,v.ri),v.ri.vsub(a.position,v.ri),v.rj.vadd(i,v.rj),v.rj.vsub(l.position,v.rj),this.result.push(v),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(t,e,n,i,s,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}sphereHeightfield(t,e,n,i,s,o,a,l,c,u,d){let h=e.data,f=t.radius,p=e.elementSize,_=pM,m=fM;Ee.pointToLocalFrame(i,o,n,m);let g=Math.floor((m.x-f)/p)-1,v=Math.ceil((m.x+f)/p)+1,R=Math.floor((m.y-f)/p)-1,M=Math.ceil((m.y+f)/p)+1;if(v<0||M<0||g>h.length||R>h[0].length)return;g<0&&(g=0),v<0&&(v=0),R<0&&(R=0),M<0&&(M=0),g>=h.length&&(g=h.length-1),v>=h.length&&(v=h.length-1),M>=h[0].length&&(M=h[0].length-1),R>=h[0].length&&(R=h[0].length-1);let I=[];e.getRectMinMax(g,R,v,M,I);let b=I[0],x=I[1];if(m.z-f>x||m.z+f<b)return;let T=this.result;for(let B=g;B<v;B++)for(let N=R;N<M;N++){let k=T.length,X=!1;if(e.getConvexTrianglePillar(B,N,!1),Ee.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(X=this.sphereConvex(t,e.pillarConvex,n,_,s,o,a,l,t,e,d)),d&&X||(e.getConvexTrianglePillar(B,N,!0),Ee.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(X=this.sphereConvex(t,e.pillarConvex,n,_,s,o,a,l,t,e,d)),d&&X))return!0;if(T.length-k>2)return}}boxHeightfield(t,e,n,i,s,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexHeightfield(t,e,n,i,s,o,a,l,c,u,d){let h=e.data,f=e.elementSize,p=t.boundingSphereRadius,_=uM,m=dM,g=hM;Ee.pointToLocalFrame(i,o,n,g);let v=Math.floor((g.x-p)/f)-1,R=Math.ceil((g.x+p)/f)+1,M=Math.floor((g.y-p)/f)-1,I=Math.ceil((g.y+p)/f)+1;if(R<0||I<0||v>h.length||M>h[0].length)return;v<0&&(v=0),R<0&&(R=0),M<0&&(M=0),I<0&&(I=0),v>=h.length&&(v=h.length-1),R>=h.length&&(R=h.length-1),I>=h[0].length&&(I=h[0].length-1),M>=h[0].length&&(M=h[0].length-1);let b=[];e.getRectMinMax(v,M,R,I,b);let x=b[0],T=b[1];if(!(g.z-p>T||g.z+p<x))for(let B=v;B<R;B++)for(let N=M;N<I;N++){let k=!1;if(e.getConvexTrianglePillar(B,N,!1),Ee.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.convexConvex(t,e.pillarConvex,n,_,s,o,a,l,null,null,d,m,null)),d&&k||(e.getConvexTrianglePillar(B,N,!0),Ee.pointToWorldFrame(i,o,e.pillarOffset,_),n.distanceTo(_)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(k=this.convexConvex(t,e.pillarConvex,n,_,s,o,a,l,null,null,d,m,null)),d&&k))return!0}}sphereParticle(t,e,n,i,s,o,a,l,c,u,d){let h=oM;if(h.set(0,0,1),i.vsub(n,h),h.lengthSquared()<=t.radius*t.radius){if(d)return!0;let p=this.createContactEquation(l,a,e,t,c,u);h.normalize(),p.rj.copy(h),p.rj.scale(t.radius,p.rj),p.ni.copy(h),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(t,e,n,i,s,o,a,l,c,u,d){let h=iM;h.set(0,0,1),a.quaternion.vmult(h,h);let f=sM;if(i.vsub(a.position,f),h.dot(f)<=0){if(d)return!0;let _=this.createContactEquation(l,a,e,t,c,u);_.ni.copy(h),_.ni.negate(_.ni),_.ri.set(0,0,0);let m=rM;h.scale(h.dot(i),m),i.vsub(m,m),_.rj.copy(m),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}boxParticle(t,e,n,i,s,o,a,l,c,u,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,o,a,l,t,e,d)}convexParticle(t,e,n,i,s,o,a,l,c,u,d){let h=-1,f=lM,p=cM,_=null,m=aM;if(m.copy(i),m.vsub(n,m),s.conjugate(kf),kf.vmult(m,m),t.pointIsInside(m)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let g=0,v=t.faces.length;g!==v;g++){let R=[t.worldVertices[t.faces[g][0]]],M=t.worldFaceNormals[g];i.vsub(R[0],Gf);let I=-M.dot(Gf);if(_===null||Math.abs(I)<Math.abs(_)){if(d)return!0;_=I,h=g,f.copy(M)}}if(h!==-1){let g=this.createContactEquation(l,a,e,t,c,u);f.scale(_,p),p.vadd(i,p),p.vsub(n,p),g.rj.copy(p),f.negate(g.ni),g.ri.set(0,0,0);let v=g.ri,R=g.rj;v.vadd(i,v),v.vsub(l.position,v),R.vadd(n,R),R.vsub(a.position,R),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,o,a,l,c,u,d){return this.convexHeightfield(e,t,i,n,o,s,l,a,c,u,d)}particleCylinder(t,e,n,i,s,o,a,l,c,u,d){return this.convexParticle(e,t,i,n,o,s,l,a,c,u,d)}sphereTrimesh(t,e,n,i,s,o,a,l,c,u,d){let h=vy,f=_y,p=yy,_=My,m=Sy,g=by,v=Ty,R=xy,M=my,I=Cy;Ee.pointToLocalFrame(i,o,n,m);let b=t.radius;v.lowerBound.set(m.x-b,m.y-b,m.z-b),v.upperBound.set(m.x+b,m.y+b,m.z+b),e.getTrianglesInAABB(v,I);let x=gy,T=t.radius*t.radius;for(let D=0;D<I.length;D++)for(let O=0;O<3;O++)if(e.getVertex(e.indices[I[D]*3+O],x),x.vsub(m,M),M.lengthSquared()<=T){if(R.copy(x),Ee.pointToWorldFrame(i,o,R,x),x.vsub(n,M),d)return!0;let z=this.createContactEquation(a,l,t,e,c,u);z.ni.copy(M),z.ni.normalize(),z.ri.copy(z.ni),z.ri.scale(t.radius,z.ri),z.ri.vadd(n,z.ri),z.ri.vsub(a.position,z.ri),z.rj.copy(x),z.rj.vsub(l.position,z.rj),this.result.push(z),this.createFrictionEquationsFromContact(z,this.frictionResult)}for(let D=0;D<I.length;D++)for(let O=0;O<3;O++){e.getVertex(e.indices[I[D]*3+O],h),e.getVertex(e.indices[I[D]*3+(O+1)%3],f),f.vsub(h,p),m.vsub(f,g);let z=g.dot(p);m.vsub(h,g);let H=g.dot(p);if(H>0&&z<0&&(m.vsub(h,g),_.copy(p),_.normalize(),H=g.dot(_),_.scale(H,g),g.vadd(h,g),g.distanceTo(m)<t.radius)){if(d)return!0;let j=this.createContactEquation(a,l,t,e,c,u);g.vsub(m,j.ni),j.ni.normalize(),j.ni.scale(t.radius,j.ri),j.ri.vadd(n,j.ri),j.ri.vsub(a.position,j.ri),Ee.pointToWorldFrame(i,o,g,g),g.vsub(l.position,j.rj),Ee.vectorToWorldFrame(o,j.ni,j.ni),Ee.vectorToWorldFrame(o,j.ri,j.ri),this.result.push(j),this.createFrictionEquationsFromContact(j,this.frictionResult)}}let B=wy,N=Ay,k=Ey,X=py;for(let D=0,O=I.length;D!==O;D++){e.getTriangleVertices(I[D],B,N,k),e.getNormal(I[D],X),m.vsub(B,g);let z=g.dot(X);if(X.scale(z,g),m.vsub(g,g),z=g.distanceTo(m),jn.pointInTriangle(g,B,N,k)&&z<t.radius){if(d)return!0;let H=this.createContactEquation(a,l,t,e,c,u);g.vsub(m,H.ni),H.ni.normalize(),H.ni.scale(t.radius,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),Ee.pointToWorldFrame(i,o,g,g),g.vsub(l.position,H.rj),Ee.vectorToWorldFrame(o,H.ni,H.ni),Ee.vectorToWorldFrame(o,H.ri,H.ri),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}}I.length=0}planeTrimesh(t,e,n,i,s,o,a,l,c,u,d){let h=new C,f=uy;f.set(0,0,1),s.vmult(f,f);for(let p=0;p<e.vertices.length/3;p++){e.getVertex(p,h);let _=new C;_.copy(h),Ee.pointToWorldFrame(i,o,_,h);let m=dy;if(h.vsub(n,m),f.dot(m)<=0){if(d)return!0;let v=this.createContactEquation(a,l,t,e,c,u);v.ni.copy(f);let R=fy;f.scale(m.dot(f),R),h.vsub(R,R),v.ri.copy(R),v.ri.vsub(a.position,v.ri),v.rj.copy(h),v.rj.vsub(l.position,v.rj),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}}},Rs=new C,yr=new C,Mr=new C,ay=new C,ly=new C,cy=new fn,hy=new fn,uy=new C,dy=new C,fy=new C,py=new C,my=new C;new C;var gy=new C,xy=new C,vy=new C,_y=new C,yy=new C,My=new C,Sy=new C,by=new C,wy=new C,Ay=new C,Ey=new C,Ty=new kn,Cy=[],kl=new C,Vf=new C,Ry=new C,Iy=new C,Py=new C;function Ly(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let o=r[s],a=Ry;r[(s+1)%i].vsub(o,a);let l=Iy;a.cross(t,l);let c=Py;e.vsub(o,c);let u=l.dot(c);if(n===null||u>0&&n===!0||u<=0&&n===!1){n===null&&(n=u>0);continue}else return!1}return!0}var Gl=new C,Ny=new C,Dy=new C,Fy=new C,Uy=[new C,new C,new C,new C,new C,new C],By=new C,Oy=new C,zy=new C,Vy=new C,ky=new C,Gy=new C,Hy=new C,Wy=new C,qy=new C,Xy=new C,Yy=new C,Zy=new C,jy=new C,$y=new C;new C;new C;var Jy=new C,Ky=new C,Qy=new C,tM=new C,eM=new C,nM=new C,iM=new C,sM=new C,rM=new C,oM=new C,kf=new fn,aM=new C;new C;var lM=new C,Gf=new C,cM=new C,hM=new C,uM=new C,dM=[0],fM=new C,pM=new C,Kl=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let o=i.length-1;o>=s;o--)i[o+1]=i[o];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,o=i.length,a=0;for(let l=0;l<s;l++){let c=!1,u=n[l];for(;u>i[a];)a++;c=u===i[a],c||Hf(t,u)}a=0;for(let l=0;l<o;l++){let c=!1,u=i[l];for(;u>n[a];)a++;c=n[a]===u,c||Hf(e,u)}}};function Hf(r,t){r.push((t&4294901760)>>16,t&65535)}var Hh=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,tu=class{constructor(){this.data={keys:[]}}get(t,e){let n=Hh(t,e);return this.data[n]}set(t,e,n){let i=Hh(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=Hh(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Ql=class extends Wl{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new C,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new C,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new Xh,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new $h,this.constraints=[],this.narrowphase=new Qh(this),this.collisionMatrix=new Hl,this.collisionMatrixPrevious=new Hl,this.bodyOverlapKeeper=new Kl,this.shapeOverlapKeeper=new Kl,this.contactmaterials=[],this.contactMaterialTable=new tu,this.defaultMaterial=new Jl("default"),this.defaultContactMaterial=new $l(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof br?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=jn.ALL,n.from=t,n.to=e,n.callback=i,Wh.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=jn.ANY,n.from=t,n.to=e,n.result=i,Wh.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=jn.CLOSEST,n.from=t,n.to=e,n.result=i,Wh.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ee&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let o=i[s];if(o.id===t)return o}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=an.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=an.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(an.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let o=this.accumulator/t;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=_M,i=yM,s=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,u=this.profile,d=ee.DYNAMIC,h=-1/0,f=this.constraints,p=vM;l.length();let _=l.x,m=l.y,g=l.z,v=0;for(c&&(h=an.now()),v=0;v!==s;v++){let D=o[v];if(D.type===d){let O=D.force,z=D.mass;O.x+=z*_,O.y+=z*m,O.z+=z*g}}for(let D=0,O=this.subsystems.length;D!==O;D++)this.subsystems[D].update();c&&(h=an.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(u.broadphase=an.now()-h);let R=f.length;for(v=0;v!==R;v++){let D=f[v];if(!D.collideConnected)for(let O=n.length-1;O>=0;O-=1)(D.bodyA===n[O]&&D.bodyB===i[O]||D.bodyB===n[O]&&D.bodyA===i[O])&&(n.splice(O,1),i.splice(O,1))}this.collisionMatrixTick(),c&&(h=an.now());let M=xM,I=e.length;for(v=0;v!==I;v++)M.push(e[v]);e.length=0;let b=this.frictionEquations.length;for(v=0;v!==b;v++)p.push(this.frictionEquations[v]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,M,this.frictionEquations,p),c&&(u.narrowphase=an.now()-h),c&&(h=an.now()),v=0;v<this.frictionEquations.length;v++)a.addEquation(this.frictionEquations[v]);let x=e.length;for(let D=0;D!==x;D++){let O=e[D],z=O.bi,H=O.bj,Y=O.si,j=O.sj,Z;if(z.material&&H.material?Z=this.getContactMaterial(z.material,H.material)||this.defaultContactMaterial:Z=this.defaultContactMaterial,Z.friction,z.material&&H.material&&(z.material.friction>=0&&H.material.friction>=0&&z.material.friction*H.material.friction,z.material.restitution>=0&&H.material.restitution>=0&&(O.restitution=z.material.restitution*H.material.restitution)),a.addEquation(O),z.allowSleep&&z.type===ee.DYNAMIC&&z.sleepState===ee.SLEEPING&&H.sleepState===ee.AWAKE&&H.type!==ee.STATIC){let at=H.velocity.lengthSquared()+H.angularVelocity.lengthSquared(),bt=H.sleepSpeedLimit**2;at>=bt*2&&(z.wakeUpAfterNarrowphase=!0)}if(H.allowSleep&&H.type===ee.DYNAMIC&&H.sleepState===ee.SLEEPING&&z.sleepState===ee.AWAKE&&z.type!==ee.STATIC){let at=z.velocity.lengthSquared()+z.angularVelocity.lengthSquared(),bt=z.sleepSpeedLimit**2;at>=bt*2&&(H.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(z,H,!0),this.collisionMatrixPrevious.get(z,H)||(_o.body=H,_o.contact=O,z.dispatchEvent(_o),_o.body=z,H.dispatchEvent(_o)),this.bodyOverlapKeeper.set(z.id,H.id),this.shapeOverlapKeeper.set(Y.id,j.id)}for(this.emitContactEvents(),c&&(u.makeContactConstraints=an.now()-h,h=an.now()),v=0;v!==s;v++){let D=o[v];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(R=f.length,v=0;v!==R;v++){let D=f[v];D.update();for(let O=0,z=D.equations.length;O!==z;O++){let H=D.equations[O];a.addEquation(H)}}a.solve(t,this),c&&(u.solve=an.now()-h),a.removeAllEquations();let T=Math.pow;for(v=0;v!==s;v++){let D=o[v];if(D.type&d){let O=T(1-D.linearDamping,t),z=D.velocity;z.scale(O,z);let H=D.angularVelocity;if(H){let Y=T(1-D.angularDamping,t);H.scale(Y,H)}}}this.dispatchEvent(gM),c&&(h=an.now());let N=this.stepnumber%(this.quatNormalizeSkip+1)===0,k=this.quatNormalizeFast;for(v=0;v!==s;v++)o[v].integrate(t,N,k);this.clearForces(),this.broadphase.dirty=!0,c&&(u.integrate=an.now()-h),this.stepnumber+=1,this.dispatchEvent(mM);let X=!0;if(this.allowSleep)for(X=!1,v=0;v!==s;v++){let D=o[v];D.sleepTick(this.time),D.sleepState!==ee.SLEEPING&&(X=!0)}this.hasActiveBodies=X}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(Vi,ki),t){for(let s=0,o=Vi.length;s<o;s+=2)yo.bodyA=this.getBodyById(Vi[s]),yo.bodyB=this.getBodyById(Vi[s+1]),this.dispatchEvent(yo);yo.bodyA=yo.bodyB=null}if(e){for(let s=0,o=ki.length;s<o;s+=2)Mo.bodyA=this.getBodyById(ki[s]),Mo.bodyB=this.getBodyById(ki[s+1]),this.dispatchEvent(Mo);Mo.bodyA=Mo.bodyB=null}Vi.length=ki.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(Vi,ki),n){for(let s=0,o=Vi.length;s<o;s+=2){let a=this.getShapeById(Vi[s]),l=this.getShapeById(Vi[s+1]);Gi.shapeA=a,Gi.shapeB=l,a&&(Gi.bodyA=a.body),l&&(Gi.bodyB=l.body),this.dispatchEvent(Gi)}Gi.bodyA=Gi.bodyB=Gi.shapeA=Gi.shapeB=null}if(i){for(let s=0,o=ki.length;s<o;s+=2){let a=this.getShapeById(ki[s]),l=this.getShapeById(ki[s+1]);Hi.shapeA=a,Hi.shapeB=l,a&&(Hi.bodyA=a.body),l&&(Hi.bodyB=l.body),this.dispatchEvent(Hi)}Hi.bodyA=Hi.bodyB=Hi.shapeA=Hi.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new kn;var Wh=new jn,an=globalThis.performance||{};if(!an.now){let r=Date.now();an.timing&&an.timing.navigationStart&&(r=an.timing.navigationStart),an.now=()=>Date.now()-r}new C;var mM={type:"postStep"},gM={type:"preStep"},_o={type:ee.COLLIDE_EVENT_NAME,body:null,contact:null},xM=[],vM=[],_M=[],yM=[],Vi=[],ki=[],yo={type:"beginContact",bodyA:null,bodyB:null},Mo={type:"endContact",bodyA:null,bodyB:null},Gi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Hi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Wi=new URL("modelo/",import.meta.url).href,Ln=(r,t,e)=>new W(r,e,-t),cs=Ln(0,-4.35,1.62),MM=Ln(0,1.5,1.3),su=2.45,Ai=2.75,Ps=[-1.13,-.28,.03],Ls=[1.16,-.34,-.045],hs=matchMedia("(prefers-reduced-motion:reduce)").matches,ru=r=>r*r*(3-2*r),Ei=(r,t,e)=>Math.min(e,Math.max(t,r)),SM="#15110f",Jf=.86,pn=.2,bM={g:2.2,m:.5,p:.1},ou={g:.47,m:.28,p:.127},wM=[{x:-.165,y:.672,r:.06},{x:.1562,y:.6791,r:.0625}],bn={p:Ln(0,1.62,.182),h:1.42},Kf=Ln(.8,.5,-.36).normalize(),AM=[7.5,5.2,3.15],Qf=[[Ln(-1.05,-.35,2.2),4.8],[Ln(1.12,-.45,2.28),4.8],[Ln(-1.24,.3,1.24),1.6]],au=[[0,[.05,.07,.14],[0,0,0],1.5],[5.2,[.05,.07,.14],[0,0,0],1.5],[6.4,[.3,.36,.55],[.12,.05,.03],1.05],[7.6,[.8,.88,1.05],[.55,.5,.5],.6],[10,[1.35,1.35,1.38],[.8,.95,1.25],.4],[14,[1.3,1.3,1.3],[.95,1.05,1.25],.5],[16.4,[1,1,1],[1,1,1],1],[17.8,[.62,.55,.66],[.9,.55,.32],1.15],[18.8,[.2,.22,.44],[.1,.03,.012],1.35],[20,[.05,.07,.14],[0,0,0],1.5],[24,[.05,.07,.14],[0,0,0],1.5]];function tp(r){let t=r.getHours()+r.getMinutes()/60,e=au.findIndex(l=>l[0]>t),[n,i]=[au[e-1],au[e]],s=(t-n[0])/(i[0]-n[0]),o=(l,c)=>l+(c-l)*s,a=o(n[3],i[3]);return{cielo:n[1].map((l,c)=>o(l,i[1][c])),sol:n[2].map((l,c)=>o(l,i[2][c])),lampara:[a,a,a]}}var bo=`uniform sampler2D color;
  vec3 corte(vec3 p, float b){ return texture2D(color, vec2((b * 32. + p.r * 31. + .5) / 1024., (p.g * 31. + .5) / 32.)).rgb; }
  vec3 tono(vec3 x){ vec3 p = clamp((log2(max(x, 0.) + 1. / 1024.) + 10.) / 16., 0., 1.); float b = p.b * 31., i = min(floor(b), 30.); return mix(corte(p, i), corte(p, i + 1.), b - i); }`,lu=`uniform sampler2D fija, viva; uniform mat4 aSol; uniform vec2 paso;
  float tapa(sampler2D m, vec3 s, float e){ float r = 0.; for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) r += step(s.z - e, texture2D(m, s.xy + vec2(i, j) * paso * 1.3).r); return r / 9.; }`,EM="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",TM="uniform mat4 vista; varying vec4 q; varying vec3 w; varying vec2 v; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; v = uv; q = vista * p; gl_Position = projectionMatrix * viewMatrix * p; }",CM=`varying vec4 q; varying vec3 w; varying vec2 v; uniform sampler2D base, sol, mascara, mapa, tabla, tablaSol; uniform vec4 recorte; uniform vec3 tinte; uniform float escala, conSol; ${bo} ${lu}
  void main(){
    vec2 u = (q.xy / q.w * .5 + .5 - recorte.xy) / recorte.zw;
    #ifdef MASCARA
      if (texture2D(mascara, u).r < .5) discard;
    #endif
    vec3 x = texture2D(base, u).rgb, xs = texture2D(sol, u).rgb;
    #ifdef MESAS
      // Las mesas se hornearon desde arriba: vistas desde la entrada, lo que tienen encima quedaba impreso en la madera.
      bool der = w.x > 0.; vec3 c = der ? vec3(${Ls.join(", ")}) : vec3(${Ps.join(", ")}); vec2 d = vec2(w.x, -w.z) - c.xy;
      vec2 t = vec2(((cos(c.z) * d.x + sin(c.z) * d.y) + .5) * .5 + (der ? .5 : 0.), (cos(c.z) * d.y - sin(c.z) * d.x) / 2.1 + .5);
      vec3 y = texture2D(tabla, t).rgb, ys = texture2D(tablaSol, t).rgb, n = normalize(cross(dFdx(w), dFdy(w)));
      if (abs(n.y) > .6) { x = y; xs = ys; }
    #endif
    x = pow(x, vec3(2.2)) * escala;
    if (conSol > 0.) { vec4 s = aSol * vec4(w, 1.); x += pow(xs, vec3(2.2)) * escala * mix(.18, 1., tapa(viva, s.xyz * .5 + .5, .004)); }
    #ifdef MAPA
      x *= pow(texture2D(mapa, v).rgb, vec3(2.2)) * tinte * .94;
    #endif
    gl_FragColor = vec4(tono(x), 1.);
  }`,RM=`attribute vec4 rr, gg, bb; varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto;
  void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    vec4 p = m * vec4(position, 1.); w = p.xyz; n = normalize(mat3(m) * normal); v = uv; r4 = rr; g4 = gg; b4 = bb; alto = position.y + ${pn.toFixed(2)}; gl_Position = projectionMatrix * viewMatrix * p; }`,IM=`varying vec3 n, w; varying vec2 v; varying vec4 r4, g4, b4; varying float alto; uniform sampler2D mapa, ambiente; uniform vec3 aLuz, kSol, kLam, focos[3]; uniform float fuerza[3], rango, conSol; ${bo} ${lu}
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
  }`,PM=`void main(){ mat4 m = modelMatrix;
    #ifdef USE_INSTANCING
      m = m * instanceMatrix;
    #endif
    gl_Position = projectionMatrix * viewMatrix * m * vec4(position, 1.); }`;async function LA(r,{alTocar:t,alPintar:e,alAcercar:n,alDesordenar:i,alAvanzar:s}){let o=document.createElement("canvas"),a=document.createElement("div");o.setAttribute("aria-hidden","true"),a.className="letreros";let l=new Dl({canvas:o,antialias:!0,powerPreference:"high-performance"});l.toneMapping=Zn,l.autoClear=!0,l.setClearColor("#0d0d0e");let c=new $i,u=new En(62,1,.05,30),d=new io,h=new eo,f=0,p=null,_=1,m=1,g=!0,v=null,R=!1,M={x:0,y:0,tx:0,ty:0},I=async y=>{let w=await fetch(Wi+y);if(!w.ok)throw new Error("No est\xE1 "+y);return w},[b,x,T]=await Promise.all([I("taller.json").then(y=>y.json()),I("formas.bin").then(y=>y.arrayBuffer()),h.loadAsync(Wi+"tono.png")]);T.generateMipmaps=!1,T.minFilter=T.magFilter=tn;let B=new Uint32Array(x,0,1)[0],N=JSON.parse(new TextDecoder().decode(new Uint8Array(x,4,B))),k={u2:Uint16Array,u4:Uint32Array,f4:Float32Array},X=([y,w,F])=>new k[F](x,4+B+y,w);function D(y){let w=N[y],F=new dn,V=X(w.p);if(w.s){let tt=new Float32Array(V.length);for(let vt=0;vt<V.length;vt++)tt[vt]=V[vt]/65535*w.s[vt%3]+w.a[vt%3];F.setAttribute("position",new Ye(tt,3))}else{let tt=new Float32Array(V);for(let vt=1;vt<tt.length;vt+=3)tt[vt]-=pn;F.setAttribute("position",new Ye(tt,3)),F.setAttribute("normal",new Ye(X(w.n),3)),F.setAttribute("uv",new Ye(X(w.u),2))}return F.setIndex(new Ye(X(w.i),1)),F}let O=y=>new ve().set(...y.flat()).multiply(new ve().set(1,0,0,0,0,0,-1,0,0,1,0,0,0,0,0,1)),z=O(b.entrada),H=O(b.cara),Y=new Ui(new Uint8Array([255,255,255,255]),1,1),j=new Ui(new Uint8Array([0,0,0,255]),1,1);Y.needsUpdate=j.needsUpdate=!0;let Z=2048,at=new ws(-4.2,4.2,4.2,-4.2,.1,16),bt=Ln(0,.2,1.2);at.position.copy(bt).addScaledVector(Kf,-8),at.lookAt(bt),at.updateMatrixWorld(),at.updateProjectionMatrix();let dt=new ve().multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),Ft=y=>{let w=new Mn(y,y,{depthTexture:new si(y,y,On),minFilter:Le,magFilter:Le});return w.depthTexture.minFilter=w.depthTexture.magFilter=Le,w},et=Ft(Z),_t=Ft(Z),yt=new je({vertexShader:PM,fragmentShader:"void main(){ gl_FragColor = vec4(1.); }",side:sn}),Mt={color:{value:T},fija:{value:et.depthTexture},viva:{value:_t.depthTexture},aSol:{value:dt},paso:{value:new ce(1/Z,1/Z)},conSol:{value:0}},wt=new Ve(new Tn(2,2),new je({vertexShader:EM,depthTest:!1,depthWrite:!1,uniforms:{a:{value:null},b:{value:null},c:{value:null},ka:{value:new W},kb:{value:new W},kc:{value:new W},e:{value:1},raiz:{value:1/2.2}},fragmentShader:"varying vec2 v; uniform sampler2D a, b, c; uniform vec3 ka, kb, kc; uniform float e, raiz; vec3 l(sampler2D t){ return pow(texture2D(t, v).rgb, vec3(2.2)); } void main(){ gl_FragColor = vec4(pow(min((l(a) * ka + l(b) * kb + l(c) * kc) / e, 1.), vec3(raiz)), 1.); }"}));wt.frustumCulled=!1;let $t=new $i,de=new ws(-1,1,1,-1,0,1);$t.add(wt);let Ot=tp(new Date),ne=Date.now(),Se=y=>Math.max(...Ot[y])>=.2,re=()=>Math.max(...Ot.sol)>.02,Fe=async(y,w)=>{let F=!Se(w)&&y!=="papel"&&y!=="ambiente",V=vt=>h.loadAsync(`${Wi}${y}-${w}${vt?"-s":""}.jpg`),tt=await V(F).catch(()=>V(!F));return tt.generateMipmaps=!1,tt.minFilter=tn,tt};function Te(y,w,F,V=1/2.2){let tt=wt.material.uniforms;["a","b","c"].forEach((vt,At)=>{tt[vt].value=w[At]?.[0]||j,tt["k"+vt].value.set(...w[At]?.[1]||[0,0,0])}),tt.e.value=F,tt.raiz.value=V,l.setRenderTarget(y),l.render($t,de),l.setRenderTarget(null)}let $e=5,fe={},ln=(y,w,F={})=>new Mn(y,w,{depthBuffer:!1,minFilter:tn,magFilter:tn,...F});async function A(y){let w=b.capas[y].k,F=We=>Ot[We].map(Ke=>Ke*w[We]),V=fe[y],[tt,vt,At]=await Promise.all([Fe(y,"cielo"),Fe(y,"lampara"),re()?Fe(y,"sol"):null]),Gt=Math.max(tt.image.width,vt.image.width),Jt=Math.max(tt.image.height,vt.image.height),he=V.mat.uniforms;V.base?.dispose(),V.sol?.dispose();let Pe=y==="mesas"?{generateMipmaps:!0,minFilter:ri,anisotropy:8}:{};V.base=ln(Gt,Jt,Pe),Te(V.base,[[tt,F("cielo")],[vt,F("lampara")]],$e),he.base.value=V.base.texture,At?(V.sol=ln(At.image.width,At.image.height,Pe),Te(V.sol,[[At,F("sol")]],$e),he.sol.value=V.sol.texture):(V.sol=null,he.sol.value=j);for(let We of[tt,vt,At])We?.dispose()}let J=(y,w,F={},V={})=>new je({vertexShader:TM,fragmentShader:CM,side:sn,defines:V,uniforms:{...Mt,vista:{value:w},recorte:{value:new Me(...b.capas[y].r)},base:{value:j},sol:{value:j},escala:{value:$e},tinte:{value:new W(1,1,1)},...F}}),ht=[],lt=0,P=8,zt=()=>s(Math.min(1,++lt/P)),Et=[["capa0",z],["capa1",z],["capa2",z],["capa4",z],["cara",H]].map(async([y,w])=>{let F=y==="capa1"||y==="capa2",V=F&&await h.loadAsync(Wi+y+"-m.png");fe[y]={mat:J(y,w,V?{mascara:{value:V}}:{},V?{MASCARA:1}:{})},await A(y);let tt=new Ve(D(y==="cara"?"capa3":y),fe[y].mat);tt.frustumCulled=!1,c.add(tt),ht.push(tt),zt()});fe.papel={mat:J("papel",z,{},{MAPA:1})};let Ut=ln(1024,512,{generateMipmaps:!0,minFilter:ri,wrapS:nr}),ct=12;async function Kt(){let[y,w,F]=await Promise.all(["cielo","lampara","sol"].map(tt=>Fe("ambiente",tt))),V=b.capas.ambiente.k;Te(Ut,[[y,Ot.cielo.map(tt=>tt*V.cielo)],[w,Ot.lampara.map(tt=>tt*V.lampara)],[F,Ot.sol.map(tt=>tt*V.sol)]],ct,.5);for(let tt of[y,w,F])tt.dispose()}fe.mesas={mat:J("mesas",z)},Et.push(Promise.all([A("mesas"),Et[3]]).then(()=>{let y=fe.capa4.mat.uniforms,w=new Ve(D("capa5"),J("capa4",z,{base:y.base,sol:y.sol,tabla:fe.mesas.mat.uniforms.base,tablaSol:fe.mesas.mat.uniforms.sol},{MESAS:1}));w.frustumCulled=!1,c.add(w),ht.push(w),zt()})),await Promise.all([...Et,A("papel").then(zt),Kt().then(zt)]),Mt.conSol.value=re()?1:0;let Lt=new $i;for(let y of ht){let w=new Ve(y.geometry,yt);w.frustumCulled=!1,Lt.add(w)}l.setRenderTarget(et),l.render(Lt,at),l.setRenderTarget(_t),l.clear(),l.setRenderTarget(null);let It={g:D("dg"),m:D("dm"),p:D("dp")},L={...Mt,ambiente:{value:Ut.texture},rango:{value:ct},aLuz:{value:Kf.clone().negate()},kSol:{value:new W},kLam:{value:new W},focos:{value:Qf.map(y=>y[0])},fuerza:{value:Qf.map(y=>y[1])}},S=b.sondas.map(y=>({p:Ln(...y.p),c:y.c})),q=new Float32Array(12);function ft(y){let w=0;q.fill(0);for(let F of S){let V=1/(F.p.distanceToSquared(y)+.06)**2;w+=V;for(let tt of["cielo","sol","lampara"])for(let vt=0;vt<3;vt++)for(let At=0;At<4;At++)q[vt*4+At]+=V*Ot[tt][vt]*F.c[tt][vt][At]}for(let F=0;F<12;F++)q[F]/=w;return q}let rt=new Map,mt="abcdefgh",xt=new Map,Q=(y,w)=>{let F=`d-${mt[y%8]}-${w==="g"?"0":w==="m"?"2m":"2"}.jpg`;if(!xt.has(F)){let V=h.load(Wi+F,()=>He());V.anisotropy=4,V.flipY=!0,xt.set(F,V)}return xt.get(F)};function nt(y,w,F){let V=y+w,tt=rt.get(V);if(tt&&tt.malla.instanceMatrix.count>=F)return tt;let vt=Math.max(8,Math.ceil(F*1.5)),At=It[y].clone(),Gt={};for(let Pe of["rr","gg","bb"])Gt[Pe]=new Ss(new Float32Array(vt*4),4),Gt[Pe].setUsage(Tl),At.setAttribute(Pe,Gt[Pe]);let Jt=new vi(At,tt?.malla.material||new je({vertexShader:RM,fragmentShader:IM,uniforms:{...L,mapa:{value:Q(w,y)}}}),vt);Jt.frustumCulled=!1,Jt.count=0,Jt.instanceMatrix.setUsage(Tl);let he=new vi(It[y==="g"?"m":y],yt,vt);return he.instanceMatrix=Jt.instanceMatrix,he.frustumCulled=!1,he.count=0,tt&&(c.remove(tt.malla),St.remove(tt.eco),tt.malla.dispose()),tt={malla:Jt,eco:he,at:Gt,lista:[]},c.add(Jt),St.add(he),rt.set(V,tt),tt}let St=new $i,Rt=(()=>{let y=document.createElement("canvas");y.width=y.height=64;let w=y.getContext("2d"),F=w.createRadialGradient(32,32,0,32,32,32);return F.addColorStop(0,"rgba(0,0,0,.8)"),F.addColorStop(.35,"rgba(0,0,0,.55)"),F.addColorStop(.7,"rgba(0,0,0,.16)"),F.addColorStop(1,"rgba(0,0,0,0)"),w.fillStyle=F,w.fillRect(0,0,64,64),new cr(y)})(),U=null,it=new Tn(1,1).rotateX(-Math.PI/2),ot=new Ql({gravity:new C(0,-9.8,0)});ot.broadphase=new Xl(ot),ot.allowSleep=!0,ot.solver.iterations=10,ot.defaultContactMaterial.friction=.5,ot.defaultContactMaterial.restitution=.18,ot.defaultContactMaterial.contactEquationStiffness=5e6;let gt=new ee({mass:0}),pt=(y,w,F,V,tt,vt,At=0)=>gt.addShape(new Sr(new C(V/2,vt/2,tt/2)),new C(y,F,-w),new fn().setFromEuler(0,At,0));pt(0,0,-.5,9,14,1),pt(0,0,4.05,9,14,1),pt(0,su+.5,2,9,1,6),pt(-Ai-.5,0,2,1,14,6),pt(Ai+.5,0,2,1,14,6);let Nt=new ee({mass:0});Nt.addShape(new Sr(new C(4.5,3,.5)),new C(0,2,3.5)),ot.addBody(Nt);for(let[y,w,F]of[Ps,Ls]){pt(y,w,.724,.92,2.05,.042,F);for(let V of[-1,1])pt(y-Math.sin(F)*V*.82,w+V*.82,.35,.74,.06,.7,F)}pt(.08,1.632,.09,1.62,1.14,.182);for(let y of[.12,.52,.92,1.36,1.8,2.2])pt(1.47,2.25,y,1.04,.34,.03);pt(1.47,2.3,.3,1,.28,.33),pt(1.32,2.3,.7,.68,.28,.33),pt(1.24,2.33,1.07,.54,.2,.27),pt(1.72,2.33,1.51,.46,.2,.27),pt(1.65,2.25,2.26,.42,.32,.1);for(let y of[.28,.58,.88,1.18,1.48,1.78,2.08])pt(Ai-.155,.535,y,.3,2.97,.026),pt(Ai-.31,.535,y+.02,.012,2.97,.03);for(let[y,w,F]of[[1.45,1.95,.293],[-.92,-.62,.893],[1.5,1.98,1.193],[1.38,1.95,1.793],[1.55,1.9,.593],[1.6,1.9,1.493]])pt(Ai-.14,(y+w)/2,F+.12,.22,w-y,.24);pt(Ai-.16,-.72,2.17,.2,.2,.17),pt(-.99,2.05,.4,.5,.44,.82),pt(-2.67,-.5,.5,.26,4.2,.1),pt(.62,-1.05,.245,.3,.3,.49),pt(-1.43,-.17,.83,.22,.28,.165),pt(-1.42,-1,.775,.22,.28,.06),pt(1.45,.07,.82,.22,.28,.15),pt(1.11,-.36,.82,.5,.36,.15,.06),pt(.85,-.83,.83,.15,.15,.17),pt(-.9,-.7,.82,.09,.09,.15),pt(-1.35,-.7,.8,.16,.22,.1),gt.addShape(new ls(.44*bn.h),new C(0,bn.p.y+.56*bn.h,bn.p.z)),gt.addShape(new ls(.3*bn.h),new C(0,bn.p.y+.3*bn.h,bn.p.z)),ot.addBody(gt);let Vt=new Map,ut=[];function ae(y,w){let F=new ee({mass:bM[y]*(w/ou[y])**3,linearDamping:.2,angularDamping:.5,sleepSpeedLimit:.2,sleepTimeLimit:.45});F.addShape(new ls(.425*w),new C(0,(.565-pn)*w,0)),F.addShape(new ls(.32*w),new C(0,(.36-pn)*w,0));for(let[V,tt]of[[1,1],[1,-1],[-1,1],[-1,-1]])F.addShape(new ls(.05*w),new C(V*.13*w,(.05-pn)*w,tt*.13*w));return F}let Wt=new C(0,1,0),Tt=new C;ot.addEventListener("preStep",()=>{for(let y of ut){let w=y.b;w.sleepState!==ee.SLEEPING&&(w.quaternion.vmult(Wt,Tt),Tt.y<.985&&(w.angularVelocity.x-=Tt.z*.11,w.angularVelocity.z+=Tt.x*.11,w.sleepState&&Tt.y<.95&&w.wakeUp()))}});function ie(y){y.b.velocity.setZero(),y.b.angularVelocity.setZero(),y.b.position.set(y.casa.x,y.casa.y+pn*y.h+.001,y.casa.z),y.b.quaternion.setFromEuler(0,y.vuelta,0),y.b.sleep()}let Ne=b.sitios,be=(y,w,F,V=0)=>({p:Ln(y,w,F),r:V}),Ns=[be(-1.155,.54,.745,.31),be(1.216,.458,.745,-.345),be(.2,-.02,0,-.12),be(.62,-1.05,.491,-.2),be(1.95,.95,0,-.6),be(-2.15,-.55,0,.75),be(1.95,-.2,0,-.7),be(-2.1,-1.4,0,.8)],Ds=[be(1.2,2.23,2.215,0),be(2.555,1.75,2.093,-.9),be(2.555,1.25,2.093,-.95),be(2.555,.75,2.093,-1),be(2.555,.25,2.093,-1.1),be(-2.1,1.75,0,.4),be(-1.75,-2,0,.6),be(1.85,1.7,0,-.5)],wr=41,Fs=(y,w)=>(wr=wr*16807%2147483647,y+(w-y)*wr/2147483647),Ar=([y,w,F],V,tt)=>[y+V*Math.cos(F)-tt*Math.sin(F),w+V*Math.sin(F)+tt*Math.cos(F)],Ti=Ps,Er=Ls,Tr={piso:[[-.55,.62,.13],[-.36,.55,.11],[.62,-1.05,.24],[.2,-.02,.3],[-.22,-.75,.2],[-2.12,.95,.3],[-1.05,.95,.2],...[.54,-1.1].flatMap(y=>[-1.5,-1.3,-1.1,-.9,-.75].map(w=>[w,y,.1])),...[.48,-1.16].flatMap(y=>[.78,.95,1.15,1.35,1.54].map(w=>[w,y,.1])),[1.35,1.75,.2]],m1:[[-.3,.12,.19],[-.31,-.72,.19],[.27,.33,.08],[-.12,.38,.08],[.24,-.42,.1],[-.22,-.42,.17],[.31,.12,.1],[-.34,.62,.14],[.02,-.9,.08],[.02,-.68,.1],[0,.82,.29]],m2:[[-.2,.06,.21],[.1,.06,.21],[-.2,-.12,.2],[.1,-.12,.2],[-.29,-.5,.15],[.29,.42,.19],[-.33,.36,.08],[.27,-.72,.1],[0,-.72,.17],[.33,-.04,.12],[.02,.8,.29]]},$n=[],us={piso:[],m1:[],m2:[]};function wn(y,w,F,V,tt,vt){for(let At=0,Gt=0;At<w*40&&Gt<w;At++){let Jt=Fs(F,V),he=Fs(tt,vt);if(Tr[y].some(In=>Math.hypot(Jt-In[0],he-In[1])<In[2]+.055)||us[y].some(In=>Math.hypot(Jt-In[0],he-In[1])<.142))continue;us[y].push([Jt,he]),Gt++;let[Pe,We,Ke]=y==="piso"?[Jt,he,0]:[...Ar(y==="m1"?Ti:Er,Jt,he),.746];$n.push(be(Pe,We,Ke,Math.atan2(-Pe,We+4.35)*.75+Fs(-.45,.45)))}}let Us=y=>y.forEach(w=>$n.push(be(...w)));wn("piso",5,-.62,.72,-.7,1),wn("m1",2,0,.38,-.9,.9),wn("m2",2,-.38,.1,-.9,.9),Us([[-.42,1.18,.182,.3],[.42,1.12,.182,-.2],[-2.65,1.05,.55,.9]]),wn("piso",7,-.7,.75,-1.35,1),wn("m1",3,-.38,.38,-.92,.92),wn("m2",3,-.38,.38,-.92,.92),Us([[-2.65,.5,.55,1.1],[1.1,2.17,1.815,.05],[1.3,2.17,1.815,-.25],[.6,1.62,.182,-.4]]),wn("piso",14,-.75,.8,-1.7,1),wn("m1",4,-.38,.38,-.92,.92),wn("m2",4,-.38,.38,-.92,.92),Us([[-2.65,-.15,.55,1.2],[-.64,1.62,.182,.4],[1.5,2.17,1.815,-.5],[1.77,2.17,.535,-.4],[1.61,2.17,.935,-.1],[1.35,2.17,1.375,0],[-2.65,-.7,.55,1.2]]),wn("piso",34,-1.6,1.75,-1.9,1),wn("piso",26,-2.35,2.2,-2.1,1.5);let ds=[[1.4,2.02,.293],[-.96,-.56,.893],[1.45,2.02,1.193],[1.33,2.02,1.793],[1.5,2.02,.593],[1.55,2.02,1.493]];for(let y of[2.53,2.665])for(let w of[1.193,.893,1.493,.593,1.793,.293])for(let F=-.86,V=0;F<1.98;F+=.149,V++)ds.some(tt=>tt[2]===w&&F>tt[0]-.05&&F<tt[1]+.05)||$n.push(be(y,F,w,-1.25+(V*37%9-4)*.06));wn("piso",90,-2.4,2.35,-2.5,1.9);let wo=[[-.61,1.3,.182,.35],[.73,1.3,.182,-.4],[1.81,2.23,1.815,-.4],[-1.05,.95,0,.4],[2.58,-.3,2.093,-1.1],[-1.05,-1.9,0,.4],[.95,-1.75,0,-.35],[1.35,1.75,0,-.2],[-1.6,1.2,0,.5],[2.05,.4,0,-.8],[-2.2,.1,0,.9],[2.05,-.75,0,-.8],[-2.2,-1.05,0,.9],[1.7,-1.75,0,-.6],[-1.7,-1.9,0,.6]].map(y=>be(...y)),Cr="illumi.taller.sitios",Ci=!1;function tc(){try{let y=JSON.parse(localStorage.getItem(Cr))||{};for(let w in y){let F=y[w];(!Array.isArray(F)||F.length!==8||!F.every(Number.isFinite)||Math.abs(F[0])>3||F[1]<0||F[1]>3.2||Math.abs(F[2])>3.2)&&delete y[w]}return y}catch{return{}}}function fs(){Ci=!1;let y={},w=F=>Math.round(F*1e4)/1e4;for(let F of ut)if(!F.seVa){let V=F.b.position,tt=F.b.quaternion;y[F.id]=[w(V.x),w(V.y),w(V.z),w(tt.x),w(tt.y),w(tt.z),w(tt.w),(F.terminado?1:0)+(F.b.sleepState===ee.SLEEPING?0:2)]}try{localStorage.setItem(Cr,JSON.stringify(y))}catch{}}function Ao(y,w){for(let F of Vt.values()){let V=F.b.position;if(Math.hypot(V.x-y.p.x,V.y-pn*F.h-y.p.y,V.z-y.p.z)<(w+F.h)*.43)return!1}return!0}function Bs(y,w=new Set([y])){for(let F of ut)!w.has(F)&&F.b.position.y-y.b.position.y>y.h*.35&&F.b.position.distanceTo(y.b.position)<(F.h+y.h)*.56&&(w.add(F),Bs(F,w));return w}let E=[],G=null;function st(y){$();let w=Bs(y);for(let F of ut)!w.has(F)&&F.b.sleepState===ee.SLEEPING?(F.b.type=ee.KINEMATIC,E.push(F)):F!==y&&w.has(F)&&F.b.wakeUp()}function $(){for(let y of E)y.b.type=ee.DYNAMIC,y.b.velocity.setZero(),y.b.angularVelocity.setZero();E=[],G=null}let K=new Map,Ct=new Map;function qt(y){if(y==null)return[];if(!Ct.has(y)){let w=Ns[y].p;Ct.set(y,$n.filter(F=>F.p.distanceTo(w)<.95).sort((F,V)=>F.p.distanceTo(w)-V.p.distanceTo(w)))}return Ct.get(y)}function Pt({grandes:y,hechos:w,viejo:F},V){let tt=tc(),vt=new Map,At=new Set,Gt=(kt,jt)=>{for(let we of kt)if(!At.has(we))return At.add(we),we;return null},Jt=0,he=0,Pe=new Map;for(let kt of y){let jt=kt.terminado?he++:Jt++,we=(kt.terminado?Ds:Ns)[jt];we&&(kt.terminado||Pe.set(kt.id,jt),vt.set(kt.id,{...kt,tam:"g",h:kt.terminado?.42:ou.g,s:we,otros:kt.terminado?Ds:Ns}))}let We=0;for(let kt of w){let jt=ou[kt.tam]*(.96+kt.id.charCodeAt(kt.id.length-1)%9/100),we=qt(Pe.get(kt.proyecto)),hi=kt.tam==="p"?Gt(we)||Gt($n):Gt(wo);if(!hi){let gs=$n[$n.length-1-We%100];hi={p:gs.p.clone().setY(.13*(1+Math.floor(We/100))),r:gs.r},We++}vt.set(kt.id,{...kt,h:jt,s:hi,otros:kt.tam==="p"?[...we,...$n]:wo})}for(let[kt,jt]of Vt)!vt.has(kt)&&!jt.seVa&&Qt(jt);let Ke=[];for(let[kt,jt]of vt){let we=Vt.get(kt),hi=we&&(we.tam!==jt.tam||!!we.terminado!=!!jt.terminado);hi&&(Qt(we),we=null),we||(we={id:kt,tam:jt.tam,h:jt.h,b:ae(jt.tam,jt.h),crece:1},jt.tam==="g"&&(we.ojos=ci()),Ke.push({d:we,q:jt,cambia:hi})),we.kanji=jt.kanji||0,we.nombre=jt.nombre,we.titulo=jt.titulo,we.terminado=jt.terminado,we.ideal=jt.s,we.ojos&&un?.d!==we&&Ie(we.ojos,jt.trazos||[])}let In=kt=>{ot.addBody(kt.b),Vt.set(kt.id,kt)};for(let kt of Ke){let jt=!kt.cambia&&tt[kt.d.id];!jt||!!(jt[7]&1)!=!!kt.d.terminado||(kt.listo=!0,kt.d.casa=kt.q.s.p,kt.d.vuelta=kt.q.s.r,In(kt.d),ie(kt.d),kt.d.b.position.set(jt[0],jt[1],jt[2]),kt.d.b.quaternion.set(jt[3],jt[4],jt[5],jt[6]),kt.d.b.quaternion.normalize(),jt[7]&2&&kt.d.b.wakeUp())}for(let{d:kt,q:jt,cambia:we,listo:hi}of Ke){if(hi)continue;let gs=Ao(jt.s,kt.h)?jt.s:jt.otros.find(dc=>Ao(dc,kt.h))||jt.s;kt.casa=gs.p,kt.vuelta=gs.r,In(kt),ie(kt),(kt.id===V||we)&&!hs&&(kt.b.position.y+=.55,kt.crece=we?1:.02,kt.b.wakeUp(),kt.b.angularVelocity.set(Math.random()*5-2.5,0,Math.random()*5-2.5))}un?.d!==De&&Ie(De.ojos,F||[]),ut=[...Vt.values()];for(let[kt,jt]of K)(!Vt.has(kt)||Vt.get(kt).terminado)&&(jt.remove(),K.delete(kt));for(let kt of ut)if(kt.tam==="g"&&!kt.terminado){let jt=K.get(kt.id);jt||(jt=document.createElement("button"),jt.type="button",jt.append(document.createElement("span")),jt.onclick=()=>uc(Vt.get(kt.id)),a.append(jt),K.set(kt.id,jt)),jt.firstChild.textContent=kt.nombre}pe(),Rn(!0),rc||(rc=!0,Os.empezar()),No(),Ke.length&&(Ci=!0),He(),Vt.has(V)&&!p&&Zt(Vt.get(V))}let Dt=null;function Zt(y){if(y.tam==="g")return;let w=Math.atan2(y.casa.x-cs.x,cs.z-y.casa.z),F=Math.atan(Math.tan(u.fov*Math.PI/360)*u.aspect);M.tx=Math.abs(w)>F*.72?Ei((w-Math.sign(w)*F*.25)/ac,-1,1):0,M.ty=0,Dt?.b.remove();let V=document.createElement("span");V.className="recien",V.textContent=y.titulo,a.append(V),Dt={d:y,b:V},setTimeout(()=>{Dt?.b===V&&(Dt=null),V.remove()},5e3)}function Qt(y){for(let w of Bs(y))w!==y&&w.b.wakeUp();if(E.length&&$(),ot.removeBody(y.b),Vt.delete(y.id),ut=ut.filter(w=>w!==y),y.ojos)for(let w of y.ojos.ojos)c.remove(w.disco),w.t.dispose()}function pe(){for(let w of rt.values())w.lista=[];let y=new Map;for(let w of ut){let F=w.tam+w.kanji;y.set(F,(y.get(F)||0)+1)}for(let[w,F]of y)nt(w[0],+w.slice(1),F).lista=[];for(let w of ut)w.g=rt.get(w.tam+w.kanji),w.n=w.g.lista.push(w)-1;for(let w of rt.values())w.malla.count=w.eco.count=w.lista.length;(!U||U.instanceMatrix.count<ut.length)&&(U&&c.remove(U),U=new vi(it,new ii({map:Rt,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),Math.max(40,ut.length*2)),U.frustumCulled=!1,U.renderOrder=1,c.add(U)),U.count=ut.length}let Xt=new ve,oe=new W,Ue=new nn,Ce=new W,Re=new nn,Ge=new C,Ht=new C,mn={hit:null};function ye(y,w,F){Ge.set(y,w,F),Ht.set(y,w-3.2,F);let V=0,tt=1/0;return ot.raycastAll(Ge,Ht,{skipBackfaces:!0},vt=>{vt.body===gt&&vt.distance<tt&&(tt=vt.distance,V=vt.hitPointWorld.y)}),V}function Rn(y){ut.forEach((w,F)=>{if(!y&&w.b.sleepState===ee.SLEEPING&&w.puesto&&w.crece===1)return;w.puesto=w.b.sleepState===ee.SLEEPING;let V=w.h*w.crece;oe.copy(w.b.position),Ue.copy(w.b.quaternion),Xt.compose(oe,Ue,Ce.setScalar(V)),w.g.malla.setMatrixAt(w.n,Xt),w.g.malla.instanceMatrix.needsUpdate=!0;let tt=ft(oe);w.g.at.rr.setXYZW(w.n,tt[0],tt[1],tt[2],tt[3]),w.g.at.gg.setXYZW(w.n,tt[4],tt[5],tt[6],tt[7]),w.g.at.bb.setXYZW(w.n,tt[8],tt[9],tt[10],tt[11]),w.g.at.rr.needsUpdate=w.g.at.gg.needsUpdate=w.g.at.bb.needsUpdate=!0;let vt=ye(oe.x,oe.y,oe.z),At=Math.max(0,oe.y-pn*w.h-vt),Gt=w.h*w.crece*(.82+At*1.4)*Math.max(0,1-At*1.6);U.setMatrixAt(F,Xt.compose(oe.setY(vt+.003),Re,Ce.set(Gt,1,Gt))),w.ojos&&ge(w.ojos,w.b.position,w.b.quaternion,V)}),U&&(U.instanceMatrix.needsUpdate=!0),Mt.conSol.value&&en()}function en(){l.setRenderTarget(_t),l.clear(),l.render(St,at),l.setRenderTarget(null)}let ps=new Ve(It.g,new ii({side:sn}));ps.updateMatrixWorld();let Gn=wM.map(y=>{let w=(At,Gt)=>(d.set(new W(y.x+At,y.y+Gt-pn,3),new W(0,0,-1)),d.intersectObject(ps)[0]?.point.clone()||new W(y.x+At,y.y+Gt-pn,.4)),F=y.r*.9,V=w(-F,-F/2),tt=w(F,-F/2).sub(V).cross(w(0,F).sub(V)).normalize();return{p:w(0,0).addScaledVector(tt,.006),q:new nn().setFromUnitVectors(new W(0,0,1),tt),r:y.r}});function ci(){return{trazos:[],ojos:Gn.map(y=>{let w=document.createElement("canvas");w.width=w.height=192;let F=new cr(w);F.colorSpace=An;let V=new Ve(new Kr(y.r,36),new ii({map:F,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));return V.renderOrder=2,V.visible=!1,c.add(V),{hoja:w,t:F,disco:V}})}}function ge(y,w,F,V){y.ojos.forEach((tt,vt)=>{tt.disco.position.copy(Gn[vt].p).multiplyScalar(V).applyQuaternion(F).add(w),tt.disco.quaternion.copy(F).multiply(Gn[vt].q),tt.disco.scale.setScalar(V),tt.disco.updateMatrixWorld()})}let De={id:"daruma",tam:"g",h:bn.h,ojos:ci(),b:{position:bn.p.clone().setY(bn.p.y+pn*bn.h),quaternion:new nn},vuelta:0,fijo:!0};ge(De.ojos,De.b.position,De.b.quaternion,bn.h);function cn(y,w,F=1){let{hoja:V,t:tt,disco:vt}=y.ojos[w],At=V.getContext("2d"),Gt=y.trazos.filter(Jt=>Jt.ojo===w);At.setTransform(1,0,0,1,0,0),At.clearRect(0,0,192,192),At.translate(96,96),At.scale(96,96),At.save(),At.beginPath(),At.arc(0,0,Jf+.02,0,7),At.clip(),At.fillStyle=At.strokeStyle=SM,At.lineCap=At.lineJoin="round",Gt.forEach((Jt,he)=>{let Pe=he===Gt.length-1?F:1;if(At.beginPath(),Jt.puntos.length<2){for(let We=0;We<=48;We++){let Ke=We/48*Math.PI*2,In=Pe*(Jf-.03+.013*Math.sin(Ke*3+1)+.009*Math.sin(Ke*7));At.lineTo(Math.cos(Ke)*In,Math.sin(Ke)*In)}At.fill()}else At.lineWidth=.36,Jt.puntos.forEach(([We,Ke])=>At.lineTo(We/100,Ke/100)),At.stroke()}),At.restore(),tt.needsUpdate=!0,vt.visible=Gt.length>0,He()}function Ie(y,w){JSON.stringify(w)!==JSON.stringify(y.trazos)&&(y.trazos=structuredClone(w),y.ojos.forEach((F,V)=>cn(y,V)))}function Xe(y,w){if(hs)return cn(y,w);let F=performance.now(),V=()=>{let tt=Math.min(1,(performance.now()-F)/450);cn(y,w,.15+.85*(1-(1-tt)**3)),tt<1&&requestAnimationFrame(V)};V()}let hn=new Map,Rr=new Ui(new Uint8Array([214,198,158,255]),1,1);Rr.needsUpdate=!0;let ep=[...Ne.afiches.map((y,w)=>({...y,n:w})),{n:24,f:"p_atkins.jpg",w:.5,z:2.88,y:1.35,muro:1},{n:25,f:"q_senal.jpg",w:.6,z:2.86,y:.55,muro:1},{n:26,f:"q_ventana.jpg",w:.5,z:2.88,y:-.25,muro:1}],ec=(y,w=1)=>{let F=J("papel",z,{},{MAPA:1});return F.uniforms={...fe.papel.mat.uniforms,mapa:{value:y},tinte:{value:new W(w,w,w)}},F},np=ec(Rr),ip=ec(Y,.012),sp=new ii({map:Rt,transparent:!0,depthWrite:!1,opacity:.5});async function rp(y){for(let w of ep){let F=y.get(w.n),V=F?.vacio?"vacio":F?.src||w.f,tt=hn.get(w.n);if(tt?.clave===V)continue;if(tt){c.remove(tt.grupo);for(let At of tt.grupo.children)At.geometry.dispose();tt.t?.dispose()}let vt={clave:V,grupo:new Xn,a:w,cuando:F?.src?F.cuando||"0":""};if(hn.set(w.n,vt),V==="vacio"){vt.w=w.w,vt.h=w.w*1.3,cu(),He();continue}h.loadAsync(F?.src||new URL("afiches/"+w.f,import.meta.url).href).then(At=>{if(hn.get(w.n)!==vt)return At.dispose();let Gt=At.image.naturalHeight/At.image.naturalWidth,Jt=w.w*w.w*(F?1.35:Gt),he=F?Math.sqrt(Jt/Gt):w.w,Pe=he*Gt,We=w.marco&&!F;vt.t=At,At.anisotropy=4,vt.w=he,vt.h=Pe,vt.grueso=We?.026:op;let Ke=(kt,jt,we,hi,gs,dc=0)=>{let Do=new Ve(kt,jt);return Do.position.set(we,hi,gs),Do.rotation.z=dc,vt.grupo.add(Do),Do},In=Ke(new Tn(he*1.16,Pe*1.12),sp,.012,-.018,.001);if(In.renderOrder=0,We&&Ke(new Bi(he+.05,Pe+.05,.02),ip,0,0,.012),Ke(new Tn(he,Pe),ec(At),0,0,We?.0235:.0025),!We)for(let[kt,jt]of[[-1,1],[1,1],[-1,-1],[1,-1]])(jt>0||(w.n*7+kt)%5>1)&&Ke(new Tn(.056,.02),np,kt*(he/2-.012),jt*(Pe/2-.008),.0037,-kt*jt*(.55+w.n*13%7*.08));cu(),c.add(vt.grupo),He()}).catch(()=>{})}}let op=.005;function cu(){let y=[];for(let w of[...hn.values()].filter(F=>F.w).sort((F,V)=>(F.cuando?1:0)-(V.cuando?1:0)||(F.cuando<V.cuando?-1:F.cuando>V.cuando?1:0)||(V.a.y||0)*!V.a.muro-(F.a.y||0)*!F.a.muro||F.a.n-V.a.n)){let F=w.a,V=Math.abs(Math.sin(F.r||0)),tt=Math.cos(F.r||0),vt=(w.w*tt+w.h*V)/2+.03,At=(w.h*tt+w.w*V)/2+.03,Gt=F.muro?F.y:F.x,Jt=0;if(w.clave!=="vacio"){for(let he of y)!he.muro==!F.muro&&Math.abs(he.x-Gt)<he.an+vt&&Math.abs(he.z-F.z)<he.al+At&&(Jt=Math.max(Jt,he.sale+he.grueso));y.push({muro:F.muro,x:Gt,z:F.z,an:vt,al:At,sale:Jt,grueso:w.grueso})}ap(w,Jt)}}function ap(y,w){let F=y.a,V=.004+w;y.p=F.muro?Ln(Ai-V,F.y,F.z):Ln(F.x,su-V,F.z),y.q=new nn().setFromEuler(new Yn(0,F.muro?-Math.PI/2:0,-(F.r||0),"YXZ")),y.grupo.position.copy(y.p),y.grupo.quaternion.copy(y.q)}let lp={cielo:[.4089,.5839,.4384],sol:[.6534,.7216,.5954],luces:[.1817,3.146,1.1823]},hu=2.4,uu=[null,null,null],du=await h.loadAsync(Wi+"afuera-m.webp");du.anisotropy=4;let fu=()=>Ei((.62-Ot.cielo[0])/.5,0,1);async function pu(){let y=fu();await Promise.all(uu.map(async(w,F)=>{let[V,tt,vt]=await Promise.all([h.loadAsync(`${Wi}afuera-cielo${F}.webp`),re()?h.loadAsync(`${Wi}afuera-sol${F}.webp`):null,y>0?h.loadAsync(`${Wi}afuera-luces${F}.webp`):null]),At=ln(V.image.width,V.image.height,{generateMipmaps:!0,minFilter:ri,anisotropy:4}),Gt=(Jt,he)=>Jt.map(Pe=>Pe*lp[he][F]);Te(At,[[V,Gt(Ot.cielo.map(Jt=>Jt*.58),"cielo")],tt&&[tt,Gt(Ot.sol,"sol").map(Jt=>Jt*2.1)],vt&&[vt,Gt([.85*y,.85*y,.85*y],"luces")]].map(Jt=>Jt||void 0),hu);for(let Jt of[V,tt,vt])Jt?.dispose();w?.dispose(),uu[F]=At,Pr.material.uniforms["f"+F].value=At.texture}))}let Ir=[33.5,5].map(y=>y*Math.PI/180),nc=new W(-Math.sin(Ir[0])*Math.cos(Ir[1]),Math.sin(Ir[1]),-Math.cos(Ir[0])*Math.cos(Ir[1])),mu=new W().crossVectors(nc,new W(0,1,0)).normalize(),cp=new W().crossVectors(mu,nc),Pr=new Ve(new Tn(14,9),new je({uniforms:{color:Mt.color,f0:{value:j},f1:{value:j},f2:{value:j},m:{value:du},ojo:{value:cs},fr:{value:nc},de:{value:mu},ar:{value:cp},alto:{value:new W},bajo:{value:new W},n:{value:0},lam:{value:new W}},vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; gl_Position = projectionMatrix * viewMatrix * p; }",fragmentShader:`varying vec3 w; uniform sampler2D f0, f1, f2, m; uniform vec3 ojo, fr, de, ar, alto, bajo, lam; uniform float n; ${bo}
      float az(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
      float ru(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(az(i), az(i + vec2(1, 0)), f.x), mix(az(i + vec2(0, 1)), az(i + vec2(1, 1)), f.x), f.y); }
      float nube(vec2 p){ return ru(p) * .5 + ru(p * 2.1 + 3.) * .27 + ru(p * 4.3 + 7.) * .15 + ru(p * 9. + 1.) * .08; }
      vec2 en(vec3 d, float D){ vec3 q = cameraPosition - ojo, p = q + d * ((D - dot(q, fr)) / dot(d, fr)); return .5 + .5 * vec2(dot(p, de), dot(p, ar)) / (D * vec2(.36397, .42463)); }
      vec3 l(sampler2D t, vec2 u){ return pow(texture2D(t, u).rgb, vec3(2.2)) * ${hu.toFixed(1)}; }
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
      }`}));Pr.position.copy(Ln(-3.1,.5,2.4)),Pr.rotation.y=Math.PI/2,c.add(Pr);let gu=new Xn,ic=new je({uniforms:{color:Mt.color,cie:{value:new W},lam:{value:new W}},vertexShader:"varying vec3 n; void main(){ n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n; uniform vec3 cie, lam; ${bo} void main(){ gl_FragColor = vec4(tono(.0015 + cie * (abs(n.z) > .5 ? .014 : .003) + lam * vec3(.0025, .0017, .001)), 1.); }`}),xu=(y,w,F,V)=>{let tt=new Ve(new Bi(.058,V,F),ic);tt.position.copy(Ln(-2.78,y,w)),gu.add(tt)};for(let y=0;y<6;y++)xu(-2.6+4.15*y/5,1.825,.04,2.55);for(let y of[.565,1.75,3.085])xu(-.525,y,4.15,.04);c.add(gu);function vu(){L.kSol.value.set(...AM.map((Jt,he)=>Jt*Ot.sol[he])),L.kLam.value.set(...Ot.lampara);let y=Pr.material.uniforms,w=fu(),F=Ot.sol[0],V=Ei(1.15-Math.abs(Ot.cielo[0]-.8)*1.9,0,1)*(F>.02?1:.3),[tt,vt,At]=Ot.cielo,Gt=1-.55*w;y.alto.value.set(Gt*tt*(.13+.12*V),Gt*vt*(.31+.02*V),Gt*At*.74),y.bajo.value.set(tt*(.6+.7*V)+w*.05,vt*(.86-.02*V)+w*.034,At*(1.08-.62*V)+w*.032),y.n.value=w,y.lam.value.set(...Ot.lampara),ic.uniforms.cie.value.set(...Ot.cielo),ic.uniforms.lam.value.set(...Ot.lampara)}vu(),await pu();let _u=9,Eo=Tf({n:_u,TONO:bo,SOMBRA:lu,uniformes:L,mancha:Rt});c.add(Eo.todo),St.add(Eo.eco);let hp=[...Tr.piso.filter(y=>y[2]!==.3||y[0]<0).map(([y,w,F])=>[y,-w,F]),...[Ps,Ls].flatMap(([y,w,F])=>[-1,1].map(V=>[y-Math.sin(F)*V*.82,-(w+V*.82),.37,.04])),[.08,-1.632,.81,.57],[1.47,-2.25,.55,.2],[Ai-.2,-.535,.2,1.5]],up=[...[-.85,-.3,.2,.75,1.3].map(y=>[-2.64,y,.55]),...[[Ps,.38,-.55],[Ps,.36,.55],[Ps,.1,-.2],[Ls,-.36,.1],[Ls,-.1,.42],[Ls,-.36,-.72]].map(([y,w,F])=>{let[V,tt]=Ar(y,w,F);return[V,-tt,.745]}),[-.62,-1.2,.182],[.66,-1.2,.182],[.62,1.05,.491],[1.3,-2.17,1.815],[0,bn.p.z,bn.p.y+bn.h]],yu=(y,w)=>{let F=null;return ot.raycastAll(Ge.copy(y),Ht.copy(w),{},V=>{V.body===gt&&(!F||V.distance<F.distance)&&(F={distance:V.distance,y:V.hitPointWorld.y})}),F},qi=new Map;function dp(y,w,F){if(!Vt.has(y.id)||gn===y)return;let V=y.b;qi.has(y)||qi.set(y,{p:V.position.clone(),q:V.quaternion.clone(),t:0}),qi.get(y).t=0,V.wakeUp(),V.angularVelocity.x+=F*6,V.angularVelocity.z-=w*6,V.velocity.x+=w*.1,V.velocity.z+=F*.1}function fp(y){for(let[w,F]of qi){if(!Vt.has(w.id)||gn===w||w.b.position.distanceTo(F.p)>.3){qi.delete(w);continue}if(F.t+=y,F.t<1.5)continue;let V=Math.min(1,(F.t-1.5)/.8),tt=w.b.position;tt.x+=(F.p.x-tt.x)*V*.2,tt.z+=(F.p.z-tt.z)*V*.2,w.b.quaternion.slerp(F.q,V*.2,w.b.quaternion),V===1&&(tt.copy(F.p),w.b.quaternion.copy(F.q),w.b.velocity.setZero(),w.b.angularVelocity.setZero(),w.b.sleep(),w.puesto=!1,qi.delete(w),Rn(!1))}}let pp=new W,mp=new W,Os=Cf(Eo,{ocupado:hp,perchas:up,camara:u,toque:dp,solo:()=>ms>150,darumas:()=>ut.map(y=>({d:y,x:y.b.position.x,y:y.b.position.y-pn*y.h,z:y.b.position.z,h:y.h,v:y.b.sleepState===ee.SLEEPING||qi.has(y)?0:y.b.velocity.length()})),alto:(y,w,F)=>yu(pp.set(y,w,F),mp.set(y,-.2,F))?.y??0,pasa:(y,w)=>!yu(y,w)},ft,{n:_u,quieto:hs}),sc=0,rc=!1;async function Mu(){if(!(Date.now()-ne<15*6e4)){ne=Date.now(),Ot=tp(new Date),Mt.conSol.value=re()?1:0,vu();for(let y of Object.keys(fe))await A(y).catch(()=>{});for(let y of hn.values())for(let w of y.grupo.children)w.material.uniforms?.base&&(w.material.uniforms.base=fe.papel.mat.uniforms.base,w.material.uniforms.sol=fe.papel.mat.uniforms.sol);await pu().catch(()=>{}),await Kt().catch(()=>{}),Rn(!0),rc&&Os.volverALuz(),He()}}document.addEventListener("visibilitychange",()=>{!document.hidden&&g&&Mu()}),r.append(o,a);let oc=2,Lr=[],Hn=0,To=0,ac=.4,Su=.05;function Co(){_=r.clientWidth||1,m=r.clientHeight||1,l.setPixelRatio(Math.min(devicePixelRatio,oc)),l.setSize(_,m,!1),u.aspect=_/m;let y=_<m?62:Math.min(58,2*Math.atan(Math.tan(31*Math.PI/180)/u.aspect)*180/Math.PI+4);u.fov=y,u.updateProjectionMatrix();let w=Math.atan(Math.tan(y*Math.PI/360)*u.aspect),F=y*Math.PI/360;ac=Math.max(.04,41.3*Math.PI/180-w),Su=Math.max(.01,34.4*Math.PI/180-F),He()}function gp(y){Hn&&y-Hn<400&&Lr.push(y-Hn),!(Lr.length<50)&&(Lr.reduce((w,F)=>w+F)/Lr.length>26&&oc>1&&(oc-=.5,Co()),Lr=[])}let Ro=new W,ze=new W,bu=MM.clone().sub(cs),xp=Math.atan2(bu.y,-bu.z);function vp(){if(p)p.camino.getPoint(ru(p.t),u.position),Ro.lerpVectors(p.desde,p.hasta,ru(Math.min(1,p.t*1.25)));else{let y=M.x*ac,w=xp-M.y*Su;u.position.set(cs.x+M.x*.2,cs.y+M.y*.06,cs.z),Ro.set(Math.sin(y)*Math.cos(w),Math.sin(w),-Math.cos(y)*Math.cos(w)).multiplyScalar(4).add(u.position)}u.lookAt(Ro),u.updateMatrixWorld()}function _p(){for(let[y,w]of K){let F=Vt.get(y);if(!F)continue;ze.copy(F.b.position),ze.y+=(1.02-pn)*F.h,ze.project(u);let V=w.offsetWidth/2,tt=Math.abs(ze.x)>1.25||ze.z>1,vt=Ei((ze.x+1)/2*_,V+10,_-V-10);w.style.visibility=tt?"hidden":"",w.style.transform=`translate(${vt-V}px,${(1-ze.y)/2*m-w.offsetHeight-5}px)`}}function yp(){if(!Dt)return;let{d:y,b:w}=Dt;ze.copy(y.b.position),ze.y+=(1.05-pn)*y.h,ze.project(u);let F=w.offsetWidth/2,V=Ei((ze.x+1)/2*_,F+10,_-F-10);w.style.transform=`translate(${V-F}px,${(1-ze.y)/2*m-w.offsetHeight-6}px)`}let lc=1/120,cc=!1,Io=!1,ms=0,hc=16;function wu(y){if(f=0,!g)return;if(Io&&!Je&&!p&&Hn&&y-Hn<(hc>21||ms>60?30:12))return He();Io&&ms<60&&Hn&&y-Hn<200&&(hc+=(y-Hn-hc)*.03),(Je||p)&&(ms=0);let w=Math.min(.05,(y-(Hn||y-16))/1e3);Io||gp(y),Hn=y;let F=1-Math.exp(-w*9);M.x+=(M.tx-M.x)*F,M.y+=(M.ty-M.y)*F;let V=Math.abs(M.tx-M.x)+Math.abs(M.ty-M.y)>8e-4||!!Je,tt=p&&p.t<1&&p;tt&&(tt.t=hs?1:Math.min(1,tt.t+w/tt.dura),V=!0);let vt=gn||ut.some(Gt=>Gt.b.sleepState!==ee.SLEEPING||Gt.crece!==1||Gt.seVa);if(vt){for(To=Math.min(To+w,.034);To>=lc;)gn&&Ap(),ot.step(lc),To-=lc;for(let Gt of[...ut])Gt.seVa?(Gt.seVa.t+=w/1.3,Gt.crece=Math.max(.001,1-ru(Math.min(1,Gt.seVa.t))),Gt.seVa.t>=1&&(Qt(Gt),pe(),Rn(!0),Gt.seVa.fin())):Gt.crece<1&&(Gt.crece=Math.min(1,Gt.crece+w*3.4)),(Gt.b.position.y<-1||Math.abs(Gt.b.position.x)>3.2)&&ie(Gt);G&&(G.b.sleepState===ee.SLEEPING||!Vt.has(G.id)||y-G.cuando>5e3)&&$(),Rn(!1),V=!0,Ci=!0}else Ci&&(fs(),No());let At=Os.paso(sc?Math.min(.05,(y-sc)/1e3):.016);sc=y,At&&(ms+=w,Mt.conSol.value&&!vt&&en()),qi.size&&(fp(w),V=!0),Io=At&&!V,V||=At,vp(),_p(),yp(),l.render(c,u),tt&&tt.t===1&&tt.fin?.(),V?He():Hn=0}function He(){f||=requestAnimationFrame(wu)}function Mp(y,w,F,V){r.classList.add("yendo"),p={t:0,dura:F,desde:Ro.clone(),hasta:w,fin:V,camino:new Ki([u.position.clone(),...y])},He()}function uc(y){if(p||!y)return;y.fijo||ie(y);let w=new W().copy(y.b.position);w.y+=(.52-pn)*y.h;let F=Math.tan(u.fov/2*Math.PI/180),V=Math.max(y.h*.86/F,y.h*.62/(F*Math.min(1,u.aspect))),tt=new W(Math.sin(y.vuelta),0,Math.cos(y.vuelta)),vt=cs.clone().sub(w).setY(0).normalize(),At=tt.multiplyScalar(.55).add(vt).normalize(),Gt=w.clone().addScaledVector(At,V);Gt.y+=y.h*.16;let Jt=u.position.clone().lerp(Gt,.55);Jt.y+=.12,w.y-=y.h*.1,Mp([Jt,Gt],w,1.4,()=>{v=y,r.classList.add("cerca"),n(y.id)})}function Au(){if(!p)return;v&&(v=null,r.classList.remove("cerca"),n(null));let y=p;p={t:0,dura:1.1,desde:y.hasta,hasta:y.desde,camino:new Ki([...y.camino.points].reverse()),fin:()=>{p=null,r.classList.remove("yendo"),He()}},He()}let Eu=new ce,Nn=new W,Je=null,un=null,gn=null;function Nr(y){let w=o.getBoundingClientRect();Eu.set((y.clientX-w.left)/w.width*2-1,1-(y.clientY-w.top)/w.height*2),d.setFromCamera(Eu,u)}let xn=d.ray;function Po(){Ge.copy(xn.origin),Ht.copy(xn.origin).vadd(new C(xn.direction.x*9,xn.direction.y*9,xn.direction.z*9),Ht);let y=null;return ot.raycastAll(Ge,Ht,{skipBackfaces:!0},w=>{w.body===gt&&(!y||w.distance<y.d)&&(y={d:w.distance,p:w.hitPointWorld.clone(),n:w.hitNormalWorld.clone()})}),y}function Lo(y=!0){let w=null,F=1/0,V=Po()?.d??99;for(let tt of[...ut,De]){ze.copy(tt.b.position),ze.y+=(.53-pn)*tt.h;let vt=ze.distanceTo(xn.origin),At=xn.distanceToPoint(ze)-tt.h*.47,Gt=y&&!tt.fijo?vt*.012:0;if(At>Gt||vt>V+tt.h*(tt.fijo?1:.9))continue;let Jt=vt+Math.max(0,At)*20;Jt<F&&(F=Jt,w=tt)}return w}function Sp(){let y=null,w=1/0,F=Po()?.d??99,V=Lo(!1),tt=V?V.b.position.distanceTo(xn.origin):99;for(let vt of Os.grupo){let At=vt.c.distanceTo(xn.origin),Gt=xn.distanceToPoint(vt.c)-vt.R*1.3;Gt>At*.012||At>F+.15||At>tt||At+Gt*20<w&&(w=At+Gt*20,y=vt)}return y}function bp(){let y=null,w=1/0;for(let[F,V]of hn){if(!V.p)continue;let tt=ze.set(0,0,1).applyQuaternion(V.q),vt=V.p.clone().sub(xn.origin).dot(tt)/xn.direction.dot(tt);if(vt<=0||vt>=w)continue;let At=xn.origin.clone().addScaledVector(xn.direction,vt).sub(V.p).applyQuaternion(V.q.clone().invert());Math.abs(At.x)<V.w/2&&Math.abs(At.y)<V.h/2&&(w=vt,y={n:F,vacio:V.clave==="vacio",mio:V.clave!==V.a.f})}return y}function Tu(y,w){Nr(y);for(let F=0;F<2;F++){let V=w.ojos.ojos[F].disco,tt=V.visible;V.visible=!0;let vt=d.intersectObject(V)[0]?.uv;if(V.visible=tt,vt)return{i:F,p:[Math.round((vt.x*2-1)*100),Math.round((1-vt.y*2)*100)]}}return null}function wp(){let y=Po(),w=gn.h;y&&(Nn.set(y.p.x,y.p.y,y.p.z),y.n.y>.6?Nn.y+=w*.3+.06:Nn.addScaledVector(ze.set(y.n.x,y.n.y,y.n.z),w*.5),Nn.x=Ei(Nn.x,-Ai+w*.5,Ai-w*.5),Nn.y=Ei(Nn.y,w*.3,3),Nn.z=Ei(Nn.z,-su+w*.5,2.6))}function Ap(){let y=gn.b,w=Nn.x-y.position.x,F=Nn.z-y.position.z,V=Math.hypot(w,F),tt=Math.min(V,.16)/(V||1),vt=Nn.y,At=!1;for(let Gt of E){let Jt=Gt.b.position,he=(Gt.h+gn.h)*.45,Pe=Jt.y+(1-pn)*Gt.h+gn.h*.3;Jt.y>y.position.y+Gt.h||Pe<Nn.y||Math.min(Math.hypot(Jt.x-y.position.x,Jt.z-y.position.z),Math.hypot(Jt.x-y.position.x-w*tt,Jt.z-y.position.z-F*tt))<he&&(vt=Math.max(vt,Pe),y.position.y<Pe-.04&&(At=!0))}ze.set(At?w*.12:w,vt-y.position.y,At?F*.12:F).multiplyScalar(12).clampLength(0,3.4),y.angularVelocity.x+=(ze.z-y.velocity.z)*.1,y.angularVelocity.z-=(ze.x-y.velocity.x)*.1,y.angularVelocity.scale(.985,y.angularVelocity),y.quaternion.vmult(Wt,Tt),y.angularVelocity.x-=Tt.z*.4,y.angularVelocity.z+=Tt.x*.4,y.velocity.set(ze.x,ze.y,ze.z),y.wakeUp()}function No(){let y=ut.some(w=>Math.hypot(w.b.position.x-w.ideal.p.x,w.b.position.z-w.ideal.p.z)>.06);y!==cc&&(cc=y,i(y))}return o.onpointerdown=y=>{if(Je)return;if(o.setPointerCapture(y.pointerId),v){let F=v.terminado?null:Tu(y,v);F&&(Je={ojo:!0},un={d:v,ojo:F.i,puntos:[F.p]});return}if(p)return;Nr(y);let w=Sp();Je={x:y.clientX,y:y.clientY,gx:M.tx,gy:M.ty,d:w?null:Lo(),duende:w,movido:!1},He()},o.onpointermove=y=>{if(!Je)return;if(un){let V=Tu(y,un.d),tt=un.puntos.at(-1);if(V?.i!==un.ojo||Math.hypot(V.p[0]-tt[0],V.p[1]-tt[1])<7)return;un.puntos.length===1&&un.d.ojos.trazos.push({ojo:un.ojo,puntos:un.puntos}),un.puntos.push(V.p),cn(un.d.ojos,un.ojo);return}let w=y.clientX-Je.x,F=y.clientY-Je.y;if(!(!Je.movido&&Math.hypot(w,F)<8)){if(Je.movido=!0,Je.d&&!Je.d.fijo)gn!==Je.d&&(gn=Je.d,st(gn)),Nr(y),wp(),gn.b.wakeUp();else{let V=Math.min(_,520);M.tx=Ei(Je.gx-w/V*1.5,-1,1),M.ty=Ei(Je.gy+F/V*1.6,-1,1)}He()}},o.onpointerup=o.onpointercancel=y=>{if(!Je)return;let w=Je;if(Je=null,un){let V=un;if(un=null,V.puntos.length===1){if(y.type!=="pointerup")return;V.d.ojos.trazos.push({ojo:V.ojo,puntos:V.puntos}),Xe(V.d.ojos,V.ojo)}e(V.d.id,structuredClone(V.d.ojos.trazos));return}if(gn){let V=gn.b;return Math.hypot(V.velocity.x,V.velocity.z)>1.3?$():(G=gn,G.cuando=performance.now()),gn=null,setTimeout(No,60),setTimeout(()=>{No(),fs()},2500),He()}if(w.movido||y.type!=="pointerup")return;if(w.duende)return ms=0,hs||Os.asustar(w.duende),He();if(w.d){if(w.d.tam==="g")return uc(w.d);E.length&&$();let V=w.d.b;return V.wakeUp(),V.angularVelocity.x+=xn.direction.z*6,V.angularVelocity.z-=xn.direction.x*6+Math.random()*2-1,He(),t({id:w.d.id})}Nr(y);let F=bp();t(F&&{afiche:F})},document.addEventListener("visibilitychange",()=>{document.hidden&&Ci&&fs()}),new ResizeObserver(()=>{g&&r.clientWidth&&Co()}).observe(r),Co(),hs||(M.x=-.6,M.y=.4),{lienzo:o,poner:Pt,afiches:rp,regresar:Au,acercar:y=>uc(y==="daruma"?De:Vt.get(y)),ordenar(){$();for(let y of ut)y.casa=y.ideal.p,y.vuelta=y.ideal.r,ie(y);fs(),Rn(!0),cc=!1,i(!1),He()},borrarUltimo(){if(!v)return;let y=v.ojos,w=y.trazos.pop();w&&(cn(y,w.ojo),e(v.id,structuredClone(y.trazos)))},despedir(y){let w=Vt.get(y);return new Promise(F=>{if(!w||hs)return F();w.b.wakeUp(),w.b.angularVelocity.set(4.5,0,0),setTimeout(()=>{w.seVa={t:0,fin:F},w.b.wakeUp(),He()},900),He()})},brincar(y){let w=Vt.get(y);!w||hs||(w.b.wakeUp(),w.b.velocity.y=1.6,w.b.angularVelocity.set(0,0,1.5),He())},mostrar(y){!y&&Ci&&fs(),g=y,Hn=0,y&&(ms=0,Co(),Mu(),p?.t===1&&Au())},pruebas:{duendes:Os,arte:Eo,cuadro:wu,escena:c,rayo(y,w){return Nr({clientX:y,clientY:w}),[Po()?.d,Lo()?.id,Lo()?.tam]},mundo:ot,lista:()=>ut,giro:M,camara:u,pintor:l,todos:Vt,despertar:He}}}export{LA as montar};
