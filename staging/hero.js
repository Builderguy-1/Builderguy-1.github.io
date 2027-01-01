var yu=0,Nl=1,Mu=2;var _r=1,Su=2,Hs=3,Xi=0,Tn=1,sn=2,Pi=0,Vs=1,Rn=2,Fl=3,Ul=4,qi=5;var Ii=100,wu=101,bu=102,Eu=103,Tu=104,Au=200,ii=201,Ru=202,Cu=203,Ol=204,Li=205,Pu=206,Iu=207,Lu=208,Du=209,Nu=210,Fu=211,Uu=212,Ou=213,Bu=214,xa=0,Ps=1,_a=2,Is=3,ya=4,Ma=5,Sa=6,wa=7,Bl=0,zu=1,ku=2,Xn=0,zl=1,kl=2,Hl=3,Vl=4,Gl=5,Wl=6,Xl=7;var ql=300,Di=301,Yi=302,yr=303,Mr=304,Ls=1e3,Vn=1001,ba=1002,Bt=1003,Ka=1004;var Yl=1005;var Vt=1006,Hu=1007;var Bn=1008;var An=1009,Zl=1010,Kl=1011,Gs=1012,$a=1013,zn=1014,Cn=1015,fn=1016,Ja=1017,ja=1018,ls=1020,$l=35902,Jl=35899,jl=1021,Ql=1022,pn=1023,ui=1026,fi=1027,Ws=1028,Qa=1029,Zi=1030,eo=1031;var to=1033,Sr=33776,wr=33777,br=33778,Er=33779,no=35840,io=35841,so=35842,ro=35843,ao=36196,oo=37492,lo=37496,co=37488,uo=37489,Tr=37490,ho=37491,fo=37808,po=37809,mo=37810,go=37811,vo=37812,xo=37813,_o=37814,yo=37815,Mo=37816,So=37817,wo=37818,bo=37819,Eo=37820,To=37821,Ao=36492,Ro=36494,Co=36495,Po=36283,Io=36284,Ar=36285,Lo=36286;var ir=2300,Ea=2301,ma=2302,Al=2303,Rl=2400,Cl=2401,Pl=2402;var Vu=3200;var ec=0,Gu=1,cn="",Fn="srgb",ns="srgb-linear",sr="linear",kt="srgb";var ga=7680;var Wu=519,Xu=512,qu=513,Yu=514,tc=515,Zu=516,Ku=517,nc=518,ic=519,$u=35044,pi=35048;var sc="300 es",Gn=2e3,rr=2001;function Dd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Nd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nd.Float16Array=Float16Array);function Fd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ds(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){let i=Ds("canvas");return i.style.display="block",i}var Xc={},Ns=null;function rc(...i){let e="THREE."+i.shift();Ns?Ns("log",e,...i):console.log(e,...i)}function ju(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=ju(i);let e="THREE."+i.shift();if(Ns)Ns("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=ju(i);let e="THREE."+i.shift();if(Ns)Ns("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ci(...i){let e=i.join(" ");e in Xc||(Xc[e]=!0,ut(...i))}function Qu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var eh={[xa]:xa,[_a]:Sa,[ya]:ya,[Is]:Ma,[Ps]:Ps,[Sa]:_a,[wa]:wa,[Ma]:Is},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,Ta=180/Math.PI;function Rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function bt(i,e,t){return Math.max(e,Math.min(t,i))}function Ud(i,e){return(i%e+e)%e}function nl(i,e,t){return(1-t)*i+t*e}function Do(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ac(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Od(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Bd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=ac(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var dc=class dc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dc.prototype.isVector2=!0;var tt=dc,di=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],v=r[a+1],p=r[a+2],_=r[a+3];if(h!==_||c!==u||l!==v||d!==p){let m=c*u+l*v+d*p+h*_;m<0&&(u=-u,v=-v,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),C=Math.sin(x);g=Math.sin(g*x)/C,o=Math.sin(o*x)/C,c=c*g+u*o,l=l*g+v*o,d=d*g+p*o,h=h*g+_*o}else{c=c*g+u*o,l=l*g+v*o,d=d*g+p*o,h=h*g+_*o;let x=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=x,l*=x,d*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[a],u=r[a+1],v=r[a+2],p=r[a+3];return e[t]=o*p+d*h+c*v-l*u,e[t+1]=c*p+d*u+l*h-o*v,e[t+2]=l*p+d*v+o*u-c*h,e[t+3]=d*p-o*h-c*u-l*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(r/2),u=c(n/2),v=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*d*h+l*v*p,this._y=l*v*h-u*d*p,this._z=l*d*p+u*v*h,this._w=l*d*h-u*v*p;break;case"YXZ":this._x=u*d*h+l*v*p,this._y=l*v*h-u*d*p,this._z=l*d*p-u*v*h,this._w=l*d*h+u*v*p;break;case"ZXY":this._x=u*d*h-l*v*p,this._y=l*v*h+u*d*p,this._z=l*d*p+u*v*h,this._w=l*d*h-u*v*p;break;case"ZYX":this._x=u*d*h-l*v*p,this._y=l*v*h+u*d*p,this._z=l*d*p-u*v*h,this._w=l*d*h+u*v*p;break;case"YZX":this._x=u*d*h+l*v*p,this._y=l*v*h+u*d*p,this._z=l*d*p-u*v*h,this._w=l*d*h-u*v*p;break;case"XZY":this._x=u*d*h-l*v*p,this._y=l*v*h-u*d*p,this._z=l*d*p+u*v*h,this._w=l*d*h+u*v*p;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){let v=.5/Math.sqrt(u+1);this._w=.25/v,this._x=(d-c)*v,this._y=(r-l)*v,this._z=(a-s)*v}else if(n>o&&n>h){let v=2*Math.sqrt(1+n-o-h);this._w=(d-c)/v,this._x=.25*v,this._y=(s+a)/v,this._z=(r+l)/v}else if(o>h){let v=2*Math.sqrt(1+o-n-h);this._w=(r-l)/v,this._x=(s+a)/v,this._y=.25*v,this._z=(c+d)/v}else{let v=2*Math.sqrt(1+h-n-o);this._w=(a-s)/v,this._x=(r+l)/v,this._y=(c+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fc=class fc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-r*h,this.z=s+c*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return il.copy(this).projectOnVector(e),this.sub(il)}reflect(e){return this.sub(il.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fc.prototype.isVector3=!0;var U=fc,il=new U,qc=new di,pc=class pc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],v=n[5],p=n[8],_=s[0],m=s[3],g=s[6],x=s[1],C=s[4],E=s[7],T=s[2],M=s[5],f=s[8];return r[0]=a*_+o*x+c*T,r[3]=a*m+o*C+c*M,r[6]=a*g+o*E+c*f,r[1]=l*_+d*x+h*T,r[4]=l*m+d*C+h*M,r[7]=l*g+d*E+h*f,r[2]=u*_+v*x+p*T,r[5]=u*m+v*C+p*M,r[8]=u*g+v*E+p*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*r,v=l*r-a*c,p=t*h+n*u+s*v;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(s*l-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(d*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=v*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(sl.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(sl.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pc.prototype.isMatrix3=!0;var ht=pc,sl=new ht,Yc=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zd(){let i={enabled:!0,workingColorSpace:ns,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cn?sr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ns]:{primaries:e,whitePoint:n,transfer:sr,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:Yc,fromXYZ:Zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var Ct=zd();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ms,Aa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ms===void 0&&(ms=Ds("canvas")),ms.width=e.width,ms.height=e.height;let s=ms.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ms}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ds("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kd=0,Fs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rl(s[a].image)):r.push(rl(s[a]))}else r=rl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Aa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}var Hd=0,al=new U,vn=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Vn,s=Vn,r=Vt,a=Bn,o=pn,c=An,l=i.DEFAULT_ANISOTROPY,d=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=Rr(),this.name="",this.source=new Fs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(al).x}get height(){return this.source.getSize(al).y}get depth(){return this.source.getSize(al).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ql)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ls:e.x=e.x-Math.floor(e.x);break;case Vn:e.x=e.x<0?0:1;break;case ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ls:e.y=e.y-Math.floor(e.y);break;case Vn:e.y=e.y<0?0:1;break;case ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=ql;vn.DEFAULT_ANISOTROPY=1;var mc=class mc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=bt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],v=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+v+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(l+1)/2,E=(v+1)/2,T=(g+1)/2,M=(d+u)/4,f=(h+_)/4,b=(p+m)/4;return C>E&&C>T?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=M/n,r=f/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=b/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(h-_)/x,this.z=(u-d)/x,this.w=Math.acos((l+v+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=bt(this.x,e.x,t.x),this.y=bt(this.y,e.y,t.y),this.z=bt(this.z,e.z,t.z),this.w=bt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=bt(this.x,e,t),this.y=bt(this.y,e,t),this.z=bt(this.z,e,t),this.w=bt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(bt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mc.prototype.isVector4=!0;var rt=mc,Ra=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Fs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Us=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Za=class Za{constructor(e,t,n,s,r,a,o,c,l,d,h,u,v,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,h,u,v,p,_,m)}set(e,t,n,s,r,a,o,c,l,d,h,u,v,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=d,g[10]=h,g[14]=u,g[3]=v,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Za().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),a=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,v=a*h,p=o*d,_=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=v+p*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=p+v*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*d,v=c*h,p=l*d,_=l*h;t[0]=u+_*o,t[4]=p*o-v,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=v*o-p,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*d,v=c*h,p=l*d,_=l*h;t[0]=u-_*o,t[4]=-a*h,t[8]=p+v*o,t[1]=v+p*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*d,v=a*h,p=o*d,_=o*h;t[0]=c*d,t[4]=p*l-v,t[8]=u*l+_,t[1]=c*h,t[5]=_*l+u,t[9]=v*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,v=a*l,p=o*c,_=o*l;t[0]=c*d,t[4]=_-u*h,t[8]=p*h+v,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=v*h+p,t[10]=u-_*h}else if(e.order==="XZY"){let u=a*c,v=a*l,p=o*c,_=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+_,t[5]=a*d,t[9]=v*h-p,t[2]=p*h-v,t[6]=o*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Gd)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Ui.crossVectors(n,Dn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Ui.crossVectors(n,Dn)),Ui.normalize(),Vr.crossVectors(Dn,Ui),s[0]=Ui.x,s[4]=Vr.x,s[8]=Dn.x,s[1]=Ui.y,s[5]=Vr.y,s[9]=Dn.y,s[2]=Ui.z,s[6]=Vr.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],v=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],C=n[7],E=n[11],T=n[15],M=s[0],f=s[4],b=s[8],L=s[12],S=s[1],I=s[5],X=s[9],O=s[13],k=s[2],V=s[6],Z=s[10],G=s[14],H=s[3],ne=s[7],ue=s[11],W=s[15];return r[0]=a*M+o*S+c*k+l*H,r[4]=a*f+o*I+c*V+l*ne,r[8]=a*b+o*X+c*Z+l*ue,r[12]=a*L+o*O+c*G+l*W,r[1]=d*M+h*S+u*k+v*H,r[5]=d*f+h*I+u*V+v*ne,r[9]=d*b+h*X+u*Z+v*ue,r[13]=d*L+h*O+u*G+v*W,r[2]=p*M+_*S+m*k+g*H,r[6]=p*f+_*I+m*V+g*ne,r[10]=p*b+_*X+m*Z+g*ue,r[14]=p*L+_*O+m*G+g*W,r[3]=x*M+C*S+E*k+T*H,r[7]=x*f+C*I+E*V+T*ne,r[11]=x*b+C*X+E*Z+T*ue,r[15]=x*L+C*O+E*G+T*W,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],v=e[14],p=e[3],_=e[7],m=e[11],g=e[15],x=c*v-l*u,C=o*v-l*h,E=o*u-c*h,T=a*v-l*d,M=a*u-c*d,f=a*h-o*d;return t*(_*x-m*C+g*E)-n*(p*x-m*T+g*M)+s*(p*C-_*T+g*f)-r*(p*E-_*M+m*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],v=e[11],p=e[12],_=e[13],m=e[14],g=e[15],x=t*o-n*a,C=t*c-s*a,E=t*l-r*a,T=n*c-s*o,M=n*l-r*o,f=s*l-r*c,b=d*_-h*p,L=d*m-u*p,S=d*g-v*p,I=h*m-u*_,X=h*g-v*_,O=u*g-v*m,k=x*O-C*X+E*I+T*S-M*L+f*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(o*O-c*X+l*I)*V,e[1]=(s*X-n*O-r*I)*V,e[2]=(_*f-m*M+g*T)*V,e[3]=(u*M-h*f-v*T)*V,e[4]=(c*S-a*O-l*L)*V,e[5]=(t*O-s*S+r*L)*V,e[6]=(m*E-p*f-g*C)*V,e[7]=(d*f-u*E+v*C)*V,e[8]=(a*X-o*S+l*b)*V,e[9]=(n*S-t*X-r*b)*V,e[10]=(p*M-_*E+g*x)*V,e[11]=(h*E-d*M-v*x)*V,e[12]=(o*L-a*I-c*b)*V,e[13]=(t*I-n*L+s*b)*V,e[14]=(_*C-p*T-m*x)*V,e[15]=(d*T-h*C+u*x)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,h=o+o,u=r*l,v=r*d,p=r*h,_=a*d,m=a*h,g=o*h,x=c*l,C=c*d,E=c*h,T=n.x,M=n.y,f=n.z;return s[0]=(1-(_+g))*T,s[1]=(v+E)*T,s[2]=(p-C)*T,s[3]=0,s[4]=(v-E)*M,s[5]=(1-(u+g))*M,s[6]=(m+x)*M,s[7]=0,s[8]=(p+C)*f,s[9]=(m-x)*f,s[10]=(1-(u+_))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),c=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Jn.copy(this);let l=1/a,d=1/o,h=1/c;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=d,Jn.elements[5]*=d,Jn.elements[6]*=d,Jn.elements[8]*=h,Jn.elements[9]*=h,Jn.elements[10]*=h,t.setFromRotationMatrix(Jn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Gn,c=!1){let l=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),v=(n+s)/(n-s),p,_;if(c)p=r/(a-r),_=a*r/(a-r);else if(o===Gn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===rr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=v,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Gn,c=!1){let l=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),v=-(n+s)/(n-s),p,_;if(c)p=1/(a-r),_=a/(a-r);else if(o===Gn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===rr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=v,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Za.prototype.isMatrix4=!0;var At=Za,gs=new U,Jn=new At,Vd=new U(0,0,0),Gd=new U(1,1,1),Ui=new U,Vr=new U,Dn=new U,Kc=new At,$c=new di,Wn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],v=s[10];switch(t){case"XYZ":this._y=Math.asin(bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,v),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,v),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,v),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,v));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,v),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Kc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wn.DEFAULT_ORDER="XYZ";var or=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wd=0,Jc=new U,vs=new di,_i=new At,Gr=new U,Qs=new U,Xd=new U,qd=new di,jc=new U(1,0,0),Qc=new U(0,1,0),eu=new U(0,0,1),tu={type:"added"},Yd={type:"removed"},xs={type:"childadded",child:null},ol={type:"childremoved",child:null},ll=!0,cl=!0,ti=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Wn,n=new di,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new ht}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=ll,this.matrixWorldAutoUpdate=cl,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Qc,e)}rotateZ(e){return this.rotateOnAxis(eu,e)}translateOnAxis(e,t){return Jc.copy(e).applyQuaternion(this.quaternion),this.position.add(Jc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Qc,e)}translateZ(e){return this.translateOnAxis(eu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gr.copy(e):Gr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_i.lookAt(Qs,Gr,this.up):_i.lookAt(Gr,Qs,this.up),this.quaternion.setFromRotationMatrix(_i),s&&(_i.extractRotation(s.matrixWorld),vs.setFromRotationMatrix(_i),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tu),xs.child=e,this.dispatchEvent(xs),xs.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),ol.child=e,this.dispatchEvent(ol),ol.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_i.multiply(e.parent.matrixWorld)),e.applyMatrix4(_i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tu),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),v=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),v.length>0&&(n.animations=v),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ll=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cl=e}};ti.DEFAULT_UP=new U(0,1,0);var gn=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zd={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),v=.02,p=.005;l.inputState.pinching&&u>v+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=v-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Ji={h:0,s:0,l:0};function ul(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _t=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=Ud(e,1),t=bt(t,0,1),n=bt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ul(a,r,e+1/3),this.g=ul(a,r,e),this.b=ul(a,r,e-1/3)}return Ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Fn){let n=th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Fn){return Ct.workingToColorSpace(wn.copy(this),e),Math.round(bt(wn.r*255,0,255))*65536+Math.round(bt(wn.g*255,0,255))*256+Math.round(bt(wn.b*255,0,255))}getHexString(e=Fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Ct.workingColorSpace){return Ct.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Fn){Ct.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Fn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Ji),jn.s===0&&(jn.h=Ji.h),Ji.s===0&&(Ji.h=jn.h);let n=nl(jn.h,Ji.h,t),s=nl(jn.s,Ji.s,t),r=nl(jn.l,Ji.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new _t;_t.NAMES=th;var is=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wn,this.environmentIntensity=1,this.environmentRotation=new Wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new U,yi=new U,hl=new U,Mi=new U,_s=new U,ys=new U,nu=new U,dl=new U,fl=new U,pl=new U,ml=new rt,gl=new rt,vl=new rt,lr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),yi.subVectors(n,t),hl.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(yi),c=Qn.dot(hl),l=yi.dot(yi),d=yi.dot(hl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,v=(l*c-o*d)*u,p=(a*d-o*c)*u;return r.set(1-v-p,p,v)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(a,Mi.y),c.addScaledVector(o,Mi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return ml.setScalar(0),gl.setScalar(0),vl.setScalar(0),ml.fromBufferAttribute(e,t),gl.fromBufferAttribute(e,n),vl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(vl,r.z),a}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),yi.subVectors(e,t),Qn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Qn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;_s.subVectors(s,n),ys.subVectors(r,n),dl.subVectors(e,n);let c=_s.dot(dl),l=ys.dot(dl);if(c<=0&&l<=0)return t.copy(n);fl.subVectors(e,s);let d=_s.dot(fl),h=ys.dot(fl);if(d>=0&&h<=d)return t.copy(s);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(_s,a);pl.subVectors(e,r);let v=_s.dot(pl),p=ys.dot(pl);if(p>=0&&v<=p)return t.copy(r);let _=v*l-c*p;if(_<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(ys,o);let m=d*p-v*h;if(m<=0&&h-d>=0&&v-p>=0)return nu.subVectors(r,s),o=(h-d)/(h-d+(v-p)),t.copy(s).addScaledVector(nu,o);let g=1/(m+_+u);return a=_*g,o=u*g,t.copy(n).addScaledVector(_s,a).addScaledVector(ys,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ki=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(er),Xr.subVectors(this.max,er),Ms.subVectors(e.a,er),Ss.subVectors(e.b,er),ws.subVectors(e.c,er),!xl(Kd,Ms,Ss,ws,Xr)))return!1;Oi.subVectors(Ss,Ms),Bi.subVectors(ws,Ss),ji.subVectors(Ms,ws);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ji.z,ji.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ji.z,0,-ji.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ji.y,ji.x,0];return xl(t,Ms,Ss,ws,Xr)?(qr.crossVectors(Oi,Bi),t=[qr.x,qr.y,qr.z],xl(t,Ms,Ss,ws,Xr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new U,new U,new U,new U,new U,new U,new U,new U],ei=new U,Wr=new ki,Ms=new U,Ss=new U,ws=new U,Oi=new U,Bi=new U,ji=new U,er=new U,Xr=new U,qr=new U,Qi=new U,Kd=[1,0,0,0,1,0,0,0,1];function xl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Qi.fromArray(i,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=e.dot(Qi),l=t.dot(Qi),d=n.dot(Qi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var an=new U,Yr=new tt,$d=0,Ot=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$d++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=$u,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?ac(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Bd(e,this.array)}};var cr=class extends Ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ur=class extends Ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var dn=class extends Ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Jd=new ki,tr=new U,_l=new U,ss=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Jd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add(_l)),this.expandByPoint(tr.copy(e.center).sub(_l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jd=0,Hn=new At,yl=new ti,bs=new U,Nn=new ki,nr=new ki,oi=new U,Zr=new U,Kr=new U,tn=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Dd(e)?ur:cr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return yl.lookAt(e),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new dn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zr.addVectors(this.boundingBox.min,Nn.min),Kr.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Zr),this.boundingBox.expandByPoint(Kr)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Zr.addVectors(Nn.min,nr.min),Kr.addVectors(Nn.max,nr.max),Nn.expandByPoint(Zr),Nn.expandByPoint(Kr)):(Nn.expandByPoint(nr.min),Nn.expandByPoint(nr.max))}Nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)oi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(oi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)oi.fromBufferAttribute(o,l),c&&(bs.fromBufferAttribute(e,l),oi.add(bs)),s=Math.max(s,n.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ot(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new U,c[L]=new U;let d=new U,h=new U,u=new U,v=new tt,p=new tt,_=new tt,m=new U,g=new U;function x(L,S,I){l[L]=l[S]=l[I]=1,d.fromBufferAttribute(n,L),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,I),v.fromBufferAttribute(r,L),p.fromBufferAttribute(r,S),_.fromBufferAttribute(r,I),h.sub(d),u.sub(d),p.sub(v),_.sub(v);let X=1/(p.x*_.y-_.x*p.y);isFinite(X)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(X),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(X),o[L].add(m),o[S].add(m),o[I].add(m),c[L].add(g),c[S].add(g),c[I].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let L=0,S=C.length;L<S;++L){let I=C[L],X=I.start,O=I.count;for(let k=X,V=Math.min(e.count,X+O);k<V;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let E=new U,T=new U,M=new U,f=new U;function b(L){M.fromBufferAttribute(s,L),f.copy(M);let S=o[L];E.copy(S),E.sub(M.multiplyScalar(M.dot(S))).normalize(),E.lengthSq()===0&&(Math.abs(f.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(f,E).normalize()),T.crossVectors(f,S);let X=T.dot(c[L])<0?-1:1;a.setXYZW(L,E.x,E.y,E.z,X)}for(let L=0,S=n.count;L<S;++L)l[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,v=n.count;u<v;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,d=new U,h=new U;if(e)for(let u=0,v=e.count;u<v;u+=3){let p=e.getX(u+0),_=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(d),c.add(d),l.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,v=t.count;u<v;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)oi.fromBufferAttribute(e,t),oi.normalize(),e.setXYZ(t,oi.x,oi.y,oi.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d),v=0,p=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?v=c[_]*o.data.stride+o.offset:v=c[_]*d;for(let g=0;g<d;g++)u[p++]=l[v++]}return new Ot(u,d,h)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){let u=l[d],v=e(u,n);c.push(v)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let v=l[h];d.push(v.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,v=h.length;u<v;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ml=new U,Qd=new U,ef=new ht,En=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ml.subVectors(n,t).cross(Qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ef.getNormalMatrix(e),s=this.coplanarPoint(Ml).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tf=0,Hi=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=Vs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Li,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=Is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new En().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new tt().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var wi=new U,Sl=new U,$r=new U,Jr=new U,Ti=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sl.copy(e).add(t).multiplyScalar(.5),$r.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot($r),o=Jr.dot(this.direction),c=-Jr.dot($r),l=Jr.lengthSq(),d=Math.abs(1-a*a),h,u,v,p;if(d>0)if(h=a*c-o,u=a*o-c,p=r*d,h>=0)if(u>=-p)if(u<=p){let _=1/d;h*=_,u*=_,v=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),v=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),v=-h*h+u*(u+2*c)+l;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),v=-h*h+u*(u+2*c)+l):u<=p?(h=0,u=Math.min(Math.max(-r,-c),r),v=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),v=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),v=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Sl).addScaledVector($r,u),v}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,v=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,x=n.y-a.y,C=n.z-a.z,E=Math.abs(c),T=Math.abs(l),M=Math.abs(d),f,b,L,S,I,X,O,k,V,Z,G,H;if(E>=T&&E>=M?(L=c,X=h,V=p,H=g,c>=0?(f=l,b=d,S=u,I=v,O=_,k=m,Z=x,G=C):(f=d,b=l,S=v,I=u,O=m,k=_,Z=C,G=x)):T>=M?(L=l,X=u,V=_,H=x,l>=0?(f=d,b=c,S=v,I=h,O=m,k=p,Z=C,G=g):(f=c,b=d,S=h,I=v,O=p,k=m,Z=g,G=C)):(L=d,X=v,V=m,H=C,d>=0?(f=c,b=l,S=h,I=u,O=p,k=_,Z=g,G=x):(f=l,b=c,S=u,I=h,O=_,k=p,Z=x,G=g)),L===0)return null;let ne=f/L,ue=b/L,W=1/L,se=S-ne*X,j=I-ue*X,N=O-ne*V,xe=k-ue*V,Q=Z-ne*H,le=G-ue*H,fe=Q*xe-le*N,de=se*le-j*Q,ze=N*j-xe*se;if(s){if(fe<0||de<0||ze<0)return null}else if((fe<0||de<0||ze<0)&&(fe>0||de>0||ze>0))return null;let Me=fe+de+ze;if(Me===0)return null;let we=W*(fe*X+de*V+ze*H);return(Me>0?we<0:we>0)?null:this.at(we/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ca=class extends Hi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},iu=new At,es=new Ti,jr=new ss,su=new U,Qr=new U,ea=new U,ta=new U,ru=new U,au=new U,ou=new U,na=new tt,ia=new tt,sa=new tt,wl=new rt,ra=new rt,lu=new U,aa=new U,Ut=class extends ti{constructor(e=new tn,t=new Ca){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ra.setScalar(0);for(let l=0,d=a.length;l<d;l++){let h=c[l];h!==0&&(wl.fromBufferAttribute(a[l],t),o?ra.addScaledVector(wl,h):ra.addScaledVector(wl.sub(n),h))}n.add(ra)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),es.copy(e.ray).recast(e.near),!(jr.containsPoint(es.origin)===!1&&(es.intersectSphere(jr,su)===null||es.origin.distanceToSquared(su)>(e.far-e.near)**2))&&(iu.copy(r).invert(),es.copy(e.ray).applyMatrix4(iu),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,v=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,v.start),C=Math.min(o.count,Math.min(m.start+m.count,v.start+v.count));for(let E=x,T=C;E<T;E+=3){let M=o.getX(E),f=o.getX(E+1),b=o.getX(E+2);s=oa(this,g,e,n,l,d,h,M,f,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,v.start),_=Math.min(o.count,v.start+v.count);for(let m=p,g=_;m<g;m+=3){let x=o.getX(m),C=o.getX(m+1),E=o.getX(m+2);s=oa(this,a,e,n,l,d,h,x,C,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,_=u.length;p<_;p++){let m=u[p],g=a[m.materialIndex],x=Math.max(m.start,v.start),C=Math.min(c.count,Math.min(m.start+m.count,v.start+v.count));for(let E=x,T=C;E<T;E+=3){let M=E,f=E+1,b=E+2;s=oa(this,g,e,n,l,d,h,M,f,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,v.start),_=Math.min(c.count,v.start+v.count);for(let m=p,g=_;m<g;m+=3){let x=m,C=m+1,E=m+2;s=oa(this,a,e,n,l,d,h,x,C,E),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function nf(i,e,t,n,s,r,a,o){let c;if(e.side===Tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Xi,o),c===null)return null;aa.copy(o),aa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(aa);return l<t.near||l>t.far?null:{distance:l,point:aa.clone(),object:i}}function oa(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Qr),i.getVertexAttribute("position",c,ea),i.getVertexAttribute("position",l,ta);let d=nf(i,e,t,n,Qr,ea,ta,lu);if(d){let h=new U;lr.getBarycoord(lu,Qr,ea,ta,h),s&&(i.getVertexAttribute("uv",o,na),i.getVertexAttribute("uv",c,ia),i.getVertexAttribute("uv",l,sa),d.uv=new tt().addScaledVector(na,h.x).addScaledVector(ia,h.y).addScaledVector(sa,h.z)),r&&(i.getVertexAttribute("uv1",o,na),i.getVertexAttribute("uv1",c,ia),i.getVertexAttribute("uv1",l,sa),d.uv1=new tt().addScaledVector(na,h.x).addScaledVector(ia,h.y).addScaledVector(sa,h.z)),a&&(i.getVertexAttribute("normal",o,ru),i.getVertexAttribute("normal",c,au),i.getVertexAttribute("normal",l,ou),d.normal=new U().addScaledVector(ru,h.x).addScaledVector(au,h.y).addScaledVector(ou,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};lr.getNormal(Qr,ea,ta,u.normal),d.face=u,d.barycoord=h}return d}var Ai=class extends vn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Bt,d=Bt,h,u){super(null,a,o,c,l,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class extends Ot{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ts=new ss,sf=new tt(.5,.5),la=new U,rs=class{constructor(e=new En,t=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Gn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],v=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],C=r[13],E=r[14],T=r[15];if(s[0].setComponents(l-a,v-d,g-p,T-x).normalize(),s[1].setComponents(l+a,v+d,g+p,T+x).normalize(),s[2].setComponents(l+o,v+h,g+_,T+C).normalize(),s[3].setComponents(l-o,v-h,g-_,T-C).normalize(),n)s[4].setComponents(c,u,m,E).normalize(),s[5].setComponents(l-c,v-u,g-m,T-E).normalize();else if(s[4].setComponents(l-c,v-u,g-m,T-E).normalize(),t===Gn)s[5].setComponents(l+c,v+u,g+m,T+E).normalize();else if(t===rr)s[5].setComponents(c,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=sf.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(la.x=s.normal.x>0?e.max.x:e.min.x,la.y=s.normal.y>0?e.max.y:e.min.y,la.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new At,Pa=class i{constructor(){this.coordinateSystem=Gn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ia=class extends Hi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},uu=new At,Il=new Ti,ca=new ss,ua=new U,as=class extends ti{constructor(e=new tn,t=new Ia){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ca.copy(n.boundingSphere),ca.applyMatrix4(s),ca.radius+=r,e.ray.intersectsSphere(ca)===!1)return;uu.copy(s).invert(),Il.copy(e.ray).applyMatrix4(uu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),v=Math.min(l.count,a.start+a.count);for(let p=u,_=v;p<_;p++){let m=l.getX(p);ua.fromBufferAttribute(h,m),hu(ua,m,c,s,e,t,this)}}else{let u=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let p=u,_=v;p<_;p++)ua.fromBufferAttribute(h,p),hu(ua,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function hu(i,e,t,n,s,r,a){let o=Il.distanceSqToPoint(i);if(o<t){let c=new U;Il.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var hr=class extends vn{constructor(e=[],t=Di,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var ni=class extends vn{constructor(e,t,n=zn,s,r,a,o=Bt,c=Bt,l,d=ui,h=1){if(d!==ui&&d!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dr=class extends ni{constructor(e,t=zn,n=Di,s,r,a=Bt,o=Bt,c,l=ui){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fr=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Bs=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],h=[],u=0,v=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(d,3)),this.setAttribute("uv",new dn(h,2));function p(_,m,g,x,C,E,T,M,f,b,L){let S=E/f,I=T/b,X=E/2,O=T/2,k=M/2,V=f+1,Z=b+1,G=0,H=0,ne=new U;for(let ue=0;ue<Z;ue++){let W=ue*I-O;for(let se=0;se<V;se++){let j=se*S-X;ne[_]=j*x,ne[m]=W*C,ne[g]=k,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[g]=M>0?1:-1,d.push(ne.x,ne.y,ne.z),h.push(se/f),h.push(1-ue/b),G+=1}}for(let ue=0;ue<b;ue++)for(let W=0;W<f;W++){let se=u+W+V*ue,j=u+W+V*(ue+1),N=u+(W+1)+V*(ue+1),xe=u+(W+1)+V*ue;c.push(se,j,xe),c.push(j,N,xe),H+=6}o.addGroup(v,H,L),v+=H,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var La=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ut("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,v=(a-d)/u;return(s+v)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new tt:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new At;for(let v=0;v<=e;v++){let p=v/e;s[v]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let v=1;v<=e;v++){if(r[v]=r[v-1].clone(),a[v]=a[v-1].clone(),o.crossVectors(s[v-1],s[v]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(bt(s[v-1].dot(s[v]),-1,1));r[v].applyMatrix4(c.makeRotationAxis(o,p))}a[v].crossVectors(s[v],r[v])}if(t===!0){let v=Math.acos(bt(r[0].dot(r[e]),-1,1));v/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(v=-v);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],v*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function oc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,h){let u=(a-r)/l-(o-r)/(l+d)+(o-a)/d,v=(o-a)/d-(c-a)/(d+h)+(c-o)/h;u*=d,v*=d,s(a,o,u,v)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var du=new U,fu=new U,bl=new oc,El=new oc,Tl=new oc,pr=class extends La{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(fu.subVectors(s[0],s[1]).add(s[0]),l=fu);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(du.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=du),this.curveType==="centripetal"||this.curveType==="chordal"){let v=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),v),_=Math.pow(h.distanceToSquared(u),v),m=Math.pow(u.distanceToSquared(d),v);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),bl.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,p,_,m),El.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,p,_,m),Tl.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,p,_,m)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),El.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Tl.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(bl.calc(c),El.calc(c),Tl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ri=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,u=t/c,v=[],p=[],_=[],m=[];for(let g=0;g<d;g++){let x=g*u-a;for(let C=0;C<l;C++){let E=C*h-r;p.push(E,-x,0),_.push(0,0,1),m.push(C/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let C=x+l*g,E=x+l*(g+1),T=x+1+l*(g+1),M=x+1+l*g;v.push(C,E,M),v.push(E,T,M)}this.setIndex(v),this.setAttribute("position",new dn(p,3)),this.setAttribute("normal",new dn(_,3)),this.setAttribute("uv",new dn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},mr=class i extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],d=[],h=e,u=(t-e)/s,v=new U,p=new tt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let g=r+m/n*a;v.x=h*Math.cos(g),v.y=h*Math.sin(g),c.push(v.x,v.y,v.z),l.push(0,0,1),p.x=(v.x/t+1)/2,p.y=(v.y/t+1)/2,d.push(p.x,p.y)}h+=u}for(let _=0;_<s;_++){let m=_*(n+1);for(let g=0;g<n;g++){let x=g+m,C=x,E=x+n+1,T=x+n+2,M=x+1;o.push(C,E,M),o.push(E,T,M)}}this.setIndex(o),this.setAttribute("position",new dn(c,3)),this.setAttribute("normal",new dn(l,3)),this.setAttribute("uv",new dn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var gr=class i extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],d=[],h=[],u=new U,v=new U,p=new U;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let g=0;g<=s;g++){let x=g/s*r;v.x=(e+t*Math.cos(m))*Math.cos(x),v.y=(e+t*Math.cos(m))*Math.sin(x),v.z=t*Math.sin(m),l.push(v.x,v.y,v.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(v,u).normalize(),d.push(p.x,p.y,p.z),h.push(g/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,x=(s+1)*(_-1)+m-1,C=(s+1)*(_-1)+m,E=(s+1)*_+m;c.push(g,x,E),c.push(x,C,E)}this.setIndex(c),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(d,3)),this.setAttribute("uv",new dn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(pu(s))s.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function bn(i){let e={};for(let t=0;t<i.length;t++){let n=cs(i[t]);for(let s in n)e[s]=n[s]}return e}function pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function rf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}var nh={clone:cs,merge:bn},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends Hi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=rf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _t().setHex(s.value);break;case"v2":this.uniforms[n].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Da=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Na=class extends Hi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fa=class extends Hi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ha(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Vi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends Vi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cl:r=e,o=2*t-n;break;case Pl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cl:a=e,c=2*n-t;break;case Pl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,v=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-u*m+2*u*_-u*p,x=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*p+1,C=(-1-v)*m+(1.5+v)*_+.5*p,E=v*m-v*_;for(let T=0;T!==o;++T)r[T]=g*a[d+T]+x*a[l+T]+C*a[c+T]+E*a[h+T];return r}},Oa=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*d;return r}},Ba=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},za=class extends Vi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*_+a[c+m]*p;return r}let u=o*2,v=e-1;for(let p=0;p!==o;++p){let _=a[l+p],m=a[c+p],g=v*u+p*2,x=h[g],C=h[g+1],E=e*u+p*2,T=d[E],M=d[E+1],f=cf(n,t,x,T,s);r[p]=ih(f,_,C,M,m)}return r}};function ih(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function lf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function cf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=ih(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=lf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Un=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Es(t,this.TimeBufferType),this.values=Es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Es(e.times,Array),values:Es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ha(e.settings)&&(n.settings={inTangents:Es(e.settings.inTangents,Array),outTangents:Es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new za(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case Ea:t=this.InterpolantFactoryMethodLinear;break;case ma:t=this.InterpolantFactoryMethodSmooth;break;case Al:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ut("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return Ea;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return Al}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ha(this.settings)&&(mu(this.settings.inTangents,e),mu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ha(this.settings)&&(gu(this.settings.inTangents,e),gu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){dt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){dt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Fd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){dt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ma,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,u=h-n,v=h+n;for(let p=0;p!==n;++p){let _=t[h+p];if(_!==t[u+p]||_!==t[v+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let v=0;v!==n;++v)t[u+v]=t[h+v]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ha(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function mu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function gu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Un.prototype.ValueTypeName="";Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ea;var Gi=class extends Un{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=ir;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="color";var Ha=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="number";var Va=class extends Vi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)di.slerpFlat(r,0,a,l-o,a,l,c);return r}},vr=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Va(this.times,this.values,this.getValueSize(),e)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends Un{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=ir;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Un{constructor(e,t,n,s){super(e,t,n,s)}};Ga.prototype.ValueTypeName="vector";var va={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(vu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!vu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function vu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Wa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let v=l[h],p=l[h+1];if(v.global&&(v.lastIndex=0),v.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sh=new Wa,zs=class{constructor(e){this.manager=e!==void 0?e:sh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ts=new WeakMap,Xa=class extends zs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=va.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ts.get(a);h===void 0&&(h=[],Ts.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ds("img");function c(){d(),t&&t(this);let h=Ts.get(this)||[];for(let u=0;u<h.length;u++){let v=h[u];v.onLoad&&v.onLoad(this)}Ts.delete(this),r.manager.itemEnd(e)}function l(h){d(),s&&s(h),va.remove(`image:${e}`);let u=Ts.get(this)||[];for(let v=0;v<u.length;v++){let p=u[v];p.onError&&p.onError(h)}Ts.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),va.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var os=class extends zs{constructor(e){super(e)}load(e,t,n,s){let r=new vn,a=new Xa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var da=new U,fa=new di,li=new U,Ci=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(da,fa,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,li.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(da,fa,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,fa,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new U,xu=new tt,_u=new tt,ln=class extends Ci{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ta*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ta*2*Math.atan(Math.tan(tl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,xu,_u),t.subVectors(_u,xu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qa=class extends Ci{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var On=class extends tn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var As=-90,Rs=1,ks=class extends ti{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(As,Rs,e,t);s.layers=this.layers,this.add(s);let r=new ln(As,Rs,e,t);r.layers=this.layers,this.add(r);let a=new ln(As,Rs,e,t);a.layers=this.layers,this.add(a);let o=new ln(As,Rs,e,t);o.layers=this.layers,this.add(o);let c=new ln(As,Rs,e,t);c.layers=this.layers,this.add(c);let l=new ln(As,Rs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,v),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ya=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cc="\\[\\]\\.:\\/",uf=new RegExp("["+cc+"]","g"),uc="[^"+cc+"]",hf="[^"+cc.replace("\\.","")+"]",df=/((?:WC+[\/:])*)/.source.replace("WC",uc),ff=/(WCOD+)?/.source.replace("WCOD",hf),pf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uc),mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uc),gf=new RegExp("^"+df+ff+pf+mf+"$"),vf=["material","materials","bones","map"],pa=["__proto__","constructor","prototype"],Ll=class{constructor(e,t,n){let s=n||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uf,"")}static parseTrackName(e){let t=gf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(pa.includes(n)||pa.includes(t.objectIndex)||pa.includes(s)||pa.includes(r)){dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Ll;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ex=new Float32Array(1);var gc=class gc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};gc.prototype.isMatrix2=!0;var Dl=gc;var bi=xf();function xf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,r[c]=l|d}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function _f(i){Math.abs(i)>65504&&ut("DataUtils.toHalfFloat(): Value out of range."),i=bt(i,-65504,65504),bi.floatView[0]=i;let e=bi.uint32View[0],t=e>>23&511;return bi.baseTable[t]+((e&8388607)>>bi.shiftTable[t])}function yf(i){let e=i>>10;return bi.uint32View[0]=bi.mantissaTable[bi.offsetTable[e]+(i&1023)]+bi.exponentTable[e],bi.floatView[0]}var xr=class{static toHalfFloat(e){return _f(e)}static fromHalfFloat(e){return yf(e)}};function hc(i,e,t,n){let s=Mf(n);switch(t){case jl:return i*e;case Ws:return i*e/s.components*s.byteLength;case Qa:return i*e/s.components*s.byteLength;case Zi:return i*e*2/s.components*s.byteLength;case eo:return i*e*2/s.components*s.byteLength;case Ql:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case to:return i*e*4/s.components*s.byteLength;case Sr:case wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case br:case Er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:case ro:return Math.max(i,16)*Math.max(e,8)/4;case no:case so:return Math.max(i,8)*Math.max(e,8)/2;case ao:case oo:case co:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case lo:case Tr:case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case po:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case mo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case go:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case yo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case So:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Eo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case To:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ao:case Ro:case Co:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Po:case Io:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ar:case Lo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mf(i){switch(i){case An:case Zl:return{byteLength:1,components:1};case Gs:case Kl:case fn:return{byteLength:2,components:1};case Ja:case ja:return{byteLength:2,components:4};case zn:case $a:case Cn:return{byteLength:4,components:1};case $l:case Jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Th(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function wf(i){let e=new WeakMap;function t(c,l){let d=c.array,h=c.usage,u=d.byteLength,v=i.createBuffer();i.bindBuffer(l,v),i.bufferData(l,d,h),c.onUploadCallback();let p;if(d instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)p=i.HALF_FLOAT;else if(d instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)p=i.SHORT;else if(d instanceof Uint32Array)p=i.UNSIGNED_INT;else if(d instanceof Int32Array)p=i.INT;else if(d instanceof Int8Array)p=i.BYTE;else if(d instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:p,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,d){let h=l.array,u=l.updateRanges;if(i.bindBuffer(d,c),u.length===0)i.bufferSubData(d,0,h);else{u.sort(s);let v=0;for(let p=1;p<u.length;p++){let _=u[v],m=u[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++v,u[v]=m)}u.length=v+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];i.bufferSubData(d,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,l),d.version=c.version}}return{get:r,remove:a,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Af=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pf=`#ifdef USE_AOMAP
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
#endif`,If=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lf=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ff=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Uf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#ifdef USE_BUMPMAP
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Kf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,op=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,up=`#ifdef USE_GRADIENTMAP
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
}`,hp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mp=`#ifdef USE_ANISOTROPY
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
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,Mp=`uniform sampler2D dfgLUT;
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
}`,Sp=`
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
#endif`,wp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ep=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ap=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Op=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,em=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lm=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dm=`#ifdef USE_SKINNING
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
#endif`,fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`uniform float backgroundBlurriness;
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
}`,Am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`#include <common>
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
}`,Pm=`#if DEPTH_PACKING == 3200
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
}`,Im=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`uniform float scale;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Om=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#define LAMBERT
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
}`,km=`#define LAMBERT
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
}`,Hm=`#define MATCAP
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
}`,Vm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Wm=`#define NORMAL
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
}`,Xm=`#define PHONG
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
}`,qm=`#define PHONG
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
}`,Ym=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
}`,Km=`#define TOON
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
}`,$m=`#define TOON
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
}`,Jm=`uniform float size;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,e0=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,n0=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:bf,alphahash_pars_fragment:Ef,alphamap_fragment:Tf,alphamap_pars_fragment:Af,alphatest_fragment:Rf,alphatest_pars_fragment:Cf,aomap_fragment:Pf,aomap_pars_fragment:If,batching_pars_vertex:Lf,batching_vertex:Df,begin_vertex:Nf,beginnormal_vertex:Ff,bsdfs:Uf,iridescence_fragment:Of,bumpmap_pars_fragment:Bf,clipping_planes_fragment:zf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:Hf,clipping_planes_vertex:Vf,color_fragment:Gf,color_pars_fragment:Wf,color_pars_vertex:Xf,color_vertex:qf,common:Yf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:Kf,displacementmap_vertex:$f,emissivemap_fragment:Jf,emissivemap_pars_fragment:jf,colorspace_fragment:Qf,colorspace_pars_fragment:ep,envmap_fragment:tp,envmap_common_pars_fragment:np,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:rp,fog_vertex:ap,fog_pars_vertex:op,fog_fragment:lp,fog_pars_fragment:cp,gradientmap_pars_fragment:up,lightmap_pars_fragment:hp,lights_lambert_fragment:dp,lights_lambert_pars_fragment:fp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:vp,lights_phong_fragment:xp,lights_phong_pars_fragment:_p,lights_physical_fragment:yp,lights_physical_pars_fragment:Mp,lights_fragment_begin:Sp,lights_fragment_maps:wp,lights_fragment_end:bp,lightprobes_pars_fragment:Ep,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Ap,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Cp,map_fragment:Pp,map_pars_fragment:Ip,map_particle_fragment:Lp,map_particle_pars_fragment:Dp,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Fp,morphinstance_vertex:Up,morphcolor_vertex:Op,morphnormal_vertex:Bp,morphtarget_pars_vertex:zp,morphtarget_vertex:kp,normal_fragment_begin:Hp,normal_fragment_maps:Vp,normal_pars_fragment:Gp,normal_pars_vertex:Wp,normal_vertex:Xp,normalmap_pars_fragment:qp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:$p,opaque_fragment:Jp,packing:jp,premultiplied_alpha_fragment:Qp,project_vertex:em,dithering_fragment:tm,dithering_pars_fragment:nm,roughnessmap_fragment:im,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:rm,shadowmap_pars_vertex:am,shadowmap_vertex:om,shadowmask_pars_fragment:lm,skinbase_vertex:cm,skinning_pars_vertex:um,skinning_vertex:hm,skinnormal_vertex:dm,specularmap_fragment:fm,specularmap_pars_fragment:pm,tonemapping_fragment:mm,tonemapping_pars_fragment:gm,transmission_fragment:vm,transmission_pars_fragment:xm,uv_pars_fragment:_m,uv_pars_vertex:ym,uv_vertex:Mm,worldpos_vertex:Sm,background_vert:wm,background_frag:bm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:Am,cube_frag:Rm,depth_vert:Cm,depth_frag:Pm,distance_vert:Im,distance_frag:Lm,equirect_vert:Dm,equirect_frag:Nm,linedashed_vert:Fm,linedashed_frag:Um,meshbasic_vert:Om,meshbasic_frag:Bm,meshlambert_vert:zm,meshlambert_frag:km,meshmatcap_vert:Hm,meshmatcap_frag:Vm,meshnormal_vert:Gm,meshnormal_frag:Wm,meshphong_vert:Xm,meshphong_frag:qm,meshphysical_vert:Ym,meshphysical_frag:Zm,meshtoon_vert:Km,meshtoon_frag:$m,points_vert:Jm,points_frag:jm,shadow_vert:Qm,shadow_frag:e0,sprite_vert:t0,sprite_frag:n0},Ir=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new hr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bs(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Pi});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Vt),new ks(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Uo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ks(1,10,null),this._boxMesh=new Ut(new Bs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Di||e.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ah(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Oo(i,e,t){return new Ir(i,{minFilter:Bn,generateMipmaps:e,type:fn,colorSpace:ns,depthBuffer:t})}function qs(i,e,t){return new Dt({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:Tn,blending:Pi,depthTest:!1,depthWrite:!1})}function rh(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ah(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var i0=256,oh=256,s0=512,_c=class{constructor(e){this._cubeMapGenerator=new Uo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Do(6/r),16),i0),o=Math.min(2*a,oh),c=2/o,l=2/a,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Oo(a,!1,!1),n.texture.minFilter=Vt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=r0());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Di||e.mapping===Yi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Do(s),oh),s0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Oo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function r0(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},gi={basic:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:bn([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:bn([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:bn([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new _t(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:bn([We.points,We.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:bn([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:bn([We.common,We.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:bn([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:bn([We.sprite,We.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:bn([We.common,We.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:bn([We.lights,We.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};gi.physical={uniforms:bn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var No={r:0,b:0,g:0},a0=new At,Ah=new ht;Ah.set(-1,0,0,0,1,0,0,0,1);function o0(i,e,t,n,s,r){let a=new _t(0),o=s===!0?0:1,c,l,d=null,h=0,u=null,v=new WeakMap,p=null;function _(T){let M=T.isScene===!0?T.background:null;if(M&&M.isTexture){let f=M.mapping;(f===Di||f===Yi||f===yr||f===Mr)&&T.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(T):M=e.get(M)}return M}function m(T){let M=T.background,f=v.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},v.set(T,f));let b=T.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new _c(i)),f.renderTarget=p.fromTexture(M,b,f.renderTarget),f.texture!==M&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),M.addEventListener("dispose",f.onTextureDispose),f.texture=M),f.version=M.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function g(T){let M=!1,f=_(T);f===null?C(a,o):f&&f.isColor&&(C(f,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,M){let f=_(M);f&&f.isCubeTexture?(l===void 0&&(l=new Ut(new Bs(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:cs(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,L,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ah),l.material.toneMapped=Ct.getTransfer(f.colorSpace)!==kt,(d!==f||h!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new Ut(new Ri(2,2),new Dt({name:"BackgroundMaterial",uniforms:cs(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(f.colorSpace)!==kt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||h!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function C(T,M){T.getRGB(No,lc(i)),t.buffers.color.setClear(No.r,No.g,No.b,M,r)}function E(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),v=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,M=1){a.set(T),o=M,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,C(a,o)},render:g,addToRenderList:x,dispose:E}}function l0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(I,X,O,k,V){let Z=!1,G=h(I,k,O,X);r!==G&&(r=G,l(r.object)),Z=v(I,k,O,V),Z&&p(I,k,O,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,E(I,X,O,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(I){return i.bindVertexArray(I)}function d(I){return i.deleteVertexArray(I)}function h(I,X,O,k){let V=k.wireframe===!0,Z=n[X.id];Z===void 0&&(Z={},n[X.id]=Z);let G=I.isInstancedMesh===!0?I.id:0,H=Z[G];H===void 0&&(H={},Z[G]=H);let ne=H[O.id];ne===void 0&&(ne={},H[O.id]=ne);let ue=ne[V];return ue===void 0&&(ue=u(c()),ne[V]=ue),ue}function u(I){let X=[],O=[],k=[];for(let V=0;V<t;V++)X[V]=0,O[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:O,attributeDivisors:k,object:I,attributes:{},index:null}}function v(I,X,O,k){let V=r.attributes,Z=X.attributes,G=0,H=O.getAttributes();for(let ne in H)if(H[ne].location>=0){let W=V[ne],se=Z[ne];if(se===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(se=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(se=I.instanceColor)),W===void 0||W.attribute!==se||se&&W.data!==se.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function p(I,X,O,k){let V={},Z=X.attributes,G=0,H=O.getAttributes();for(let ne in H)if(H[ne].location>=0){let W=Z[ne];W===void 0&&(ne==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),ne==="instanceColor"&&I.instanceColor&&(W=I.instanceColor));let se={};se.attribute=W,W&&W.data&&(se.data=W.data),V[ne]=se,G++}r.attributes=V,r.attributesNum=G,r.index=k}function _(){let I=r.newAttributes;for(let X=0,O=I.length;X<O;X++)I[X]=0}function m(I){g(I,0)}function g(I,X){let O=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;O[I]=1,k[I]===0&&(i.enableVertexAttribArray(I),k[I]=1),V[I]!==X&&(i.vertexAttribDivisor(I,X),V[I]=X)}function x(){let I=r.newAttributes,X=r.enabledAttributes;for(let O=0,k=X.length;O<k;O++)X[O]!==I[O]&&(i.disableVertexAttribArray(O),X[O]=0)}function C(I,X,O,k,V,Z,G){G===!0?i.vertexAttribIPointer(I,X,O,V,Z):i.vertexAttribPointer(I,X,O,k,V,Z)}function E(I,X,O,k){_();let V=k.attributes,Z=O.getAttributes(),G=X.defaultAttributeValues;for(let H in Z){let ne=Z[H];if(ne.location>=0){let ue=V[H];if(ue===void 0&&(H==="instanceMatrix"&&I.instanceMatrix&&(ue=I.instanceMatrix),H==="instanceColor"&&I.instanceColor&&(ue=I.instanceColor)),ue!==void 0){let W=ue.normalized,se=ue.itemSize,j=e.get(ue);if(j===void 0)continue;let N=j.buffer,xe=j.type,Q=j.bytesPerElement,le=xe===i.INT||xe===i.UNSIGNED_INT||ue.gpuType===$a;if(ue.isInterleavedBufferAttribute){let fe=ue.data,de=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ze=ue.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Me=0;Me<ne.locationSize;Me++)g(ne.location+Me,fe.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Me=0;Me<ne.locationSize;Me++)m(ne.location+Me);i.bindBuffer(i.ARRAY_BUFFER,N);for(let Me=0;Me<ne.locationSize;Me++)C(ne.location+Me,se/ne.locationSize,xe,W,de*Q,(ze+se/ne.locationSize*Me)*Q,le)}else{if(ue.isInstancedBufferAttribute){for(let fe=0;fe<ne.locationSize;fe++)g(ne.location+fe,ue.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let fe=0;fe<ne.locationSize;fe++)m(ne.location+fe);i.bindBuffer(i.ARRAY_BUFFER,N);for(let fe=0;fe<ne.locationSize;fe++)C(ne.location+fe,se/ne.locationSize,xe,W,se*Q,se/ne.locationSize*fe*Q,le)}}else if(G!==void 0){let W=G[H];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(ne.location,W);break;case 3:i.vertexAttrib3fv(ne.location,W);break;case 4:i.vertexAttrib4fv(ne.location,W);break;default:i.vertexAttrib1fv(ne.location,W)}}}}x()}function T(){L();for(let I in n){let X=n[I];for(let O in X){let k=X[O];for(let V in k){let Z=k[V];for(let G in Z)d(Z[G].object),delete Z[G];delete k[V]}}delete n[I]}}function M(I){if(n[I.id]===void 0)return;let X=n[I.id];for(let O in X){let k=X[O];for(let V in k){let Z=k[V];for(let G in Z)d(Z[G].object),delete Z[G];delete k[V]}}delete n[I.id]}function f(I){for(let X in n){let O=n[X];for(let k in O){let V=O[k];if(V[I.id]===void 0)continue;let Z=V[I.id];for(let G in Z)d(Z[G].object),delete Z[G];delete V[I.id]}}}function b(I){for(let X in n){let O=n[X],k=I.isInstancedMesh===!0?I.id:0,V=O[k];if(V!==void 0){for(let Z in V){let G=V[Z];for(let H in G)d(G[H].object),delete G[H];delete V[Z]}delete O[k],Object.keys(O).length===0&&delete n[X]}}}function L(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function c0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let v=0;v<d;v++)u+=l[v];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function u0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==pn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let b=f===fn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==An&&f!==Cn&&!b&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(ut("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let v=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:v,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:C,maxFragmentUniforms:E,maxSamples:T,samples:M}}function h0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new En,o=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let v=h.length!==0||u||n!==0||s;return s=u,n=h.length,v},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,v){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?d(null):l();else{let x=r?0:n,C=x*4,E=g.clippingState||null;c.value=E,E=d(p,u,C,v);for(let T=0;T!==C;++T)E[T]=t[T];g.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,v,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=v+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let C=0,E=v;C!==_;++C,E+=4)a.copy(h[C]).applyMatrix4(x,o),a.normal.toArray(m,E),m[E+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var lh=256,d0=3,f0=20,Rh=256,Ch=16,p0=3,m0=new U,g0=new _t,Bo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Uo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=m0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,v=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(g0));let m=new ks(n,s,d);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=v,c.autoClearStencil=p,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lh,Do(e))}_fromTexture(e,t){e.mapping===Di||e.mapping===Yi?this._setSize(e.image.length===0?lh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Oo(e,!1,!1),n=Math.log2(e)-d0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Oo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=v0(),this._integrationMaterial=x0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ch);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-p0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Rh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function v0(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rh}u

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
	`)}function x0(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ch}},`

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
	`)}function _0(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f0}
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
	`)}function y0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,v=!1){return u==null?null:v?a(u):r(u)}function r(u){if(u&&u.isTexture){let v=u.mapping;if(v===yr||v===Mr)if(e.has(u)){let p=e.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Ir(p.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let v=u.mapping,p=v===yr||v===Mr,_=v===Di||v===Yi;if(p||_){let m=t.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Bo(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{let x=u.image;return p&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new Bo(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,v){return v===yr?u.mapping=Di:v===Mr&&(u.mapping=Yi),u}function c(u){let v=0,p=6;for(let _=0;_<p;_++)u[_]!==void 0&&v++;return v===p}function l(u){let v=u.target;v.removeEventListener("dispose",l);let p=e.get(v);p!==void 0&&(e.delete(v),p.dispose())}function d(u){let v=u.target;v.removeEventListener("dispose",d);let p=t.get(v);p!==void 0&&(t.delete(v),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function M0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ci("WebGLRenderer: "+n+" extension not supported."),s}}}function S0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.count:m.count-1,C=m.count>=65535?ur:cr,E=new C(Math.ceil(x/3)*6,1),T=E.array;if(_!==null){let f=_.array;g=_.version;for(let b=0,L=0;b<x;b+=3){let S=f[b+0],I=f[b+1],X=f[b+2];T[L++]=S,T[L++]=I,T[L++]=I,T[L++]=X,T[L++]=X,T[L++]=S}}else{g=m.version;for(let f=0,b=0;f<x;f+=3){let L=f+0,S=f+1,I=f+2;T[b++]=L,T[b++]=S,T[b++]=S,T[b++]=I,T[b++]=I,T[b++]=L}}E.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,E)}function u(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return r.get(p)}function v(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:d,getWireframeAttribute:u,dispose:v}}function w0(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function l(h,u,v){v!==0&&(i.drawElementsInstanced(n,u,r,h*a,v),t.update(u,n,v))}function d(h,u,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,v);let _=0;for(let m=0;m<v;m++)_+=u[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function b0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function E0(i,e,t){let n=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let L=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let v=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],C=0;v===!0&&(C=1),p===!0&&(C=2),_===!0&&(C=3);let E=o.attributes.position.count*C,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let M=new Float32Array(E*T*4*h),f=new ar(M,E,T,h);f.type=Cn,f.needsUpdate=!0;let b=C*4;for(let S=0;S<h;S++){let I=m[S],X=g[S],O=x[S],k=E*T*4*S;for(let V=0;V<I.count;V++){let Z=V*b;v===!0&&(s.fromBufferAttribute(I,V),M[k+Z+0]=s.x,M[k+Z+1]=s.y,M[k+Z+2]=s.z,M[k+Z+3]=0),p===!0&&(s.fromBufferAttribute(X,V),M[k+Z+4]=s.x,M[k+Z+5]=s.y,M[k+Z+6]=s.z,M[k+Z+7]=0),_===!0&&(s.fromBufferAttribute(O,V),M[k+Z+8]=s.x,M[k+Z+9]=s.y,M[k+Z+10]=s.z,M[k+Z+11]=O.itemSize===4?s.w:1)}}u={count:h,texture:f,size:new tt(E,T)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let v=0;for(let _=0;_<l.length;_++)v+=l[_];let p=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function T0(i,e,t,n,s){let r=new WeakMap;function a(l){let d=s.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let v=l.skeleton;r.get(v)!==d&&(v.update(),r.set(v,d))}return u}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var A0={[zl]:"LINEAR_TONE_MAPPING",[kl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[Xl]:"NEUTRAL_TONE_MAPPING",[Gl]:"CUSTOM_TONE_MAPPING"};function R0(i,e,t,n,s,r){let a=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new tn;d.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new dn([0,2,0,0,2,0],2));let h=new Da({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ut(d,h),v=new qa(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,C=[],E=!1,T=performance.now();this.setSize=function(M,f){a.setSize(M,f),o!==null&&o.setSize(M,f),c!==null&&c.setSize(M,f);for(let b=0;b<C.length;b++){let L=C[b];L.setSize&&L.setSize(M,f)}},this.setEffects=function(M){C=M,E=C.length>0&&C[0].isRenderPass===!0;let f=a.width,b=a.height;C.length>0&&o===null&&(o=new nn(f,b,{type:fn,depthBuffer:!1,stencilBuffer:!1}),c=new nn(f,b,{type:fn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&C.some(S=>S.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new ni(f,b),r===!0&&(l.format=fi,l.type=ls)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let S=0;S<C.length;S++){let I=C[S];I.setSize&&I.setSize(f,b),L&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(l)}},this.begin=function(M,f){if(m||M.toneMapping===Xn&&C.length===0)return!1;if(x=f,f!==null){let b=f.width,L=f.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return E===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Xn,!0},this.hasRenderPass=function(){return E},this.end=function(M){M.toneMapping=g,m=!0;let f=performance.now(),b=(f-T)/1e3;T=f;let L=a,S=o;for(let I=0;I<C.length;I++){let X=C[I];X.enabled!==!1&&(X.render(M,S,L,b),X.needsSwap!==!1&&(L=S,S=S===o?c:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,h.defines={},Ct.getTransfer(p)===kt&&(h.defines.SRGB_TRANSFER="");let I=A0[_];I&&(h.defines[I]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(x),M.render(u,v),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}var Ph=new vn,Ih=new ni(1,1),Lh=new dr(1),Dh=new ar,Nh=new Us,Fh=new hr,ch=[],uh=[],hh=new Float32Array(16),dh=new Float32Array(9),fh=new Float32Array(4);function Ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ch[s];if(r===void 0&&(r=new Float32Array(s),ch[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ko(i,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),hn(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),hn(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),hn(t,e)}}function D0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),hn(t,n)}}function N0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;dh.set(n),i.uniformMatrix3fv(this.addr,!1,dh),hn(t,n)}}function F0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),hn(t,e)}else{if(un(t,n))return;hh.set(n),i.uniformMatrix4fv(this.addr,!1,hh),hn(t,n)}}function U0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),hn(t,e)}}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),hn(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),hn(t,e)}}function k0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),hn(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),hn(t,e)}}function G0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),hn(t,e)}}function Ho(i){return i.version===0&&(i.compareFunction=ic,i.needsUpdate=!0),i}function W0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ho(Ih):r=Ph,t.setTexture2D(e||r,s)}function X0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Nh,s)}function q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ho(Lh):r=Fh,t.setTextureCube(e||r,s)}function Y0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dh,s)}function Z0(i){switch(i){case 5126:return C0;case 35664:return P0;case 35665:return I0;case 35666:return L0;case 35674:return D0;case 35675:return N0;case 35676:return F0;case 5124:case 35670:return U0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return H0;case 36295:return V0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}function K0(i,e){i.uniform1fv(this.addr,e)}function $0(i,e){let t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function J0(i,e){let t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function j0(i,e){let t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Q0(i,e){let t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function eg(i,e){let t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tg(i,e){let t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ng(i,e){i.uniform1iv(this.addr,e)}function ig(i,e){i.uniform2iv(this.addr,e)}function sg(i,e){i.uniform3iv(this.addr,e)}function rg(i,e){i.uniform4iv(this.addr,e)}function ag(i,e){i.uniform1uiv(this.addr,e)}function og(i,e){i.uniform2uiv(this.addr,e)}function lg(i,e){i.uniform3uiv(this.addr,e)}function cg(i,e){i.uniform4uiv(this.addr,e)}function ug(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ho(Ih):a=Ph;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function hg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Nh,r[a])}function dg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ho(Lh):a=Fh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function fg(i,e,t){let n=this.cache,s=e.length,r=ko(t,s);un(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dh,r[a])}function pg(i){switch(i){case 5126:return K0;case 35664:return $0;case 35665:return J0;case 35666:return j0;case 35674:return Q0;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ng;case 35667:case 35671:return ig;case 35668:case 35672:return sg;case 35669:case 35673:return rg;case 5125:return ag;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return fg}}var yc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z0(t.type)}},Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pg(t.type)}},Sc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},vc=/(\w+)(\])?(\[|\.)?/g;function ph(i,e){i.seq.push(e),i.map[e.id]=e}function mg(i,e,t){let n=i.name,s=n.length;for(vc.lastIndex=0;;){let r=vc.exec(n),a=vc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ph(t,l===void 0?new yc(o,i,e):new Mc(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Sc(o),ph(t,h)),t=h}}}var Xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);mg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function mh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gg=37297,vg=0;function xg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var gh=new ht;function _g(i){Ct._getMatrix(gh,Ct.workingColorSpace,i);let e=`mat3( ${gh.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case sr:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+xg(i.getShaderSource(e),o)}else return r}function yg(i,e){let t=_g(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mg={[zl]:"Linear",[kl]:"Reinhard",[Hl]:"Cineon",[Vl]:"ACESFilmic",[Wl]:"AgX",[Xl]:"Neutral",[Gl]:"Custom"};function Sg(i,e){let t=Mg[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fo=new U;function wg(){Ct.getLuminanceCoefficients(Fo);let i=Fo.x.toFixed(4),e=Fo.y.toFixed(4),t=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function Eg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Pr(i){return i!==""}function xh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function _h(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(Ag,Rg)}function Rg(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return wc(t)}var Cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(i){return i.replace(Cg,Pg)}function Pg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Ig={[_r]:"SHADOWMAP_TYPE_PCF",[Hs]:"SHADOWMAP_TYPE_VSM"};function Lg(i){return Ig[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dg={[Yi]:"ENVMAP_MODE_REFRACTION"};function Ng(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Dg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fg={[Bl]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[ku]:"ENVMAP_BLENDING_ADD"};function Ug(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fg[i.combine]||"ENVMAP_BLENDING_NONE"}function Og(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Lg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Ng(t),h=Ug(t),u=bg(t),v=Eg(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Pr).join(`
`),m.length>0&&(m+=`
`)):(_=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),m=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?Mt.tonemapping_pars_fragment:"",t.toneMapping!==Xn?Sg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,yg("linearToOutputTexel",t.outputColorSpace),wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=wc(a),a=xh(a,t),a=_h(a,t),o=wc(o),o=xh(o,t),o=_h(o,t),a=yh(a),o=yh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+a,C=g+m+o,E=mh(s,s.VERTEX_SHADER,x),T=mh(s,s.FRAGMENT_SHADER,C);s.attachShader(p,E),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(S){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",X=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(T)||"",k=I.trim(),V=X.trim(),Z=O.trim(),G=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,T);else{let ne=vh(s,E,"vertex"),ue=vh(s,T,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+k+`
`+ne+`
`+ue)}else k!==""?ut("WebGLProgram: Program Info Log:",k):(V===""||Z==="")&&(H=!1);H&&(S.diagnostics={runnable:G,programLog:k,vertexShader:{log:V,prefix:_},fragmentShader:{log:Z,prefix:m}})}s.deleteShader(E),s.deleteShader(T),f=new Xs(s,p),b=Tg(s,p)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,gg)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vg++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=T,this}var Bg=0,bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ec(e),t.set(e,n)),n}},Ec=class{constructor(e){this.id=Bg++,this.code=e,this.usedTimes=0}};function zg(i){return i===Zi||i===Tr||i===Ar}function kg(i,e,t,n,s,r){let a=new or,o=new bc,c=new Set,l=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return c.add(f),f===0?"uv":`uv${f}`}function p(f,b,L,S,I,X){let O=S.fog,k=I.geometry,V=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?S.environment:null,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,G=e.get(f.envMap||V,Z),H=u[f.type],ne=n.precision;f.precision!==null&&(ne=n.getMaxPrecision(f.precision),ne!==f.precision&&ut("WebGLProgram.getParameters:",f.precision,"not supported, using",ne,"instead."));let ue=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,W=ue!==void 0?ue.length:0,se=0;k.morphAttributes.position!==void 0&&(se=1),k.morphAttributes.normal!==void 0&&(se=2),k.morphAttributes.color!==void 0&&(se=3);let j,N,xe,Q;if(H){let q=gi[H];j=q.vertexShader,N=q.fragmentShader}else{j=f.vertexShader,N=f.fragmentShader;let q=o.getVertexShaderStage(f),oe=o.getFragmentShaderStage(f);o.update(f,q,oe),xe=q.id,Q=oe.id}let le=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),de=I.isInstancedMesh===!0,ze=I.isBatchedMesh===!0,Me=!!f.map,we=!!f.matcap,Ve=!!G,Ee=Ve&&G.isPMREMTexture===!0,He=!!f.aoMap,ke=!!f.lightMap,ft=!!f.bumpMap&&f.wireframe===!1,qe=!!f.normalMap,Je=!!f.displacementMap,Qe=!!f.emissiveMap,pt=!!f.metalnessMap,gt=!!f.roughnessMap,Et=f.anisotropy>0,z=f.clearcoat>0,lt=f.diffuseRoughness>0,mt=f.dispersion>0,St=f.retroreflectivity>0,Fe=f.iridescence>0,Oe=f.sheen>0,Xe=f.transmission>0,nt=Et&&!!f.anisotropyMap,R=z&&!!f.clearcoatMap,y=z&&!!f.clearcoatNormalMap,K=z&&!!f.clearcoatRoughnessMap,ye=lt&&!!f.diffuseRoughnessMap,ae=Fe&&!!f.iridescenceMap,Ie=Fe&&!!f.iridescenceThicknessMap,Pe=Oe&&!!f.sheenColorMap,me=Oe&&!!f.sheenRoughnessMap,ve=!!f.specularMap,Ce=!!f.specularColorMap,Ne=!!f.specularIntensityMap,D=Xe&&!!f.transmissionMap,he=Xe&&!!f.thicknessMap,Ae=!!f.gradientMap,be=!!f.alphaMap,F=f.alphaTest>0,ee=!!f.alphaHash,A=!!f.extensions,P=Xn;f.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(P=i.toneMapping);let Y=Ee?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,$={shaderID:H,shaderType:f.type,shaderName:f.name,vertexShader:j,fragmentShader:N,defines:f.defines,customVertexShaderID:xe,customFragmentShaderID:Q,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:ne,batching:ze,batchingColor:ze&&I._colorsTexture!==null,instancing:de,instancingColor:de&&I.instanceColor!==null,instancingMorph:de&&I.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Me,matcap:we,envMap:Ve,envMapMode:Ve&&G.mapping,envMapPMREM:Ee,envMapMaxLod:Ee?Y.length-1:null,envMapSize:Ee?Y[0].width:null,aoMap:He,lightMap:ke,bumpMap:ft,normalMap:qe,displacementMap:Je,emissiveMap:Qe,normalMapObjectSpace:qe&&f.normalMapType===Gu,normalMapTangentSpace:qe&&f.normalMapType===ec,packedNormalMap:qe&&f.normalMapType===ec&&zg(f.normalMap.format),metalnessMap:pt,roughnessMap:gt,anisotropy:Et,anisotropyMap:nt,clearcoat:z,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:K,diffuseRoughness:lt,diffuseRoughnessMap:ye,dispersion:mt,retroreflection:St,iridescence:Fe,iridescenceMap:ae,iridescenceThicknessMap:Ie,sheen:Oe,sheenColorMap:Pe,sheenRoughnessMap:me,specularMap:ve,specularColorMap:Ce,specularIntensityMap:Ne,transmission:Xe,transmissionMap:D,thicknessMap:he,gradientMap:Ae,opaque:f.transparent===!1&&f.blending===Vs&&f.alphaToCoverage===!1,alphaMap:be,alphaTest:F,alphaHash:ee,combine:f.combine,mapUv:Me&&v(f.map.channel),aoMapUv:He&&v(f.aoMap.channel),lightMapUv:ke&&v(f.lightMap.channel),bumpMapUv:ft&&v(f.bumpMap.channel),normalMapUv:qe&&v(f.normalMap.channel),displacementMapUv:Je&&v(f.displacementMap.channel),emissiveMapUv:Qe&&v(f.emissiveMap.channel),metalnessMapUv:pt&&v(f.metalnessMap.channel),roughnessMapUv:gt&&v(f.roughnessMap.channel),anisotropyMapUv:nt&&v(f.anisotropyMap.channel),clearcoatMapUv:R&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:y&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&v(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&v(f.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(f.sheenRoughnessMap.channel),specularMapUv:ve&&v(f.specularMap.channel),specularColorMapUv:Ce&&v(f.specularColorMap.channel),specularIntensityMapUv:Ne&&v(f.specularIntensityMap.channel),transmissionMapUv:D&&v(f.transmissionMap.channel),thicknessMapUv:he&&v(f.thicknessMap.channel),alphaMapUv:be&&v(f.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(qe||Et),vertexNormals:!!k.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Me||be),fog:!!O,useFog:f.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||k.attributes.normal===void 0&&qe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(q=>q.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:P,decodeVideoTexture:Me&&f.map.isVideoTexture===!0&&Ct.getTransfer(f.map.colorSpace)===kt,decodeVideoTextureEmissive:Qe&&f.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(f.emissiveMap.colorSpace)===kt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===sn,flipSided:f.side===Tn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:A&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(A&&f.extensions.multiDraw===!0||ze)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return $.vertexUv1s=c.has(1),$.vertexUv2s=c.has(2),$.vertexUv3s=c.has(3),c.clear(),$}function _(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let L in f.defines)b.push(L),b.push(f.defines[L]);return f.isRawShaderMaterial===!1&&(m(b,f),g(b,f)),b.push(f.customProgramCacheKey),b.join()}function m(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function g(f,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function x(f){let b=u[f.type],L;if(b){let S=gi[b];L=nh.clone(S.uniforms)}else L=f.uniforms;return L}function C(f,b){let L=d.get(b);return L!==void 0?++L.usedTimes:(L=new Og(i,b,f,s),l.push(L),d.set(b,L)),L}function E(f){if(--f.usedTimes===0){let b=l.indexOf(f);l[b]=l[l.length-1],l.pop(),d.delete(f.cacheKey),f.destroy()}}function T(f){o.remove(f)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:C,releaseProgram:E,releaseShaderCache:T,programs:l,dispose:M}}function Hg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Vg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function wh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let v=0;return u.isInstancedMesh&&(v+=2),u.isSkinnedMesh&&(v+=1),v}function o(u,v,p,_,m,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:v,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=v,x.material=p,x.materialVariant=a(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=m,x.group=g),e++,x}function c(u,v,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let C=o(u,v,p,_,m,g);p.transmission>0?n.push(C):p.transparent===!0?s.push(C):t.push(C)}function l(u,v,p,_,m,g){let x=o(u,v,p,_,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function d(u,v){t.length>1&&t.sort(u||Vg),n.length>1&&n.sort(v||Sh),s.length>1&&s.sort(v||Sh)}function h(){for(let u=e,v=i.length;u<v;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:d}}function Gg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new wh,i.set(n,[a])):s>=r.length?(a=new wh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Wg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new _t};break;case"SpotLight":t={position:new U,direction:new U,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Xg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var qg=0;function Yg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Zg(i){let e=new Wg,t=Xg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new At,a=new At;function o(l){let d=0,h=0,u=0,v=0,p=0,_=0,m=0,g=0,x=0,C=0,E=0,T=0,M=0,f=0,b=0,L=0;l.sort(Yg);for(let I=0,X=l.length;I<X;I++){let O=l[I],k=O.color,V=O.intensity,Z=O.distance,G=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Zi?G=O.shadow.map.texture:G=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)d+=k.r*V,h+=k.g*V,u+=k.b*V;else if(O.isSunLight){let H=e.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ne=O.shadow,ue=t.get(O);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize.copy(ne.mapSize).multiply(ne.getFrameExtents()),n.sunShadow[p]=ue,n.sunShadowMap[p]=G;let W=ne.getViewportCount();for(let se=0;se<W;se++)n.sunShadowMatrix[_+se]=ne.getMatrix(se),n.sunShadowCascade[_+se]=ne._cascadeData[se];_+=W,p++}n.sun[v]=H,v++}else if(O.isDirectionalLight){let H=e.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let ne=O.shadow,ue=t.get(O);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,n.directionalShadow[m]=ue,n.directionalShadowMap[m]=G,n.directionalShadowMatrix[m]=O.shadow.matrix,T++}n.directional[m]=H,m++}else if(O.isSpotLight){let H=e.get(O);H.position.setFromMatrixPosition(O.matrixWorld),H.color.copy(k).multiplyScalar(V),H.distance=Z,H.coneCos=Math.cos(O.angle),H.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),H.decay=O.decay,n.spot[x]=H;let ne=O.shadow;if(O.map&&(n.spotLightMap[b]=O.map,b++,ne.updateMatrices(O),O.castShadow&&L++),n.spotLightMatrix[x]=ne.matrix,O.castShadow){let ue=t.get(O);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,n.spotShadow[x]=ue,n.spotShadowMap[x]=G,f++}x++}else if(O.isRectAreaLight){let H=e.get(O);H.color.copy(k).multiplyScalar(V),H.halfWidth.set(O.width*.5,0,0),H.halfHeight.set(0,O.height*.5,0),n.rectArea[C]=H,C++}else if(O.isPointLight){let H=e.get(O);if(H.color.copy(O.color).multiplyScalar(O.intensity),H.distance=O.distance,H.decay=O.decay,O.castShadow){let ne=O.shadow,ue=t.get(O);ue.shadowIntensity=ne.intensity,ue.shadowBias=ne.bias,ue.shadowNormalBias=ne.normalBias,ue.shadowRadius=ne.radius,ue.shadowMapSize=ne.mapSize,ue.shadowCameraNear=ne.camera.near,ue.shadowCameraFar=ne.camera.far,n.pointShadow[g]=ue,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=O.shadow.matrix,M++}n.point[g]=H,g++}else if(O.isHemisphereLight){let H=e.get(O);H.skyColor.copy(O.color).multiplyScalar(V),H.groundColor.copy(O.groundColor).multiplyScalar(V),n.hemi[E]=H,E++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let S=n.hash;(S.sunLength!==v||S.directionalLength!==m||S.pointLength!==g||S.spotLength!==x||S.rectAreaLength!==C||S.hemiLength!==E||S.numSunShadows!==p||S.numDirectionalShadows!==T||S.numPointShadows!==M||S.numSpotShadows!==f||S.numSpotMaps!==b)&&(n.sun.length=v,n.directional.length=m,n.spot.length=x,n.rectArea.length=C,n.point.length=g,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,S.sunLength=v,S.directionalLength=m,S.pointLength=g,S.spotLength=x,S.rectAreaLength=C,S.hemiLength=E,S.numSunShadows=p,S.numDirectionalShadows=T,S.numPointShadows=M,S.numSpotShadows=f,S.numSpotMaps=b,n.version=qg++)}function c(l,d){let h=0,u=0,v=0,p=0,_=0,m=0,g=d.matrixWorldInverse;for(let x=0,C=l.length;x<C;x++){let E=l[x];if(E.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(g),h++}else if(E.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(E.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let T=n.point[v];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(g),v++}else if(E.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function bh(i){let e=new Zg(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Kg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new bh(i),e.set(s,[o])):r>=a.length?(o=new bh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var $g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`,jg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Qg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Eh=new At,Cr=new U,xc=new U;function ev(i,e,t){let n=new rs,s=new tt,r=new tt,a=new rt,o=new Na,c=new Fa,l={},d=t.maxTextureSize,h={[Xi]:Tn,[Tn]:Xi,[sn]:sn},u=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:$g,fragmentShader:Jg}),v=u.clone();v.defines.HORIZONTAL_PASS=1;let p=new tn;p.setAttribute("position",new Ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let g=this.type;this.render=function(M,f,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Su&&(ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let L=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Pi),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let O=g!==this.type;O&&f.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=M.length;k<V;k++){let Z=M[k],G=Z.shadow;if(G===void 0){ut("WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let H=G.getFrameExtents();s.multiply(H),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/H.x),s.x=r.x*H.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/H.y),s.y=r.y*H.y,G.mapSize.y=r.y));let ne=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=ne,G.map===null||O===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Hs){if(Z.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new nn(s.x,s.y,{format:Zi,type:fn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),G.map.texture.name=Z.name+".shadowMap",G.map.depthTexture=new ni(s.x,s.y,Cn),G.map.depthTexture.name=Z.name+".shadowMapDepth",G.map.depthTexture.format=ui,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Bt,G.map.depthTexture.magFilter=Bt}else Z.isPointLight?(G.map=new Ir(s.x),G.map.depthTexture=new dr(s.x,zn)):(G.map=new nn(s.x,s.y),G.map.depthTexture=new ni(s.x,s.y,zn)),G.map.depthTexture.name=Z.name+".shadowMap",G.map.depthTexture.format=ui,this.type===_r?(G.map.depthTexture.compareFunction=ne?nc:tc,G.map.depthTexture.minFilter=Vt,G.map.depthTexture.magFilter=Vt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Bt,G.map.depthTexture.magFilter=Bt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let ue=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Z.isPointLight!==!0&&G.updateMatrices(Z,b);let W=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let se=0;se<ue;se++){let j=G.getCamera(se);if(Z.isPointLight){let N=G.camera,xe=G.matrix,Q=Z.distance||N.far;Q!==N.far&&(N.far=Q,N.updateProjectionMatrix()),Cr.setFromMatrixPosition(Z.matrixWorld),N.position.copy(Cr),xc.copy(N.position),xc.add(jg[se]),N.up.copy(Qg[se]),N.lookAt(xc),N.updateMatrixWorld(),xe.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Eh.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Eh,N.coordinateSystem,N.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,se),i.clear();else{se===0&&(i.setRenderTarget(G.map),i.clear());let N=G.getViewport(se);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),X.viewport(a)}n=G.getFrustum(se),E(f,b,j,Z,W,this.type)}G.isPointLightShadow!==!0&&this.type===Hs&&x(G,b),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,S,I)};function x(M,f){let b=e.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,v.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,v.needsUpdate=!0),M.mapPass===null?M.mapPass=new nn(s.x,s.y,{format:Zi,type:fn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(f,null,b,u,_,null),v.uniforms.shadow_pass.value=M.mapPass.texture,v.uniforms.resolution.value.set(M.map.width,M.map.height),v.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(f,null,b,v,_,null)}function C(M,f,b,L){let S=null,I=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)S=I;else if(S=b.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let X=S.uuid,O=f.uuid,k=l[X];k===void 0&&(k={},l[X]=k);let V=k[O];V===void 0&&(V=S.clone(),k[O]=V,f.addEventListener("dispose",T)),S=V}if(S.visible=f.visible,S.wireframe=f.wireframe,L===Hs?S.side=f.shadowSide!==null?f.shadowSide:f.side:S.side=f.shadowSide!==null?f.shadowSide:h[f.side],S.alphaMap=f.alphaMap,S.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,S.map=f.map,S.clipShadows=f.clipShadows,S.clippingPlanes=f.clippingPlanes,S.clipIntersection=f.clipIntersection,S.displacementMap=f.displacementMap,S.displacementScale=f.displacementScale,S.displacementBias=f.displacementBias,S.wireframeLinewidth=f.wireframeLinewidth,S.linewidth=f.linewidth,b.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let X=i.properties.get(S);X.light=b}return S}function E(M,f,b,L,S,I){if(M.visible===!1)return;if(M.layers.test(S)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&I===Hs)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let k=e.update(M),V=M.material;if(Array.isArray(V)){let Z=k.groups;for(let G=0,H=Z.length;G<H;G++){let ne=Z[G],ue=V[ne.materialIndex];if(ue&&ue.visible){let W=C(M,ue,L,I);M.onBeforeShadow(i,M,f,b,k,W,ne),i.renderBufferDirect(b,null,k,W,M,ne),M.onAfterShadow(i,M,f,b,k,W,ne)}}}else if(V.visible){let Z=C(M,V,L,I);M.onBeforeShadow(i,M,f,b,k,Z,null),i.renderBufferDirect(b,null,k,Z,M,null),M.onAfterShadow(i,M,f,b,k,Z,null)}}let O=M.children;for(let k=0,V=O.length;k<V;k++)E(O[k],f,b,L,S,I)}function T(M){M.target.removeEventListener("dispose",T);for(let b in l){let L=l[b],S=M.target.uuid;S in L&&(L[S].dispose(),delete L[S])}}}function tv(i,e){function t(){let D=!1,he=new rt,Ae=null,be=new rt(0,0,0,0);return{setMask:function(F){Ae!==F&&!D&&(i.colorMask(F,F,F,F),Ae=F)},setLocked:function(F){D=F},setClear:function(F,ee,A,P,Y){Y===!0&&(F*=P,ee*=P,A*=P),he.set(F,ee,A,P),be.equals(he)===!1&&(i.clearColor(F,ee,A,P),be.copy(he))},reset:function(){D=!1,Ae=null,be.set(-1,0,0,0)}}}function n(){let D=!1,he=!1,Ae=null,be=null,F=null;return{setReversed:function(ee){if(he!==ee){let A=e.get("EXT_clip_control");ee?A.clipControlEXT(A.LOWER_LEFT_EXT,A.ZERO_TO_ONE_EXT):A.clipControlEXT(A.LOWER_LEFT_EXT,A.NEGATIVE_ONE_TO_ONE_EXT),he=ee;let P=F;F=null,this.setClear(P)}},getReversed:function(){return he},setTest:function(ee){ee?fe(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(ee){Ae!==ee&&!D&&(i.depthMask(ee),Ae=ee)},setFunc:function(ee){if(he&&(ee=eh[ee]),be!==ee){switch(ee){case xa:i.depthFunc(i.NEVER);break;case Ps:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case Is:i.depthFunc(i.LEQUAL);break;case ya:i.depthFunc(i.EQUAL);break;case Ma:i.depthFunc(i.GEQUAL);break;case Sa:i.depthFunc(i.GREATER);break;case wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=ee}},setLocked:function(ee){D=ee},setClear:function(ee){F!==ee&&(F=ee,he&&(ee=1-ee),i.clearDepth(ee))},reset:function(){D=!1,Ae=null,be=null,F=null,he=!1}}}function s(){let D=!1,he=null,Ae=null,be=null,F=null,ee=null,A=null,P=null,Y=null;return{setTest:function($){D||($?fe(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function($){he!==$&&!D&&(i.stencilMask($),he=$)},setFunc:function($,q,oe){(Ae!==$||be!==q||F!==oe)&&(i.stencilFunc($,q,oe),Ae=$,be=q,F=oe)},setOp:function($,q,oe){(ee!==$||A!==q||P!==oe)&&(i.stencilOp($,q,oe),ee=$,A=q,P=oe)},setLocked:function($){D=$},setClear:function($){Y!==$&&(i.clearStencil($),Y=$)},reset:function(){D=!1,he=null,Ae=null,be=null,F=null,ee=null,A=null,P=null,Y=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,d={},h={},u={},v=new WeakMap,p=[],_=null,m=!1,g=null,x=null,C=null,E=null,T=null,M=null,f=null,b=new _t(0,0,0),L=0,S=!1,I=null,X=null,O=null,k=null,V=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,H=0,ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(ne)[1]),G=H>=1):ne.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),G=H>=2);let ue=null,W={},se=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),N=new rt().fromArray(se),xe=new rt().fromArray(j);function Q(D,he,Ae,be){let F=new Uint8Array(4),ee=i.createTexture();i.bindTexture(D,ee),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let A=0;A<Ae;A++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,F):i.texImage2D(he+A,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,F);return ee}let le={};le[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(Is),qe(!1),Je(Nl),fe(i.CULL_FACE),ke(Pi);function fe(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function de(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function ze(D,he){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===he&&u[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),u[i.DRAW_FRAMEBUFFER]=he,u[i.READ_FRAMEBUFFER]=he,!0):u[D]===he?!1:(i.bindFramebuffer(D,he),u[D]=he,!0)}function Me(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function we(D,he){let Ae=p,be=!1;if(D){Ae=v.get(he),Ae===void 0&&(Ae=[],v.set(he,Ae));let F=D.textures;if(Ae.length!==F.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,A=F.length;ee<A;ee++)Ae[ee]=i.COLOR_ATTACHMENT0+ee;Ae.length=F.length,be=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,be=!0);be&&i.drawBuffers(Ae)}function Ve(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let Ee={[Ii]:i.FUNC_ADD,[wu]:i.FUNC_SUBTRACT,[bu]:i.FUNC_REVERSE_SUBTRACT};Ee[Eu]=i.MIN,Ee[Tu]=i.MAX;let He={[Au]:i.ZERO,[ii]:i.ONE,[Ru]:i.SRC_COLOR,[Ol]:i.SRC_ALPHA,[Nu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Cu]:i.ONE_MINUS_SRC_COLOR,[Li]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function ke(D,he,Ae,be,F,ee,A,P,Y,$){if(D===Pi){m===!0&&(de(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),D!==qi){if(D!==g||$!==S){if((x!==Ii||T!==Ii)&&(i.blendEquation(i.FUNC_ADD),x=Ii,T=Ii),$)switch(D){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case Fl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ul:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",D);break}else switch(D){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fl:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ul:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",D);break}C=null,E=null,M=null,f=null,b.set(0,0,0),L=0,g=D,S=$}return}F=F||he,ee=ee||Ae,A=A||be,(he!==x||F!==T)&&(i.blendEquationSeparate(Ee[he],Ee[F]),x=he,T=F),(Ae!==C||be!==E||ee!==M||A!==f)&&(i.blendFuncSeparate(He[Ae],He[be],He[ee],He[A]),C=Ae,E=be,M=ee,f=A),(P.equals(b)===!1||Y!==L)&&(i.blendColor(P.r,P.g,P.b,Y),b.copy(P),L=Y),g=D,S=!1}function ft(D,he){D.side===sn?de(i.CULL_FACE):fe(i.CULL_FACE);let Ae=D.side===Tn;he&&(Ae=!Ae),qe(Ae),D.blending===Vs&&D.transparent===!1?ke(Pi):ke(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let be=D.stencilWrite;o.setTest(be),be&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),pt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(D){I!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),I=D)}function Je(D){D!==yu?(fe(i.CULL_FACE),D!==X&&(D===Nl?i.cullFace(i.BACK):D===Mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),X=D}function Qe(D){D!==O&&(G&&i.lineWidth(D),O=D)}function pt(D,he,Ae){D?(fe(i.POLYGON_OFFSET_FILL),(k!==he||V!==Ae)&&(k=he,V=Ae,a.getReversed()&&(he=-he,Ae=-Ae),i.polygonOffset(he,Ae))):de(i.POLYGON_OFFSET_FILL)}function gt(D){D?fe(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function Et(D){D===void 0&&(D=i.TEXTURE0+Z-1),ue!==D&&(i.activeTexture(D),ue=D)}function z(D,he,Ae){Ae===void 0&&(ue===null?Ae=i.TEXTURE0+Z-1:Ae=ue);let be=W[Ae];be===void 0&&(be={type:void 0,texture:void 0},W[Ae]=be),(be.type!==D||be.texture!==he)&&(ue!==Ae&&(i.activeTexture(Ae),ue=Ae),i.bindTexture(D,he||le[D]),be.type=D,be.texture=he)}function lt(){let D=W[ue];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function mt(){try{i.compressedTexImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function Xe(){try{i.compressedTexSubImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function nt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function y(){try{i.texStorage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function K(){try{i.texImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function ye(){try{i.texImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function ae(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function Ie(D,he){h[D]!==he&&(i.pixelStorei(D,he),h[D]=he)}function Pe(D){N.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),N.copy(D))}function me(D){xe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),xe.copy(D))}function ve(D,he){let Ae=l.get(he);Ae===void 0&&(Ae=new WeakMap,l.set(he,Ae));let be=Ae.get(D);be===void 0&&(be=i.getUniformBlockIndex(he,D.name),i.uniformBlockBinding(he,be,be),Ae.set(D,be))}function Ce(D,he,Ae){let F=l.get(he).get(D);c[F]!==Ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,F,Ae),c[F]=Ae)}function Ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},ue=null,W={},u={},c={},v=new WeakMap,p=[],_=null,m=!1,g=null,x=null,C=null,E=null,T=null,M=null,f=null,b=new _t(0,0,0),L=0,S=!1,I=null,X=null,O=null,k=null,V=null,N.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:de,bindFramebuffer:ze,getBoundFramebuffer:Me,drawBuffers:we,useProgram:Ve,setBlending:ke,setMaterial:ft,setFlipSided:qe,setCullFace:Je,setLineWidth:Qe,setPolygonOffset:pt,setScissorTest:gt,activeTexture:Et,bindTexture:z,unbindTexture:lt,compressedTexImage2D:mt,compressedTexImage3D:St,texImage2D:K,texImage3D:ye,pixelStorei:Ie,getParameter:ae,updateUBOMapping:ve,uniformBlockBinding:Ce,texStorage2D:R,texStorage3D:y,texSubImage2D:Fe,texSubImage3D:Oe,compressedTexSubImage2D:Xe,compressedTexSubImage3D:nt,scissor:Pe,viewport:me,reset:Ne}}function nv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,d=new WeakMap,h=new Set,u,v=new WeakMap,p=new Set,_=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,y){return m?new OffscreenCanvas(R,y):Ds("canvas")}function x(R,y,K){let ye=1,ae=nt(R);if((ae.width>K||ae.height>K)&&(ye=K/Math.max(ae.width,ae.height)),ye<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Ie=Math.floor(ye*ae.width),Pe=Math.floor(ye*ae.height);u===void 0&&(u=g(Ie,Pe));let me=y?g(Ie,Pe):u;return me.width=Ie,me.height=Pe,me.getContext("2d").drawImage(R,0,0,Ie,Pe),ut("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Ie+"x"+Pe+")."),me}else return"data"in R&&ut("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),R;return R}function C(R){return R.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function E(R){i.generateMipmap(R)}function T(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,y,K,ye,ae,Ie=!1){if(R!==null){if(i[R]!==void 0)return i[R];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Pe;ye&&(Pe=e.get("EXT_texture_norm16"),Pe||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=y;if(y===i.RED&&(K===i.FLOAT&&(me=i.R32F),K===i.HALF_FLOAT&&(me=i.R16F),K===i.UNSIGNED_BYTE&&(me=i.R8),K===i.UNSIGNED_SHORT&&Pe&&(me=Pe.R16_EXT),K===i.SHORT&&Pe&&(me=Pe.R16_SNORM_EXT)),y===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(me=i.R8UI),K===i.UNSIGNED_SHORT&&(me=i.R16UI),K===i.UNSIGNED_INT&&(me=i.R32UI),K===i.BYTE&&(me=i.R8I),K===i.SHORT&&(me=i.R16I),K===i.INT&&(me=i.R32I)),y===i.RG&&(K===i.FLOAT&&(me=i.RG32F),K===i.HALF_FLOAT&&(me=i.RG16F),K===i.UNSIGNED_BYTE&&(me=i.RG8),K===i.UNSIGNED_SHORT&&Pe&&(me=Pe.RG16_EXT),K===i.SHORT&&Pe&&(me=Pe.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(me=i.RG8UI),K===i.UNSIGNED_SHORT&&(me=i.RG16UI),K===i.UNSIGNED_INT&&(me=i.RG32UI),K===i.BYTE&&(me=i.RG8I),K===i.SHORT&&(me=i.RG16I),K===i.INT&&(me=i.RG32I)),y===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(me=i.RGB8UI),K===i.UNSIGNED_SHORT&&(me=i.RGB16UI),K===i.UNSIGNED_INT&&(me=i.RGB32UI),K===i.BYTE&&(me=i.RGB8I),K===i.SHORT&&(me=i.RGB16I),K===i.INT&&(me=i.RGB32I)),y===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),K===i.UNSIGNED_INT&&(me=i.RGBA32UI),K===i.BYTE&&(me=i.RGBA8I),K===i.SHORT&&(me=i.RGBA16I),K===i.INT&&(me=i.RGBA32I)),y===i.RGB&&(K===i.UNSIGNED_SHORT&&Pe&&(me=Pe.RGB16_EXT),K===i.SHORT&&Pe&&(me=Pe.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),y===i.RGBA){let ve=Ie?sr:Ct.getTransfer(ae);K===i.FLOAT&&(me=i.RGBA32F),K===i.HALF_FLOAT&&(me=i.RGBA16F),K===i.UNSIGNED_BYTE&&(me=ve===kt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Pe&&(me=Pe.RGBA16_EXT),K===i.SHORT&&Pe&&(me=Pe.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function f(R,y){let K;return R?y===null||y===zn||y===ls?K=i.DEPTH24_STENCIL8:y===Cn?K=i.DEPTH32F_STENCIL8:y===Gs&&(K=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zn||y===ls?K=i.DEPTH_COMPONENT24:y===Cn?K=i.DEPTH_COMPONENT32F:y===Gs&&(K=i.DEPTH_COMPONENT16),K}function b(R,y){return C(R)===!0||R.isFramebufferTexture&&R.minFilter!==Bt&&R.minFilter!==Vt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function L(R){let y=new WeakRef(R);n.get(R).__ref=y,p.add(y),_.register(R,y,y)}function S(R){let y=n.get(R).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function I(R){O(R.target)}function X(R){k(R.target)}function O(R){R.removeEventListener("dispose",I),S(R),Z(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&h.delete(R)}function k(R){R.removeEventListener("dispose",X),S(R),H(R)}function V(){for(let R of p){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?k(y):O(y))}p.clear(),h.clear()}function Z(R){let y=n.get(R);if(y.__webglInit===void 0)return;let K=R.source,ye=v.get(K);if(ye){let ae=ye[y.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&G(R),Object.keys(ye).length===0&&v.delete(K)}n.remove(R)}function G(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let K=R.source,ye=v.get(K);delete ye[y.__cacheKey],a.memory.textures--}function H(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let K=R.depthTexture;if(K&&K.renderTarget===R&&O(K),R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(y.__webglFramebuffer[ae]))for(let Ie=0;Ie<y.__webglFramebuffer[ae].length;Ie++)i.deleteFramebuffer(y.__webglFramebuffer[ae][Ie]);else i.deleteFramebuffer(y.__webglFramebuffer[ae]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ae])}else{if(Array.isArray(y.__webglFramebuffer))for(let ae=0;ae<y.__webglFramebuffer.length;ae++)i.deleteFramebuffer(y.__webglFramebuffer[ae]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ae=0;ae<y.__webglColorRenderbuffer.length;ae++)y.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ae]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ye=R.textures;for(let ae=0,Ie=ye.length;ae<Ie;ae++){let Pe=n.get(ye[ae]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),a.memory.textures--),n.remove(ye[ae])}n.remove(R)}let ne=0;function ue(){ne=0}function W(){return ne}function se(R){ne=R}function j(){let R=ne;return R>=s.maxTextures&&ut("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),ne+=1,R}function N(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function xe(R,y){let K=n.get(R);if(R.isVideoTexture&&Oe(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&K.__version!==R.version){let ye=R.image;if(ye===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ke(K,R,y);return}}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+y)}function Q(R,y){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){ke(K,R,y);return}else R.isExternalTexture&&(K.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+y)}function le(R,y){let K=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&K.__version!==R.version){ke(K,R,y);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+y)}function fe(R,y){let K=n.get(R);if(R.version>0&&K.__version!==R.version){ft(K,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+y)}let de={[Ls]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},ze={[Bt]:i.NEAREST,[Ka]:i.NEAREST_MIPMAP_NEAREST,[Yl]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[Hu]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},Me={[Xu]:i.NEVER,[ic]:i.ALWAYS,[qu]:i.LESS,[tc]:i.LEQUAL,[Yu]:i.EQUAL,[nc]:i.GEQUAL,[Zu]:i.GREATER,[Ku]:i.NOTEQUAL};function we(R,y){let K=y.magFilter,ye=y.minFilter;if(y.type===Cn&&y.format!==ui&&y.format!==fi&&e.has("OES_texture_float_linear")===!1&&((K!==Bt||ye!==Bt&&ye!==Ka)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=Bt,ye=ye!==Bt&&ye!==Vt&&y.mipmaps.length>0?Ka:Bt),i.texParameteri(R,i.TEXTURE_WRAP_S,de[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,de[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,de[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ze[K]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ze[ye]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Me[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Bt||y.minFilter!==Yl&&y.minFilter!==Bn||y.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ve(R,y){let K=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",I),L(y));let ye=y.source,ae=v.get(ye);ae===void 0&&(ae={},v.set(ye,ae));let Ie=N(y);if(Ie!==R.__cacheKey){ae[Ie]===void 0&&(ae[Ie]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ae[Ie].usedTimes++;let Pe=ae[R.__cacheKey];Pe!==void 0&&(ae[R.__cacheKey].usedTimes--,Pe.usedTimes===0&&G(y)),R.__cacheKey=Ie,R.__webglTexture=ae[Ie].texture}return K}function Ee(R,y,K){return Math.floor(Math.floor(R/K)/y)}function He(R,y,K,ye){let Ie=R.updateRanges;if(Ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,K,ye,y.data);else{Ie.sort((Ne,D)=>Ne.start-D.start);let Pe=0;for(let Ne=1;Ne<Ie.length;Ne++){let D=Ie[Pe],he=Ie[Ne],Ae=D.start+D.count,be=Ee(he.start,y.width,4),F=Ee(D.start,y.width,4);he.start<=Ae+1&&be===F&&Ee(he.start+he.count-1,y.width,4)===be?D.count=Math.max(D.count,he.start+he.count-D.start):(++Pe,Ie[Pe]=he)}Ie.length=Pe+1;let me=t.getParameter(i.UNPACK_ROW_LENGTH),ve=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ne=0,D=Ie.length;Ne<D;Ne++){let he=Ie[Ne],Ae=Math.floor(he.start/4),be=Math.ceil(he.count/4),F=Ae%y.width,ee=Math.floor(Ae/y.width),A=be,P=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,F),t.pixelStorei(i.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(i.TEXTURE_2D,0,F,ee,A,P,K,ye,y.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function ke(R,y,K){let ye=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ye=i.TEXTURE_3D);let ae=Ve(R,y),Ie=y.source;t.bindTexture(ye,R.__webglTexture,i.TEXTURE0+K);let Pe=n.get(Ie);if(Ie.version!==Pe.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let P=Ct.getPrimaries(Ct.workingColorSpace),Y=y.colorSpace===cn?null:Ct.getPrimaries(y.colorSpace),$=y.colorSpace===cn||P===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ve=x(y.image,!1,s.maxTextureSize);ve=Xe(y,ve);let Ce=r.convert(y.format,y.colorSpace),Ne=r.convert(y.type),D=M(y.internalFormat,Ce,Ne,y.normalized,y.colorSpace,y.isVideoTexture);we(ye,y);let he,Ae=y.mipmaps,be=y.isVideoTexture!==!0,F=Pe.__version===void 0||ae===!0,ee=Ie.dataReady,A=b(y,ve);if(y.isDepthTexture)D=f(y.format===fi,y.type),F&&(be?t.texStorage2D(i.TEXTURE_2D,1,D,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,D,ve.width,ve.height,0,Ce,Ne,null));else if(y.isDataTexture)if(Ae.length>0){be&&F&&t.texStorage2D(i.TEXTURE_2D,A,D,Ae[0].width,Ae[0].height);for(let P=0,Y=Ae.length;P<Y;P++)he=Ae[P],be?ee&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,he.width,he.height,Ce,Ne,he.data):t.texImage2D(i.TEXTURE_2D,P,D,he.width,he.height,0,Ce,Ne,he.data);y.generateMipmaps=!1}else be?(F&&t.texStorage2D(i.TEXTURE_2D,A,D,ve.width,ve.height),ee&&He(y,ve,Ce,Ne)):t.texImage2D(i.TEXTURE_2D,0,D,ve.width,ve.height,0,Ce,Ne,ve.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){be&&F&&t.texStorage3D(i.TEXTURE_2D_ARRAY,A,D,Ae[0].width,Ae[0].height,ve.depth);for(let P=0,Y=Ae.length;P<Y;P++)if(he=Ae[P],y.format!==pn)if(Ce!==null)if(be){if(ee)if(y.layerUpdates.size>0){let $=hc(he.width,he.height,y.format,y.type);for(let q of y.layerUpdates){let oe=he.data.subarray(q*$/he.data.BYTES_PER_ELEMENT,(q+1)*$/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,q,he.width,he.height,1,Ce,oe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,he.width,he.height,ve.depth,Ce,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,P,D,he.width,he.height,ve.depth,0,he.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,he.width,he.height,ve.depth,Ce,Ne,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,P,D,he.width,he.height,ve.depth,0,Ce,Ne,he.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{be&&F&&t.texStorage2D(i.TEXTURE_2D,A,D,Ae[0].width,Ae[0].height);for(let P=0,Y=Ae.length;P<Y;P++)he=Ae[P],y.format!==pn?Ce!==null?be?ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,P,0,0,he.width,he.height,Ce,he.data):t.compressedTexImage2D(i.TEXTURE_2D,P,D,he.width,he.height,0,he.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?ee&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,he.width,he.height,Ce,Ne,he.data):t.texImage2D(i.TEXTURE_2D,P,D,he.width,he.height,0,Ce,Ne,he.data)}else if(y.isDataArrayTexture)if(be){if(F&&t.texStorage3D(i.TEXTURE_2D_ARRAY,A,D,ve.width,ve.height,ve.depth),ee)if(y.layerUpdates.size>0){let P=hc(ve.width,ve.height,y.format,y.type);for(let Y of y.layerUpdates){let $=ve.data.subarray(Y*P/ve.data.BYTES_PER_ELEMENT,(Y+1)*P/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,ve.width,ve.height,1,Ce,Ne,$)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,Ce,Ne,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ve.width,ve.height,ve.depth,0,Ce,Ne,ve.data);else if(y.isData3DTexture)be?(F&&t.texStorage3D(i.TEXTURE_3D,A,D,ve.width,ve.height,ve.depth),ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,Ce,Ne,ve.data)):t.texImage3D(i.TEXTURE_3D,0,D,ve.width,ve.height,ve.depth,0,Ce,Ne,ve.data);else if(y.isFramebufferTexture){if(F)if(be)t.texStorage2D(i.TEXTURE_2D,A,D,ve.width,ve.height);else{let P=ve.width,Y=ve.height;for(let $=0;$<A;$++)t.texImage2D(i.TEXTURE_2D,$,D,P,Y,0,Ce,Ne,null),P>>=1,Y>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let P=i.canvas;if(P.getAttribute("content")!=="drawable"&&P.setAttribute("content","drawable"),ve.hasAttribute("drawable")||ve.setAttribute("drawable",""),ve.parentNode!==P){P.appendChild(ve),h.add(y),P.onpaint=oe=>{let Re=oe.changedElements;for(let J of h)Re.includes(J.image)&&(J.needsUpdate=!0)},P.requestPaint();return}let Y;try{Y=P.getElementImageDefaultSize(ve)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;P.requestPaint();return}let $=Math.ceil(Y.width),q=Math.ceil(Y.height);if($===0||q===0)return;(F||R.__width!==$||R.__height!==q)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$,q,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=$,R.__height=q),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ve,{width:$,height:q}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(be&&F){let P=nt(Ae[0]);t.texStorage2D(i.TEXTURE_2D,A,D,P.width,P.height)}for(let P=0,Y=Ae.length;P<Y;P++)he=Ae[P],be?ee&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,Ce,Ne,he):t.texImage2D(i.TEXTURE_2D,P,D,Ce,Ne,he);y.generateMipmaps=!1}else if(be){if(F){let P=nt(ve);t.texStorage2D(i.TEXTURE_2D,A,D,P.width,P.height)}ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ne,ve)}else t.texImage2D(i.TEXTURE_2D,0,D,Ce,Ne,ve);C(y)&&y.mipmapsAutoUpdate===!0&&E(ye),Pe.__version=Ie.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ft(R,y,K){if(y.image.length!==6)return;let ye=Ve(R,y),ae=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+K);let Ie=n.get(ae);if(ae.version!==Ie.__version||ye===!0){t.activeTexture(i.TEXTURE0+K);let Pe=Ct.getPrimaries(Ct.workingColorSpace),me=y.colorSpace===cn?null:Ct.getPrimaries(y.colorSpace),ve=y.colorSpace===cn||Pe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let Ce=y.isCompressedTexture||y.image[0].isCompressedTexture,Ne=y.image[0]&&y.image[0].isDataTexture,D=[];for(let q=0;q<6;q++)!Ce&&!Ne?D[q]=x(y.image[q],!0,s.maxCubemapSize):D[q]=Ne?y.image[q].image:y.image[q],D[q]=Xe(y,D[q]);let he=D[0],Ae=r.convert(y.format,y.colorSpace),be=r.convert(y.type),F=M(y.internalFormat,Ae,be,y.normalized,y.colorSpace),ee=y.isVideoTexture!==!0,A=Ie.__version===void 0||ye===!0,P=ae.dataReady,Y=b(y,he);we(i.TEXTURE_CUBE_MAP,y);let $;if(y.isDepthTexture){if(F=f(y.format===fi,y.type),A)if(ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,F,he.width,he.height);else for(let q=0;q<6;q++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,F,he.width,he.height,0,Ae,be,null)}else if(Ce){ee&&A&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,F,he.width,he.height);for(let q=0;q<6;q++){$=D[q].mipmaps;for(let oe=0;oe<$.length;oe++){let Re=$[oe];y.format!==pn?Ae!==null?ee?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,oe,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,oe,F,Re.width,Re.height,0,Re.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,oe,0,0,Re.width,Re.height,Ae,be,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,oe,F,Re.width,Re.height,0,Ae,be,Re.data)}}}else{if($=y.mipmaps,ee&&A){$.length>0&&Y++;let q=nt(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Y,F,q.width,q.height)}for(let q=0;q<6;q++)if(Ne){ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,D[q].width,D[q].height,Ae,be,D[q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,F,D[q].width,D[q].height,0,Ae,be,D[q].data);for(let oe=0;oe<$.length;oe++){let J=$[oe].image[q].image;ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,oe+1,0,0,J.width,J.height,Ae,be,J.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,oe+1,F,J.width,J.height,0,Ae,be,J.data)}}else{ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,Ae,be,D[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,F,Ae,be,D[q]);for(let oe=0;oe<$.length;oe++){let Re=$[oe];ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,oe+1,0,0,Ae,be,Re.image[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,oe+1,F,Ae,be,Re.image[q])}}}C(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Ie.__version=ae.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function qe(R,y,K,ye,ae,Ie){let Pe=r.convert(K.format,K.colorSpace),me=r.convert(K.type),ve=M(K.internalFormat,Pe,me,K.normalized,K.colorSpace),Ce=n.get(y),Ne=n.get(K);if(Ne.__renderTarget=y,!Ce.__hasExternalTextures){let D=Math.max(1,y.width>>Ie),he=Math.max(1,y.height>>Ie);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Ie,ve,D,he,y.depth,0,Pe,me,null):t.texImage2D(ae,Ie,ve,D,he,0,Pe,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ae,Ne.__webglTexture,0,St(y)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,ae,Ne.__webglTexture,Ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(R,y,K){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let ye=y.depthTexture,ae=ye&&ye.isDepthTexture?ye.type:null,Ie=f(y.stencilBuffer,ae),Pe=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(y),Ie,y.width,y.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(y),Ie,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,R)}else{let ye=y.textures;for(let ae=0;ae<ye.length;ae++){let Ie=ye[ae],Pe=r.convert(Ie.format,Ie.colorSpace),me=r.convert(Ie.type),ve=M(Ie.internalFormat,Pe,me,Ie.normalized,Ie.colorSpace);Fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St(y),ve,y.width,y.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,St(y),ve,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ve,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(R,y,K){let ye=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(y.depthTexture);ae.__renderTarget=y;let Ie=ye?y.depthTexture.image[0]:y.depthTexture.image;(!ae.__webglTexture||Ie.width!==y.width||Ie.height!==y.height)&&(Ie.width=y.width,Ie.height=y.height,y.depthTexture.needsUpdate=!0),ye?fe(y.depthTexture,0):xe(y.depthTexture,0);let Pe=ae.__webglTexture,me=St(y),ve=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Ce=y.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ui)Fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ve,Pe,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ve,Pe,0);else if(y.depthTexture.format===fi)Fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ve,Pe,0,me):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ve,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(R){let y=n.get(R),K=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ye=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ye){let ae=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ye.removeEventListener("dispose",ae)};ye.addEventListener("dispose",ae),y.__depthDisposeCallback=ae}y.__boundDepthTexture=ye}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(K)for(let ye=0;ye<6;ye++)Qe(y.__webglFramebuffer[ye],R,ye);else R.texture.mipmaps.length>0?Qe(y.__webglFramebuffer[0],R,0):Qe(y.__webglFramebuffer,R,0);else if(K){y.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ye]),y.__webglDepthbuffer[ye]===void 0)y.__webglDepthbuffer[ye]=i.createRenderbuffer(),Je(y.__webglDepthbuffer[ye],R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=y.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ie)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Je(y.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(R,y,K){let ye=n.get(R);y!==void 0&&qe(ye.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&pt(R)}function Et(R){let y=R.texture,K=n.get(R),ye=n.get(y);R.addEventListener("dispose",X),L(R);let ae=R.textures,Ie=R.isWebGLCubeRenderTarget===!0,Pe=ae.length>1;if(Pe||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=y.version,a.memory.textures++),Ie){K.__webglFramebuffer=[];for(let me=0;me<6;me++)if(y.mipmaps.length>0){K.__webglFramebuffer[me]=[];for(let ve=0;ve<y.mipmaps.length;ve++)K.__webglFramebuffer[me][ve]=i.createFramebuffer()}else K.__webglFramebuffer[me]=i.createFramebuffer()}else{if(y.mipmaps.length>0){K.__webglFramebuffer=[];for(let me=0;me<y.mipmaps.length;me++)K.__webglFramebuffer[me]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let me=0,ve=ae.length;me<ve;me++){let Ce=n.get(ae[me]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Fe(R)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let me=0;me<ae.length;me++){let ve=ae[me];K.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[me]);let Ce=r.convert(ve.format,ve.colorSpace),Ne=r.convert(ve.type),D=M(ve.internalFormat,Ce,Ne,ve.normalized,ve.colorSpace,R.isXRRenderTarget===!0),he=St(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,K.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(K.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),we(i.TEXTURE_CUBE_MAP,y);for(let me=0;me<6;me++)if(y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)qe(K.__webglFramebuffer[me][ve],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ve);else qe(K.__webglFramebuffer[me],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);C(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let me=0,ve=ae.length;me<ve;me++){let Ce=ae[me],Ne=n.get(Ce),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,Ne.__webglTexture),we(D,Ce),qe(K.__webglFramebuffer,R,Ce,i.COLOR_ATTACHMENT0+me,D,0),C(Ce)&&E(D)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ye.__webglTexture),we(me,y),y.mipmaps.length>0)for(let ve=0;ve<y.mipmaps.length;ve++)qe(K.__webglFramebuffer[ve],R,y,i.COLOR_ATTACHMENT0,me,ve);else qe(K.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,me,0);C(y)?E(me):y.mipmaps.length>0&&i.texParameteri(me,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&pt(R)}function z(R){let y=R.textures;for(let K=0,ye=y.length;K<ye;K++){let ae=y[K];if(C(ae)&&ae.mipmapsAutoUpdate===!0){let Ie=T(R),Pe=n.get(ae).__webglTexture;t.bindTexture(Ie,Pe),E(Ie),t.unbindTexture()}}}let lt=[];function mt(R){if(R.samples>0){if(Fe(R)===!1){let y=R.textures,K=R.width,ye=R.height,ae=i.COLOR_BUFFER_BIT,Ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(R),me=y.length>1;if(me)for(let Ce=0;Ce<y.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ce=0;Ce<y.length;Ce++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let Ne=n.get(y[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ne,0)}i.blitFramebuffer(0,0,K,ye,0,0,K,ye,ae,i.NEAREST),c===!0&&(lt.length=0,lt.push(i.COLOR_ATTACHMENT0+Ce),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&lt.push(Ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let Ce=0;Ce<y.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ce]);let Ne=n.get(y[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ne,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function St(R){return Math.min(s.maxSamples,R.samples)}function Fe(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Oe(R){let y=a.render.frame;d.get(R)!==y&&(d.set(R,y),R.update())}function Xe(R,y){let K=R.colorSpace,ye=R.format,ae=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||K!==ns&&K!==cn&&(Ct.getTransfer(K)===kt?(ye!==pn||ae!==An)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",K)),y}function nt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=ue,this.getTextureUnits=W,this.setTextureUnits=se,this.setTexture2D=xe,this.setTexture2DArray=Q,this.setTexture3D=le,this.setTextureCube=fe,this.rebindTextures=gt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=Fe,this.dispose=V}function iv(i,e){function t(n,s=cn){let r,a=Ct.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===Ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return i.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zl)return i.BYTE;if(n===Kl)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===zn)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===jl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===pn)return i.RGBA;if(n===ui)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===Ws)return i.RED;if(n===Qa)return i.RED_INTEGER;if(n===Zi)return i.RG;if(n===eo)return i.RG_INTEGER;if(n===to)return i.RGBA_INTEGER;if(n===Sr||n===wr||n===br||n===Er)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===no||n===io||n===so||n===ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===no)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ao||n===oo||n===lo||n===co||n===uo||n===Tr||n===ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ao||n===oo)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===lo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===co)return r.COMPRESSED_R11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Tr)return r.COMPRESSED_RG11_EAC;if(n===ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===_o||n===yo||n===Mo||n===So||n===wo||n===bo||n===Eo||n===To)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===po)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===go)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===xo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===To)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ao||n===Ro||n===Co)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ao)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ro)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===Io||n===Ar||n===Lo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rv=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:sv,fragmentShader:rv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Ri(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ac=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,v=null,p=null,_=typeof XRWebGLBinding<"u",m=new Tc,g={},x=t.getContextAttributes(),C=null,E=null,T=[],M=[],f=new tt,b=null,L=null,S=new ln;S.viewport=new rt;let I=new ln;I.viewport=new rt;let X=[S,I],O=new Ya,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let xe=T[N];return xe===void 0&&(xe=new Os,T[N]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(N){let xe=T[N];return xe===void 0&&(xe=new Os,T[N]=xe),xe.getGripSpace()},this.getHand=function(N){let xe=T[N];return xe===void 0&&(xe=new Os,T[N]=xe),xe.getHandSpace()};function Z(N){let xe=M.indexOf(N.inputSource);if(xe===-1)return;let Q=T[xe];Q!==void 0&&(Q.update(N.inputSource,N.frame,l||a),Q.dispatchEvent({type:N.type,data:N.inputSource}))}function G(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",H);for(let N=0;N<T.length;N++){let xe=M[N];xe!==null&&(M[N]=null,T[N].disconnect(xe))}k=null,V=null,m.reset();for(let N in g)delete g[N];if(e.setRenderTarget(C),v=null,u=null,h=null,s=null,E=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(f.width,f.height,!1),L!==null){let N=L.camera;N.fov=L.fov,N.zoom=L.zoom,N.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return u!==null?u:v},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",G),s.addEventListener("inputsourceschange",H),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,le=null,fe=null;x.depth&&(fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=x.stencil?fi:ui,le=x.stencil?ls:zn);let de={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(de),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new nn(u.textureWidth,u.textureHeight,{format:pn,type:An,depthTexture:new ni(u.textureWidth,u.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};v=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),E=new nn(v.framebufferWidth,v.framebufferHeight,{format:pn,type:An,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(N){for(let xe=0;xe<N.removed.length;xe++){let Q=N.removed[xe],le=M.indexOf(Q);le>=0&&(M[le]=null,T[le].disconnect(Q))}for(let xe=0;xe<N.added.length;xe++){let Q=N.added[xe],le=M.indexOf(Q);if(le===-1){for(let de=0;de<T.length;de++)if(de>=M.length){M.push(Q),le=de;break}else if(M[de]===null){M[de]=Q,le=de;break}if(le===-1)break}let fe=T[le];fe&&fe.connect(Q)}}function ne(N,xe){xe===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(xe.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let xe=N.near,Q=N.far;m.texture!==null&&(m.depthNear>0&&(xe=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),O.near=I.near=S.near=xe,O.far=I.far=S.far=Q,(k!==O.near||V!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,V=O.far),O.layers.mask=N.layers.mask|6,S.layers.mask=O.layers.mask&-5,I.layers.mask=O.layers.mask&-3;let le=N.parent,fe=O.cameras;ne(O,le);for(let de=0;de<fe.length;de++)ne(fe[de],le);O.projectionMatrix.copy(S.projectionMatrix),O.projectionMatrixInverse.copy(S.projectionMatrixInverse),L===null&&N.isPerspectiveCamera&&(L={camera:N,fov:N.fov,zoom:N.zoom}),ue(N,O,le)};function ue(N,xe,Q){Q===null?N.matrix.copy(xe.matrixWorld):(N.matrix.copy(Q.matrixWorld),N.matrix.invert(),N.matrix.multiply(xe.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(xe.projectionMatrix),N.projectionMatrixInverse.copy(xe.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ta*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&v===null))return c},this.setFoveation=function(N){c=N,u!==null&&(u.fixedFoveation=N),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(N){return g[N]};let W=null;function se(N,xe){if(d=xe.getViewerPose(l||a),p=xe,d!==null){let Q=d.views;v!==null&&(e.setRenderTargetFramebuffer(E,v.framebuffer),e.setRenderTarget(E));let le=!1;Q.length!==O.cameras.length&&(O.cameras.length=0,le=!0);for(let Me=0;Me<Q.length;Me++){let we=Q[Me],Ve=null;if(v!==null)Ve=v.getViewport(we);else{let He=h.getViewSubImage(u,we);Ve=He.viewport,Me===0&&(e.setRenderTargetTextures(E,He.colorTexture,He.depthStencilTexture),e.setRenderTarget(E))}let Ee=X[Me];Ee===void 0&&(Ee=new ln,Ee.layers.enable(Me),Ee.viewport=new rt,X[Me]=Ee),Ee.matrix.fromArray(we.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(we.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),Me===0&&(O.matrix.copy(Ee.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),le===!0&&O.cameras.push(Ee)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Me=h.getDepthInformation(Q[0]);Me&&Me.isValid&&Me.texture&&m.init(Me,s.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Me=0;Me<Q.length;Me++){let we=Q[Me].camera;if(we){let Ve=g[we];Ve||(Ve=new fr,g[we]=Ve);let Ee=h.getCameraImage(we);Ve.sourceTexture=Ee}}}}for(let Q=0;Q<T.length;Q++){let le=M[Q],fe=T[Q];le!==null&&fe!==void 0&&fe.update(le,xe,l||a)}W&&W(N,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),p=null}let j=new Th;j.setAnimationLoop(se),this.setAnimationLoop=function(N){W=N},this.dispose=function(){}}},av=new At,Uh=new ht;Uh.set(-1,0,0,0,1,0,0,0,1);function ov(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,lc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,C,E){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),d(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&v(m,g,E)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,x,C):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),C=x.envMap,E=x.envMapRotation;C&&(m.envMap.value=C,m.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(E)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Uh),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,C){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=C*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function d(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function v(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lv(i,e,t,n){let s={},r={};function a(x,C){let E=C.program;n.uniformBlockBinding(x,E,s[x.id])}function o(x,C){let E=s[x.id];E===void 0&&(p(x),E=c(x),s[x.id]=E,x.addEventListener("dispose",m));let T=C.program;n.updateUBOMapping(x,T);let M=e.render.frame;r[x.id]!==M&&(l(x),r[x.id]=M)}function c(x){let C=i.createBuffer(),E=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function l(x){let C=s[x.id],E=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let M=0,f=E.length;M<f;M++){let b=E[M];if(Array.isArray(b))for(let L=0,S=b.length;L<S;L++)d(b[L],M,L,T);else d(b,M,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,C,E,T){if(u(x,C,E,T)===!0){let M=x.__offset,f=x.value;if(Array.isArray(f)){let b=0;for(let L=0;L<f.length;L++){let S=f[L],I=_(S,!0);h(S,x.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function h(x,C,E){typeof x=="number"||typeof x=="boolean"?C[E]=x:x.isMatrix3?(C[E]=x.elements[0],C[E+1]=x.elements[1],C[E+2]=x.elements[2],C[E+3]=0,C[E+4]=x.elements[3],C[E+5]=x.elements[4],C[E+6]=x.elements[5],C[E+7]=0,C[E+8]=x.elements[6],C[E+9]=x.elements[7],C[E+10]=x.elements[8],C[E+11]=0):ArrayBuffer.isView(x)?C.set(x.subarray(0,C.length-E),E):x.toArray(C,E)}function u(x,C,E,T){let M=x.value,f=C+"_"+E;if(Array.isArray(M)){T[f]===void 0&&(T[f]=[]);let b=T[f],L=!1;for(let S=0;S<M.length;S++)v(M[S],b,S)===!0&&(L=!0);return L}return v(M,T,f)}function v(x,C,E){if(C[E]===void 0)return typeof x=="number"||typeof x=="boolean"?C[E]=x:ArrayBuffer.isView(x)?C[E]=x.slice():C[E]=x.clone(),!0;{let T=C[E];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return C[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let C=x.uniforms,E=0,T=16;for(let f=0,b=C.length;f<b;f++){let L=Array.isArray(C[f])?C[f]:[C[f]];for(let S=0,I=L.length;S<I;S++){let X=L[S],O=Array.isArray(X.value)?X.value:[X.value],k=Array.isArray(C[f])||Array.isArray(X.value),V=E;for(let G=0,H=O.length;G<H;G++){let ne=O[G],ue=_(ne,k),W=E%T,se=W%ue.boundary,j=W+se;E+=se,j!==0&&T-j<ue.storage&&(E+=T-j),G===0&&(V=E),E+=ue.storage}let Z=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Z((E-V)/Float32Array.BYTES_PER_ELEMENT),X.__offset=V}}let M=E%T;return M>0&&(E+=T-M),x.__size=E,x.__cache={},this}function _(x,C){let E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=16,E.storage=48):x.isMatrix4?(E.boundary=16,E.storage=64):x.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",x),C===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(x){let C=x.target;C.removeEventListener("dispose",m),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function uv(){return mi===null&&(mi=new Ai(cv,16,16,Zi,fn),mi.name="DFG_LUT",mi.minFilter=Vt,mi.magFilter=Vt,mi.wrapS=Vn,mi.wrapT=Vn,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var zo=class{constructor(e={}){let{canvas:t=Ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:v=An}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=v,m=new Set([to,eo,Qa]),g=new Set([An,zn,Gs,ls,Ja,ja]),x=new Uint32Array(4),C=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,M=null,f=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,I=!1,X=null,O=null,k=null,V=null;this._outputColorSpace=Fn;let Z=0,G=0,H=null,ne=-1,ue=null,W=new rt,se=new rt,j=null,N=new _t(0),xe=0,Q=t.width,le=t.height,fe=1,de=null,ze=null,Me=new rt(0,0,Q,le),we=new rt(0,0,Q,le),Ve=!1,Ee=new rs,He=new Pa,ke=!1,ft=!1,qe=new At,Je=new U,Qe=new rt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Et(){return H===null?fe:1}let z=n;function lt(w,B){return t.getContext(w,B)}let mt,St,Fe,Oe,Xe,nt,R,y,K,ye,ae,Ie,Pe,me,ve,Ce,Ne,D,he,Ae,be,F,ee;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",$,!1),t.addEventListener("webglcontextcreationerror",q,!1),z===null){let B="webgl2";if(z=lt(B,w),z===null)throw lt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}A()}catch(w){throw t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",q,!1),dt("WebGLRenderer: "+w.message),w}function A(){mt=new M0(z),mt.init(),be=new iv(z,mt),St=new u0(z,mt,e,be),Fe=new tv(z,mt),St.reversedDepthBuffer&&u&&Fe.buffers.depth.setReversed(!0),O=z.createFramebuffer(),k=z.createFramebuffer(),V=z.createFramebuffer(),Oe=new b0(z),Xe=new Hg,nt=new nv(z,mt,Fe,Xe,St,be,Oe),R=new y0(S),y=new wf(z),F=new l0(z,y),K=new S0(z,y,Oe,F),ye=new T0(z,K,y,F,Oe),D=new E0(z,St,nt),ve=new h0(Xe),ae=new kg(S,R,mt,St,F,ve),Ie=new ov(S,Xe),Pe=new Gg,me=new Kg(mt),Ne=new o0(S,R,Fe,ye,p,c),Ce=new ev(S,ye,St),ee=new lv(z,Oe,St,Fe),he=new c0(z,mt,Oe),Ae=new w0(z,mt,Oe),Oe.programs=ae.programs,S.capabilities=St,S.extensions=mt,S.properties=Xe,S.renderLists=Pe,S.shadowMap=Ce,S.state=Fe,S.info=Oe}_!==An&&(L=new R0(_,t.width,t.height,o,s,r));let P=new Ac(S,z);this.xr=P,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=mt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=mt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w===void 0||w===fe||(fe=w,this.setSize(Q,le,!1))},this.getSize=function(w){return w.set(Q,le)},this.setSize=function(w,B,ce=!0){if(P.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=w,le=B,t.width=Math.floor(w*fe),t.height=Math.floor(B*fe),ce===!0&&(t.style.width=w+"px",t.style.height=B+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Q*fe,le*fe).floor()},this.setDrawingBufferSize=function(w,B,ce){Q=w,le=B,fe=ce,t.width=Math.floor(w*ce),t.height=Math.floor(B*ce),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(_===An){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(W)},this.getViewport=function(w){return w.copy(Me)},this.setViewport=function(w,B,ce,ie){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,B,ce,ie),Fe.viewport(W.copy(Me).multiplyScalar(Et()).round())},this.getScissor=function(w){return w.copy(we)},this.setScissor=function(w,B,ce,ie){w.isVector4?we.set(w.x,w.y,w.z,w.w):we.set(w,B,ce,ie),Fe.scissor(se.copy(we).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(w){Fe.setScissorTest(Ve=w)},this.setOpaqueSort=function(w){de=w},this.setTransparentSort=function(w){ze=w},this.getClearColor=function(w){return w.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,ce=!0){let ie=0;if(w){let re=!1;if(H!==null){let Ue=H.texture.format;re=m.has(Ue)}if(re){let Ue=H.texture.type,Ke=g.has(Ue),De=Ne.getClearColor(),Ge=Ne.getClearAlpha(),je=De.r,ot=De.g,yt=De.b;Ke?(x[0]=je,x[1]=ot,x[2]=yt,x[3]=Ge,z.clearBufferuiv(z.COLOR,0,x)):(C[0]=je,C[1]=ot,C[2]=yt,C[3]=Ge,z.clearBufferiv(z.COLOR,0,C))}else ie|=z.COLOR_BUFFER_BIT}B&&(ie|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ce&&(ie|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&z.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),X=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",$,!1),t.removeEventListener("webglcontextcreationerror",q,!1),L!==null&&L.dispose(),Ne.dispose(),Pe.dispose(),me.dispose(),nt.dispose(),Xe.dispose(),R.dispose(),ye.dispose(),K.dispose(),F.dispose(),ee.dispose(),ae.dispose(),P.dispose(),P.removeEventListener("sessionstart",st),P.removeEventListener("sessionend",Pt),Rt.stop()};function Y(w){w.preventDefault(),rc("WebGLRenderer: Context Lost."),I=!0}function $(){rc("WebGLRenderer: Context Restored."),I=!1;let w=Oe.autoReset,B=Ce.enabled,ce=Ce.autoUpdate,ie=Ce.needsUpdate,re=Ce.type;A(),Oe.autoReset=w,Ce.enabled=B,Ce.autoUpdate=ce,Ce.needsUpdate=ie,Ce.type=re}function q(w){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function oe(w){let B=w.target;B.removeEventListener("dispose",oe),Re(B)}function Re(w){J(w),Xe.remove(w)}function J(w){let B=Xe.get(w).programs;B!==void 0&&(B.forEach(function(ce){ae.releaseProgram(ce)}),(w.isShaderMaterial||w.isNodeMaterial)&&ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,ce,ie,re,Ue){B===null&&(B=pt);let Ke=re.isMesh&&re.matrixWorld.determinantAffine()<0,De=ai(w,B,ce,ie,re);Fe.setMaterial(ie,Ke);let Ge=ce.index,je=1;if(ie.wireframe===!0){if(Ge=K.getWireframeAttribute(ce),Ge===void 0)return;je=2}let ot=ce.drawRange,yt=ce.attributes.position,$e=ot.start*je,vt=(ot.start+ot.count)*je;Ue!==null&&($e=Math.max($e,Ue.start*je),vt=Math.min(vt,(Ue.start+Ue.count)*je)),Ge!==null?($e=Math.max($e,0),vt=Math.min(vt,Ge.count)):yt!=null&&($e=Math.max($e,0),vt=Math.min(vt,yt.count));let $t=vt-$e;if($t<0||$t===1/0)return;F.setup(re,ie,De,ce,Ge);let Ht,Ft=he;if(Ge!==null&&(Ht=y.get(Ge),Ft=Ae,Ft.setIndex(Ht)),re.isMesh)ie.wireframe===!0?(Fe.setLineWidth(ie.wireframeLinewidth*Et()),Ft.setMode(z.LINES)):Ft.setMode(z.TRIANGLES);else if(re.isLine){let on=ie.linewidth;on===void 0&&(on=1),Fe.setLineWidth(on*Et()),re.isLineSegments?Ft.setMode(z.LINES):re.isLineLoop?Ft.setMode(z.LINE_LOOP):Ft.setMode(z.LINE_STRIP)}else re.isPoints?Ft.setMode(z.POINTS):re.isSprite&&Ft.setMode(z.TRIANGLES);if(re.isBatchedMesh)if(mt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let on=re._multiDrawStarts,Ze=re._multiDrawCounts,mn=re._multiDrawCount,It=Ge?y.get(Ge).bytesPerElement:1,te=Xe.get(ie).currentProgram.getUniforms();for(let pe=0;pe<mn;pe++)te.setValue(z,"_gl_DrawID",pe),Ft.render(on[pe]/It,Ze[pe])}else if(re.isInstancedMesh)Ft.renderInstances($e,$t,re.count);else if(ce.isInstancedBufferGeometry){let on=ce._maxInstanceCount!==void 0?ce._maxInstanceCount:1/0,Ze=Math.min(ce.instanceCount,on);Ft.renderInstances($e,$t,Ze)}else Ft.render($e,$t)};function Se(w,B,ce,ie){X!==null&&w.isNodeMaterial&&X.setObject(ie,w),ke===!0&&ve.setState(w,ce,!1),w.transparent===!0&&w.side===sn&&w.forceSinglePass===!1?(w.side=Tn,w.needsUpdate=!0,Tt(w,B,ie),w.side=Xi,w.needsUpdate=!0,Tt(w,B,ie),w.side=sn):Tt(w,B,ie)}this.compile=function(w,B,ce=null){ce===null&&(ce=w),X!==null&&X.renderStart(w,B,ce),M=me.get(ce),M.init(B),b.push(M),ce.traverseVisible(function(re){re.isLight&&re.layers.test(B.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),w!==ce&&w.traverseVisible(function(re){re.isLight&&re.layers.test(B.layers)&&(M.pushLight(re),re.castShadow&&M.pushShadow(re))}),M.setupLights(),X!==null&&X.updateLights(M.state.lightsArray),ft=this.localClippingEnabled,ke=ve.init(this.clippingPlanes,ft),ke===!0&&ve.setGlobalState(this.clippingPlanes,B),X!==null&&Ce.render(M.state.shadowsArray,ce,B);let ie=new Set;return w.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ue=re.material;if(Ue)if(Array.isArray(Ue))for(let Ke=0;Ke<Ue.length;Ke++){let De=Ue[Ke];Se(De,ce,B,re),ie.add(De)}else Se(Ue,ce,B,re),ie.add(Ue)}),M=b.pop(),X!==null&&X.renderEnd(),ie},this.compileAsync=function(w,B,ce=null){let ie=this.compile(w,B,ce);return new Promise(re=>{function Ue(){if(ie.forEach(function(Ke){let Ge=Xe.get(Ke).currentProgram;(Ge===void 0||Ge.isReady())&&ie.delete(Ke)}),ie.size===0){re(w);return}setTimeout(Ue,10)}mt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let _e=null;function Te(w){_e&&_e(w)}function st(){Rt.stop()}function Pt(){Rt.start()}let Rt=new Th;Rt.setAnimationLoop(Te),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(w){_e=w,P.setAnimationLoop(w),w===null?Rt.stop():Rt.start()},P.addEventListener("sessionstart",st),P.addEventListener("sessionend",Pt),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;X!==null&&X.renderStart(w,B);let ce=P.enabled===!0&&P.isPresenting===!0,ie=L!==null&&(H===null||ce)&&L.begin(S,H);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(P.cameraAutoUpdate===!0&&P.updateCamera(B),B=P.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,B,H),M=me.get(w,b.length),M.init(B),M.state.textureUnits=nt.getTextureUnits(),b.push(M),qe.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?He.setFromArrayCamera(B):Ee.setFromProjectionMatrix(qe,Gn,B.reversedDepth),ft=this.localClippingEnabled,ke=ve.init(this.clippingPlanes,ft),T=Pe.get(w,f.length),T.init(),f.push(T),this.info.render.frame++,P.enabled===!0&&P.isPresenting===!0){let Ke=S.xr.getDepthSensingMesh();Ke!==null&&Wt(Ke,B,-1/0,S.sortObjects)}Wt(w,B,0,S.sortObjects),T.finish(),X!==null&&X.updateLights(M.state.lightsArray),S.sortObjects===!0&&T.sort(de,ze),gt=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,gt&&Ne.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),ke===!0&&ve.beginShadows();let re=M.state.shadowsArray;if(Ce.render(re,w,B),ke===!0&&ve.endShadows(),(ie&&L.hasRenderPass())===!1){let Ke=T.opaque,De=T.transmissive;if(M.setupLights(),B.isArrayCamera){let Ge=B.cameras;if(De.length>0)for(let je=0,ot=Ge.length;je<ot;je++){let yt=Ge[je];rn(Ke,De,w,yt)}gt&&Ne.render(w);for(let je=0,ot=Ge.length;je<ot;je++){let yt=Ge[je];Qt(T,w,yt,yt.viewport)}}else De.length>0&&rn(Ke,De,w,B),gt&&Ne.render(w),Qt(T,w,B)}H!==null&&G===0&&(nt.updateMultisampleRenderTarget(H),nt.updateRenderTargetMipmap(H)),ie&&L.end(S),w.isScene===!0&&w.onAfterRender(S,w,B),F.resetDefaultState(),ne=-1,ue=null,b.pop(),b.length>0?(M=b[b.length-1],nt.setTextureUnits(M.state.textureUnits),ke===!0&&ve.setGlobalState(S.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,X!==null&&X.renderEnd()};function Wt(w,B,ce,ie){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)ce=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ke=B.isArrayCamera?He:Ee;if(!w.frustumCulled||w.intersectsFrustum(Ke)){ie&&Qe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(qe);let De=ye.update(w),Ge=w.material;Ge.visible&&T.push(w,De,Ge,ce,Qe.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Ke=B.isArrayCamera?He:Ee;if(!w.frustumCulled||w.intersectsFrustum(Ke)){let De=ye.update(w),Ge=w.material;if(ie&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Qe.copy(w.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Qe.copy(De.boundingSphere.center)),Qe.applyMatrix4(w.matrixWorld).applyMatrix4(qe)),Array.isArray(Ge)){let je=De.groups;for(let ot=0,yt=je.length;ot<yt;ot++){let $e=je[ot],vt=Ge[$e.materialIndex];vt&&vt.visible&&T.push(w,De,vt,ce,Qe.z,$e,B)}}else Ge.visible&&T.push(w,De,Ge,ce,Qe.z,null,B)}}}let Ue=w.children;for(let Ke=0,De=Ue.length;Ke<De;Ke++)Wt(Ue[Ke],B,ce,ie)}function Qt(w,B,ce,ie){let{opaque:re,transmissive:Ue,transparent:Ke}=w;M.setupLightsView(ce),ke===!0&&ve.setGlobalState(S.clippingPlanes,ce),ie&&Fe.viewport(W.copy(ie)),re.length>0&&en(re,B,ce),Ue.length>0&&en(Ue,B,ce),Ke.length>0&&en(Ke,B,ce),Fe.buffers.depth.setTest(!0),Fe.buffers.depth.setMask(!0),Fe.buffers.color.setMask(!0),Fe.setPolygonOffset(!1)}function rn(w,B,ce,ie){if((ce.isScene===!0?ce.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let $e=mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new nn(1,1,{generateMipmaps:!0,type:$e?fn:An,minFilter:Bn,samples:Math.max(4,St.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}let Ue=M.state.transmissionRenderTarget[ie.id],Ke=ie.viewport||W;Ue.setSize(Ke.z*S.transmissionResolutionScale,Ke.w*S.transmissionResolutionScale);let De=S.getRenderTarget(),Ge=S.getActiveCubeFace(),je=S.getActiveMipmapLevel();S.setRenderTarget(Ue),S.getClearColor(N),xe=S.getClearAlpha(),xe<1&&S.setClearColor(16777215,.5),S.clear(),gt&&Ne.render(ce);let ot=S.toneMapping;S.toneMapping=Xn;let yt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),ke===!0&&ve.setGlobalState(S.clippingPlanes,ie),en(w,ce,ie),nt.updateMultisampleRenderTarget(Ue),nt.updateRenderTargetMipmap(Ue),mt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let vt=0,$t=B.length;vt<$t;vt++){let Ht=B[vt],{object:Ft,geometry:on,material:Ze,group:mn}=Ht;if(Ze.side===sn&&Ft.layers.test(ie.layers)){let It=Ze.side;Ze.side=Tn,Ze.needsUpdate=!0,yn(Ft,ce,ie,on,Ze,mn),Ze.side=It,Ze.needsUpdate=!0,$e=!0}}$e===!0&&(nt.updateMultisampleRenderTarget(Ue),nt.updateRenderTargetMipmap(Ue))}S.setRenderTarget(De,Ge,je),S.setClearColor(N,xe),yt!==void 0&&(ie.viewport=yt),S.toneMapping=ot}function en(w,B,ce){let ie=B.isScene===!0?B.overrideMaterial:null;for(let re=0,Ue=w.length;re<Ue;re++){let Ke=w[re],{object:De,geometry:Ge,group:je}=Ke,ot=Ke.material;ot.allowOverride===!0&&ie!==null&&(ot=ie),De.layers.test(ce.layers)&&yn(De,B,ce,Ge,ot,je)}}function yn(w,B,ce,ie,re,Ue){X!==null&&re.isNodeMaterial&&X.setObject(w,re),w.onBeforeRender(S,B,ce,ie,re,Ue),w.modelViewMatrix.multiplyMatrices(ce.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),re.onBeforeRender(S,B,ce,ie,w,Ue),re.transparent===!0&&re.side===sn&&re.forceSinglePass===!1?(re.side=Tn,re.needsUpdate=!0,S.renderBufferDirect(ce,B,ie,re,w,Ue),re.side=Xi,re.needsUpdate=!0,S.renderBufferDirect(ce,B,ie,re,w,Ue),re.side=sn):S.renderBufferDirect(ce,B,ie,re,w,Ue),w.onAfterRender(S,B,ce,ie,re,Ue)}function at(w){let B=0;for(let ce of w)ce.texture!==null&&B++;return B}function Tt(w,B,ce){B.isScene!==!0&&(B=pt);let ie=Xe.get(w),re=M.state.lights,Ue=M.state.shadowsArray,Ke=re.state.version,De=ae.getParameters(w,re.state,Ue,B,ce,M.state.lightProbeGridArray),Ge=ae.getProgramCacheKey(De),je=ie.programs;ie.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,ie.fog=B.fog;let ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;ie.envMap=R.get(w.envMap||ie.environment,ot),ie.envMapRotation=ie.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,je===void 0&&(w.addEventListener("dispose",oe),je=new Map,ie.programs=je,ie.programVariants=new Map);let yt=je.get(Ge);if(yt!==void 0){if(ie.currentProgram===yt&&ie.lightsStateVersion===Ke)return Ln(w,De),yt}else De.uniforms=ae.getUniforms(w),X!==null&&w.isNodeMaterial&&X.build(w,ce,De),w.onBeforeCompile(De,S),yt=ae.acquireProgram(De,Ge),je.set(Ge,yt),ie.uniforms=De.uniforms;let $e=ie.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($e.clippingPlanes=ve.uniform),Ln(w,De),ie.needsLights=Kn(w),ie.lightsStateVersion=Ke,ie.needsLights&&($e.ambientLightColor.value=re.state.ambient,$e.sunLights.value=re.state.sun,$e.sunLightShadows.value=re.state.sunShadow,$e.directionalLights.value=re.state.directional,$e.directionalLightShadows.value=re.state.directionalShadow,$e.spotLights.value=re.state.spot,$e.spotLightShadows.value=re.state.spotShadow,$e.rectAreaLights.value=re.state.rectArea,$e.ltc_1.value=re.state.rectAreaLTC1,$e.ltc_2.value=re.state.rectAreaLTC2,$e.pointLights.value=re.state.point,$e.pointLightShadows.value=re.state.pointShadow,$e.hemisphereLights.value=re.state.hemi,$e.sunShadowMatrix.value=re.state.sunShadowMatrix,$e.sunShadowCascade.value=re.state.sunShadowCascade,$e.directionalShadowMatrix.value=re.state.directionalShadowMatrix,$e.spotLightMatrix.value=re.state.spotLightMatrix,$e.spotLightMap.value=re.state.spotLightMap,$e.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=at(M.state.lightProbeGridArray),ie.currentProgram=yt,ie.uniformsList=null,yt}function Nt(w,B,ce,ie,re){let Ue=Xe.get(w),Ke=Ue.currentProgram.id+","+ie+","+re,De=Ue.programVariants.get(Ke);return De===void 0?(De=Tt(w,B,ce),Ue.programVariants.set(Ke,De)):(Ue.currentProgram=De,Ue.uniformsList=null,Ue.outputColorSpace=ie,Ue.toneMapping=re),De}function Xt(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Xs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Ln(w,B){let ce=Xe.get(w);ce.outputColorSpace=B.outputColorSpace,ce.batching=B.batching,ce.batchingColor=B.batchingColor,ce.instancing=B.instancing,ce.instancingColor=B.instancingColor,ce.instancingMorph=B.instancingMorph,ce.skinning=B.skinning,ce.morphTargets=B.morphTargets,ce.morphNormals=B.morphNormals,ce.morphColors=B.morphColors,ce.morphTargetsCount=B.morphTargetsCount,ce.numClippingPlanes=B.numClippingPlanes,ce.numIntersection=B.numClipIntersection,ce.vertexAlphas=B.vertexAlphas,ce.vertexTangents=B.vertexTangents,ce.toneMapping=B.toneMapping}function ai(w,B,ce,ie,re){B.isScene!==!0&&(B=pt),nt.resetTextureUnits();let Ue=B.fog,Ke=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?B.environment:null,De=H===null?S.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ct.workingColorSpace,Ge=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,je=R.get(ie.envMap||Ke,Ge),ot=ie.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,yt=!!ce.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),$e=!!ce.morphAttributes.position,vt=!!ce.morphAttributes.normal,$t=!!ce.morphAttributes.color,Ht=Xn;ie.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ht=S.toneMapping);let Ft=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,on=Ft!==void 0?Ft.length:0,Ze=Xe.get(ie),mn=M.state.lights;if(ke===!0&&(ft===!0||w!==ue)){let it=w===ue&&ie.id===ne;ve.setState(ie,w,it)}let It=!1,te=!1;ie.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==mn.state.version||re.isBatchedMesh&&Ze.batching===!1||!re.isBatchedMesh&&Ze.batching===!0||re.isBatchedMesh&&Ze.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ze.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ze.instancing===!1||!re.isInstancedMesh&&Ze.instancing===!0||re.isSkinnedMesh&&Ze.skinning===!1||!re.isSkinnedMesh&&Ze.skinning===!0||re.isInstancedMesh&&Ze.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ze.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ze.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ze.instancingMorph===!1&&re.morphTexture!==null||Ze.envMap!==je||ie.fog===!0&&Ze.fog!==Ue||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ve.numPlanes||Ze.numIntersection!==ve.numIntersection)||Ze.vertexAlphas!==ot||Ze.vertexTangents!==yt||Ze.morphTargets!==$e||Ze.morphNormals!==vt||Ze.morphColors!==$t||Ze.morphTargetsCount!==on||Ze.numLightProbeGrids!==at(M.state.lightProbeGridArray)?It=!0:(Ze.outputColorSpace!==De||Ze.toneMapping!==Ht)&&(te=!0):(It=!0,Ze.__version=ie.version);let pe=Ze.currentProgram;(It===!0||te===!0)&&(pe=te===!0?Nt(ie,B,re,De,Ht):Tt(ie,B,re),X&&ie.isNodeMaterial&&X.onUpdateProgram(ie,pe,Ze));let ge=!1,Le=!1,Ye=!1,Be=pe.getUniforms(),et=Ze.uniforms;if(Fe.useProgram(pe.program)&&(ge=!0,Le=!0,Ye=!0),ie.id!==ne&&(ne=ie.id,Le=!0),ge||ue!==w){Fe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Be.setValue(z,"projectionMatrix",w.projectionMatrix),Be.setValue(z,"viewMatrix",w.matrixWorldInverse);let wt=Be.map.cameraPosition;wt!==void 0&&wt.setValue(z,Je.setFromMatrixPosition(w.matrixWorld)),St.logarithmicDepthBuffer&&Be.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&Be.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),ue!==w&&(ue=w,Le=!0,Ye=!0)}if(Ze.needsLights&&(mn.state.sunShadowMap.length>0&&Be.setValue(z,"sunShadowMap",mn.state.sunShadowMap,nt),mn.state.directionalShadowMap.length>0&&Be.setValue(z,"directionalShadowMap",mn.state.directionalShadowMap,nt),mn.state.spotShadowMap.length>0&&Be.setValue(z,"spotShadowMap",mn.state.spotShadowMap,nt),mn.state.pointShadowMap.length>0&&Be.setValue(z,"pointShadowMap",mn.state.pointShadowMap,nt)),re.isSkinnedMesh){Be.setOptional(z,re,"bindMatrix"),Be.setOptional(z,re,"bindMatrixInverse");let it=re.skeleton;it&&(it.boneTexture===null&&it.computeBoneTexture(),Be.setValue(z,"boneTexture",it.boneTexture,nt))}re.isBatchedMesh&&(Be.setOptional(z,re,"batchingTexture"),Be.setValue(z,"batchingTexture",re._matricesTexture,nt),Be.setOptional(z,re,"batchingIdTexture"),Be.setValue(z,"batchingIdTexture",re._indirectTexture,nt),Be.setOptional(z,re,"batchingColorTexture"),re._colorsTexture!==null&&Be.setValue(z,"batchingColorTexture",re._colorsTexture,nt));let xt=ce.morphAttributes;if((xt.position!==void 0||xt.normal!==void 0||xt.color!==void 0)&&D.update(re,ce,pe),(Le||Ze.receiveShadow!==re.receiveShadow)&&(Ze.receiveShadow=re.receiveShadow,Be.setValue(z,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&B.environment!==null&&(et.envMapIntensity.value=B.environmentIntensity),et.dfgLUT!==void 0&&(et.dfgLUT.value=uv()),Le){if(Be.setValue(z,"toneMappingExposure",S.toneMappingExposure),Ze.needsLights&&Zn(et,Ye),Ue&&ie.fog===!0&&Ie.refreshFogUniforms(et,Ue),Ie.refreshMaterialUniforms(et,ie,fe,le,M.state.transmissionRenderTarget[w.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let it=E,wt=0;for(let Lt of M.state.lightProbeGridArray)Lt.texture!==null&&(it.textures[wt]=Lt.texture,it.min[wt]=Lt.boundingBox.min,it.max[wt]=Lt.boundingBox.max,it.resolution[wt]=Lt.resolution,it.intensity[wt]=Lt.intensity,wt++);for(let Lt in it)it[Lt].length=wt;et.probesSH.value=it.textures,et.probesMin.value=it.min,et.probesMax.value=it.max,et.probesResolution.value=it.resolution,et.probesIntensity.value=it.intensity}Xs.upload(z,Xt(Ze),et,nt)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Xs.upload(z,Xt(Ze),et,nt),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&Be.setValue(z,"center",re.center),Be.setValue(z,"modelViewMatrix",re.modelViewMatrix),Be.setValue(z,"normalMatrix",re.normalMatrix),Be.setValue(z,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){let it=ie.uniformsGroups;for(let wt=0,Lt=it.length;wt<Lt;wt++){let Mn=it[wt];ee.update(Mn,pe),ee.bind(Mn,pe)}}return pe}function Zn(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Kn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,B,ce){let ie=Xe.get(w);ie.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Xe.get(w.texture).__webglTexture=B,Xe.get(w.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ce,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let ce=Xe.get(w);ce.__webglFramebuffer=B,ce.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,ce=0){H=w,Z=B,G=ce;let ie=null,re=!1,Ue=!1;if(w){let De=Xe.get(w);if(De.__useDefaultFramebuffer!==void 0){Fe.bindFramebuffer(z.FRAMEBUFFER,De.__webglFramebuffer),W.copy(w.viewport),se.copy(w.scissor),j=w.scissorTest,Fe.viewport(W),Fe.scissor(se),Fe.setScissorTest(j),ne=-1;return}else if(De.__webglFramebuffer===void 0)nt.setupRenderTarget(w);else if(De.__hasExternalTextures)nt.rebindTextures(w,Xe.get(w.texture).__webglTexture,Xe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ot=w.depthTexture;if(De.__boundDepthTexture!==ot){if(ot!==null&&Xe.has(ot)&&(w.width!==ot.image.width||w.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(w)}}let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Ue=!0);let je=Xe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[B])?ie=je[B][ce]:ie=je[B],re=!0):w.samples>0&&nt.useMultisampledRTT(w)===!1?ie=Xe.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?ie=je[ce]:ie=je,W.copy(w.viewport),se.copy(w.scissor),j=w.scissorTest}else W.copy(Me).multiplyScalar(fe).round(),se.copy(we).multiplyScalar(fe).round(),j=Ve;if(ce!==0&&(ie=O),Fe.bindFramebuffer(z.FRAMEBUFFER,ie)&&Fe.drawBuffers(w,ie),Fe.viewport(W),Fe.scissor(se),Fe.setScissorTest(j),re){let De=Xe.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,De.__webglTexture,ce)}else if(Ue){let De=B;for(let Ge=0;Ge<w.textures.length;Ge++){let je=Xe.get(w.textures[Ge]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ge,je.__webglTexture,ce,De)}}else if(w!==null&&ce!==0){let De=Xe.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,De.__webglTexture,ce)}ne=-1};function $n(w){let B=Xe.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=St.textureFormatReadable(w.format),B.__typeReadable=St.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,ce,ie,re,Ue,Ke,De=0){if(!(w&&w.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let je=Fe.getBoundFramebuffer(z.READ_FRAMEBUFFER);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,Ge);try{let ot=w.textures[De],yt=ot.format,$e=ot.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De);let vt=$n(ot);if(vt.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-ie&&ce>=0&&ce<=w.height-re&&z.readPixels(B,ce,ie,re,be.convert(yt),be.convert($e),Ue)}finally{Fe.bindFramebuffer(z.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(w,B,ce,ie,re,Ue,Ke,De=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Xe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(B>=0&&B<=w.width-ie&&ce>=0&&ce<=w.height-re){let je=Fe.getBoundFramebuffer(z.READ_FRAMEBUFFER);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,Ge);let ot=w.textures[De],yt=ot.format,$e=ot.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+De);let vt=$n(ot);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.bufferData(z.PIXEL_PACK_BUFFER,Ue.byteLength,z.STREAM_READ),z.readPixels(B,ce,ie,re,be.convert(yt),be.convert($e),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Fe.bindFramebuffer(z.READ_FRAMEBUFFER,je);let Ht=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Qu(z,Ht,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,$t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ue),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer($t),z.deleteSync(Ht),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,ce=0){let ie=Math.pow(2,-ce),re=Math.floor(w.image.width*ie),Ue=Math.floor(w.image.height*ie),Ke=B!==null?B.x:0,De=B!==null?B.y:0;nt.setTexture2D(w,0),Fe.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ce,0,0,Ke,De,re,Ue),Fe.unbindTexture()},this.copyTextureToTexture=function(w,B,ce=null,ie=null,re=0,Ue=0){let Ke,De,Ge,je,ot,yt,$e,vt,$t,Ht=w.isCompressedTexture?w.mipmaps[Ue]:w.image;if(ce!==null)Ke=ce.max.x-ce.min.x,De=ce.max.y-ce.min.y,Ge=ce.isBox3?ce.max.z-ce.min.z:1,je=ce.min.x,ot=ce.min.y,yt=ce.isBox3?ce.min.z:0;else{let Be=Math.pow(2,-re);Ke=Math.floor(w.width*Be),De=Math.floor(w.height*Be),w.isDataArrayTexture?Ge=Ht.depth:w.isData3DTexture?Ge=Math.floor(Ht.depth*Be):Ge=1,je=0,ot=0,yt=0}ie!==null?($e=ie.x,vt=ie.y,$t=ie.z):($e=0,vt=0,$t=0);let Ft=be.convert(B.format),on=be.convert(B.type),Ze;B.isData3DTexture?(nt.setTexture3D(B,0),Ze=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(nt.setTexture2DArray(B,0),Ze=z.TEXTURE_2D_ARRAY):(nt.setTexture2D(B,0),Ze=z.TEXTURE_2D),Fe.activeTexture(z.TEXTURE0),Fe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),Fe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Fe.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let mn=Fe.getParameter(z.UNPACK_ROW_LENGTH),It=Fe.getParameter(z.UNPACK_IMAGE_HEIGHT),te=Fe.getParameter(z.UNPACK_SKIP_PIXELS),pe=Fe.getParameter(z.UNPACK_SKIP_ROWS),ge=Fe.getParameter(z.UNPACK_SKIP_IMAGES);Fe.pixelStorei(z.UNPACK_ROW_LENGTH,Ht.width),Fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ht.height),Fe.pixelStorei(z.UNPACK_SKIP_PIXELS,je),Fe.pixelStorei(z.UNPACK_SKIP_ROWS,ot),Fe.pixelStorei(z.UNPACK_SKIP_IMAGES,yt);let Le=w.isDataArrayTexture||w.isData3DTexture,Ye=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let Be=Xe.get(w),et=Xe.get(B),xt=Xe.get(Be.__renderTarget),it=Xe.get(et.__renderTarget);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,xt.__webglFramebuffer),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let wt=0;wt<Ge;wt++)Le&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.get(w).__webglTexture,re,yt+wt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Xe.get(B).__webglTexture,Ue,$t+wt)),z.blitFramebuffer(je,ot,je+Ke,ot+De,$e,vt,$e+Ke,vt+De,z.DEPTH_BUFFER_BIT,z.NEAREST);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(re!==0||w.isRenderTargetTexture||Xe.has(w)){let Be=Xe.get(w),et=Xe.get(B);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,k),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let xt=0;xt<Ge;xt++)Le?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Be.__webglTexture,re,yt+xt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Be.__webglTexture,re),Ye?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,et.__webglTexture,Ue,$t+xt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,et.__webglTexture,Ue),re!==0?z.blitFramebuffer(je,ot,je+Ke,ot+De,$e,vt,$e+Ke,vt+De,z.COLOR_BUFFER_BIT,z.NEAREST):Ye?z.copyTexSubImage3D(Ze,Ue,$e,vt,$t+xt,je,ot,Ke,De):z.copyTexSubImage2D(Ze,Ue,$e,vt,je,ot,Ke,De);Fe.bindFramebuffer(z.READ_FRAMEBUFFER,null),Fe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ye?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ze,Ue,$e,vt,$t,Ke,De,Ge,Ft,on,Ht.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ze,Ue,$e,vt,$t,Ht.width,Ht.height,Ge,Ft,Ht.data):z.texSubImage3D(Ze,Ue,$e,vt,$t,Ke,De,Ge,Ft,on,Ht):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ue,$e,vt,Ke,De,Ft,on,Ht.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ue,$e,vt,Ht.width,Ht.height,Ft,Ht.data):z.texSubImage2D(z.TEXTURE_2D,Ue,$e,vt,Ke,De,Ft,on,Ht);Fe.pixelStorei(z.UNPACK_ROW_LENGTH,mn),Fe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,It),Fe.pixelStorei(z.UNPACK_SKIP_PIXELS,te),Fe.pixelStorei(z.UNPACK_SKIP_ROWS,pe),Fe.pixelStorei(z.UNPACK_SKIP_IMAGES,ge),Ue===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ze),Fe.unbindTexture()},this.initRenderTarget=function(w){Xe.get(w).__webglFramebuffer===void 0&&nt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?nt.setTextureCube(w,0):w.isData3DTexture?nt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?nt.setTexture2DArray(w,0):nt.setTexture2D(w,0),Fe.unbindTexture()},this.resetState=function(){Z=0,G=0,H=null,Fe.reset(),F.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}};var Yt=`
uniform float uTime;
uniform vec3 uCamPos;
uniform vec3 uCorePos;
uniform vec3 uHotPos;
uniform vec3 uCoolCol;
uniform vec3 uCoreCol;
uniform vec3 uCoreCol2;
uniform vec3 uCoreCol3;
uniform vec3 uHotCol;
uniform vec3 uFogCol;
uniform float uFogDen;
uniform float uClip;
uniform float uSil;
uniform float uFlow;
uniform float uRate;
uniform vec3 uPalA; uniform vec3 uPalB; uniform vec3 uPalC;      // piano: three hues of the moment
uniform vec3 uPalMA; uniform vec3 uPalMB; uniform vec3 uPalMC;   // metal: three hues of the moment
uniform vec3 uCoolColM; uniform vec3 uCoreColM; uniform vec3 uHotColM; uniform vec3 uFogColM;
uniform vec4 uWorld;    // x seam (0 all piano, seam waits at the right edge .. 1 all metal, seam gone off the left), y scale, z offset, w kick after a slam
uniform vec4 uWorld2;   // x thrown (shards hang in the air), y hit (metal beats), z dark, w ring clock
uniform vec2 uRes;
uniform vec4 uPtr;   // the pointer in the world, and how present it is
uniform vec4 uBeamA; uniform vec4 uBeamB;   // the shaft of light in the drowned hall: top (w = strength) and foot
uniform vec4 uTitleL[5]; uniform vec3 uTitleC[5]; uniform float uTitleOn;   // a low pool of light under each title
uniform vec4 uSwitch;   // where the throw switch stands, and its reach: it carries its own small light so its metal reads

float hash11(float p){ p = fract(p*0.1031); p *= p+33.33; p *= p+p; return fract(p); }
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
float hash13(vec3 p3){ p3 = fract(p3*0.1031); p3 += dot(p3, p3.zyx+31.32); return fract((p3.x+p3.y)*p3.z); }
float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(mix(hash13(i), hash13(i+vec3(1,0,0)), f.x),
                 mix(hash13(i+vec3(0,1,0)), hash13(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(hash13(i+vec3(0,0,1)), hash13(i+vec3(1,0,1)), f.x),
                 mix(hash13(i+vec3(0,1,1)), hash13(i+vec3(1,1,1)), f.x), f.y), f.z);
}
float vnoise2(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash12(i), hash12(i+vec2(1,0)), f.x), mix(hash12(i+vec2(0,1)), hash12(i+vec2(1,1)), f.x), f.y);
}
// the three hues of the moment, from the colour engine
vec3 irid(float t){
  t = fract(t)*3.0;
  vec3 a = uPalA, b = uPalB, c = uPalC;
  vec3 col = mix(a, b, smoothstep(0.55,1.1,t));
  col = mix(col, c, smoothstep(1.5,2.0,t));
  col = mix(col, a, smoothstep(2.25,2.7,t));
  return col;
}
// The core light is not one colour: slow iridescent spokes turn with its flow.
vec3 coreLight(vec3 w){
  float a = atan(w.z, w.x);
  float k = sin(a*2.0 + uFlow*0.3 + w.y*0.55) * 0.5 + 0.5;
  float k2 = sin(a*3.0 - uFlow*0.18 - w.y*0.8 + 1.7) * 0.5 + 0.5;
  vec3 c = mix(uCoreCol, uCoreCol2, k*0.55);
  return mix(c, uCoreCol3, k2*0.5);
}
vec3 applyFog(vec3 col, vec3 w){
  float d = length(w - uCamPos);
  float hf = exp(-max(w.y, 0.0)*0.16);
  float f = 1.0 - exp(-d*uFogDen*(0.45+0.9*hf));
  return mix(col, uFogCol, clamp(f, 0.0, 1.0));
}
float D_GGX(float nh, float a){ float a2 = a*a; float d = nh*nh*(a2-1.0)+1.0; return a2/(3.14159*d*d+1e-5); }
// One sphere-ish light, widened for its size. Returns specular radiance factor.
vec3 specLight(vec3 N, vec3 V, vec3 Lvec, float rough, vec3 F0, float radius){
  float d = length(Lvec);
  vec3 L = Lvec/d;
  vec3 H = normalize(L+V);
  float nl = max(dot(N,L), 0.0);
  float nh = max(dot(N,H), 0.0);
  float vh = max(dot(V,H), 0.0);
  float a = rough*rough;
  a = clamp(a + radius/(2.5*d), 0.0, 1.0);
  vec3 F = F0 + (1.0-F0)*pow(1.0-vh, 5.0);
  float D = min(D_GGX(nh, a), 40.0);
  float att = 1.0/(1.0 + d*d*0.06);
  return F * D * nl * att * 0.25;
}

// ---- two sides, one room. w = 0 is the cold side, 1 the hot side. There is no line between them: a wide, uneven zone, always moving
// slowly, where both lights are in the same air. It leans, so whatever stands upright goes from one to the other along its length.
float seamEdge(float y){ return mix(1.22, -0.22, uWorld.x) + 0.13*(y - 0.45) + (vnoise2(vec2(y*1.6 + 4.0, uTime*0.06)) - 0.5)*0.15 + (vnoise2(vec2(y*4.7, uTime*0.1 + 7.0)) - 0.5)*0.06; }
float worldUv(vec2 uv){ return clamp(smoothstep(-0.15, 0.15, uv.x - seamEdge(uv.y))*uWorld.y + uWorld.z, 0.0, 1.0); }
// the brightest channel is held under a ceiling and the hue is kept: nothing goes flat white
vec3 softCap(vec3 c, float knee, float top){ float l = max(c.r, max(c.g, c.b)); if(l <= knee) return c; return c*((knee + (top - knee)*(1.0 - exp(-(l - knee)/(top - knee))))/l); }
float worldClip(vec4 clip){ return worldUv(clip.xy/max(clip.w, 1e-4)*0.5 + 0.5); }
vec3 irid2(float t, float w){
  t = fract(t)*3.0;
  vec3 a = mix(uPalA, uPalMA, w), b = mix(uPalB, uPalMB, w), c = mix(uPalC, uPalMC, w);
  vec3 col = mix(a, b, smoothstep(0.55,1.1,t));
  col = mix(col, c, smoothstep(1.5,2.0,t));
  return mix(col, a, smoothstep(2.25,2.7,t));
}
vec3 coreLightW(vec3 p, float w){
  vec3 pm = uCoreColM*(0.75 + 0.25*sin(atan(p.z, p.x)*5.0 + uFlow*1.3)) + uPalMB*0.25*(0.5 + 0.5*sin(p.y*2.0 - uFlow*0.9));
  return mix(coreLight(p), pm*(1.0 + 1.6*uWorld2.y), w);
}
vec3 applyFogW(vec3 col, vec3 wpos, float w){
  float d = length(wpos - uCamPos);
  float hf = exp(-max(wpos.y, 0.0)*0.16);
  float f = 1.0 - exp(-d*uFogDen*(0.45+0.9*hf)*mix(1.0, 0.8, w));
  return mix(col, mix(uFogCol, uFogColM, w), clamp(f, 0.0, 1.0));
}
// how much of the shaft's light reaches a point: bright on its axis, soft at the edge
float beamAt(vec3 p){
  vec3 ab = uBeamB.xyz - uBeamA.xyz; float t = clamp(dot(p - uBeamA.xyz, ab)/dot(ab, ab), 0.0, 1.0);
  vec3 c = uBeamA.xyz + ab*t; float r = 2.2 + 3.2*t;
  return uBeamA.w*exp(-dot(p - c, p - c)/(r*r))*(0.4 + 0.6*t);
}
`;var Lr={ground:new _t(395023),cool:new _t(8164351),hot:new _t(16738893),ice:new _t(13625087),lilac:new _t(11637759),teal:new _t(4186319)},Vo=new U(0,3.62,0);function Oh(){let i=(e,t=1)=>new U(e.r,e.g,e.b).multiplyScalar(t);return{uTime:{value:0},uCamPos:{value:new U},uCorePos:{value:Vo.clone()},uHotPos:{value:new U(-5.4,.55,-1.6)},uCoolCol:{value:i(Lr.cool,1)},uCoreCol:{value:i(Lr.ice,1)},uCoreCol2:{value:i(Lr.teal,1)},uCoreCol3:{value:i(Lr.lilac,1)},uHotCol:{value:i(Lr.hot,1)},uFogCol:{value:new U(.0045,.006,.017)},uFogDen:{value:.02},uClip:{value:0},uPtr:{value:new rt(0,-99,0,0)},uSwitch:{value:new rt(0,-99,0,1)},uBeamA:{value:new rt(0,0,0,0)},uBeamB:{value:new rt(0,-1,0,0)},uTitleL:{value:[0,1,2,3,4].map(()=>new rt(0,-99,0,0))},uTitleC:{value:[0,1,2,3,4].map(()=>new U(1,1,1))},uTitleOn:{value:0},uPalA:{value:new U(.8,.93,1)},uPalB:{value:new U(.66,.5,1)},uPalC:{value:new U(.16,.86,.8)},uPalMA:{value:new U(1,.1,.1)},uPalMB:{value:new U(.6,1,.1)},uPalMC:{value:new U(1,1,1)},uCoolColM:{value:new U(.5,.1,.12)},uCoreColM:{value:new U(1,.9,.85)},uHotColM:{value:new U(1,.2,.1)},uFogColM:{value:new U(.012,.002,.003)},uWorld:{value:new rt(0,1,0,0)},uWorld2:{value:new rt(0,0,0,0)},uRes:{value:new tt(1440,900)},uSil:{value:0},uInk:{value:1},uLead:{value:1},uLeadP:{value:1},uRing:{value:Array.from({length:10}).map(()=>new rt(0,0,-99,0))},uWave:{value:[0,1,2,3].map(()=>new rt(0,0,-99,0))},uLamp:{value:[0,1,2,3,4,5].map(()=>new rt(0,-99,0,0))},uLampC:{value:[0,1,2,3,4,5].map(()=>new U)},uReflCore:{value:new rt(.5,.5,1,.1)},uCoreScr:{value:new tt(.5,.5)},uFlow:{value:0},uRate:{value:1}}}function Bh(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Ki=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function Ni(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=i-n,o=e-s,c=t-r;a=a*a*(3-2*a),o=o*o*(3-2*o),c=c*c*(3-2*c);let l=(d,h,u)=>d+(h-d)*u;return l(l(l(Ki(n,s,r),Ki(n+1,s,r),a),l(Ki(n,s+1,r),Ki(n+1,s+1,r),a),o),l(l(Ki(n,s,r+1),Ki(n+1,s,r+1),a),l(Ki(n,s+1,r+1),Ki(n+1,s+1,r+1),a),o),c)}var Go=(i,e,t)=>.6*Ni(i,e,t)+.4*Ni(i*2.3+7.1,e*2.3+3.3,t*2.3+1.7),Pn=.8,Wo=.29,Rc=1.55,zh=i=>Pn*(1+.05*Math.sin(2*i+1.1)+.035*Math.sin(3*i+.4)),kh=i=>Wo*(.66+.34*Math.sin(i-1.9)+.2*Math.sin(2*i+.6)+.14*Math.sin(5*i+2.2)+.08*Math.sin(9*i+.7)),Cc=`
  uniform float uZone;
  float zoneAt(vec4 clip){
    vec2 uv = clip.xy/max(clip.w, 1e-4)*0.5 + 0.5;
    float tear = 0.11*(vnoise2(vec2(uv.y*6.0, uTime*0.5)) - 0.5) + 0.06*(uv.y - 0.5);      // the tear's slow shape only: its fast tremble is not followed
    return (uv.x - mix(1.22, -0.22, uWorld.x) - tear)/max(uZone, 0.02);
  }
`,Hh=`
  ${Yt}
  ${Cc}
  attribute vec4 aP;   // place in the ring's own frame (the ring lies in xy, facing +z), w = radius of the disc
  attribute vec4 aT;   // the body's outward normal at that place, w = depth (0 at the centre line, 1 at the skin)
  attribute vec4 aR;   // four random numbers
  attribute vec4 aC;   // colour patch, colour pick, kind (0 ring, 1 curtain, 2 loose), random
  attribute vec4 aH;   // the forged state's own: where a curtain wire hangs, and the blade's size (the ring's places are shared)
  attribute vec4 aE;   // distance from the centre line, height up the curtain, second patch, its own moment in the zone
  uniform float uSizeK, uScale, uSqueeze, uSpin, uOpen;
  uniform mat3 uRot; uniform vec3 uOrigin; uniform vec3 uViewDir;
  uniform vec4 uImp[6]; uniform vec3 uImpV[6]; uniform vec2 uImpT[6];
  uniform vec4 uAnswer;   // the other half answers a touch: x heat rising in the steel, y strength and z age of an ice glint through the discs
  varying vec3 vW; varying vec3 vN; varying vec3 vNd; varying vec3 vInk; varying vec3 vNt;
  varying vec4 vQ;     // corner x, y, state of this disc (0 lacquer .. 1 blade), blade taper
  varying vec4 vK;     // form light, heat, life of a spark, kind
  varying vec3 vB;     // warmth reaching it from the hot side, frost reaching it from the cold side, a touch passing through
  varying vec4 vX;     // its own random number, how far behind it lies, soft (a near disc), up the curtain
  varying vec3 vH;     // where the heat is, seen from this blade
  vec2 rz(vec2 v, float a){ float c = cos(a), s = sin(a); return vec2(c*v.x - s*v.y, s*v.x + c*v.y); }
  void main(){
    float r1 = aR.x, r2 = aR.y, r3 = aR.z, r4 = aR.w, ptch = aC.x, pick = aC.y, kind = aC.z, r5 = aC.w;
    float isRing = 1.0 - step(0.5, kind), isLoose = step(1.5, kind), isCur = 1.0 - isRing - isLoose;
    float t = uTime, hc = aE.y, hcC = mix(aE.y, aT.w, isCur);      // height up the hot curtain, and up the cold one
    vec2 corner = position.xy;
    // the ring turns like a wheel about its own axis, so it always faces us and the hole stays open; the curtain hangs
    float spin = uSpin*(isRing + isLoose*(0.5 + 0.7*r4));
    vec3 p = aP.xyz; p.xy = rz(p.xy, spin);
    vec3 nT = aT.xyz; nT.xy = rz(nT.xy, spin);
    vec2 er = normalize(p.xy + vec2(1e-5, 0.0));
    vec3 tang = mix(vec3(-er.y, er.x, 0.0), vec3(0.0, 1.0, 0.0), isCur);
    float thrown = uWorld2.x*smoothstep(0.0, 0.25, r3 + uWorld2.x - 0.3);

    // ---- COLD: where the disc is
    vec3 drift = vec3(sin(t*0.31 + r1*6.283), sin(t*0.27 + r2*6.283), sin(t*0.23 + r3*6.283));
    vec3 pc = p + drift*(0.012 + 0.05*isLoose + 0.014*isCur*hcC);
    pc.x += isCur*hcC*0.05*sin(t*0.33 + p.y*1.7);
    pc.z += isCur*hcC*0.06*sin(t*0.27 + p.y*2.3 + p.x*1.3);
    float near = isLoose*step(r5, 0.1);
    pc += vec3(er, 0.0)*(0.05*uOpen*isRing) + nT*isLoose*0.06*sin(t*0.4 + r2*6.283) + near*vec3(pc.xy*0.25, 1.3 + 2.2*r1);
    pc *= 1.0 + 0.012*sin(t*0.5);
    // ---- its own moment: each disc starts to change at its own place in the zone and takes about half the zone to finish
    float zc = zoneAt(projectionMatrix*viewMatrix*vec4(uOrigin + uRot*(pc*uScale), 1.0));
    float wi = smoothstep(0.0, 1.0, (zc + 0.5)*2.0 - aE.w);
    wi = clamp(wi*uWorld.y + uWorld.z, 0.0, 1.0);
    float geo = smoothstep(0.2, 0.9, wi);                                    // creases, then sharpens
    float warm = smoothstep(-1.25, 0.15, zc)*clamp(uWorld.y + uWorld.z, 0.0, 1.0)*(1.0 - uWorld.z);
    float frost = (1.0 - smoothstep(-0.15, 1.25, zc))*(1.0 - uWorld.z);

    // ---- COLD: how the disc lies and turns
    vec3 n0 = normalize(nT + (aR.xyz - 0.5)*0.7 + vec3(0.0, 0.0, 0.75));      // sequins lie on the body, leaning to the eye
    vec3 kk = normalize(vec3(r4 - 0.5, r1 - 0.5, r5 - 0.5) + vec3(0.013, 0.021, 0.034));
    vec3 u0 = normalize(cross(n0, kk)), v0 = cross(n0, u0);
    float freeT = max(step(0.93, r5), isLoose);
    float a1 = mix(0.36*sin(t*(0.22 + 0.5*r2) + r3*6.283), t*(0.25 + 0.45*r2) + r3*6.283, freeT);
    vec3 nc = n0*cos(a1) + u0*sin(a1);
    nc = normalize(nc + v0*0.24*sin(t*(0.19 + 0.4*r4) + r1*6.283));
    vec3 uc = normalize(cross(nc, v0)), vc = cross(nc, uc);
    float hsize = aH.w;
    // thin places: on the lower right the cold body lets go of most of its discs, so the room shows through. They return as the ring turns
    float sector = smoothstep(0.2, 0.9, dot(er, vec2(0.75, -0.66)))*isRing;
    float keep = 1.0 - smoothstep(r3 - 0.12, r3 + 0.12, sector*1.05);
    float size = aP.w*keep;                                                      // uSizeK is no longer used: a lighter tier has fewer discs, not larger ones

    // ---- HOT: the same place, drawn in tight; a blade laid along the ring
    float cls = fract(r5*13.7 + r3*5.1);
    float slab = isRing*step(cls, 0.035), spike = isRing*step(0.035, cls)*step(cls, 0.08), fine = step(0.42, cls);
    float bristle = spike*step(0.6, aT.w);
    float tuck = isRing*step(r4, 0.45)*(1.0 - bristle)*(1.0 - slab);
    vec3 ph = mix(p, aH.xyz, isCur) - nT*aE.x*mix(0.0, 0.5, tuck)*isRing + nT*slab*0.03;
    ph.x *= mix(1.0, 0.9, isCur);
    ph += nT*uWorld2.y*0.035*r2;
    vec3 dh = normalize(tang*(r1 < 0.5 ? 1.0 : -1.0) + nT*(r2 - 0.4)*(0.35 + 0.9*r3*r3)*isRing + vec3(0.0, 0.0, (r3 - 0.5)*0.55*isRing));      // along the ring, with a broken rhythm
    dh = normalize(mix(dh, nT*(0.6 + 0.8*r2) + tang*(r1 - 0.5)*1.4, bristle));
    dh = normalize(mix(dh, vec3((r3 - 0.5)*0.14, -1.0, (r1 - 0.5)*0.14), isCur));                                        // the curtain hangs
    float life = 0.0;
    float off1 = fract(r5*7.13 + r1*3.7);
    float skinOff = isRing*(1.0 - tuck)*(1.0 - bristle)*(1.0 - slab)*step(off1, 0.66 + 0.22*smoothstep(0.0, 0.6, nT.z)) + isCur*step(off1, 0.72) + tuck*step(off1, 0.4);      // on the hot side fewer blades than discs: these fold away to nothing as they change
    float len = hsize*(3.4 + 4.0*r4), wd = hsize*(0.8 + 0.7*r3);
    len *= mix(1.0, 0.5, fine)*mix(1.0, 2.3, slab)*mix(1.0, 2.6, spike); wd *= mix(1.0, 0.55, fine)*mix(1.0, 3.0, slab)*mix(1.0, 0.42, spike);
    float wire = isCur*step(r2, 0.55);
    len = mix(len, hsize*mix(2.2 + 2.5*r4, 6.0 + 12.0*r4, wire), isCur); wd = mix(wd, hsize*mix(0.5, 0.16, wire), isCur);
    len *= 1.0 - skinOff; wd *= 1.0 - skinOff;
    if(isLoose > 0.5){
      // sparks: they leave the hot body, arc outward and fall, and are born again inside it
      float fly = fract(t*(0.11 + 0.15*r2) + r3);
      vec3 vel = normalize(nT + tang*0.9*(r1 - 0.35) + vec3(0.0, 0.3, 0.0));
      ph = p - nT*aE.x*0.9 + vel*fly*(0.75 + 1.25*r4) + vec3(0.0, -0.5*fly*fly, 0.0);
      dh = normalize(vel*(0.75 + 1.25*r4) + vec3(0.0, -1.0*fly, 0.0));
      life = fly;
      len = hsize*(1.2 + 2.6*(1.0 - fly)); wd = hsize*0.6*(1.0 - 0.4*fly);
      if(r5 > 0.4) life = 1.0;                                             // half of them rest inside the body at any time
    }
    vec3 sh = normalize(cross(dh, normalize(nT + (aR.yzx - 0.5)*0.9)));
    vec3 nh = cross(sh, dh);

    // ---- a touch runs round the ring: from where the hand was, both ways, and meets itself on the far side
    float pulse = 0.0, gather = 0.0;
    float thD = mix(atan(p.y, p.x), 1.5708, isCur);
    vec3 pl = mix(pc, ph, geo);
    pl += nT*uWorld.w*(0.08 + 0.5*r2*r2);                                   // the slam: everything jumps once
    pl += nT*thrown*(0.4 + 1.6*r2) + vec3(0.0, thrown*(0.6*r4 - 0.15), 0.0); // the settle: what was thrown hangs, then comes home
    float sc = mix(1.0, 0.85, uSqueeze)*uScale;
    vec3 wp = uOrigin + uRot*(pl*sc);
    for(int i=0;i<6;i++){
      // the hand itself: the cold side gathers to it, the hot side pushes back
      vec3 dd = wp - uImp[i].xyz;
      dd -= uViewDir*dot(dd, uViewDir);
      float dl = length(dd);
      float fi = exp(-dl*dl/0.5)*uImp[i].w;
      wp += dd*mix(-0.07, 0.0, geo)*fi + (dd/(dl + 0.05))*mix(0.0, 0.35, geo)*fi + uImpV[i]*mix(0.2, 0.4, geo)*fi;
      gather += fi;
      // and its wave: uImpT = (seconds since the touch, its strength). Half way round in 1.5 s
      float age = uImpT[i].x;
      if(age >= 0.0 && age < 4.0){
        vec3 lp = (uImp[i].xyz - uOrigin)*uRot;
        float dth = abs(mod(thD - atan(lp.y, lp.x) + 3.14159, 6.28318) - 3.14159) + isCur*hc*1.4;
        // at each place the wave is an instant: it peaks about 120 ms after the front arrives and is gone in about 900 ms
        float tau = age - dth/2.094;                                                             // seconds since the front passed here
        float env = smoothstep(0.0, 0.12, tau)*exp(-max(tau - 0.12, 0.0)*5.0);
        float tm = age - 1.5;                                                                    // and where the two fronts meet, once more
        float meet = exp(-pow((dth - 3.14159)/0.55, 2.0))*smoothstep(0.0, 0.12, tm)*exp(-max(tm - 0.12, 0.0)*5.0);
        float beads = 0.2 + 0.8*pow(0.5 + 0.5*cos(dth*13.0 - age*9.0), 3.0);                           // separate beads, not a band
        pulse += uImpT[i].y*(env*exp(-age*0.35) + 0.6*meet)*beads*0.75;
      }
    }
    // the other half answers: a hot strike sends an ice glint through the discs, from the zone round to the far side in under 400 ms
    { float dth0 = abs(mod(thD + 3.14159, 6.28318) - 3.14159) + isCur*hcC*0.8;                      // angle from the ring's hot side
      float gl = uAnswer.y*exp(-pow((dth0 - 1.0 - uAnswer.z*5.6)/0.42, 2.0))*smoothstep(0.0, 0.08, uAnswer.z)*(1.0 - geo);
      pulse += gl*(0.35 + 0.65*step(0.45, r1)); }
    pulse = min(pulse, 1.0);
    wp += uRot*nT*pulse*0.035*sc;
    // nothing is ever drawn smaller than about two and a half pixels: fewer discs, never finer ones
    vec4 cc = projectionMatrix*viewMatrix*vec4(wp, 1.0);
    float pxPerUnit = projectionMatrix[1][1]*uRes.y*0.5/max(cc.w, 0.1)*sc;
    float grow = max(1.0, 1.3/max(aP.w*pxPerUnit, 1e-3));
    float growW = mix(max(1.0, 1.6/max(wd*pxPerUnit, 1e-3)), 1.0, skinOff);
    vec3 offC = (uc*corner.x + vc*corner.y)*size*grow;
    vec3 offH = dh*corner.x*len + sh*corner.y*wd*growW;
    vec3 off = mix(offC, offH, geo)*sc;
    vec3 n = normalize(mix(nc, nh, geo));
    wp += uRot*off;
    if(life > 0.93 && wi > 0.3) wp = vec3(0.0, -400.0, 0.0);                 // a spent spark is already black; it leaves unseen

    // ---- light on the body as a whole, so the ring reads as a solid thing: lit from above and in front, deep in shadow inside
    vec3 nTw = uRot*nT, V = normalize(uCamPos - wp);
    vec3 Lk = normalize(vec3(0.22, 0.8, 0.56));
    float inward = max(dot(nT.xy, -er), 0.0)*isRing;
    float form = mix(0.05, 1.0, smoothstep(-0.4, 0.65, dot(nTw, Lk)))*mix(0.12, 1.0, smoothstep(0.3, 0.95, aT.w))*(1.0 - 0.7*inward);
    float rimK = pow(1.0 - abs(dot(nTw, V)), 2.0)*isRing;
    form *= 1.0 + 1.8*rimK;                                                  // brightest at the rim
    form = mix(form, mix(0.5 + 0.45*hcC + 0.5*r2*r2, 0.4 + 0.5*hc + 0.7*r2*r2, geo), isCur);                       // the curtain climbs into the mouth's light
    form = mix(form, 0.9, isLoose);
    form *= 1.0 + min(gather, 2.0)*mix(0.6, 0.15, geo) + thrown*0.4;
    // what lies behind is darker and hazier
    float back = smoothstep(0.12, -0.3, (uRot*pl).z/max(sc, 1e-3))*(1.0 - isLoose);
    form *= 1.0 - 0.55*back;

    // ---- colour: ONE hue, from deep violet-black through the hue itself to ice and near-white; sparse teal and rose
    float mx = max(max(uPalA.r, uPalA.g), max(uPalA.b, 1e-3));
    vec3 D = pow(uPalA/mx, vec3(1.3));                                       // the hue of the moment, at full strength
    vec3 B = pow(uPalB/max(max(uPalB.r, uPalB.g), max(uPalB.b, 1e-3)), vec3(1.5));
    vec3 ice = mix(D, vec3(0.84, 0.92, 1.0), 0.8), lilac = mix(D, vec3(0.7, 0.62, 1.0), 0.74);
    vec3 mid = mix(D, vec3(0.34, 0.42, 0.62), 0.68);                           // violet-blue: the hue, turned a little to lilac
    // the tone lies in LARGE regions over the whole form: about a third pale, a third middle, a third in shadow. A region is pale
    // where the broad pattern and the light agree, so the body has a lit side and a dark one, not salt and pepper
    float lit = mix(smoothstep(-0.5, 0.7, dot(nTw, Lk)), 0.55 + 0.3*hcC, isCur);
    float tone = ptch*0.62 + lit*0.38 + (pick - 0.5)*0.07;
    float pale = smoothstep(0.56, 0.66, tone), shade = 1.0 - smoothstep(0.4, 0.5, tone);
    vec3 ink = mix(mid, mix(lilac, ice, smoothstep(0.42, 0.7, aE.z + 0.6*(tone - 0.7))), pale);
    ink = mix(ink, mix(D*D, vec3(0.1, 0.13, 0.22), 0.55)*0.55 + mid*0.1, shade);                                // slate in the shadow
    ink = mix(ink, vec3(0.1, 0.85, 0.74), smoothstep(0.7, 0.74, aE.z)*step(0.3, pick)*0.85);                 // small islands of teal
    ink = mix(ink, vec3(1.0, 0.36, 0.6), (1.0 - smoothstep(0.27, 0.31, aE.z))*step(0.3, pick)*0.8);          // and of rose
    ink = mix(ink, vec3(0.93, 0.95, 1.0), clamp(rimK*1.5 - 0.45, 0.0, 0.6)*step(0.5, aT.w)*isRing*pale);                     // near-white where the rim is hottest
    form *= mix(mix(0.42, 1.0, smoothstep(0.34, 0.54, tone))*(1.0 + 0.5*pale), 1.0, geo);      // the forged state keeps its own light

    // ---- heat: how much of the heart's light reaches this blade. It falls off fast: the skin stays black steel
    float hotDepth = aT.w*mix(1.0, 0.5, tuck);
    float low = smoothstep(0.1, -0.85, er.y);                                 // the fire sits low in the ring
    float heat = isRing*pow(1.0 - hotDepth, 1.1 - 0.35*low)*(1.0 + 0.45*low)*(1.0 - bristle*0.6) + isCur*0.8*exp(-hc*3.0) + isLoose*pow(1.0 - life, 1.6);
    heat = min(heat*(1.0 + 0.5*uWorld2.y + 0.55*uAnswer.x) + 0.12*uAnswer.x*isRing*(1.0 - bristle) + thrown*0.3, 1.2)*smoothstep(0.4, 0.85, wi);
    vX = vec4(r5, back, near*(1.0 - geo), hcC*isCur);
    vH = mix(-nTw, vec3(0.0, -1.0, 0.15), isCur);

    vW = wp; vN = uRot*n; vNt = nTw;
    vNd = vN + uRot*(uc*corner.x*0.45*(1.0 - geo) + mix(vc*0.45, sh*1.6, geo)*corner.y)*0.42;      // a disc is slightly domed; it creases into two ground faces
    vInk = ink;
    vQ = vec4(corner, wi, 0.35 + 2.2*r2);
    vK = vec4(form, heat, life, kind);
    vB = vec3(warm, frost, pulse);
    gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
  }`,hv=Hh.replace("void main(){",`attribute float aI; uniform vec2 uExpCorner, uExpDim; uniform float uExpSel; varying vec4 vOut;
  void main(){`).replace("vec2 corner = position.xy;","vec2 corner = uExpCorner;").replace(/gl_Position = projectionMatrix\*viewMatrix\*vec4\(wp, 1\.0\);\s*\}\s*$/,`
    vOut = uExpSel < 0.5 ? vec4(wp, kind) : uExpSel < 1.5 ? vec4(wp, wi) : uExpSel < 2.5 ? vec4(wp, heat) : uExpSel < 3.5 ? vec4(ink, form)
      : uExpSel < 4.5 ? vec4(slab, spike, wire, life) : vec4(uRot*n, 0.35 + 2.2*r2);
    gl_Position = vec4((vec2(mod(aI, uExpDim.x), floor(aI/uExpDim.x)) + 0.5)/uExpDim*2.0 - 1.0, 0.0, 1.0); gl_PointSize = 1.0;
  }`),dv=`
  ${Yt}
  varying vec3 vW; varying vec3 vN; varying vec3 vNd; varying vec3 vInk; varying vec3 vNt; varying vec4 vQ; varying vec4 vK; varying vec3 vB; varying vec4 vX; varying vec3 vH;
  uniform sampler2D tEnv; uniform float uLead, uLeadP;
  void main(){
    if(uClip > 0.5 && vW.y < 0.0) discard;
    float wi = vQ.z;
    float dull = smoothstep(0.0, 0.4, wi), sharp = smoothstep(0.35, 0.85, wi), steelK = smoothstep(0.25, 0.7, wi);
    // the outline: a round disc, a tapered blade, and every shape between
    float r = length(vQ.xy);
    float dDisc = r - 1.0;
    float prof = min(min((1.0 - vQ.x)*vQ.w, (1.0 + vQ.x)*(2.9 - vQ.w)), 1.0);
    float dBlade = abs(vQ.y) - prof;
    float d = mix(dDisc, dBlade, sharp);
    float cov = clamp(0.5 - d/max(fwidth(d), 1e-4), 0.0, 1.0);
    cov = mix(cov, 0.8*(1.0 - smoothstep(0.35, 1.0, r)), vX.z);              // a disc close to the eye is soft
    if(cov < 0.04) discard;
    if(uSil > 0.5){ gl_FragColor = vec4(vec3(6.0), cov); return; }
    vec3 V = normalize(uCamPos - vW);
    float sgn = dot(normalize(vN), V) < 0.0 ? -1.0 : 1.0;
    vec3 N = normalize(vNd)*sgn;
    vec3 R = reflect(-V, N);
    vec3 Lk = normalize(vec3(0.22, 0.8, 0.56)), Lf = normalize(vec3(-0.62, 0.12, 0.77)), Lh = normalize(vec3(0.85, -0.1, 0.5)), Lg = normalize(vec3(0.5, 0.35, 0.8));
    float form = vK.x, warm = vB.x, frost = vB.y, back = vX.y;
    vec3 pl = uPtr.xyz - vW; float pd = dot(pl, pl);
    float lamp = uPtr.w/(1.0 + pd*3.0);
    float kM = clamp(dot(uCoreColM, vec3(0.3333))/1.25, 0.25, 1.6);
    vec3 white = vec3(1.0, 0.93, 0.82), orange = vec3(1.0, 0.27, 0.03), mouth = vec3(1.0, 0.07, 0.045);      // the forge keeps its own colours; the desk only sets how hard it burns
    vec3 light = mix(uCoreCol, vec3(dot(uCoreCol, vec3(0.3333))), 0.3);
    float mx = max(max(uPalA.r, uPalA.g), max(uPalA.b, 1e-3));
    vec3 D = pow(uPalA/mx, vec3(1.3));

    // ---- COLD: translucent lacquer, lit from within. Light comes THROUGH the disc (its rim brighter than its face); only some
    // carry a sharp glint; the shadow side goes to deep colour, then black. As it changes the lacquer dulls and darkens.
    vec3 ink = mix(vInk, vec3(dot(vInk, vec3(0.3333)))*0.5 + 0.02, dull*0.85)*(1.0 - 0.6*dull);
    float dif = 0.15 + 0.85*max(dot(N, Lk), 0.0) + 0.25*max(dot(N, Lf), 0.0);
    float glintOn = step(0.6, vX.x);
    float sk = glintOn*(pow(max(dot(R, Lk), 0.0), 90.0)*26.0 + pow(max(dot(R, Lg), 0.0), 70.0)*16.0 + pow(max(dot(R, Lf), 0.0), 60.0)*10.0) + pow(max(dot(R, Lk), 0.0), 5.0)*0.5;
    float rimT = smoothstep(0.45, 0.95, r);
    vec3 deep = ink*ink*0.7 + ink*0.3;
    vec3 cold = mix(deep, ink, clamp(form, 0.0, 1.0))*light*dif*form*2.2;                          // the face in the room's light
    cold += ink*light*(0.38 + 1.25*rimT)*(0.22 + 0.78*clamp(form, 0.0, 1.6))*(1.0 - 0.75*dull)*1.5; // the light inside the body, through the lacquer
    cold += mix(ink, vec3(1.0), 0.7)*light*sk*(0.15 + 0.85*form)*(1.0 - 0.7*dull)*(sgn > 0.0 ? 1.0 : 0.25);
    cold += (mix(vInk, vec3(1.0), 0.3)*orange*(0.1 + 0.9*max(dot(N, Lh), 0.0))*0.75 + orange*pow(max(dot(R, Lh), 0.0), 20.0)*1.6)*warm*kM*(0.35 + 0.65*form)*(1.0 - 0.85*dull);
    cold += vec3(1.0, 0.5, 0.12)*mix(vInk, vec3(1.0), 0.5)*(0.25 + 1.3*rimT)*warm*warm*kM*0.9*(1.0 - 0.85*dull);      // amber through the lacquer, strongest at the rim
    cold = mix(cold, D*D*light*0.02, back*0.4);                                                    // haze over what is behind
    cold += mix(vInk, vec3(1.0), 0.4)*min(lamp, 1.5)*(0.25 + 0.5*rimT + 2.0*pow(max(dot(R, normalize(pl)), 0.0), 6.0))*(1.0 - 0.92*dull);
    cold *= 1.0 - 0.45*vX.z;

    // ---- HOT: forged steel. Near-black faces, a razor-thin bright line on each ground edge, the red mouth mirrored from above.
    // The heat is inside: it lights the faces that look at it and dies quickly outward. No surface glows of itself but the heart's own.
    float h = vK.y;
    float curK = step(0.5, vK.w)*(1.0 - step(1.5, vK.w));
    h *= mix(1.0, smoothstep(0.35, 1.0, vQ.x), curK);                                              // a hanging wire is dark; only its lower end is warm
    vec3 Hd = normalize(vH);
    float e = abs(vQ.y)/max(prof, 0.05);
    float line = smoothstep(0.74, 0.92, e)*sharp;                                                  // the ground edge
    float ndv = max(dot(N, V), 0.0);
    float up = max(R.y, 0.0), upN = max(N.y, 0.0);
    float brush = (0.3 + 0.7*e*e)*(0.6 + 0.4*sin(vQ.x*7.0 + vX.x*40.0));                          // a ground face is never one flat mirror: it is brightest along its edges and streaked along its length
    float skh = min(pow(max(dot(R, Lk), 0.0), 120.0)*9.0, 1.6)*brush + pow(max(dot(R, Lf), 0.0), 40.0)*0.8*brush;
    vec3 steel = vec3(0.0035, 0.004, 0.0055);
    steel += mouth*(pow(up, 2.5)*0.22 + pow(up, 14.0)*1.5*brush + upN*upN*0.05)*kM*(0.35 + 0.65*form);   // the mouth above, in the faces turned to it
    steel += mix(vec3(0.72, 0.78, 0.9), D*light*1.5, frost*0.8)*skh*(0.2 + 0.8*form);
    steel += mix(vec3(0.5, 0.55, 0.66), mouth, 0.35)*line*(0.1 + 1.3*pow(1.0 - ndv, 1.5) + 0.5*up)*(0.25 + 0.75*form);      // the edge catches what the face does not
    steel += mix(D, vec3(0.8, 0.9, 1.0), 0.5)*light*frost*(1.1*line + 2.4*pow(max(dot(R, Lf), 0.0), 40.0)*brush + 1.6*pow(max(dot(R, normalize(vec3(-0.85, 0.2, 0.45))), 0.0), 30.0)*brush)*(0.3 + 0.7*form);      // frost: on the edges and in hard points only
    float toHeat = max(dot(N, Hd), 0.0), specHeat = pow(max(dot(R, Hd), 0.0), 6.0);
    vec3 heatL = mix(vec3(0.8, 0.07, 0.005), orange, smoothstep(0.15, 0.8, h));       // deep orange far from it, white only at the heart
    float hp = min(h + vB.z*(0.35 + 0.6*h)*step(vK.w, 0.5), 1.1);                                  // a touch passing: the edges and the hard reflections of the heat flare; the faces do not
    steel += min(heatL*(pow(h, 1.5)*(0.12 + 2.2*toHeat*toHeat + 2.0*specHeat) + pow(hp, 1.5)*1.4*line + (pow(hp, 1.5) - pow(h, 1.5))*2.5*pow(specHeat, 4.0))*kM*1.8, vec3(2.2, 1.2, 0.6))*(1.0 - step(1.5, vK.w))*sharp;
    steel += mix(vec3(0.9, 0.12, 0.01), mix(orange, white, 0.55)*3.2, e*e)*(0.35 + 0.65*e*e)*smoothstep(0.72, 0.95, h)*min(kM, 1.1)*(1.0 - step(0.5, vK.w));                    // the heart's own blades burn
    steel = mix(steel, steel*0.5 + vec3(0.02, 0.003, 0.002)*kM, back*0.5);
    vec3 spark = mix(vec3(0.75, 0.05, 0.01), mix(orange*2.0, white*5.0, smoothstep(0.6, 1.0, h)), smoothstep(0.1, 0.5, h))*smoothstep(0.0, 0.1, h)*kM;
    vec3 hot = mix(steel, spark, step(1.5, vK.w));
    hot += mix(orange, white, 0.6)*min(lamp, 1.5)*(pow(max(dot(R, normalize(pl)), 0.0), 60.0)*3.0 + line*0.7);      // a lamp near steel: a hard point and the edges, never the face

    vec3 col = mix(cold, hot, steelK);
    // the touch passing through is LIGHT, never a colour laid on a face. Cold: a glint that runs over the discs, ice at its
    // peak and violet as it leaves. Hot: the ground edges flare white-orange and fall back through orange; the faces stay dark.
    float pu = vB.z;
    vec3 runC = mix(D, vec3(0.86, 0.94, 1.0), pu)*light;
    vec3 wave = runC*pu*(pow(max(dot(R, Lg), 0.0), 10.0)*3.2 + pow(max(dot(R, Lk), 0.0), 10.0)*2.2 + rimT*0.45)*(0.3 + 0.7*clamp(form, 0.0, 1.0))*(sgn > 0.0 ? 1.0 : 0.3)*(1.0 - steelK);
    wave += mix(orange, white, pu*pu)*pu*line*(0.5 + 1.6*pow(1.0 - ndv, 1.5))*kM*steelK*(1.0 - step(1.5, vK.w));
    col += wave;
    col = min(col, vec3(9.0));
    col = applyFogW(col, vW, steelK);
    gl_FragColor = vec4(col, cov);
  }`,fv=`
  ${Yt}
  ${Cc}
  uniform mat3 uRot; uniform vec3 uOrigin; uniform float uScale, uSqueeze, uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec3 vN; varying float vWv;
  void main(){
    float th = atan(position.y, position.x);
    float a = th - uSpin;
    float rr = ${Pn.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
    float thick = 0.66 + 0.34*sin(a - 1.9) + 0.2*sin(2.0*a + 0.6);
    vec3 cl = vec3(cos(th), sin(th), 0.0)*rr;
    float zc = zoneAt(projectionMatrix*viewMatrix*vec4(uOrigin + uRot*(cl*uScale), 1.0));
    float w = clamp(smoothstep(-0.3, 0.2, zc)*uWorld.y + uWorld.z, 0.0, 1.0);
    float low = smoothstep(0.1, -0.85, sin(th));
    vec3 p = cl + normal*(0.004 + 0.2*clamp(thick, 0.3, 1.2))*w*(1.0 + 0.2*low)*(1.0 + 0.25*uWorld2.y + 0.18*uAnswer.x);
    p *= mix(1.0, 0.85, uSqueeze)*uScale*(1.0 - 0.5*smoothstep(0.0, 0.6, uWorld2.x));
    vW = uOrigin + uRot*p; vN = uRot*normal; vWv = w;
    gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
    if(w < 0.01) gl_Position = vec4(0.0, 0.0, -3.0, 1.0);
  }`,pv=`
  ${Yt}
  varying vec3 vW; varying vec3 vN; varying float vWv;
  uniform float uLead;
  void main(){
    if(uClip > 0.5 && vW.y < 0.0) discard;
    if(uSil > 0.5){ gl_FragColor = vec4(6.0); return; }
    float ndv = max(dot(normalize(vN), normalize(uCamPos - vW)), 0.0);
    float kM = clamp(dot(uCoreColM, vec3(0.3333))/1.25, 0.25, 1.6);
    vec3 orange = mix(vec3(1.0, 0.3, 0.035), uHotColM, 0.14);
    vec3 col = mix(vec3(1.0, 0.16, 0.012)*1.3, mix(orange*3.0, vec3(1.0, 0.93, 0.82)*7.0, smoothstep(0.5, 0.95, ndv)), smoothstep(0.05, 0.6, ndv)*smoothstep(0.1, 0.7, vWv))*kM*(1.0 + 0.5*uWorld2.y);
    gl_FragColor = vec4(applyFogW(min(col, vec3(7.0)), vW, 1.0), 1.0);
  }`,mv=`
  ${Yt}
  ${Cc}
  uniform mat3 uRot; uniform vec3 uOrigin; uniform float uScale, uSqueeze, uSpin;
  varying vec3 vW; varying vec2 vP; varying float vWv;
  void main(){
    vec3 p = vec3(position.xy, 0.0);
    float sc = mix(1.0, 0.85, uSqueeze)*uScale;
    vW = uOrigin + uRot*(p*sc); vP = position.xy;
    gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
    vWv = clamp(smoothstep(-0.45, 0.15, zoneAt(gl_Position))*uWorld.y + uWorld.z, 0.0, 1.0);
  }`,gv=`
  ${Yt}
  uniform float uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec2 vP; varying float vWv;
  void main(){
    if(uSil > 0.5 || (uClip > 0.5 && vW.y < 0.0)) discard;
    float a = atan(vP.y, vP.x) - uSpin, r = length(vP);
    float rr = ${Pn.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
    float thick = clamp(0.66 + 0.34*sin(a - 1.9) + 0.2*sin(2.0*a + 0.6), 0.2, 1.2);
    float dr = (r - rr)/(${Wo.toFixed(3)}*thick);
    float low = smoothstep(0.1, -0.85, vP.y/max(r, 1e-3));
    float body = exp(-dr*dr*1.3)*(dr < 0.0 ? exp(-dr*dr*1.6) : 1.0), heart = exp(-dr*dr*mix(14.0, 11.0, low));      // it does not fill the hole
    float mx = max(max(uPalA.r, uPalA.g), max(uPalA.b, 1e-3));
    vec3 D = pow(uPalA/mx, vec3(1.3));
    float kP = dot(uCoreCol, vec3(0.3333)), kM = clamp(dot(uCoreColM, vec3(0.3333))/1.25, 0.25, 1.6)*(1.0 + 0.5*uWorld2.y);
    vec3 cold = D*kP*(0.2*body + 0.1*heart);
    vec3 hot = (vec3(1.0, 0.16, 0.012)*(1.5 + 0.5*low)*body + mix(vec3(1.0, 0.3, 0.035), vec3(1.0, 0.93, 0.82), 0.4)*(3.0 + 1.2*low)*heart)*kM;
    vec3 col = mix(cold, hot*(1.0 + 1.1*uAnswer.x), vWv)*(1.0 - 0.6*smoothstep(0.0, 0.6, uWorld2.x));
    gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b))*2.0, 0.0, 1.0));
  }`,vv=i=>i>=1e5?34e3:i>=5e4?22e3:Math.min(i,14e3);function Vh(i,e,t=7,n=!1){let s=Bh(t),r=new gn;r.name="core";let a=vv(e),o=Bh(t*977+131),c=new Float32Array(a*4),l=new Float32Array(a*4),d=new Float32Array(a*4),h=new Float32Array(a*4),u=new Float32Array(a*4),v=new Float32Array(a*4),p=Math.PI*2,_=Pn*.35,m=(Z,G)=>{for(let H=Z;H<G;H++){let ne=s(),ue=ne<.58?0:ne<.93?1:2,W=s(),se=W<.62?.0095+s()*.005:W<.955?.0145+s()*.0075:.03+s()*.012,j=0,N=0,xe=0,Q=0,le=0,fe=1,de=1,ze=0,Me=0,we=1;if(ue===0)for(let Ee=0;Ee<30;Ee++){let He=s()*p,ke=s()*p,ft=Math.max(kh(He),Wo*.5),qe=Math.pow(s(),.42);s()<.15&&(qe=1+Math.min(-Math.log(1-s()*.999)*.3,1.5)),ze=ft*qe;let Je=zh(He),Qe=Math.cos(ke),pt=Math.sin(ke);j=Math.cos(He)*(Je+ze*Qe),N=Math.sin(He)*(Je+ze*Qe),xe=ze*pt*.9,Q=Math.cos(He)*Qe,le=Math.sin(He)*Qe,fe=pt,de=Math.min(qe,1);let gt=Go(j*3.3+11,N*3.3+5,xe*3.3+2),Et=Ni(j*9+2,N*9+7,xe*9+4);if(gt>.43&&Et>.25+.3*(qe>.8?1:0)||qe<.35)break}else if(ue===1){for(let Ee=0;Ee<60;Ee++){Me=Math.pow(s(),1.55);let He=.8+.25*Me,ke=-.08+.1*Math.sin(Me*3.1+.6);j=ke+(s()*2-1)*He,N=_+Me*(Rc+Pn-_);let ft=j*3.4+N*1.1+.8;xe=.2*Math.sin(ft)+(s()-.5)*.1*(1+Me);let qe=-.2*3.4*Math.cos(ft),Je=1/Math.hypot(qe,.15,1);Q=qe*Je,le=.15*Je,fe=Je;let Qe=Math.abs(j-ke)/He,pt=Go(j*2.2+3,N*1.6+9,.5)-.3*Qe*Qe*Qe,gt=j+.05*Math.sin(N*2.1+j*3),Et=.6*Ni(gt*5.5+1,.3,4.2)+.4*Ni(gt*15+8,.7,1.1),z=Me<.22?pt>.33:Et>.4+.32*(Me-.22)/.78+.15*Qe,lt=Me>.3&&s()<.05;if((z||lt)&&(Math.hypot(j,N)>Pn-.05||Ee>50))break}Me>.6&&(se*=.85),de=.95,ze=0}else{let Ee=s()*p,He=s()*p;ze=Math.max(kh(Ee),.1)*(1.25+2*s()*s());let ft=zh(Ee),qe=Math.cos(He)*.5+.45,Je=Math.sqrt(Math.max(1-qe*qe,0))*(s()<.5?-1:1);j=Math.cos(Ee)*(ft+ze*qe),N=Math.sin(Ee)*(ft+ze*qe),xe=ze*Je*.9,Q=Math.cos(Ee)*qe,le=Math.sin(Ee)*qe,fe=Je,de=1,se*=.85}c[H*4]=j,c[H*4+1]=N,c[H*4+2]=xe,c[H*4+3]=se;let Ve=(W>=.955&&W<.985?.016+(se-.03)*.4:se)*(ue===0?.9:.86);if(ue===1){let Ee=0;for(let He=0;He<80;He++){let ke=o()*2-1;Ee=Math.pow(o(),1.25),j=ke*(.98-.12*Ee)-.03;let ft=Math.sqrt(Math.max(Pn*Pn-j*j*.62,.04))-.2+.22*(Ni(j*2.4+5,.4,2.2)-.5);N=ft+Ee*(Pn+Rc-ft);let qe=j*3.1+N*.9+.8;xe=.17*Math.sin(qe)+.08*Math.sin(j*7.3+1.2)+(o()-.5)*.08*(1+Ee);let Je=Go(j*1.15+3,N*.95+9,.5),Qe=Ni(j*6+2,N*6+4,1.5),pt=!1;for(let[mt,St,Fe,Oe]of[[-.42,.16,.12,.2],[.2,-.1,.3,.16],[.62,.12,.05,.12]]){let Xe=mt+St*Ee+.05*Math.sin(Ee*7+mt*9);Ee>Fe&&Math.abs(j-Xe)<Oe*(Ee-Fe)*(.7+.6*Qe)&&(pt=!0)}let gt=Math.abs(ke),Et=Math.pow(1-Ee,1.9)*(1-.6*gt*gt*gt*gt),z=!pt&&Je>.2+.5*Ee*Ee&&o()<.04+.96*Et,lt=o()<.035*(1-.5*Ee);if((z||lt)&&(Math.hypot(j,N)>Pn-.02||He>70))break}we=Ee,Ee>.6&&(Ve*=.9)}else we=de;l[H*4]=j,l[H*4+1]=N,l[H*4+2]=xe,l[H*4+3]=Ve,d[H*4]=Q,d[H*4+1]=le,d[H*4+2]=fe,d[H*4+3]=we,h[H*4]=s(),h[H*4+1]=s(),h[H*4+2]=s(),h[H*4+3]=s(),u[H*4]=Math.min(Math.max(.5+(.7*Ni(j*.95+4,N*.95+8,xe*.95+1)+.3*Ni(j*2.3+1,N*2.3+6,xe*2.3+3)-.5)*2.3+(s()-.5)*.05,0),1),u[H*4+1]=s(),u[H*4+2]=ue,u[H*4+3]=s(),v[H*4]=ze,v[H*4+1]=Me,v[H*4+2]=Go(j*1.1+20,N*1.1+3,xe*1.1+6)+(s()-.5)*.1,v[H*4+3]=s()}};n||m(0,a);let g=n?(async()=>{for(let Z=0;Z<a;){let G=performance.now();for(;Z<a&&performance.now()-G<12;)m(Z,Math.min(Z+100,a)),Z+=100;Z<a&&await new Promise(H=>setTimeout(H,0))}})():Promise.resolve(),x=new On;x.setAttribute("position",new Ot(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),x.setIndex([0,1,2,2,1,3]),x.setAttribute("aP",new jt(l,4)),x.setAttribute("aT",new jt(d,4)),x.setAttribute("aR",new jt(h,4)),x.setAttribute("aC",new jt(u,4)),x.setAttribute("aH",new jt(c,4)),x.setAttribute("aE",new jt(v,4)),x.instanceCount=a;let C={...i,uRot:{value:new ht},uOrigin:{value:Vo.clone()},uSpin:{value:0},uAnswer:{value:new rt(0,0,9,0)},uZone:{value:.26},uImp:{value:[0,1,2,3,4,5].map(()=>new rt(0,3.6,0,0))},uImpV:{value:[0,1,2,3,4,5].map(()=>new U)},uImpT:{value:[0,1,2,3,4,5].map(()=>new tt(-1,0))},uViewDir:{value:new U(0,0,-1)},uSizeK:{value:1},uScale:{value:1},uSqueeze:{value:0},uOpen:{value:0},tEnv:{value:null}},E=new Dt({uniforms:C,side:sn,vertexShader:Hh,fragmentShader:dv,alphaToCoverage:!0}),T=new Dt({uniforms:C,vertexShader:fv,fragmentShader:pv}),M=new Ut(x,E);M.frustumCulled=!1;let f=new gr(Pn,1,10,120);{let Z=f.attributes.position,G=f.attributes.normal;for(let H=0;H<Z.count;H++)Z.setXYZ(H,Z.getX(H)-G.getX(H),Z.getY(H)-G.getY(H),Z.getZ(H)-G.getZ(H))}let b=new Ut(f,T);b.frustumCulled=!1;let L=new Dt({uniforms:C,vertexShader:mv,fragmentShader:gv,transparent:!0,depthWrite:!1,blending:qi,blendEquation:Ii,blendSrc:ii,blendDst:ii,side:sn}),S=new mr(.3,1.45,96,6),I=new Ut(S,L);I.frustumCulled=!1,I.renderOrder=2,r.add(M,b,I);let X=new At,O=new Wn,k={cold:new U(.3,.5,1),coldK:1,hot:new U(1,.5,.2),hotK:1,pos:Vo.clone(),radius:Pn},V=()=>{let Z=C.uPalA.value,G=Math.max(Z.x,Z.y,Z.z,.001),H=C.uCoreCol.value,ne=C.uCoreColM.value,ue=C.uHotColM.value;k.cold.set(Math.pow(Z.x/G,1.3),Math.pow(Z.y/G,1.3),Math.pow(Z.z/G,1.3)),k.coldK=(H.x+H.y+H.z)/3,k.hot.set(1+.16*(ue.x-1),.36+.16*(ue.y-.36),.05+.16*(ue.z-.05)),k.hot.set(k.hot.x*.7+.3,k.hot.y*.7+.28,k.hot.z*.7+.25),k.hotK=Math.min(Math.max((ne.x+ne.y+ne.z)/3/1.25,.25),1.6)*(1+.5*C.uWorld2.value.y),k.pos.copy(C.uOrigin.value),k.radius=Pn*C.uScale.value};return{group:r,shards:M,body:b,glow:I,uniforms:C,maxCount:a,light:k,ready:g,ring:{radius:Pn,tube:Wo,curtain:Rc},setCount(Z){x.instanceCount=Math.max(Math.min(1e3,a),Math.min(a,Math.floor(Z)))},getCount(){return x.instanceCount},setZone(Z){C.uZone.value=Z},setTouch(Z,G,H=1){C.uImpT.value[Z].set(G,H)},pose(Z,G){C.uSpin.value=G;{let H=0,ne=0,ue=9,W=C.uOrigin.value.x;for(let se=0;se<6;se++){let j=C.uImpT.value[se].x,N=C.uImpT.value[se].y;if(!(j<0||j>3||N<=0))if(C.uImp.value[se].x<W){let xe=Math.min(Math.max((j-.1)/.28,0),1),Q=xe*xe*(3-2*xe)*Math.exp(-Math.max(j-.38,0)*2.6);H=Math.max(H,Q*N)}else j<ue&&j<1.2&&(ue=j,ne=N)}C.uAnswer.value.set(Math.min(H,1),Math.min(ne,1),ue,0)}O.set(-.1+.04*Math.sin(Z*.21),.3*Math.sin(Z*.13+.6),.03*Math.sin(Z*.17+1)),X.makeRotationFromEuler(O),C.uRot.value.setFromMatrix4(X),V()},exportState(Z,G){let ne=Math.ceil(a/256),ue=new Float32Array(a);for(let de=0;de<a;de++)ue[de]=de;let W=new nn(256,ne,{type:Cn,format:pn,depthBuffer:!1,minFilter:Bt,magFilter:Bt}),se=new On;se.setAttribute("position",new Ot(new Float32Array(3),3));for(let de of["aP","aT","aR","aC","aH","aE"])se.setAttribute(de,x.getAttribute(de));se.setAttribute("aI",new jt(ue,1)),se.instanceCount=a;let j={...C,uExpCorner:{value:new tt},uExpSel:{value:0},uExpDim:{value:new tt(256,ne)}},N=new Dt({uniforms:j,vertexShader:hv,fragmentShader:"varying vec4 vOut; void main(){ gl_FragColor = vOut; }",blending:Pi,depthTest:!1,depthWrite:!1}),xe=new as(se,N);xe.frustumCulled=!1;let Q=new is;Q.add(xe);let le=Z.getRenderTarget(),fe=[];for(let[de,ze,Me]of[[0,0,0],[1,1,0],[2,0,1],[3,0,0],[4,0,0],[5,0,0]]){j.uExpSel.value=de,j.uExpCorner.value.set(ze,Me),Z.setRenderTarget(W),Z.setClearColor(0,0),Z.clear(),Z.render(Q,G);let we=new Float32Array(256*ne*4);Z.readRenderTargetPixels(W,0,0,256,ne,we),fe.push(we)}return Z.setRenderTarget(le),W.dispose(),se.dispose(),N.dispose(),{count:a,width:256,height:ne,passes:fe,rot:C.uRot.value.elements.slice(),origin:C.uOrigin.value.toArray(),scale:C.uScale.value,spin:C.uSpin.value,time:C.uTime.value,zone:C.uZone.value,seam:C.uWorld.value.x}},dispose(){x.dispose(),f.dispose(),S.dispose(),E.dispose(),T.dispose(),L.dispose()}}}function Gh(i,e,t){let n=new nn(e,t,{type:fn,format:pn,depthBuffer:!0,stencilBuffer:!1,minFilter:Vt,magFilter:Vt,generateMipmaps:!1});n.texture.colorSpace=cn;let s=new ln,r={...i,uRefl:{value:n.texture},uReflVP:{value:new At},uWaves:{value:1},uSqueeze:{value:.5}},a=new Ri(280,170,1,1);a.rotateX(-Math.PI/2),a.translate(22,0,-5);let o=new Dt({uniforms:r,side:sn,vertexShader:`
      varying vec3 vW;
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      ${Yt}
      uniform sampler2D uRefl; uniform mat4 uReflVP; uniform float uWaves; uniform float uSqueeze; uniform vec4 uRing[10];
      float ringAt(vec2 p, int i){ float age = uTime - uRing[i].z; if(age < 0.0 || age > 4.5) return 0.0; float r = length(p - uRing[i].xy) - age*1.15; return exp(-r*r*5.0)*exp(-age*0.75)*uRing[i].w; }
      varying vec3 vW;
      float gW;
      float height(vec2 p){
        float t = uTime;
        float hgt = 0.0;
        // metal: the surface shakes in standing waves
        float sw = sin(p.x*7.0)*sin(p.y*9.0)*cos(t*17.0) + 0.6*sin(p.x*15.0 + 1.0)*sin(p.y*13.0)*cos(t*23.0 + 1.0);
        hgt += sw*(0.05 + 0.12*uWorld2.y + 0.3*uWorld.w)*gW;
        // piano: single rings where the notes fall
        for(int i=0;i<2;i++){
          float fi = float(i); float cl = t/5.3 + fi*0.37; float ci = floor(cl), cf = fract(cl);
          vec2 c0 = (vec2(hash11(ci*3.1 + fi*7.0), hash11(ci*5.7 + fi*3.0)) - 0.5)*vec2(5.0, 4.0) + vec2(0.0, 2.2);
          float rr = length(p - c0);
          hgt += sin(rr*11.0 - cf*26.0)*0.11*exp(-pow(rr - cf*4.2, 2.0)*3.0)*(1.0 - cf)*(1.0 - gW);
        }
        float calm = mix(0.16, 1.0, gW);
        hgt += vnoise2(p*0.7 + vec2(t*0.11, t*0.07)) * 0.34*calm;
        hgt += vnoise2(p*vec2(2.1,2.9) - vec2(t*0.16, -t*0.12)) * 0.2*calm;
        hgt += vnoise2(p*vec2(5.1,7.3) + vec2(-t*0.22, t*0.19)) * 0.11*calm;
        hgt += vnoise2(p*vec2(11.0,17.0) + vec2(t*0.3, t*0.27)) * 0.06;

        // rings walking out from under the core
        float r = length(p);
        hgt += sin(r*5.5 - t*2.4) * 0.05 * exp(-r*0.16) * (0.75 + 0.25*uRate);
        float rp = length(p - uPtr.xz);                                  // the pointer leaves a wake on the water
        hgt += sin(rp*9.0 - t*5.0) * 0.07 * exp(-rp*0.7) * uPtr.w;
        for(int i=0;i<10;i++){ float age = t - uRing[i].z; hgt += sin((length(p - uRing[i].xy) - age*1.15)*13.0)*0.2*ringAt(p, i); }   // a shard has landed
        return hgt;
      }
      void main(){
        gW = worldUv(gl_FragCoord.xy/uRes);
        vec2 p = vW.xz;
        float dist = length(vW - uCamPos);
        float e = 0.012 + dist*0.0016;
        float h0 = height(p);
        vec2 gr = vec2(height(p+vec2(e,0.0))-h0, height(p+vec2(0.0,e))-h0)/e;
        float amp = 0.34*uWaves*mix(0.8, 1.7, gW);
        vec3 N = normalize(vec3(-gr.x*amp, 1.0, -gr.y*amp));
        vec3 V = normalize(uCamPos - vW);
        if(uCamPos.y < 0.0){
          // from below: a dark ceiling with one bright window straight overhead, and the core's light broken on it
          float up = max(-V.y, 0.0);
          float win = smoothstep(0.5, 0.86, up + (N.x + N.z)*0.25);
          // the surface far above shimmers: fine, layered, always moving, brightest where the shaft breaks in, gone at the edges
          vec2 q = vW.xz; float tt = uTime;
          float s1 = pow(1.0 - abs(vnoise2(q*0.55 + vec2(tt*0.13, tt*0.08)) - vnoise2(q*0.6 - vec2(tt*0.1, -tt*0.12))), 7.0)*0.55;
          float s2 = pow(1.0 - abs(vnoise2(q*1.3 - vec2(tt*0.2, tt*0.15)) - vnoise2(q*1.45 + vec2(tt*0.17, -tt*0.21))), 10.0)*0.7;
          float s3 = pow(1.0 - abs(vnoise2(q*2.9 + vec2(tt*0.3, -tt*0.2)) - vnoise2(q*3.3 - vec2(tt*0.26, tt*0.31))), 20.0);
          float dsurf = length(vW - uCamPos);
          float fine = smoothstep(70.0, 22.0, dsurf);                         // the far surface blurs out
          float breach = exp(-dot(q - uBeamA.xz, q - uBeamA.xz)/420.0)*step(0.001, uBeamA.w) + 0.04;
          float boil = gW*(0.6 + 0.8*uWorld2.y);                               // metal: the water boils
          float far1 = smoothstep(120.0, 45.0, dsurf);
          float shim = (s1*0.5*far1 + (s2*0.34*fine + s3*0.22*fine*fine)*(1.0 - 0.85*gW))*breach*(1.0 + 1.3*boil) + boil*0.3*fine*pow(vnoise2(q*0.9 + vec2(sin(tt*5.0), cos(tt*4.0))*0.8), 3.0)*breach;
          vec3 cu = mix(vec3(0.0006,0.004,0.006), uCoolCol*0.03 + vec3(0.006,0.03,0.03), win)*(1.0 - gW) + mix(mix(uPalC, vec3(1.0), 0.35), mix(uHotColM, vec3(1.0, 0.9, 0.8), 0.4), gW)*shim*(0.25 + 0.75*win);
          vec3 Lc2 = uCorePos - vW; float d2 = length(Lc2);
          cu += coreLight(vW)*pow(max(dot(normalize(N*vec3(1.0,-1.0,1.0)), normalize(Lc2/d2 + V)), 0.0), 60.0)*3.0/(1.0 + d2*d2*0.03);
          gl_FragColor = vec4(mix(cu, applyFog(cu, vW), 0.5), 1.0); return;
        }
        float ndv = max(dot(N,V), 0.0);
        float F = 0.03 + 0.97*pow(1.0-ndv, 5.0);
        F = clamp(F*1.25 + 0.06, 0.0, 1.0);
        // mirror, pulled about by the ripples (stretch vertically like real glitter)
        // The frame is too short to hold a true mirror of the top, so the mirror is drawn
        // as a nearer point on the water would see it: the image closes up toward the machine.
        float sq = mix(1.0, uSqueeze, smoothstep(2.9, 5.8, length(vW.xz)));
        vec2 pm = uCamPos.xz + (vW.xz - uCamPos.xz)*sq;
        vec4 c = uReflVP*vec4(pm.x + N.x*0.55, 0.0, pm.y + N.z*0.55, 1.0);
        vec2 uv = c.xy/c.w*0.5+0.5;
        uv.y += (N.z*0.03 - abs(N.x)*0.008);
        vec3 refl = texture2D(uRefl, clamp(uv, 0.001, 0.999)).rgb;
        vec3 body = vec3(0.004,0.006,0.016) + uCoolCol*0.004;
        vec3 col = mix(body, refl*1.5, F);
        // glitter path: the core is a big light, the surface has thousands of facets
        vec3 cl = coreLightW(vW + vec3(0.0, 3.0, 0.0), gW);
        vec3 Lc = uCorePos - vW; float dc = length(Lc); Lc /= dc;
        float sc = pow(max(dot(N, normalize(Lc+V)), 0.0), 220.0);
        col += cl * (sc * 4.5 + pow(max(dot(N, normalize(Lc+V)), 0.0), 60.0)*0.1) / (1.0 + dc*dc*0.02);
        vec3 Lh = uHotPos - vW; float dhh = length(Lh); Lh /= dhh;
        float sh = pow(max(dot(N, normalize(Lh+V)), 0.0), 300.0);
        col += mix(uHotCol, uHotColM, gW) * sh * mix(5.0, 9.0, gW) / (1.0 + dhh*dhh*0.02);
        col = mix(col, col*vec3(1.15,0.85,0.85), gW*0.5);
        { float rg = 0.0; for(int i=0;i<10;i++) rg += ringAt(vW.xz, i); col += mix(uPalC, vec3(1.0), 0.4)*rg*0.22; }
        { float rp2 = length(vW.xz - uPtr.xz); col += mix(uPalC, vec3(1.0), 0.3)*uPtr.w*0.05*exp(-rp2*rp2*0.25); }
        col = applyFogW(col, vW, gW);
        gl_FragColor = vec4(col, 1.0);
      }`}),c=new Ut(a,o);c.name="water",c.frustumCulled=!1,c.renderOrder=5;let l=new U;return{mesh:c,target:n,uniforms:r,setSize(d,h){n.setSize(Math.max(2,Math.floor(d)),Math.max(2,Math.floor(h)))},render(d,h,u,v){s.fov=Math.min(u.fov*2.3,96),s.aspect=u.aspect,s.near=u.near,s.far=u.far,s.updateProjectionMatrix(),s.position.set(u.position.x,-u.position.y,u.position.z),l.set(v.x,-v.y,v.z),s.up.set(0,1,0),s.lookAt(l),s.updateMatrixWorld(!0),r.uReflVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let p=i.uCamPos.value,_=p.y;c.visible=!1,i.uClip.value=1,p.y=-_;{let M=i.uCorePos.value,f=s.projectionMatrix.elements,b=u.projectionMatrix.elements;l.copy(M).project(s);let L=l.x,S=l.y;l.set(M.x,M.y+1.5,M.z).project(s),i.uReflCore.value.set(L*.5+.5,S*.5+.5,f[0]/b[0],Math.abs(l.y-S)*.5),l.copy(M).project(u),i.uCoreScr.value.set(l.x*.5+.5,l.y*.5+.5)}let m=i.uWorld.value.x,g=i.uRes.value.x,x=i.uRes.value.y,C=u.projectionMatrix.elements,T=((1.22-1.44*m)*2-1+C[8])/C[0]*s.projectionMatrix.elements[0];i.uWorld.value.x=(1.22-(T*.5+.5))/1.44,i.uRes.value.set(n.width,n.height),d.setRenderTarget(n),d.clear(),d.render(h,s),i.uWorld.value.x=m,i.uRes.value.set(g,x),p.y=_,i.uClip.value=0,c.visible=!0},dispose(){n.dispose(),a.dispose(),o.dispose()}}}function Wh(i,e){let t=99173,n=()=>(t=t*1664525+1013904223>>>0,t/4294967296),s=new Float32Array(e*4);for(let l=0;l<e;l++)s[l*4]=n(),s[l*4+1]=n(),s[l*4+2]=n(),s[l*4+3]=n();let r=new On;r.setAttribute("position",new Ot(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("aR",new jt(s,4)),r.instanceCount=e;let a={...i,uFocus:{value:13},uAperture:{value:60},uViewH:{value:900},uTanHalf:{value:.2867},uBox0:{value:new U(-8,.1,-7)},uBox1:{value:new U(18,9,20)}},o=new Dt({uniforms:a,transparent:!0,depthWrite:!1,depthTest:!0,blending:Rn,vertexShader:`
      ${Yt}
      attribute vec4 aR;
      uniform float uFocus, uAperture, uViewH, uTanHalf; uniform vec3 uBox0, uBox1;
      varying vec2 vUv; varying vec3 vCol; varying float vSoft; varying float vStretch;
      void main(){
        float t = uTime;
        vec3 q0 = vec3(aR.x, aR.y, aR.z);
        vec4 cq = projectionMatrix*viewMatrix*vec4(uBox0 + fract(q0 - uBox0/uBox1)*uBox1, 1.0);
        float wv = worldClip(cq);
        vec3 q = vec3(aR.x, fract(aR.y + t*mix(0.004, 0.11, wv)*(0.4+aR.w)), aR.z);
        q.x = fract(q.x + 0.012*sin(t*0.13 + aR.w*40.0) + t*0.0015);
        q.z = fract(q.z + 0.010*cos(t*0.11 + aR.x*50.0));
        vec3 w = uBox0 + fract(q - uBox0/uBox1)*uBox1;      // the box follows the camera; motes stay put in the world
        { vec3 dp = w - uPtr.xyz; float dd = dot(dp, dp); w += normalize(dp + 1e-4)*uPtr.w*0.9*exp(-dd*0.6); }   // dust parts round the pointer
        vec4 mv = viewMatrix*vec4(w,1.0);
        float z = max(-mv.z, 0.2);
        float pxPerM = uViewH/(2.0*uTanHalf*z);
        float base = (0.004 + 0.008*aR.w*aR.w)*pxPerM;       // radius in px when sharp
        float coc = abs(1.0/uFocus - 1.0/z)*uAperture*(uViewH/900.0);
        float rad = max(base*mix(1.0, 0.7, wv) + coc*(1.0 - wv), 0.9);
        vStretch = mix(1.0, 2.2, wv);
        float energy = (base*base)/(rad*rad);                // a defocused mote spreads its light
        vec3 lc = uCorePos - w; float dc2 = dot(lc,lc);
        vec3 lh = uHotPos - w; float dh2 = dot(lh,lh);
        vec3 light = mix(uCoolCol*0.035, uHotColM*(0.5 + 2.5*aR.w*aR.w)*(0.6 + uWorld2.y), wv) + coreLightW(w, wv)*0.0 + mix(uPalC, vec3(1.0), 0.3)*uPtr.w*2.0/(0.6 + dot(w - uPtr.xyz, w - uPtr.xyz)*2.0) + coreLight(w)*7.0/(1.5+dc2) + uHotCol*5.0/(2.0+dh2);
        light += mix(uPalC, vec3(1.0), 0.5)*beamAt(w)*1.6*(1.0 - wv) + uHotColM*beamAt(w)*2.5*wv;       // silt in the shaft; sparks when the hall turns
        float tw = 0.6 + 0.4*sin(t*(0.6+aR.z*2.0) + aR.x*30.0);
        vCol = light * tw * min(energy, 1.0) * 2.2 * smoothstep(0.4, 1.6, z);
        vSoft = clamp(rad/3.0, 0.0, 1.0);
        vUv = position.xy;
        vec4 clip = projectionMatrix*mv;
        clip.xy += position.xy * vec2(1.0, vStretch) * rad * 2.0 / vec2(uViewH*projectionMatrix[1][1]/projectionMatrix[0][0], uViewH) * clip.w;
        gl_Position = clip;
      }`,fragmentShader:`
      varying vec2 vUv; varying vec3 vCol; varying float vSoft;
      void main(){
        float r = length(vUv);
        if(r>1.0) discard;
        float edge = 1.0 - smoothstep(mix(0.3,0.86,vSoft), 1.0, r);
        float rim = 1.0 + 0.5*vSoft*smoothstep(0.55, 0.95, r);   // bokeh discs are brighter at the rim
        gl_FragColor = vec4(vCol*edge*rim, 1.0);
      }`}),c=new Ut(r,o);return c.frustumCulled=!1,c.renderOrder=10,c.name="dust",{mesh:c,uniforms:a,dispose(){r.dispose(),o.dispose()}}}var xv="varying vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";function Pc(i,e,t,n=!1,s=0){let r=new nn(Math.max(2,i|0),Math.max(2,e|0),{type:t,format:pn,depthBuffer:n,stencilBuffer:!1,samples:s,minFilter:Vt,magFilter:Vt,generateMipmaps:!1});return r.texture.colorSpace=cn,r}function Xh(i,e,t){let n=new tn;n.setAttribute("position",new Ot(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let s=new Ut(n,null);s.frustumCulled=!1;let r=new Ci,a=fn,o=t.bloomLevels||5,c=2,l=2,d=Pc(2,2,a,!0,t.samples||0);d.depthTexture=new ni(2,2,zn),d.depthTexture.minFilter=d.depthTexture.magFilter=Bt;let h=Pc(2,2,An),u=[];for(let f=0;f<o;f++)u.push(Pc(2,2,a));let v=(f,b,L={})=>new Dt({vertexShader:xv,fragmentShader:f,uniforms:b,depthTest:!1,depthWrite:!1,...L}),p=v(`
    varying vec2 vUv; uniform sampler2D tScene; uniform vec2 uTexel; uniform float uThresh;
    vec3 pre(vec2 uv){
      vec3 c = min(texture2D(tScene, uv).rgb, vec3(30.0));
      float l = max(c.r, max(c.g, c.b));
      float k = max(l - uThresh, 0.0)/max(l, 1e-4);
      return c*k/(1.0 + l*0.08);   // weight down fireflies
    }
    void main(){
      vec3 c = pre(vUv + uTexel*vec2(-1.0,-1.0)) + pre(vUv + uTexel*vec2(1.0,-1.0)) + pre(vUv + uTexel*vec2(-1.0,1.0)) + pre(vUv + uTexel*vec2(1.0,1.0));
      gl_FragColor = vec4(c*0.25, 1.0);
    }`,{tScene:{value:d.texture},uTexel:{value:new tt},uThresh:{value:1.7}}),_=v(`
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel;
    void main(){
      vec2 t = uTexel;
      vec3 a = texture2D(tSrc, vUv + t*vec2(-2.0,-2.0)).rgb, b = texture2D(tSrc, vUv + t*vec2(0.0,-2.0)).rgb, c = texture2D(tSrc, vUv + t*vec2(2.0,-2.0)).rgb;
      vec3 d = texture2D(tSrc, vUv + t*vec2(-2.0,0.0)).rgb, e = texture2D(tSrc, vUv).rgb, f = texture2D(tSrc, vUv + t*vec2(2.0,0.0)).rgb;
      vec3 g = texture2D(tSrc, vUv + t*vec2(-2.0,2.0)).rgb, h = texture2D(tSrc, vUv + t*vec2(0.0,2.0)).rgb, i = texture2D(tSrc, vUv + t*vec2(2.0,2.0)).rgb;
      vec3 j = texture2D(tSrc, vUv + t*vec2(-1.0,-1.0)).rgb, k = texture2D(tSrc, vUv + t*vec2(1.0,-1.0)).rgb;
      vec3 l = texture2D(tSrc, vUv + t*vec2(-1.0,1.0)).rgb, m = texture2D(tSrc, vUv + t*vec2(1.0,1.0)).rgb;
      vec3 o = e*0.125 + (a+c+g+i)*0.03125 + (b+d+f+h)*0.0625 + (j+k+l+m)*0.125;
      gl_FragColor = vec4(o, 1.0);
    }`,{tSrc:{value:null},uTexel:{value:new tt}}),m=v(`
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGain;
    void main(){
      vec2 t = uTexel;
      vec3 o = texture2D(tSrc, vUv).rgb*4.0;
      o += (texture2D(tSrc, vUv+vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv-vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv+vec2(0.0,t.y)).rgb + texture2D(tSrc, vUv-vec2(0.0,t.y)).rgb)*2.0;
      o += texture2D(tSrc, vUv+t).rgb + texture2D(tSrc, vUv-t).rgb + texture2D(tSrc, vUv+vec2(t.x,-t.y)).rgb + texture2D(tSrc, vUv+vec2(-t.x,t.y)).rgb;
      gl_FragColor = vec4(o/16.0*uGain, 1.0);
    }`,{tSrc:{value:null},uTexel:{value:new tt},uGain:{value:1}},{blending:Rn,transparent:!0}),g=40,x=new Us(new Uint8Array(g*g*g*4),g,g,g);x.format=pn,x.minFilter=x.magFilter=Vt,x.unpackAlignment=1,x.needsUpdate=!0;let C=new Promise((f,b)=>{let L=new Image;L.onload=()=>{let S=document.createElement("canvas");S.width=g,S.height=g*g;let I=S.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});I.drawImage(L,0,0),x.image.data.set(I.getImageData(0,0,g,g*g).data),x.needsUpdate=!0,f()},L.onerror=()=>b(new Error("agx.webp")),L.src="./agx.webp"}),E=v(`
    ${Yt}
    varying vec2 vUv;
    uniform sampler2D tScene, tBloom;
    uniform float uBloom, uExposure, uAspect; uniform vec4 uHeat, uBloomAt, uWords[6]; uniform vec2 uAnswer, uAnswerT; uniform sampler2D tDepth; uniform vec4 uLensAt; uniform vec2 uTexel;
    uniform highp sampler3D tCube;
    vec3 film(vec3 x){ vec3 t = (log2(max(x, vec3(0.0)) + 0.000244140625) + 12.0)/17.0; return texture(tCube, clamp(t, 0.0, 1.0)*(39.0/40.0) + 0.5/40.0).rgb; }
    void main(){
      vec2 uv = vUv;
      // hot air: where something has arrived from the cold side the picture shimmers, rising
      if(uHeat.z > 0.004){ vec2 q = (vUv - vec2(uHeat.x, 1.0 - uHeat.y))*vec2(uAspect, 1.0); float k = uHeat.z*exp(-q.x*q.x*26.0 - q.y*q.y*9.0);
        uv += k*0.006*vec2(vnoise2(vUv*vec2(46.0, 24.0) - vec2(0.0, uTime*3.4)) - 0.5, 0.6*(vnoise2(vUv*vec2(38.0, 20.0) + vec2(5.0, -uTime*3.0)) - 0.5)); }
      vec3 col = texture2D(tScene, uv).rgb;
      // DEPTH OF FIELD in the ring only: its middle is sharp, the nearest and farthest discs go a little soft. uLensAt: x, y, radius in the window, distance
      { vec2 q = (vUv - uLensAt.xy)*vec2(uAspect, 1.0); float in_ = 1.0 - smoothstep(0.8, 1.05, length(q)/uLensAt.z);
        if(in_ > 0.0){ float d = texture2D(tDepth, uv).x, z = 0.3*140.0/(140.0 - d*139.7), off = abs(z - uLensAt.w), r = in_*2.6*smoothstep(0.55, 1.5, off)*(1.0 - smoothstep(2.0, 2.8, off))/1350.0;
          if(r > 0.0){ vec3 a = col; float wt = 1.0; for(int i = 0; i < 8; i++){ float an = float(i)*0.7854 + 0.39, k = (i%2 == 0) ? 1.0 : 0.55; a += min(texture2D(tScene, uv + vec2(cos(an), sin(an))*r*k*vec2(1.0/uAspect, 1.0)).rgb, vec3(6.0)); wt += 1.0; } col = a/wt; } } }
      // THE ANSWER: what is done on one side lights the other HALF OF THE RING itself. Only what stands at the ring's own depth takes it, so its hole stays empty.
      if(uAnswer.x + uAnswer.y > 0.004){ vec2 q = (vUv - uLensAt.xy)*vec2(uAspect, 1.0)/uLensAt.z; float d = texture2D(tDepth, uv).x, z = 0.3*140.0/(140.0 - d*139.7);
        float on = (1.0 - smoothstep(0.75, 1.15, abs(z - uLensAt.w)))*(1.0 - smoothstep(1.0, 1.25, length(q*vec2(1.0, q.y > 0.0 ? 0.6 : 1.0)))), w = smoothstep(-0.12, 0.12, q.x), l = max(col.r, max(col.g, col.b)), h = clamp(q.y*0.5 + 0.5, 0.0, 1.0);
        // heat rises through the steel, from the bottom up
        float up = smoothstep(h - 0.12, h + 0.2, uAnswerT.y/0.3); col += on*w*uAnswer.y*up*(col*1.1 + vec3(1.0, 0.27, 0.045)*(0.03 + 1.9*pow(min(l, 1.0), 0.66)));
        // ice: the discs brighten, and a glint runs through them, over the top and down
        float b = (1.0 - h) - (uAnswerT.x/0.42*1.4 - 0.2), run = exp(-b*b*46.0), lit = smoothstep(-0.1, 0.12, -b); col += on*(1.0 - w)*uAnswer.x*(col*(1.3*lit + 4.0*run) + vec3(0.32, 0.62, 1.0)*sqrt(min(l, 1.0))*(0.4*lit + 1.2*run)); }
      col += texture2D(tBloom, uv).rgb*uBloom;
      if(uBloomAt.z > 0.004){ vec2 q = (vUv - vec2(uBloomAt.x, 1.0 - uBloomAt.y))*vec2(uAspect, 1.0); float d2 = dot(q, q); col += mix(uPalA, uHotColM, uBloomAt.w)*uBloomAt.z*(0.16*exp(-d2*14.0) + 0.5*exp(-d2*160.0)); }      // the air where a pulse lands
      // where words stand on the open picture the light is held down, softly, so they read whatever happens behind them
      { float k = 0.0; for(int i = 0; i < 6; i++) if(uWords[i].z > 0.0){ vec2 q = max(abs(vec2(vUv.x, 1.0 - vUv.y) - uWords[i].xy) - uWords[i].zw, 0.0)*vec2(uAspect, 1.0); k = max(k, exp(-dot(q, q)/0.0045)); }
        if(k > 0.004){ vec3 c = col*uExposure; col = mix(col, softCap(c*0.6, 0.025, 0.085)/uExposure, k*0.96); } }
      gl_FragColor = vec4(film(col*uExposure), 1.0); gl_FragColor.a = dot(gl_FragColor.rgb, vec3(0.299, 0.587, 0.114));
    }`,{tScene:{value:d.texture},tBloom:{value:u[0].texture},tCube:{value:x},uAnswer:{value:new tt},uAnswerT:{value:new tt(9,9)},uHeat:{value:new rt(.5,.5,0,0)},uBloomAt:{value:new rt(.5,.5,0,0)},uWords:{value:Array.from({length:6},()=>new rt)},uAspect:{value:1.6},tDepth:{value:d.depthTexture},uLensAt:{value:new rt(.5,.5,.3,12.9)},uTexel:{value:new tt(1/2160,1/1350)},...e,uBloom:{value:Number(new URLSearchParams(location.search).get("pbloom")??.06)},uExposure:{value:1}}),T=v(`
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGrain, uSeed, uFxaa;
    float h(vec2 p){ vec3 p3 = fract(vec3(p.xyx)*0.1031); p3 += dot(p3, p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
    void main(){
      vec4 m = texture2D(tSrc, vUv);
      vec3 col = m.rgb;
      if(uFxaa>0.5){
        float lNW = texture2D(tSrc, vUv+uTexel*vec2(-1.0,-1.0)).a, lNE = texture2D(tSrc, vUv+uTexel*vec2(1.0,-1.0)).a;
        float lSW = texture2D(tSrc, vUv+uTexel*vec2(-1.0,1.0)).a, lSE = texture2D(tSrc, vUv+uTexel*vec2(1.0,1.0)).a;
        float lM = m.a;
        float lMin = min(lM, min(min(lNW,lNE), min(lSW,lSE))), lMax = max(lM, max(max(lNW,lNE), max(lSW,lSE)));
        vec2 dir = vec2(-((lNW+lNE)-(lSW+lSE)), ((lNW+lSW)-(lNE+lSE)));
        float red = max((lNW+lNE+lSW+lSE)*0.03125, 0.0078125);
        float rcp = 1.0/(min(abs(dir.x), abs(dir.y)) + red);
        dir = clamp(dir*rcp, -8.0, 8.0)*uTexel;
        vec4 A = 0.5*(texture2D(tSrc, vUv+dir*(1.0/3.0-0.5)) + texture2D(tSrc, vUv+dir*(2.0/3.0-0.5)));
        vec4 B = A*0.5 + 0.25*(texture2D(tSrc, vUv+dir*-0.5) + texture2D(tSrc, vUv+dir*0.5));
        col = (B.a<lMin || B.a>lMax) ? A.rgb : B.rgb;
      }
      // grain: stronger in the dark, moving every frame; plus dither against banding
      vec2 px = gl_FragCoord.xy;
      float n = h(px + uSeed*vec2(37.0,91.0)) + h(px*1.37 + uSeed*vec2(71.0,13.0)) - 1.0;
      float l = dot(col, vec3(0.299,0.587,0.114));
      col += n*uGrain*mix(1.0, 0.45, smoothstep(0.0, 0.7, l));
      col += (h(px+uSeed*3.1)-0.5)/255.0;
      gl_FragColor = vec4(col, 1.0);
    }`,{tSrc:{value:h.texture},uTexel:{value:new tt},uGrain:{value:.012},uSeed:{value:0},uFxaa:{value:1}}),M=(f,b)=>{s.material=f,i.setRenderTarget(b),i.render(s,r)};return{async warm(){for(let[f,b]of[[E,h],[p,u[0]],[_,u[1]],[m,u[0]],[T,null]]){let L=new Ut(n,f),S=i.getRenderTarget();i.setRenderTarget(b);let I=i.compileAsync(L,r);i.setRenderTarget(S),await I}},ready:C,sceneTarget:d,comp:E.uniforms,final:T.uniforms,bright:p.uniforms,get width(){return c},get height(){return l},setSize(f,b){c=f|0,l=b|0,d.setSize(c,l),h.setSize(c,l);let L=c>>1,S=l>>1;for(let I=0;I<o;I++)u[I].setSize(Math.max(2,L),Math.max(2,S)),L>>=1,S>>=1;p.uniforms.uTexel.value.set(1/c,1/l),T.uniforms.uTexel.value.set(1/c,1/l),E.uniforms.uTexel.value.set(1/c,1/l),E.uniforms.uAspect.value=c/l},render(f,b){M(p,u[0]);for(let L=1;L<o;L++)_.uniforms.tSrc.value=u[L-1].texture,_.uniforms.uTexel.value.set(1/u[L-1].width,1/u[L-1].height),M(_,u[L]);for(let L=o-1;L>0;L--)m.uniforms.tSrc.value=u[L].texture,m.uniforms.uTexel.value.set(1/u[L].width,1/u[L].height),m.uniforms.uGain.value=1,M(m,u[L-1]);M(E,h),T.uniforms.uSeed.value=b%1024/1024*7+.37,M(T,null)},dispose(){[d,h,...u].forEach(f=>f.dispose()),n.dispose()}}}var qh=1,_v=3.6;function Yh(i=.25){let e={t:0,flow:0,rate:qh,base:qh,shed:.1,bulge:0,lastFlick:-10,glow:1,imp:[0,1,2,3,4,5].map(()=>({pos:new U(0,3.6,0),vel:new U,t0:-100,amp:0})),impNext:0,impLastT:-10,impLast:new U(99,99,99)};return e.step=t=>{e.t+=t;let n=e.base*(1+.12*Math.sin(e.t*.37));e.rate+=(n-e.rate)*t/(e.rate>n?2.4:1.2),e.flow+=e.rate*t*4.6;let s=Math.min(Math.max((e.rate-e.base-.2)/2,0),1),r=.1+.5*s;e.shed+=(r-e.shed)*t*(r>e.shed?4:.7),e.bulge+=(s-e.bulge)*t*5,e.glow=1+.3*s},e.impStrength=t=>{let n=e.imp[t],s=e.t-n.t0,r=s/(e.heal||1);if(s<0||r>5)return 0;let a=r<2.5?.7*(1-Math.pow(1-r/2.5,2)):.7+.3*((r-2.5)/2.5);return n.amp*Math.min(s/.15,1)*(1-a)},e.pointer=(t,n,s,r=!0,a=1)=>{let o=n.length();if(!r)return!1;if(e.t-e.impLastT>.07&&(t.distanceTo(e.impLast)>.22||e.t-e.impLastT>.3)&&o>.15){let c=e.imp[e.impNext];e.impNext=(e.impNext+1)%e.imp.length,c.pos.copy(t),c.vel.copy(n).multiplyScalar(1/Math.max(o,.001)).multiplyScalar(Math.min(o*.09,.9)),c.t0=e.t,c.amp=Math.min(.35+o*.07,1.25)*(s?1.4:1)*a,e.impLastT=e.t,e.impLast.copy(t)}return o>8.5&&e.t-e.lastFlick>.35?(e.flick(o),!0):!1},e.flick=t=>{e.rate=Math.min(Math.max(e.rate,e.base)+Math.min(Math.max(t*.07,.7),1.7),_v),e.lastFlick=e.t},e}function Xo(i,e,t,n){i=(i%360+360)%360;let s=(1-Math.abs(2*t-1))*e,r=s*(1-Math.abs(i/60%2-1)),a=t-s/2,o=i<60?s:i<120?r:i<240?0:i<300?r:s,c=i<60?r:i<180?s:i<240?r:0,l=i<120?0:i<180?r:i<300?s:r;return n[0]=Math.pow(o+a,2.2),n[1]=Math.pow(c+a,2.2),n[2]=Math.pow(l+a,2.2),n}var Ko={open:{cold:[[218,.9,.6,200,1,6.5],[208,.85,.63,262,1,6],[222,.6,.5,210,.5,4],[213,.95,.61,38,1,7],[226,.8,.6,200,.92,5.5]],hot:[[20,1,.56,214,1,6],[30,.8,.66,12,1,5],[14,1,.55,40,1,6.6],[16,.9,.42,30,.45,4],[24,1,.57,356,1,6]]},forge:{cold:[[216,.9,.6,205,.95,7],[210,.85,.62,226,.9,7]],hot:[[18,1,.56,210,1,6.4],[32,.75,.68,14,1,4.8],[12,1,.54,34,1,6.6],[16,.9,.42,28,.5,4],[24,1,.57,4,1,6]]},embers:{cold:[[218,.8,.56,205,.85,7],[212,.8,.58,226,.8,7]],hot:[[28,1,.55,8,.86,6.6],[18,1,.5,36,.62,5.2],[33,.95,.59,14,.92,6],[12,.95,.42,30,.45,4.4]]},turn:{cold:[[214,.92,.61,200,1,8],[222,.9,.6,206,1,8]],hot:[[20,1,.56,36,1,8],[13,1,.55,30,1,8]]},night:{cold:[[220,.85,.6,205,1,8],[208,.8,.64,226,1,8],[218,.5,.5,210,.5,4.6],[214,.92,.61,262,.95,7.4],[202,.85,.62,222,1,7.6]],hot:[[24,1,.55,8,.9,8],[16,1,.53,34,.85,8]]},calm:{cold:[[216,.85,.6,205,.78,8],[210,.8,.62,226,.74,8],[220,.6,.5,210,.48,5]],hot:[[22,1,.55,8,.78,8],[15,1,.53,32,.74,8],[20,.95,.43,30,.46,5]]}},G1=Object.keys(Ko),Nc="open",jh=(i,e,t)=>({key:i,soft:e,cross:t,i:0,at:-99,from:null,now:null,name:"open"}),Qh=jh("cold",!0,1.8),ed=jh("hot",!1,.18),Zo=(i,e,t)=>{i.from=i.now?i.now.slice():null,i.i=e,i.at=t},yv={bench:"embers",road:"embers",tide:"night",notes:"night",rest:"calm",contact:"calm",torqwars:"forge",top:"open"},td=i=>{Nc=Ko[i]?i:yv[i]||"open"},Zh=()=>({a:[0,0,0],b:[0,0,0],c:[0,0,0],hot:[0,0,0],k:1,h:0,s:1,state:0,lift:0}),Ic={p:Zh(),m:Zh()},Kh=(i,e,t)=>{let n=e-i;return n>180&&(n-=360),n<-180&&(n+=360),i+n*t};function $h(i,e,t,n){e<i.at-1&&(i.at=e,i.from=null,i.now=null),i.name!==Nc&&e-i.at>(i.soft?.5:.52)&&(i.soft||Dr(e))&&(i.name=Nc,Zo(i,0,e));let s=Ko[i.name][i.key];i.at<-50&&Zo(i,0,e),e-i.at>s[i.i%s.length][5]&&(i.soft||Dr(e))&&Zo(i,(i.i+1)%s.length,e);let r=s[i.i%s.length],a=Math.min((e-i.at)/i.cross,1),o=i.from?i.soft?a*a*(3-2*a):1-Math.pow(1-a,3):1,c=i.from||r,l=[Kh(c[0],r[0],o),c[1]+(r[1]-c[1])*o,c[2]+(r[2]-c[2])*o,Kh(c[3],r[3],o),c[4]+(r[4]-c[4])*o];i.now=l;let d=l[0]+(i.soft?n*14:-n*8);return Xo(d,l[1],l[2],t.a),Xo(l[3],i.soft?.92:1,i.soft?.56:.54,t.b),Xo(d,i.soft?l[1]*.92:l[1]*.35,i.soft?Math.min(l[2]+.12,.76):Math.min(l[2]+.2,.94),t.c),Xo(i.soft?24:l[0],i.soft?.9:1,i.soft?.6:.58,t.hot),t.k=l[4],t.h=d,t.s=l[1],t.state=i.i,t.lift=0,t}var Jh=.52,qo=-9;function Dr(i,e){return i<qo&&(qo=i-Jh),!e&&i-qo<Jh?!1:(qo=i,!0)}function nd(i,e=0){return $h(Qh,i,Ic.p,e),$h(ed,i,Ic.m,e),Ic}var Lc=-9;function id(i,e){if(e-Lc<.7&&e>=Lc)return;Lc=e;let t=i==="metal"?ed:Qh;e-t.at<1.2||!t.soft&&!Dr(e)||Zo(t,(t.i+1)%Ko[t.name][t.key].length,e)}var Dc=-1,vi=i=>`rgb(${Math.round(Math.pow(Math.min(Math.max(i[0],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[1],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[2],0),1),1/2.2)*255)})`,Yo=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t];function sd(i,e,t){if(t-Dc<.15&&t>=Dc)return null;Dc=t;let n=document.documentElement.style,s={p1:vi(i.p.a),p2:vi(i.p.b),p3:vi(i.p.c),m1:vi(i.m.a),m2:vi(i.m.b),m3:vi(i.m.c),c1:vi(Yo(i.p.a,i.m.a,e)),c2:vi(Yo(i.p.b,i.m.b,e)),c3:vi(Yo(i.p.c,i.m.c,e)),hot:vi(Yo(i.p.hot,i.m.hot,e))};for(let r in s)n.setProperty("--"+r,s[r]);return n.setProperty("--w",e.toFixed(3)),s}var $o="bg.music";var Jo=["piano","metal"],Fi=(i,e=0,t=1)=>Math.min(t,Math.max(e,+i||0));function rd(i={}){let e={piano:i.piano||"",metal:i.metal||""},t=i.target??-20,n=i.map||null,s={piano:i.lufs?.piano??n?.piano.lufs??-20,metal:i.lufs?.metal??n?.metal.lufs??-10},r=i.metalTrim??-1.5,a=i.offset||0,o=i.veil??!!n,c=i.follow??.7,l=i.storage===null?null:i.storage||He(),d=new Set,h={piano:!1,metal:!1},u={state:"checking",world:Fi(i.world??0),off:!1,auto:!1},v=Fi(i.volume??.3,0,.3),p=!1,_=0,m=!1,g=!1,x=!1,C=!1,E={},T,M,f,b,L,S={},I=0,X=0,O=null,k=0,V=u.world,Z=!1,G=0,H=0,ne=0,ue=!1,W=0,se="piano",j=ke();u.off=!!j?.off,j&&Date.now()-j.at<6*36e5&&Number.isFinite(j.t)&&(O=j.t);let N=n?n.p.length-1:0,xe=n?n.metal.end-n.metal.start:0,Q=n?n.piano.end-n.piano.start:0;function le(F){if(!n)return F-a;let ee=(F-n.metal.start)/n.beat,A=Math.floor(ee/N),P=ee-A*N,Y=Math.min(N-1,Math.floor(P));return n.p[Y]+(n.p[Y+1]-n.p[Y])*(P-Y)+A*Q}function fe(F){if(!n)return F+a;let ee=Math.floor((F-n.p[0])/Q),A=F-ee*Q,P=0,Y=N;for(;Y-P>1;){let $=P+Y>>1;n.p[$]<=A?P=$:Y=$}return n.metal.start+(P+(A-n.p[P])/(n.p[P+1]-n.p[P]))*n.beat+ee*xe}function de(F){if(!n)return 1;let ee=(F-n.metal.start)/n.beat,A=(Math.floor(ee)%N+N)%N;return(n.p[A+1]-n.p[A])/n.beat}let ze=()=>{let F=Ee();d.forEach(ee=>{try{ee(F)}catch{}})},Me=F=>{u.state!==F&&(u.state=F,navigator.mediaSession&&(navigator.mediaSession.playbackState=F==="on"?"playing":F==="paused"?"paused":"none"),ze())},we=F=>S[F].els[S[F].act].currentTime;function Ve(){return m?S.metal&&(se==="metal"||!S.piano)?we("metal"):fe(we("piano")):O??(n?n.metal.start:0)}function Ee(){let F=Ve(),ee=n?((F-n.metal.start)/n.beat%N+N)%N:0;return{state:u.state,off:u.off,auto:u.auto,world:u.world,time:F,bar:n?Math.floor(ee/12)+1:0,lead:k,has:{...h}}}function He(){try{let F=window.localStorage;return F.getItem($o),F}catch{return null}}function ke(){try{return JSON.parse(l.getItem($o))}catch{return null}}function ft(F){ne=performance.now();let ee=u.off;u.off=F??ke()?.off??u.off;try{l.setItem($o,JSON.stringify({off:u.off,t:+Ve().toFixed(2),at:Date.now()}))}catch{}u.off!==ee&&ze()}let qe=(async()=>{let F=Jo.filter(ee=>e[ee]);return await Promise.all(F.map(async ee=>{if(i.probe===!1){h[ee]=!0;return}try{let A=await fetch(e[ee],{method:"HEAD"});h[ee]=A.ok||A.status===405}catch{h[ee]=!1}})),Me(h.piano||h.metal?"off":"none"),u.state!=="none"})(),Je=()=>Jo.filter(F=>S[F]),Qe=()=>!!(S.piano&&S.metal),pt=F=>({piano:Qe()?Math.cos(F*Math.PI/2):1,metal:Qe()?Math.sin(F*Math.PI/2):1}),gt=F=>!o||!Qe()||F>=.97?2e4:200*100**F;function Et(){T||(T=new(window.AudioContext||window.webkitAudioContext))}function z(){Et(),M=T.createGain(),M.gain.value=0,f=T.createGain();let F=T.createWaveShaper(),ee=4097,A=.45,P=.7,Y=new Float32Array(ee);for(let J=0;J<ee;J++){let Se=J/(ee-1)*2-1,_e=Math.abs(Se);Y[J]=Math.sign(Se)*(_e<=A?_e:A+(P-A)*Math.tanh((_e-A)/(P-A)))}F.curve=Y,F.oversample="4x",f.connect(F).connect(M),(i._tap&&i._tap(M,T)||M).connect(T.destination);let q=u.world>.5&&h.metal||!h.piano?"metal":"piano";for(let J of Jo){if(!h[J])continue;let Se={name:J,els:[],eg:[],act:0,armed:0,start:n?n[J].start:0,end:n?n[J].end:0,pads:!!(n&&n.post>0)};Se.trim=T.createGain(),Se.base=Math.min(4,10**((t-s[J]+(J==="metal"?r:0))/20)),Se.trim.gain.value=Se.base,Se.wg=T.createGain();for(let _e=0;_e<(Se.pads?2:1);_e++){let Te=new Audio;new URL(e[J],location.href).origin!==location.origin&&(Te.crossOrigin="anonymous"),Te.preload=_e?"none":"auto",J===q&&(Te.src=e[J]);let st=T.createGain();st.gain.value=_e?0:1,T.createMediaElementSource(Te).connect(st).connect(Se.trim),Te.addEventListener("error",()=>{S[J]!==Se&&E[J]!==Se||(Se===S[J]&&Te===Se.els[Se.act]&&(Se.tries=(Se.tries||0)+1)<=3?setTimeout(()=>Fe(Se,Te),700*Se.tries):St(J))}),Te.addEventListener("ended",()=>Oe(Se,Te)),Se.els.push(Te),Se.eg.push(st)}if(J==="metal"?(b=T.createBiquadFilter(),b.type="lowpass",b.Q.value=.5,Se.trim.connect(b).connect(Se.wg)):Se.trim.connect(Se.wg),Se.wg.connect(f),J!==q){Se.wg.gain.value=0,E[J]=Se;continue}L=T.createAnalyser(),L.fftSize=2048,Se.trim.connect(L),S[J]=Se}let oe=pt(u.world);for(let J of Je())S[J].wg.gain.value=oe[J];b&&(b.frequency.value=gt(u.world));let Re=navigator.mediaSession;if(Re)try{Re.setActionHandler("play",()=>K()),Re.setActionHandler("pause",()=>ye()),lt()}catch{}}function lt(){let F=navigator.mediaSession,ee=i.meta?.[u.world>=.5?"metal":"piano"];F&&window.MediaMetadata&&(F.metadata=new MediaMetadata({title:ee?.title||document.title,artist:ee?.artist||""}))}function mt(){for(let F of Jo){let ee=E[F];if(!ee||ee.els[0].src)continue;let A=ee.els[0];A.addEventListener("canplay",()=>{if(E[F]!==ee)return;if(delete E[F],m){let Y=F==="metal"?Ve():le(Ve());Y>=0&&(A.currentTime=Y)}if(S[F]=ee,u.state==="on"){A.play().catch(()=>{});let Y=ee.els[1];ee.pads&&Y.play().then(()=>{ee.els[ee.act]!==Y&&!ee.armed&&Y.pause()},()=>{})}let P=pt(u.world);for(let Y of Je())S[Y].wg.gain.setTargetAtTime(P[Y],T.currentTime,.4);b&&b.frequency.setTargetAtTime(gt(u.world),T.currentTime,.4),ze()},{once:!0});for(let P of ee.els)P.src=e[F];A.load()}}function St(F){if(h[F]=!1,delete E[F],S[F])for(let A of S[F].els)try{A.pause()}catch{}if(delete S[F],!S.piano&&!S.metal){I++,clearInterval(X),T&&T.suspend(),Me("none");return}let ee=pt(u.world);for(let A of Je())S[A].wg.gain.setTargetAtTime(ee[A],T.currentTime,.05);b&&b.frequency.setTargetAtTime(gt(u.world),T.currentTime,.05),ze()}function Fe(F,ee){if(S[F.name]!==F)return;let A=ee.currentTime||F.at||0,P=u.state;F.at=A,P==="on"&&ye("line"),ee.load(),A&&(ee.currentTime=A),(P==="on"||p)&&K("auto")}function Oe(F,ee){if(!(u.state!=="on"||ee!==F.els[F.act])){if(ue){ee.currentTime=0,ee.play().catch(()=>{});return}if(F.pads){ee.currentTime=F.start,ee.play().catch(()=>{});return}if(!(F.name!==se&&Qe()))for(let A of Je()){let P=S[A].els[0];P.currentTime=A==="metal"&&S.piano?Math.max(0,a):0,P.play().catch(()=>{})}}}function Xe(F,ee,A){let P=new Float32Array(L.fftSize),Y=performance.now(),$=()=>{if(F!==I||performance.now()-Y>4e3)return;L.getFloatTimeDomainData(P);let q=0;for(;q<P.length&&Math.abs(P[q])<1e-5;)q++;if(q===P.length){requestAnimationFrame($);return}let oe=(ee.currentTime-A)/(ee.playbackRate||1)-(P.length-q)/T.sampleRate;q>0&&oe>-.05&&oe<.8&&(k=Math.max(0,oe))};$()}let nt=(F,ee)=>{ee=Fi(ee,.5,2),(ee===1?F.playbackRate!==1:Math.abs(F.playbackRate-ee)>.0015)&&(F.playbackRate=ee)};function R(){if(u.state!=="on")return;let F=performance.now(),ee=Math.min(.3,(F-(G||F))/1e3);if(G=F,F-ne>2e3&&ft(),ue)return;if(Z){let Se=u.world-V,_e=ee/2.5;V=Math.abs(Se)<=_e?u.world:V+Math.sign(Se)*_e,V===u.world&&(Z=!1)}else W||(V=u.world);let A=Fi((V-.15)/.7),P=A*A*(3-2*A);Qe()?se=se==="piano"?V>.55?"metal":"piano":V<.45?"piano":"metal":se=S.piano?"piano":"metal";let Y=S[se],$=Qe()?S[se==="piano"?"metal":"piano"]:null,q=Y.els[Y.act];if(T.state!=="running"||q.paused&&!q.ended){H=H||F,F-H>700&&(H=0,ye("outside"));return}if(H=0,q.paused||q.seeking)return;let oe=Ve(),Re=de(oe),J={piano:P===0?1:Re**P,metal:P===1?1:Re**(P-1)};if(nt(q,J[se]),$){let Se=$.els[$.act];if(!Se.seeking&&Se.readyState>=3){let _e=se==="metal"?le(q.currentTime):fe(q.currentTime),Te=$.end-$.start,st=Se.currentTime-_e;Te>0&&(st-=Math.round(st/Te)*Te);let Pt=$.wg.gain.value>.06;if(Se.paused&&Se.play().catch(()=>{}),Math.abs(st)>(Pt?.4:.15)){let Rt=Se.currentTime-st+.03;if(Te>0){for(;Rt>=$.end+(n?n.post:0)-.4;)Rt-=Te;for(;Rt<$.start-(n?n.pre:0);)Rt+=Te}Rt>=0&&Rt<(Se.duration||1e9)&&(Se.currentTime=Rt),$.armed=0,nt(Se,J[$.name])}else nt(Se,J[$.name]*(1-Fi(st*1.3,-.12,.12)))}}if(n&&n.d&&S.metal&&c){let Se=(((oe-n.metal.start)/n.beat/12-.5)%n.bars+n.bars)%n.bars,_e=Math.floor(Se),Te=Se-_e,st=Fi(c*(n.d[_e]*(1-Te)+n.d[(_e+1)%n.bars]*Te),-5,4);S.metal.trim.gain.setTargetAtTime(S.metal.base*10**(st/20),T.currentTime,.5)}for(let Se of Je())S[Se].pads&&y(S[Se])}function y(F){let ee=F.els[F.act],A=F.els[1-F.act],P=F.end-F.start,Y=ee.currentTime;if(Y<F.end-1)return;let $=T.currentTime;if(!F.armed){A.playbackRate=ee.playbackRate;try{A.currentTime=Y-P+.02}catch{return}A.play().catch(()=>{}),F.armed=performance.now();return}if(A.seeking||A.paused)return;let q=A.currentTime-(Y-P),oe=Y>F.end+n.post-.45;if(nt(A,ee.playbackRate*(1-Fi(q*1.5,-.12,.12))),!(oe||Y>=F.end-.55&&performance.now()-F.armed>350&&Math.abs(q)<.012))return;let Re=F.eg[F.act].gain,J=F.eg[1-F.act].gain;Re.setValueAtTime(1,$),Re.linearRampToValueAtTime(0,$+.04),J.setValueAtTime(0,$),J.linearRampToValueAtTime(1,$+.04),nt(A,ee.playbackRate),F.act=1-F.act,F.armed=0,setTimeout(()=>{F.els[F.act]!==ee&&ee.pause()},200)}function K(F,ee){let A=F==="auto";if(!A)ft(!1);else if((ke()?.off??u.off)||document.visibilityState==="hidden")return!1;if(u.state==="none"||u.state==="checking")return!1;if(u.state==="on")return!0;try{M||z()}catch{return Me("none"),!1}if((!A||ee)&&(p=!0),p||D())try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let P=++I,Y=!m;u.auto=A,u.state==="loading"?ze():Me("loading"),T.resume().catch(()=>{});for(let _e in E)for(let Te of E[_e].els)Te.src||Te.load();M.gain.cancelScheduledValues(T.currentTime),M.gain.setValueAtTime(0,T.currentTime);let $=Je();if(Y){let _e=O??(n?n.metal.start:0);n&&!(_e>=n.metal.start&&_e<n.metal.end)&&(_e=n.metal.start);for(let Te of $){let st=Te==="metal"?_e:le(_e);if(st>.01&&Math.abs(S[Te].els[0].currentTime-st)>.05)try{S[Te].els[0].currentTime=st}catch{}}}if(Y){for(let _e of $)if(S[_e].pads){let Te=S[_e].els[1];Te.play().then(()=>{(!S[_e]||S[_e].els[S[_e].act]!==Te&&!S[_e].armed)&&Te.pause()},()=>{})}}let q=$.map(_e=>S[_e].els[S[_e].act]),oe=setTimeout(()=>{if(P!==I||u.state!=="loading"||T.state!=="running")return;let _e=Je().filter(Te=>S[Te].els[S[Te].act].readyState<3);_e.length!==Je().length&&(_e.forEach(St),u.state==="loading"&&Re())},9e3),Re=()=>{if(clearTimeout(oe),P!==I||!Je().length)return;let _e=S.piano?.els[0],Te=S.metal?.els[0];if(ue=!n&&!!(_e&&Te)&&!(i.sync??Math.abs((_e.duration||0)-(Te.duration||0))<3),ue)for(let Wt of Je())S[Wt].els[0].loop=!0;else if(Qe()){let Wt=S.metal.els[S.metal.act],Qt=fe(we("piano"));Math.abs(Wt.currentTime-Qt)>.05&&Qt>=0&&(Wt.currentTime=Qt)}let st=T.currentTime;M.gain.setValueAtTime(0,st);let Pt=(_-performance.now())/1e3,Rt=Pt>-2&&_?Math.min(1.6,Math.max(.5,Pt)):1.6;M.gain.linearRampToValueAtTime(v*.35,st+Rt*.5),M.gain.linearRampToValueAtTime(v,st+Rt),m=!0,V=u.world,se=Qe()?V>.5?"metal":"piano":Je()[0],G=0,clearInterval(X),X=setInterval(R,80),Me("on"),ft(),mt()},J=q[0].currentTime,Se=()=>Promise.all(q.map(_e=>_e.play().then(()=>!0,Te=>Te&&Te.name==="NotAllowedError"?"no":!1))).then(async _e=>{if(P!==I)return;let Te=!_e.includes("no");if(Te&&_e.includes(!1)){setTimeout(()=>{P===I&&u.state==="loading"&&Se()},250);return}let st=performance.now();for(;Te&&T.state!=="running";){if(await Promise.race([T.resume().catch(()=>{}),new Promise(Pt=>setTimeout(Pt,120))]),P!==I)return;!p&&performance.now()-st>500&&(Te=!1)}if(P===I){if(!Te){clearTimeout(oe);for(let Pt of q)Pt.pause();p||T.suspend(),Me("off");return}u.state==="loading"&&Re()}});return Se(),Xe(P,q[0],J),!0}function ye(F){if(F||(ft(!0),p=!1),u.state!=="on"&&u.state!=="loading")return;let ee=++I;clearInterval(X),F!=="other"&&ft();let A=T.currentTime;M.gain.cancelScheduledValues(A),M.gain.setValueAtTime(M.gain.value,A),M.gain.linearRampToValueAtTime(0,A+.6),Me("paused"),setTimeout(()=>{if(ee===I){for(let P of Je()){let Y=S[P];for(let $ of Y.els)$.pause();Y.armed=0,Y.eg.forEach(($,q)=>{$.gain.cancelScheduledValues(0),$.gain.value=q===Y.act?1:0})}T.suspend()}},.6*1e3+30)}let ae=()=>u.state==="on"||u.state==="loading"&&!u.auto?(ye(),!1):K(),Ie=()=>[f.gain,...Je().map(F=>S[F].wg.gain),...b?[b.frequency]:[]];function Pe(){if(clearTimeout(W),W=0,!M)return;let F=T.currentTime;for(let ee of Ie())ee.cancelScheduledValues(F),ee.setValueAtTime(ee.value,F);f.gain.setTargetAtTime(1,F,.01)}function me(F){if(u.world=Fi(F),Z=!1,!M)return;Pe();let ee=pt(u.world);for(let A of Je())S[A].wg.gain.setTargetAtTime(ee[A],T.currentTime,.05);b&&b.frequency.setTargetAtTime(gt(u.world),T.currentTime,.05)}function ve(F=0){if(u.state!=="on"||!Je().length)return-1;if(n){let q=S.metal?S.metal.els[S.metal.act]:null,oe=Ve()-k,Re=q?q.playbackRate:1/de(oe),J=(oe-n.metal.start)/n.beat;for(let Se of[1,.5]){let _e=Math.ceil(J/Se-1e-6)*Se,Te=(_e-J)*n.beat/Re*1e3;if(Te<F&&(Te+=Se*n.beat/Re*1e3),Te<=300)return Te}return-1}let ee=i.crossings,A=S.piano?.els[0]||S.metal?.els[0];if(!ee)return-1;let P=A.currentTime-k,Y=P+F/1e3,$=-1;if(Array.isArray(ee))$=ee.find(q=>q>=Y)??-1;else if(ee.bpm>0){let q=60/ee.bpm,oe=ee.first||0;$=oe+Math.ceil((Y-oe)/q-1e-6)*q}return $<0?-1:($-P)*1e3}function Ce(F){let ee=F==="metal"||F===1||F===!0,A=ee?1:0;if(!M||u.state!=="on")return me(A),V=A,lt(),ze(),ee?.08*1e3:0;Pe(),u.world=A,lt();let P=T.currentTime,Y=pt(A),$=ve(ee?.08*1e3:0);($<0||$>300)&&($=ee?.08*1e3:0);let q=P+$/1e3;if(ee){let oe=Math.max(P,q-.08);f.gain.cancelScheduledValues(P),f.gain.setValueAtTime(1,oe),f.gain.linearRampToValueAtTime(.03,oe+.02),f.gain.setValueAtTime(.03,q),f.gain.linearRampToValueAtTime(1,q+.006);for(let Re of Je()){let J=S[Re].wg.gain;J.cancelScheduledValues(P),J.setValueAtTime(J.value,P),J.setValueAtTime(Y[Re],q)}b&&(b.frequency.cancelScheduledValues(P),b.frequency.setValueAtTime(b.frequency.value,P),b.frequency.setValueAtTime(2e4,q)),Z=!1,W=setTimeout(()=>{W=0,V=1},Math.max(0,$-40))}else{let Re=Qe()?Math.acos(Fi(S.piano.wg.gain.value))/(Math.PI/2):0;for(let J of Je()){let Se=new Float32Array(64),_e=S[J].wg.gain;for(let Te=0;Te<64;Te++)Se[Te]=pt(Re+(A-Re)*(Te/63))[J];_e.cancelScheduledValues(P),_e.setValueAtTime(_e.value,P);try{_e.setValueCurveAtTime(Se,q+.001,2.5)}catch{_e.setTargetAtTime(Y[J],q,.6)}}b&&(b.frequency.cancelScheduledValues(P),b.frequency.setValueAtTime(Math.min(2e4,b.frequency.value),q),b.frequency.exponentialRampToValueAtTime(gt(0),q+2.5)),V=Re,Z=!0}return ze(),$}let Ne=()=>qe.then(()=>{u.state!=="on"&&u.state!=="loading"&&K("auto")}),D=()=>!!navigator.userActivation?.hasBeenActive,he=["pointerdown","pointerup","touchend","click","keydown"];function Ae(F){F.target?.closest?.("[data-sound]")||F.type==="keydown"&&(F.key==="Escape"||F.metaKey||F.ctrlKey||F.altKey)||F.button>0||F.type==="pointerdown"&&F.pointerType!=="mouse"||F.type!=="click"&&navigator.userActivation&&!D()||u.state==="on"||u.off||u.state==="loading"&&p&&T?.state==="running"||K("auto",!navigator.userActivation||D())}function be(F){if(!(g||navigator.connection?.saveData)){g=!0;for(let ee of he)document.addEventListener(ee,Ae,{capture:!0,passive:!0});u.off||setTimeout(()=>{if(!u.off)try{Et()}catch{}},i.early===!1?400:0),Promise.resolve(F).then(()=>{C=!0,Ne()})}}return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?(u.state==="on"||u.state==="loading")&&(x=!0,ye("hidden")):(x||C)&&(x=!1,Ne())}),window.addEventListener("pagehide",()=>{u.state==="on"&&ft()}),window.addEventListener("storage",F=>{if(F.key!==$o)return;let ee=!!ke()?.off;ee!==u.off&&(u.off=ee,ee&&ye("other"),ze())}),{ready:qe,arrive:be,play:()=>K(),pause:()=>ye(),toggle:ae,lands:F=>{_=performance.now()+F},setWorld:me,flip:Ce,nextCrossing:ve,get:Ee,subscribe(F){return d.add(F),()=>d.delete(F)},_peek:()=>({volume:M?.gain.value??0,ctx:T?.state,at:Ve(),lead:se,tw:V,tracks:Object.fromEntries(Je().map(F=>[F,{t:we(F),rate:S[F].els[S[F].act].playbackRate,act:S[F].act,armed:!!S[F].armed}])),err:Qe()?we("piano")-le(we("metal"))-Math.round((we("piano")-le(we("metal")))/(Q||1e9))*(Q||0):0})}}var Mv=`#bg-sound{position:fixed;right:calc(8px + env(safe-area-inset-right,0px));bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:2147483000;box-sizing:border-box;width:44px;height:44px;min-width:44px;min-height:44px;margin:0;padding:0;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(6,7,15,.72);color:#eef0ff;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#bg-sound[hidden]{display:none}
#bg-sound svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
#bg-sound .bg-on,#bg-sound[aria-pressed="true"] .bg-off{display:none}
#bg-sound[aria-pressed="true"] .bg-on{display:inline}
#bg-sound:focus-visible{outline:3px solid currentColor;outline-offset:2px}
@media print{#bg-sound{display:none}}
@media (forced-colors:active){#bg-sound{background:Canvas;color:CanvasText;border:1px solid CanvasText}}`,Sv='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9.5h3.5L12.5 5v14l-5-4.5H4z"/><path class="bg-on" d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2"/><path class="bg-off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';function ad(i,e={}){if(!document.getElementById("bg-sound-css")){let r=document.createElement("style");r.id="bg-sound-css",r.textContent=Mv,document.head.append(r)}let t=document.createElement("button");t.type="button",t.id="bg-sound",t.className="music-btn",t.dataset.sound="",t.setAttribute("aria-label",e.label||"Sound"),t.innerHTML=Sv;let n=r=>{t.hidden=r.state==="none"||r.state==="checking",t.setAttribute("aria-pressed",String(r.state==="on"||r.state==="loading"&&!r.auto)),t.dataset.state=r.state};t.addEventListener("click",()=>i.toggle());let s=i.subscribe(n);return n(i.get()),{el:t,destroy(){s(),t.remove()}}}var od={loop:159.99709750566893,beat:.47618183781449086,bars:28,pre:1,post:1.6,metal:{start:1,end:160.99709750566893,lufs:-20.05},piano:{start:1,end:132.1872,lufs:-20.01},p:[1.012,1.558,1.94,2.29,2.628,2.992,3.344,3.691,4.038,4.363,4.723,5.108,5.579,6.064,6.39,6.722,7.072,7.434,7.775,8.137,8.499,8.856,9.199,9.533,9.975,10.406,10.802,11.161,11.529,11.883,12.234,12.729,13.072,13.439,13.756,14.111,14.573,14.989,15.367,15.692,16.075,16.416,16.809,17.199,17.579,18.009,18.438,18.857,19.379,19.776,20.269,20.719,21.101,21.453,21.849,22.205,22.52,22.942,23.478,23.945,24.359,24.75,25.121,25.488,25.841,26.195,26.552,26.902,27.249,27.653,28.059,28.606,28.989,29.503,29.845,30.219,30.596,30.922,31.399,31.842,32.189,32.593,32.936,33.279,33.639,34.23,34.558,34.932,35.276,35.609,36.078,36.455,36.808,37.208,37.626,38.079,38.489,38.973,39.345,39.686,40.055,40.372,40.714,41.085,41.398,41.771,42.128,42.477,42.959,43.415,43.746,44.113,44.511,44.855,45.234,45.603,46.043,46.444,46.856,47.3,47.719,48.107,48.487,48.787,49.126,49.466,49.808,50.159,50.507,50.935,51.413,51.833,52.259,52.615,52.959,53.325,53.705,54.032,54.415,54.735,55.077,55.451,55.836,56.219,56.709,57.149,57.485,57.868,58.227,58.617,58.98,59.437,59.766,60.149,60.492,60.836,61.322,61.659,62.157,62.529,62.895,63.243,63.681,64.05,64.51,64.867,65.249,65.624,66.131,66.67,67.028,67.382,67.736,68.085,68.491,68.833,69.173,69.559,69.969,70.428,70.896,71.184,71.546,71.893,72.254,72.613,72.962,73.362,73.665,74.091,74.477,74.813,75.279,75.769,76.139,76.5,76.835,77.196,77.587,77.933,78.304,78.7,79.095,79.457,79.909,80.391,80.753,81.073,81.466,81.818,82.16,82.522,82.884,83.3,83.686,84.153,84.609,85.037,85.385,85.784,86.139,86.503,86.962,87.346,87.811,88.166,88.547,88.994,89.399,89.83,90.189,90.621,90.939,91.272,91.694,92.104,92.475,92.843,93.182,93.567,94.047,94.526,94.866,95.198,95.548,95.949,96.348,96.735,97.249,97.649,98.004,98.462,98.908,99.432,99.804,100.146,100.511,100.891,101.307,101.728,102.102,102.613,103.036,103.454,103.979,104.499,104.836,105.215,105.591,106.107,106.595,107.076,107.514,107.956,108.289,108.656,109.039,109.46,109.805,110.165,110.512,111,111.494,111.964,112.383,112.788,113.108,113.474,113.819,114.248,114.617,115.018,115.329,115.66,116.035,116.428,116.771,117.154,117.519,117.885,118.369,118.775,119.099,119.47,119.81,120.165,120.539,120.875,121.22,121.649,122.013,122.488,122.849,123.249,123.615,123.983,124.35,124.703,125.163,125.599,125.902,126.298,126.743,127.066,127.546,128.023,128.38,128.805,129.194,129.542,129.933,130.349,130.642,131.056,131.45,131.801,132.187],d:[-4.4,-1.7,.1,-.9,-2,-2,-1.9,1.4,-3.6,-.9,.1,1.1,.4,-1.8,.7,4.4,.2,4.6,-.5,-1.5,-1.2,-1.3,-4.2,-.9,-.2,2.8,.5,-2.8]},si={text:"Beethoven, Moonlight Sonata, first movement. Recordings by Paul Pitman (Musopen) and DavidKBD.",href:"https://davidkbd.itch.io/concerto-vol2-classical-music-turned-to-metal-assets-pack",linkText:"DavidKBD"},ld={piano:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: Paul Pitman (Musopen)"},metal:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: DavidKBD"}};function wv(i){let e=si.linkText?si.text.lastIndexOf(si.linkText):-1;if(e>=0&&si.href){let t=document.createElement("a");t.href=si.href,t.rel="noopener",t.textContent=si.linkText,t.style.cssText="position:relative;z-index:1;display:inline-block;padding:24px 6px 2px;margin:-24px -6px -2px",i.replaceChildren(si.text.slice(0,e),t,si.text.slice(e+si.linkText.length))}else i.textContent=si.text;i.hidden=!1}function bv(){let i=!!document.querySelector('script[src*="hero.js"]'),e=document.documentElement.classList;return new Promise(t=>{let n=r=>document.readyState==="complete"?setTimeout(t,r):addEventListener("load",()=>setTimeout(t,r),{once:!0});if(!i)return n(400);let s=setInterval(()=>{(document.documentElement.dataset.plates||e.contains("hero-live")||e.contains("hero-still"))&&(clearInterval(s),t())},50);n(3e4)})}function cd(i,e={}){let t=e.base===void 0?"./":e.base,n=window.builderguyMusic||null;try{if(!n){let r=0;try{r=localStorage.getItem("builderguy.world")==="metal"?1:0}catch{}n=rd({piano:t+"audio/piano.mp4",metal:t+"audio/metal.mp4",map:od,meta:ld,world:r,probe:!1}),window.builderguyMusic=n,window.__music=n,r&&n.setWorld(1)}i&&!document.getElementById("bg-sound")&&document.body.append(ad(n).el);let s=new Set(document.querySelectorAll("[data-music-credit]"));e.credit&&s.add(e.credit),s.forEach(wv),e.follow!==!1&&document.addEventListener("world",r=>{let a=r.detail||{};try{a.moving?n.setWorld(a.w):n.flip(a.world==="metal"?"metal":"piano")}catch{}}),document.addEventListener("room:light",r=>n.lands(r.detail.ms)),n.arrive(bv())}catch{return null}return n}function Ev(i,e,t){let n=[],s=Math.PI/180,r=0,a=(l,d,h,u)=>n.push({ang:l,thick:d,k:h,note:r,back:!!u,x:Math.sin(l)*i,z:Math.cos(l)*i,y0:e,y1:t}),o=l=>Math.sin(l*12.9898)*43758.5453%1*.5,c=-74*s;for(let l=0;l<5;l++)a(c,.02-l*.0012,l/30),r++,c+=(8.4-l*.7+o(l)*1.2)*s;for(let l=0;l<3;l++){for(let d=0;d<2;d++)a(c+d*1.1*s,.012-l*8e-4,(5+l*2)/30);r++,c+=(5.6+o(l+9)*.9)*s}c=22*s;for(let l=0;l<3;l++){for(let d=0;d<2;d++)a(c+d*1.05*s,.0105-l*7e-4,(12+l*2)/30);r++,c+=(5.8+o(l+14)*.8)*s}for(let l=0;l<5;l++){for(let d=0;d<3;d++)a(c+d*.85*s,.0075-l*5e-4,(18+l*3)/30);r++,c+=(4.6-l*.15+o(l+21)*.6)*s}for(let l=0;l<6;l++)a((122+l*23+o(l+40)*8)*s,.014-l*.001,.15+l*.12,!0),r++;return n}var Tv=`
  ${Yt}
  attribute vec4 aBase;      // x, z, half thickness, register 0 (bass) .. 1 (treble)
  attribute vec4 aSpan;      // y0, y1, phase, far side
  attribute vec4 aPl0, aPl1; // the last two plucks: time, strength, height along the string, direction (radians in xz)
  uniform float uPxM;        // metres per pixel at one metre from the eye
  uniform vec4 uHand;        // the pointer in the picture (-1..1), how present it is, the picture's width over its height
  varying vec3 vW, vSide; varying float vS, vX, vGlowP, vGlowM, vWd, vReg, vFar, vPx;
  float tri(float x){ return abs(fract(x*0.5)*2.0 - 1.0); }
  // PIANO: a plucked string. The kink runs both ways and returns; it dies in about two seconds.
  vec2 pianoPluck(vec4 pl, float s, float reg, out float glow){
    float age = uTime - pl.x; glow = 0.0;
    if(pl.y <= 0.0 || age < 0.0 || age > 6.0) return vec2(0.0);
    float f = mix(2.6, 6.5, reg), a = 0.0;
    for(int n = 1; n <= 5; n++){ float fn = float(n); a += sin(fn*3.14159*pl.z)*sin(fn*3.14159*s)*cos(fn*6.28318*f*age)*exp(-age*(0.3 + 0.5*fn)*mix(0.7, 1.7, reg))/(fn*fn); }      // bass rings on, treble dies quickly; the high partials go first
    float sp = pl.z + age*f*0.5;
    glow = (exp(-pow((s - tri(sp))/0.07, 2.0)) + exp(-pow((s - tri(-sp + 2.0*pl.z))/0.07, 2.0)))*pl.y*exp(-age*mix(0.8, 1.6, reg)) + 0.6*pl.y*exp(-age*9.0);
    return vec2(cos(pl.w), sin(pl.w))*a*pl.y*0.12;
  }
  // METAL: slack and heavy. It whips round in a wide loop, rattles, and takes a long time to lie still.
  vec2 metalPluck(vec4 pl, float s, float reg, float ph, out float glow){
    float age = uTime - pl.x; glow = 0.0;
    if(pl.y <= 0.0 || age < 0.0 || age > 9.0) return vec2(0.0);
    float f = mix(0.9, 2.1, reg), env = exp(-age*0.62);
    float a = sin(3.14159*s)*cos(6.28318*f*age) + 0.45*sin(2.0*3.14159*s)*cos(6.28318*f*2.13*age + ph);
    float b = sin(3.14159*s)*sin(6.28318*f*1.07*age + ph)*0.7 + 0.3*sin(3.0*3.14159*s)*sin(6.28318*f*3.3*age);
    float rattle = sin(age*61.0 + s*40.0)*exp(-age*5.0)*0.12*sin(3.14159*s);
    glow = pl.y*(exp(-age*2.4) + 0.25*env*abs(a));
    vec2 d = vec2(cos(pl.w), sin(pl.w));
    return (d*(a + rattle) + vec2(-d.y, d.x)*b)*env*pl.y*mix(0.42, 0.24, reg);
  }
  void main(){
    float s = position.y, y = mix(aSpan.x, aSpan.y, s);
    vec3 p = vec3(aBase.x, y, aBase.y);
    vec4 c0 = projectionMatrix*viewMatrix*vec4(p, 1.0);
    float w = worldClip(c0);
    float reg = aBase.w, g0, g1, h0, h1;
    vec2 dp = pianoPluck(aPl0, s, reg, g0) + pianoPluck(aPl1, s, reg, g1);
    vec2 dm = metalPluck(aPl0, s, reg, aSpan.z, h0) + metalPluck(aPl1, s, reg, aSpan.z + 2.0, h1);
    // at rest: piano strings are taut and still; metal ones hang a little loose and jump on every beat
    float belly = sin(3.14159*s);
    dm += vec2(sin(uTime*0.83 + aSpan.z*5.0), cos(uTime*0.61 + aSpan.z*3.0))*0.022*belly + vec2(sin(aSpan.z*9.0), cos(aSpan.z*7.0))*uWorld2.y*0.03*belly;
    dm += vec2(aBase.x, aBase.y)*uWorld.w*0.05*belly;       // the slam throws them outwards
    vec2 d = mix(dp, dm, w);
    p.xz += d;
    vGlowP = g0 + g1; vGlowM = h0 + h1; vWd = w; vReg = reg; vFar = aSpan.w;
    // a ribbon that always faces the eye, never thinner than a pixel and a half
    vec3 toEye = normalize(uCamPos - p), side = normalize(cross(vec3(0.0, 1.0, 0.0), toEye));
    // THE ROOM NOTICES THE HAND: the strings beside it lean towards it before it touches them, taut ones a little, slack ones more,
    // and take a breath of its light
    { vec2 hn = (uHand.xy - c0.xy/c0.w)*vec2(uHand.w, 1.0); float hd = dot(hn, hn), nearH = uHand.z*exp(-hd*9.0)*(1.0 - 0.5*aSpan.w);
      p += side*hn.x*nearH*belly*mix(0.34, 0.6, w); vGlowP += 0.1*nearH*belly; vGlowM += 0.07*nearH*belly; }
    float dist = length(uCamPos - p), px = uPxM*dist;
    float wire = aBase.z*mix(1.0, 1.25, w)*(1.0 + 1.6*smoothstep(0.014, 0.0, min(s, 1.0 - s)));   // a ferrule at each end, where it is made fast
    // the ribbon is the wire plus one pixel of edge each side: the fragment turns that into exact coverage
    float hw = wire + px; vPx = wire/px; vSide = side;
    vX = position.x*2.0;
    p += side*position.x*2.0*hw;
    vW = p; vS = s;
    gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0);
  }`,Av=`
  ${Yt}
  varying vec3 vW, vSide; varying float vS, vX, vGlowP, vGlowM, vWd, vReg, vFar, vPx;
  uniform sampler2D tEnv; uniform float uHasEnv;
  vec3 envAt(vec3 d, float lod){ vec2 uv = vec2(atan(d.z, d.x)*0.159155 + 0.5, acos(clamp(d.y, -1.0, 1.0))*0.318310); vec3 t = textureLod(tEnv, uv, lod).rgb; return t*t*12.0; }
  void main(){
    if(uSil > 0.5) discard;
    if(uClip > 0.5 && vW.y < 0.0) discard;
    float w = worldUv(gl_FragCoord.xy/uRes);
    // analytic edge: how many pixels of this fragment the wire really covers. Crisp near, and never broken far away
    float xw = vX*(vPx + 1.0);                                       // position across, in pixels from the centre line
    float a = clamp(vPx + 0.5 - abs(xw), 0.0, 1.0)*min(1.0, vPx*2.0 + 0.35);
    float fine = smoothstep(1.3, 3.6, vPx), xr = clamp(xw/max(vPx, 0.5), -1.0, 1.0)*fine, round_ = mix(0.86, sqrt(max(1.0 - xr*xr, 0.0)), fine);      // a wire thinner than about two pixels is shaded as a whole: its highlight would break into dots
    // round wire: the normal turns across it, so the highlight slides as the eye or the string moves
    vec3 toEye = normalize(uCamPos - vW), Nw = normalize(toEye*round_ + vSide*xr), Rw = reflect(-toEye, Nw);
    float wound = smoothstep(0.3, 0.0, vReg)*smoothstep(1.4, 2.6, vPx)*(1.0 - vFar)*0.6;
    Nw = normalize(Nw + vec3(0.0, 1.0, 0.0)*sin(vS*380.0 + xr*2.0)*0.45*wound);          // the copper winding on the bass strings
    Rw = reflect(-toEye, Nw);
    vec3 env = uHasEnv > 0.5 ? envAt(Rw, 2.0) : vec3(0.05);
    // steel wire lit by the core: a hard line of light down its length, and the room's colour on its flanks.
    // Bass strings are wound in copper.
    vec3 toC = uCorePos - vW; float dc = length(toC);
    float near = 1.0/(1.0 + dc*dc*0.16);
    vec3 wire = mix(vec3(0.62, 0.66, 0.78), vec3(0.85, 0.5, 0.3), smoothstep(0.3, 0.0, vReg)*0.8);
    vec3 pc = wire*(uCoolCol*0.012 + uCoreCol*near*0.22)*(0.3 + 0.7*round_) + mix(uCoreCol, vec3(dot(uCoreCol, vec3(0.3333))), 0.45)*near*pow(round_, 14.0)*2.0*(0.55 + 0.45*sin(vS*5.0 + vReg*23.0 + uTime*0.25));
    { float el = dot(env, vec3(0.3333)); pc += wire*env*el*mix(uPalA, vec3(1.0), 0.5)*1.4 + uCoolCol*pow(max(dot(Rw, normalize(vec3(0.25, 0.82, -0.5))), 0.0), 90.0)*4.0; }      // dark wire, a thin line of light
    pc += uPalC*vGlowP*(2.2 + 3.0*pow(round_, 2.0));                                   // the travelling light
    pc += uPalB*0.12*pow(0.5 + 0.5*sin(vS*9.0 + uTime*0.7 + vReg*12.0), 6.0)*round_;                 // a gleam that walks the wire, even when still                     // a slow gleam, even when still
    vec3 iron = mix(vec3(0.3, 0.3, 0.34), vec3(0.42, 0.3, 0.24), smoothstep(0.3, 0.0, vReg));
    vec3 mc = iron*(uCoolColM*0.01 + uCoreColM*near*0.1*(1.0 + uWorld2.y))*(0.3 + 0.7*round_) + uCoreColM*near*pow(round_, 14.0)*0.5;
    mc += iron*env*dot(env, vec3(0.3333))*1.2 + uCoreColM*pow(max(dot(Rw, normalize(uCorePos - vW)), 0.0), 30.0)*0.6;
    mc += mix(uHotColM, vec3(1.0, 0.95, 0.85), 0.5)*vGlowM*2.0;                          // struck metal runs hot
    vec3 col = mix(pc, mc, w)*mix(1.0, 0.4, vFar);
    col += mix(uCoreCol, uCoreColM*0.4, w)*near*smoothstep(0.012, 0.0, min(vS, 1.0 - vS))*0.35;      // the pins at each end catch the light
    { vec3 pl = uPtr.xyz - vW; col += mix(uPalC, uHotColM, w)*uPtr.w*0.5/(1.0 + dot(pl, pl)*1.6); }   // the hand is a lamp
    gl_FragColor = vec4(applyFogW(col, vW, w)*a, a);
  }`;function ud(i,{R:e=2.3,y0:t=1.45,y1:n=5.9}={}){let s=Ev(e,t,n),r=s.length,a=56,o=new On,c=new Float32Array((a+1)*2*3),l=[];for(let le=0;le<=a;le++)if(c.set([-.5,le/a,0,.5,le/a,0],le*6),le<a){let fe=le*2;l.push(fe,fe+1,fe+2,fe+1,fe+3,fe+2)}o.setAttribute("position",new Ot(c,3)),o.setIndex(l);let d=new Float32Array(r*4),h=new Float32Array(r*4),u=new Float32Array(r*4),v=new Float32Array(r*4);s.forEach((le,fe)=>{d.set([le.x,le.z,le.thick*.5,le.k>1?1:le.k],fe*4),h.set([le.y0,le.y1,fe*.618%1*6.283,le.back?1:0],fe*4),u[fe*4]=-99,v[fe*4]=-99}),o.setAttribute("aBase",new jt(d,4)),o.setAttribute("aSpan",new jt(h,4));let p=new jt(u,4),_=new jt(v,4);p.setUsage(pi),_.setUsage(pi),o.setAttribute("aPl0",p),o.setAttribute("aPl1",_),o.instanceCount=r;let m={...i,uPxM:{value:.001},tEnv:{value:null},uHasEnv:{value:0},uHand:{value:new rt(0,0,0,1.6)}},g=new Ut(o,new Dt({uniforms:m,vertexShader:Tv,fragmentShader:Av,transparent:!0,depthWrite:!1,side:sn,blending:qi,blendSrc:ii,blendDst:Li,blendSrcAlpha:ii,blendDstAlpha:Li}));g.frustumCulled=!1,g.renderOrder=6,g.name="strings";let x=360,C=new tn,E=new Float32Array(x*3),T=new Float32Array(x*3),M=new Float32Array(x*2);for(let le=0;le<x;le++)M[le*2]=-99;C.setAttribute("position",new Ot(E,3)),C.setAttribute("aVel",new Ot(T,3)),C.setAttribute("aT",new Ot(M,2));for(let le of["position","aVel","aT"])C.attributes[le].setUsage(pi);let f=new as(C,new Dt({uniforms:m,transparent:!0,depthWrite:!1,blending:Rn,vertexShader:`${Yt} attribute vec3 aVel; attribute vec2 aT; uniform float uPxM; varying float vK; varying vec3 vWp;
      void main(){ float age = uTime - aT.x, life = aT.y; vK = age < 0.0 || age > life ? 0.0 : 1.0 - age/life;
        vec3 p = position + aVel*age*exp(-age*1.1) + vec3(0.0, -4.5, 0.0)*age*age; if(p.y < 0.02){ p.y = 0.02; vK *= 0.4; } vWp = p;
        gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); gl_PointSize = max(0.05*vK/(uPxM*max(gl_Position.w, 0.5)), 1.5)*step(0.001, vK); }`,fragmentShader:`${Yt} varying float vK; varying vec3 vWp;
      void main(){ if(vK <= 0.0 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; float r = length(gl_PointCoord - 0.5)*2.0; float a = smoothstep(1.0, 0.1, r);
        gl_FragColor = vec4(mix(uHotColM, vec3(1.0, 0.9, 0.7), vK*vK)*a*vK*5.0, 1.0); }`}));f.frustumCulled=!1,f.renderOrder=7;let b=0,L=12,S=new On;S.setAttribute("position",new Ot(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),S.setIndex([0,1,2,0,2,3]);let I=new Float32Array(L*4),X=new Float32Array(L*4);for(let le=0;le<L;le++)X[le*4]=-99;let O=new jt(I,4),k=new jt(X,4);O.setUsage(pi),k.setUsage(pi),S.setAttribute("aH0",O),S.setAttribute("aH1",k),S.instanceCount=L;let V=new Ut(S,new Dt({uniforms:m,side:sn,vertexShader:`${Yt} attribute vec4 aH0, aH1; varying vec3 vN, vWp; varying float vOn;   // aH0: x, y, z, size   aH1: t0, time to fall, spin
      void main(){ float age = uTime - aH1.x; vOn = step(0.0, age)*step(age, aH1.y);
        float k = age/max(aH1.y, 0.01); vec3 c = aH0.xyz; c.y = mix(aH0.y, 0.0, k*k); c.xz += vec2(sin(age*2.3 + aH1.z), cos(age*1.9 + aH1.z))*0.1*k;
        float a1 = age*5.0 + aH1.z, a2 = age*3.1 + aH1.z*2.0; vec3 q = position*aH0.w*vec3(0.5 + 0.5*position.y, 1.25, 1.0);
        q.yz = mat2(cos(a1), -sin(a1), sin(a1), cos(a1))*q.yz; q.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*q.xz;
        vN = vec3(0.0, sin(a1), cos(a1)); vN.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*vN.xz;
        vWp = c + q; gl_Position = projectionMatrix*viewMatrix*vec4(vWp, 1.0); if(vOn < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`${Yt} varying vec3 vN, vWp; varying float vOn;
      void main(){ if(vOn < 0.5 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; vec3 V = normalize(uCamPos - vWp), N = normalize(vN); float f = abs(dot(N, V));
        vec3 col = irid(f*1.3 + vWp.y*0.2)*(0.5 + 3.0*pow(f, 6.0)) + uCoreCol*0.4/(1.0 + dot(uCorePos - vWp, uCorePos - vWp)*0.2);
        gl_FragColor = vec4(applyFogW(col, vWp, 0.0), 1.0); }`}));V.frustumCulled=!1;let Z=0,G=0,H=new gn;H.name="strings",H.add(g,f,V);let ne=new U,ue=new U,W=new U,se=s.map(()=>({x0:0,y0:0,x1:0,y1:0,ok:!1})),j=new Float32Array(64).fill(-9),N=null,xe=0;function Q(le,fe,de,ze,Me,we,Ve){let Ee=s[le],He=le*4,ke=u[He]<=v[He]?u:v,ft=ke===u?p:_;ke[He]=Me,ke[He+1]=fe,ke[He+2]=Math.min(Math.max(de,.12),.88),ke[He+3]=ze,ft.needsUpdate=!0,xe++;let qe=Ee.y0+(Ee.y1-Ee.y0)*de;if(we){let Je=Math.round(7+9*fe);for(let Qe=0;Qe<Je;Qe++){let pt=b++%x,gt=Math.random(),Et=Math.random(),z=Math.random();E.set([Ee.x,qe+(gt-.5)*.3,Ee.z],pt*3),T.set([Math.cos(ze)*(1.5+3.5*Et)*fe+(z-.5)*2.2+Ee.x*.5,.6+3.2*gt,Math.sin(ze)*(1.5+3.5*Et)*fe+(Et-.5)*2.2+Ee.z*.5],pt*3),M.set([Me+z*.05,.35+.6*Et],pt*2)}C.attributes.position.needsUpdate=C.attributes.aVel.needsUpdate=C.attributes.aT.needsUpdate=!0}else if(Me-j[Ee.note]>.25){let Je=Z++%L,Qe=Math.random(),pt=Ee.x*(.62+.3*Qe),gt=Ee.z*(.62+.3*Qe)+(Ee.back?0:.5),Et=Math.sqrt(2*qe/3.4);I.set([pt,qe,gt,.035+.025*Qe],Je*4),X.set([Me,Et,Qe*6.28,0],Je*4),O.needsUpdate=k.needsUpdate=!0,i.uRing.value[G++%i.uRing.value.length].set(pt,gt,Me+Et,.6+.5*fe)}j[Ee.note]=Me,Ve&&Ve({metal:we,x:Ee.x,y:qe,z:Ee.z,amp:fe,ang:ze,note:Ee.note})}return{group:H,list:s,count:r,get plucks(){return xe},project(le,fe){m.uPxM.value=2/Math.max(le.projectionMatrix.elements[5]*fe,1);for(let de=0;de<r;de++){let ze=s[de],Me=se[de];ne.set(ze.x,ze.y0,ze.z).project(le),ue.set(ze.x,ze.y1,ze.z).project(le),Me.ok=ne.z<1&&ue.z<1,Me.x0=ne.x,Me.y0=ne.y,Me.x1=ue.x,Me.y1=ue.y}W.set(1,0,0).applyQuaternion(le.quaternion)},stroke(le,fe,de,ze,Me,we){if(!N||de-N.t>.25)return N={x:le,y:fe,t:de},0;let Ve=[];for(let He=0;He<r;He++){let ke=se[He];if(!ke.ok)continue;let ft=ke.y1-ke.y0;if(Math.abs(ft)<1e-4)continue;let qe=(N.y-ke.y0)/ft,Je=(fe-ke.y0)/ft,Qe=ke.x0+(ke.x1-ke.x0)*qe-N.x,pt=ke.x0+(ke.x1-ke.x0)*Je-le;if(Qe>0==pt>0)continue;let gt=Math.abs(Qe)/(Math.abs(Qe)+Math.abs(pt)+1e-6),Et=qe+(Je-qe)*gt;Et<.03||Et>.97||Ve.push({i:He,h:Et,f:gt,dir:Qe>0?1:-1})}Ve.sort((He,ke)=>He.f-ke.f);let Ee=de-N.t;for(let He of Ve){let ke=s[He.i],ft=Math.min(.42+ze*.55,1.25)*(ke.back?.7:1),qe=Math.atan2(W.z*He.dir,W.x*He.dir),Je=se[He.i].x0+(se[He.i].x1-se[He.i].x0)*He.h,Qe=se[He.i].y0+(se[He.i].y1-se[He.i].y0)*He.h;Q(He.i,ft,He.h,qe,N.t+Ee*He.f,Me(Je,Qe)>.5,we)}return N.x=le,N.y=fe,N.t=de,Ve.length},lift(){N=null},hand(le,fe,de,ze,Me){let we=m.uHand.value,Ve=we.z<.01?1:1-Math.exp(-Me/.09);return we.x+=(le-we.x)*Ve,we.y+=(fe-we.y)*Ve,we.z+=(de-we.z)*(1-Math.exp(-Me/.2)),we.w=ze,we},quiet(le,fe,de){let ze=-1,Me=-1;for(let He=0;He<r;He++){let ke=se[He],ft=s[He];if(!ke.ok||ft.back)continue;let qe=(ke.x0+ke.x1)/2;if(Math.abs(qe)>.86)continue;let Je=(fe(qe,0)>.5?0:1)+Math.random()*.9;Je>Me&&(Me=Je,ze=He)}if(ze<0)return!1;let we=se[ze],Ve=(we.x0+we.x1)/2,Ee=fe(Ve,0)>.5;return Q(ze,Ee?.3:.85,.6,Math.atan2(W.z,W.x),le,Ee,de),!0},setEnv(le){le&&(m.tEnv.value=le,m.uHasEnv.value=1)},inside(le,fe){let de=9,ze=-9,Me=9,we=-9;for(let Ve of se)Ve.ok&&(de=Math.min(de,Ve.x0,Ve.x1),ze=Math.max(ze,Ve.x0,Ve.x1),Me=Math.min(Me,Ve.y0),we=Math.max(we,Ve.y1));return le>de&&le<ze&&fe>Me&&fe<we},pluck:Q}}var Fc={top:{seam:[.5],fx:.5,zoom:1,light:"open",free:1},torqwars:{seam:[.1],fx:.32,zoom:1.32,light:"forge",fy:.46,free:0},road:{seam:[.1],fx:.3,zoom:1.55,light:"embers",free:0},turn:{seam:[.1,.9],fx:.5,zoom:1.12,light:"turn",free:0},notes:{seam:[.9],fx:.68,zoom:1.32,light:"night",fy:.46,free:0},contact:{seam:[.5],fx:.5,zoom:1,light:"calm",free:1},skills:{seam:[.5],fx:.5,zoom:1.12,light:"open",free:0}},kn=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),Rv=i=>(i=kn(i),i*i*i*(i*(i*6-15)+10)),Uc=i=>(String(i||"").match(/-?\d*\.?\d+/g)||[]).map(Number).filter(e=>Number.isFinite(e));function us(i,e,t,n){if(!(n>0))return i.y;let s=i.T===void 0?e:i.T,r=(e-s)/n;i.T=e;let a=2*r/t,o=i.y-(s-a),c=i.v-r+t*o,l=Math.exp(-t*n);return i.y=e-a+(o+c*n)*l,i.v=r+(i.v-r-t*c*n)*l,i.y}var hd=(i,e)=>{i.y=e,i.v=0,i.T=e};function Oc(i,e,t){if(!i||!i.closest)return!1;if(i.closest("a, button, input, textarea, select, label, summary, [contenteditable]"))return!0;let n=null;try{let a=document.caretRangeFromPoint?document.caretRangeFromPoint(e,t):document.caretPositionFromPoint?document.caretPositionFromPoint(e,t):null;n=a&&(a.startContainer||a.offsetNode)}catch{}if(!n||n.nodeType!==3||!n.textContent.trim()||!n.parentElement)return!1;let s=n.parentElement.closest(".line")||n.parentElement;if(parseFloat(getComputedStyle(s).opacity)<.1)return!1;let r=document.createRange();r.selectNodeContents(n);for(let a of r.getClientRects())if(e>=a.left-8&&e<=a.right+8&&t>=a.top-6&&t<=a.bottom+6)return!0;return!1}var dd=24,Cv=.62;function Nr(i,e){if(e<=i[0].c)return i[0].v;for(let t=1;t<i.length;t++)if(e<=i[t].c){let n=i[t-1],s=i[t],r=(e-n.c)/Math.max(s.c-n.c,.001),a=Rv(r);return n.v+(s.v-n.v)*(n.line?.35*a+.65*r:a)}return i[i.length-1].v}function fd(i=document.documentElement){let e=[...document.querySelectorAll("[data-scene]")].map(W=>{let se=W.dataset.scene,j=Fc[se]||Fc.top,N=Q=>{let le=Uc(W.dataset[Q]);return le.length?le[0]:j[Q]},xe=Uc(W.dataset.seam);return xe.length===1&&xe.push(...Uc(W.dataset.seamTo)),xe.length||(xe=j.seam),se==="turn"&&xe.length<2&&(xe=j.seam),{el:W,name:se,seam:xe.map(Q=>kn(Q,0,1)),fx:N("fx"),fy:N("fy")??j.fy??.5,zoom:Math.max(N("zoom"),1),light:W.dataset.light||j.light,free:j.free,top:0,h:1}});e.length||e.push({el:null,name:"top",...Fc.top,fy:.5,top:0,h:1});let t=1,n=0,s=null,r={};for(let W of["seam","fx","fy","zoom","free","pos","lean"])r[W]={y:0,v:0,T:void 0};let a={seam:.5,fx:.5,fy:.5,zoom:1,free:1,pos:0,energy:0,light:e[0].light,scene:e[0].name,moving:!0,dragging:!1,target:null};function o(){t=Math.max(i.clientHeight,1);let W=scrollY;n=Math.max(i.scrollHeight-t,0);for(let Q of e)if(Q.el){let le=Q.el.getBoundingClientRect();Q.top=le.top+W,Q.h=Math.max(le.height,1)}else Q.h=t;f(),g=null,e.sort((Q,le)=>Q.top-le.top);let se=n+t*.5,j=t*.5,N=[],xe={fx:[],fy:[],zoom:[],free:[]};e.forEach((Q,le)=>{let fe=Math.min(.42*t,.45*Q.h),de=Math.min(.2*t,.3*Q.h),ze=le===0,Me=le===e.length-1,we=ze?Q.top:Math.min(Q.top+de,Me?se:1/0),Ve=Me?Math.max(Q.top+Q.h,we):Math.max(Q.top+Q.h-fe,ze?j:we),Ee=.016,He=Q.zoom>1.05?.009:0;for(let ke in xe){let ft=ke==="zoom"?Ee*Q.zoom:ke==="fy"?-He:0;xe[ke].push({c:we,v:ke==="zoom"?Math.max(Q[ke]-ft,1):Q[ke]-ft,line:!!ft},{c:Ve,v:Q[ke]+ft})}Q.seam.length>1?N.push({c:Q.top+.02*Q.h,v:Q.seam[0],line:!0},{c:Q.top+.98*Q.h,v:Q.seam[1]}):N.push({c:we,v:Q.seam[0]},{c:Ve,v:Q.seam[0]})}),s={...xe,seam:N}}function c(W=scrollY){let se=kn(W,0,n),j=se+t*.5,N=0;for(;N<e.length-1&&j>=e[N+1].top;)N++;return{seam:Nr(s.seam,j),fx:Nr(s.fx,j),fy:Nr(s.fy,j),zoom:Nr(s.zoom,j),free:Nr(s.free,j),pos:se/t,scene:e[N]}}let l={x:.5,has:!1,at:-9,down:!1,id:-1,x0:0,y0:0,s0:.5,drag:!1,off:0,swallow:0},d=e.filter(W=>W.free&&W.el).map(W=>W.el);for(let W of e)W.el&&(W.el.style.touchAction="pan-y pinch-zoom");let h={down:!1,id:-1,x0:0,y0:0,x:0,drag:!1,push:0,y:0,v:0},u=()=>{h.drag&&(l.swallow=performance.now(),i.classList.remove("seam-drag")),h.down=h.drag=!1};function v(W){h.down=!1,!(!W.isPrimary||W.clientX<dd||W.clientX>L()-dd||Oc(W.target,W.clientX,W.clientY))&&Object.assign(h,{down:!0,id:W.pointerId,x0:W.clientX,y0:W.clientY,x:W.clientX,drag:!1})}function p(W){if(!h.down||W.pointerId!==h.id)return;h.x=W.clientX;let se=W.clientX-h.x0,j=W.clientY-h.y0;!h.drag&&Math.abs(se)>10&&Math.abs(se)>Math.abs(j)*1.3&&(h.drag=!0,h.x0=W.clientX-Math.sign(se)*4,i.classList.add("seam-drag"))}function _(W){let se=h.drag?kn((h.x-h.x0)/L()*.85,-.34,.34):0,j=se+h.push,N=h.drag?30:7.5,xe=h.drag?1:.5;for(let Q=Math.min(W,.1);Q>1e-5;){let le=Math.min(Q,.004);Q-=le,h.v+=(N*N*(j-h.y)-2*xe*N*h.v)*le,h.y+=h.v*le}return h.y}let m=[],g=null,x=-9,C=0,E=0,T=null,M=matchMedia("(hover: none), (pointer: coarse)");function f(){let W=scrollY;m=[...new Set(document.querySelectorAll('[data-pass], .note, #torqwars h2, [data-skill], [data-scene="skills"] li'))].map(se=>{let j=se.getBoundingClientRect(),N=se.closest("[data-scene]");return{el:se,c:j.top+W+Math.min(j.height/2,40),side:N&&N.dataset.side||"",skill:!!(se.dataset.skill||N&&N.dataset.scene==="skills"),name:se.dataset.skill||se.dataset.pass||se.dataset.place||se.id||""}}).filter(se=>se.el.getClientRects().length)}function b(W){E+=W;let se=scrollY+Cv*t,j=g;if(g=se,j===null||j===se||!T||I.on||!M.matches||Math.abs(se-j)>t*.5)return;let N=null;for(let le of m)(le.c-j)*(le.c-se)<=0&&(!N||Math.abs(le.c-se)<Math.abs(N.c-se))&&(N=le);if(!N||E-x<.42)return;x=E;for(let le of m)le.el.classList.toggle("at-line",le===N);let xe=/build/.test(N.side)?"build":/think/.test(N.side)?"think":C++%2?"build":"think",Q={el:N.el,side:xe,name:N.name,skill:N.skill};T(Q),document.dispatchEvent(new CustomEvent("room:pass",{detail:Q}))}let L=()=>Math.max(i.clientWidth,1);function S(){addEventListener("pointermove",j=>{if(j.pointerType!=="mouse"&&h.down)return p(j);if((j.pointerType==="mouse"||l.down)&&(l.x=kn(j.clientX/L()),l.has=j.pointerType==="mouse",l.at=performance.now()),!l.down||j.pointerId!==l.id)return;let N=j.clientX-l.x0,xe=j.clientY-l.y0;if(!l.drag&&Math.abs(N)>8&&Math.abs(N)>Math.abs(xe)*1.2){l.drag=!0,l.s0=a.seam,l.x0=j.clientX,i.classList.add("seam-drag");let Q=getSelection&&getSelection();Q&&Q.removeAllRanges&&Q.removeAllRanges()}},{passive:!0}),addEventListener("pointerdown",j=>{if(j.pointerType!=="mouse")return v(j);j.button||!j.isPrimary||a.free<.6||!(j.target.closest&&d.some(N=>N.contains(j.target)))||j.target.closest("button, input, textarea, select, p, li, dl")||Object.assign(l,{down:!0,id:j.pointerId,x0:j.clientX,y0:j.clientY,drag:!1,x:kn(j.clientX/L())})},{passive:!0});let W=()=>{u(),l.drag&&(l.swallow=performance.now(),i.classList.remove("seam-drag")),l.down=l.drag=!1};addEventListener("pointerup",W,{passive:!0}),addEventListener("pointercancel",W,{passive:!0}),addEventListener("blur",W),document.addEventListener("pointerleave",()=>{l.has=!1}),addEventListener("click",j=>{performance.now()-l.swallow<350&&j.detail&&(l.swallow=0,j.preventDefault(),j.stopPropagation())},!0),addEventListener("dragstart",j=>{l.down&&j.preventDefault()});let se=document.createElement("style");if(se.textContent=".seam-drag,.seam-drag *{user-select:none!important;-webkit-user-select:none!important;cursor:ew-resize!important}",document.head.append(se),addEventListener("resize",o),addEventListener("load",o),addEventListener("pageshow",j=>{j.persisted&&(o(),Z())}),window.ResizeObserver){let j=new ResizeObserver(o);j.observe(document.body);for(let N of e)N.el&&j.observe(N.el)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(o)}let I={on:!1,y:0,t0:0,hold:!1},X=()=>{I.hold&&(I.hold=!1,i.classList.remove("room-jump"))},O=()=>{I.on=!1,X()};function k(W){if(!W||matchMedia("(prefers-reduced-motion:reduce)").matches)return;let se=getComputedStyle(W),j=kn(W.getBoundingClientRect().top+scrollY-(parseFloat(se.scrollMarginTop)||0)-(parseFloat(getComputedStyle(i).scrollPaddingTop)||0),0,n),N=c(j);Math.abs(j-scrollY)<t*.3||(Object.assign(I,{on:!0,y:j,t0:performance.now()}),Math.abs(N.fx-a.fx)+Math.abs(N.seam-a.seam)>.08&&(I.hold=!0,i.classList.add("room-jump"),setTimeout(X,500)))}addEventListener("click",W=>{let se=!W.defaultPrevented&&!W.button&&!W.metaKey&&!W.ctrlKey&&!W.shiftKey&&W.target.closest&&W.target.closest('a[href*="#"]');if(!se||se.pathname!==location.pathname||!se.hash)return;let j=se.hash.slice(1);try{j=decodeURIComponent(j)}catch{}k(document.getElementById(j))});for(let W of["wheel","touchstart","keydown"])addEventListener(W,()=>{I.on&&performance.now()-I.t0>60&&O()},{passive:!0});{let W=document.createElement("style");W.textContent="main .col,main .split,main .turn{transition:opacity .28s ease}.room-jump main .col,.room-jump main .split,.room-jump main .turn{opacity:0;transition-duration:.09s}",document.head.append(W)}function V(W){a.fx=r.fx.y,a.fy=r.fy.y,a.zoom=r.zoom.y,a.free=kn(r.free.y),a.pos=r.pos.y,a.seam=kn(r.seam.y+r.lean.y*a.free+h.y,a.free>.01||Math.abs(h.y)>.001?.04:0,a.free>.01||Math.abs(h.y)>.001?.96:1),a.scene!==W.scene.name&&(a.scene=W.scene.name,i.dataset.scene=W.scene.name),a.light=W.scene.light}function Z(){let W=c();for(let se of["seam","fx","fy","zoom","free","pos"])hd(r[se],W[se]);return hd(r.lean,0),l.off=0,h.y=h.v=0,g=null,a.energy=0,V(W),i.dataset.scene=a.scene,a}let G={seam:.04,fx:.03,fy:.03,zoom:.035,free:.08,pos:.12,lean:.06},H=1/60;function ne(W){H+=(Math.min(W,.12)-H)*.08;let se=kn(H*60,1,5);if(I.on&&(Math.abs(scrollY-I.y)<3||performance.now()-I.t0>1600)){let de=Math.abs(scrollY-I.y)<3;I.on=!1,de&&ue.onArrive&&ue.onArrive(c(I.y).scene)}let j=Math.min(W,Math.max(.05,H)),N=I.on?c(I.y):c(),xe={},Q=I.on||I.hold?2:1;I.on&&(N.pos=kn(scrollY,0,n)/t),a.target=N;for(let de in G)xe[de]=r[de].y;us(r.seam,N.seam,15*Q,j),us(r.fx,N.fx,14*Q,j),us(r.fy,N.fy,14*Q,j),us(r.zoom,N.zoom,14*Q,j),us(r.free,N.free,9*Q,j),us(r.pos,N.pos,10,j),r.free.y<.02&&!l.drag&&(l.off=0),l.drag&&(l.off=kn(l.s0+(l.x*L()-l.x0)/L(),.05,.95)-r.seam.y);let le=l.drag?l.off:l.off+(l.has&&!l.down?.16*(l.x-.5)*(1-Math.min(Math.abs(l.off)*2,.7)):0);us(r.lean,le,l.drag?34:4.5,j);for(let de in G){let ze=r[de],Me=G[de]*se*(l.drag&&de==="lean"?3:1),we=ze.y-xe[de];Math.abs(we)>Me&&(ze.y=xe[de]+Math.sign(we)*Me,ze.v=Math.sign(we)*Math.min(Math.abs(ze.v),Me*60))}let fe=Math.min(Math.abs(r.pos.v)/2.2,1);return a.energy+=(fe-a.energy)*(1-Math.exp(-j*(fe>a.energy?9:2.4))),I.hold&&Math.abs(r.fx.y-N.fx)<.035&&Math.abs(r.seam.y-N.seam)<.06&&X(),_(j),b(j),V(N),a.dragging=l.drag||h.drag,a.moving=l.drag||h.drag||Math.abs(h.v)>4e-4||Math.abs(h.y-h.push)>6e-4||Math.abs(r.lean.v)>4e-4||["seam","fx","zoom","pos"].some(de=>Math.abs(r[de].v)>6e-4||Math.abs(r[de].y-N[de])>6e-4),a}i.classList.add("room-arriving");{let W=()=>setTimeout(()=>{i.classList.remove("room-arriving")},500);document.readyState==="complete"?W():addEventListener("load",W,{once:!0})}let ue={out:a,step:ne,snap:Z,measure:o,scenes:e,hand:l,thumb:h,onArrive:null,set onPass(W){T=W},push(W){h.push=kn(W,-.3,.3)}};return o(),S(),Z(),ue}var Pv=[[-5.72,5.5,1.8],[-4.89,4.99,1.8],[-4.33,4.74,1.8],[-3.86,4.57,1.8],[-3.39,4.5,1.8],[-3,4.53,1.8],[-2.67,4.67,1.8],[-2.44,4.84,1.8],[-2.22,5.06,1.8],[-2.05,5.23,1.8],[-1.82,5.31,1.8],[-1.45,5.35,1.8],[-1.02,5.39,1.8],[-.56,5.41,1.8],[.19,5.41,1.8],[.63,5.41,1.8],[1.2,5.36,1.8],[1.78,5.28,1.8],[2.18,5.18,1.8],[2.49,5.13,1.8],[2.92,5.1,1.8],[3.59,5.08,1.8],[4.77,5.07,1.8],[5.51,5.1,1.8],[5.96,5.13,1.8],[6.27,5.38,1.8],[6.62,5.66,1.8],[6.8,5.83,1.8]],xn=96,Zs=520,pd=5.2,_n=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),$i=i=>(i=_n(i),i*i*(3-2*i));function md(i,{camera:e,px:t,kick:n=()=>{},surface:s=()=>null,tall:r=!1,big:a=1,lamps:o=1}){let c=new gn;c.name="cross";let l=i.uWave.value,d=i.uRing.value,h=0,u=0,v=0,p=0,_=-9,m=-9,g=[],x={cold:0,hot:0},C=(A,P)=>{x[A]=Math.max(x[A],P)},E={t0:-99,p:new U,hot:!1},T={cold:0,hot:0},M={cold:0,hot:0,bloom:new rt(.5,.5,0,0),heat:new rt(.5,.5,0,0),seam:.5,arrivals:0},f=new U,b=new U;M.answer=new tt,M.answerT=new tt(9,9);let L={x:-9,y:-9},S={x:-9,y:-9},I={x:1,y:1},X=(A,P=1)=>{M.answer[A]<.3&&h-L[A]>.55&&(S[A]=h),I[A]=h-L[A]<.55?Math.max(I[A],P):P,L[A]=h},O=(A,P=1)=>g.push([h+.09,()=>X(A,P)]),k=A=>r?.52+(A-.8)*.75:A,V=(A,P)=>{f.set(A*2-1,1-P*2,.5).unproject(e),b.copy(f).sub(e.position).normalize()},Z=(A,P)=>{V(A,k(Math.max(P,.8)));let Y=b.y<-.02?-e.position.y/b.y:9;return new U().copy(e.position).addScaledVector(b,Math.min(Y,13)).setY(0)},G=(A,P)=>{V(A,P);let Y=(e.position.z-1.2)/Math.max(-b.z,.05);return new U().copy(e.position).addScaledVector(b,Y)},H=A=>(f.copy(A).project(e),[f.x*.5+.5,.5-f.y*.5]),ne=(A,P=Math.random())=>A?_n(M.seam+.09+.2*P,.1,.95):_n(M.seam-.09-.2*P,.05,.9),ue=(A,P,Y=h)=>d[v++%d.length].set(A.x,A.z,Y,P),W=new On,se=new Float32Array(Zs*4),j=new Float32Array(Zs*4),N=new Float32Array(Zs*4);for(let A=0;A<Zs;A++)N[A*4]=-99;W.setAttribute("position",new Ot(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3)),W.setIndex([0,1,2,2,1,3]),W.instanceCount=Zs,W.setAttribute("aFrom",new jt(se,4)),W.setAttribute("aTo",new jt(j,4)),W.setAttribute("aT",new jt(N,4));for(let A of["aFrom","aTo","aT"])W.attributes[A].setUsage(pi);let xe=new Ut(W,new Dt({uniforms:i,transparent:!0,depthWrite:!1,blending:Rn,side:sn,vertexShader:`${Yt} attribute vec4 aFrom, aTo, aT; varying vec3 vC; varying vec2 vQ; varying float vL;
      vec3 at(float f){ vec3 p = mix(aFrom.xyz, aTo.xyz, f); p.y += ${(pd/2).toFixed(2)}*aT.y*aT.y*f*(1.0 - f); return p; }
      void main(){ float age = uTime - aT.x, k = age/aT.y, after = max(age - aT.y, 0.0), wet = aT.w; float on = step(0.0, age)*(1.0 - smoothstep(0.0, mix(0.03, 0.9, wet), after));
        float f = clamp(k, 0.0, 1.0), landed = step(1.0, k)*wet; vec3 p = at(f), q = at(max(f - 0.045/aT.y, 0.0)); if(landed > 0.5){ p.y = 0.03; q = p; }
        float cool = mix(aFrom.w, aTo.w, f);
        vec3 c0 = mix(vec3(1.0, 0.84, 0.58), vec3(1.0, 0.36, 0.06), smoothstep(0.0, 0.4, cool));
        c0 = mix(c0, vec3(0.7, 0.18, 0.95), smoothstep(0.45, 0.68, cool)); c0 = mix(c0, uPalA*1.2 + vec3(0.02, 0.09, 0.12), smoothstep(0.68, 0.92, cool));
        float fl = 0.75 + 0.5*hash11(floor(uTime*24.0) + aT.z*991.0);                               // it gutters as it burns
        vC = c0*on*fl*mix(11.0, 8.0, cool)*(0.45 + 0.55*aT.z);
        vec4 a = projectionMatrix*viewMatrix*vec4(q, 1.0), b = projectionMatrix*viewMatrix*vec4(p, 1.0); float asp = uRes.x/uRes.y;
        vec2 d = (b.xy/b.w - a.xy/a.w)*vec2(asp, 1.0); float l = length(d); d = l > 1e-4 ? d/l : vec2(1.0, 0.0);
        float wd = max(projectionMatrix[1][1]*mix(0.02 + 0.03*aT.z*aT.z, 0.11, landed)*${a.toFixed(1)}/max(b.w, 0.5), ${(2.6*a).toFixed(1)}/uRes.y);
        vec4 c = mix(a, b, position.x); vec2 off = vec2(-d.y, d.x)*position.y*wd + d*(position.x*2.0 - 1.0)*wd; off.y *= mix(1.0, 0.35, landed);
        c.xy += off/vec2(asp, 1.0)*c.w; vL = landed; vQ = vec2(position.x*2.0 - 1.0, position.y); gl_Position = on <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : c; }`,fragmentShader:"varying vec3 vC; varying vec2 vQ; varying float vL; void main(){ if(vL > 0.5){ float q = dot(vQ, vQ); gl_FragColor = vec4(vC*0.7*exp(-q*5.0)*max(1.0 - q, 0.0), 1.0); return; } float r = 1.0 - abs(vQ.y), e = smoothstep(-1.0, 0.7, vQ.x)*smoothstep(1.0, 0.8, vQ.x); gl_FragColor = vec4(vC*(pow(r, 5.0) + 0.16*r*r)*e, 1.0); }"}));xe.frustumCulled=!1,xe.renderOrder=12,c.add(xe);let Q=(A,P)=>A+(P-A)*Math.random(),le=(A,P)=>A+(P-A)*Math.random()*Math.random();function fe(A,P,Y,$,q,oe,Re,J=h){let Se=p++%Zs;se.set([A.x,A.y,A.z,$],Se*4),j.set([P.x,P.y,P.z,q],Se*4),N.set([J,Y,oe,Re?1:0],Se*4);for(let _e of["aFrom","aTo","aT"])W.attributes[_e].needsUpdate=!0;return Re&&oe>.45&&ue(P,.45+.75*oe,J+Y),J+Y}let de=(A,P,Y)=>{let $=Math.random()*6.283,q=P*(.3+.7*Math.random());return new U(A.x+Math.cos($)*q,Y,A.z+Math.sin($)*q*.7)};function ze(A,P,Y,$,q,oe,Re){let J=A,Se=Q(.34,.6);for(let _e=0;_e<q;_e++){let Te=_e===q-1,st=de(J,.2+1.1*Se,Te&&oe?0:J.y-.05),Pt=Re?Math.min(Y+.28,1):Math.min(Y+.1,.45);P=fe(J,st,Se,Y,Pt,$,Te&&oe,P),J=st,Y=Pt,$*=.72,Se*=.55}}let Me=(A,P,Y)=>{for(let $=0;$<P;$++){let q=Math.sqrt(8*Y*Q(.15,1)/pd),oe=de(A,.4+.5*q,0),Re=le(.25,1),J=fe(A,oe,q,.05,.38,Re,!1,h+Q(0,.16));Math.random()<.6&&ze(oe,J,.38,Re*.7,2,!1,!1)}},we={r:2.36,y:2.95,tilt:1.25},Ve={r:1.5,y:3.4},Ee=A=>{let P=A?Q(1.9,3.3):Q(-.2,1.3);return new U(Math.cos(P)*we.r,we.y-Math.sin(P)*we.tilt,Math.sin(P)*we.r*.92)},He=A=>{V(_n(A,.03,.97),k(Q(.8,.9)));let P=b.y<-.02?(.28-e.position.y)/b.y:9;return new U().copy(e.position).addScaledVector(b,Math.min(P,13))};function ke(A,P,Y){if(h-_<(Y?.45:.8))return!1;_=h;let $=Z(A,P);l[u++%l.length].set($.x,$.z,h,1),C("cold",.6),n(!1,Y?.9:.5),O("y",Y?1:.4),Y&&R(!1,A);let q=ne(!0),oe=Z(q,.84),Re=_n($.distanceTo(oe)/14,.2,.34);return g.push([h+Re,()=>{let[J,Se]=H(oe);if(M.heat.set(J,Se-.12,Y?1:.5,0),C("hot",Y?1:.5),Me(oe,Y?34:9,Y?1.7:1.1),M.arrivals++,Y)for(let _e=0;_e<16;_e++){let Te=Q(-.9,1),st=new U(Math.cos(Te)*Ve.r,Ve.y+Math.sin(Te)*Ve.r,.35),Pt=Q(.35,.95);fe(st,de(st,.3+.9*Pt,Math.max(st.y-Q(.5,2.4),.1)).setX(st.x+Q(.1,1.5)),Pt,0,.42,le(.2,.85),!1,h+.1*(Te+.9)+Q(0,.05))}}]),!0}function ft(A,P,Y){if(h-m<(Y?.45:.8))return!1;m=h;let $=G(A,P),q=Y?64:24;C("hot",.7),n(!0,Y?.9:.6),O("x",Y?1:.5),Y&&R(!0,A);for(let Re=0;Re<q*.6;Re++){let J=Q(.35,1.05),Se=de($,.5+1.5*J,Math.max($.y-Q(.4,2.6),.1));fe($,Se,J,0,.42,le(.2,.9),!1,h+Q(0,.05))}let oe=9;for(let Re=0;Re<q;Re++){let J=h+Q(0,.09),Se=le(.25,1),_e=Math.random();if(_e<.55){let Te=Q(.75,1.6),st=fe($,Z(ne(!1),Q(.8,.97)),Te,.02,1,Se,!0,J);oe=Math.min(oe,st)}else if(_e<.8){let Te=Ee(Math.random()<.7),st=fe($,Te,Q(.45,1),.02,.45,Se,!1,J);ze(Te,st,.45,Se*.85,Math.random()<.5?1:2,!0,!0)}else{let Te=He(ne(!1)),st=fe($,Te,Q(.9,1.5),.02,.62,Se,!1,J);ze(Te,st,.62,Se*.8,3,!1,!0)}}return g.push([Math.min(oe,h+.35),()=>{C("cold",.7),M.arrivals++}]),!0}let qe=-9,Je=-9,Qe=-9;function pt(A,P,Y){if(h-qe<.45)return!1;qe=h;let $=A>M.seam;if(C($?"hot":"cold",.45),n($,.45),Y){let q=G(A,P);for(let oe=0;oe<12;oe++){let Re=Q(.2,.46),J=de(q,.5+1.6*Re,q.y+($?Q(-.9,.3):Q(-.6,.35)));fe(q,J,Re,$?.03:.78,$?.42:1,Q(.6,1),!1,h+Q(0,.025))}}if(V(A,P),b.y<-.05){let q=-e.position.y/b.y;q<14&&(f.copy(e.position).addScaledVector(b,q),l[u++%l.length].set(f.x,f.z,h,.55))}return!0}function gt(A,P=.6){if(h-Je<.42)return!1;if(Je=h,C(A?"hot":"cold",.75*P),X(A?"y":"x",.75*P),n(A,.5*P),A)Me(Z(ne(!0),.84),Math.round(9*P),1.1);else{let Y=Z(ne(!1),.86);l[u++%l.length].set(Y.x,Y.z,h,.7*P)}return!0}function Et(A,P,Y){let $=A?"hot":"cold";if(x[$]=Math.max(x[$],.95*P),!!Y&&(X(A?"y":"x",.35+.65*P),h-Qe>(A?.34:1.25)))if(Qe=h,n(A,.35+.4*P),A)Me(Ee(!1),3+Math.round(4*P),.9);else{let q=Z(ne(!1),.85);ue(q,.5+.5*P)}}function z(){let A=Ee(!1),P=Z(ne(!1,.55),.85),Y=2.1,$=fe(A,P,Y,.04,1,1,!0);for(let q=1;q<5;q++)fe(A,P,Y,.04,1,1-.17*q,!1,h+.045*q);for(let q=0;q<2;q++)fe(A,de(P,.7,0),Y*Q(.78,.94),.1,1,Q(.3,.5),!0,h+Q(.05,.3));C("hot",.35),g.push([$,()=>{C("cold",.6),X("x",.5),n(!1,.5)}])}let lt=new pr(Pv.map(A=>new U().fromArray(A)),!1,"centripetal"),mt=Array.from({length:121},(A,P)=>lt.getPoint(P/120)),St=[0,1].map(()=>{let A=new tn,P=new Float32Array(xn*2*3),Y=new Float32Array(xn*2*2),$=[];for(let Re=0;Re<xn;Re++)if(Y.set([Re/(xn-1),-1,Re/(xn-1),1],Re*4),Re<xn-1){let J=Re*2;$.push(J,J+1,J+2,J+1,J+3,J+2)}A.setAttribute("position",new Ot(P,3)),A.setAttribute("aS",new Ot(Y,2)),A.setIndex($),A.attributes.position.setUsage(pi);let q={...i,uHead:{value:0},uDir:{value:1},uK:{value:0},uLen:{value:1},uJoin:{value:.4}},oe=new Ut(A,new Dt({uniforms:q,transparent:!0,depthTest:!1,depthWrite:!1,blending:Rn,side:sn,vertexShader:"attribute vec2 aS; varying vec2 vS; void main(){ vS = aS; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${Yt} uniform float uHead, uDir, uK, uLen, uJoin; varying vec2 vS;
        void main(){ float place = mix(0.3, 1.0, smoothstep(uJoin - 0.12, uJoin + 0.03, vS.x)); float w = worldUv(gl_FragCoord.xy/uRes), b = (uHead - vS.x)*uDir*uLen;      // b: how far behind the head, in window widths
          float tail = b > 0.0 ? exp(-b*7.0) : exp(-b*b*9000.0), head = exp(-b*b*2600.0), x = vS.y;
          vec3 c = uPalA*(1.0 - w) + uHotColM*w + vec3(0.55, 0.08, 0.75)*4.0*w*(1.0 - w)*0.5;
          float line = exp(-x*x*260.0), glow = pow(max(1.0 - abs(x), 0.0), 3.0);
          float ends = smoothstep(0.0, 0.015, vS.x)*smoothstep(1.0, 0.985, vS.x);
          gl_FragColor = vec4((c*line*(4.0*tail + 0.14) + mix(c, vec3(1.0), 0.6)*line*head*7.0 + c*glow*(head*3.0 + tail*0.3))*uK*ends*place, 1.0); }`}));return oe.frustumCulled=!1,oe.renderOrder=13,oe.visible=!1,c.add(oe),{m:oe,u:q,pos:P,on:!1,t0:0,T:1,pts:null,key:"",back:!1,head:new U}}),Fe=A=>document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:A}));function Oe(A,P,Y){(P>1.5||Y>1.5)&&(P/=innerWidth,Y/=innerHeight),P=_n(Number(P)||0,.01,.99),Y=_n(Number(Y)||0,.02,.98);let $=/build|hot|right|metal/.test(A)?!0:/think|cold|left|piano/.test(A)?!1:P>M.seam,q=$+":"+P.toFixed(2)+":"+Y.toFixed(2);if(St.some(_e=>_e.on&&_e.key===q&&h-_e.t0<_e.T*2))return!1;let oe=St.find(_e=>!_e.on)||St.reduce((_e,Te)=>_e.t0<Te.t0?_e:Te),Re=P*innerWidth,J=Y*innerHeight,Se=[...document.querySelectorAll(".pair__v")].find(_e=>{let Te=_e.getBoundingClientRect();return Re>=Te.left-2&&Re<=Te.right+2&&J>=Te.top-2&&J<=Te.bottom+2})||null;return Object.assign(oe,{on:!0,wire:!1,t0:h,key:q,back:!1,fromHot:$,x:P,y:Y,el:Se,col:Se&&Se.closest(".col"),i0:-1}),nt(oe),oe.T=_n(.35+oe.len*.85,.55,1.3),C($?"hot":"cold",.3),!0}let Xe=mt.map(()=>[0,0]);function nt(A){let P=[A.x,A.y],Y=null,$=innerWidth,q=innerHeight;if(A.el&&A.el.isConnected){let at=A.el.getBoundingClientRect(),Tt=(A.col||A.el).getBoundingClientRect(),Nt=at.left-Tt.left<=Tt.right-at.right,Xt=(at.bottom-(A.el.closest(".pair--note")?5.5:8.5))/q,Ln=26,ai=at.right;if(A.col)for(let Kn of A.col.querySelectorAll(".note__t, .sample, .pair__v")){let $n=Kn.getBoundingClientRect();$n.top<at.bottom&&$n.bottom>0&&(ai=Math.max(ai,$n.right))}let Zn=A.fromHot&&Tt.left>$*.3?!0:!A.fromHot&&Tt.right<$*.7?!1:Nt;P=[(Zn?at.right:at.left)/$,Xt],Y=[Zn?Math.max(Tt.left-Ln,5)/$:Math.min(ai+Ln,$-5)/$,Xt]}else Y=[_n(P[0]+(A.fromHot?-.04:.04),.01,.99),P[1]];mt.forEach((at,Tt)=>{let Nt=H(at);Xe[Tt][0]=Nt[0],Xe[Tt][1]=Nt[1]});let oe=at=>{let Tt=0,Nt=9;for(let Xt=0;Xt<121;Xt++){let Ln=Math.abs(Xe[Xt][0]-at);Ln<Nt&&(Nt=Ln,Tt=Xt)}return Tt};if(A.i0<0){let at=A.fromHot?-1:1;A.i0=oe(_n(Y[0]+at*.07,.05,.95)),A.i1=oe(ne(!A.fromHot,.7))}let Re=12,J=30,Se=xn-Re-J,_e=A.pts||(A.pts=Array.from({length:xn},()=>[0,0])),Te=Xe[A.i0],st=A.i1>A.i0?1:-1,Pt=Xe[_n(A.i0+4*st,0,120)],Rt=Math.hypot(Pt[0]-Te[0],Pt[1]-Te[1])||1,Wt=.45*Math.abs(Y[1]-Te[1]),Qt=Math.sign(Y[0]-P[0])||(A.fromHot?-1:1),rn=[Y[0]+Qt*.03,Y[1]],en=[Te[0]-(Pt[0]-Te[0])/Rt*.035,Te[1]-(Pt[1]-Te[1])/Rt*.035+Wt*.5];for(let at=0;at<Re;at++){let Tt=at/Re;_e[at][0]=P[0]+(Y[0]-P[0])*Tt,_e[at][1]=P[1]+(Y[1]-P[1])*Tt}for(let at=0;at<J;at++){let Tt=at/J,Nt=1-Tt;for(let Xt=0;Xt<2;Xt++)_e[Re+at][Xt]=Y[Xt]*Nt*Nt*Nt+rn[Xt]*3*Nt*Nt*Tt+en[Xt]*3*Nt*Tt*Tt+Te[Xt]*Tt*Tt*Tt}for(let at=0;at<Se;at++){let Tt=A.i0+(A.i1-A.i0)*at/(Se-1),Nt=Math.min(Math.floor(Tt),119),Xt=Tt-Nt;_e[Re+J+at][0]=Xe[Nt][0]+(Xe[Nt+1][0]-Xe[Nt][0])*Xt,_e[Re+J+at][1]=Xe[Nt][1]+(Xe[Nt+1][1]-Xe[Nt][1])*Xt}let yn=A.S||(A.S=new Float32Array(xn));yn[0]=0;for(let at=1;at<xn;at++)yn[at]=yn[at-1]+Math.hypot(_e[at][0]-_e[at-1][0],(_e[at][1]-_e[at-1][1])/e.aspect);A.len=Math.max(yn[xn-1],.05);for(let at=0;at<xn;at++)yn[at]/=A.len;A.join=yn[Re+J],A.exit=yn[Re]}function R(A,P){let Y=St.find(Re=>!Re.on)||St.find(Re=>Re.wire)||null;if(!Y)return!1;let $=0,q=9;for(let Re=0;Re<121;Re+=2){let J=H(mt[Re]),Se=Math.abs(J[0]-P);Se<q&&(q=Se,$=Re)}let oe=H(mt[$]);return Object.assign(Y,{on:!0,wire:!0,t0:h,key:"w"+h,back:!1,fromHot:A,x:_n(oe[0],.01,.99),y:_n(oe[1],.02,.98),el:null,col:null,i0:-1}),nt(Y),Y.T=_n(.12+Y.len*.4,.2,.3),!0}function y(A){let P=ne(A,.5),Y=Z(P,.86);C(A?"hot":"cold",.75),l[u++%l.length].set(Y.x,Y.z,h,.7),ue(Y,.8,h+.12);let $=0,q=9;for(let J=0;J<121;J+=2){let Se=Math.abs(H(mt[J])[0]-P);Se<q&&(q=Se,$=J)}let[oe,Re]=H(mt[$]);return E.t0=h,E.hot=A,E.p.copy(mt[$]),M.bloom.x=oe,M.bloom.y=Re,O(A?"y":"x"),!0}let K={play:[.405,.5,-1.9,3.5,1.5],risk:[.41,.33,-2.5,4.75,1.9],making:[.375,.66,-2.5,1.7,2],people:[.595,.5,1.9,3.5,1.5],selling:[.59,.33,2.4,5.1,1.9],hosting:[.625,.66,2.5,1.7,2]},ye=Object.keys(K);Object.assign(K,{arena:K.play,slit:K.risk,frame:K.making,hall:K.people,stair:K.selling,steps:K.hosting});let ae={on:!1,k:0,until:0,name:null,hot:!1,p:new U(0,3.4,1.6),to:new U(0,3.4,1.6),c:new U};function Ie(A,P,Y=.7,$=!1){if(A==null||A===!1||A==="")return ae.on=!1,ae.name=null,!1;let q=String(typeof A=="object"&&A.dataset?A.dataset.skill||A.dataset.place||A.id||A.textContent:A).trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)[0]||"";if(/^\d+$/.test(q)&&(q=ye[(Number(q)+ye.length*9)%ye.length]),!K[q]){let _e=0;for(let Te of q)_e=(_e*31+Te.charCodeAt(0))%997;q=ye[_e%ye.length]}if(q===ae.name&&ae.on)return ae.until=$?1/0:h+6,!1;let oe=K[q],Re=oe[0]>.5,J=/build|hot|right|metal/.test(P||"")?!0:/think|cold|left|piano/.test(P||"")?!1:Re,Se=J===Re?oe[0]:1-oe[0];return s(Se,oe[1],ae.to)||ae.to.set(J===Re?oe[2]:-oe[2],oe[3],oe[4]),ae.k<.03&&ae.p.copy(ae.to),Object.assign(ae,{on:!0,name:q,hot:J,until:$?1/0:h+6}),Y>0&&gt(J,Y),!0}let Pe=-99,me=()=>h-Pe<8?!1:(Pe=h,!0);function ve(A){n(A.fromHot,.8),O(A.fromHot?"x":"y");let[P,Y]=A.pts[xn-1];if(A.back=!0,M.arrivals++,E.t0=h,E.hot=!A.fromHot,E.p.lerpVectors(mt[Math.floor(A.i1)],mt[Math.floor(A.i1)],0),M.bloom.x=P,M.bloom.y=Y,C(A.fromHot?"cold":"hot",1),A.fromHot){let $=Z(_n(P,.04,.96),.84);l[u++%l.length].set($.x,$.z,h,.8);for(let q=0;q<12;q++)fe(E.p,Z(_n(P+Q(-.07,.07),.02,.98),Q(.8,.95)),Q(.75,1.3),.7,1,le(.2,.8),!0,h+Q(0,.25))}else{M.heat.set(P,Y+.06,1,0);for(let $=0;$<20;$++){let q=Q(.5,1.2);fe(E.p,de(E.p,.3+.7*q,Math.max(E.p.y-Q(1.2,3),0)),q,.05,.42,le(.2,.9),!1,h+Q(0,.25))}}Fe({from:A.fromHot?"build":"think",to:A.fromHot?"think":"build",x:P,y:Y})}let Ce=null,Ne=null,D=new U,he=(A,P)=>`rgba(${[A.x,A.y,A.z].map(Y=>Math.round(255*Math.pow(_n(Y),.4545))).join(",")},${P.toFixed(3)})`;function Ae(A){if(!A.length){Ce&&Ce.style.display!=="none"&&(Ne.clearRect(0,0,Ce.width,Ce.height),Ce.style.display="none");return}Ce||(Ce=document.createElement("canvas"),Ce.setAttribute("aria-hidden","true"),Ce.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;mix-blend-mode:screen",document.body.append(Ce),Ne=Ce.getContext("2d"));let P=innerWidth,Y=innerHeight;(Ce.width!==P||Ce.height!==Y)&&(Ce.width=P,Ce.height=Y),Ce.style.display="block",Ne.clearRect(0,0,P,Y),Ne.lineCap="round";for(let{r:$,f:q,fade:oe,back:Re}of A){let J=$.fromHot?i.uHotColM.value:D.copy(i.uPalA.value).multiplyScalar(.7).addScalar(.22),Se=$.exit+($.join-$.exit)*.7;for(let _e=0;_e<xn-1&&$.S[_e]<Se;_e++){let Te=$.S[_e],st=(q-Te)*(Re?-1:1)*$.len,Pt=(st>0?Math.exp(-st*9):Math.exp(-st*st*9e3))*(1-$i((Te-$.exit)/(Se-$.exit)))*oe;if(Pt<.02)continue;let Rt=$.pts[_e],Wt=$.pts[_e+1],Qt=Math.exp(-st*st*1500);for(let[rn,en]of[[8,.08],[2,.7]])Ne.strokeStyle=he(J,en*Pt),Ne.lineWidth=rn,Ne.beginPath(),Ne.moveTo(Rt[0]*P,Rt[1]*Y),Ne.lineTo(Wt[0]*P,Wt[1]*Y),Ne.stroke();Qt>.3&&(Ne.strokeStyle=`rgba(255,255,255,${(.6*Qt*Pt).toFixed(3)})`,Ne.lineWidth=2,Ne.beginPath(),Ne.moveTo(Rt[0]*P,Rt[1]*Y),Ne.lineTo(Wt[0]*P,Wt[1]*Y),Ne.stroke())}}}let be=i.uLamp.value,F=i.uLampC.value;function ee(A,P,Y,$,q){A<h-1&&(L.x=L.y=S.x=S.y=-9,g.length=0,_=m=-9),h=A,M.seam=Y;for(let J=g.length-1;J>=0;J--)g[J][0]<=h&&g.splice(J,1)[0][1]();let oe=h-Pe<5.2&&h>=Pe?.34*Math.pow(Math.sin(Math.PI*(h-Pe)/5.2),2):0;for(let J of["cold","hot"])T[J]+=(x[J]-T[J])*(1-Math.exp(-P*(x[J]>T[J]?7:3))),x[J]*=Math.exp(-P*1.5),M[J]=T[J]+oe;M.heat.z*=Math.exp(-P*1.5),M.breath=oe,ae.on&&h>ae.until&&(ae.on=!1,ae.name=null),ae.on&&C(ae.hot?"hot":"cold",.22),ae.k+=((ae.on?1:0)-ae.k)*(1-Math.exp(-P/(ae.on?.16:.3))),ae.k<.002&&(ae.k=0),ae.p.lerp(ae.to,1-Math.exp(-P*7)),M.look=ae.k,M.lookX=ae.p.x;for(let J of["x","y"]){let Se=h-L[J]<.55?I[J]:0;M.answer[J]+=(Se-M.answer[J])*(1-Math.exp(-P*(Se>M.answer[J]?11:2.2))),M.answer[J]<.002&&(M.answer[J]=0),M.answerT[J]=Math.min(h-S[J],9)}let Re=[];St.forEach((J,Se)=>{if(J.m.visible=J.on,be[Se+1].w=0,!J.on)return;let _e=(h-J.t0)/J.T;_e>=1&&!J.back&&(J.wire?J.back=!0:ve(J));let Te=J.wire?_e<1?.04+.96*_e:1:_e<1?$i(.06+.94*_e):1-$i((_e-1)/1.15),st=J.wire?_e<1?.8:.8*(1-$i((_e-1)/1.2)):_e<1?1:.7*(1-$i((_e-1.8)/.4));if(_e>2.2){J.on=!1,J.wire=!1,J.m.visible=!1;return}nt(J),!J.wire&&Te<J.join+.2&&Re.push({r:J,f:Te,fade:st,back:_e>=1}),J.u.uHead.value=Te,J.u.uDir.value=_e<1||J.wire?1:-1,J.u.uK.value=st,J.u.uLen.value=J.len,J.u.uJoin.value=J.join;let Pt=20*t()/$,Rt=J.pts,Wt=J.m.geometry.attributes.aS;for(let en=0;en<xn;en++){let yn=Rt[Math.max(en-1,0)],at=Rt[Math.min(en+1,xn-1)],Tt=(at[0]-yn[0])*e.aspect,Nt=yn[1]-at[1],Xt=Math.hypot(Tt,Nt)||1,Ln=-Nt/Xt/e.aspect*Pt*2,ai=Tt/Xt*Pt*2,Zn=Rt[en][0]*2-1,Kn=1-Rt[en][1]*2;J.pos.set([Zn-Ln,Kn-ai,0,Zn+Ln,Kn+ai,0],en*6),Wt.array[en*4]=Wt.array[en*4+2]=J.S[en]}J.m.geometry.attributes.position.needsUpdate=!0,Wt.needsUpdate=!0;let Qt=0;for(;Qt<xn-2&&J.S[Qt+1]<Te;)Qt++;J.head.copy(G(Rt[Qt][0],Rt[Qt][1]));let rn=$i((Rt[Qt][0]-Y)/.3+.5);be[Se+1].set(J.head.x,J.head.y,J.head.z+.6,40*o*st*$i((Te-J.exit)/Math.max(J.join-J.exit,.01))),F[Se+1].copy(i.uPalA.value).lerp(i.uHotColM.value,rn)});{let J=h-E.t0,Se=J>0&&J<4?(1-Math.exp(-J*5))*Math.exp(-J*1.25)*1.5:0;M.bloom.z=Se,M.bloom.w=E.hot?1:0;let _e=55*o*Se,Te=90*o*ae.k*(.9+.1*Math.sin(h*1.3)),st=_e+Te>1e-4?Te/(_e+Te):0,Pt=$i((H(ae.p)[0]-Y)/.3+.5);ae.c.copy(i.uPalA.value).multiplyScalar(.6).addScalar(.3).lerp(D.copy(i.uHotColM.value).multiplyScalar(.5).add(f.set(.55,.26,.1)),Pt),f.set(E.p.x,E.p.y-.3,E.p.z+.9).lerp(ae.p,st),be[5].set(f.x,f.y,f.z,_e+Te),F[5].copy(E.hot?i.uHotColM.value:i.uPalA.value).lerp(ae.c,st)}Ae(Re)}return{group:c,state:M,touch:ke,strike:ft,link:Oe,echo:y,show:Ie,breathe:me,feel:pt,cue:gt,hold:Et,drift:z,update:ee,get busy(){return g.length>0||ae.k>.01||M.answer.x+M.answer.y>.01||St.some(A=>A.on)||M.cold>.02||M.hot>.02||M.heat.z>.02||M.bloom.z>.02}}}var gd="builderguy.lit",vd=1600,xd=.3,Iv=`
uniform vec4 uEn, uEnO; uniform mat4 uEnInv; uniform vec2 uEnRes;      // uEn: seconds since the touch (or -1), scroll 0..1, settled, the room's time
void main(){
  enMain();
  if(uEn.z > 0.5) return;
  vec4 q = uEnInv*vec4(vec3(gl_FragCoord.xy/uEnRes, EN_Z)*2.0 - 1.0, 1.0); vec3 P = q.xyz/q.w;
  float d = distance(P, uEnO.xyz), at = 0.95*pow(clamp(d/20.0, 0.0, 1.0), 0.85);      // when the light gets here: ring .1, metal .2, water .35, walls .9
  float s = clamp((uEn.y*1.5 - at)/0.55, 0.0, 1.0), k = s*s*(3.0 - 2.0*s), crest = 0.0;
  if(uEn.x >= 0.0){ float a = uEn.x - at;
    if(a > 0.0){ float f = 1.0 - exp(-5.2*a)*cos(8.6*a);                                 // over by a sixth, then home
      f *= 1.0 - 0.6*exp(-pow((a - 0.12)/0.035, 2.0))*exp(-d*0.3);                      // it catches, gutters once, holds
      k = max(k, f); }
    crest = exp(-pow(a/(a > 0.0 ? 0.10 : 0.035), 2.0))*(1.0 - smoothstep(0.9, 1.3, uEn.x)); }
  vec3 c = gl_FragColor.rgb; float l = max(c.r, max(c.g, c.b));
  float breath = 0.62 + 0.38*sin(uEn.w*0.9 + P.x*2.3 + P.y*3.1)*sin(uEn.w*0.53 - P.y*1.7 + P.z*2.0);
  vec3 dark = c*(EN_LO + EN_HI*smoothstep(EN_T, EN_T*5.0, l)*breath) + c*vec3(1.0, 0.34, 0.10)*EN_EMBER*breath*clamp((c.r - c.b)/max(l, 1e-4), 0.0, 1.0);
  gl_FragColor.rgb = max(mix(dark, c, k) + c*crest*EN_CREST, 0.0);
}`,Lv="uniform vec4 uEn, uEnO; varying vec2 vQ; void main(){ vQ = position.xy*7.0; vec4 c = viewMatrix*vec4(uEnO.xyz, 1.0); c.xy += vQ; gl_Position = uEn.x < 0.0 || uEn.x > 0.9 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix*c; }",Dv=`uniform vec4 uEn; uniform vec3 uTint; varying vec2 vQ;
void main(){ float r = length(vQ), t = uEn.x, R = 20.0*pow(t/0.95, 1.1765), w = 0.10 + 0.22*R, q = (r - R)/w;
  float gutter = 1.0 - 0.6*exp(-pow((t - 0.13)/0.035, 2.0)), flash = smoothstep(0.0, 0.016, t)*exp(-t*6.5)*gutter;
  vec3 c = uTint*(flash*(0.9*exp(-r*r*1.1) + 0.05/(0.02 + r*r)*exp(-r*0.9)) + 0.16*exp(-q*q)*exp(-t*5.5)) + vec3(1.0)*flash*2.2*exp(-r*r*55.0);
  gl_FragColor = vec4(c*(1.0 - smoothstep(5.0, 7.0, r)), 1.0); }`,Nv={ring:[.035,.42,.5,.9,.3],room:[.055,.05,.2,1.6,0],strings:[.07,.2,.4,1.6,0],dust:[.45,0,1,.3,0]},Fr=i=>Number(i).toFixed(4);function _d(i,e={}){let t={uEn:{value:new rt(-1,0,0,0)},uEnO:{value:new rt(0,3.4,0,0)},uEnInv:{value:new At},uEnRes:{value:new tt(1,1)}},n={lit:!1,t:-1,s:0},s=null,r=null,a=null,o=0,c=0,l=()=>{i.dataset.lit="1";try{sessionStorage.setItem(gd,"1")}catch{}},d=()=>{t.uEn.value.z=1,a&&(a.removeFromParent(),a.geometry.dispose(),a.material.dispose(),a=null)},h=()=>scrollY>innerHeight*xd,u=!1;try{u=!!sessionStorage.getItem(gd)}catch{}e.lit===!0||e.lit!==!1&&(u||i.dataset.lit==="1"||h())?(n.lit=!0,i.dataset.lit="1",d()):i.dataset.lit="0";function v(S){let I=document.getElementById("light");if(!(!I||document.activeElement!==I)){if(S==="key"){let X=I.closest("section")?.querySelector("h1, h2");if(X){X.hasAttribute("tabindex")||(X.tabIndex=-1),X.style.outline="none",X.focus({preventScroll:!0});return}}I.blur()}}let p=new U,_=new U,m=new En,g=new Ti;function x(S,I,X){if(n.lit)return;if(n.lit=!0,l(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:vd,by:X}})),v(X),!s){d();return}let{camera:O,core:k,sim:V,shared:Z}=s,G=k.uniforms.uOrigin.value,H=t.uEnO.value;H.set(G.x,G.y-1.2,G.z,0),S!==void 0&&(p.set(S/innerWidth*2-1,1-I/innerHeight*2,.5).unproject(O),g.origin.copy(O.position),g.direction.copy(p).sub(O.position).normalize(),g.intersectPlane(m.setFromNormalAndCoplanarPoint(O.getWorldDirection(_),G),p)&&(p.sub(G),p.length()>5.5&&p.setLength(5.5),H.set(G.x+p.x,Math.max(G.y+p.y,.2),G.z+p.z,0)));let ne=V.imp[V.impNext];V.impNext=(V.impNext+1)%V.imp.length,p.set(G.x-H.x,G.y-H.y,G.z-H.z),p.length()<.2&&p.set(0,1,0),ne.pos.copy(G).addScaledVector(p.normalize(),-1.35),ne.vel.copy(p).multiplyScalar(.55),ne.t0=V.t+.1,ne.amp=1,V.rate=Math.max(V.rate,V.base+1.5);{let W=Z.uCoreScr.value.x,se=Math.min(Math.max(((S===void 0?W*innerWidth:S)/innerWidth-s.seam())*5+.5,0),1),j=Z.uPalA.value,N=Z.uHotColM.value,xe=3.2*se*(1-se),Q=r.value.set(j.x+(N.x-j.x)*se,j.y+(N.y-j.y)*se,j.z+(N.z-j.z)*se);Q.lerp(p.set(.95,.8,.72).multiplyScalar(Math.max(Q.x,Q.y,Q.z)),xe)}let ue=Z.uWave.value;ue[ue.length-1].set(H.x,H.z,Z.uTime.value+.34,.9),c=s.post.comp.uBloom.value,n.t=0,o=performance.now(),s.wake(vd+900)}let C=/^(Shift|Control|Alt|Meta|CapsLock|Escape|Fn|Dead)$/;function E(S){if(n.lit)return M();if(S.type==="keydown"){if(C.test(S.key)||S.metaKey||S.ctrlKey||S.altKey)return;let O=document.activeElement,k=O&&O!==document.body&&O.getBoundingClientRect(),V=k&&k.width&&k.bottom>0&&k.top<innerHeight;return x(V?k.left+k.width/2:void 0,V?k.top+k.height/2:void 0,"key"),M()}if(S.button||S.type==="pointerdown"!=(S.pointerType==="mouse")&&S.type!=="click")return;let I=S.clientX,X=S.clientY;if(S.type==="click"&&!S.detail&&S.target.getBoundingClientRect){let O=S.target.getBoundingClientRect();I=O.left+O.width/2,X=O.top+O.height/2}x(I,X,S.type==="click"&&!S.detail?"key":"press"),M()}let T=["pointerdown","pointerup","click","keydown"],M=()=>{for(let S of T)document.removeEventListener(S,E,!0);removeEventListener("scroll",f)};function f(){!n.lit&&!s&&h()&&(x(void 0,void 0,"scroll"),M())}if(!n.lit){for(let S of T)document.addEventListener(S,E,{capture:!0,passive:!0});addEventListener("scroll",f,{passive:!0})}function b(S){s=S;let I=new tt;for(let[X,O]of S.kinds)X.traverse(k=>{let V=k.material;if(!V||!V.isShaderMaterial||V.userData.entry||!/void\s+main\s*\(/.test(V.fragmentShader))return;let[Z,G,H,ne,ue]=Nv[O],W=/gl_FragDepth/.test(V.fragmentShader)?"gl_FragDepth":"gl_FragCoord.z";V.userData.entry=!0,V.uniforms={...V.uniforms,...t},V.fragmentShader=V.fragmentShader.replace(/void\s+main\s*\(/,"void enMain(")+Iv.replace(/EN_LO/g,Fr(Z)).replace(/EN_HI/g,Fr(G)).replace(/EN_CREST/g,Fr(ne)).replace(/EN_EMBER/g,Fr(ue)).replace(/EN_T/g,Fr(H)).replace(/EN_Z/g,W),V.needsUpdate=!0;let se=k.onBeforeRender;k.onBeforeRender=function(j,N,xe,...Q){if(t.uEn.value.z<.5){let le=j.getRenderTarget();le?t.uEnRes.value.set(le.width,le.height):t.uEnRes.value.copy(j.getDrawingBufferSize(I)),t.uEnInv.value.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse).invert(),V.uniformsNeedUpdate=!0}se.call(this,j,N,xe,...Q)}});if(!n.lit){r={value:new U(1,1,1)};let X=new Ut(new Ri(2,2),new Dt({uniforms:{uEn:t.uEn,uEnO:t.uEnO,uTint:r},vertexShader:Lv,fragmentShader:Dv,transparent:!0,depthTest:!1,depthWrite:!1,blending:Rn}));X.frustumCulled=!1,X.renderOrder=50,S.scene.add(X),a=X}h()&&(n.lit=!0,l(),d(),M())}function L(S){let I=t.uEn.value;if(I.z>.5||!s)return;let X=performance.now(),O=S||Math.min((X-o)/1e3,.05);o=X,I.w=s.shared.uTime.value;let k=Math.min(Math.max(scrollY/(innerHeight*xd),0),1);k>n.s&&(n.s=S?Math.min(n.s+(k-n.s)*(1-Math.exp(-O*9))+.002,k):k),n.t>=0&&(n.t+=O,s.post.comp.uBloom.value=c*(1+1.3*Math.exp(-Math.pow((n.t-.3)/.16,2)))),I.x=n.t,I.y=n.s,n.s>=.999&&!n.lit&&(n.lit=!0,l(),M(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:0,by:"scroll"}})),v("scroll")),(n.t>2.3||n.s>=.999&&n.t<0)&&(n.t>=0&&(s.post.comp.uBloom.value=c),d())}return{enter:b,frame:L,light:x,get lit(){return n.lit},state:()=>({lit:n.lit,t:+n.t.toFixed(3),s:+n.s.toFixed(3),settled:t.uEn.value.z>.5})}}async function yd(i){let e=new Uint8Array(i),t=new DataView(i),n=8,s=0,r=0,a=0,o=0,c=[];for(;n<e.length;){let _=t.getUint32(n),m=String.fromCharCode(e[n+4],e[n+5],e[n+6],e[n+7]);if(m==="IHDR"){if(s=t.getUint32(n+8),r=t.getUint32(n+12),a=e[n+16],o=e[n+17],e[n+20])throw new Error("interlaced png")}else if(m==="IDAT")c.push(e.subarray(n+8,n+8+_));else if(m==="IEND")break;n+=12+_}if(o!==0||a!==16&&a!==8)throw new Error("png16: expected greyscale 8 or 16 bit, got type "+o+" depth "+a);let l=new Uint8Array(await new Response(new Blob(c).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),d=a/8,h=s*d,u=new Uint16Array(s*r),v=new Uint8Array(h),p=new Uint8Array(h);for(let _=0,m=0;_<r;_++){let g=l[m++];for(let x=0;x<h;x++){let C=x>=d?v[x-d]:0,E=p[x],T=x>=d?p[x-d]:0,M=l[m++],f=0;if(g===1)f=C;else if(g===2)f=E;else if(g===3)f=C+E>>1;else if(g===4){let b=Math.abs(E-T),L=Math.abs(C-T),S=Math.abs(C+E-2*T);f=b<=L&&b<=S?C:L<=S?E:T}v[x]=M+f&255}if(a===16)for(let x=0;x<s;x++)u[_*s+x]=v[2*x]<<8|v[2*x+1];else for(let x=0;x<s;x++)u[_*s+x]=v[x]*257;p.set(v)}return{width:s,height:r,data:u}}var Fv=6,Uv=new os,Or=typeof createImageBitmap=="function",Ov=Or?(async()=>{try{let i=Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAACCAAAAAC86un7AAAADElEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC"),r=>r.charCodeAt(0)),e=await createImageBitmap(new Blob([i],{type:"image/png"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=document.createElement("canvas");t.width=1,t.height=2;let n=t.getContext("2d");n.drawImage(e,0,0),e.close();let s=n.getImageData(0,0,1,2).data;return s[0]<90&&s[4]>160}catch{return!1}})():Promise.resolve(!1),$s=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(e.status+" "+i);return e};async function Ks(i,{nearest:e=!1,mips:t=!1}={}){let n=null;if(Or&&!await Ov&&(Or=!1),Or){let s=await(await $s(i)).blob();try{n=new vn(await createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})),n.flipY=!1,n.needsUpdate=!0;let r=n.image;n.onUpdate=()=>{r.close(),n.onUpdate=null}}catch{Or=!1,n=null}}return n||(n=await Uv.loadAsync(i),n.flipY=!0),n.colorSpace=cn,n.generateMipmaps=t,n.minFilter=t?Bn:e?Bt:Vt,n.magFilter=e?Bt:Vt,n.wrapS=n.wrapT=Vn,n}var Bv=()=>new Promise(i=>setTimeout(i,0));async function Md(i,e,t,n){let s=new Uint16Array(i*e),r=n.near,a=n.far,o=/recip/i.test(n.encoding||""),c=1/a,l=1/r-1/a;for(let h=0;h<e;h++){let u=(e-1-h)*i,v=h*i;for(let p=0;p<i;p++){let _=t(u+p)/65535,m=o?1/(c+_*l):r+_*(a-r);s[v+p]=xr.toHalfFloat(m)}h%60===59&&await Bv()}let d=new Ai(s,i,e,Ws,fn);return d.generateMipmaps=!0,d.minFilter=Bn,d.magFilter=Vt,d.needsUpdate=!0,d.colorSpace=cn,d}var Ur=null;function zv(i,e,t){let n=e.image.width,s=e.image.height,r=new nn(n,s,{format:Ws,type:fn,depthBuffer:!1,generateMipmaps:!0,minFilter:Bn,magFilter:Vt});if(r.texture.colorSpace=cn,!Ur){let u=new tn;u.setAttribute("position",new Ot(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),Ur=new Ut(u,new Dt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uA:{value:0},uB:{value:1},uRecip:{value:1}},vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; uniform float uA, uB, uRecip; void main(){ vec2 c = floor(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rg*255.0 + 0.5); float v = uA + uB*(c.x*256.0 + c.y)/65535.0; gl_FragColor = vec4(uRecip > 0.5 ? 1.0/v : v, 0.0, 0.0, 1.0); }"})),Ur.frustumCulled=!1}let a=Ur.material.uniforms,o=/recip/i.test(t.encoding||""),c=i.getRenderTarget();a.t.value=e,a.uRecip.value=o?1:0,a.uA.value=o?1/t.far:t.near,a.uB.value=o?1/t.near-1/t.far:t.far-t.near,i.setRenderTarget(r);let l=i.getContext(),d=l.checkFramebufferStatus(l.FRAMEBUFFER)===l.FRAMEBUFFER_COMPLETE;if(d&&i.render(Ur,new Ci),i.setRenderTarget(c),a.t.value=null,e.dispose(),!d)return r.dispose(),null;let h=r.texture;return h.addEventListener("dispose",()=>r.dispose()),h}async function kv(i,e,t){if(t&&e.packing==="rg8"){let s=await Ks(i,{nearest:!0}),r=s.image&&s.image.width>0?zv(t,s,e):null;if(r)return r}if(e.packing==="rg8"||/\.webp$/i.test(i)){let s=await createImageBitmap(await(await $s(i)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),r=document.createElement("canvas");r.width=s.width,r.height=s.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0);let o=a.getImageData(0,0,s.width,s.height).data;return Md(s.width,s.height,c=>o[c*4]<<8|o[c*4+1],e)}let n=await yd(await(await $s(i)).arrayBuffer());return Md(n.width,n.height,s=>n.data[s],e)}async function Sd(i,e,t,{small:n=!1,keepMirror:s=!1,lean:r=!1,large:a=!1,renderer:o=null}={}){let c=e.files||{},l=f=>!!c[f],d=f=>i+t+((n||r&&/_(light\d|alpha|masks)$/.test(f))&&c[f].half||a&&c[f].large||c[f].file),h=e.lightGroups&&e.lightGroups.order||[],u=Math.min(Math.ceil(h.length/3),Fv),v=(f,b)=>Promise.all(Array.from({length:u},(L,S)=>l(`${f}_light${S+1}`)?Ks(d(`${f}_light${S+1}`),{mips:b}):null)),p=e.depth||{near:3,far:80},_=async f=>{let[b,L,S,I,X,O,k]=await Promise.all([v(f),l(f+"_depth")?kv(d(f+"_depth"),p,o):null,l(f+"_normal")&&!(n&&c[f+"_normal"].late)?Ks(d(f+"_normal")):null,l(f+"_tint")&&!(n&&c[f+"_tint"].late)?Ks(d(f+"_tint")):null,l(f+"_masks")?Ks(d(f+"_masks")):null,l(f+"_alpha")?Ks(d(f+"_alpha")):null,null]),V=/^(switch|blade)_?(\d)$/.exec(f);return{name:f,light:b,depth:L,normal:S,tint:I,masks:X,alpha:O,wet:k,rect:V&&e.layers&&e.layers.blade&&e.layers.blade.rect_uv?e.layers.blade.rect_uv:null,wetInMasks:!!(e.masks&&e.masks.A&&/wet/i.test(e.masks.A)),position:V?Number(V[2]):-1}},m=Object.keys(c).filter(f=>/_light1$/.test(f)&&!(n&&c[f].late)).map(f=>f.replace(/_light1$/,"")).filter(f=>f!=="mirror"),g=e.layers&&Array.isArray(e.layers.order)?e.layers.order:null,x=f=>g&&g.includes(f)?g.indexOf(f):/^far/.test(f)?10:/^mid/.test(f)?20:f==="base"?30:/^(switch|blade)_?\d/.test(f)?40:/^(fg|fore)/.test(f)?60:50;m.sort((f,b)=>x(f)-x(b));let[C,E]=await Promise.all([Promise.all(m.map(_)),!s&&l("mirror_light1")?v("mirror",!0):null]),T=C[0]&&C[0].light[0]&&C[0].light[0].image,M=[...C.flatMap(f=>[...f.light,f.depth,f.normal,f.tint,f.masks,f.alpha,f.wet]),...E||[]].filter(Boolean);return{layers:C,mirror:E,textures:M,images:u,size:T?[T.width,T.height]:e.size}}async function wd(i,{phone:e=!1,lean:t=!1,large:n=!1,renderer:s=null}={}){let r=null;if(e){let v=i.replace(/\/$/,"_phone/");r=await $s(v+"plates.json").then(p=>p.json()).catch(()=>null),r&&(i=v)}r||(r=await(await $s(i+"plates.json")).json(),e&&r.phone&&(i+=typeof r.phone=="string"?r.phone:"phone/",r=await(await $s(i+"plates.json")).json()));let a=r.mixes||await fetch(i+"mixes.json").then(v=>v.ok?v.json():null).catch(()=>null),o=r.lightGroups&&r.lightGroups.order||[],c=o.map(v=>(r.lightGroups.scale||{})[v]??1),l=typeof r.half=="string"?r.half:r.half&&r.half.dir,d=Object.values(r.files||{}).some(v=>v.half),h=await Sd(i,r,l||"",{small:d,renderer:s}),u=r.camera;return{json:r,mixes:a,groups:o,scale:c,...h,firstBytes:Object.values(r.files||{}).reduce((v,p)=>v+(d?p.halfBytes||p.bytes||0:p.bytes||0),0),full:l||d?()=>Sd(i,r,"",{keepMirror:!(r.files.mirror_light1&&r.files.mirror_light1.half!==r.files.mirror_light1.file),lean:t,large:n,renderer:s}):null,camera:{position:u.position,target:u.target,up:u.up||[0,1,0],vfov:u.vfovDeg,vfovInner:u.vfovNoOverscanDeg||u.vfovDeg,aspect:u.aspect||r.size[0]/r.size[1]},depth:r.depth||{near:3,far:80},bytes:Object.values(r.files||{}).reduce((v,p)=>v+(p.bytes||0),0)}}var hs=18,Hv=`
  ${Yt}
  uniform sampler2D tL0, tL1, tL2, tL3;
  #if NIMG > 4
  uniform sampler2D tL4, tL5;
  #endif
  uniform vec3 uColS[${hs}], uColB[${hs}], uColI[${hs}];      // the three master frames: still, between, in play
  uniform float uScale[${hs}], uImages, uExposure, uOld;
  uniform mat4 uPlateVP, uLiveVP, uLiveVPInv;
  uniform vec3 uPlatePos, uPlateFwd;
  float dither(vec2 p){ return (fract(52.9829189*fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5)/255.0; }
  // square-root encoded light, three groups to an image; a little dither keeps the darks from banding
  float gLod = 0.0;
  // Three master frames of ONE room, not two halves. Where the page stands between them is a slow slope across the picture: the left leans
  // to the still frame, the right to the one in play, and every light keeps its own true place and falloff.
  vec3 gWt; float gRaw;
  uniform float uStand;      // where the page stands: 0 still .. 1 in play, a little beyond at either end
  void frameWeights(vec2 fu, float thin){ float d = 0.5 - fu.x; if(d < 0.0) d *= mix(1.0, mix(0.34, 1.0, thin), smoothstep(0.55, 0.95, 1.0 - uStand));      // in the still frame the warm side is an edge on the cables, not a lit wall
    float e = clamp(1.0 - uStand + d*0.34 + 2.1*d*d*d + (vnoise2(vec2(fu.y*1.8 + 3.0, uTime*0.05)) - 0.5)*0.08, 0.0, 1.0);
    float s = smoothstep(0.5, 0.96, e), i = 1.0 - smoothstep(0.04, 0.5, e); gWt = vec3(s, 1.0 - s - i, i); }
  vec3 mixOf(int k){ return uColS[k]*gWt.x + uColB[k]*gWt.y + uColI[k]*gWt.z; }
  vec3 lit(vec3 t, int k){ t *= t*vec3(uScale[k], uScale[k + 1], uScale[k + 2]); return t.r*mixOf(k) + t.g*mixOf(k + 1) + t.b*mixOf(k + 2); }
  vec3 relight(vec2 uv){
    float dz = dither(gl_FragCoord.xy); vec3 t = max(texture2D(tL0, uv).rgb + dz, 0.0), s = lit(t, 0);
    gRaw = dot(t*t*vec3(uScale[0], uScale[1], uScale[2]), vec3(0.6, 0.3, 0.3));                      // the surface under plain white light, for the small lamps
    if(uImages > 1.5) s += lit(max(texture2D(tL1, uv).rgb + dz, 0.0), 3);
    if(uImages > 2.5) s += lit(max(texture2D(tL2, uv).rgb + dz, 0.0), 6);
    if(uImages > 3.5) s += lit(max(texture2D(tL3, uv).rgb + dz, 0.0), 9);
    #if NIMG > 4
    s += lit(max(texture2D(tL4, uv).rgb + dz, 0.0), 12); s += lit(max(texture2D(tL5, uv).rgb + dz, 0.0), 15);
    #endif
    return s;
  }
  vec2 plateUv(vec3 p){ vec4 c = uPlateVP*vec4(p, 1.0); return c.xy/c.w*0.5 + 0.5; }
  uniform vec4 uRing[10]; uniform vec4 uWave[4]; uniform vec4 uLamp[6]; uniform vec3 uLampC[6]; uniform vec4 uReflCore; uniform vec2 uCoreScr;
  // the crest of a ripple crossing the pool
  uniform float uBusy;
  float crest(vec2 p){ float g = 0.0; if(uBusy < 0.5) return g; for(int i = 0; i < 4; i++){ float age = uTime - uWave[i].z; if(age > 0.0 && age < 4.0){ float q = length(p - uWave[i].xy) - age*4.8; g += (exp(-q*q*9.0) + 0.4*exp(-(q + 0.75)*(q + 0.75)*14.0))*exp(-age*0.45)*uWave[i].w; } } return g; }
`,Vv=`  float gW, gRough;
  // THE POOL, with the ripples of the master frames (render_masters.py water_mat): long across, short towards the lens, a finer set on
  // top. A ripple smaller than a pixel is not drawn, it is counted: gRough is the slope that is lost, and blurs what the water mirrors.
  vec2 gr(vec2 i){ float a = 6.2832*hash12(i); return vec2(cos(a), sin(a)); }
  float gnoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*f*(f*(f*6.0 - 15.0) + 10.0);
    return mix(mix(dot(gr(i), f), dot(gr(i + vec2(1, 0)), f - vec2(1, 0)), u.x), mix(dot(gr(i + vec2(0, 1)), f - vec2(0, 1)), dot(gr(i + vec2(1, 1)), f - vec2(1, 1)), u.x), u.y); }
  float oct(vec2 p, vec2 q, float turn, float a, float fp, float t){ float k = 1.0 - smoothstep(0.35, 1.1, q.y*fp); gRough += a*q.y*(1.0 - k); if(k <= 0.0) return 0.0;
    float c = cos(turn), s = sin(turn); return gnoise(mat2(c, s, -s, c)*p*q + vec2(t*0.35, t))*a*k; }
  float height(vec2 p, float fp){
    float t = uTime, h = 0.0, m = mix(0.85, 1.1, gW)*uRipple; gRough = 0.0;
    p.x += 0.35*gnoise(p*0.45 + 11.0);
    h += oct(p, vec2(1.3, 4.2), 0.22, 0.110*m, fp, t*0.42);
    h += oct(p, vec2(3.6, 7.6), -0.38, 0.060*m, fp, -t*0.6);
    h += oct(p, vec2(8.5, 14.0), 0.5, 0.036*m, fp, t*0.95);
    h += oct(p, vec2(19.0, 27.0), -0.6, 0.018*m, fp, -t*1.6);
    h += sin(p.x*7.0)*sin(p.y*9.0)*cos(t*17.0)*(0.0008 + 0.003*uWorld2.y)*gW;                     // the hot side makes it tremble
    float r = length(p); h += sin(r*5.5 - t*2.4)*0.004*exp(-r*0.16);                                 // rings walking out from under the core
    float rp = length(p - uPtr.xz); h += sin(rp*9.0 - t*5.0)*0.010*exp(-rp*0.7)*uPtr.w;              // the hand's wake
    if(uBusy < 0.5) return h;      // nothing is running over the pool just now
    for(int i = 0; i < 10; i++){ float age = t - uRing[i].z; if(age > 0.0 && age < 4.5){ float q = length(p - uRing[i].xy) - age*1.15; h += sin(q*15.0)*0.016*exp(-q*q*8.0)*exp(-age*0.75)*uRing[i].w; } }
    for(int i = 0; i < 4; i++){ float age = t - uWave[i].z; if(age > 0.0 && age < 4.0){ float q = length(p - uWave[i].xy) - age*4.8; h += sin(q*8.0)*0.034*exp(-q*q*2.6)*exp(-age*0.6)*uWave[i].w; } }
    return h;
  }
  vec3 mirrorAt(sampler2D img, vec2 uv, vec2 gx, vec2 gy, int k, float dz){ vec3 t = max(textureGrad(img, uv, gx, gy).rgb + dz, 0.0); if(uOld < 0.5) t = min(t, sqrt(vec3(uLampCap)/max(vec3(uScale[k], uScale[k + 1], uScale[k + 2]), 0.001))); return lit(t, k); }      // read over the whole patch a pixel sees
`,Gv="varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",Wv=`
  ${Hv}
  uniform sampler2D tDepth, tNormal, tMasks, tAlpha, tReflL, tTint; uniform mat4 uReflVPL;
  uniform float uHasNormal, uFar, uOpacity, uFade; uniform vec4 uRect;      // uRect: a small layer (the switch blade) lives in this part of the frame
  uniform float uWarpLod, uMirrorTall, uRipple; uniform float uMirrorK, uMirrorD, uLampCap; uniform vec3 uPoolC[3], uPoolH[3]; uniform vec2 uTexel;
  uniform sampler2D tM0, tM1, tM2, tM3;
  #if NIMG > 4
  uniform sampler2D tM4, tM5;
  #endif
  ${Vv}
  // The two low far lamps behind the machine, which the masters' water mirrors. The mirror plate holds them only as the mirrored lens saw
  // them, through one gap; a ripple looks from its own place and past other edges. So they are met here as the lamps they are (places
  // and size from render_masters.py), and the plate's own picture of them is held down in mirrorAt: each is counted once.
  float lampIn(vec3 o, vec3 r, vec3 c, float blur){
    float D = (c.z - o.z)/min(r.z, -0.05); vec3 X = o + r*D; float s = 0.35 + D*blur, sx = 0.3 + D*blur*0.12; vec2 q = abs(X.xy - c.xy) - 2.5;
    float a = (1.0 - smoothstep(-sx, sx, q.x))*(1.0 - smoothstep(-s, s, q.y));
    // what stands in the way: the open rim of the platform, near and far, and its hub (the dark shape in the middle of the pool)
    for(int i = 0; i < 3; i++){ float z = 2.7 - 2.7*float(i); if(o.z < z + 0.1) continue; vec3 m = o + r*((z - o.z)/min(r.z, -0.05)); float e = 0.05 + (o.z - z)*blur*0.5; a *= 1.0 - (1.0 - smoothstep(-e, e, abs(m.y - 1.2) - (i == 1 ? 0.42 : 0.3)))*(1.0 - smoothstep(-0.1, 0.1, abs(m.x) - (i == 1 ? 0.75 : 2.9))); }
    vec3 b = o + r*((6.25 - o.z)/min(r.z, -0.05)); if(o.z > 6.25) a *= 1.0 - (1.0 - smoothstep(0.5, 0.6, abs(b.x)))*(1.0 - smoothstep(0.36, 0.46, abs(b.y - 1.35)));      // and the switch
    return a*0.16/(0.16 + blur*2.2); }
  varying vec2 vN;
  void main(){
    if(uSil > 0.5) discard;
    // the eye's ray through this pixel
    vec4 hn = uLiveVPInv*vec4(vN, -1.0, 1.0), hf = uLiveVPInv*vec4(vN, 1.0, 1.0);
    vec3 ro = hn.xyz/hn.w, rd = normalize(hf.xyz/hf.w - ro);
    // walk it to the surface the plate holds there: the plate's own depth, re-read where the ray lands
    float t = 12.0; vec2 uv = vec2(0.5); vec3 p = ro;
    // The drift: the ray is walked to the layer's SOFT depth (a small, blurred copy), so the whole layer shifts as one
    // sheet with true perspective in the large and nothing tears or doubles at a cable or an edge.
    for(int i = 0; i < 3; i++){
      p = ro + rd*t; uv = plateUv(p);
      float zs = textureLod(tDepth, clamp(uv, 0.001, 0.999), uWarpLod).r, zp = max(dot(p - uPlatePos, uPlateFwd), 0.05);
      t *= zs/zp;
    }
    p = ro + rd*t; uv = plateUv(p);
    // what stands there, at its true depth (the nearer surface carried one texel outwards): for the live matter to pass behind or in front
    { vec2 uc = clamp(uv, 0.001, 0.999);
      float zt = min(textureLod(tDepth, uc, 0.0).r, min(min(textureLod(tDepth, uc + vec2(uTexel.x, 0.0), 0.0).r, textureLod(tDepth, uc - vec2(uTexel.x, 0.0), 0.0).r), min(textureLod(tDepth, uc + vec2(0.0, uTexel.y), 0.0).r, textureLod(tDepth, uc - vec2(0.0, uTexel.y), 0.0).r)));
      float zp = max(dot(p - uPlatePos, uPlateFwd), 0.05); t *= zt/zp; p = ro + rd*t; }
    float under = smoothstep(0.02, 0.27, uv.y); under = mix(1.0, under*under, uFade);      // the tall plate's water runs out into black below
    vec2 eb = min(uv, 1.0 - uv); float edge = smoothstep(-0.004, 0.006, min(eb.x, eb.y));      // the lens never reaches the edge (main.js setLens); this is the belt to those braces
    uv = clamp(uv, 0.001, 0.999);
    vec2 uvD = uv;                                           // where the depth, masks and wetness of the frame are read
    if(uRect.z > 0.0){ uv = (uv - uRect.xy)/(uRect.zw - uRect.xy); if(uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) discard; }
    float a = uOpacity;
    #ifdef ALPHA
    a *= texture2D(tAlpha, uv).r;
    #endif
    vec3 mk = vec3(0.0);      // water, wet ground, its roughness
    #ifdef GROUND
    mk = texture2D(tMasks, uvD).rgb;
    #endif
    if(a < 0.01) discard;         // nothing of this layer here, or live water (only when a mirror plate exists; otherwise the water is in the plate)
    vec2 fu = gl_FragCoord.xy/uRes; float w = worldUv(fu); frameWeights(fu, smoothstep(14.5, 12.5, dot(p - uPlatePos, uPlateFwd))*smoothstep(3.0, 3.6, p.y));
    vec3 col = relight(uv);
    #ifdef GROUND
    { float c = smoothstep(0.06, 0.4, 1.0 - texture2D(tTint, uv).g); col = mix(col, (dot(col, vec3(0.5)) + col*0.3)*vec3(1.5, 0.15, 0.08), c); }      // the lights are white: the red cables get their own colour back here
    #endif
    // the hand and the running pulses are lamps: they light the metal they pass
    // (with the plate's own normals: what faces the lamp takes it, what turns away does not)
    vec3 n = vec3(0.0);
    #ifdef GROUND
    if(uHasNormal > 0.5) n = normalize(texture2D(tNormal, uv).rgb*2.0 - 1.0);
    #endif
    float zs = textureLod(tDepth, uvD, uWarpLod).r, zp = dot(p - uPlatePos, uPlateFwd);
    // THE COLD SIDE'S DARK. Behind the ring there is nothing to see: what stands beyond the cage goes to near black, deepest in and round the
    // ring, so its discs and the edges of cage, hoop and strings stand against real dark
    if(uOld > 0.5){ float beyond = smoothstep(14.4, 16.6, zp)*(1.0 - w)*(uRect.z > 0.0 ? 0.0 : 1.0), rr = 1.0 - smoothstep(0.2, 0.42, length((uvD - vec2(0.5, 0.47))*vec2(1.6, 1.0))); col *= mix(1.0, mix(0.4, 0.05, rr), beyond);
      // one tint for everything is a filter, not a light: bright metal goes to silver, shadows to blue-black, the hue stays where the light falls
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722)), m = max(col.r, max(col.g, col.b)); vec3 silver = vec3(0.86, 0.95, 1.12)*m*0.62;
      float cool = step(col.r, col.b*0.95)*(1.0 - w); col = mix(col, silver, cool*0.62*smoothstep(0.10, 0.75, m)); col = mix(col, l*vec3(0.5, 0.85, 2.1), cool*0.5*(1.0 - smoothstep(0.0, 0.05, m))); }
    for(int i = 0; i < 6; i++) if(uLamp[i].w > 0.001){ vec3 q = uLamp[i].xyz - p; float d2 = dot(q, q), f = uHasNormal > 0.5 ? 0.25 + 1.5*max(dot(n, q)*inversesqrt(max(d2, 1e-4)), 0.0) : 1.0; col += uLampC[i]*(gRaw*uLamp[i].w*f*2.6/(1.0 + d2*0.9)); }
    // wet ground and puddles: darker, and they mirror what is live above them (the path-traced light is already in the plate)
    #ifdef GROUND
    if(t < uFar*0.95){ vec2 wr = mk.gb; float wetv = wr.x*(1.0 - mk.r)*(1.0 - smoothstep(0.25, 0.6, p.y)); vec3 V = normalize(ro - p); float F = 0.03 + 0.97*pow(1.0 - max(V.y, 0.0), 5.0); vec4 rc = uReflVPL*vec4(p.x, 0.0, p.z, 1.0); vec3 live = texture2D(tReflL, clamp(rc.xy/rc.w*0.5 + 0.5, 0.001, 0.999)).rgb; vec3 Lc = uCorePos - p; vec3 Hh = normalize(normalize(Lc) + V); float glint = pow(max(Hh.y, 0.0), mix(400.0, 40.0, wr.y))*wetv; col = col*mix(1.0, 0.85, wetv) + live*wetv*F*0.8 + mix(uCoreCol, uCoreColM, w)*glint*1.2/(1.0 + dot(Lc, Lc)*0.03); }
    #endif
    if(p.y < 0.9 && t < uFar*0.9){ float cr = crest(p.xz)*(1.0 - smoothstep(0.2, 0.9, p.y)); if(uHasNormal > 0.5) cr *= 0.3 + 1.4*max(dot(n, normalize(vec3(-p.x*0.3, 0.7, 1.0))), 0.0); col += gRaw*cr*5.0*(uPalA*(1.0 - w) + uHotColM*w); }      // the stones take the ripple's light as it comes ashore
    // light dies with distance: the far walls and the top of the drum sink, the ring stays the peak
    if(uOld > 0.5){ col *= mix(1.0, 0.42, smoothstep(13.5, 24.0, zs))*mix(1.0, 0.5, smoothstep(0.62, 1.02, uvD.y))*mix(1.0, 0.72, smoothstep(0.3, 0.55, abs(uvD.x - 0.5))); }
    col *= uExposure*edge;
    #ifdef GROUND
    // LIVE WATER, in the same pass and through the same mask as the ground round it. The ripple turns the eye's ray, the turned ray is
    // followed out into the room, and the path-traced mirror is read where it goes: ripples facing us read higher things, which is
    // what draws a light out into broken upright streaks.
    vec3 pw = ro + rd*(rd.y < -0.01 ? -ro.y/rd.y : 1.0); float fp = max(length(dFdx(pw.xz)), length(dFdy(pw.xz)));
    gW = w; vec2 sl = vec2(0.0), mu = vec2(0.5);
    bool wetPx = mk.r > 0.002 && rd.y < -0.01;
    if(wetPx){ float e = clamp(fp*0.6, 0.012, 0.12), h0 = height(pw.xz, fp); sl = vec2(height(pw.xz + vec2(e, 0.0), fp) - h0, height(pw.xz + vec2(0.0, e), fp) - h0)/e; }
    vec3 Nw = normalize(vec3(-sl.x, 1.0, -sl.y)), Rw = reflect(rd, Nw); Rw.y = max(Rw.y, 0.02);
    { vec3 X = pw + Rw*uMirrorD; mu = plateUv(vec3(X.x, -X.y, X.z)); if(uMirrorTall > 1.5) mu.y = 0.5 + mu.y*0.5; mu = clamp(mu, 0.001, 0.999); }
    vec2 mgx = dFdx(mu), mgy = dFdy(mu); { float lm = max(length(mgx), length(mgy)); float cut = min(1.0, (0.008 + 0.03*min(gRough, 1.0))/max(lm, 1e-5)); mgx *= cut; mgy *= cut; }
    if(wetPx){
      float dz = dither(gl_FragCoord.xy), Fw = 0.02 + 0.98*pow(1.0 - max(dot(Nw, -rd), 0.0), 5.0), steep = clamp(length(sl)*2.2, 0.0, 1.0), glint = steep*steep;
      // the same two lights, summed the same way: the pool has no line of its own
      vec3 wc = mirrorAt(tM0, mu, mgx, mgy, 0, dz); if(uImages > 1.5) wc += mirrorAt(tM1, mu, mgx, mgy, 3, dz); if(uImages > 2.5) wc += mirrorAt(tM2, mu, mgx, mgy, 6, dz);
      if(uImages > 3.5) wc += mirrorAt(tM3, mu, mgx, mgy, 9, dz);
      #if NIMG > 4
      wc += mirrorAt(tM4, mu, mgx, mgy, 12, dz) + mirrorAt(tM5, mu, mgx, mgy, 15, dz);
      #endif
      wc *= Fw*uExposure*mix(uMirrorK, 2.4, uOld);
      { float bl = gRough*0.45; vec3 pc = uPoolC[0]*gWt.x + uPoolC[1]*gWt.y + uPoolC[2]*gWt.z, ph = uPoolH[0]*gWt.x + uPoolH[1]*gWt.y + uPoolH[2]*gWt.z;
        wc += (pc*lampIn(pw, Rw, vec3(-2.6, 3.6, -15.0), bl) + ph*lampIn(pw, Rw, vec3(1.4, 3.2, -15.0), bl))*Fw*uExposure; }
      // the live ring: its own discs and blades, column by column, hung down into upright streaks. Only the faces of the ripples that lean
      // towards us carry it, so it is broken exactly where the water is
      { float dx = (fu.x - uCoreScr.x + sl.x*0.06)*uReflCore.z; vec3 st = vec3(0.0); for(int j = 0; j < 6; j++) st += texture2D(tReflL, vec2(uReflCore.x + dx, uReflCore.y + (float(j)/2.5 - 1.0)*uReflCore.w)).rgb;
        float face = smoothstep(0.0, 0.3, sl.y + 0.03); wc += softCap(st*mix(0.07, 0.24, uOld)*face*face, 0.5, 1.3)*smoothstep(0.6, 3.0, pw.z); }
      // where something goes in: a thin ring running out, and its light caught only on the faces of the ripples
      if(uBusy > 0.5){ float gl = 0.0; for(int i = 0; i < 10; i++){ float age = uTime - uRing[i].z; if(age > 0.0 && age < 2.5){ float q = length(pw.xz - uRing[i].xy), rq = q - age*1.15, wd = 0.03 + fp; gl += uRing[i].w*(1.5*exp(-rq*rq/(wd*wd))*exp(-age*1.7) + glint*(1.3*exp(-q*q*3.0)*exp(-age*2.6))); } }
        wc += (uPalA*(1.0 - w) + vec3(1.0, 0.3, 0.07)*0.8*w)*min(gl, 1.4)*mix(2.6, 1.0, uOld); }
      wc += (uPalA*(1.0 - w) + mix(uHotColM, vec3(1.0, 0.28, 0.07), 0.7)*w + vec3(0.25, 0.03, 0.4)*w*(1.0 - w))*crest(pw.xz)*(0.05 + 1.2*glint)*mix(2.8, 1.0, uOld);
      col += wc*mk.r;
    }
    #endif
    col *= under;
    vec4 clip = uLiveVP*vec4(p, 1.0);
    gl_FragDepth = clamp(clip.z/clip.w*0.5 + 0.5, 0.0, 0.99999);
    gl_FragColor = vec4(col*a, a);
  }`;function bd(i,e,t){let n=e.camera,s=new ln(n.vfov,n.aspect,.3,200);s.position.fromArray(n.position),s.up.fromArray(n.up),s.lookAt(new U().fromArray(n.target)),s.updateMatrixWorld(!0),s.updateProjectionMatrix();let r=()=>({value:Array.from({length:hs},()=>new U)}),a={...i,uStand:{value:.5},uBusy:{value:0},uFade:{value:n.aspect<.8?1:0},uPoolC:{value:[0,1,2].map(()=>new U)},uPoolH:{value:[0,1,2].map(()=>new U)},uMirrorK:{value:1},uLampCap:{value:Number(new URLSearchParams(location.search).get("cap")||.9)},uMirrorD:{value:9},uColS:r(),uColB:r(),uColI:r(),uOld:{value:parseInt(String(e.json.version||"").replace(/\D+/g,""),10)>=6?0:1},uScale:{value:Array.from({length:hs},(_,m)=>e.scale[m]??0)},uImages:{value:e.images},uExposure:{value:1},uPlateVP:{value:new At().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)},uLiveVP:{value:new At},uLiveVPInv:{value:new At},uPlatePos:{value:s.position.clone()},uPlateFwd:{value:s.getWorldDirection(new U)}},o=new Ai(new Uint8Array([0,0,0,255]),1,1);o.needsUpdate=!0;let c=new Ai(new Uint8Array([255,255,255,255]),1,1);c.needsUpdate=!0;let l=(_,m)=>Object.fromEntries((e.images>4?[0,1,2,3,4,5]:[0,1,2,3]).map(g=>[_+g,{value:m&&m[g]||o}])),d=new tn;d.setAttribute("position",new Ot(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let h=new gn;h.name="plates";let u=(e.layers.find(_=>_.depth)||{}).depth,v=_=>{let m=_.rect?new rt(_.rect[0],1-_.rect[3],_.rect[2],1-_.rect[1]):new rt(0,0,0,0),g=f=>f&&f.image?f.image.height/f.image.width:1,x=!!_.masks,C=e.mirror,E=e.images>4,T={...a,...l("tL",_.light),tDepth:{value:_.depth||u},uRect:{value:m},uOpacity:{value:1},uFar:{value:e.depth.far},uWarpLod:{value:_.alpha&&!_.rect?2.5:5.5},uTexel:{value:new tt(1/e.size[0],1/e.size[1])},uHasNormal:{value:_.normal?1:0},..._.alpha?{tAlpha:{value:_.alpha}}:{},...x?{...l("tM",C),tTint:{value:_.tint||c},tMasks:{value:_.masks},tNormal:{value:_.normal||o},tReflL:{value:t.target.texture},uReflVPL:t.uniforms.uReflVP,uRipple:{value:Number(new URLSearchParams(location.search).get("rip")||.8)},uMirrorTall:{value:C&&C[0]?g(C[0])/g(_.light[0]):1}}:{}},M=new Ut(d,new Dt({uniforms:T,defines:{NIMG:E?6:4,..._.alpha?{ALPHA:1}:{},...x?{GROUND:1}:{}},vertexShader:Gv,fragmentShader:Wv,transparent:!1,depthTest:!0,depthWrite:!0,depthFunc:Ps,blending:qi,blendSrc:ii,blendDst:Li,blendSrcAlpha:ii,blendDstAlpha:Li}));M.frustumCulled=!1,M.renderOrder=_.rect?-15:_.alpha?-10:-20,M.name="plate_"+_.name,M.userData.position=_.position,h.add(M)};e.layers.forEach(v);let p=new At;return{group:h,camera:s,groups:e.groups,common:a,mixes:e.mixes,setSwitch(_){let m=Math.min(Math.max(_,0),1)*4;for(let g of h.children)if(g.userData.position>=0){let x=Math.max(0,1-Math.abs(m-g.userData.position));g.visible=x>.004,g.material.uniforms.uOpacity.value=Math.min(1,x*1.15)}},swap(_){for(let m of _.layers){let g=h.getObjectByName("plate_"+m.name);if(!g){v(m);continue}let x=g.material.uniforms,C=(E,T)=>{let M=x[E].value;x[E].value=T,M&&M!==T&&M!==o&&M!==c&&M!==u&&M.dispose()};m.light.forEach((E,T)=>{E&&C("tL"+T,E)});for(let[E,T]of[["depth","tDepth"],["normal","tNormal"],["masks","tMasks"],["alpha","tAlpha"],["tint","tTint"]])m[E]&&x[T]&&C(T,m[E]);m.normal&&(x.uHasNormal.value=1),_.size&&!m.rect&&x.uTexel.value.set(1/_.size[0],1/_.size[1]),_.mirror&&x.tM0&&_.mirror.forEach((E,T)=>{E&&(x["tM"+T].value=E)})}},fov(_){let m=Math.tan(n.vfovInner*Math.PI/360);return Math.atan(Math.min(m,m*n.aspect/_))*360/Math.PI},update(_,m,g=1){a.uLiveVP.value.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),a.uLiveVPInv.value.copy(p.copy(a.uLiveVP.value).invert()),a.uExposure.value=g;for(let x=0;x<e.groups.length&&x<hs;x++)m(e.groups[x],a.uColS.value[x],a.uColB.value[x],a.uColI.value[x])}}}var zt=(i,e,t,n)=>({c:[i,e,t],k:n}),Ed={ev:1.25,still:{sky:zt(.14,.27,1,.26),strips:zt(.42,.56,1,.34),core:zt(.2,.36,1,.75),mouth:zt(1,.25,.1,.006),lamps:zt(1,.62,.32,.3),lowback:zt(.22,.38,1,.05),accent:zt(.25,.4,1,.3)},between:{sky:zt(.14,.28,1,.24),strips:zt(.55,.58,.95,.24),core:zt(.2,.36,1,.5),burst:zt(1,.3,.07,.9),mouth:zt(1,.2,.2,.09),hot:zt(1,.2,.04,.5),lowback:zt(1,.24,.05,.14),lamps:zt(1,.6,.3,.3),accent:zt(1,.3,.06,.5)},inplay:{sky:zt(.1,.16,.8,.08),strips:zt(1,.62,.4,.14),burst:zt(1,.26,.05,1.7),mouth:zt(1,.14,.03,.45),hot:zt(1,.12,.02,1),lowback:zt(1,.17,.03,.26),blades:zt(1,.3,.06,1),lamps:zt(1,.4,.15,.3),accent:zt(1,.22,.04,.6)}},Xv={still:["still","piano"],between:["between","both","half"],inplay:["inplay","in_play","metal"]},qv=i=>Array.isArray(i)?{c:i[0],k:i[1]}:{c:i.colour||i.color||i.c,k:i.strength??i.k??1};function Td(i,e){if(!(e>=6)||!i)return Ed;let t=i.frames||i,n={ev:i.ev??-.9};for(let[s,r]of Object.entries(Xv)){let a=r.map(o=>t[o]).find(Boolean);a&&(n[s]=Object.fromEntries(Object.entries(a.groups||a).filter(([,o])=>o&&typeof o=="object").map(([o,c])=>[o,qv(c)])))}if(!n.still||!n.inplay)return Ed;if(!n.between){n.between={};for(let s of[n.still,n.inplay])for(let r in s){let a=n.between[r];n.between[r]=a?{c:a.c.map((o,c)=>(o*a.k+s[r].c[c]*s[r].k)/(a.k+s[r].k||1)),k:(a.k+s[r].k)*.6}:{c:s[r].c,k:s[r].k*.75}}}for(let s in n.inplay)n.inplay[s].k*=.78;return n.pool={c:[zt(.25,.4,1,.98),zt(.2,.35,1,1.3),zt(.2,.35,1,.05)],h:[zt(1,.3,.06,.01),zt(1,.3,.06,.88),zt(1,.2,.04,1.15)]},n}var Zt=new URLSearchParams(location.search),Kt=document.documentElement,xi=document.getElementById("hero-canvas"),Ad=i=>document.getElementById(i),In=(i,e)=>Zt.has(i)?Number(Zt.get(i)):e,ri=Zt.has("t"),Br=Zt.has("perf");ri&&Kt.classList.add("hero-shot");Zt.has("clean")&&Kt.classList.add("hero-clean");var Yv="builderguy.world",Hc="builderguy.still",Zv=i=>{try{return localStorage.getItem(i)}catch{return null}},Vc=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},Id={high:{hiDpr:!0,samples:2,maxPx:41e5,shards:13e4,dust:420,refl:.5,reflShards:.4,bloomLevels:5},mid:{samples:4,dprCap:1.5,maxPx:26e5,shards:56e3,dust:300,refl:.5,reflShards:.4,bloomLevels:5},low:{samples:4,dprCap:2,maxPx:16e5,shards:42e3,dust:160,refl:.5,reflShards:.5,bloomLevels:5}};function Kv(){let i=Zt.get("tier");return i&&Id[i]?i:Math.min(innerWidth,innerHeight)<700||matchMedia("(pointer: coarse)").matches?"low":(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"mid":"high"}if(!document.querySelector("style[data-room-arriving]")){let i=document.createElement("style");i.dataset.roomArriving="",i.textContent="html.room-arriving{scroll-behavior:auto!important}",document.head.append(i),document.documentElement.classList.add("room-arriving"),setTimeout(()=>document.documentElement.classList.remove("room-arriving"),2500)}var Rd="builderguy.lost",zc=i=>{try{let[e,t]=(sessionStorage.getItem(Rd)||"0 0").split(" ").map(Number),n=Date.now()-t<6e5?e:0;return i&&sessionStorage.setItem(Rd,n+1+" "+Date.now()),i?n+1:n}catch{return i?9:0}};function $v(){let i=!0,e=0,t=[],n=s=>{e&&t.push(s-e),e=s,i&&requestAnimationFrame(n)};return requestAnimationFrame(n),()=>{i=!1;let s=t.filter(r=>r>4).sort((r,a)=>r-a);return s.length>4?s[s.length>>1]:16.7}}var Bc=[[1,1,10],[.86,1,10],[.74,.85,10],[.9,1,29],[.76,.8,29],[.62,.6,29]],Jv=()=>{try{let i=navigator.connection;return!!(i&&(i.saveData||/2g|3g/.test(i.effectiveType||"")))}catch{return!1}};try{cd(Ad("music-slot"),{base:"./",credit:Ad("music-credit")})}catch{}var Gt=fd(Kt),Cd=_d(Kt,{lit:Zt.has("lit")?Zt.get("lit")!=="0":ri||Br?!0:void 0}),jo=(i,e,t)=>(document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:{from:i,to:i==="build"?"think":"build",x:e,y:t}})),!1);window.room={link:jo,touch:()=>!1,strike:()=>!1,show:()=>!1};var ds={got:new Set,shown:null,at:i=>document.querySelector(".hero__poster."+i)};function Gc(i){let e=i&&ds.at(i),t=()=>{for(let r of document.querySelectorAll(".hero__poster"))r.style.opacity="";ds.shown=i};if(!e)return;if(ds.got.has(i))return t();ds.shown&&(ds.at(ds.shown).style.opacity="1");let n=/url\("?([^")]+)/.exec(getComputedStyle(e).backgroundImage);if(!n)return;let s=new Image;s.onload=()=>{ds.got.add(i),e.style.backgroundImage=`url("${n[1]}")`,Kt.dataset.world===i&&t()},s.src=n[1]}Gc(Kt.dataset.world);addEventListener("online",()=>Gc(Kt.dataset.world));var Pd=-9;function zr(i){let e=1-i,t=i<=.5?"metal":"piano",n=i<.3?"metal":i>.7?"piano":"both";Kt.dataset.world!==n&&(Kt.dataset.world=n,Gc(n),n!=="both"&&Vc(Yv,n)),!(Math.abs(i-Pd)<.0015)&&(Pd=i,Kt.style.setProperty("--w",e.toFixed(3)),Kt.style.setProperty("--seam",i.toFixed(4)),document.dispatchEvent(new CustomEvent("world",{detail:{w:e,seam:i,world:t,moving:!0,held:n==="both"}})))}var Qo,EM=new Promise(i=>{Qo=i}),Yn=!1;function kc(i,e){Yn=!!i,e&&Vc(Hc,i?"1":"0"),i?Kt.dataset.still="1":delete Kt.dataset.still;for(let t of document.querySelectorAll(".still-btn"))t.textContent=i?"Resume motion":"Pause motion";window.dispatchEvent(new CustomEvent("still",{detail:{still:Yn}}))}var Js=!1;function fs(i){if(Js)return;Js=!0,Kt.classList.remove("hero-live"),Kt.classList.add("hero-still"),kc(!0,!1),window.room.link=jo,window.room.show=()=>!1;for(let t of document.querySelectorAll(".still-btn"))i!=="reduced-motion"?t.hidden=!0:t.addEventListener("click",()=>{Vc(Hc,"0"),location.reload()});Kt.dataset.hero=i;let e=()=>zr(Gt.snap().seam);addEventListener("scroll",e,{passive:!0}),addEventListener("resize",e),e(),window.builderguy={state:()=>({still:!0,reason:i,scene:Gt.out.scene}),stage:Gt},Qo(null),window.__ready=!0}function jv(){let i=Zv(Hc),e=matchMedia("(prefers-reduced-motion: reduce)").matches&&!Zt.has("motion");if(zr(Gt.out.seam),e&&i!=="0"||Zt.has("still"))return fs("reduced-motion");i==="1"&&!ri&&!Br&&kc(!0,!1);let t;try{if(!xi||Zt.has("nogl")||!document.createElement("canvas").getContext("webgl2"))throw new Error("no webgl2");if(t=new zo({canvas:xi,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!t.extensions.has("EXT_color_buffer_float")&&!t.extensions.has("EXT_color_buffer_half_float"))throw t.dispose(),new Error("no half floats")}catch{return fs("no-webgl")}if(zc()>2)return t.dispose(),fs("lost");for(let n of document.querySelectorAll(".still-btn"))n.addEventListener("click",()=>{Js||kc(!Yn,!0)});Qv(t).catch(n=>{console.error("[hero]",n),fs("error")})}async function Qv(i){let e=Kv(),t={...Id[e]},n=e==="low",s=n&&zc()>1;s&&Object.assign(t,{samples:2,maxPx:1e6});{let te=i.getContext(),pe=te.getInternalformatParameter(te.RENDERBUFFER,te.RGBA16F,te.SAMPLES);t.samples=Math.min(t.samples,pe&&pe.length?pe[0]:0)}let r=$v();i.outputColorSpace=ns,i.toneMapping=Xn,i.autoClear=!1,i.setClearColor(0,1),i.setPixelRatio(1);let a=0,o=!1,c=()=>{a&&cancelAnimationFrame(a),a=0};xi.addEventListener("webglcontextlost",te=>{if(te.preventDefault(),o)return;if(o=!0,c(),Kt.classList.remove("hero-live"),zc(!0)>2)return fs("lost");window.room.link=jo;let pe=()=>{Js||zr(Gt.snap().seam)};addEventListener("scroll",pe,{passive:!0}),pe()}),xi.addEventListener("webglcontextrestored",()=>{Js||location.reload()}),i.debug.onShaderError=(te,pe,ge,Le)=>{console.error("[hero] shader",te.getProgramInfoLog(pe),te.getShaderInfoLog(ge),te.getShaderInfoLog(Le)),o=!0,c(),fs("shader")};let l="./plates/"+(Zt.get("plates")||"room")+"/",d=innerWidth<innerHeight,h=Math.min(innerWidth,innerHeight)>=700,u=()=>wd(l,{phone:n&&d,lean:n&&!d,large:h,renderer:i}),v=u().catch(()=>new Promise(te=>setTimeout(te,500)).then(u));v.catch(()=>{});let p=Oh(),_=0,m=te=>{_=Math.max(_,performance.now()+te)};addEventListener("still",()=>m(300));let g=new is,x=new ln(32,1.6,.3,140),C=new U,E=Vh(p,t.shards,7,!0),T=()=>{E.uniforms.uSizeK.value=Math.min(Math.pow(9e4/E.getCount(),.3),1.6)};T();let M=new Promise(te=>new os().load("./env.webp",pe=>{pe.colorSpace=cn,pe.wrapS=Ls,pe.minFilter=Bn,pe.generateMipmaps=!0,E.uniforms.tEnv.value=pe,te(pe)},void 0,()=>te(null)));g.add(E.group);let f=ud(p,{R:2.62,y0:1.72,y1:5.3});g.add(f.group),M.then(te=>f.setEnv(te));let b=Gh(p,4,4);g.add(b.mesh),b.mesh.visible=!1;let L,S=Xh(i,p,t);S.ready.catch(()=>{});try{L=await v}catch(te){return console.warn("[plates]",te&&te.message),i.dispose(),fs("plates")}if(o)return;let I=bd(p,L,b);g.add(I.group),Kt.dataset.plates=(L.bytes/1e6).toFixed(2)+" MB";let X=L.camera,O=new U().fromArray(X.position),k=new U().fromArray(X.target),V=[],Z=async()=>{if(!L.full||Jv()||s)return;let te=await L.full();if(ri||Br){te.textures.forEach(pe=>i.initTexture(pe)),I.swap(te);return}for(let pe of te.textures)V.push(()=>i.initTexture(pe));V.push(()=>{let pe=new Set(I.group.children);if(I.swap(te),window.__sharp=!0,te.mirror&&L.mirror)for(let Ye of L.mirror)Ye&&Ye.dispose();let ge=I.group.children.filter(Ye=>!pe.has(Ye));if(!ge.length)return;for(let Ye of ge)Ye.layers.set(31);i.setRenderTarget(S.sceneTarget);let Le=new gn;Le.children=ge,i.compileAsync(Le,x,g).catch(()=>{}).then(()=>{for(let Ye of ge)Ye.layers.set(0)})})};(ri||Br)&&(await Z().catch(()=>{}),await M);let G=parseInt(String(L.json.version||"").replace(/\D+/g,""),10)||0,H=Td(L.mixes,G),ne=["still","between","inplay"],ue=Zt.get("pm")==="proof",W=Math.pow(2,In("ev",H.ev)),se=In("live",.8),j=new U,N={core:"cold",ringc:"cold",poolc:"cold",burst:"hot",heat:"hot",ringh:"hot",poolh:"hot"},xe=/^(lamps|rim|switch|fill|strips)$/,Q=null,le=0,fe=0,de=null,ze=(te,...pe)=>{let ge=1+.06*Math.sin(p.uTime.value*.5)+.2*le;for(let Le=0;Le<3;Le++){let Ye=H[ne[Le]][te],Be=pe[Le];if(!Ye){Be.set(0,0,0);continue}Be.fromArray(Ye.c);let et=Ye.k;if(!ue){let xt=Ye.c[0]>Ye.c[2],it=xt?Q.m:Q.p,wt=N[te];if(!xe.test(te)){let Lt=Math.max(it.a[0],it.a[1],it.a[2],.001),Mn=Math.max(Ye.c[0],Ye.c[1],Ye.c[2]);Be.lerp(j.fromArray(it.a).multiplyScalar(Mn/Lt),wt&&Math.min(...Ye.c)>.9?0:.28),et*=.45+.55*it.k}wt==="cold"?et*=ge*(1+.8*de.state.cold):wt==="hot"?et*=ge*(1+.3*fe+.6*de.state.hot):et*=1+(xt?.35*de.state.hot:.3*de.state.cold),wt&&Math.min(...Ye.c)>.9&&Be.copy(E.light[wt])}Be.multiplyScalar(et)}},Me=Wh(p,t.dust);g.add(Me.mesh),await Promise.all([S.ready,E.ready]);let we=Yh(.6),Ve=0,Ee=0,He=1,ke=0;de=md(p,{camera:x,kick:(te,pe)=>{let ge=we.imp[we.impNext],Le=E.uniforms.uOrigin.value;we.impNext=(we.impNext+1)%6,ge.pos.set(Le.x+(te?1.4:-1.4),Le.y,Le.z),ge.vel.set(te?-.2:.2,.05,0),ge.t0=we.t,ge.amp=pe},surface:(te,pe,ge)=>D(te,pe,ge,.5),lamps:n?.15:1,tall:X.aspect<.8,big:n?1.6:1,px:()=>S.height/Math.max(Ee,1)}),g.add(de.group),Kt.dataset.hero="live",Kt.dataset.tier=e;let qe=(te,pe,ge)=>{let Le=Math.min(Math.max((ge-te)/(pe-te),0),1);return Le*Le*(3-2*Le)};n&&window.CSS&&CSS.supports("height","100lvh")&&(xi.style.height="100lvh",xi.style.minHeight="100%");function Je(te){let pe=xi.clientWidth||innerWidth,ge=xi.clientHeight||innerHeight;if(te!==!0&&pe===Ve&&(ge===Ee||n&&Math.abs(ge-Ee)<140))return;Ve=pe,Ee=ge,m(400);let Le=devicePixelRatio||1,Ye=(t.hiDpr?Math.min(Math.max(Le,1.5),2):Math.min(Le,t.dprCap))*He;Ve*Ee*Ye*Ye>t.maxPx&&(Ye=Math.sqrt(t.maxPx/(Ve*Ee)));let Be=Math.max(2,Math.round(Ve*Ye)),et=Math.max(2,Math.round(Ee*Ye));i.setSize(Be,et,!1),S.setSize(Be,et),b.setSize(Be*t.refl,et*t.refl),p.uRes.value.set(Be,et),x.aspect=Ve/Ee,ke=1-qe(.62,1.2,x.aspect),x.fov=I.fov(x.aspect),Me.uniforms.uViewH.value=et,Kt.dataset.res=Be+"x"+et}let Qe=0;addEventListener("resize",()=>{if(!n)return Je();clearTimeout(Qe),Qe=setTimeout(Je,120)});let pt=Math.tan(X.vfov*Math.PI/360),gt=pt*X.aspect,Et=.032,z=X.aspect<.8?new U(0,3.4,0).project(I.camera).y*pt:null,lt={z:1,x:0,y:0,need:1},mt=new At,St=(te,pe)=>.5*(te+pe+Math.sqrt((te-pe)*(te-pe)+.0016));function Fe(te,pe,ge){let Le=Math.tan(x.fov*Math.PI/360),Ye=gt/(Le*x.aspect)*(1-Et),Be=pt/Le*(1-Et);if(z!==null){let wt=1+(ge-1)*.2,Lt=z/Le,Mn=1-2*(.5-.2*ke);for(lt.z=wt,lt.need=0;lt.y=Mn-Lt*lt.z,lt.need=Math.max(1/Ye,(1-lt.y)/Be),!(lt.z>=lt.need-1e-4);)lt.z=lt.need+.001;lt.x=0,x.updateProjectionMatrix(),mt.set(lt.z,0,0,0,0,lt.z,0,lt.y,0,0,1,0,0,0,0,1),x.projectionMatrix.premultiply(mt),x.projectionMatrixInverse.copy(x.projectionMatrix).invert();return}let et=2*(te+(.5-te)*ke)-1,xt=1-2*pe,it=Math.max((1+Math.abs(et))/Ye,(1+Math.abs(xt))/Be);lt.need=it,lt.z=Math.max(1+(ge-1)*(1-.6*ke),it)<it+.12?Math.max(St(1+(ge-1)*(1-.6*ke),it),it):1+(ge-1)*(1-.6*ke),lt.x=et,lt.y=xt,x.updateProjectionMatrix(),mt.set(lt.z,0,0,et,0,lt.z,0,xt,0,0,1,0,0,0,0,1),x.projectionMatrix.premultiply(mt),x.projectionMatrixInverse.copy(x.projectionMatrix).invert()}let Oe={x:0,y:0,sx:0,sy:0,has:!1,down:!1,w:new U,v:new U,pt:-9,fresh:!1,near:!1},Xe=new Ti,nt=new En,R=new U,y=new U,K=new U,ye=new U(0,-99,0),ae=new U,Ie=new U(0,-99,0),Pe=96,me=60,ve=I.camera.getWorldDirection(new U),Ce=new U,Ne=null;!n&&L.json.files&&L.json.files.base_depth&&L.json.depth&&L.json.depth.packing==="rg8"&&(async()=>{let te=L.json.files.base_depth,pe=L.json.depth,ge=await createImageBitmap(await(await fetch(l+(te.half||te.file))).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),Le=document.createElement("canvas");Le.width=ge.width,Le.height=ge.height;let Ye=Le.getContext("2d",{willReadFrequently:!0});Ye.drawImage(ge,0,0);let Be=Ye.getImageData(0,0,ge.width,ge.height).data,et=new Float32Array(Pe*me),xt=new Uint16Array(Pe*me),it=1/pe.far,wt=(1/pe.near-1/pe.far)/65535;for(let Lt=0;Lt<ge.height;Lt+=2)for(let Mn=0;Mn<ge.width;Mn+=2){let ct=(Lt*ge.width+Mn)*4,qt=Math.min(Math.floor(Lt/ge.height*me),me-1)*Pe+Math.min(Math.floor(Mn/ge.width*Pe),Pe-1);et[qt]+=it+(Be[ct]<<8|Be[ct+1])*wt,xt[qt]++}for(let Lt=0;Lt<et.length;Lt++)et[Lt]=Math.max(et[Lt]/Math.max(xt[Lt],1),1/19);Ne=et})().catch(()=>{});function D(te,pe,ge,Le=0){if(!Ne)return null;let Ye=Math.min(Math.max(te*Pe-.5,0),Pe-1.001),Be=Math.min(Math.max(pe*me-.5,0),me-1.001),et=Math.floor(Ye),xt=Math.floor(Be),it=Ye-et,wt=Be-xt,Lt=xt*Pe+et,Mn=1/((Ne[Lt]*(1-it)+Ne[Lt+1]*it)*(1-wt)+(Ne[Lt+Pe]*(1-it)+Ne[Lt+Pe+1]*it)*wt);return Ce.set(te*2-1,1-pe*2,.5).unproject(I.camera).sub(O).normalize(),ge.copy(O).addScaledVector(Ce,Mn/Math.max(Ce.dot(ve),.2)-Le)}let he={x:0,y:0,e:new Wn,m4:new At,m3:new ht};function Ae(te,pe,ge){return K.set(te,pe,.5).unproject(x),Xe.origin.copy(x.position),Xe.direction.copy(K).sub(x.position).normalize(),x.getWorldDirection(R),nt.setFromNormalAndCoplanarPoint(R,E.uniforms.uOrigin.value),Xe.intersectPlane(nt,ge)}let be=Gt.out.seam,F=0,ee=0,A=0,P=0,Y=te=>te*.5+.5>be?1:0,$=te=>{if(!te.metal)return;let pe=we.imp[we.impNext];we.impNext=(we.impNext+1)%we.imp.length,pe.pos.set(te.x*.4,te.y,te.z*.4),pe.vel.set(Math.cos(te.ang),.2,Math.sin(te.ang)).multiplyScalar(.6),pe.t0=we.t,pe.amp=.4+.4*te.amp};function q(te,pe){if(Yn||!Ve)return;let ge=te.clientX/Ve,Le=te.clientY/Ee,Ye=ge*2-1,Be=1-Le*2,et=performance.now()/1e3,xt=Math.max(et-Oe.pt,1/240);F=xt>.3?0:Math.hypot(te.clientX-ee,te.clientY-A)/xt,ee=te.clientX,A=te.clientY,F>1400&&(P=1);let it=!Gt.out.dragging&&Gt.out.energy<.35;!(te.target.closest&&te.target.closest("a, button"))&&it&&f.stroke(Ye,Be,p.uTime.value,Math.min(F/Ve,3),Y,$);let wt=!pe&&te.target.closest&&te.target.closest("a, button, p, li, h1, h2, h3, dl, .skill");(pe||it&&!wt)&&(ge<be?(pe||F>140)&&de.touch(ge,Le,pe):(pe||F>700)&&de.strike(ge,Le,pe)),Oe.x=Ye,Oe.y=Be,Ae(Ye,Be,y)&&(Oe.has&&xt<.2?(Oe.v.copy(y).sub(Oe.w).multiplyScalar(1/xt),Oe.fresh=!0):Oe.v.set(0,0,0),Oe.w.copy(y),Oe.pt=et,Oe.has=!0,Oe.near=y.distanceTo(E.uniforms.uOrigin.value)<3.2,K.copy(Xe.origin).addScaledVector(Xe.direction,12).project(I.camera),D(K.x*.5+.5,.5-K.y*.5,ae,.35)||ae.copy(y).setZ(y.z+1.2))}let oe={down:!1,x0:0,y0:0,ux:.5,t:0,moved:!1,ok:!1,held:!1,hot:!1,level:0,glow:0},Re=0,J=!1,Se=!1,_e=-1,Te=()=>{Re=0,J=!1,Se=!1,_e=-1};function st(te){if(Yn||!Ve||!te.isPrimary)return;let pe=te.clientX/Ve,ge=te.clientY/Ee;if(Object.assign(oe,{down:!0,x0:te.clientX,y0:te.clientY,ux:pe,t:0,moved:!1,held:!1,ok:te.clientX>24&&te.clientX<Ve-24&&!Oc(te.target,te.clientX,te.clientY)}),Oe.x=pe*2-1,Oe.y=1-ge*2,ee=te.clientX,A=te.clientY,Ae(Oe.x,Oe.y,y)&&(Oe.w.copy(y),Ie.copy(y),ae.copy(y).setZ(y.z+1.2),ye.copy(ae),Oe.v.set(0,0,0),Oe.has=!0,Oe.pt=performance.now()/1e3,Oe.near=y.distanceTo(E.uniforms.uOrigin.value)<3.2,Oe.near)){let Le=we.imp[we.impNext];we.impNext=(we.impNext+1)%we.imp.length,Le.pos.copy(y),Le.vel.set(0,.12,0),Le.t0=we.t,Le.amp=.7}de.feel(pe,ge,oe.ok)}function Pt(te,pe){pe&&oe.down&&!oe.held&&!oe.moved&&!Gt.out.dragging&&q(te,!0),oe.down=!1,Oe.has&&(Oe.pt=Math.min(Oe.pt,performance.now()/1e3-1.7))}function Rt(te,pe){oe.glow+=((oe.down?1:0)-oe.glow)*(1-Math.exp(-te/(oe.down?.03:.32))),oe.down&&oe.ok&&!oe.moved&&!pe.dragging&&!oe.held&&(oe.t+=te)>.45&&(oe.held=!0,oe.hot=oe.ux>be);let ge=oe.held&&oe.down;oe.level+=((ge?1:0)-oe.level)*(1-Math.exp(-te*(ge?1.5:1.2))),oe.level>.004?(de.hold(oe.hot,oe.level,ge),Gt.push((oe.hot?-.13:.13)*oe.level)):oe.level&&(oe.level=0,Gt.push(0)),te>0&&!ri&&!pe.moving&&!oe.down?(Re+=te,!J&&Re>12&&(J=!0,n?de.drift():de.breathe()&&(_e=Re+2.1)),_e>0&&Re>=_e&&(_e=-1,f.quiet(p.uTime.value,Y,$),de.drift()),n&&J&&Re>18&&!de.busy&&(Se=!0)):(pe.moving||oe.down)&&Te()}if(!ri){addEventListener("pointermove",ge=>{ge.pointerType!=="mouse"&&oe.down&&Math.hypot(ge.clientX-oe.x0,ge.clientY-oe.y0)>10&&(oe.moved=!0),q(ge,!1)},{passive:!0});for(let ge of["pointermove","touchstart"])addEventListener(ge,Te,{passive:!0});let te=ge=>ge.target&&ge.target.closest?ge.target.closest(".skill"):null,pe=matchMedia("(hover: hover)");for(let ge of["pointerover","focusin"])document.addEventListener(ge,Le=>{let Ye=te(Le);Ye&&(ge==="focusin"||Le.pointerType==="mouse"&&pe.matches)&&window.room.show(Ye,Ye.classList.contains("skill--hot")?"build":Ye.classList.contains("skill--cold")?"think":"",.4,!0)});for(let ge of["pointerout","focusout"])document.addEventListener(ge,Le=>{let Ye=te(Le);Ye&&!(Le.relatedTarget&&Ye.contains(Le.relatedTarget))&&(ge==="focusout"||Le.pointerType==="mouse")&&window.room.show(null)});addEventListener("pointerdown",ge=>{ge.button||(Te(),Oe.down=!0,Oe.has=!1,f.lift(),ge.pointerType==="mouse"?q(ge,!0):st(ge))},{passive:!0}),addEventListener("pointerup",ge=>{ge.pointerType!=="mouse"&&Oe.down&&Pt(ge,!0),Oe.down=!1},{passive:!0}),addEventListener("pointercancel",ge=>{ge.pointerType!=="mouse"&&Pt(ge,!1),Oe.down=!1},{passive:!0});for(let ge of["scroll","keydown","wheel"])addEventListener(ge,Te,{passive:!0});Gt.onPass=ge=>{Yn||document.hidden||(ge.skill?de.show(ge.name,""):de.cue(ge.side==="build",.6))}}let Wt=(te,pe)=>te.value.fromArray(pe),Qt=0,rn=0,en=0,yn=Gt.out.pos,at=-9,Tt=0;function Nt(te,pe,ge){p.uTime.value=te;{let ct=(ge.seam-.5)/.4;be=ge.seam+.05*Math.min(ct*ct,1)}let Le=1-be;pe>0&&te-at>1.05+.6*Math.abs(Math.sin(Tt*2.3))&&Le>.05&&Dr(te)&&(at=te,Tt++),te<at&&(at=te-9),fe=Math.exp(-(te-at)*5),p.uWorld.value.set((1.22-be)/1.44,1,0,0),p.uWorld2.value.set(0,.4*fe,0,Tt),rn+=((performance.now()/1e3-Oe.pt<2.5&&Oe.has&&!ri?1:0)-rn)*(1-Math.exp(-pe/.25)),Rt(pe,ge),le+=(Math.min(Math.min(Oe.v.length()*.06,1)*rn+.55*ge.energy,1)-le)*(1-Math.exp(-pe*3)),td(ge.light);let Ye=nd(te,le);Q=Ye;let Be=Ye.p,et=Ye.m,xt=Be.k,it=et.k;Wt(p.uPalA,Be.a),Wt(p.uPalB,Be.b),Wt(p.uPalC,Be.c),Wt(p.uPalMA,et.a),Wt(p.uPalMB,et.b),Wt(p.uPalMC,et.c);for(let ct of[p.uPalA,p.uPalB,p.uPalC])ct.value.multiplyScalar(.45+.55*xt);p.uCoreCol.value.fromArray(Be.c).multiplyScalar(xt*(1+.08*Math.sin(te*.5))),p.uCoreCol2.value.fromArray(Be.a).multiplyScalar(xt),p.uCoreCol3.value.fromArray(Be.b).multiplyScalar(xt),p.uCoolCol.value.fromArray(Be.b).lerp(j.fromArray(Be.a),.6).multiplyScalar(1.5*(.4+.6*xt)),p.uHotCol.value.fromArray(Be.hot).lerp(j.fromArray(Be.b),.5).multiplyScalar(.7*(.3+.7*xt)),p.uCoreColM.value.fromArray(et.c).multiplyScalar(1.25*it),p.uCoolColM.value.fromArray(et.b),p.uHotColM.value.fromArray(et.a).multiplyScalar((.5+.5*it)*(1+.45*fe)),p.uFogCol.value.set(0,0,0),p.uFogColM.value.set(0,0,0),ri||sd(Ye,Le,te),en+=pe*(.045+.14*Le)+(ge.pos-yn)*.42,yn=ge.pos,E.uniforms.uSqueeze.value=0,E.pose(te,en);{let ct=1-Math.exp(-pe*2.6),qt=de.state.look||0;he.x+=((1-qt)*Oe.sx*.15+qt*Math.max(Math.min((de.state.lookX||0)*.07,.2),-.2)-he.x)*ct,he.y+=(-Oe.sy*.07*(1-qt)-he.y)*ct,E.uniforms.uRot.value.premultiply(he.m3.setFromMatrix4(he.m4.makeRotationFromEuler(he.e.set(he.y,he.x,0))))}E.uniforms.uOpen.value=rn*(Oe.near?1:.3),E.uniforms.uScale.value=1.34-.22*Le,E.uniforms.uOrigin.value.y=3.4,p.uLead.value=4.2,p.uLeadP.value=1.9,p.uFlow.value=we.flow,p.uRate.value=we.rate*(1+Le),p.uCorePos.value.copy(E.uniforms.uOrigin.value),Ie.y<-50||rn<.03?(Ie.copy(Oe.w),ye.copy(ae)):(Ie.lerp(Oe.w,1-Math.exp(-pe/.045)),ye.lerp(ae,1-Math.exp(-pe/.07))),P*=Math.exp(-pe*5);let wt=Math.max(rn,1.5*oe.glow)*(1+1.2*P)*(1-.8*ge.energy),Lt=qe(-.15,.15,Oe.x*.5+.5-be);p.uPtr.value.set(Ie.x,Ie.y,Ie.z,wt),p.uLamp.value[0].set(ye.x,ye.y,ye.z,In("lk",n?.9:70)*wt),f.hand(Oe.x,Oe.y,rn*(1-.8*ge.energy)*(ri?0:1),x.aspect,pe),p.uLampC.value[0].copy(p.uPalA.value).lerp(p.uHotColM.value,Lt);{let ct=E.light,qt=p.uCoreScr.value.x,ps=1-qe(-.2,.12,qt-.05-be),kr=qe(-.12,.2,qt+.05-be);p.uLamp.value[3].set(ct.pos.x-.6*ct.radius,ct.pos.y,ct.pos.z+.5,1.9*ps*(.3+.7*xt)),p.uLampC.value[3].copy(ct.cold).multiplyScalar(.55).addScalar(.32);let Hr=de.state.answer.y,js=Math.min(de.state.answerT.y/.3,1.25),Wc=-1.15+1.9*Math.min(js,1),Ld=Hr*(.35+.65*Math.exp(-Math.pow((js-.8)/.5,2))),el=Math.min(Hr*1.2,1);p.uLamp.value[4].set(ct.pos.x+ct.radius*(.6+el*(1.05*Math.cos(Wc)-.6)),ct.pos.y+el*1.05*ct.radius*Math.sin(Wc),ct.pos.z+.5+.5*el,1.1*kr*(.4+.6*it)*(1+.5*fe)+In("ig",n?5.5:150)*Ld*(.35+.65*kr)),p.uLampC.value[4].copy(ct.hot)}if(E.setTouch)for(let ct=0;ct<6;ct++){let qt=we.imp[ct],ps=we.t-qt.t0;E.setTouch(ct,qt.amp>0&&ps<5?ps:-1,Math.min(qt.amp,1))}we.heal=1-.5*Le;for(let ct=0;ct<6;ct++){let qt=we.imp[ct];E.uniforms.uImp.value[ct].set(qt.pos.x,qt.pos.y,qt.pos.z,we.impStrength(ct)),E.uniforms.uImpV.value[ct].copy(qt.vel)}let Mn=1-Math.exp(-pe*2.2);Oe.sx+=(Oe.x*rn-Oe.sx)*Mn,Oe.sy+=(Oe.y*rn-Oe.sy)*Mn,Zt.has("nodrift")?x.position.copy(O):x.position.set(O.x+Math.sin(te*.11)*.05+Oe.sx*.08,O.y+Math.sin(te*.083+1.2)*.02+Oe.sy*.035,O.z+Math.sin(te*.07+.5)*.06),C.set(k.x+(x.position.x-O.x)*.55,k.y+(x.position.y-O.y)*.4,k.z),x.up.set(0,1,0),x.lookAt(C),x.updateMatrixWorld(!0),Fe(In("fx",ge.fx),In("fy",ge.fy),In("zoom",ge.zoom)),p.uCamPos.value.copy(x.position),de.update(te,pe,be,S.height,S.width),S.comp.uHeat.value.copy(de.state.heat),S.comp.uBloomAt.value.copy(de.state.bloom),S.comp.uAspect.value=x.aspect;{let ct=de.state.answer,qt=(n?1.4:1)*In("ans",.6);S.comp.uAnswer.value.set(ct.x*qt*(.6+.4*qe(.2,.45,be)),ct.y*qt*(n?1:1.7)*(1-.6*qe(.55,.8,be)))}S.comp.uAnswerT.value.copy(de.state.answerT);{let ct=E.light,qt=j.copy(ct.pos).project(x);R.set(0,0,-1).applyQuaternion(x.quaternion),S.comp.uLensAt.value.set(qt.x*.5+.5,qt.y*.5+.5,1.5*ct.radius*x.projectionMatrix.elements[5]/(2*12.9),K.copy(ct.pos).sub(x.position).dot(R))}if(I.common.uBusy.value=p.uRing.value.some(ct=>ct.z>-50&&te-ct.z<4.5)||p.uWave.value.some(ct=>ct.z>-50&&te-ct.z<4.5)?1:0,I.common.uStand.value=.5-(ge.seam-.5)*1.6,H.pool)for(let ct=0;ct<3;ct++)for(let[qt,ps,kr,Hr]of[["c",I.common.uPoolC,Q.p,de.state.cold],["h",I.common.uPoolH,Q.m,de.state.hot]]){let js=H.pool[qt][ct];ps.value[ct].fromArray(js.c).multiplyScalar(js.k*In("pool",25)*(.5+.5*kr.k)*(1+.5*Hr))}I.common.uMirrorK.value=In("mk",1),I.common.uMirrorD.value=G>=6?In("md",18):9,I.update(x,ze,W/se),S.comp.uExposure.value=se*(1-.32*ke*(1-ge.free)),I.setSwitch((.9-be)/.8),Ln(),f.project(x,Ee),x.getWorldDirection(E.uniforms.uViewDir.value),Me.uniforms.uFocus.value=x.position.distanceTo(E.uniforms.uOrigin.value),Me.uniforms.uAperture.value=12,Me.uniforms.uTanHalf.value=Math.tan(x.fov*Math.PI/360)/lt.z,Me.uniforms.uBox0.value.set(x.position.x-9,Math.max(x.position.y-3,.1),x.position.z-16)}let Xt=Zt.has("clean")?[]:[...document.querySelectorAll(".scene--both .split__l, .scene--both .split__r, .turn__a, .turn__b")].filter(te=>!te.querySelector(".split__l, .split__r"));function Ln(){let te=S.comp.uWords.value,pe=0;for(let ge of Xt){if(pe>5)break;let Le=ge.getBoundingClientRect();Le.width<4||Le.bottom<-80||Le.top>Ee+80||te[pe++].set((Le.left+Le.width/2)/Ve,(Le.top+Le.height/2)/Ee,Le.width/2/Ve,Le.height/2/Ee)}for(;pe<6;pe++)te[pe].z=0}let ai=[E.group,f.group,Me.mesh,de.group];Cd.enter({scene:g,seam:()=>be,camera:x,core:E,sim:we,shared:p,post:S,wake:m,kinds:[[E.group,"ring"],[f.group,"strings"],[Me.mesh,"dust"],[I.group,"room"]]});function Zn(){let te=E.getCount(),pe=!Zt.has("nolive");Me.mesh.visible=de.group.visible=!1,I.group.visible=!1,E.group.visible=f.group.visible=pe,E.setCount(te*t.reflShards),b.render(i,g,x,C),E.setCount(te),b.mesh.visible=!1,I.group.visible=!0;for(let ge of ai)ge.visible=pe;i.setRenderTarget(S.sceneTarget),i.clear(),i.render(g,x),S.render(x,Qt++)}Je(!0);let Kn={stage:Gt,sim:we,core:E,comp:I,lens:lt,cross:de,getWorld:()=>1-be,probe:()=>[ye.x,ye.y,ye.z,he.x,he.y,f.hand(Oe.x,Oe.y,rn,x.aspect,0).x,rn].map(te=>+te.toFixed(4)),state:()=>({t:+p.uTime.value.toFixed(3),still:Yn,scene:Gt.out.scene,light:Gt.out.light,seam:+Gt.out.seam.toFixed(4),fx:+Gt.out.fx.toFixed(4),zoom:+lt.z.toFixed(4),x:+lt.x.toFixed(4),need:+lt.need.toFixed(4),energy:+Gt.out.energy.toFixed(3),y:scrollY,res:Kt.dataset.res,tier:e,arrivals:de.state.arrivals})};window.builderguy=Kn;let $n=te=>(...pe)=>Yn||document.hidden?te===de.link?jo(...pe):!1:te(...pe);if(Object.assign(window.room,{link:$n(de.link),touch:$n((te,pe)=>de.touch(te,pe,!0)),strike:$n((te,pe)=>de.strike(te,pe,!0)),show:$n((te,pe,ge,Le)=>(m(600),de.show(te,pe,ge,Le)))}),Gt.onArrive=te=>{if(Yn||document.hidden||!te)return;let pe=te.el&&te.el.dataset.side;de.echo(pe==="build"?!0:pe==="think"?!1:be<.5)},ri){let te=In("t",7)||7,pe=1/60,ge=()=>({...Gt.snap(),...Zt.has("seam")?{seam:In("seam")}:{},...Zt.has("light")?{light:Zt.get("light")}:{},energy:0}),Le=ge();for(let Be=0;Be<te;Be+=pe)we.step(pe),Nt(Be,pe,Le);zr(Le.seam);let Ye=()=>{Le=ge(),Nt(te,0,Le),Zn()};for(let Be=0;Be<3;Be++)Ye();i.getContext().finish(),Kt.classList.add("hero-live"),Qo(Kn),window.__draw=Ye,window.__grab=()=>(Ye(),new Promise(Be=>xi.toBlob(et=>fetch("/__save?name="+encodeURIComponent(Zt.get("grab")||"grab"),{method:"POST",body:et}).then(()=>Be(et.size)),"image/png"))),requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__ready=!0}));return}let w=()=>{Me.mesh.visible=de.group.visible=I.group.visible=E.group.visible=f.group.visible=!0};if(!Zt.has("step")){Nt(0,0,Gt.out),w(),i.setRenderTarget(S.sceneTarget);let te=i.compileAsync(g,x);i.setRenderTarget(null);let pe=(async()=>{for(let ge of L.textures)ge.onUpdate&&(i.initTexture(ge),await new Promise(Le=>setTimeout(Le,0)))})();if(await Promise.race([Promise.all([te,S.warm&&S.warm(),pe]),new Promise(ge=>setTimeout(ge,4e3))]).catch(()=>{}),o||Js)return}let B=0,ce=0,ie=16.7,re=0,Ue=0,Ke=0,De=Br?{dts:[],cpu:[],done:!1}:null,Ge=Zt.has("trace")?window.__trace=[]:null,je=0,ot=n?Bc[0][2]:0,yt=0,$e=0,vt=!1,$t=0,Ht=E.getCount(),Ft=n&&r()>28;function on(te){je=te;let[pe,ge,Le]=Bc[te];He=pe,ot=Le,E.setCount(Ht*ge),T(),Je(!0),ie=Le>20?33.3:16.7,Ue=60,re=0,Kt.dataset.ease=te}function Ze(te){if(a=requestAnimationFrame(Ze),n&&!De&&(yt&&($e+=(Math.min(te-yt,100)-$e)*.05),yt=te,B&&te-B<(Se?Math.max(ot,29):ot)))return;let pe=B?Math.min((te-B)/1e3,1):1/60;B=te;let ge=Gt.step(pe);if(zr(ge.seam),Yn&&Qt>3&&!ge.moving&&te>_&&!De)return;let Le=Yn?0:Math.min(pe,.05);ce+=Le,Oe.fresh&&(!Yn&&we.pointer(Oe.w,Oe.v,Oe.down,Oe.near,1)&&id(Y(Oe.x)?"metal":"piano",ce),Oe.fresh=!1),we.base=(.55+1.3*(1-ge.seam)+.9*ge.energy)*(1+(oe.hot?.9:-.5)*oe.level),we.step(Le),Cd.frame(Le),V.length&&ge.energy<.15&&V.shift()();let Ye=performance.now();if(Nt(ce,Le,ge),Zn(),Ge&&Ge.push([+te.toFixed(1),Math.round(scrollY),+Gt.out.seam.toFixed(5),+lt.x.toFixed(5),+lt.z.toFixed(5),ge.scene,+(performance.now()-Ye).toFixed(2),+(lt.z-lt.need).toFixed(4)]),Qt===2&&(Kt.classList.add("hero-live"),window.__liveAt=Math.round(performance.now()),setTimeout(()=>Z().catch(()=>{}),700)),De){++Ue>60&&!De.done&&(De.dts.push(pe*1e3),De.cpu.push(performance.now()-Ye),De.dts.length>=In("frames",300)&&mn());return}if(!Se){if(ie+=(Math.min(pe*1e3,100)-ie)*.05,n){if(++Ue>150&&!Zt.has("fixed"))if(re=ie>(ot>20||Ft?41:21.5)?re+pe:0,Ft&&$e<22&&(Ft=!1),re>2&&ge.energy<.05&&je<Bc.length-1){let Be=je>2?je+1:Ft?3:ie>41?4:je&&Math.abs(ie-$t)<2?3:je+1;ie>41&&(vt=!0),$t=ie,on(Be)}else je>2&&!vt&&Ue>300&&$e>32&&ie<35&&(vt=Ft=!0,on(0));return}++Ue>150&&Ke<4&&!Zt.has("fixed")&&(re=ie>24?re+pe:0,re>2&&ge.energy<.05&&(re=0,Ke++,ie=16.7,Ue=60,He>.62?(He*=.84,Je(!0)):(E.setCount(E.getCount()*.75),T())))}}function mn(){De.done=!0;let te=i.getContext(),pe=new Uint8Array(4),ge=40,Le=()=>{for(let xt=0;xt<ge;xt++)ce+=1/60,we.step(1/60),Nt(ce,1/60,Gt.out),Zn();te.readPixels(0,0,1,1,te.RGBA,te.UNSIGNED_BYTE,pe)};Le();let Ye=performance.now();Le(),Le();let Be=(performance.now()-Ye)/(ge*2),et=xt=>{let it=xt.slice().sort((wt,Lt)=>wt-Lt);return{p50:+it[it.length>>1].toFixed(2),p95:+it[Math.floor(it.length*.95)].toFixed(2),max:+it[it.length-1].toFixed(2)}};window.__perf={fullFrameMs:+Be.toFixed(2),frame:et(De.dts),script:et(De.cpu),res:Kt.dataset.res,tier:e,textures:i.info.memory.textures}}if(Zt.has("step")){let te=1e3;window.__step=pe=>{te+=pe,Ze(te),c()}}let It=()=>{Zt.has("step")||!a&&!document.hidden&&!o&&(B=0,a=requestAnimationFrame(Ze))};document.addEventListener("visibilitychange",()=>document.hidden?c():It()),Gt.measure(),Gt.snap(),It(),Qo(Kn),xi.dispatchEvent(new CustomEvent("hero:ready",{bubbles:!0,detail:Kn})),window.__ready=!0}jv();export{EM as hero};
