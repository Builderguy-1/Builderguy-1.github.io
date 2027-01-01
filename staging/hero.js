var ru=0,Ml=1,au=2;var or=1,ou=2,Ns=3,Bi=0,gn=1,Gt=2,yi=0,Fs=1,yn=2,Sl=3,bl=4,zi=5;var Mi=100,lu=101,cu=102,uu=103,hu=104,du=200,Wn=201,fu=202,pu=203,wl=204,Si=205,mu=206,gu=207,vu=208,xu=209,_u=210,yu=211,Mu=212,Su=213,bu=214,ra=0,bs=1,aa=2,ws=3,oa=4,la=5,ca=6,ua=7,El=0,wu=1,Eu=2,Ln=0,Tl=1,Al=2,Rl=3,Cl=4,Pl=5,Il=6,Ll=7;var Dl=300,bi=301,ki=302,lr=303,cr=304,Es=1e3,Pn=1001,ha=1002,bt=1003,Ua=1004;var Nl=1005;var Ft=1006,Tu=1007;var Dn=1008;var vn=1009,Fl=1010,Ul=1011,Us=1012,Oa=1013,Rn=1014,Mn=1015,rn=1016,Ba=1017,za=1018,ss=1020,Ol=35902,Bl=35899,zl=1021,kl=1022,tn=1023,$n=1026,ti=1027,ur=1028,ka=1029,Hi=1030,Ha=1031;var Va=1033,hr=33776,dr=33777,fr=33778,pr=33779,Ga=35840,Wa=35841,Xa=35842,qa=35843,Ya=36196,Za=37492,Ka=37496,Ja=37488,$a=37489,mr=37490,ja=37491,Qa=37808,eo=37809,to=37810,no=37811,io=37812,so=37813,ro=37814,ao=37815,oo=37816,lo=37817,co=37818,uo=37819,ho=37820,fo=37821,po=36492,mo=36494,go=36495,vo=36283,xo=36284,gr=36285,_o=36286;var Xs=2300,da=2301,na=2302,pl=2303,ml=2400,gl=2401,vl=2402;var Au=3200;var Hl=0,Ru=1,nn="",En="srgb",$i="srgb-linear",qs="linear",Tt="srgb";var ia=7680;var Cu=519,Pu=512,Iu=513,Lu=514,Vl=515,Du=516,Nu=517,Gl=518,Wl=519,Fu=35044,ni=35048;var Xl="300 es",In=2e3,Ys=2001;function gd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var vd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vd.Float16Array=Float16Array);function xd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ts(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uu(){let i=Ts("canvas");return i.style.display="block",i}var Pc={},As=null;function ql(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function Ou(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Ou(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=Ou(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Jn(...i){let e=i.join(" ");e in Pc||(Pc[e]=!0,$e(...i))}function Bu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var zu={[ra]:ra,[aa]:ca,[oa]:oa,[ws]:la,[bs]:bs,[ca]:aa,[ua]:ua,[la]:ws},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vo=Math.PI/180,fa=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function _d(i,e){return(i%e+e)%e}function Go(i,e,t){return(1-t)*i+t*e}function yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ql=class Ql{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ql.prototype.isVector2=!0;var qe=Ql,Qn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],v=r[a+2],M=r[a+3];if(f!==M||c!==u||l!==m||h!==v){let p=c*u+l*m+h*v+f*M;p<0&&(u=-u,m=-m,v=-v,M=-M,p=-p);let g=1-o;if(p<.9995){let w=Math.acos(p),D=Math.sin(w);g=Math.sin(g*w)/D,o=Math.sin(o*w)/D,c=c*g+u*o,l=l*g+m*o,h=h*g+v*o,f=f*g+M*o}else{c=c*g+u*o,l=l*g+m*o,h=h*g+v*o,f=f*g+M*o;let w=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=w,l*=w,h*=w,f*=w}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+h*f+c*m-l*u,e[t+1]=c*v+h*u+l*f-o*m,e[t+2]=l*v+h*m+o*u-c*f,e[t+3]=h*v-o*f-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"YXZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"ZXY":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"ZYX":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"YZX":this._x=u*h*f+l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f-u*m*v;break;case"XZY":this._x=u*h*f-l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f+u*m*v;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ec=class ec{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ic.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Wo.copy(this).projectOnVector(e),this.sub(Wo)}reflect(e){return this.sub(Wo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ec.prototype.isVector3=!0;var O=ec,Wo=new O,Ic=new Qn,tc=class tc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],v=n[8],M=s[0],p=s[3],g=s[6],w=s[1],D=s[4],_=s[7],E=s[2],S=s[5],d=s[8];return r[0]=a*M+o*w+c*E,r[3]=a*p+o*D+c*S,r[6]=a*g+o*_+c*d,r[1]=l*M+h*w+f*E,r[4]=l*p+h*D+f*S,r[7]=l*g+h*_+f*d,r[2]=u*M+m*w+v*E,r[5]=u*p+m*D+v*S,r[8]=u*g+m*_+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,m=l*r-a*c,v=t*f+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/v;return e[0]=f*M,e[1]=(s*l-h*n)*M,e[2]=(o*n-s*a)*M,e[3]=u*M,e[4]=(h*t-s*c)*M,e[5]=(s*r-o*t)*M,e[6]=m*M,e[7]=(n*c-l*t)*M,e[8]=(a*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xo.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xo.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};tc.prototype.isMatrix3=!0;var tt=tc,Xo=new tt,Lc=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sd(){let i={enabled:!0,workingColorSpace:$i,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===nn?qs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$i]:{primaries:e,whitePoint:n,transfer:qs,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Lc,fromXYZ:Dc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var vt=Sd();function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ls,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ls===void 0&&(ls=Ts("canvas")),ls.width=e.width,ls.height=e.height;let s=ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ts("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gi(t[n]/255)*255):t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bd=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qo(s[a].image)):r.push(qo(s[a]))}else r=qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var wd=0,Yo=new O,sn=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pn,s=Pn,r=Ft,a=Dn,o=tn,c=vn,l=i.DEFAULT_ANISOTROPY,h=nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=vr(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Dl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Es:e.x=e.x-Math.floor(e.x);break;case Pn:e.x=e.x<0?0:1;break;case ha:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Es:e.y=e.y-Math.floor(e.y);break;case Pn:e.y=e.y<0?0:1;break;case ha:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=Dl;sn.DEFAULT_ANISOTROPY=1;var nc=class nc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],v=c[9],M=c[2],p=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-M)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+M)<.1&&Math.abs(v+p)<.1&&Math.abs(l+m+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let D=(l+1)/2,_=(m+1)/2,E=(g+1)/2,S=(h+u)/4,d=(f+M)/4,T=(v+p)/4;return D>_&&D>E?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=S/n,r=d/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=S/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=T/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-v)*(p-v)+(f-M)*(f-M)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(p-v)/w,this.y=(f-M)/w,this.z=(u-h)/w,this.w=Math.acos((l+m+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nc.prototype.isVector4=!0;var Ke=nc,ma=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Zs=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cs=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=Pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Fa=class Fa{constructor(e,t,n,s,r,a,o,c,l,h,f,u,m,v,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,m,v,M,p)}set(e,t,n,s,r,a,o,c,l,h,f,u,m,v,M,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=u,g[3]=m,g[7]=v,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),a=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*f,v=o*h,M=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+v*l,t[5]=u-M*l,t[9]=-o*c,t[2]=M-u*l,t[6]=v+m*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,m=c*f,v=l*h,M=l*f;t[0]=u+M*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-v,t[6]=M+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,m=c*f,v=l*h,M=l*f;t[0]=u-M*o,t[4]=-a*f,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*h,t[9]=M-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,m=a*f,v=o*h,M=o*f;t[0]=c*h,t[4]=v*l-m,t[8]=u*l+M,t[1]=c*f,t[5]=M*l+u,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,m=a*l,v=o*c,M=o*l;t[0]=c*h,t[4]=M-u*f,t[8]=v*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*f+v,t[10]=u-M*f}else if(e.order==="XZY"){let u=a*c,m=a*l,v=o*c,M=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+M,t[5]=a*h,t[9]=m*f-v,t[2]=v*f-m,t[6]=o*h,t[10]=M*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ed,e,Td)}lookAt(e,t,n){let s=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Ci.crossVectors(n,bn),Ci.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Ci.crossVectors(n,bn)),Ci.normalize(),Cr.crossVectors(bn,Ci),s[0]=Ci.x,s[4]=Cr.x,s[8]=bn.x,s[1]=Ci.y,s[5]=Cr.y,s[9]=bn.y,s[2]=Ci.z,s[6]=Cr.z,s[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],v=n[2],M=n[6],p=n[10],g=n[14],w=n[3],D=n[7],_=n[11],E=n[15],S=s[0],d=s[4],T=s[8],C=s[12],A=s[1],B=s[5],G=s[9],I=s[13],k=s[2],V=s[6],te=s[10],W=s[14],$=s[3],Y=s[7],ne=s[11],pe=s[15];return r[0]=a*S+o*A+c*k+l*$,r[4]=a*d+o*B+c*V+l*Y,r[8]=a*T+o*G+c*te+l*ne,r[12]=a*C+o*I+c*W+l*pe,r[1]=h*S+f*A+u*k+m*$,r[5]=h*d+f*B+u*V+m*Y,r[9]=h*T+f*G+u*te+m*ne,r[13]=h*C+f*I+u*W+m*pe,r[2]=v*S+M*A+p*k+g*$,r[6]=v*d+M*B+p*V+g*Y,r[10]=v*T+M*G+p*te+g*ne,r[14]=v*C+M*I+p*W+g*pe,r[3]=w*S+D*A+_*k+E*$,r[7]=w*d+D*B+_*V+E*Y,r[11]=w*T+D*G+_*te+E*ne,r[15]=w*C+D*I+_*W+E*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],m=e[14],v=e[3],M=e[7],p=e[11],g=e[15],w=c*m-l*u,D=o*m-l*f,_=o*u-c*f,E=a*m-l*h,S=a*u-c*h,d=a*f-o*h;return t*(M*w-p*D+g*_)-n*(v*w-p*E+g*S)+s*(v*D-M*E+g*d)-r*(v*_-M*S+p*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],m=e[11],v=e[12],M=e[13],p=e[14],g=e[15],w=t*o-n*a,D=t*c-s*a,_=t*l-r*a,E=n*c-s*o,S=n*l-r*o,d=s*l-r*c,T=h*M-f*v,C=h*p-u*v,A=h*g-m*v,B=f*p-u*M,G=f*g-m*M,I=u*g-m*p,k=w*I-D*G+_*B+E*A-S*C+d*T;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(o*I-c*G+l*B)*V,e[1]=(s*G-n*I-r*B)*V,e[2]=(M*d-p*S+g*E)*V,e[3]=(u*S-f*d-m*E)*V,e[4]=(c*A-a*I-l*C)*V,e[5]=(t*I-s*A+r*C)*V,e[6]=(p*_-v*d-g*D)*V,e[7]=(h*d-u*_+m*D)*V,e[8]=(a*G-o*A+l*T)*V,e[9]=(n*A-t*G-r*T)*V,e[10]=(v*S-M*_+g*w)*V,e[11]=(f*_-h*S-m*w)*V,e[12]=(o*C-a*B-c*T)*V,e[13]=(t*B-n*C+s*T)*V,e[14]=(M*D-v*E-p*w)*V,e[15]=(h*E-f*D+u*w)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,m=r*h,v=r*f,M=a*h,p=a*f,g=o*f,w=c*l,D=c*h,_=c*f,E=n.x,S=n.y,d=n.z;return s[0]=(1-(M+g))*E,s[1]=(m+_)*E,s[2]=(v-D)*E,s[3]=0,s[4]=(m-_)*S,s[5]=(1-(u+g))*S,s[6]=(p+w)*S,s[7]=0,s[8]=(v+D)*d,s[9]=(p-w)*d,s[10]=(1-(u+M))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=cs.set(s[0],s[1],s[2]).length(),o=cs.set(s[4],s[5],s[6]).length(),c=cs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let l=1/a,h=1/o,f=1/c;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=In,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),v,M;if(c)v=r/(a-r),M=a*r/(a-r);else if(o===In)v=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===Ys)v=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=M,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),v,M;if(c)v=1/(a-r),M=a/(a-r);else if(o===In)v=-2/(a-r),M=-(a+r)/(a-r);else if(o===Ys)v=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=M,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Fa.prototype.isMatrix4=!0;var pt=Fa,cs=new O,Bn=new pt,Ed=new O(0,0,0),Td=new O(1,1,1),Ci=new O,Cr=new O,bn=new O,Nc=new pt,Fc=new Qn,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ad=0,Uc=new O,us=new Qn,ui=new pt,Pr=new O,Hs=new O,Rd=new O,Cd=new Qn,Oc=new O(1,0,0),Bc=new O(0,1,0),zc=new O(0,0,1),kc={type:"added"},Pd={type:"removed"},hs={type:"childadded",child:null},Zo={type:"childremoved",child:null},Ko=!0,Jo=!0,Vn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new ei,n=new Qn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pt},normalMatrix:{value:new tt}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Ko,this.matrixWorldAutoUpdate=Jo,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Oc,e)}rotateY(e){return this.rotateOnAxis(Bc,e)}rotateZ(e){return this.rotateOnAxis(zc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oc,e)}translateY(e){return this.translateOnAxis(Bc,e)}translateZ(e){return this.translateOnAxis(zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pr.copy(e):Pr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ui.lookAt(Hs,Pr,this.up):ui.lookAt(Pr,Hs,this.up),this.quaternion.setFromRotationMatrix(ui),s&&(ui.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ui),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kc),hs.child=e,this.dispatchEvent(hs),hs.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pd),Zo.child=e,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kc),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,e,Rd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Cd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ko=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jo=e}};Vn.DEFAULT_UP=new O(0,1,0);var mn=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Id={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),g=this._getHandJoint(l,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,v=.005;l.inputState.pinching&&u>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Id)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},qi={h:0,s:0,l:0};function $o(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var at=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=En){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=vt.workingColorSpace){if(e=_d(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=$o(a,r,e+1/3),this.g=$o(a,r,e),this.b=$o(a,r,e-1/3)}return vt.colorSpaceToWorking(this,s),this}setStyle(e,t=En){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=En){let n=ku[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Ss(e.r),this.g=Ss(e.g),this.b=Ss(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=En){return vt.workingToColorSpace(hn.copy(this),e),Math.round(ct(hn.r*255,0,255))*65536+Math.round(ct(hn.g*255,0,255))*256+Math.round(ct(hn.b*255,0,255))}getHexString(e=En){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=En){vt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==En?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(qi),zn.s===0&&(zn.h=qi.h),qi.s===0&&(qi.h=zn.h);let n=Go(zn.h,qi.h,t),s=Go(zn.s,qi.s,t),r=Go(zn.l,qi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new at;at.NAMES=ku;var ji=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},kn=new O,hi=new O,jo=new O,di=new O,ds=new O,fs=new O,Hc=new O,Qo=new O,el=new O,tl=new O,nl=new Ke,il=new Ke,sl=new Ke,Js=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),kn.subVectors(e,t),s.cross(kn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){kn.subVectors(s,t),hi.subVectors(n,t),jo.subVectors(e,t);let a=kn.dot(kn),o=kn.dot(hi),c=kn.dot(jo),l=hi.dot(hi),h=hi.dot(jo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*h)*u,v=(a*h-o*c)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,di.x),c.addScaledVector(a,di.y),c.addScaledVector(o,di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return nl.setScalar(0),il.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(e,t),il.fromBufferAttribute(e,n),sl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(nl,r.x),a.addScaledVector(il,r.y),a.addScaledVector(sl,r.z),a}static isFrontFacing(e,t,n,s){return kn.subVectors(n,t),hi.subVectors(e,t),kn.cross(hi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return kn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),kn.cross(hi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ds.subVectors(s,n),fs.subVectors(r,n),Qo.subVectors(e,n);let c=ds.dot(Qo),l=fs.dot(Qo);if(c<=0&&l<=0)return t.copy(n);el.subVectors(e,s);let h=ds.dot(el),f=fs.dot(el);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(ds,a);tl.subVectors(e,r);let m=ds.dot(tl),v=fs.dot(tl);if(v>=0&&m<=v)return t.copy(r);let M=m*l-c*v;if(M<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(fs,o);let p=h*v-m*f;if(p<=0&&f-h>=0&&m-v>=0)return Hc.subVectors(r,s),o=(f-h)/(f-h+(m-v)),t.copy(s).addScaledVector(Hc,o);let g=1/(p+M+u);return a=M*g,o=u*g,t.copy(n).addScaledVector(ds,a).addScaledVector(fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Hn):Hn.fromBufferAttribute(r,a),Hn.applyMatrix4(e.matrixWorld),this.expandByPoint(Hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Hn),Hn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vs),Lr.subVectors(this.max,Vs),ps.subVectors(e.a,Vs),ms.subVectors(e.b,Vs),gs.subVectors(e.c,Vs),!rl(Ld,ps,ms,gs,Lr)))return!1;Pi.subVectors(ms,ps),Ii.subVectors(gs,ms),Yi.subVectors(ps,gs);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Yi.z,Yi.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Yi.z,0,-Yi.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Yi.y,Yi.x,0];return rl(t,ps,ms,gs,Lr)?(Dr.crossVectors(Pi,Ii),t=[Dr.x,Dr.y,Dr.z],rl(t,ps,ms,gs,Lr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fi=[new O,new O,new O,new O,new O,new O,new O,new O],Hn=new O,Ir=new Di,ps=new O,ms=new O,gs=new O,Pi=new O,Ii=new O,Yi=new O,Vs=new O,Lr=new O,Dr=new O,Zi=new O,Ld=[1,0,0,0,1,0,0,0,1];function rl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zi.fromArray(i,r);let o=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),h=n.dot(Zi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Wt=new O,Nr=new qe,Dd=0,At=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fu,this.updateRanges=[],this.gpuType=Mn,this.version=0,this._normalizationScale=e!==void 0?Yl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):yd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Md(e,this.array)}};var $s=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var js=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var en=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nd=new Di,Gs=new O,al=new O,Qi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(al)),this.expandByPoint(Gs.copy(e.center).sub(al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fd=0,Cn=new pt,ol=new Vn,vs=new O,wn=new Di,Ws=new Di,Zn=new O,Fr=new O,Ur=new O,Xt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gd(e)?js:$s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return ol.lookAt(e),ol.updateMatrix(),this.applyMatrix4(ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new en(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fr.addVectors(this.boundingBox.min,wn.min),Ur.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Fr),this.boundingBox.expandByPoint(Ur)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Fr.addVectors(wn.min,Ws.min),Ur.addVectors(wn.max,Ws.max),wn.expandByPoint(Fr),wn.expandByPoint(Ur)):(wn.expandByPoint(Ws.min),wn.expandByPoint(Ws.max))}wn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Zn.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(e,l),Zn.add(vs)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new O,c[C]=new O;let h=new O,f=new O,u=new O,m=new qe,v=new qe,M=new qe,p=new O,g=new O;function w(C,A,B){l[C]=l[A]=l[B]=1,h.fromBufferAttribute(n,C),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,B),m.fromBufferAttribute(r,C),v.fromBufferAttribute(r,A),M.fromBufferAttribute(r,B),f.sub(h),u.sub(h),v.sub(m),M.sub(m);let G=1/(v.x*M.y-M.x*v.y);isFinite(G)&&(p.copy(f).multiplyScalar(M.y).addScaledVector(u,-v.y).multiplyScalar(G),g.copy(u).multiplyScalar(v.x).addScaledVector(f,-M.x).multiplyScalar(G),o[C].add(p),o[A].add(p),o[B].add(p),c[C].add(g),c[A].add(g),c[B].add(g))}let D=this.groups;D.length===0&&(D=[{start:0,count:e.count}]);for(let C=0,A=D.length;C<A;++C){let B=D[C],G=B.start,I=B.count;for(let k=G,V=Math.min(e.count,G+I);k<V;k+=3)w(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let _=new O,E=new O,S=new O,d=new O;function T(C){S.fromBufferAttribute(s,C),d.copy(S);let A=o[C];_.copy(A),_.sub(S.multiplyScalar(S.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(d.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(d,_).normalize()),E.crossVectors(d,A);let G=E.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,G)}for(let C=0,A=n.count;C<A;++C)l[C]&&T(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,f=new O;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),M=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),m=0,v=0;for(let M=0,p=c.length;M<p;M++){o.isInterleavedBufferAttribute?m=c[M]*o.data.stride+o.offset:m=c[M]*h;for(let g=0;g<h;g++)u[v++]=l[m++]}return new At(u,h,f)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=e(u,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ll=new O,Ud=new O,Od=new tt,pn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ll.subVectors(n,t).cross(Ud.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ll),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Od.getNormalMatrix(e),s=this.coplanarPoint(ll).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bd=0,Ni=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=Fs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wl,this.blendDst=Si,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new at(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new at().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new O,cl=new O,Or=new O,Br=new O,vi=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){cl.copy(e).add(t).multiplyScalar(.5),Or.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(cl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Or),o=Br.dot(this.direction),c=-Br.dot(Or),l=Br.lengthSq(),h=Math.abs(1-a*a),f,u,m,v;if(h>0)if(f=a*c-o,u=a*o-c,v=r*h,f>=0)if(u>=-v)if(u<=v){let M=1/h;f*=M,u*=M,m=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-v?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=v?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(cl).addScaledVector(Or,u),m}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,m=e.z-a.z,v=t.x-a.x,M=t.y-a.y,p=t.z-a.z,g=n.x-a.x,w=n.y-a.y,D=n.z-a.z,_=Math.abs(c),E=Math.abs(l),S=Math.abs(h),d,T,C,A,B,G,I,k,V,te,W,$;if(_>=E&&_>=S?(C=c,G=f,V=v,$=g,c>=0?(d=l,T=h,A=u,B=m,I=M,k=p,te=w,W=D):(d=h,T=l,A=m,B=u,I=p,k=M,te=D,W=w)):E>=S?(C=l,G=u,V=M,$=w,l>=0?(d=h,T=c,A=m,B=f,I=p,k=v,te=D,W=g):(d=c,T=h,A=f,B=m,I=v,k=p,te=g,W=D)):(C=h,G=m,V=p,$=D,h>=0?(d=c,T=l,A=f,B=u,I=v,k=M,te=g,W=w):(d=l,T=c,A=u,B=f,I=M,k=v,te=w,W=g)),C===0)return null;let Y=d/C,ne=T/C,pe=1/C,le=A-Y*G,be=B-ne*G,Z=I-Y*V,xe=k-ne*V,me=te-Y*$,ce=W-ne*$,oe=me*xe-ce*Z,fe=le*ce-be*me,Re=Z*be-xe*le;if(s){if(oe<0||fe<0||Re<0)return null}else if((oe<0||fe<0||Re<0)&&(oe>0||fe>0||Re>0))return null;let Me=oe+fe+Re;if(Me===0)return null;let Be=pe*(oe*G+fe*V+Re*$);return(Me>0?Be<0:Be>0)?null:this.at(Be/Me,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ga=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new at(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Vc=new pt,Ki=new vi,zr=new Qi,Gc=new O,kr=new O,Hr=new O,Vr=new O,Wc=new O,Xc=new O,qc=new O,Gr=new qe,Wr=new qe,Xr=new qe,ul=new Ke,qr=new Ke,Yc=new O,Yr=new O,Rt=class extends Vn{constructor(e=new Xt,t=new ga){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){qr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(ul.fromBufferAttribute(a[l],t),o?qr.addScaledVector(ul,f):qr.addScaledVector(ul.sub(n),f))}n.add(qr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(zr.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(zr,Gc)===null||Ki.origin.distanceToSquared(Gc)>(e.far-e.near)**2))&&(Vc.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,M=u.length;v<M;v++){let p=u[v],g=a[p.materialIndex],w=Math.max(p.start,m.start),D=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let _=w,E=D;_<E;_+=3){let S=o.getX(_),d=o.getX(_+1),T=o.getX(_+2);s=Zr(this,g,e,n,l,h,f,S,d,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let p=v,g=M;p<g;p+=3){let w=o.getX(p),D=o.getX(p+1),_=o.getX(p+2);s=Zr(this,a,e,n,l,h,f,w,D,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,M=u.length;v<M;v++){let p=u[v],g=a[p.materialIndex],w=Math.max(p.start,m.start),D=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let _=w,E=D;_<E;_+=3){let S=_,d=_+1,T=_+2;s=Zr(this,g,e,n,l,h,f,S,d,T),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let p=v,g=M;p<g;p+=3){let w=p,D=p+1,_=p+2;s=Zr(this,a,e,n,l,h,f,w,D,_),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function zd(i,e,t,n,s,r,a,o){let c;if(e.side===gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Bi,o),c===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Yr);return l<t.near||l>t.far?null:{distance:l,point:Yr.clone(),object:i}}function Zr(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,kr),i.getVertexAttribute("position",c,Hr),i.getVertexAttribute("position",l,Vr);let h=zd(i,e,t,n,kr,Hr,Vr,Yc);if(h){let f=new O;Js.getBarycoord(Yc,kr,Hr,Vr,f),s&&(i.getVertexAttribute("uv",o,Gr),i.getVertexAttribute("uv",c,Wr),i.getVertexAttribute("uv",l,Xr),h.uv=new qe().addScaledVector(Gr,f.x).addScaledVector(Wr,f.y).addScaledVector(Xr,f.z)),r&&(i.getVertexAttribute("uv1",o,Gr),i.getVertexAttribute("uv1",c,Wr),i.getVertexAttribute("uv1",l,Xr),h.uv1=new qe().addScaledVector(Gr,f.x).addScaledVector(Wr,f.y).addScaledVector(Xr,f.z)),a&&(i.getVertexAttribute("normal",o,Wc),i.getVertexAttribute("normal",c,Xc),i.getVertexAttribute("normal",l,qc),h.normal=new O().addScaledVector(Wc,f.x).addScaledVector(Xc,f.y).addScaledVector(qc,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new O,materialIndex:0};Js.getNormal(kr,Hr,Vr,u.normal),h.face=u,h.barycoord=f}return h}var xi=class extends sn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=bt,h=bt,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zt=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Ji=new Qi,kd=new qe(.5,.5),Kr=new O,es=class{constructor(e=new pn,t=new pn,n=new pn,s=new pn,r=new pn,a=new pn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],v=r[8],M=r[9],p=r[10],g=r[11],w=r[12],D=r[13],_=r[14],E=r[15];if(s[0].setComponents(l-a,m-h,g-v,E-w).normalize(),s[1].setComponents(l+a,m+h,g+v,E+w).normalize(),s[2].setComponents(l+o,m+f,g+M,E+D).normalize(),s[3].setComponents(l-o,m-f,g-M,E-D).normalize(),n)s[4].setComponents(c,u,p,_).normalize(),s[5].setComponents(l-c,m-u,g-p,E-_).normalize();else if(s[4].setComponents(l-c,m-u,g-p,E-_).normalize(),t===In)s[5].setComponents(l+c,m+u,g+p,E+_).normalize();else if(t===Ys)s[5].setComponents(c,u,p,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){Ji.center.set(0,0,0);let t=kd.distanceTo(e.center);return Ji.radius=.7071067811865476+t,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Kr.x=s.normal.x>0?e.max.x:e.min.x,Kr.y=s.normal.y>0?e.max.y:e.min.y,Kr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zc=new pt,va=class i{constructor(){this.coordinateSystem=In,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(Zc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xa=class extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new at(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kc=new pt,xl=new vi,Jr=new Qi,$r=new O,ts=class extends Vn{constructor(e=new Xt,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jr.copy(n.boundingSphere),Jr.applyMatrix4(s),Jr.radius+=r,e.ray.intersectsSphere(Jr)===!1)return;Kc.copy(s).invert(),xl.copy(e.ray).applyMatrix4(Kc);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let v=u,M=m;v<M;v++){let p=l.getX(v);$r.fromBufferAttribute(f,p),Jc($r,p,c,s,e,t,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=u,M=m;v<M;v++)$r.fromBufferAttribute(f,v),Jc($r,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jc(i,e,t,n,s,r,a){let o=xl.distanceSqToPoint(i);if(o<t){let c=new O;xl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qs=class extends sn{constructor(e=[],t=bi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Gn=class extends sn{constructor(e,t,n=Rn,s,r,a,o=bt,c=bt,l,h=$n,f=1){if(h!==$n&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},er=class extends Gn{constructor(e,t=Rn,n=bi,s,r,a=bt,o=bt,c,l=$n){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Is=class i extends Xt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(h,3)),this.setAttribute("uv",new en(f,2));function v(M,p,g,w,D,_,E,S,d,T,C){let A=_/d,B=E/T,G=_/2,I=E/2,k=S/2,V=d+1,te=T+1,W=0,$=0,Y=new O;for(let ne=0;ne<te;ne++){let pe=ne*B-I;for(let le=0;le<V;le++){let be=le*A-G;Y[M]=be*w,Y[p]=pe*D,Y[g]=k,l.push(Y.x,Y.y,Y.z),Y[M]=0,Y[p]=0,Y[g]=S>0?1:-1,h.push(Y.x,Y.y,Y.z),f.push(le/d),f.push(1-ne/T),W+=1}}for(let ne=0;ne<T;ne++)for(let pe=0;pe<d;pe++){let le=u+pe+V*ne,be=u+pe+V*(ne+1),Z=u+(pe+1)+V*(ne+1),xe=u+(pe+1)+V*ne;c.push(le,be,xe),c.push(be,Z,xe),$+=6}o.addGroup(m,$,C),m+=$,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _a=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new qe:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,c=new pt;for(let m=0;m<=e;m++){let v=m/e;s[m]=this.getTangentAt(v,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(ct(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(ct(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Zl(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var $c=new O,jc=new O,hl=new Zl,dl=new Zl,fl=new Zl,nr=class extends _a{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(jc.subVectors(s[0],s[1]).add(s[0]),l=jc);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($c.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$c),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);M<1e-4&&(M=1),v<1e-4&&(v=M),p<1e-4&&(p=M),hl.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,v,M,p),dl.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,v,M,p),fl.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,v,M,p)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),dl.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),fl.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(hl.calc(c),dl.calc(c),fl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var _i=class i extends Xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,m=[],v=[],M=[],p=[];for(let g=0;g<h;g++){let w=g*u-a;for(let D=0;D<l;D++){let _=D*f-r;v.push(_,-w,0),M.push(0,0,1),p.push(D/o),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let w=0;w<o;w++){let D=w+l*g,_=w+l*(g+1),E=w+1+l*(g+1),S=w+1+l*g;m.push(D,_,S),m.push(_,E,S)}this.setIndex(m),this.setAttribute("position",new en(v,3)),this.setAttribute("normal",new en(M,3)),this.setAttribute("uv",new en(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ir=class i extends Xt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],f=e,u=(t-e)/s,m=new O,v=new qe;for(let M=0;M<=s;M++){for(let p=0;p<=n;p++){let g=r+p/n*a;m.x=f*Math.cos(g),m.y=f*Math.sin(g),c.push(m.x,m.y,m.z),l.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,h.push(v.x,v.y)}f+=u}for(let M=0;M<s;M++){let p=M*(n+1);for(let g=0;g<n;g++){let w=g+p,D=w,_=w+n+1,E=w+n+2,S=w+1;o.push(D,_,S),o.push(_,E,S)}}this.setIndex(o),this.setAttribute("position",new en(c,3)),this.setAttribute("normal",new en(l,3)),this.setAttribute("uv",new en(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var sr=class i extends Xt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],f=[],u=new O,m=new O,v=new O;for(let M=0;M<=n;M++){let p=a+M/n*o;for(let g=0;g<=s;g++){let w=g/s*r;m.x=(e+t*Math.cos(p))*Math.cos(w),m.y=(e+t*Math.cos(p))*Math.sin(w),m.z=t*Math.sin(p),l.push(m.x,m.y,m.z),u.x=e*Math.cos(w),u.y=e*Math.sin(w),v.subVectors(m,u).normalize(),h.push(v.x,v.y,v.z),f.push(g/s),f.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let g=(s+1)*M+p-1,w=(s+1)*(M-1)+p-1,D=(s+1)*(M-1)+p,_=(s+1)*M+p;c.push(g,w,_),c.push(w,D,_)}this.setIndex(c),this.setAttribute("position",new en(l,3)),this.setAttribute("normal",new en(h,3)),this.setAttribute("uv",new en(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qc(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Qc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Hu={clone:rs,merge:dn},Vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vd,this.fragmentShader=Gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new at().setHex(s.value);break;case"v2":this.uniforms[n].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ya=class extends yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ma=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sa=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Fi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ba=class extends Fi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ml,endingEnd:ml}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gl:r=e,o=2*t-n;break;case vl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gl:a=e,c=2*n-t;break;case vl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),M=v*v,p=M*v,g=-u*p+2*u*M-u*v,w=(1+u)*p+(-1.5-2*u)*M+(-.5+u)*v+1,D=(-1-m)*p+(1.5+m)*M+.5*v,_=m*p-m*M;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+w*a[l+E]+D*a[c+E]+_*a[f+E];return r}},wa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},Ea=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ta=class extends Fi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-t)/(s-t),M=1-v;for(let p=0;p!==o;++p)r[p]=a[l+p]*M+a[c+p]*v;return r}let u=o*2,m=e-1;for(let v=0;v!==o;++v){let M=a[l+v],p=a[c+v],g=m*u+v*2,w=f[g],D=f[g+1],_=e*u+v*2,E=h[_],S=h[_+1],d=Xd(n,t,w,E,s);r[v]=Vu(d,M,D,S,p)}return r}};function Vu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Wd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Xd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Vu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Wd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Tn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xs(t,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xs(e.times,Array),values:xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),jr(e.settings)&&(n.settings={inTangents:xs(e.settings.inTangents,Array),outTangents:xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ta(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xs:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break;case pl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xs;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;jr(this.settings)&&(eu(this.settings.inTangents,e),eu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;jr(this.settings)&&(tu(this.settings.inTangents,e),tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&xd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===na,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,m=f+n;for(let v=0;v!==n;++v){let M=t[f+v];if(M!==t[u+v]||M!==t[m+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,jr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function eu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Tn.prototype.ValueTypeName="";Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=da;var Ui=class extends Tn{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Xs;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Aa.prototype.ValueTypeName="color";var Ra=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Ra.prototype.ValueTypeName="number";var Ca=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Qn.slerpFlat(r,0,a,l-o,a,l,c);return r}},rr=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ca(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Oi=class extends Tn{constructor(e,t,n){super(e,t,n)}};Oi.prototype.ValueTypeName="string";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Xs;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Tn{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="vector";var sa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(nu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!nu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function nu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ia=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],v=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gu=new Ia,Ls=class{constructor(e){this.manager=e!==void 0?e:Gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s=new WeakMap,La=class extends Ls{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=sa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=_s.get(a);f===void 0&&(f=[],_s.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=Ts("img");function c(){h(),t&&t(this);let f=_s.get(this)||[];for(let u=0;u<f.length;u++){let m=f[u];m.onLoad&&m.onLoad(this)}_s.delete(this),r.manager.itemEnd(e)}function l(f){h(),s&&s(f),sa.remove(`image:${e}`);let u=_s.get(this)||[];for(let m=0;m<u.length;m++){let v=u[m];v.onError&&v.onError(f)}_s.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),sa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ns=class extends Ls{constructor(e){super(e)}load(e,t,n,s){let r=new sn,a=new La(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Qr=new O,ea=new Qn,Kn=new O,is=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=In,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qr,ea,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,ea,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Qr,ea,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,ea,Kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Li=new O,iu=new qe,su=new qe,Zt=class extends is{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,iu,su),t.subVectors(su,iu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Da=class extends is{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var An=class extends Xt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ys=-90,Ms=1,Ds=class extends Vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(ys,Ms,e,t);s.layers=this.layers,this.add(s);let r=new Zt(ys,Ms,e,t);r.layers=this.layers,this.add(r);let a=new Zt(ys,Ms,e,t);a.layers=this.layers,this.add(a);let o=new Zt(ys,Ms,e,t);o.layers=this.layers,this.add(o);let c=new Zt(ys,Ms,e,t);c.layers=this.layers,this.add(c);let l=new Zt(ys,Ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Na=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Jl="\\[\\]\\.:\\/",qd=new RegExp("["+Jl+"]","g"),$l="[^"+Jl+"]",Yd="[^"+Jl.replace("\\.","")+"]",Zd=/((?:WC+[\/:])*)/.source.replace("WC",$l),Kd=/(WCOD+)?/.source.replace("WCOD",Yd),Jd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$l),$d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$l),jd=new RegExp("^"+Zd+Kd+Jd+$d+"$"),Qd=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],_l=class{constructor(e,t,n){let s=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qd,"")}static parseTrackName(e){let t=jd.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(t.objectIndex)||ta.includes(s)||ta.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=_l;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dv=new Float32Array(1);var ic=class ic{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ic.prototype.isMatrix2=!0;var yl=ic;var mi=ef();function ef(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function tf(i){Math.abs(i)>65504&&$e("DataUtils.toHalfFloat(): Value out of range."),i=ct(i,-65504,65504),mi.floatView[0]=i;let e=mi.uint32View[0],t=e>>23&511;return mi.baseTable[t]+((e&8388607)>>mi.shiftTable[t])}function nf(i){let e=i>>10;return mi.uint32View[0]=mi.mantissaTable[mi.offsetTable[e]+(i&1023)]+mi.exponentTable[e],mi.floatView[0]}var ar=class{static toHalfFloat(e){return tf(e)}static fromHalfFloat(e){return nf(e)}};function jl(i,e,t,n){let s=sf(n);switch(t){case zl:return i*e;case ur:return i*e/s.components*s.byteLength;case ka:return i*e/s.components*s.byteLength;case Hi:return i*e*2/s.components*s.byteLength;case Ha:return i*e*2/s.components*s.byteLength;case kl:return i*e*3/s.components*s.byteLength;case tn:return i*e*4/s.components*s.byteLength;case Va:return i*e*4/s.components*s.byteLength;case hr:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fr:case pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wa:case qa:return Math.max(i,16)*Math.max(e,8)/4;case Ga:case Xa:return Math.max(i,8)*Math.max(e,8)/2;case Ya:case Za:case Ja:case $a:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ka:case mr:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case to:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case no:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case io:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case oo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case fo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case po:case mo:case go:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vo:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case gr:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sf(i){switch(i){case vn:case Fl:return{byteLength:1,components:1};case Us:case Ul:case rn:return{byteLength:2,components:1};case Ba:case za:return{byteLength:2,components:4};case Rn:case Oa:case Mn:return{byteLength:4,components:1};case Ol:case Bl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function af(i){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,f),c.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let v=1;v<u.length;v++){let M=u[m],p=u[v];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++m,u[m]=p)}u.length=m+1;for(let v=0,M=u.length;v<M;v++){let p=u[v];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ff=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pf=`#define PI 3.141592653589793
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
} // validated`,If=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ff=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$f=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,jf=`#ifdef USE_ANISOTROPY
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
#endif`,Qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,sp=`uniform sampler2D dfgLUT;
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
}`,rp=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,Jp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform float backgroundBlurriness;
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Em=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:of,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:uf,alphatest_fragment:hf,alphatest_pars_fragment:df,aomap_fragment:ff,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:vf,beginnormal_vertex:xf,bsdfs:_f,iridescence_fragment:yf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:wf,clipping_planes_vertex:Ef,color_fragment:Tf,color_pars_fragment:Af,color_pars_vertex:Rf,color_vertex:Cf,common:Pf,defaultnormal_vertex:If,displacementmap_pars_vertex:Lf,displacementmap_vertex:Df,emissivemap_fragment:Nf,emissivemap_pars_fragment:Ff,colorspace_fragment:Uf,colorspace_pars_fragment:Of,envmap_fragment:Bf,envmap_common_pars_fragment:zf,envmap_pars_fragment:kf,envmap_pars_vertex:Hf,envmap_physical_pars_fragment:jf,envmap_vertex:Vf,fog_vertex:Gf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Zf,lights_lambert_fragment:Kf,lights_lambert_pars_fragment:Jf,lights_pars_begin:$f,lights_toon_fragment:Qf,lights_toon_pars_fragment:ep,lights_phong_fragment:tp,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:ap,lights_fragment_end:op,lightprobes_pars_fragment:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:hp,logdepthbuf_vertex:dp,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:vp,metalnessmap_pars_fragment:xp,morphinstance_vertex:_p,morphcolor_vertex:yp,morphnormal_vertex:Mp,morphtarget_pars_vertex:Sp,morphtarget_vertex:bp,normal_fragment_begin:wp,normal_fragment_maps:Ep,normal_pars_fragment:Tp,normal_pars_vertex:Ap,normal_vertex:Rp,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Dp,opaque_fragment:Np,packing:Fp,premultiplied_alpha_fragment:Up,project_vertex:Op,dithering_fragment:Bp,dithering_pars_fragment:zp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Gp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Xp,skinbase_vertex:qp,skinning_pars_vertex:Yp,skinning_vertex:Zp,skinnormal_vertex:Kp,specularmap_fragment:Jp,specularmap_pars_fragment:$p,tonemapping_fragment:jp,tonemapping_pars_fragment:Qp,transmission_fragment:em,transmission_pars_fragment:tm,uv_pars_fragment:nm,uv_pars_vertex:im,uv_vertex:sm,worldpos_vertex:rm,background_vert:am,background_frag:om,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:um,cube_frag:hm,depth_vert:dm,depth_frag:fm,distance_vert:pm,distance_frag:mm,equirect_vert:gm,equirect_frag:vm,linedashed_vert:xm,linedashed_frag:_m,meshbasic_vert:ym,meshbasic_frag:Mm,meshlambert_vert:Sm,meshlambert_frag:bm,meshmatcap_vert:wm,meshmatcap_frag:Em,meshnormal_vert:Tm,meshnormal_frag:Am,meshphong_vert:Rm,meshphong_frag:Cm,meshphysical_vert:Pm,meshphysical_frag:Im,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:Nm,points_frag:Fm,shadow_vert:Um,shadow_frag:Om,sprite_vert:Bm,sprite_frag:zm},yr=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qs(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:yi});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),o=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Ft),new Ds(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},bo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new Rt(new Is(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===bi||e.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wo(i,e,t){return new yr(i,{minFilter:Dn,generateMipmaps:e,type:rn,colorSpace:$i,depthBuffer:t})}function Bs(i,e,t){return new yt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:gn,blending:yi,depthTest:!1,depthWrite:!1})}function Wu(i){return Bs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xu(i){return Bs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var km=256,qu=256,Hm=512,ac=class{constructor(e){this._cubeMapGenerator=new bo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yo(6/r),16),km),o=Math.min(2*a,qu),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=wo(a,!1,!1),n.texture.minFilter=Ft);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Vm());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===bi||e.mapping===ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yo(s),qu),Hm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Vm(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var De={common:{diffuse:{value:new at(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new at(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new at(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new at(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},si={basic:{uniforms:dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new at(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:dn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new at(0)},specular:{value:new at(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:dn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new at(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:dn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new at(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:dn([De.points,De.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:dn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:dn([De.common,De.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:dn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:dn([De.sprite,De.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:dn([De.common,De.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:dn([De.lights,De.fog,{color:{value:new at(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};si.physical={uniforms:dn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new at(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new at(0)},specularColor:{value:new at(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Mo={r:0,b:0,g:0},Gm=new pt,dh=new tt;dh.set(-1,0,0,0,1,0,0,0,1);function Wm(i,e,t,n,s,r){let a=new at(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,m=new WeakMap,v=null;function M(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let d=S.mapping;(d===bi||d===ki||d===lr||d===cr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=e.get(S)}return S}function p(E){let S=E.background,d=m.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(E,d));let T=E.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==T){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;v===null&&(v=new ac(i)),d.renderTarget=v.fromTexture(S,T,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=T}return d.renderTarget.texture}function g(E){let S=!1,d=M(E);d===null?D(a,o):d&&d.isColor&&(D(d,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(E,S){let d=M(S);d&&d.isCubeTexture?(l===void 0&&(l=new Rt(new Is(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:rs(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dh),l.material.toneMapped=vt.getTransfer(d.colorSpace)!==Tt,(h!==d||f!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new Rt(new _i(2,2),new yt({name:"BackgroundMaterial",uniforms:rs(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=vt.getTransfer(d.colorSpace)!==Tt,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function D(E,S){E.getRGB(Mo,Kl(i)),t.buffers.color.setClear(Mo.r,Mo.g,Mo.b,S,r)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,D(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,D(a,o)},render:g,addToRenderList:w,dispose:_}}function Xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,G,I,k,V){let te=!1,W=f(B,k,I,G);r!==W&&(r=W,l(r.object)),te=m(B,k,I,V),te&&v(B,k,I,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,_(B,G,I,k),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function f(B,G,I,k){let V=k.wireframe===!0,te=n[G.id];te===void 0&&(te={},n[G.id]=te);let W=B.isInstancedMesh===!0?B.id:0,$=te[W];$===void 0&&($={},te[W]=$);let Y=$[I.id];Y===void 0&&(Y={},$[I.id]=Y);let ne=Y[V];return ne===void 0&&(ne=u(c()),Y[V]=ne),ne}function u(B){let G=[],I=[],k=[];for(let V=0;V<t;V++)G[V]=0,I[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:I,attributeDivisors:k,object:B,attributes:{},index:null}}function m(B,G,I,k){let V=r.attributes,te=G.attributes,W=0,$=I.getAttributes();for(let Y in $)if($[Y].location>=0){let pe=V[Y],le=te[Y];if(le===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(le=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(le=B.instanceColor)),pe===void 0||pe.attribute!==le||le&&pe.data!==le.data)return!0;W++}return r.attributesNum!==W||r.index!==k}function v(B,G,I,k){let V={},te=G.attributes,W=0,$=I.getAttributes();for(let Y in $)if($[Y].location>=0){let pe=te[Y];pe===void 0&&(Y==="instanceMatrix"&&B.instanceMatrix&&(pe=B.instanceMatrix),Y==="instanceColor"&&B.instanceColor&&(pe=B.instanceColor));let le={};le.attribute=pe,pe&&pe.data&&(le.data=pe.data),V[Y]=le,W++}r.attributes=V,r.attributesNum=W,r.index=k}function M(){let B=r.newAttributes;for(let G=0,I=B.length;G<I;G++)B[G]=0}function p(B){g(B,0)}function g(B,G){let I=r.newAttributes,k=r.enabledAttributes,V=r.attributeDivisors;I[B]=1,k[B]===0&&(i.enableVertexAttribArray(B),k[B]=1),V[B]!==G&&(i.vertexAttribDivisor(B,G),V[B]=G)}function w(){let B=r.newAttributes,G=r.enabledAttributes;for(let I=0,k=G.length;I<k;I++)G[I]!==B[I]&&(i.disableVertexAttribArray(I),G[I]=0)}function D(B,G,I,k,V,te,W){W===!0?i.vertexAttribIPointer(B,G,I,V,te):i.vertexAttribPointer(B,G,I,k,V,te)}function _(B,G,I,k){M();let V=k.attributes,te=I.getAttributes(),W=G.defaultAttributeValues;for(let $ in te){let Y=te[$];if(Y.location>=0){let ne=V[$];if(ne===void 0&&($==="instanceMatrix"&&B.instanceMatrix&&(ne=B.instanceMatrix),$==="instanceColor"&&B.instanceColor&&(ne=B.instanceColor)),ne!==void 0){let pe=ne.normalized,le=ne.itemSize,be=e.get(ne);if(be===void 0)continue;let Z=be.buffer,xe=be.type,me=be.bytesPerElement,ce=xe===i.INT||xe===i.UNSIGNED_INT||ne.gpuType===Oa;if(ne.isInterleavedBufferAttribute){let oe=ne.data,fe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,Re=ne.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Me=0;Me<Y.locationSize;Me++)g(Y.location+Me,oe.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Me=0;Me<Y.locationSize;Me++)p(Y.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Me=0;Me<Y.locationSize;Me++)D(Y.location+Me,le/Y.locationSize,xe,pe,fe*me,(Re+le/Y.locationSize*Me)*me,ce)}else{if(ne.isInstancedBufferAttribute){for(let oe=0;oe<Y.locationSize;oe++)g(Y.location+oe,ne.meshPerAttribute);B.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let oe=0;oe<Y.locationSize;oe++)p(Y.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let oe=0;oe<Y.locationSize;oe++)D(Y.location+oe,le/Y.locationSize,xe,pe,le*me,le/Y.locationSize*oe*me,ce)}}else if(W!==void 0){let pe=W[$];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(Y.location,pe);break;case 3:i.vertexAttrib3fv(Y.location,pe);break;case 4:i.vertexAttrib4fv(Y.location,pe);break;default:i.vertexAttrib1fv(Y.location,pe)}}}}w()}function E(){C();for(let B in n){let G=n[B];for(let I in G){let k=G[I];for(let V in k){let te=k[V];for(let W in te)h(te[W].object),delete te[W];delete k[V]}}delete n[B]}}function S(B){if(n[B.id]===void 0)return;let G=n[B.id];for(let I in G){let k=G[I];for(let V in k){let te=k[V];for(let W in te)h(te[W].object),delete te[W];delete k[V]}}delete n[B.id]}function d(B){for(let G in n){let I=n[G];for(let k in I){let V=I[k];if(V[B.id]===void 0)continue;let te=V[B.id];for(let W in te)h(te[W].object),delete te[W];delete V[B.id]}}}function T(B){for(let G in n){let I=n[G],k=B.isInstancedMesh===!0?B.id:0,V=I[k];if(V!==void 0){for(let te in V){let W=V[te];for(let $ in W)h(W[$].object),delete W[$];delete V[te]}delete I[k],Object.keys(I).length===0&&delete n[G]}}}function C(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:p,disableUnusedAttributes:w}}function qm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ym(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==tn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let T=d===rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==vn&&d!==Mn&&!T&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&($e("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:w,maxVaryings:D,maxFragmentUniforms:_,maxSamples:E,samples:S}}function Zm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pn,o=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let v=f.clippingPlanes,M=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||v===null||v.length===0||r&&!p)r?h(null):l();else{let w=r?0:n,D=w*4,_=g.clippingState||null;c.value=_,_=h(v,u,D,m);for(let E=0;E!==D;++E)_[E]=t[E];g.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,m,v){let M=f!==null?f.length:0,p=null;if(M!==0){if(p=c.value,v!==!0||p===null){let g=m+M*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<g)&&(p=new Float32Array(g));for(let D=0,_=m;D!==M;++D,_+=4)a.copy(f[D]).applyMatrix4(w,o),a.normal.toArray(p,_),p[_+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}var Yu=256,Km=3,Jm=20,fh=256,ph=16,$m=3,jm=new O,Qm=new at,Eo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=jm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,M=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,M===null&&(e.background=c.getClearColor(Qm));let p=new Ds(n,s,h);return p.position.copy(o),p.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=v,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Yu,yo(e))}_fromTexture(e,t){e.mapping===bi||e.mapping===ki?this._setSize(e.image.length===0?Yu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wo(e,!1,!1),n=Math.log2(e)-Km;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wo(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e0(),this._integrationMaterial=t0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ph);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$m)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(fh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function e0(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fh}u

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
	`)}function t0(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ph}},`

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
	`)}function n0(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jm}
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
	`)}function i0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===lr||m===cr)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let M=new yr(v.height);return M.fromEquirectangularTexture(i,u),e.set(u,M),u.addEventListener("dispose",l),o(M.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===lr||m===cr,M=m===bi||m===ki;if(v||M){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Eo(i)),p=v?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let w=u.image;return v&&w&&w.height>0||M&&w&&c(w)?(n===null&&(n=new Eo(i)),p=v?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,m){return m===lr?u.mapping=bi:m===cr&&(u.mapping=ki),u}function c(u){let m=0,v=6;for(let M=0;M<v;M++)u[M]!==void 0&&m++;return m===v}function l(u){let m=u.target;m.removeEventListener("dispose",l);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function s0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function r0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let M=r.get(v);M&&(e.remove(M),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(v){let M=v.attributes;for(let p in M)e.update(M[p],i.ARRAY_BUFFER)}function f(v){let M=v.index,p=v.attributes.position,g=0;if(p===void 0)return;let w=M!==null?M.count:p.count-1,D=p.count>=65535?js:$s,_=new D(Math.ceil(w/3)*6,1),E=_.array;if(M!==null){let d=M.array;g=M.version;for(let T=0,C=0;T<w;T+=3){let A=d[T+0],B=d[T+1],G=d[T+2];E[C++]=A,E[C++]=B,E[C++]=B,E[C++]=G,E[C++]=G,E[C++]=A}}else{g=p.version;for(let d=0,T=0;d<w;d+=3){let C=d+0,A=d+1,B=d+2;E[T++]=C,E[T++]=A,E[T++]=A,E[T++]=B,E[T++]=B,E[T++]=C}}_.version=g;let S=r.get(v);S&&e.remove(S),r.set(v,_)}function u(v){let M=r.get(v);if(M){let p=v.index;p!==null&&M.version<p.version&&f(v)}else f(v);return r.get(v)}function m(){for(let v in s){let M=s[v].deref();M!==void 0&&c(M)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function a0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let M=0;for(let p=0;p<m;p++)M+=u[p];t.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function o0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function l0(i,e,t){let n=new WeakMap,s=new Ke;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let C=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],D=0;m===!0&&(D=1),v===!0&&(D=2),M===!0&&(D=3);let _=o.attributes.position.count*D,E=1;_>e.maxTextureSize&&(E=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*E*4*f),d=new Zs(S,_,E,f);d.type=Mn,d.needsUpdate=!0;let T=D*4;for(let A=0;A<f;A++){let B=p[A],G=g[A],I=w[A],k=_*E*4*A;for(let V=0;V<B.count;V++){let te=V*T;m===!0&&(s.fromBufferAttribute(B,V),S[k+te+0]=s.x,S[k+te+1]=s.y,S[k+te+2]=s.z,S[k+te+3]=0),v===!0&&(s.fromBufferAttribute(G,V),S[k+te+4]=s.x,S[k+te+5]=s.y,S[k+te+6]=s.z,S[k+te+7]=0),M===!0&&(s.fromBufferAttribute(I,V),S[k+te+8]=s.x,S[k+te+9]=s.y,S[k+te+10]=s.z,S[k+te+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new qe(_,E)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let M=0;M<l.length;M++)m+=l[M];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function c0(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var u0={[Tl]:"LINEAR_TONE_MAPPING",[Al]:"REINHARD_TONE_MAPPING",[Rl]:"CINEON_TONE_MAPPING",[Cl]:"ACES_FILMIC_TONE_MAPPING",[Il]:"AGX_TONE_MAPPING",[Ll]:"NEUTRAL_TONE_MAPPING",[Pl]:"CUSTOM_TONE_MAPPING"};function h0(i,e,t,n,s,r){let a=new Kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new Xt;h.setAttribute("position",new en([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new en([0,2,0,0,2,0],2));let f=new ya({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Rt(h,f),m=new Da(-1,1,1,-1,0,1),v=null,M=null,p=!1,g,w=null,D=[],_=!1,E=performance.now();this.setSize=function(S,d){a.setSize(S,d),o!==null&&o.setSize(S,d),c!==null&&c.setSize(S,d);for(let T=0;T<D.length;T++){let C=D[T];C.setSize&&C.setSize(S,d)}},this.setEffects=function(S){D=S,_=D.length>0&&D[0].isRenderPass===!0;let d=a.width,T=a.height;D.length>0&&o===null&&(o=new Kt(d,T,{type:rn,depthBuffer:!1,stencilBuffer:!1}),c=new Kt(d,T,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&D.some(A=>A.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Gn(d,T),r===!0&&(l.format=ti,l.type=ss)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let A=0;A<D.length;A++){let B=D[A];B.setSize&&B.setSize(d,T),C&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(S,d){if(p||S.toneMapping===Ln&&D.length===0)return!1;if(w=d,d!==null){let T=d.width,C=d.height;(a.width!==T||a.height!==C)&&this.setSize(T,C)}return _===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ln,!0},this.hasRenderPass=function(){return _},this.end=function(S){S.toneMapping=g,p=!0;let d=performance.now(),T=(d-E)/1e3;E=d;let C=a,A=o;for(let B=0;B<D.length;B++){let G=D[B];G.enabled!==!1&&(G.render(S,A,C,T),G.needsSwap!==!1&&(C=A,A=A===o?c:o))}if(v!==S.outputColorSpace||M!==S.toneMapping){v=S.outputColorSpace,M=S.toneMapping,f.defines={},vt.getTransfer(v)===Tt&&(f.defines.SRGB_TRANSFER="");let B=u0[M];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(w),S.render(u,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var mh=new sn,gh=new Gn(1,1),vh=new er(1),xh=new Zs,_h=new Cs,yh=new Qs,Zu=[],Ku=[],Ju=new Float32Array(16),$u=new Float32Array(9),ju=new Float32Array(4);function zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zu[s];if(r===void 0&&(r=new Float32Array(s),Zu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ao(i,e){let t=Ku[e];t===void 0&&(t=new Int32Array(e),Ku[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function d0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function g0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;ju.set(n),i.uniformMatrix2fv(this.addr,!1,ju),$t(t,n)}}function v0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),$t(t,n)}}function x0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Ju.set(n),i.uniformMatrix4fv(this.addr,!1,Ju),$t(t,n)}}function _0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function M0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function b0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Ro(i){return i.version===0&&(i.compareFunction=Wl,i.needsUpdate=!0),i}function A0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ro(gh):r=mh,t.setTexture2D(e||r,s)}function R0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_h,s)}function C0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ro(vh):r=yh,t.setTextureCube(e||r,s)}function P0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||xh,s)}function I0(i){switch(i){case 5126:return d0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return v0;case 35676:return x0;case 5124:case 35670:return _0;case 35667:case 35671:return y0;case 35668:case 35672:return M0;case 35669:case 35673:return S0;case 5125:return b0;case 36294:return w0;case 36295:return E0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return R0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return P0}}function L0(i,e){i.uniform1fv(this.addr,e)}function D0(i,e){let t=zs(e,this.size,2);i.uniform2fv(this.addr,t)}function N0(i,e){let t=zs(e,this.size,3);i.uniform3fv(this.addr,t)}function F0(i,e){let t=zs(e,this.size,4);i.uniform4fv(this.addr,t)}function U0(i,e){let t=zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function O0(i,e){let t=zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function B0(i,e){let t=zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function z0(i,e){i.uniform1iv(this.addr,e)}function k0(i,e){i.uniform2iv(this.addr,e)}function H0(i,e){i.uniform3iv(this.addr,e)}function V0(i,e){i.uniform4iv(this.addr,e)}function G0(i,e){i.uniform1uiv(this.addr,e)}function W0(i,e){i.uniform2uiv(this.addr,e)}function X0(i,e){i.uniform3uiv(this.addr,e)}function q0(i,e){i.uniform4uiv(this.addr,e)}function Y0(i,e,t){let n=this.cache,s=e.length,r=Ao(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ro(gh):a=mh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Z0(i,e,t){let n=this.cache,s=e.length,r=Ao(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_h,r[a])}function K0(i,e,t){let n=this.cache,s=e.length,r=Ao(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ro(vh):a=yh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function J0(i,e,t){let n=this.cache,s=e.length,r=Ao(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||xh,r[a])}function $0(i){switch(i){case 5126:return L0;case 35664:return D0;case 35665:return N0;case 35666:return F0;case 35674:return U0;case 35675:return O0;case 35676:return B0;case 5124:case 35670:return z0;case 35667:case 35671:return k0;case 35668:case 35672:return H0;case 35669:case 35673:return V0;case 5125:return G0;case 36294:return W0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return Z0;case 35680:case 36300:case 36308:case 36293:return K0;case 36289:case 36303:case 36311:case 36292:return J0}}var oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I0(t.type)}},lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$0(t.type)}},cc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sc=/(\w+)(\])?(\[|\.)?/g;function Qu(i,e){i.seq.push(e),i.map[e.id]=e}function j0(i,e,t){let n=i.name,s=n.length;for(sc.lastIndex=0;;){let r=sc.exec(n),a=sc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Qu(t,l===void 0?new oc(o,i,e):new lc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new cc(o),Qu(t,f)),t=f}}}var Os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);j0(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function eh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q0=37297,eg=0;function tg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var th=new tt;function ng(i){vt._getMatrix(th,vt.workingColorSpace,i);let e=`mat3( ${th.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case qs:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function nh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tg(i.getShaderSource(e),o)}else return r}function ig(i,e){let t=ng(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sg={[Tl]:"Linear",[Al]:"Reinhard",[Rl]:"Cineon",[Cl]:"ACESFilmic",[Il]:"AgX",[Ll]:"Neutral",[Pl]:"Custom"};function rg(i,e){let t=sg[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var So=new O;function ag(){vt.getLuminanceCoefficients(So);let i=So.x.toFixed(4),e=So.y.toFixed(4),t=So.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function lg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function cg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _r(i){return i!==""}function ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function sh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function uc(i){return i.replace(ug,hg)}function hg(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return uc(t)}var dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(i){return i.replace(dg,fg)}function fg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ah(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var pg={[or]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function mg(i){return pg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gg={[ki]:"ENVMAP_MODE_REFRACTION"};function vg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":gg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xg={[El]:"ENVMAP_BLENDING_MULTIPLY",[wu]:"ENVMAP_BLENDING_MIX",[Eu]:"ENVMAP_BLENDING_ADD"};function _g(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xg[i.combine]||"ENVMAP_BLENDING_NONE"}function yg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=mg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vg(t),f=_g(t),u=og(t),m=lg(r),v=s.createProgram(),M,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_r).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(M=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[ah(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ln?"#define TONE_MAPPING":"",t.toneMapping!==Ln?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ln?rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,ig("linearToOutputTexel",t.outputColorSpace),ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),a=uc(a),a=ih(a,t),a=sh(a,t),o=uc(o),o=ih(o,t),o=sh(o,t),a=rh(a),o=rh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=g+M+a,D=g+p+o,_=eh(s,s.VERTEX_SHADER,w),E=eh(s,s.FRAGMENT_SHADER,D);s.attachShader(v,_),s.attachShader(v,E),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(A){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(v)||"",G=s.getShaderInfoLog(_)||"",I=s.getShaderInfoLog(E)||"",k=B.trim(),V=G.trim(),te=I.trim(),W=!0,$=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,_,E);else{let Y=nh(s,_,"vertex"),ne=nh(s,E,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+Y+`
`+ne)}else k!==""?$e("WebGLProgram: Program Info Log:",k):(V===""||te==="")&&($=!1);$&&(A.diagnostics={runnable:W,programLog:k,vertexShader:{log:V,prefix:M},fragmentShader:{log:te,prefix:p}})}s.deleteShader(_),s.deleteShader(E),d=new Os(s,v),T=cg(s,v)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(v,Q0)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=eg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=E,this}var Mg=0,hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dc(e),t.set(e,n)),n}},dc=class{constructor(e){this.id=Mg++,this.code=e,this.usedTimes=0}};function Sg(i){return i===Hi||i===mr||i===gr}function bg(i,e,t,n,s,r){let a=new Ks,o=new hc,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return c.add(d),d===0?"uv":`uv${d}`}function v(d,T,C,A,B,G){let I=A.fog,k=B.geometry,V=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?A.environment:null,te=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,W=e.get(d.envMap||V,te),$=u[d.type],Y=n.precision;d.precision!==null&&(Y=n.getMaxPrecision(d.precision),Y!==d.precision&&$e("WebGLProgram.getParameters:",d.precision,"not supported, using",Y,"instead."));let ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pe=ne!==void 0?ne.length:0,le=0;k.morphAttributes.position!==void 0&&(le=1),k.morphAttributes.normal!==void 0&&(le=2),k.morphAttributes.color!==void 0&&(le=3);let be,Z,xe,me;if($){let Q=si[$];be=Q.vertexShader,Z=Q.fragmentShader}else{be=d.vertexShader,Z=d.fragmentShader;let Q=o.getVertexShaderStage(d),ye=o.getFragmentShaderStage(d);o.update(d,Q,ye),xe=Q.id,me=ye.id}let ce=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),fe=B.isInstancedMesh===!0,Re=B.isBatchedMesh===!0,Me=!!d.map,Be=!!d.matcap,ze=!!W,Pe=ze&&W.isPMREMTexture===!0,Ie=!!d.aoMap,Ue=!!d.lightMap,ht=!!d.bumpMap&&d.wireframe===!1,ke=!!d.normalMap,Je=!!d.displacementMap,Le=!!d.emissiveMap,ot=!!d.metalnessMap,Ct=!!d.roughnessMap,dt=d.anisotropy>0,N=d.clearcoat>0,nt=d.diffuseRoughness>0,Mt=d.dispersion>0,ft=d.retroreflectivity>0,_e=d.iridescence>0,Pt=d.sheen>0,Ce=d.transmission>0,Oe=dt&&!!d.anisotropyMap,R=N&&!!d.clearcoatMap,b=N&&!!d.clearcoatNormalMap,J=N&&!!d.clearcoatRoughnessMap,ve=nt&&!!d.diffuseRoughnessMap,ue=_e&&!!d.iridescenceMap,Se=_e&&!!d.iridescenceThicknessMap,F=Pt&&!!d.sheenColorMap,U=Pt&&!!d.sheenRoughnessMap,H=!!d.specularMap,ie=!!d.specularColorMap,ge=!!d.specularIntensityMap,x=Ce&&!!d.transmissionMap,L=Ce&&!!d.thicknessMap,P=!!d.gradientMap,q=!!d.alphaMap,X=d.alphaTest>0,K=!!d.alphaHash,he=!!d.extensions,re=Ln;d.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(re=i.toneMapping);let Te=Pe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ae={shaderID:$,shaderType:d.type,shaderName:d.name,vertexShader:be,fragmentShader:Z,defines:d.defines,customVertexShaderID:xe,customFragmentShaderID:me,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:Y,batching:Re,batchingColor:Re&&B._colorsTexture!==null,instancing:fe,instancingColor:fe&&B.instanceColor!==null,instancingMorph:fe&&B.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Me,matcap:Be,envMap:ze,envMapMode:ze&&W.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?Te.length-1:null,envMapSize:Pe?Te[0].width:null,aoMap:Ie,lightMap:Ue,bumpMap:ht,normalMap:ke,displacementMap:Je,emissiveMap:Le,normalMapObjectSpace:ke&&d.normalMapType===Ru,normalMapTangentSpace:ke&&d.normalMapType===Hl,packedNormalMap:ke&&d.normalMapType===Hl&&Sg(d.normalMap.format),metalnessMap:ot,roughnessMap:Ct,anisotropy:dt,anisotropyMap:Oe,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:nt,diffuseRoughnessMap:ve,dispersion:Mt,retroreflection:ft,iridescence:_e,iridescenceMap:ue,iridescenceThicknessMap:Se,sheen:Pt,sheenColorMap:F,sheenRoughnessMap:U,specularMap:H,specularColorMap:ie,specularIntensityMap:ge,transmission:Ce,transmissionMap:x,thicknessMap:L,gradientMap:P,opaque:d.transparent===!1&&d.blending===Fs&&d.alphaToCoverage===!1,alphaMap:q,alphaTest:X,alphaHash:K,combine:d.combine,mapUv:Me&&m(d.map.channel),aoMapUv:Ie&&m(d.aoMap.channel),lightMapUv:Ue&&m(d.lightMap.channel),bumpMapUv:ht&&m(d.bumpMap.channel),normalMapUv:ke&&m(d.normalMap.channel),displacementMapUv:Je&&m(d.displacementMap.channel),emissiveMapUv:Le&&m(d.emissiveMap.channel),metalnessMapUv:ot&&m(d.metalnessMap.channel),roughnessMapUv:Ct&&m(d.roughnessMap.channel),anisotropyMapUv:Oe&&m(d.anisotropyMap.channel),clearcoatMapUv:R&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:b&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:F&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:U&&m(d.sheenRoughnessMap.channel),specularMapUv:H&&m(d.specularMap.channel),specularColorMapUv:ie&&m(d.specularColorMap.channel),specularIntensityMapUv:ge&&m(d.specularIntensityMap.channel),transmissionMapUv:x&&m(d.transmissionMap.channel),thicknessMapUv:L&&m(d.thicknessMap.channel),alphaMapUv:q&&m(d.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ke||dt),vertexNormals:!!k.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!k.attributes.uv&&(Me||q),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||k.attributes.normal===void 0&&ke===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:oe,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:le,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Q=>Q.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Me&&d.map.isVideoTexture===!0&&vt.getTransfer(d.map.colorSpace)===Tt,decodeVideoTextureEmissive:Le&&d.emissiveMap.isVideoTexture===!0&&vt.getTransfer(d.emissiveMap.colorSpace)===Tt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Gt,flipSided:d.side===gn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:he&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&d.extensions.multiDraw===!0||Re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ae.vertexUv1s=c.has(1),ae.vertexUv2s=c.has(2),ae.vertexUv3s=c.has(3),c.clear(),ae}function M(d){let T=[];if(d.shaderID?T.push(d.shaderID):(T.push(d.customVertexShaderID),T.push(d.customFragmentShaderID)),d.defines!==void 0)for(let C in d.defines)T.push(C),T.push(d.defines[C]);return d.isRawShaderMaterial===!1&&(p(T,d),g(T,d)),T.push(d.customProgramCacheKey),T.join()}function p(d,T){d.push(T.precision),d.push(T.outputColorSpace),d.push(T.envMapMode),d.push(T.envMapPMREM),d.push(T.envMapMaxLod),d.push(T.envMapSize),d.push(T.mapUv),d.push(T.alphaMapUv),d.push(T.lightMapUv),d.push(T.aoMapUv),d.push(T.bumpMapUv),d.push(T.normalMapUv),d.push(T.displacementMapUv),d.push(T.emissiveMapUv),d.push(T.metalnessMapUv),d.push(T.roughnessMapUv),d.push(T.anisotropyMapUv),d.push(T.clearcoatMapUv),d.push(T.clearcoatNormalMapUv),d.push(T.clearcoatRoughnessMapUv),d.push(T.diffuseRoughnessMapUv),d.push(T.iridescenceMapUv),d.push(T.iridescenceThicknessMapUv),d.push(T.sheenColorMapUv),d.push(T.sheenRoughnessMapUv),d.push(T.specularMapUv),d.push(T.specularColorMapUv),d.push(T.specularIntensityMapUv),d.push(T.transmissionMapUv),d.push(T.thicknessMapUv),d.push(T.combine),d.push(T.fogExp2),d.push(T.sizeAttenuation),d.push(T.morphTargetsCount),d.push(T.numSunLights),d.push(T.numDirLights),d.push(T.numPointLights),d.push(T.numSpotLights),d.push(T.numSpotLightMaps),d.push(T.numHemiLights),d.push(T.numRectAreaLights),d.push(T.numSunLightShadows),d.push(T.numDirLightShadows),d.push(T.numPointLightShadows),d.push(T.numSpotLightShadows),d.push(T.numSpotLightShadowsWithMaps),d.push(T.numLightProbeGrids),d.push(T.shadowMapType),d.push(T.toneMapping),d.push(T.numClippingPlanes),d.push(T.numClipIntersection),d.push(T.depthPacking)}function g(d,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function w(d){let T=u[d.type],C;if(T){let A=si[T];C=Hu.clone(A.uniforms)}else C=d.uniforms;return C}function D(d,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new yg(i,T,d,s),l.push(C),h.set(T,C)),C}function _(d){if(--d.usedTimes===0){let T=l.indexOf(d);l[T]=l[l.length-1],l.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function S(){o.dispose()}return{getParameters:v,getProgramCacheKey:M,getUniforms:w,acquireProgram:D,releaseProgram:_,releaseShaderCache:E,programs:l,dispose:S}}function wg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function oh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function lh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,M,p,g){let w=i[e];return w===void 0?(w={id:u.id,object:u,geometry:m,material:v,materialVariant:a(u),groupOrder:M,renderOrder:u.renderOrder,z:p,group:g},i[e]=w):(w.id=u.id,w.object=u,w.geometry=m,w.material=v,w.materialVariant=a(u),w.groupOrder=M,w.renderOrder=u.renderOrder,w.z=p,w.group=g),e++,w}function c(u,m,v,M,p,g,w){w.reversedDepth===!0&&(p=-p);let D=o(u,m,v,M,p,g);v.transmission>0?n.push(D):v.transparent===!0?s.push(D):t.push(D)}function l(u,m,v,M,p,g){let w=o(u,m,v,M,p,g);v.transmission>0?n.unshift(w):v.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,m){t.length>1&&t.sort(u||Eg),n.length>1&&n.sort(m||oh),s.length>1&&s.sort(m||oh)}function f(){for(let u=e,m=i.length;u<m;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Tg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new lh,i.set(n,[a])):s>=r.length?(a=new lh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new at};break;case"SpotLight":t={position:new O,direction:new O,color:new at,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new at,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new at,groundColor:new at};break;case"RectAreaLight":t={color:new at,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function Rg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cg=0;function Pg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ig(i){let e=new Ag,t=Rg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new pt,a=new pt;function o(l){let h=0,f=0,u=0,m=0,v=0,M=0,p=0,g=0,w=0,D=0,_=0,E=0,S=0,d=0,T=0,C=0;l.sort(Pg);for(let B=0,G=l.length;B<G;B++){let I=l[B],k=I.color,V=I.intensity,te=I.distance,W=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Hi?W=I.shadow.map.texture:W=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=k.r*V,f+=k.g*V,u+=k.b*V;else if(I.isSunLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,ne=t.get(I);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[v]=ne,n.sunShadowMap[v]=W;let pe=Y.getViewportCount();for(let le=0;le<pe;le++)n.sunShadowMatrix[M+le]=Y.getMatrix(le),n.sunShadowCascade[M+le]=Y._cascadeData[le];M+=pe,v++}n.sun[m]=$,m++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,ne=t.get(I);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,n.directionalShadow[p]=ne,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=$,p++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(k).multiplyScalar(V),$.distance=te,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,n.spot[w]=$;let Y=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,Y.updateMatrices(I),I.castShadow&&C++),n.spotLightMatrix[w]=Y.matrix,I.castShadow){let ne=t.get(I);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,n.spotShadow[w]=ne,n.spotShadowMap[w]=W,d++}w++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(k).multiplyScalar(V),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),n.rectArea[D]=$,D++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let Y=I.shadow,ne=t.get(I);ne.shadowIntensity=Y.intensity,ne.shadowBias=Y.bias,ne.shadowNormalBias=Y.normalBias,ne.shadowRadius=Y.radius,ne.shadowMapSize=Y.mapSize,ne.shadowCameraNear=Y.camera.near,ne.shadowCameraFar=Y.camera.far,n.pointShadow[g]=ne,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=I.shadow.matrix,S++}n.point[g]=$,g++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(V),$.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[_]=$,_++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==m||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==w||A.rectAreaLength!==D||A.hemiLength!==_||A.numSunShadows!==v||A.numDirectionalShadows!==E||A.numPointShadows!==S||A.numSpotShadows!==d||A.numSpotMaps!==T)&&(n.sun.length=m,n.directional.length=p,n.spot.length=w,n.rectArea.length=D,n.point.length=g,n.hemi.length=_,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,A.sunLength=m,A.directionalLength=p,A.pointLength=g,A.spotLength=w,A.rectAreaLength=D,A.hemiLength=_,A.numSunShadows=v,A.numDirectionalShadows=E,A.numPointShadows=S,A.numSpotShadows=d,A.numSpotMaps=T,n.version=Cg++)}function c(l,h){let f=0,u=0,m=0,v=0,M=0,p=0,g=h.matrixWorldInverse;for(let w=0,D=l.length;w<D;w++){let _=l[w];if(_.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),f++}else if(_.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(_.isSpotLight){let E=n.spot[v];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),v++}else if(_.isRectAreaLight){let E=n.rectArea[M];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){let E=n.point[m];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(g),m++}else if(_.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(g),p++}}}return{setup:o,setupView:c,state:n}}function ch(i){let e=new Ig(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Lg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ch(i),e.set(s,[o])):r>=a.length?(o=new ch(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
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
}`,Fg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Ug=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],uh=new pt,xr=new O,rc=new O;function Og(i,e,t){let n=new es,s=new qe,r=new qe,a=new Ke,o=new Ma,c=new Sa,l={},h=t.maxTextureSize,f={[Bi]:gn,[gn]:Bi,[Gt]:Gt},u=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:Dg,fragmentShader:Ng}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new Xt;v.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Rt(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=or;let g=this.type;this.render=function(S,d,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ou&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=or);let C=i.getRenderTarget(),A=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),G=i.state;G.setBlending(yi),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let I=g!==this.type;I&&d.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=S.length;k<V;k++){let te=S[k],W=te.shadow;if(W===void 0){$e("WebGLShadowMap:",te,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let $=W.getFrameExtents();s.multiply($),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,W.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||I===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ns){if(te.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Kt(s.x,s.y,{format:Hi,type:rn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),W.map.texture.name=te.name+".shadowMap",W.map.depthTexture=new Gn(s.x,s.y,Mn),W.map.depthTexture.name=te.name+".shadowMapDepth",W.map.depthTexture.format=$n,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bt,W.map.depthTexture.magFilter=bt}else te.isPointLight?(W.map=new yr(s.x),W.map.depthTexture=new er(s.x,Rn)):(W.map=new Kt(s.x,s.y),W.map.depthTexture=new Gn(s.x,s.y,Rn)),W.map.depthTexture.name=te.name+".shadowMap",W.map.depthTexture.format=$n,this.type===or?(W.map.depthTexture.compareFunction=Y?Gl:Vl,W.map.depthTexture.minFilter=Ft,W.map.depthTexture.magFilter=Ft):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=bt,W.map.depthTexture.magFilter=bt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let ne=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();te.isPointLight!==!0&&W.updateMatrices(te,T);let pe=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let le=0;le<ne;le++){let be=W.getCamera(le);if(te.isPointLight){let Z=W.camera,xe=W.matrix,me=te.distance||Z.far;me!==Z.far&&(Z.far=me,Z.updateProjectionMatrix()),xr.setFromMatrixPosition(te.matrixWorld),Z.position.copy(xr),rc.copy(Z.position),rc.add(Fg[le]),Z.up.copy(Ug[le]),Z.lookAt(rc),Z.updateMatrixWorld(),xe.makeTranslation(-xr.x,-xr.y,-xr.z),uh.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),W._frustum.setFromProjectionMatrix(uh,Z.coordinateSystem,Z.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,le),i.clear();else{le===0&&(i.setRenderTarget(W.map),i.clear());let Z=W.getViewport(le);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),G.viewport(a)}n=W.getFrustum(le),_(d,T,be,te,pe,this.type)}W.isPointLightShadow!==!0&&this.type===Ns&&w(W,T),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,A,B)};function w(S,d){let T=e.update(M);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new Kt(s.x,s.y,{format:Hi,type:rn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,T,u,M,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,T,m,M,null)}function D(S,d,T,C){let A=null,B=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(B!==void 0)A=B;else if(A=T.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let G=A.uuid,I=d.uuid,k=l[G];k===void 0&&(k={},l[G]=k);let V=k[I];V===void 0&&(V=A.clone(),k[I]=V,d.addEventListener("dispose",E)),A=V}if(A.visible=d.visible,A.wireframe=d.wireframe,C===Ns?A.side=d.shadowSide!==null?d.shadowSide:d.side:A.side=d.shadowSide!==null?d.shadowSide:f[d.side],A.alphaMap=d.alphaMap,A.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,A.map=d.map,A.clipShadows=d.clipShadows,A.clippingPlanes=d.clippingPlanes,A.clipIntersection=d.clipIntersection,A.displacementMap=d.displacementMap,A.displacementScale=d.displacementScale,A.displacementBias=d.displacementBias,A.wireframeLinewidth=d.wireframeLinewidth,A.linewidth=d.linewidth,T.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let G=i.properties.get(A);G.light=T}return A}function _(S,d,T,C,A,B){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&B===Ns)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let k=e.update(S),V=S.material;if(Array.isArray(V)){let te=k.groups;for(let W=0,$=te.length;W<$;W++){let Y=te[W],ne=V[Y.materialIndex];if(ne&&ne.visible){let pe=D(S,ne,C,B);S.onBeforeShadow(i,S,d,T,k,pe,Y),i.renderBufferDirect(T,null,k,pe,S,Y),S.onAfterShadow(i,S,d,T,k,pe,Y)}}}else if(V.visible){let te=D(S,V,C,B);S.onBeforeShadow(i,S,d,T,k,te,null),i.renderBufferDirect(T,null,k,te,S,null),S.onAfterShadow(i,S,d,T,k,te,null)}}let I=S.children;for(let k=0,V=I.length;k<V;k++)_(I[k],d,T,C,A,B)}function E(S){S.target.removeEventListener("dispose",E);for(let T in l){let C=l[T],A=S.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function Bg(i,e){function t(){let x=!1,L=new Ke,P=null,q=new Ke(0,0,0,0);return{setMask:function(X){P!==X&&!x&&(i.colorMask(X,X,X,X),P=X)},setLocked:function(X){x=X},setClear:function(X,K,he,re,Te){Te===!0&&(X*=re,K*=re,he*=re),L.set(X,K,he,re),q.equals(L)===!1&&(i.clearColor(X,K,he,re),q.copy(L))},reset:function(){x=!1,P=null,q.set(-1,0,0,0)}}}function n(){let x=!1,L=!1,P=null,q=null,X=null;return{setReversed:function(K){if(L!==K){let he=e.get("EXT_clip_control");K?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),L=K;let re=X;X=null,this.setClear(re)}},getReversed:function(){return L},setTest:function(K){K?oe(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(K){P!==K&&!x&&(i.depthMask(K),P=K)},setFunc:function(K){if(L&&(K=zu[K]),q!==K){switch(K){case ra:i.depthFunc(i.NEVER);break;case bs:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=K}},setLocked:function(K){x=K},setClear:function(K){X!==K&&(X=K,L&&(K=1-K),i.clearDepth(K))},reset:function(){x=!1,P=null,q=null,X=null,L=!1}}}function s(){let x=!1,L=null,P=null,q=null,X=null,K=null,he=null,re=null,Te=null;return{setTest:function(ae){x||(ae?oe(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(ae){L!==ae&&!x&&(i.stencilMask(ae),L=ae)},setFunc:function(ae,Q,ye){(P!==ae||q!==Q||X!==ye)&&(i.stencilFunc(ae,Q,ye),P=ae,q=Q,X=ye)},setOp:function(ae,Q,ye){(K!==ae||he!==Q||re!==ye)&&(i.stencilOp(ae,Q,ye),K=ae,he=Q,re=ye)},setLocked:function(ae){x=ae},setClear:function(ae){Te!==ae&&(i.clearStencil(ae),Te=ae)},reset:function(){x=!1,L=null,P=null,q=null,X=null,K=null,he=null,re=null,Te=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,v=[],M=null,p=!1,g=null,w=null,D=null,_=null,E=null,S=null,d=null,T=new at(0,0,0),C=0,A=!1,B=null,G=null,I=null,k=null,V=null,te=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,$=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=$>=1):Y.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=$>=2);let ne=null,pe={},le=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),Z=new Ke().fromArray(le),xe=new Ke().fromArray(be);function me(x,L,P,q){let X=new Uint8Array(4),K=i.createTexture();i.bindTexture(x,K),i.texParameteri(x,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(x,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<P;he++)x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,X):i.texImage2D(L+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,X);return K}let ce={};ce[i.TEXTURE_2D]=me(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(ws),ke(!1),Je(Ml),oe(i.CULL_FACE),Ue(yi);function oe(x){h[x]!==!0&&(i.enable(x),h[x]=!0)}function fe(x){h[x]!==!1&&(i.disable(x),h[x]=!1)}function Re(x,L){return x===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===L&&u[i.READ_FRAMEBUFFER]===L?!1:(i.bindFramebuffer(i.FRAMEBUFFER,L),u[i.DRAW_FRAMEBUFFER]=L,u[i.READ_FRAMEBUFFER]=L,!0):u[x]===L?!1:(i.bindFramebuffer(x,L),u[x]=L,!0)}function Me(x){return x===i.FRAMEBUFFER&&(x=i.DRAW_FRAMEBUFFER),u[x]||null}function Be(x,L){let P=v,q=!1;if(x){P=m.get(L),P===void 0&&(P=[],m.set(L,P));let X=x.textures;if(P.length!==X.length||P[0]!==i.COLOR_ATTACHMENT0){for(let K=0,he=X.length;K<he;K++)P[K]=i.COLOR_ATTACHMENT0+K;P.length=X.length,q=!0}}else P[0]!==i.BACK&&(P[0]=i.BACK,q=!0);q&&i.drawBuffers(P)}function ze(x){return M!==x?(i.useProgram(x),M=x,!0):!1}let Pe={[Mi]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[cu]:i.FUNC_REVERSE_SUBTRACT};Pe[uu]=i.MIN,Pe[hu]=i.MAX;let Ie={[du]:i.ZERO,[Wn]:i.ONE,[fu]:i.SRC_COLOR,[wl]:i.SRC_ALPHA,[_u]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[mu]:i.DST_ALPHA,[pu]:i.ONE_MINUS_SRC_COLOR,[Si]:i.ONE_MINUS_SRC_ALPHA,[xu]:i.ONE_MINUS_DST_COLOR,[gu]:i.ONE_MINUS_DST_ALPHA,[yu]:i.CONSTANT_COLOR,[Mu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[bu]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(x,L,P,q,X,K,he,re,Te,ae){if(x===yi){p===!0&&(fe(i.BLEND),p=!1);return}if(p===!1&&(oe(i.BLEND),p=!0),x!==zi){if(x!==g||ae!==A){if((w!==Mi||E!==Mi)&&(i.blendEquation(i.FUNC_ADD),w=Mi,E=Mi),ae)switch(x){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFunc(i.ONE,i.ONE);break;case Sl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",x);break}else switch(x){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sl:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bl:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",x);break}D=null,_=null,S=null,d=null,T.set(0,0,0),C=0,g=x,A=ae}return}X=X||L,K=K||P,he=he||q,(L!==w||X!==E)&&(i.blendEquationSeparate(Pe[L],Pe[X]),w=L,E=X),(P!==D||q!==_||K!==S||he!==d)&&(i.blendFuncSeparate(Ie[P],Ie[q],Ie[K],Ie[he]),D=P,_=q,S=K,d=he),(re.equals(T)===!1||Te!==C)&&(i.blendColor(re.r,re.g,re.b,Te),T.copy(re),C=Te),g=x,A=!1}function ht(x,L){x.side===Gt?fe(i.CULL_FACE):oe(i.CULL_FACE);let P=x.side===gn;L&&(P=!P),ke(P),x.blending===Fs&&x.transparent===!1?Ue(yi):Ue(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),a.setFunc(x.depthFunc),a.setTest(x.depthTest),a.setMask(x.depthWrite),r.setMask(x.colorWrite);let q=x.stencilWrite;o.setTest(q),q&&(o.setMask(x.stencilWriteMask),o.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),o.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),ot(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(x){B!==x&&(x?i.frontFace(i.CW):i.frontFace(i.CCW),B=x)}function Je(x){x!==ru?(oe(i.CULL_FACE),x!==G&&(x===Ml?i.cullFace(i.BACK):x===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),G=x}function Le(x){x!==I&&(W&&i.lineWidth(x),I=x)}function ot(x,L,P){x?(oe(i.POLYGON_OFFSET_FILL),(k!==L||V!==P)&&(k=L,V=P,a.getReversed()&&(L=-L,P=-P),i.polygonOffset(L,P))):fe(i.POLYGON_OFFSET_FILL)}function Ct(x){x?oe(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function dt(x){x===void 0&&(x=i.TEXTURE0+te-1),ne!==x&&(i.activeTexture(x),ne=x)}function N(x,L,P){P===void 0&&(ne===null?P=i.TEXTURE0+te-1:P=ne);let q=pe[P];q===void 0&&(q={type:void 0,texture:void 0},pe[P]=q),(q.type!==x||q.texture!==L)&&(ne!==P&&(i.activeTexture(P),ne=P),i.bindTexture(x,L||ce[x]),q.type=x,q.texture=L)}function nt(){let x=pe[ne];x!==void 0&&x.type!==void 0&&(i.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(x){je("WebGLState:",x)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(x){je("WebGLState:",x)}}function _e(){try{i.texSubImage2D(...arguments)}catch(x){je("WebGLState:",x)}}function Pt(){try{i.texSubImage3D(...arguments)}catch(x){je("WebGLState:",x)}}function Ce(){try{i.compressedTexSubImage2D(...arguments)}catch(x){je("WebGLState:",x)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(x){je("WebGLState:",x)}}function R(){try{i.texStorage2D(...arguments)}catch(x){je("WebGLState:",x)}}function b(){try{i.texStorage3D(...arguments)}catch(x){je("WebGLState:",x)}}function J(){try{i.texImage2D(...arguments)}catch(x){je("WebGLState:",x)}}function ve(){try{i.texImage3D(...arguments)}catch(x){je("WebGLState:",x)}}function ue(x){return f[x]!==void 0?f[x]:i.getParameter(x)}function Se(x,L){f[x]!==L&&(i.pixelStorei(x,L),f[x]=L)}function F(x){Z.equals(x)===!1&&(i.scissor(x.x,x.y,x.z,x.w),Z.copy(x))}function U(x){xe.equals(x)===!1&&(i.viewport(x.x,x.y,x.z,x.w),xe.copy(x))}function H(x,L){let P=l.get(L);P===void 0&&(P=new WeakMap,l.set(L,P));let q=P.get(x);q===void 0&&(q=i.getUniformBlockIndex(L,x.name),i.uniformBlockBinding(L,q,q),P.set(x,q))}function ie(x,L,P){let X=l.get(L).get(x);c[X]!==P&&(i.bindBufferBase(i.UNIFORM_BUFFER,X,P),c[X]=P)}function ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ne=null,pe={},u={},c={},m=new WeakMap,v=[],M=null,p=!1,g=null,w=null,D=null,_=null,E=null,S=null,d=null,T=new at(0,0,0),C=0,A=!1,B=null,G=null,I=null,k=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:fe,bindFramebuffer:Re,getBoundFramebuffer:Me,drawBuffers:Be,useProgram:ze,setBlending:Ue,setMaterial:ht,setFlipSided:ke,setCullFace:Je,setLineWidth:Le,setPolygonOffset:ot,setScissorTest:Ct,activeTexture:dt,bindTexture:N,unbindTexture:nt,compressedTexImage2D:Mt,compressedTexImage3D:ft,texImage2D:J,texImage3D:ve,pixelStorei:Se,getParameter:ue,updateUBOMapping:H,uniformBlockBinding:ie,texStorage2D:R,texStorage3D:b,texSubImage2D:_e,texSubImage3D:Pt,compressedTexSubImage2D:Ce,compressedTexSubImage3D:Oe,scissor:F,viewport:U,reset:ge}}function zg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qe,h=new WeakMap,f=new Set,u,m=new WeakMap,v=new Set,M=new FinalizationRegistry(R=>v.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,b){return p?new OffscreenCanvas(R,b):Ts("canvas")}function w(R,b,J){let ve=1,ue=Oe(R);if((ue.width>J||ue.height>J)&&(ve=J/Math.max(ue.width,ue.height)),ve<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Se=Math.floor(ve*ue.width),F=Math.floor(ve*ue.height);u===void 0&&(u=g(Se,F));let U=b?g(Se,F):u;return U.width=Se,U.height=F,U.getContext("2d").drawImage(R,0,0,Se,F),$e("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Se+"x"+F+")."),U}else return"data"in R&&$e("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),R;return R}function D(R){return R.type===Mn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function _(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,b,J,ve,ue,Se=!1){if(R!==null){if(i[R]!==void 0)return i[R];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let F;ve&&(F=e.get("EXT_texture_norm16"),F||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let U=b;if(b===i.RED&&(J===i.FLOAT&&(U=i.R32F),J===i.HALF_FLOAT&&(U=i.R16F),J===i.UNSIGNED_BYTE&&(U=i.R8),J===i.UNSIGNED_SHORT&&F&&(U=F.R16_EXT),J===i.SHORT&&F&&(U=F.R16_SNORM_EXT)),b===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(U=i.R8UI),J===i.UNSIGNED_SHORT&&(U=i.R16UI),J===i.UNSIGNED_INT&&(U=i.R32UI),J===i.BYTE&&(U=i.R8I),J===i.SHORT&&(U=i.R16I),J===i.INT&&(U=i.R32I)),b===i.RG&&(J===i.FLOAT&&(U=i.RG32F),J===i.HALF_FLOAT&&(U=i.RG16F),J===i.UNSIGNED_BYTE&&(U=i.RG8),J===i.UNSIGNED_SHORT&&F&&(U=F.RG16_EXT),J===i.SHORT&&F&&(U=F.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(U=i.RG8UI),J===i.UNSIGNED_SHORT&&(U=i.RG16UI),J===i.UNSIGNED_INT&&(U=i.RG32UI),J===i.BYTE&&(U=i.RG8I),J===i.SHORT&&(U=i.RG16I),J===i.INT&&(U=i.RG32I)),b===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(U=i.RGB8UI),J===i.UNSIGNED_SHORT&&(U=i.RGB16UI),J===i.UNSIGNED_INT&&(U=i.RGB32UI),J===i.BYTE&&(U=i.RGB8I),J===i.SHORT&&(U=i.RGB16I),J===i.INT&&(U=i.RGB32I)),b===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(U=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(U=i.RGBA16UI),J===i.UNSIGNED_INT&&(U=i.RGBA32UI),J===i.BYTE&&(U=i.RGBA8I),J===i.SHORT&&(U=i.RGBA16I),J===i.INT&&(U=i.RGBA32I)),b===i.RGB&&(J===i.UNSIGNED_SHORT&&F&&(U=F.RGB16_EXT),J===i.SHORT&&F&&(U=F.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(U=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(U=i.R11F_G11F_B10F)),b===i.RGBA){let H=Se?qs:vt.getTransfer(ue);J===i.FLOAT&&(U=i.RGBA32F),J===i.HALF_FLOAT&&(U=i.RGBA16F),J===i.UNSIGNED_BYTE&&(U=H===Tt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&F&&(U=F.RGBA16_EXT),J===i.SHORT&&F&&(U=F.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(U=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(U=i.RGB5_A1)}return(U===i.R16F||U===i.R32F||U===i.RG16F||U===i.RG32F||U===i.RGBA16F||U===i.RGBA32F)&&e.get("EXT_color_buffer_float"),U}function d(R,b){let J;return R?b===null||b===Rn||b===ss?J=i.DEPTH24_STENCIL8:b===Mn?J=i.DEPTH32F_STENCIL8:b===Us&&(J=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Rn||b===ss?J=i.DEPTH_COMPONENT24:b===Mn?J=i.DEPTH_COMPONENT32F:b===Us&&(J=i.DEPTH_COMPONENT16),J}function T(R,b){return D(R)===!0||R.isFramebufferTexture&&R.minFilter!==bt&&R.minFilter!==Ft?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function C(R){let b=new WeakRef(R);n.get(R).__ref=b,v.add(b),M.register(R,b,b)}function A(R){let b=n.get(R).__ref;b!==void 0&&(v.delete(b),M.unregister(b))}function B(R){I(R.target)}function G(R){k(R.target)}function I(R){R.removeEventListener("dispose",B),A(R),te(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&f.delete(R)}function k(R){R.removeEventListener("dispose",G),A(R),$(R)}function V(){for(let R of v){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):I(b))}v.clear(),f.clear()}function te(R){let b=n.get(R);if(b.__webglInit===void 0)return;let J=R.source,ve=m.get(J);if(ve){let ue=ve[b.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&W(R),Object.keys(ve).length===0&&m.delete(J)}n.remove(R)}function W(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let J=R.source,ve=m.get(J);delete ve[b.__cacheKey],a.memory.textures--}function $(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let J=R.depthTexture;if(J&&J.renderTarget===R&&I(J),R.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(b.__webglFramebuffer[ue]))for(let Se=0;Se<b.__webglFramebuffer[ue].length;Se++)i.deleteFramebuffer(b.__webglFramebuffer[ue][Se]);else i.deleteFramebuffer(b.__webglFramebuffer[ue]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ue])}else{if(Array.isArray(b.__webglFramebuffer))for(let ue=0;ue<b.__webglFramebuffer.length;ue++)i.deleteFramebuffer(b.__webglFramebuffer[ue]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ue=0;ue<b.__webglColorRenderbuffer.length;ue++)b.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ue]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ve=R.textures;for(let ue=0,Se=ve.length;ue<Se;ue++){let F=n.get(ve[ue]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),a.memory.textures--),n.remove(ve[ue])}n.remove(R)}let Y=0;function ne(){Y=0}function pe(){return Y}function le(R){Y=R}function be(){let R=Y;return R>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,R}function Z(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function xe(R,b){let J=n.get(R);if(R.isVideoTexture&&Pt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){let ve=R.image;if(ve===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(J,R,b);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+b)}function me(R,b){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){Ue(J,R,b);return}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+b)}function ce(R,b){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){Ue(J,R,b);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+b)}function oe(R,b){let J=n.get(R);if(R.version>0&&J.__version!==R.version){ht(J,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+b)}let fe={[Es]:i.REPEAT,[Pn]:i.CLAMP_TO_EDGE,[ha]:i.MIRRORED_REPEAT},Re={[bt]:i.NEAREST,[Ua]:i.NEAREST_MIPMAP_NEAREST,[Nl]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[Tu]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},Me={[Pu]:i.NEVER,[Wl]:i.ALWAYS,[Iu]:i.LESS,[Vl]:i.LEQUAL,[Lu]:i.EQUAL,[Gl]:i.GEQUAL,[Du]:i.GREATER,[Nu]:i.NOTEQUAL};function Be(R,b){let J=b.magFilter,ve=b.minFilter;if(b.type===Mn&&b.format!==$n&&b.format!==ti&&e.has("OES_texture_float_linear")===!1&&((J!==bt||ve!==bt&&ve!==Ua)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=bt,ve=ve!==bt&&ve!==Ft&&b.mipmaps.length>0?Ua:bt),i.texParameteri(R,i.TEXTURE_WRAP_S,fe[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,fe[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,fe[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Re[J]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Re[ve]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Me[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===bt||b.minFilter!==Nl&&b.minFilter!==Dn||b.type===Mn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ze(R,b){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",B),C(b));let ve=b.source,ue=m.get(ve);ue===void 0&&(ue={},m.set(ve,ue));let Se=Z(b);if(Se!==R.__cacheKey){ue[Se]===void 0&&(ue[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ue[Se].usedTimes++;let F=ue[R.__cacheKey];F!==void 0&&(ue[R.__cacheKey].usedTimes--,F.usedTimes===0&&W(b)),R.__cacheKey=Se,R.__webglTexture=ue[Se].texture}return J}function Pe(R,b,J){return Math.floor(Math.floor(R/J)/b)}function Ie(R,b,J,ve){let Se=R.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,J,ve,b.data);else{Se.sort((ge,x)=>ge.start-x.start);let F=0;for(let ge=1;ge<Se.length;ge++){let x=Se[F],L=Se[ge],P=x.start+x.count,q=Pe(L.start,b.width,4),X=Pe(x.start,b.width,4);L.start<=P+1&&q===X&&Pe(L.start+L.count-1,b.width,4)===q?x.count=Math.max(x.count,L.start+L.count-x.start):(++F,Se[F]=L)}Se.length=F+1;let U=t.getParameter(i.UNPACK_ROW_LENGTH),H=t.getParameter(i.UNPACK_SKIP_PIXELS),ie=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ge=0,x=Se.length;ge<x;ge++){let L=Se[ge],P=Math.floor(L.start/4),q=Math.ceil(L.count/4),X=P%b.width,K=Math.floor(P/b.width),he=q,re=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,K),t.texSubImage2D(i.TEXTURE_2D,0,X,K,he,re,J,ve,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,U),t.pixelStorei(i.UNPACK_SKIP_PIXELS,H),t.pixelStorei(i.UNPACK_SKIP_ROWS,ie)}}function Ue(R,b,J){let ve=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ve=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ve=i.TEXTURE_3D);let ue=ze(R,b),Se=b.source;t.bindTexture(ve,R.__webglTexture,i.TEXTURE0+J);let F=n.get(Se);if(Se.version!==F.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let re=vt.getPrimaries(vt.workingColorSpace),Te=b.colorSpace===nn?null:vt.getPrimaries(b.colorSpace),ae=b.colorSpace===nn||re===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let H=w(b.image,!1,s.maxTextureSize);H=Ce(b,H);let ie=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),x=S(b.internalFormat,ie,ge,b.normalized,b.colorSpace,b.isVideoTexture);Be(ve,b);let L,P=b.mipmaps,q=b.isVideoTexture!==!0,X=F.__version===void 0||ue===!0,K=Se.dataReady,he=T(b,H);if(b.isDepthTexture)x=d(b.format===ti,b.type),X&&(q?t.texStorage2D(i.TEXTURE_2D,1,x,H.width,H.height):t.texImage2D(i.TEXTURE_2D,0,x,H.width,H.height,0,ie,ge,null));else if(b.isDataTexture)if(P.length>0){q&&X&&t.texStorage2D(i.TEXTURE_2D,he,x,P[0].width,P[0].height);for(let re=0,Te=P.length;re<Te;re++)L=P[re],q?K&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,L.width,L.height,ie,ge,L.data):t.texImage2D(i.TEXTURE_2D,re,x,L.width,L.height,0,ie,ge,L.data);b.generateMipmaps=!1}else q?(X&&t.texStorage2D(i.TEXTURE_2D,he,x,H.width,H.height),K&&Ie(b,H,ie,ge)):t.texImage2D(i.TEXTURE_2D,0,x,H.width,H.height,0,ie,ge,H.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){q&&X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,x,P[0].width,P[0].height,H.depth);for(let re=0,Te=P.length;re<Te;re++)if(L=P[re],b.format!==tn)if(ie!==null)if(q){if(K)if(b.layerUpdates.size>0){let ae=jl(L.width,L.height,b.format,b.type);for(let Q of b.layerUpdates){let ye=L.data.subarray(Q*ae/L.data.BYTES_PER_ELEMENT,(Q+1)*ae/L.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Q,L.width,L.height,1,ie,ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,L.width,L.height,H.depth,ie,L.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,x,L.width,L.height,H.depth,0,L.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?K&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,L.width,L.height,H.depth,ie,ge,L.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,x,L.width,L.height,H.depth,0,ie,ge,L.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{q&&X&&t.texStorage2D(i.TEXTURE_2D,he,x,P[0].width,P[0].height);for(let re=0,Te=P.length;re<Te;re++)L=P[re],b.format!==tn?ie!==null?q?K&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,L.width,L.height,ie,L.data):t.compressedTexImage2D(i.TEXTURE_2D,re,x,L.width,L.height,0,L.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?K&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,L.width,L.height,ie,ge,L.data):t.texImage2D(i.TEXTURE_2D,re,x,L.width,L.height,0,ie,ge,L.data)}else if(b.isDataArrayTexture)if(q){if(X&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,x,H.width,H.height,H.depth),K)if(b.layerUpdates.size>0){let re=jl(H.width,H.height,b.format,b.type);for(let Te of b.layerUpdates){let ae=H.data.subarray(Te*re/H.data.BYTES_PER_ELEMENT,(Te+1)*re/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,H.width,H.height,1,ie,ge,ae)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,ie,ge,H.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,x,H.width,H.height,H.depth,0,ie,ge,H.data);else if(b.isData3DTexture)q?(X&&t.texStorage3D(i.TEXTURE_3D,he,x,H.width,H.height,H.depth),K&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,ie,ge,H.data)):t.texImage3D(i.TEXTURE_3D,0,x,H.width,H.height,H.depth,0,ie,ge,H.data);else if(b.isFramebufferTexture){if(X)if(q)t.texStorage2D(i.TEXTURE_2D,he,x,H.width,H.height);else{let re=H.width,Te=H.height;for(let ae=0;ae<he;ae++)t.texImage2D(i.TEXTURE_2D,ae,x,re,Te,0,ie,ge,null),re>>=1,Te>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let re=i.canvas;if(re.getAttribute("content")!=="drawable"&&re.setAttribute("content","drawable"),H.hasAttribute("drawable")||H.setAttribute("drawable",""),H.parentNode!==re){re.appendChild(H),f.add(b),re.onpaint=ye=>{let Ne=ye.changedElements;for(let rt of f)Ne.includes(rt.image)&&(rt.needsUpdate=!0)},re.requestPaint();return}let Te;try{Te=re.getElementImageDefaultSize(H)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;re.requestPaint();return}let ae=Math.ceil(Te.width),Q=Math.ceil(Te.height);if(ae===0||Q===0)return;(X||R.__width!==ae||R.__height!==Q)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ae,Q,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=ae,R.__height=Q),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,H,{width:ae,height:Q}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(P.length>0){if(q&&X){let re=Oe(P[0]);t.texStorage2D(i.TEXTURE_2D,he,x,re.width,re.height)}for(let re=0,Te=P.length;re<Te;re++)L=P[re],q?K&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,ie,ge,L):t.texImage2D(i.TEXTURE_2D,re,x,ie,ge,L);b.generateMipmaps=!1}else if(q){if(X){let re=Oe(H);t.texStorage2D(i.TEXTURE_2D,he,x,re.width,re.height)}K&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,ge,H)}else t.texImage2D(i.TEXTURE_2D,0,x,ie,ge,H);D(b)&&b.mipmapsAutoUpdate===!0&&_(ve),F.__version=Se.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ht(R,b,J){if(b.image.length!==6)return;let ve=ze(R,b),ue=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+J);let Se=n.get(ue);if(ue.version!==Se.__version||ve===!0){t.activeTexture(i.TEXTURE0+J);let F=vt.getPrimaries(vt.workingColorSpace),U=b.colorSpace===nn?null:vt.getPrimaries(b.colorSpace),H=b.colorSpace===nn||F===U?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,H);let ie=b.isCompressedTexture||b.image[0].isCompressedTexture,ge=b.image[0]&&b.image[0].isDataTexture,x=[];for(let Q=0;Q<6;Q++)!ie&&!ge?x[Q]=w(b.image[Q],!0,s.maxCubemapSize):x[Q]=ge?b.image[Q].image:b.image[Q],x[Q]=Ce(b,x[Q]);let L=x[0],P=r.convert(b.format,b.colorSpace),q=r.convert(b.type),X=S(b.internalFormat,P,q,b.normalized,b.colorSpace),K=b.isVideoTexture!==!0,he=Se.__version===void 0||ve===!0,re=ue.dataReady,Te=T(b,L);Be(i.TEXTURE_CUBE_MAP,b);let ae;if(b.isDepthTexture){if(X=d(b.format===ti,b.type),he)if(K)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,L.width,L.height);else for(let Q=0;Q<6;Q++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,X,L.width,L.height,0,P,q,null)}else if(ie){K&&he&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,X,L.width,L.height);for(let Q=0;Q<6;Q++){ae=x[Q].mipmaps;for(let ye=0;ye<ae.length;ye++){let Ne=ae[ye];b.format!==tn?P!==null?K?re&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,Ne.width,Ne.height,P,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,X,Ne.width,Ne.height,0,Ne.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):K?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,0,0,Ne.width,Ne.height,P,q,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye,X,Ne.width,Ne.height,0,P,q,Ne.data)}}}else{if(ae=b.mipmaps,K&&he){ae.length>0&&Te++;let Q=Oe(x[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,X,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ge){K?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,x[Q].width,x[Q].height,P,q,x[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,X,x[Q].width,x[Q].height,0,P,q,x[Q].data);for(let ye=0;ye<ae.length;ye++){let rt=ae[ye].image[Q].image;K?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,rt.width,rt.height,P,q,rt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,X,rt.width,rt.height,0,P,q,rt.data)}}else{K?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,P,q,x[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,X,P,q,x[Q]);for(let ye=0;ye<ae.length;ye++){let Ne=ae[ye];K?re&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,0,0,P,q,Ne.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ye+1,X,P,q,Ne.image[Q])}}}D(b)&&b.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Se.__version=ue.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ke(R,b,J,ve,ue,Se){let F=r.convert(J.format,J.colorSpace),U=r.convert(J.type),H=S(J.internalFormat,F,U,J.normalized,J.colorSpace),ie=n.get(b),ge=n.get(J);if(ge.__renderTarget=b,!ie.__hasExternalTextures){let x=Math.max(1,b.width>>Se),L=Math.max(1,b.height>>Se);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Se,H,x,L,b.depth,0,F,U,null):t.texImage2D(ue,Se,H,x,L,0,F,U,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,ue,ge.__webglTexture,0,ft(b)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ve,ue,ge.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(R,b,J){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let ve=b.depthTexture,ue=ve&&ve.isDepthTexture?ve.type:null,Se=d(b.stencilBuffer,ue),F=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(b),Se,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(b),Se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Se,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,R)}else{let ve=b.textures;for(let ue=0;ue<ve.length;ue++){let Se=ve[ue],F=r.convert(Se.format,Se.colorSpace),U=r.convert(Se.type),H=S(Se.internalFormat,F,U,Se.normalized,Se.colorSpace);_e(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(b),H,b.width,b.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(b),H,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,H,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Le(R,b,J){let ve=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(b.depthTexture);ue.__renderTarget=b;let Se=ve?b.depthTexture.image[0]:b.depthTexture.image;(!ue.__webglTexture||Se.width!==b.width||Se.height!==b.height)&&(Se.width=b.width,Se.height=b.height,b.depthTexture.needsUpdate=!0),ve?oe(b.depthTexture,0):xe(b.depthTexture,0);let F=ue.__webglTexture,U=ft(b),H=ve?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,ie=b.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===$n)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,H,F,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,ie,H,F,0);else if(b.depthTexture.format===ti)_e(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,H,F,0,U):i.framebufferTexture2D(i.FRAMEBUFFER,ie,H,F,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(R){let b=n.get(R),J=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ve=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ve){let ue=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ve.removeEventListener("dispose",ue)};ve.addEventListener("dispose",ue),b.__depthDisposeCallback=ue}b.__boundDepthTexture=ve}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let ve=0;ve<6;ve++)Le(b.__webglFramebuffer[ve],R,ve);else R.texture.mipmaps.length>0?Le(b.__webglFramebuffer[0],R,0):Le(b.__webglFramebuffer,R,0);else if(J){b.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ve]),b.__webglDepthbuffer[ve]===void 0)b.__webglDepthbuffer[ve]=i.createRenderbuffer(),Je(b.__webglDepthbuffer[ve],R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer[ve];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Se)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Je(b.__webglDepthbuffer,R,!1);else{let ue=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(R,b,J){let ve=n.get(R);b!==void 0&&ke(ve.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&ot(R)}function dt(R){let b=R.texture,J=n.get(R),ve=n.get(b);R.addEventListener("dispose",G),C(R);let ue=R.textures,Se=R.isWebGLCubeRenderTarget===!0,F=ue.length>1;if(F||(ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture()),ve.__version=b.version,a.memory.textures++),Se){J.__webglFramebuffer=[];for(let U=0;U<6;U++)if(b.mipmaps.length>0){J.__webglFramebuffer[U]=[];for(let H=0;H<b.mipmaps.length;H++)J.__webglFramebuffer[U][H]=i.createFramebuffer()}else J.__webglFramebuffer[U]=i.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let U=0;U<b.mipmaps.length;U++)J.__webglFramebuffer[U]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(F)for(let U=0,H=ue.length;U<H;U++){let ie=n.get(ue[U]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let U=0;U<ue.length;U++){let H=ue[U];J.__webglColorRenderbuffer[U]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[U]);let ie=r.convert(H.format,H.colorSpace),ge=r.convert(H.type),x=S(H.internalFormat,ie,ge,H.normalized,H.colorSpace,R.isXRRenderTarget===!0),L=ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,x,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,J.__webglColorRenderbuffer[U])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Je(J.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,ve.__webglTexture),Be(i.TEXTURE_CUBE_MAP,b);for(let U=0;U<6;U++)if(b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)ke(J.__webglFramebuffer[U][H],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,H);else ke(J.__webglFramebuffer[U],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+U,0);D(b)?_(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(F){for(let U=0,H=ue.length;U<H;U++){let ie=ue[U],ge=n.get(ie),x=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(x=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(x,ge.__webglTexture),Be(x,ie),ke(J.__webglFramebuffer,R,ie,i.COLOR_ATTACHMENT0+U,x,0),D(ie)&&_(x)}t.unbindTexture()}else{let U=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(U=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(U,ve.__webglTexture),Be(U,b),b.mipmaps.length>0)for(let H=0;H<b.mipmaps.length;H++)ke(J.__webglFramebuffer[H],R,b,i.COLOR_ATTACHMENT0,U,H);else ke(J.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,U,0);D(b)?_(U):b.mipmaps.length>0&&i.texParameteri(U,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&ot(R)}function N(R){let b=R.textures;for(let J=0,ve=b.length;J<ve;J++){let ue=b[J];if(D(ue)&&ue.mipmapsAutoUpdate===!0){let Se=E(R),F=n.get(ue).__webglTexture;t.bindTexture(Se,F),_(Se),t.unbindTexture()}}}let nt=[];function Mt(R){if(R.samples>0){if(_e(R)===!1){let b=R.textures,J=R.width,ve=R.height,ue=i.COLOR_BUFFER_BIT,Se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=n.get(R),U=b.length>1;if(U)for(let ie=0;ie<b.length;ie++)t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let ie=0;ie<b.length;ie++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),U){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,F.__webglColorRenderbuffer[ie]);let ge=n.get(b[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,J,ve,0,0,J,ve,ue,i.NEAREST),c===!0&&(nt.length=0,nt.push(i.COLOR_ATTACHMENT0+ie),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&nt.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),U)for(let ie=0;ie<b.length;ie++){t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,F.__webglColorRenderbuffer[ie]);let ge=n.get(b[ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function _e(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(R){let b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ce(R,b){let J=R.colorSpace,ve=R.format,ue=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==$i&&J!==nn&&(vt.getTransfer(J)===Tt?(ve!==tn||ue!==vn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",J)),b}function Oe(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=be,this.resetTextureUnits=ne,this.getTextureUnits=pe,this.setTextureUnits=le,this.setTexture2D=xe,this.setTexture2DArray=me,this.setTexture3D=ce,this.setTextureCube=oe,this.rebindTextures=Ct,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=_e,this.dispose=V}function kg(i,e){function t(n,s=nn){let r,a=vt.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===Ba)return i.UNSIGNED_SHORT_4_4_4_4;if(n===za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ol)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Fl)return i.BYTE;if(n===Ul)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Oa)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===Mn)return i.FLOAT;if(n===rn)return i.HALF_FLOAT;if(n===zl)return i.ALPHA;if(n===kl)return i.RGB;if(n===tn)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===ur)return i.RED;if(n===ka)return i.RED_INTEGER;if(n===Hi)return i.RG;if(n===Ha)return i.RG_INTEGER;if(n===Va)return i.RGBA_INTEGER;if(n===hr||n===dr||n===fr||n===pr)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Wa||n===Xa||n===qa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Za||n===Ka||n===Ja||n===$a||n===mr||n===ja)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Za)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ja)return r.COMPRESSED_R11_EAC;if(n===$a)return r.COMPRESSED_SIGNED_R11_EAC;if(n===mr)return r.COMPRESSED_RG11_EAC;if(n===ja)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Qa||n===eo||n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===to)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===no)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===io)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===so)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ro)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ao)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===co)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ho)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===po||n===mo||n===go)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===po)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vo||n===xo||n===gr||n===_o)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vg=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:Hg,fragmentShader:Vg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,v=null,M=typeof XRWebGLBinding<"u",p=new fc,g={},w=t.getContextAttributes(),D=null,_=null,E=[],S=[],d=new qe,T=null,C=null,A=new Zt;A.viewport=new Ke;let B=new Zt;B.viewport=new Ke;let G=[A,B],I=new Na,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xe=E[Z];return xe===void 0&&(xe=new Ps,E[Z]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(Z){let xe=E[Z];return xe===void 0&&(xe=new Ps,E[Z]=xe),xe.getGripSpace()},this.getHand=function(Z){let xe=E[Z];return xe===void 0&&(xe=new Ps,E[Z]=xe),xe.getHandSpace()};function te(Z){let xe=S.indexOf(Z.inputSource);if(xe===-1)return;let me=E[xe];me!==void 0&&(me.update(Z.inputSource,Z.frame,l||a),me.dispatchEvent({type:Z.type,data:Z.inputSource}))}function W(){s.removeEventListener("select",te),s.removeEventListener("selectstart",te),s.removeEventListener("selectend",te),s.removeEventListener("squeeze",te),s.removeEventListener("squeezestart",te),s.removeEventListener("squeezeend",te),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<E.length;Z++){let xe=S[Z];xe!==null&&(S[Z]=null,E[Z].disconnect(xe))}k=null,V=null,p.reset();for(let Z in g)delete g[Z];if(e.setRenderTarget(D),m=null,u=null,f=null,s=null,_=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(d.width,d.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(D=e.getRenderTarget(),s.addEventListener("select",te),s.addEventListener("selectstart",te),s.addEventListener("selectend",te),s.addEventListener("squeeze",te),s.addEventListener("squeezestart",te),s.addEventListener("squeezeend",te),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),w.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,ce=null,oe=null;w.depth&&(oe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=w.stencil?ti:$n,ce=w.stencil?ss:Rn);let fe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(fe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new Kt(u.textureWidth,u.textureHeight,{format:tn,type:vn,depthTexture:new Gn(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new Kt(m.framebufferWidth,m.framebufferHeight,{format:tn,type:vn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function $(Z){for(let xe=0;xe<Z.removed.length;xe++){let me=Z.removed[xe],ce=S.indexOf(me);ce>=0&&(S[ce]=null,E[ce].disconnect(me))}for(let xe=0;xe<Z.added.length;xe++){let me=Z.added[xe],ce=S.indexOf(me);if(ce===-1){for(let fe=0;fe<E.length;fe++)if(fe>=S.length){S.push(me),ce=fe;break}else if(S[fe]===null){S[fe]=me,ce=fe;break}if(ce===-1)break}let oe=E[ce];oe&&oe.connect(me)}}function Y(Z,xe){xe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xe=Z.near,me=Z.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(me=p.depthFar)),I.near=B.near=A.near=xe,I.far=B.far=A.far=me,(k!==I.near||V!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,V=I.far),I.layers.mask=Z.layers.mask|6,A.layers.mask=I.layers.mask&-5,B.layers.mask=I.layers.mask&-3;let ce=Z.parent,oe=I.cameras;Y(I,ce);for(let fe=0;fe<oe.length;fe++)Y(oe[fe],ce);I.projectionMatrix.copy(A.projectionMatrix),I.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),ne(Z,I,ce)};function ne(Z,xe,me){me===null?Z.matrix.copy(xe.matrixWorld):(Z.matrix.copy(me.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xe.projectionMatrix),Z.projectionMatrixInverse.copy(xe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(Z){c=Z,u!==null&&(u.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Z){return g[Z]};let pe=null;function le(Z,xe){if(h=xe.getViewerPose(l||a),v=xe,h!==null){let me=h.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let ce=!1;me.length!==I.cameras.length&&(I.cameras.length=0,ce=!0);for(let Me=0;Me<me.length;Me++){let Be=me[Me],ze=null;if(m!==null)ze=m.getViewport(Be);else{let Ie=f.getViewSubImage(u,Be);ze=Ie.viewport,Me===0&&(e.setRenderTargetTextures(_,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(_))}let Pe=G[Me];Pe===void 0&&(Pe=new Zt,Pe.layers.enable(Me),Pe.viewport=new Ke,G[Me]=Pe),Pe.matrix.fromArray(Be.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Be.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(ze.x,ze.y,ze.width,ze.height),Me===0&&(I.matrix.copy(Pe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ce===!0&&I.cameras.push(Pe)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=n.getBinding();let Me=f.getDepthInformation(me[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,s.renderState)}if(oe&&oe.includes("camera-access")&&M){e.state.unbindTexture(),f=n.getBinding();for(let Me=0;Me<me.length;Me++){let Be=me[Me].camera;if(Be){let ze=g[Be];ze||(ze=new tr,g[Be]=ze);let Pe=f.getCameraImage(Be);ze.sourceTexture=Pe}}}}for(let me=0;me<E.length;me++){let ce=S[me],oe=E[me];ce!==null&&oe!==void 0&&oe.update(ce,xe,l||a)}pe&&pe(Z,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),v=null}let be=new hh;be.setAnimationLoop(le),this.setAnimationLoop=function(Z){pe=Z},this.dispose=function(){}}},Gg=new pt,Mh=new tt;Mh.set(-1,0,0,0,1,0,0,0,1);function Wg(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Kl(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,w,D,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&m(p,g,_)):g.isMeshMatcapMaterial?(r(p,g),v(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),M(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?c(p,g,w,D):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===gn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===gn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let w=e.get(g),D=w.envMap,_=w.envMapRotation;D&&(p.envMap.value=D,p.envMapRotation.value.setFromMatrix4(Gg.makeRotationFromEuler(_)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Mh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,w,D){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*w,p.scale.value=D*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function m(p,g,w){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){let w=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Xg(i,e,t,n){let s={},r={};function a(w,D){let _=D.program;n.uniformBlockBinding(w,_,s[w.id])}function o(w,D){let _=s[w.id];_===void 0&&(v(w),_=c(w),s[w.id]=_,w.addEventListener("dispose",p));let E=D.program;n.updateUBOMapping(w,E);let S=e.render.frame;r[w.id]!==S&&(l(w),r[w.id]=S)}function c(w){let D=i.createBuffer(),_=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,_,E),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function l(w){let D=s[w.id],_=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let S=0,d=_.length;S<d;S++){let T=_[S];if(Array.isArray(T))for(let C=0,A=T.length;C<A;C++)h(T[C],S,C,E);else h(T,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,D,_,E){if(u(w,D,_,E)===!0){let S=w.__offset,d=w.value;if(Array.isArray(d)){let T=0;for(let C=0;C<d.length;C++){let A=d[C],B=M(A,!0);f(A,w.__data,T),T+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,w.__data)}}function f(w,D,_){typeof w=="number"||typeof w=="boolean"?D[_]=w:w.isMatrix3?(D[_]=w.elements[0],D[_+1]=w.elements[1],D[_+2]=w.elements[2],D[_+3]=0,D[_+4]=w.elements[3],D[_+5]=w.elements[4],D[_+6]=w.elements[5],D[_+7]=0,D[_+8]=w.elements[6],D[_+9]=w.elements[7],D[_+10]=w.elements[8],D[_+11]=0):ArrayBuffer.isView(w)?D.set(w.subarray(0,D.length-_),_):w.toArray(D,_)}function u(w,D,_,E){let S=w.value,d=D+"_"+_;if(Array.isArray(S)){E[d]===void 0&&(E[d]=[]);let T=E[d],C=!1;for(let A=0;A<S.length;A++)m(S[A],T,A)===!0&&(C=!0);return C}return m(S,E,d)}function m(w,D,_){if(D[_]===void 0)return typeof w=="number"||typeof w=="boolean"?D[_]=w:ArrayBuffer.isView(w)?D[_]=w.slice():D[_]=w.clone(),!0;{let E=D[_];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return D[_]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function v(w){let D=w.uniforms,_=0,E=16;for(let d=0,T=D.length;d<T;d++){let C=Array.isArray(D[d])?D[d]:[D[d]];for(let A=0,B=C.length;A<B;A++){let G=C[A],I=Array.isArray(G.value)?G.value:[G.value],k=Array.isArray(D[d])||Array.isArray(G.value),V=_;for(let W=0,$=I.length;W<$;W++){let Y=I[W],ne=M(Y,k),pe=_%E,le=pe%ne.boundary,be=pe+le;_+=le,be!==0&&E-be<ne.storage&&(_+=E-be),W===0&&(V=_),_+=ne.storage}let te=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new te((_-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}let S=_%E;return S>0&&(_+=E-S),w.__size=_,w.__cache={},this}function M(w,D){let _={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(_.boundary=4,_.storage=4):w.isVector2?(_.boundary=8,_.storage=8):w.isVector3||w.isColor?(_.boundary=16,_.storage=12):w.isVector4?(_.boundary=16,_.storage=16):w.isMatrix3?(_.boundary=16,_.storage=48):w.isMatrix4?(_.boundary=16,_.storage=64):w.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(_.boundary=16,_.storage=w.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",w),D===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function p(w){let D=w.target;D.removeEventListener("dispose",p),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:g}}var qg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function Yg(){return ii===null&&(ii=new xi(qg,16,16,Hi,rn),ii.name="DFG_LUT",ii.minFilter=Ft,ii.magFilter=Ft,ii.wrapS=Pn,ii.wrapT=Pn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var To=class{constructor(e={}){let{canvas:t=Uu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=vn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let M=m,p=new Set([Va,Ha,ka]),g=new Set([vn,Rn,Us,ss,Ba,za]),w=new Uint32Array(4),D=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,d=[],T=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ln,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,B=!1,G=null,I=null,k=null,V=null;this._outputColorSpace=En;let te=0,W=0,$=null,Y=-1,ne=null,pe=new Ke,le=new Ke,be=null,Z=new at(0),xe=0,me=t.width,ce=t.height,oe=1,fe=null,Re=null,Me=new Ke(0,0,me,ce),Be=new Ke(0,0,me,ce),ze=!1,Pe=new es,Ie=new va,Ue=!1,ht=!1,ke=new pt,Je=new O,Le=new Ke,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ct=!1;function dt(){return $===null?oe:1}let N=n;function nt(y,z){return t.getContext(y,z)}let Mt,ft,_e,Pt,Ce,Oe,R,b,J,ve,ue,Se,F,U,H,ie,ge,x,L,P,q,X,K;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Te,!1),t.addEventListener("webglcontextrestored",ae,!1),t.addEventListener("webglcontextcreationerror",Q,!1),N===null){let z="webgl2";if(N=nt(z,y),N===null)throw nt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(y){throw t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),je("WebGLRenderer: "+y.message),y}function he(){Mt=new s0(N),Mt.init(),q=new kg(N,Mt),ft=new Ym(N,Mt,e,q),_e=new Bg(N,Mt),ft.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),I=N.createFramebuffer(),k=N.createFramebuffer(),V=N.createFramebuffer(),Pt=new o0(N),Ce=new wg,Oe=new zg(N,Mt,_e,Ce,ft,q,Pt),R=new i0(A),b=new af(N),X=new Xm(N,b),J=new r0(N,b,Pt,X),ve=new c0(N,J,b,X,Pt),x=new l0(N,ft,Oe),H=new Zm(Ce),ue=new bg(A,R,Mt,ft,X,H),Se=new Wg(A,Ce),F=new Tg,U=new Lg(Mt),ge=new Wm(A,R,_e,ve,v,c),ie=new Og(A,ve,ft),K=new Xg(N,Pt,ft,_e),L=new qm(N,Mt,Pt),P=new a0(N,Mt,Pt),Pt.programs=ue.programs,A.capabilities=ft,A.extensions=Mt,A.properties=Ce,A.renderLists=F,A.shadowMap=ie,A.state=_e,A.info=Pt}M!==vn&&(C=new h0(M,t.width,t.height,o,s,r));let re=new pc(A,N);this.xr=re,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let y=Mt.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Mt.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(y){y===void 0||y===oe||(oe=y,this.setSize(me,ce,!1))},this.getSize=function(y){return y.set(me,ce)},this.setSize=function(y,z,se=!0){if(re.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}me=y,ce=z,t.width=Math.floor(y*oe),t.height=Math.floor(z*oe),se===!0&&(t.style.width=y+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,z)},this.getDrawingBufferSize=function(y){return y.set(me*oe,ce*oe).floor()},this.setDrawingBufferSize=function(y,z,se){me=y,ce=z,oe=se,t.width=Math.floor(y*se),t.height=Math.floor(z*se),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,y,z)},this.setEffects=function(y){if(M===vn){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let z=0;z<y.length;z++)if(y[z].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(pe)},this.getViewport=function(y){return y.copy(Me)},this.setViewport=function(y,z,se,j){y.isVector4?Me.set(y.x,y.y,y.z,y.w):Me.set(y,z,se,j),_e.viewport(pe.copy(Me).multiplyScalar(dt()).round())},this.getScissor=function(y){return y.copy(Be)},this.setScissor=function(y,z,se,j){y.isVector4?Be.set(y.x,y.y,y.z,y.w):Be.set(y,z,se,j),_e.scissor(le.copy(Be).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(y){_e.setScissorTest(ze=y)},this.setOpaqueSort=function(y){fe=y},this.setTransparentSort=function(y){Re=y},this.getClearColor=function(y){return y.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(y=!0,z=!0,se=!0){let j=0;if(y){let ee=!1;if($!==null){let Ee=$.texture.format;ee=p.has(Ee)}if(ee){let Ee=$.texture.type,He=g.has(Ee),Ae=ge.getClearColor(),Fe=ge.getClearAlpha(),Ze=Ae.r,et=Ae.g,gt=Ae.b;He?(w[0]=Ze,w[1]=et,w[2]=gt,w[3]=Fe,N.clearBufferuiv(N.COLOR,0,w)):(D[0]=Ze,D[1]=et,D[2]=gt,D[3]=Fe,N.clearBufferiv(N.COLOR,0,D))}else j|=N.COLOR_BUFFER_BIT}z&&(j|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),G=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Te,!1),t.removeEventListener("webglcontextrestored",ae,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),C!==null&&C.dispose(),ge.dispose(),F.dispose(),U.dispose(),Oe.dispose(),Ce.dispose(),R.dispose(),ve.dispose(),J.dispose(),X.dispose(),K.dispose(),ue.dispose(),re.dispose(),re.removeEventListener("sessionstart",xt),re.removeEventListener("sessionend",xn),jt.stop()};function Te(y){y.preventDefault(),ql("WebGLRenderer: Context Lost."),B=!0}function ae(){ql("WebGLRenderer: Context Restored."),B=!1;let y=Pt.autoReset,z=ie.enabled,se=ie.autoUpdate,j=ie.needsUpdate,ee=ie.type;he(),Pt.autoReset=y,ie.enabled=z,ie.autoUpdate=se,ie.needsUpdate=j,ie.type=ee}function Q(y){je("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function ye(y){let z=y.target;z.removeEventListener("dispose",ye),Ne(z)}function Ne(y){rt(y),Ce.remove(y)}function rt(y){let z=Ce.get(y).programs;z!==void 0&&(z.forEach(function(se){ue.releaseProgram(se)}),(y.isShaderMaterial||y.isNodeMaterial)&&ue.releaseShaderCache(y))}this.renderBufferDirect=function(y,z,se,j,ee,Ee){z===null&&(z=ot);let He=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ae=Lt(y,z,se,j,ee);_e.setMaterial(j,He);let Fe=se.index,Ze=1;if(j.wireframe===!0){if(Fe=J.getWireframeAttribute(se),Fe===void 0)return;Ze=2}let et=se.drawRange,gt=se.attributes.position,Xe=et.start*Ze,ut=(et.start+et.count)*Ze;Ee!==null&&(Xe=Math.max(Xe,Ee.start*Ze),ut=Math.min(ut,(Ee.start+Ee.count)*Ze)),Fe!==null?(Xe=Math.max(Xe,0),ut=Math.min(ut,Fe.count)):gt!=null&&(Xe=Math.max(Xe,0),ut=Math.min(ut,gt.count));let Ht=ut-Xe;if(Ht<0||Ht===1/0)return;X.setup(ee,j,Ae,se,Fe);let Nt,Dt=L;if(Fe!==null&&(Nt=b.get(Fe),Dt=P,Dt.setIndex(Nt)),ee.isMesh)j.wireframe===!0?(_e.setLineWidth(j.wireframeLinewidth*dt()),Dt.setMode(N.LINES)):Dt.setMode(N.TRIANGLES);else if(ee.isLine){let ln=j.linewidth;ln===void 0&&(ln=1),_e.setLineWidth(ln*dt()),ee.isLineSegments?Dt.setMode(N.LINES):ee.isLineLoop?Dt.setMode(N.LINE_LOOP):Dt.setMode(N.LINE_STRIP)}else ee.isPoints?Dt.setMode(N.POINTS):ee.isSprite&&Dt.setMode(N.TRIANGLES);if(ee.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let ln=ee._multiDrawStarts,Ve=ee._multiDrawCounts,fn=ee._multiDrawCount,St=Fe?b.get(Fe).bytesPerElement:1,Wi=Ce.get(j).currentProgram.getUniforms();for(let cn=0;cn<fn;cn++)Wi.setValue(N,"_gl_DrawID",cn),Dt.render(ln[cn]/St,Ve[cn])}else if(ee.isInstancedMesh)Dt.renderInstances(Xe,Ht,ee.count);else if(se.isInstancedBufferGeometry){let ln=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ve=Math.min(se.instanceCount,ln);Dt.renderInstances(Xe,Ht,Ve)}else Dt.render(Xe,Ht)};function Ge(y,z,se,j){G!==null&&y.isNodeMaterial&&G.setObject(j,y),Ue===!0&&H.setState(y,se,!1),y.transparent===!0&&y.side===Gt&&y.forceSinglePass===!1?(y.side=gn,y.needsUpdate=!0,it(y,z,j),y.side=Bi,y.needsUpdate=!0,it(y,z,j),y.side=Gt):it(y,z,j)}this.compile=function(y,z,se=null){se===null&&(se=y),G!==null&&G.renderStart(y,z,se),S=U.get(se),S.init(z),T.push(S),se.traverseVisible(function(ee){ee.isLight&&ee.layers.test(z.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),y!==se&&y.traverseVisible(function(ee){ee.isLight&&ee.layers.test(z.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),ht=this.localClippingEnabled,Ue=H.init(this.clippingPlanes,ht),Ue===!0&&H.setGlobalState(this.clippingPlanes,z),G!==null&&ie.render(S.state.shadowsArray,se,z);let j=new Set;return y.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ee=ee.material;if(Ee)if(Array.isArray(Ee))for(let He=0;He<Ee.length;He++){let Ae=Ee[He];Ge(Ae,se,z,ee),j.add(Ae)}else Ge(Ee,se,z,ee),j.add(Ee)}),S=T.pop(),G!==null&&G.renderEnd(),j},this.compileAsync=function(y,z,se=null){let j=this.compile(y,z,se);return new Promise(ee=>{function Ee(){if(j.forEach(function(He){let Fe=Ce.get(He).currentProgram;(Fe===void 0||Fe.isReady())&&j.delete(He)}),j.size===0){ee(y);return}setTimeout(Ee,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Qe=null;function Et(y){Qe&&Qe(y)}function xt(){jt.stop()}function xn(){jt.start()}let jt=new hh;jt.setAnimationLoop(Et),typeof self<"u"&&jt.setContext(self),this.setAnimationLoop=function(y){Qe=y,re.setAnimationLoop(y),y===null?jt.stop():jt.start()},re.addEventListener("sessionstart",xt),re.addEventListener("sessionend",xn),this.render=function(y,z){if(z!==void 0&&z.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;G!==null&&G.renderStart(y,z);let se=re.enabled===!0&&re.isPresenting===!0,j=C!==null&&($===null||se)&&C.begin(A,$);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(re.cameraAutoUpdate===!0&&re.updateCamera(z),z=re.getCamera()),y.isScene===!0&&y.onBeforeRender(A,y,z,$),S=U.get(y,T.length),S.init(z),S.state.textureUnits=Oe.getTextureUnits(),T.push(S),ke.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ie.setFromArrayCamera(z):Pe.setFromProjectionMatrix(ke,In,z.reversedDepth),ht=this.localClippingEnabled,Ue=H.init(this.clippingPlanes,ht),E=F.get(y,d.length),E.init(),d.push(E),this.info.render.frame++,re.enabled===!0&&re.isPresenting===!0){let He=A.xr.getDepthSensingMesh();He!==null&&Un(He,z,-1/0,A.sortObjects)}Un(y,z,0,A.sortObjects),E.finish(),G!==null&&G.updateLights(S.state.lightsArray),A.sortObjects===!0&&E.sort(fe,Re),Ct=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Ct&&ge.addToRenderList(E,y),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&H.beginShadows();let ee=S.state.shadowsArray;if(ie.render(ee,y,z),Ue===!0&&H.endShadows(),(j&&C.hasRenderPass())===!1){let He=E.opaque,Ae=E.transmissive;if(S.setupLights(),z.isArrayCamera){let Fe=z.cameras;if(Ae.length>0)for(let Ze=0,et=Fe.length;Ze<et;Ze++){let gt=Fe[Ze];de(He,Ae,y,gt)}Ct&&ge.render(y);for(let Ze=0,et=Fe.length;Ze<et;Ze++){let gt=Fe[Ze];qn(E,y,gt,gt.viewport)}}else Ae.length>0&&de(He,Ae,y,z),Ct&&ge.render(y),qn(E,y,z)}$!==null&&W===0&&(Oe.updateMultisampleRenderTarget($),Oe.updateRenderTargetMipmap($)),j&&C.end(A),y.isScene===!0&&y.onAfterRender(A,y,z),X.resetDefaultState(),Y=-1,ne=null,T.pop(),T.length>0?(S=T[T.length-1],Oe.setTextureUnits(S.state.textureUnits),Ue===!0&&H.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,G!==null&&G.renderEnd()};function Un(y,z,se,j){if(y.visible===!1)return;if(y.layers.test(z.layers)){if(y.isGroup)se=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(z);else if(y.isLight)S.pushLight(y),y.castShadow&&S.pushShadow(y);else if(y.isSprite){let He=z.isArrayCamera?Ie:Pe;if(!y.frustumCulled||y.intersectsFrustum(He)){j&&Le.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ke);let Ae=ve.update(y),Fe=y.material;Fe.visible&&E.push(y,Ae,Fe,se,Le.z,null,z)}}else if(y.isMesh||y.isLine||y.isPoints){let He=z.isArrayCamera?Ie:Pe;if(!y.frustumCulled||y.intersectsFrustum(He)){let Ae=ve.update(y),Fe=y.material;if(j&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Le.copy(y.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Le.copy(Ae.boundingSphere.center)),Le.applyMatrix4(y.matrixWorld).applyMatrix4(ke)),Array.isArray(Fe)){let Ze=Ae.groups;for(let et=0,gt=Ze.length;et<gt;et++){let Xe=Ze[et],ut=Fe[Xe.materialIndex];ut&&ut.visible&&E.push(y,Ae,ut,se,Le.z,Xe,z)}}else Fe.visible&&E.push(y,Ae,Fe,se,Le.z,null,z)}}}let Ee=y.children;for(let He=0,Ae=Ee.length;He<Ae;He++)Un(Ee[He],z,se,j)}function qn(y,z,se,j){let{opaque:ee,transmissive:Ee,transparent:He}=y;S.setupLightsView(se),Ue===!0&&H.setGlobalState(A.clippingPlanes,se),j&&_e.viewport(pe.copy(j)),ee.length>0&&we(ee,z,se),Ee.length>0&&we(Ee,z,se),He.length>0&&we(He,z,se),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function de(y,z,se,j){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[j.id]===void 0){let Xe=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[j.id]=new Kt(1,1,{generateMipmaps:!0,type:Xe?rn:vn,minFilter:Dn,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}let Ee=S.state.transmissionRenderTarget[j.id],He=j.viewport||pe;Ee.setSize(He.z*A.transmissionResolutionScale,He.w*A.transmissionResolutionScale);let Ae=A.getRenderTarget(),Fe=A.getActiveCubeFace(),Ze=A.getActiveMipmapLevel();A.setRenderTarget(Ee),A.getClearColor(Z),xe=A.getClearAlpha(),xe<1&&A.setClearColor(16777215,.5),A.clear(),Ct&&ge.render(se);let et=A.toneMapping;A.toneMapping=Ln;let gt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),S.setupLightsView(j),Ue===!0&&H.setGlobalState(A.clippingPlanes,j),we(y,se,j),Oe.updateMultisampleRenderTarget(Ee),Oe.updateRenderTargetMipmap(Ee),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ut=0,Ht=z.length;ut<Ht;ut++){let Nt=z[ut],{object:Dt,geometry:ln,material:Ve,group:fn}=Nt;if(Ve.side===Gt&&Dt.layers.test(j.layers)){let St=Ve.side;Ve.side=gn,Ve.needsUpdate=!0,We(Dt,se,j,ln,Ve,fn),Ve.side=St,Ve.needsUpdate=!0,Xe=!0}}Xe===!0&&(Oe.updateMultisampleRenderTarget(Ee),Oe.updateRenderTargetMipmap(Ee))}A.setRenderTarget(Ae,Fe,Ze),A.setClearColor(Z,xe),gt!==void 0&&(j.viewport=gt),A.toneMapping=et}function we(y,z,se){let j=z.isScene===!0?z.overrideMaterial:null;for(let ee=0,Ee=y.length;ee<Ee;ee++){let He=y[ee],{object:Ae,geometry:Fe,group:Ze}=He,et=He.material;et.allowOverride===!0&&j!==null&&(et=j),Ae.layers.test(se.layers)&&We(Ae,z,se,Fe,et,Ze)}}function We(y,z,se,j,ee,Ee){G!==null&&ee.isNodeMaterial&&G.setObject(y,ee),y.onBeforeRender(A,z,se,j,ee,Ee),y.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),ee.onBeforeRender(A,z,se,j,y,Ee),ee.transparent===!0&&ee.side===Gt&&ee.forceSinglePass===!1?(ee.side=gn,ee.needsUpdate=!0,A.renderBufferDirect(se,z,j,ee,y,Ee),ee.side=Bi,ee.needsUpdate=!0,A.renderBufferDirect(se,z,j,ee,y,Ee),ee.side=Gt):A.renderBufferDirect(se,z,j,ee,y,Ee),y.onAfterRender(A,z,se,j,ee,Ee)}function Ye(y){let z=0;for(let se of y)se.texture!==null&&z++;return z}function it(y,z,se){z.isScene!==!0&&(z=ot);let j=Ce.get(y),ee=S.state.lights,Ee=S.state.shadowsArray,He=ee.state.version,Ae=ue.getParameters(y,ee.state,Ee,z,se,S.state.lightProbeGridArray),Fe=ue.getProgramCacheKey(Ae),Ze=j.programs;j.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?z.environment:null,j.fog=z.fog;let et=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;j.envMap=R.get(y.envMap||j.environment,et),j.envMapRotation=j.environment!==null&&y.envMap===null?z.environmentRotation:y.envMapRotation,Ze===void 0&&(y.addEventListener("dispose",ye),Ze=new Map,j.programs=Ze,j.programVariants=new Map);let gt=Ze.get(Fe);if(gt!==void 0){if(j.currentProgram===gt&&j.lightsStateVersion===He)return It(y,Ae),gt}else Ae.uniforms=ue.getUniforms(y),G!==null&&y.isNodeMaterial&&G.build(y,se,Ae),y.onBeforeCompile(Ae,A),gt=ue.acquireProgram(Ae,Fe),Ze.set(Fe,gt),j.uniforms=Ae.uniforms;let Xe=j.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Xe.clippingPlanes=H.uniform),It(y,Ae),j.needsLights=li(y),j.lightsStateVersion=He,j.needsLights&&(Xe.ambientLightColor.value=ee.state.ambient,Xe.sunLights.value=ee.state.sun,Xe.sunLightShadows.value=ee.state.sunShadow,Xe.directionalLights.value=ee.state.directional,Xe.directionalLightShadows.value=ee.state.directionalShadow,Xe.spotLights.value=ee.state.spot,Xe.spotLightShadows.value=ee.state.spotShadow,Xe.rectAreaLights.value=ee.state.rectArea,Xe.ltc_1.value=ee.state.rectAreaLTC1,Xe.ltc_2.value=ee.state.rectAreaLTC2,Xe.pointLights.value=ee.state.point,Xe.pointLightShadows.value=ee.state.pointShadow,Xe.hemisphereLights.value=ee.state.hemi,Xe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Xe.sunShadowCascade.value=ee.state.sunShadowCascade,Xe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Xe.spotLightMatrix.value=ee.state.spotLightMatrix,Xe.spotLightMap.value=ee.state.spotLightMap,Xe.pointShadowMatrix.value=ee.state.pointShadowMatrix),j.numLightProbeGrids=Ye(S.state.lightProbeGridArray),j.currentProgram=gt,j.uniformsList=null,gt}function st(y,z,se,j,ee){let Ee=Ce.get(y),He=Ee.currentProgram.id+","+j+","+ee,Ae=Ee.programVariants.get(He);return Ae===void 0?(Ae=it(y,z,se),Ee.programVariants.set(He,Ae)):(Ee.currentProgram=Ae,Ee.uniformsList=null,Ee.outputColorSpace=j,Ee.toneMapping=ee),Ae}function mt(y){if(y.uniformsList===null){let z=y.currentProgram.getUniforms();y.uniformsList=Os.seqWithValue(z.seq,y.uniforms)}return y.uniformsList}function It(y,z){let se=Ce.get(y);se.outputColorSpace=z.outputColorSpace,se.batching=z.batching,se.batchingColor=z.batchingColor,se.instancing=z.instancing,se.instancingColor=z.instancingColor,se.instancingMorph=z.instancingMorph,se.skinning=z.skinning,se.morphTargets=z.morphTargets,se.morphNormals=z.morphNormals,se.morphColors=z.morphColors,se.morphTargetsCount=z.morphTargetsCount,se.numClippingPlanes=z.numClippingPlanes,se.numIntersection=z.numClipIntersection,se.vertexAlphas=z.vertexAlphas,se.vertexTangents=z.vertexTangents,se.toneMapping=z.toneMapping}function Lt(y,z,se,j,ee){z.isScene!==!0&&(z=ot),Oe.resetTextureUnits();let Ee=z.fog,He=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?z.environment:null,Ae=$===null?A.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:vt.workingColorSpace,Fe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ze=R.get(j.envMap||He,Fe),et=j.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,gt=!!se.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Xe=!!se.morphAttributes.position,ut=!!se.morphAttributes.normal,Ht=!!se.morphAttributes.color,Nt=Ln;j.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Nt=A.toneMapping);let Dt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ln=Dt!==void 0?Dt.length:0,Ve=Ce.get(j),fn=S.state.lights;if(Ue===!0&&(ht===!0||y!==ne)){let Ot=y===ne&&j.id===Y;H.setState(j,y,Ot)}let St=!1,Wi=!1;j.version===Ve.__version?Ve.needsLights&&Ve.lightsStateVersion!==fn.state.version||ee.isBatchedMesh&&Ve.batching===!1||!ee.isBatchedMesh&&Ve.batching===!0||ee.isBatchedMesh&&Ve.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Ve.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Ve.instancing===!1||!ee.isInstancedMesh&&Ve.instancing===!0||ee.isSkinnedMesh&&Ve.skinning===!1||!ee.isSkinnedMesh&&Ve.skinning===!0||ee.isInstancedMesh&&Ve.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Ve.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Ve.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Ve.instancingMorph===!1&&ee.morphTexture!==null||Ve.envMap!==Ze||j.fog===!0&&Ve.fog!==Ee||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==H.numPlanes||Ve.numIntersection!==H.numIntersection)||Ve.vertexAlphas!==et||Ve.vertexTangents!==gt||Ve.morphTargets!==Xe||Ve.morphNormals!==ut||Ve.morphColors!==Ht||Ve.morphTargetsCount!==ln||Ve.numLightProbeGrids!==Ye(S.state.lightProbeGridArray)?St=!0:(Ve.outputColorSpace!==Ae||Ve.toneMapping!==Nt)&&(Wi=!0):(St=!0,Ve.__version=j.version);let cn=Ve.currentProgram;(St===!0||Wi===!0)&&(cn=Wi===!0?st(j,z,ee,Ae,Nt):it(j,z,ee),G&&j.isNodeMaterial&&G.onUpdateProgram(j,cn,Ve));let Rr=!1,Ri=!1,Xi=!1,_t=cn.getUniforms(),Qt=Ve.uniforms;if(_e.useProgram(cn.program)&&(Rr=!0,Ri=!0,Xi=!0),j.id!==Y&&(Y=j.id,Ri=!0),Rr||ne!==y){_e.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),_t.setValue(N,"projectionMatrix",y.projectionMatrix),_t.setValue(N,"viewMatrix",y.matrixWorldInverse);let Yt=_t.map.cameraPosition;Yt!==void 0&&Yt.setValue(N,Je.setFromMatrixPosition(y.matrixWorld)),ft.logarithmicDepthBuffer&&_t.setValue(N,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue(N,"isOrthographic",y.isOrthographicCamera===!0),ne!==y&&(ne=y,Ri=!0,Xi=!0)}if(Ve.needsLights&&(fn.state.sunShadowMap.length>0&&_t.setValue(N,"sunShadowMap",fn.state.sunShadowMap,Oe),fn.state.directionalShadowMap.length>0&&_t.setValue(N,"directionalShadowMap",fn.state.directionalShadowMap,Oe),fn.state.spotShadowMap.length>0&&_t.setValue(N,"spotShadowMap",fn.state.spotShadowMap,Oe),fn.state.pointShadowMap.length>0&&_t.setValue(N,"pointShadowMap",fn.state.pointShadowMap,Oe)),ee.isSkinnedMesh){_t.setOptional(N,ee,"bindMatrix"),_t.setOptional(N,ee,"bindMatrixInverse");let Ot=ee.skeleton;Ot&&(Ot.boneTexture===null&&Ot.computeBoneTexture(),_t.setValue(N,"boneTexture",Ot.boneTexture,Oe))}ee.isBatchedMesh&&(_t.setOptional(N,ee,"batchingTexture"),_t.setValue(N,"batchingTexture",ee._matricesTexture,Oe),_t.setOptional(N,ee,"batchingIdTexture"),_t.setValue(N,"batchingIdTexture",ee._indirectTexture,Oe),_t.setOptional(N,ee,"batchingColorTexture"),ee._colorsTexture!==null&&_t.setValue(N,"batchingColorTexture",ee._colorsTexture,Oe));let On=se.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&x.update(ee,se,cn),(Ri||Ve.receiveShadow!==ee.receiveShadow)&&(Ve.receiveShadow=ee.receiveShadow,_t.setValue(N,"receiveShadow",ee.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&z.environment!==null&&(Qt.envMapIntensity.value=z.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=Yg()),Ri){if(_t.setValue(N,"toneMappingExposure",A.toneMappingExposure),Ve.needsLights&&_n(Qt,Xi),Ee&&j.fog===!0&&Se.refreshFogUniforms(Qt,Ee),Se.refreshMaterialUniforms(Qt,j,oe,ce,S.state.transmissionRenderTarget[y.id]),Ve.needsLights&&Ve.numLightProbeGrids>0){let Ot=_,Yt=0;for(let Yn of S.state.lightProbeGridArray)Yn.texture!==null&&(Ot.textures[Yt]=Yn.texture,Ot.min[Yt]=Yn.boundingBox.min,Ot.max[Yt]=Yn.boundingBox.max,Ot.resolution[Yt]=Yn.resolution,Ot.intensity[Yt]=Yn.intensity,Yt++);for(let Yn in Ot)Ot[Yn].length=Yt;Qt.probesSH.value=Ot.textures,Qt.probesMin.value=Ot.min,Qt.probesMax.value=Ot.max,Qt.probesResolution.value=Ot.resolution,Qt.probesIntensity.value=Ot.intensity}Os.upload(N,mt(Ve),Qt,Oe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Os.upload(N,mt(Ve),Qt,Oe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue(N,"center",ee.center),_t.setValue(N,"modelViewMatrix",ee.modelViewMatrix),_t.setValue(N,"normalMatrix",ee.normalMatrix),_t.setValue(N,"modelMatrix",ee.matrixWorld),j.uniformsGroups!==void 0){let Ot=j.uniformsGroups;for(let Yt=0,Yn=Ot.length;Yt<Yn;Yt++){let Cc=Ot[Yt];K.update(Cc,cn),K.bind(Cc,cn)}}return cn}function _n(y,z){y.ambientLightColor.needsUpdate=z,y.sunLights.needsUpdate=z,y.sunLightShadows.needsUpdate=z,y.directionalLights.needsUpdate=z,y.directionalLightShadows.needsUpdate=z,y.pointLights.needsUpdate=z,y.pointLightShadows.needsUpdate=z,y.spotLights.needsUpdate=z,y.spotLightShadows.needsUpdate=z,y.rectAreaLights.needsUpdate=z,y.hemisphereLights.needsUpdate=z}function li(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return te},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(y,z,se){let j=Ce.get(y);j.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ce.get(y.texture).__webglTexture=z,Ce.get(y.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:se,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,z){let se=Ce.get(y);se.__webglFramebuffer=z,se.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(y,z=0,se=0){$=y,te=z,W=se;let j=null,ee=!1,Ee=!1;if(y){let Ae=Ce.get(y);if(Ae.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(N.FRAMEBUFFER,Ae.__webglFramebuffer),pe.copy(y.viewport),le.copy(y.scissor),be=y.scissorTest,_e.viewport(pe),_e.scissor(le),_e.setScissorTest(be),Y=-1;return}else if(Ae.__webglFramebuffer===void 0)Oe.setupRenderTarget(y);else if(Ae.__hasExternalTextures)Oe.rebindTextures(y,Ce.get(y.texture).__webglTexture,Ce.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let et=y.depthTexture;if(Ae.__boundDepthTexture!==et){if(et!==null&&Ce.has(et)&&(y.width!==et.image.width||y.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(y)}}let Fe=y.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ee=!0);let Ze=Ce.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ze[z])?j=Ze[z][se]:j=Ze[z],ee=!0):y.samples>0&&Oe.useMultisampledRTT(y)===!1?j=Ce.get(y).__webglMultisampledFramebuffer:Array.isArray(Ze)?j=Ze[se]:j=Ze,pe.copy(y.viewport),le.copy(y.scissor),be=y.scissorTest}else pe.copy(Me).multiplyScalar(oe).round(),le.copy(Be).multiplyScalar(oe).round(),be=ze;if(se!==0&&(j=I),_e.bindFramebuffer(N.FRAMEBUFFER,j)&&_e.drawBuffers(y,j),_e.viewport(pe),_e.scissor(le),_e.setScissorTest(be),ee){let Ae=Ce.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ae.__webglTexture,se)}else if(Ee){let Ae=z;for(let Fe=0;Fe<y.textures.length;Fe++){let Ze=Ce.get(y.textures[Fe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Fe,Ze.__webglTexture,se,Ae)}}else if(y!==null&&se!==0){let Ae=Ce.get(y.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ae.__webglTexture,se)}Y=-1};function ci(y){let z=Ce.get(y);return(z.__readFormat!==y.format||z.__readType!==y.type)&&(z.__readFormat=y.format,z.__readType=y.type,z.__formatReadable=ft.textureFormatReadable(y.format),z.__typeReadable=ft.textureTypeReadable(y.type)),z}this.readRenderTargetPixels=function(y,z,se,j,ee,Ee,He,Ae=0){if(!(y&&y.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ce.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe){let Ze=_e.getBoundFramebuffer(N.READ_FRAMEBUFFER);_e.bindFramebuffer(N.READ_FRAMEBUFFER,Fe);try{let et=y.textures[Ae],gt=et.format,Xe=et.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ae);let ut=ci(et);if(ut.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ut.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=y.width-j&&se>=0&&se<=y.height-ee&&N.readPixels(z,se,j,ee,q.convert(gt),q.convert(Xe),Ee)}finally{_e.bindFramebuffer(N.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(y,z,se,j,ee,Ee,He,Ae=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ce.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&He!==void 0&&(Fe=Fe[He]),Array.isArray(Fe)&&(Fe=Fe[0]),Fe)if(z>=0&&z<=y.width-j&&se>=0&&se<=y.height-ee){let Ze=_e.getBoundFramebuffer(N.READ_FRAMEBUFFER);_e.bindFramebuffer(N.READ_FRAMEBUFFER,Fe);let et=y.textures[Ae],gt=et.format,Xe=et.type;y.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ae);let ut=ci(et);if(ut.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ut.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ht),N.bufferData(N.PIXEL_PACK_BUFFER,Ee.byteLength,N.STREAM_READ),N.readPixels(z,se,j,ee,q.convert(gt),q.convert(Xe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(N.READ_FRAMEBUFFER,Ze);let Nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bu(N,Nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ht),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Ee),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(Ht),N.deleteSync(Nt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,z=null,se=0){let j=Math.pow(2,-se),ee=Math.floor(y.image.width*j),Ee=Math.floor(y.image.height*j),He=z!==null?z.x:0,Ae=z!==null?z.y:0;Oe.setTexture2D(y,0),_e.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,se,0,0,He,Ae,ee,Ee),_e.unbindTexture()},this.copyTextureToTexture=function(y,z,se=null,j=null,ee=0,Ee=0){let He,Ae,Fe,Ze,et,gt,Xe,ut,Ht,Nt=y.isCompressedTexture?y.mipmaps[Ee]:y.image;if(se!==null)He=se.max.x-se.min.x,Ae=se.max.y-se.min.y,Fe=se.isBox3?se.max.z-se.min.z:1,Ze=se.min.x,et=se.min.y,gt=se.isBox3?se.min.z:0;else{let _t=Math.pow(2,-ee);He=Math.floor(y.width*_t),Ae=Math.floor(y.height*_t),y.isDataArrayTexture?Fe=Nt.depth:y.isData3DTexture?Fe=Math.floor(Nt.depth*_t):Fe=1,Ze=0,et=0,gt=0}j!==null?(Xe=j.x,ut=j.y,Ht=j.z):(Xe=0,ut=0,Ht=0);let Dt=q.convert(z.format),ln=q.convert(z.type),Ve;z.isData3DTexture?(Oe.setTexture3D(z,0),Ve=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Oe.setTexture2DArray(z,0),Ve=N.TEXTURE_2D_ARRAY):(Oe.setTexture2D(z,0),Ve=N.TEXTURE_2D),_e.activeTexture(N.TEXTURE0),_e.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),_e.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),_e.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let fn=_e.getParameter(N.UNPACK_ROW_LENGTH),St=_e.getParameter(N.UNPACK_IMAGE_HEIGHT),Wi=_e.getParameter(N.UNPACK_SKIP_PIXELS),cn=_e.getParameter(N.UNPACK_SKIP_ROWS),Rr=_e.getParameter(N.UNPACK_SKIP_IMAGES);_e.pixelStorei(N.UNPACK_ROW_LENGTH,Nt.width),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Nt.height),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,Ze),_e.pixelStorei(N.UNPACK_SKIP_ROWS,et),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,gt);let Ri=y.isDataArrayTexture||y.isData3DTexture,Xi=z.isDataArrayTexture||z.isData3DTexture;if(y.isDepthTexture){let _t=Ce.get(y),Qt=Ce.get(z),On=Ce.get(_t.__renderTarget),Ot=Ce.get(Qt.__renderTarget);_e.bindFramebuffer(N.READ_FRAMEBUFFER,On.__webglFramebuffer),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Yt=0;Yt<Fe;Yt++)Ri&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(y).__webglTexture,ee,gt+Yt),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,Ee,Ht+Yt)),N.blitFramebuffer(Ze,et,Ze+He,et+Ae,Xe,ut,Xe+He,ut+Ae,N.DEPTH_BUFFER_BIT,N.NEAREST);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(ee!==0||y.isRenderTargetTexture||Ce.has(y)){let _t=Ce.get(y),Qt=Ce.get(z);_e.bindFramebuffer(N.READ_FRAMEBUFFER,k),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,V);for(let On=0;On<Fe;On++)Ri?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_t.__webglTexture,ee,gt+On):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_t.__webglTexture,ee),Xi?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Qt.__webglTexture,Ee,Ht+On):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Qt.__webglTexture,Ee),ee!==0?N.blitFramebuffer(Ze,et,Ze+He,et+Ae,Xe,ut,Xe+He,ut+Ae,N.COLOR_BUFFER_BIT,N.NEAREST):Xi?N.copyTexSubImage3D(Ve,Ee,Xe,ut,Ht+On,Ze,et,He,Ae):N.copyTexSubImage2D(Ve,Ee,Xe,ut,Ze,et,He,Ae);_e.bindFramebuffer(N.READ_FRAMEBUFFER,null),_e.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Xi?y.isDataTexture||y.isData3DTexture?N.texSubImage3D(Ve,Ee,Xe,ut,Ht,He,Ae,Fe,Dt,ln,Nt.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(Ve,Ee,Xe,ut,Ht,Nt.width,Nt.height,Fe,Dt,Nt.data):N.texSubImage3D(Ve,Ee,Xe,ut,Ht,He,Ae,Fe,Dt,ln,Nt):y.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Ee,Xe,ut,He,Ae,Dt,ln,Nt.data):y.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Ee,Xe,ut,Nt.width,Nt.height,Dt,Nt.data):N.texSubImage2D(N.TEXTURE_2D,Ee,Xe,ut,He,Ae,Dt,ln,Nt);_e.pixelStorei(N.UNPACK_ROW_LENGTH,fn),_e.pixelStorei(N.UNPACK_IMAGE_HEIGHT,St),_e.pixelStorei(N.UNPACK_SKIP_PIXELS,Wi),_e.pixelStorei(N.UNPACK_SKIP_ROWS,cn),_e.pixelStorei(N.UNPACK_SKIP_IMAGES,Rr),Ee===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&N.generateMipmap(Ve),_e.unbindTexture()},this.initRenderTarget=function(y){Ce.get(y).__webglFramebuffer===void 0&&Oe.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Oe.setTextureCube(y,0):y.isData3DTexture?Oe.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Oe.setTexture2DArray(y,0):Oe.setTexture2D(y,0),_e.unbindTexture()},this.resetState=function(){te=0,W=0,$=null,_e.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Ut=`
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
`;var Mr={ground:new at(395023),cool:new at(8164351),hot:new at(16738893),ice:new at(13625087),lilac:new at(11637759),teal:new at(4186319)},Co=new O(0,3.62,0);function Sh(){let i=(e,t=1)=>new O(e.r,e.g,e.b).multiplyScalar(t);return{uTime:{value:0},uCamPos:{value:new O},uCorePos:{value:Co.clone()},uHotPos:{value:new O(-5.4,.55,-1.6)},uCoolCol:{value:i(Mr.cool,1)},uCoreCol:{value:i(Mr.ice,1)},uCoreCol2:{value:i(Mr.teal,1)},uCoreCol3:{value:i(Mr.lilac,1)},uHotCol:{value:i(Mr.hot,1)},uFogCol:{value:new O(.0045,.006,.017)},uFogDen:{value:.02},uClip:{value:0},uPtr:{value:new Ke(0,-99,0,0)},uSwitch:{value:new Ke(0,-99,0,1)},uBeamA:{value:new Ke(0,0,0,0)},uBeamB:{value:new Ke(0,-1,0,0)},uTitleL:{value:[0,1,2,3,4].map(()=>new Ke(0,-99,0,0))},uTitleC:{value:[0,1,2,3,4].map(()=>new O(1,1,1))},uTitleOn:{value:0},uPalA:{value:new O(.8,.93,1)},uPalB:{value:new O(.66,.5,1)},uPalC:{value:new O(.16,.86,.8)},uPalMA:{value:new O(1,.1,.1)},uPalMB:{value:new O(.6,1,.1)},uPalMC:{value:new O(1,1,1)},uCoolColM:{value:new O(.5,.1,.12)},uCoreColM:{value:new O(1,.9,.85)},uHotColM:{value:new O(1,.2,.1)},uFogColM:{value:new O(.012,.002,.003)},uWorld:{value:new Ke(0,1,0,0)},uWorld2:{value:new Ke(0,0,0,0)},uRes:{value:new qe(1440,900)},uSil:{value:0},uInk:{value:1},uLead:{value:1},uLeadP:{value:1},uRing:{value:Array.from({length:10}).map(()=>new Ke(0,0,-99,0))},uWave:{value:[0,1,2,3].map(()=>new Ke(0,0,-99,0))},uLamp:{value:[0,1,2,3,4,5].map(()=>new Ke(0,-99,0,0))},uLampC:{value:[0,1,2,3,4,5].map(()=>new O)},uReflCore:{value:new Ke(.5,.5,1,.1)},uCoreScr:{value:new qe(.5,.5)},uFlow:{value:0},uRate:{value:1}}}function bh(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Vi=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function wi(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=i-n,o=e-s,c=t-r;a=a*a*(3-2*a),o=o*o*(3-2*o),c=c*c*(3-2*c);let l=(h,f,u)=>h+(f-h)*u;return l(l(l(Vi(n,s,r),Vi(n+1,s,r),a),l(Vi(n,s+1,r),Vi(n+1,s+1,r),a),o),l(l(Vi(n,s,r+1),Vi(n+1,s,r+1),a),l(Vi(n,s+1,r+1),Vi(n+1,s+1,r+1),a),o),c)}var Po=(i,e,t)=>.6*wi(i,e,t)+.4*wi(i*2.3+7.1,e*2.3+3.3,t*2.3+1.7),Sn=.8,Io=.29,mc=1.55,wh=i=>Sn*(1+.05*Math.sin(2*i+1.1)+.035*Math.sin(3*i+.4)),Eh=i=>Io*(.66+.34*Math.sin(i-1.9)+.2*Math.sin(2*i+.6)+.14*Math.sin(5*i+2.2)+.08*Math.sin(9*i+.7)),gc=`
  uniform float uZone;
  float zoneAt(vec4 clip){
    vec2 uv = clip.xy/max(clip.w, 1e-4)*0.5 + 0.5;
    float tear = 0.11*(vnoise2(vec2(uv.y*6.0, uTime*0.5)) - 0.5) + 0.06*(uv.y - 0.5);      // the tear's slow shape only: its fast tremble is not followed
    return (uv.x - mix(1.22, -0.22, uWorld.x) - tear)/max(uZone, 0.02);
  }
`,Th=`
  ${Ut}
  ${gc}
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
  }`,Zg=Th.replace("void main(){",`attribute float aI; uniform vec2 uExpCorner, uExpDim; uniform float uExpSel; varying vec4 vOut;
  void main(){`).replace("vec2 corner = position.xy;","vec2 corner = uExpCorner;").replace(/gl_Position = projectionMatrix\*viewMatrix\*vec4\(wp, 1\.0\);\s*\}\s*$/,`
    vOut = uExpSel < 0.5 ? vec4(wp, kind) : uExpSel < 1.5 ? vec4(wp, wi) : uExpSel < 2.5 ? vec4(wp, heat) : uExpSel < 3.5 ? vec4(ink, form)
      : uExpSel < 4.5 ? vec4(slab, spike, wire, life) : vec4(uRot*n, 0.35 + 2.2*r2);
    gl_Position = vec4((vec2(mod(aI, uExpDim.x), floor(aI/uExpDim.x)) + 0.5)/uExpDim*2.0 - 1.0, 0.0, 1.0); gl_PointSize = 1.0;
  }`),Kg=`
  ${Ut}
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
  }`,Jg=`
  ${Ut}
  ${gc}
  uniform mat3 uRot; uniform vec3 uOrigin; uniform float uScale, uSqueeze, uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec3 vN; varying float vWv;
  void main(){
    float th = atan(position.y, position.x);
    float a = th - uSpin;
    float rr = ${Sn.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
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
  }`,$g=`
  ${Ut}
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
  }`,jg=`
  ${Ut}
  ${gc}
  uniform mat3 uRot; uniform vec3 uOrigin; uniform float uScale, uSqueeze, uSpin;
  varying vec3 vW; varying vec2 vP; varying float vWv;
  void main(){
    vec3 p = vec3(position.xy, 0.0);
    float sc = mix(1.0, 0.85, uSqueeze)*uScale;
    vW = uOrigin + uRot*(p*sc); vP = position.xy;
    gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
    vWv = clamp(smoothstep(-0.45, 0.15, zoneAt(gl_Position))*uWorld.y + uWorld.z, 0.0, 1.0);
  }`,Qg=`
  ${Ut}
  uniform float uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec2 vP; varying float vWv;
  void main(){
    if(uSil > 0.5 || (uClip > 0.5 && vW.y < 0.0)) discard;
    float a = atan(vP.y, vP.x) - uSpin, r = length(vP);
    float rr = ${Sn.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
    float thick = clamp(0.66 + 0.34*sin(a - 1.9) + 0.2*sin(2.0*a + 0.6), 0.2, 1.2);
    float dr = (r - rr)/(${Io.toFixed(3)}*thick);
    float low = smoothstep(0.1, -0.85, vP.y/max(r, 1e-3));
    float body = exp(-dr*dr*1.3)*(dr < 0.0 ? exp(-dr*dr*1.6) : 1.0), heart = exp(-dr*dr*mix(14.0, 11.0, low));      // it does not fill the hole
    float mx = max(max(uPalA.r, uPalA.g), max(uPalA.b, 1e-3));
    vec3 D = pow(uPalA/mx, vec3(1.3));
    float kP = dot(uCoreCol, vec3(0.3333)), kM = clamp(dot(uCoreColM, vec3(0.3333))/1.25, 0.25, 1.6)*(1.0 + 0.5*uWorld2.y);
    vec3 cold = D*kP*(0.2*body + 0.1*heart);
    vec3 hot = (vec3(1.0, 0.16, 0.012)*(1.5 + 0.5*low)*body + mix(vec3(1.0, 0.3, 0.035), vec3(1.0, 0.93, 0.82), 0.4)*(3.0 + 1.2*low)*heart)*kM;
    vec3 col = mix(cold, hot*(1.0 + 1.1*uAnswer.x), vWv)*(1.0 - 0.6*smoothstep(0.0, 0.6, uWorld2.x));
    gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b))*2.0, 0.0, 1.0));
  }`,ev=i=>i>=1e5?34e3:i>=5e4?22e3:Math.min(i,14e3);function Ah(i,e,t=7){let n=bh(t),s=new mn;s.name="core";let r=ev(e),a=bh(t*977+131),o=new Float32Array(r*4),c=new Float32Array(r*4),l=new Float32Array(r*4),h=new Float32Array(r*4),f=new Float32Array(r*4),u=new Float32Array(r*4),m=Math.PI*2,v=Sn*.35;for(let I=0;I<r;I++){let k=n(),V=k<.58?0:k<.93?1:2,te=n(),W=te<.62?.0095+n()*.005:te<.955?.0145+n()*.0075:.03+n()*.012,$=0,Y=0,ne=0,pe=0,le=0,be=1,Z=1,xe=0,me=0,ce=1;if(V===0)for(let fe=0;fe<30;fe++){let Re=n()*m,Me=n()*m,Be=Math.max(Eh(Re),Io*.5),ze=Math.pow(n(),.42);n()<.15&&(ze=1+Math.min(-Math.log(1-n()*.999)*.3,1.5)),xe=Be*ze;let Pe=wh(Re),Ie=Math.cos(Me),Ue=Math.sin(Me);$=Math.cos(Re)*(Pe+xe*Ie),Y=Math.sin(Re)*(Pe+xe*Ie),ne=xe*Ue*.9,pe=Math.cos(Re)*Ie,le=Math.sin(Re)*Ie,be=Ue,Z=Math.min(ze,1);let ht=Po($*3.3+11,Y*3.3+5,ne*3.3+2),ke=wi($*9+2,Y*9+7,ne*9+4);if(ht>.43&&ke>.25+.3*(ze>.8?1:0)||ze<.35)break}else if(V===1){for(let fe=0;fe<60;fe++){me=Math.pow(n(),1.55);let Re=.8+.25*me,Me=-.08+.1*Math.sin(me*3.1+.6);$=Me+(n()*2-1)*Re,Y=v+me*(mc+Sn-v);let Be=$*3.4+Y*1.1+.8;ne=.2*Math.sin(Be)+(n()-.5)*.1*(1+me);let ze=-.2*3.4*Math.cos(Be),Pe=1/Math.hypot(ze,.15,1);pe=ze*Pe,le=.15*Pe,be=Pe;let Ie=Math.abs($-Me)/Re,Ue=Po($*2.2+3,Y*1.6+9,.5)-.3*Ie*Ie*Ie,ht=$+.05*Math.sin(Y*2.1+$*3),ke=.6*wi(ht*5.5+1,.3,4.2)+.4*wi(ht*15+8,.7,1.1),Je=me<.22?Ue>.33:ke>.4+.32*(me-.22)/.78+.15*Ie,Le=me>.3&&n()<.05;if((Je||Le)&&(Math.hypot($,Y)>Sn-.05||fe>50))break}me>.6&&(W*=.85),Z=.95,xe=0}else{let fe=n()*m,Re=n()*m;xe=Math.max(Eh(fe),.1)*(1.25+2*n()*n());let Be=wh(fe),ze=Math.cos(Re)*.5+.45,Pe=Math.sqrt(Math.max(1-ze*ze,0))*(n()<.5?-1:1);$=Math.cos(fe)*(Be+xe*ze),Y=Math.sin(fe)*(Be+xe*ze),ne=xe*Pe*.9,pe=Math.cos(fe)*ze,le=Math.sin(fe)*ze,be=Pe,Z=1,W*=.85}o[I*4]=$,o[I*4+1]=Y,o[I*4+2]=ne,o[I*4+3]=W;let oe=(te>=.955&&te<.985?.016+(W-.03)*.4:W)*(V===0?.9:.86);if(V===1){let fe=0;for(let Re=0;Re<80;Re++){let Me=a()*2-1;fe=Math.pow(a(),1.25),$=Me*(.98-.12*fe)-.03;let Be=Math.sqrt(Math.max(Sn*Sn-$*$*.62,.04))-.2+.22*(wi($*2.4+5,.4,2.2)-.5);Y=Be+fe*(Sn+mc-Be);let ze=$*3.1+Y*.9+.8;ne=.17*Math.sin(ze)+.08*Math.sin($*7.3+1.2)+(a()-.5)*.08*(1+fe);let Pe=Po($*1.15+3,Y*.95+9,.5),Ie=wi($*6+2,Y*6+4,1.5),Ue=!1;for(let[ot,Ct,dt,N]of[[-.42,.16,.12,.2],[.2,-.1,.3,.16],[.62,.12,.05,.12]]){let nt=ot+Ct*fe+.05*Math.sin(fe*7+ot*9);fe>dt&&Math.abs($-nt)<N*(fe-dt)*(.7+.6*Ie)&&(Ue=!0)}let ht=Math.abs(Me),ke=Math.pow(1-fe,1.9)*(1-.6*ht*ht*ht*ht),Je=!Ue&&Pe>.2+.5*fe*fe&&a()<.04+.96*ke,Le=a()<.035*(1-.5*fe);if((Je||Le)&&(Math.hypot($,Y)>Sn-.02||Re>70))break}ce=fe,fe>.6&&(oe*=.9)}else ce=Z;c[I*4]=$,c[I*4+1]=Y,c[I*4+2]=ne,c[I*4+3]=oe,l[I*4]=pe,l[I*4+1]=le,l[I*4+2]=be,l[I*4+3]=ce,h[I*4]=n(),h[I*4+1]=n(),h[I*4+2]=n(),h[I*4+3]=n(),f[I*4]=Math.min(Math.max(.5+(.7*wi($*.95+4,Y*.95+8,ne*.95+1)+.3*wi($*2.3+1,Y*2.3+6,ne*2.3+3)-.5)*2.3+(n()-.5)*.05,0),1),f[I*4+1]=n(),f[I*4+2]=V,f[I*4+3]=n(),u[I*4]=xe,u[I*4+1]=me,u[I*4+2]=Po($*1.1+20,Y*1.1+3,ne*1.1+6)+(n()-.5)*.1,u[I*4+3]=n()}let M=new An;M.setAttribute("position",new At(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),M.setIndex([0,1,2,2,1,3]),M.setAttribute("aP",new zt(c,4)),M.setAttribute("aT",new zt(l,4)),M.setAttribute("aR",new zt(h,4)),M.setAttribute("aC",new zt(f,4)),M.setAttribute("aH",new zt(o,4)),M.setAttribute("aE",new zt(u,4)),M.instanceCount=r;let p={...i,uRot:{value:new tt},uOrigin:{value:Co.clone()},uSpin:{value:0},uAnswer:{value:new Ke(0,0,9,0)},uZone:{value:.26},uImp:{value:[0,1,2,3,4,5].map(()=>new Ke(0,3.6,0,0))},uImpV:{value:[0,1,2,3,4,5].map(()=>new O)},uImpT:{value:[0,1,2,3,4,5].map(()=>new qe(-1,0))},uViewDir:{value:new O(0,0,-1)},uSizeK:{value:1},uScale:{value:1},uSqueeze:{value:0},uOpen:{value:0},tEnv:{value:null}},g=new yt({uniforms:p,side:Gt,vertexShader:Th,fragmentShader:Kg,alphaToCoverage:!0}),w=new yt({uniforms:p,vertexShader:Jg,fragmentShader:$g}),D=new Rt(M,g);D.frustumCulled=!1;let _=new sr(Sn,1,10,120);{let I=_.attributes.position,k=_.attributes.normal;for(let V=0;V<I.count;V++)I.setXYZ(V,I.getX(V)-k.getX(V),I.getY(V)-k.getY(V),I.getZ(V)-k.getZ(V))}let E=new Rt(_,w);E.frustumCulled=!1;let S=new yt({uniforms:p,vertexShader:jg,fragmentShader:Qg,transparent:!0,depthWrite:!1,blending:zi,blendEquation:Mi,blendSrc:Wn,blendDst:Wn,side:Gt}),d=new ir(.3,1.45,96,6),T=new Rt(d,S);T.frustumCulled=!1,T.renderOrder=2,s.add(D,E,T);let C=new pt,A=new ei,B={cold:new O(.3,.5,1),coldK:1,hot:new O(1,.5,.2),hotK:1,pos:Co.clone(),radius:Sn},G=()=>{let I=p.uPalA.value,k=Math.max(I.x,I.y,I.z,.001),V=p.uCoreCol.value,te=p.uCoreColM.value,W=p.uHotColM.value;B.cold.set(Math.pow(I.x/k,1.3),Math.pow(I.y/k,1.3),Math.pow(I.z/k,1.3)),B.coldK=(V.x+V.y+V.z)/3,B.hot.set(1+.16*(W.x-1),.36+.16*(W.y-.36),.05+.16*(W.z-.05)),B.hot.set(B.hot.x*.7+.3,B.hot.y*.7+.28,B.hot.z*.7+.25),B.hotK=Math.min(Math.max((te.x+te.y+te.z)/3/1.25,.25),1.6)*(1+.5*p.uWorld2.value.y),B.pos.copy(p.uOrigin.value),B.radius=Sn*p.uScale.value};return{group:s,shards:D,body:E,glow:T,uniforms:p,maxCount:r,light:B,ring:{radius:Sn,tube:Io,curtain:mc},setCount(I){M.instanceCount=Math.max(Math.min(1e3,r),Math.min(r,Math.floor(I)))},getCount(){return M.instanceCount},setZone(I){p.uZone.value=I},setTouch(I,k,V=1){p.uImpT.value[I].set(k,V)},pose(I,k){p.uSpin.value=k;{let V=0,te=0,W=9,$=p.uOrigin.value.x;for(let Y=0;Y<6;Y++){let ne=p.uImpT.value[Y].x,pe=p.uImpT.value[Y].y;if(!(ne<0||ne>3||pe<=0))if(p.uImp.value[Y].x<$){let le=Math.min(Math.max((ne-.1)/.28,0),1),be=le*le*(3-2*le)*Math.exp(-Math.max(ne-.38,0)*2.6);V=Math.max(V,be*pe)}else ne<W&&ne<1.2&&(W=ne,te=pe)}p.uAnswer.value.set(Math.min(V,1),Math.min(te,1),W,0)}A.set(-.1+.04*Math.sin(I*.21),.3*Math.sin(I*.13+.6),.03*Math.sin(I*.17+1)),C.makeRotationFromEuler(A),p.uRot.value.setFromMatrix4(C),G()},exportState(I,k){let te=Math.ceil(r/256),W=new Float32Array(r);for(let me=0;me<r;me++)W[me]=me;let $=new Kt(256,te,{type:Mn,format:tn,depthBuffer:!1,minFilter:bt,magFilter:bt}),Y=new An;Y.setAttribute("position",new At(new Float32Array(3),3));for(let me of["aP","aT","aR","aC","aH","aE"])Y.setAttribute(me,M.getAttribute(me));Y.setAttribute("aI",new zt(W,1)),Y.instanceCount=r;let ne={...p,uExpCorner:{value:new qe},uExpSel:{value:0},uExpDim:{value:new qe(256,te)}},pe=new yt({uniforms:ne,vertexShader:Zg,fragmentShader:"varying vec4 vOut; void main(){ gl_FragColor = vOut; }",blending:yi,depthTest:!1,depthWrite:!1}),le=new ts(Y,pe);le.frustumCulled=!1;let be=new ji;be.add(le);let Z=I.getRenderTarget(),xe=[];for(let[me,ce,oe]of[[0,0,0],[1,1,0],[2,0,1],[3,0,0],[4,0,0],[5,0,0]]){ne.uExpSel.value=me,ne.uExpCorner.value.set(ce,oe),I.setRenderTarget($),I.setClearColor(0,0),I.clear(),I.render(be,k);let fe=new Float32Array(256*te*4);I.readRenderTargetPixels($,0,0,256,te,fe),xe.push(fe)}return I.setRenderTarget(Z),$.dispose(),Y.dispose(),pe.dispose(),{count:r,width:256,height:te,passes:xe,rot:p.uRot.value.elements.slice(),origin:p.uOrigin.value.toArray(),scale:p.uScale.value,spin:p.uSpin.value,time:p.uTime.value,zone:p.uZone.value,seam:p.uWorld.value.x}},dispose(){M.dispose(),_.dispose(),d.dispose(),g.dispose(),w.dispose(),S.dispose()}}}function Rh(i,e,t){let n=new Kt(e,t,{type:rn,format:tn,depthBuffer:!0,stencilBuffer:!1,minFilter:Ft,magFilter:Ft,generateMipmaps:!1});n.texture.colorSpace=nn;let s=new Zt,r={...i,uRefl:{value:n.texture},uReflVP:{value:new pt},uWaves:{value:1},uSqueeze:{value:.5}},a=new _i(280,170,1,1);a.rotateX(-Math.PI/2),a.translate(22,0,-5);let o=new yt({uniforms:r,side:Gt,vertexShader:`
      varying vec3 vW;
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      ${Ut}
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
      }`}),c=new Rt(a,o);c.name="water",c.frustumCulled=!1,c.renderOrder=5;let l=new O;return{mesh:c,target:n,uniforms:r,setSize(h,f){n.setSize(Math.max(2,Math.floor(h)),Math.max(2,Math.floor(f)))},render(h,f,u,m){s.fov=Math.min(u.fov*2.3,96),s.aspect=u.aspect,s.near=u.near,s.far=u.far,s.updateProjectionMatrix(),s.position.set(u.position.x,-u.position.y,u.position.z),l.set(m.x,-m.y,m.z),s.up.set(0,1,0),s.lookAt(l),s.updateMatrixWorld(!0),r.uReflVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let v=i.uCamPos.value,M=v.y;c.visible=!1,i.uClip.value=1,v.y=-M;{let S=i.uCorePos.value,d=s.projectionMatrix.elements,T=u.projectionMatrix.elements;l.copy(S).project(s);let C=l.x,A=l.y;l.set(S.x,S.y+1.5,S.z).project(s),i.uReflCore.value.set(C*.5+.5,A*.5+.5,d[0]/T[0],Math.abs(l.y-A)*.5),l.copy(S).project(u),i.uCoreScr.value.set(l.x*.5+.5,l.y*.5+.5)}let p=i.uWorld.value.x,g=i.uRes.value.x,w=i.uRes.value.y,D=u.projectionMatrix.elements,E=((1.22-1.44*p)*2-1+D[8])/D[0]*s.projectionMatrix.elements[0];i.uWorld.value.x=(1.22-(E*.5+.5))/1.44,i.uRes.value.set(n.width,n.height),h.setRenderTarget(n),h.clear(),h.render(f,s),i.uWorld.value.x=p,i.uRes.value.set(g,w),v.y=M,i.uClip.value=0,c.visible=!0},dispose(){n.dispose(),a.dispose(),o.dispose()}}}function Ch(i,e){let t=99173,n=()=>(t=t*1664525+1013904223>>>0,t/4294967296),s=new Float32Array(e*4);for(let l=0;l<e;l++)s[l*4]=n(),s[l*4+1]=n(),s[l*4+2]=n(),s[l*4+3]=n();let r=new An;r.setAttribute("position",new At(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("aR",new zt(s,4)),r.instanceCount=e;let a={...i,uFocus:{value:13},uAperture:{value:60},uViewH:{value:900},uTanHalf:{value:.2867},uBox0:{value:new O(-8,.1,-7)},uBox1:{value:new O(18,9,20)}},o=new yt({uniforms:a,transparent:!0,depthWrite:!1,depthTest:!0,blending:yn,vertexShader:`
      ${Ut}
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
      }`}),c=new Rt(r,o);return c.frustumCulled=!1,c.renderOrder=10,c.name="dust",{mesh:c,uniforms:a,dispose(){r.dispose(),o.dispose()}}}var tv="varying vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";function vc(i,e,t,n=!1,s=0){let r=new Kt(Math.max(2,i|0),Math.max(2,e|0),{type:t,format:tn,depthBuffer:n,stencilBuffer:!1,samples:s,minFilter:Ft,magFilter:Ft,generateMipmaps:!1});return r.texture.colorSpace=nn,r}function Ph(i,e,t){let n=new Xt;n.setAttribute("position",new At(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let s=new Rt(n,null);s.frustumCulled=!1;let r=new is,a=rn,o=t.bloomLevels||5,c=2,l=2,h=vc(2,2,a,!0,t.samples||0);h.depthTexture=new Gn(2,2,Rn),h.depthTexture.minFilter=h.depthTexture.magFilter=bt;let f=vc(2,2,vn),u=[];for(let d=0;d<o;d++)u.push(vc(2,2,a));let m=(d,T,C={})=>new yt({vertexShader:tv,fragmentShader:d,uniforms:T,depthTest:!1,depthWrite:!1,...C}),v=m(`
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
    }`,{tScene:{value:h.texture},uTexel:{value:new qe},uThresh:{value:1.7}}),M=m(`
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
    }`,{tSrc:{value:null},uTexel:{value:new qe}}),p=m(`
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGain;
    void main(){
      vec2 t = uTexel;
      vec3 o = texture2D(tSrc, vUv).rgb*4.0;
      o += (texture2D(tSrc, vUv+vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv-vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv+vec2(0.0,t.y)).rgb + texture2D(tSrc, vUv-vec2(0.0,t.y)).rgb)*2.0;
      o += texture2D(tSrc, vUv+t).rgb + texture2D(tSrc, vUv-t).rgb + texture2D(tSrc, vUv+vec2(t.x,-t.y)).rgb + texture2D(tSrc, vUv+vec2(-t.x,t.y)).rgb;
      gl_FragColor = vec4(o/16.0*uGain, 1.0);
    }`,{tSrc:{value:null},uTexel:{value:new qe},uGain:{value:1}},{blending:yn,transparent:!0}),g=40,w=new Cs(new Uint8Array(g*g*g*4),g,g,g);w.format=tn,w.minFilter=w.magFilter=Ft,w.unpackAlignment=1,w.needsUpdate=!0;let D=new Promise((d,T)=>{let C=new Image;C.onload=()=>{let A=document.createElement("canvas");A.width=g,A.height=g*g;let B=A.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});B.drawImage(C,0,0),w.image.data.set(B.getImageData(0,0,g,g*g).data),w.needsUpdate=!0,d()},C.onerror=()=>T(new Error("agx.webp")),C.src="./agx.webp"}),_=m(`
    ${Ut}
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
    }`,{tScene:{value:h.texture},tBloom:{value:u[0].texture},tCube:{value:w},uAnswer:{value:new qe},uAnswerT:{value:new qe(9,9)},uHeat:{value:new Ke(.5,.5,0,0)},uBloomAt:{value:new Ke(.5,.5,0,0)},uWords:{value:Array.from({length:6},()=>new Ke)},uAspect:{value:1.6},tDepth:{value:h.depthTexture},uLensAt:{value:new Ke(.5,.5,.3,12.9)},uTexel:{value:new qe(1/2160,1/1350)},...e,uBloom:{value:Number(new URLSearchParams(location.search).get("pbloom")??.06)},uExposure:{value:1}}),E=m(`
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
    }`,{tSrc:{value:f.texture},uTexel:{value:new qe},uGrain:{value:.012},uSeed:{value:0},uFxaa:{value:1}}),S=(d,T)=>{s.material=d,i.setRenderTarget(T),i.render(s,r)};return{ready:D,sceneTarget:h,comp:_.uniforms,final:E.uniforms,bright:v.uniforms,get width(){return c},get height(){return l},setSize(d,T){c=d|0,l=T|0,h.setSize(c,l),f.setSize(c,l);let C=c>>1,A=l>>1;for(let B=0;B<o;B++)u[B].setSize(Math.max(2,C),Math.max(2,A)),C>>=1,A>>=1;v.uniforms.uTexel.value.set(1/c,1/l),E.uniforms.uTexel.value.set(1/c,1/l),_.uniforms.uTexel.value.set(1/c,1/l),_.uniforms.uAspect.value=c/l},render(d,T){S(v,u[0]);for(let C=1;C<o;C++)M.uniforms.tSrc.value=u[C-1].texture,M.uniforms.uTexel.value.set(1/u[C-1].width,1/u[C-1].height),S(M,u[C]);for(let C=o-1;C>0;C--)p.uniforms.tSrc.value=u[C].texture,p.uniforms.uTexel.value.set(1/u[C].width,1/u[C].height),p.uniforms.uGain.value=1,S(p,u[C-1]);S(_,f),E.uniforms.uSeed.value=T%1024/1024*7+.37,S(E,null)},dispose(){[h,f,...u].forEach(d=>d.dispose()),n.dispose()}}}var Ih=1,nv=3.6;function Lh(i=.25){let e={t:0,flow:0,rate:Ih,base:Ih,shed:.1,bulge:0,lastFlick:-10,glow:1,imp:[0,1,2,3,4,5].map(()=>({pos:new O(0,3.6,0),vel:new O,t0:-100,amp:0})),impNext:0,impLastT:-10,impLast:new O(99,99,99)};return e.step=t=>{e.t+=t;let n=e.base*(1+.12*Math.sin(e.t*.37));e.rate+=(n-e.rate)*t/(e.rate>n?2.4:1.2),e.flow+=e.rate*t*4.6;let s=Math.min(Math.max((e.rate-e.base-.2)/2,0),1),r=.1+.5*s;e.shed+=(r-e.shed)*t*(r>e.shed?4:.7),e.bulge+=(s-e.bulge)*t*5,e.glow=1+.3*s},e.impStrength=t=>{let n=e.imp[t],s=e.t-n.t0,r=s/(e.heal||1);if(s<0||r>5)return 0;let a=r<2.5?.7*(1-Math.pow(1-r/2.5,2)):.7+.3*((r-2.5)/2.5);return n.amp*Math.min(s/.15,1)*(1-a)},e.pointer=(t,n,s,r=!0,a=1)=>{let o=n.length();if(!r)return!1;if(e.t-e.impLastT>.07&&(t.distanceTo(e.impLast)>.22||e.t-e.impLastT>.3)&&o>.15){let c=e.imp[e.impNext];e.impNext=(e.impNext+1)%e.imp.length,c.pos.copy(t),c.vel.copy(n).multiplyScalar(1/Math.max(o,.001)).multiplyScalar(Math.min(o*.09,.9)),c.t0=e.t,c.amp=Math.min(.35+o*.07,1.25)*(s?1.4:1)*a,e.impLastT=e.t,e.impLast.copy(t)}return o>8.5&&e.t-e.lastFlick>.35?(e.flick(o),!0):!1},e.flick=t=>{e.rate=Math.min(Math.max(e.rate,e.base)+Math.min(Math.max(t*.07,.7),1.7),nv),e.lastFlick=e.t},e}function Lo(i,e,t,n){i=(i%360+360)%360;let s=(1-Math.abs(2*t-1))*e,r=s*(1-Math.abs(i/60%2-1)),a=t-s/2,o=i<60?s:i<120?r:i<240?0:i<300?r:s,c=i<60?r:i<180?s:i<240?r:0,l=i<120?0:i<180?r:i<300?s:r;return n[0]=Math.pow(o+a,2.2),n[1]=Math.pow(c+a,2.2),n[2]=Math.pow(l+a,2.2),n}var Uo={open:{cold:[[218,.9,.6,200,1,6.5],[208,.85,.63,262,1,6],[222,.6,.5,210,.5,4],[213,.95,.61,38,1,7],[226,.8,.6,200,.92,5.5]],hot:[[20,1,.56,214,1,6],[30,.8,.66,12,1,5],[14,1,.55,40,1,6.6],[16,.9,.42,30,.45,4],[24,1,.57,356,1,6]]},forge:{cold:[[216,.9,.6,205,.95,7],[210,.85,.62,226,.9,7]],hot:[[18,1,.56,210,1,6.4],[32,.75,.68,14,1,4.8],[12,1,.54,34,1,6.6],[16,.9,.42,28,.5,4],[24,1,.57,4,1,6]]},embers:{cold:[[218,.8,.56,205,.85,7],[212,.8,.58,226,.8,7]],hot:[[28,1,.55,8,.86,6.6],[18,1,.5,36,.62,5.2],[33,.95,.59,14,.92,6],[12,.95,.42,30,.45,4.4]]},turn:{cold:[[214,.92,.61,200,1,8],[222,.9,.6,206,1,8]],hot:[[20,1,.56,36,1,8],[13,1,.55,30,1,8]]},night:{cold:[[220,.85,.6,205,1,8],[208,.8,.64,226,1,8],[218,.5,.5,210,.5,4.6],[214,.92,.61,262,.95,7.4],[202,.85,.62,222,1,7.6]],hot:[[24,1,.55,8,.9,8],[16,1,.53,34,.85,8]]},calm:{cold:[[216,.85,.6,205,.78,8],[210,.8,.62,226,.74,8],[220,.6,.5,210,.48,5]],hot:[[22,1,.55,8,.78,8],[15,1,.53,32,.74,8],[20,.95,.43,30,.46,5]]}},S1=Object.keys(Uo),Mc="open",Oh=(i,e,t)=>({key:i,soft:e,cross:t,i:0,at:-99,from:null,now:null,name:"open"}),Bh=Oh("cold",!0,1.8),zh=Oh("hot",!1,.18),Fo=(i,e,t)=>{i.from=i.now?i.now.slice():null,i.i=e,i.at=t},iv={bench:"embers",road:"embers",tide:"night",notes:"night",rest:"calm",contact:"calm",torqwars:"forge",top:"open"},kh=i=>{Mc=Uo[i]?i:iv[i]||"open"},Dh=()=>({a:[0,0,0],b:[0,0,0],c:[0,0,0],hot:[0,0,0],k:1,h:0,s:1,state:0,lift:0}),xc={p:Dh(),m:Dh()},Nh=(i,e,t)=>{let n=e-i;return n>180&&(n-=360),n<-180&&(n+=360),i+n*t};function Fh(i,e,t,n){e<i.at-1&&(i.at=e,i.from=null,i.now=null),i.name!==Mc&&e-i.at>(i.soft?.5:.52)&&(i.soft||Sr(e))&&(i.name=Mc,Fo(i,0,e));let s=Uo[i.name][i.key];i.at<-50&&Fo(i,0,e),e-i.at>s[i.i%s.length][5]&&(i.soft||Sr(e))&&Fo(i,(i.i+1)%s.length,e);let r=s[i.i%s.length],a=Math.min((e-i.at)/i.cross,1),o=i.from?i.soft?a*a*(3-2*a):1-Math.pow(1-a,3):1,c=i.from||r,l=[Nh(c[0],r[0],o),c[1]+(r[1]-c[1])*o,c[2]+(r[2]-c[2])*o,Nh(c[3],r[3],o),c[4]+(r[4]-c[4])*o];i.now=l;let h=l[0]+(i.soft?n*14:-n*8);return Lo(h,l[1],l[2],t.a),Lo(l[3],i.soft?.92:1,i.soft?.56:.54,t.b),Lo(h,i.soft?l[1]*.92:l[1]*.35,i.soft?Math.min(l[2]+.12,.76):Math.min(l[2]+.2,.94),t.c),Lo(i.soft?24:l[0],i.soft?.9:1,i.soft?.6:.58,t.hot),t.k=l[4],t.h=h,t.s=l[1],t.state=i.i,t.lift=0,t}var Uh=.52,Do=-9;function Sr(i,e){return i<Do&&(Do=i-Uh),!e&&i-Do<Uh?!1:(Do=i,!0)}function Hh(i,e=0){return Fh(Bh,i,xc.p,e),Fh(zh,i,xc.m,e),xc}var _c=-9;function Vh(i,e){if(e-_c<.7&&e>=_c)return;_c=e;let t=i==="metal"?zh:Bh;e-t.at<1.2||!t.soft&&!Sr(e)||Fo(t,(t.i+1)%Uo[t.name][t.key].length,e)}var yc=-1,ri=i=>`rgb(${Math.round(Math.pow(Math.min(Math.max(i[0],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[1],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[2],0),1),1/2.2)*255)})`,No=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t];function Gh(i,e,t){if(t-yc<.15&&t>=yc)return null;yc=t;let n=document.documentElement.style,s={p1:ri(i.p.a),p2:ri(i.p.b),p3:ri(i.p.c),m1:ri(i.m.a),m2:ri(i.m.b),m3:ri(i.m.c),c1:ri(No(i.p.a,i.m.a,e)),c2:ri(No(i.p.b,i.m.b,e)),c3:ri(No(i.p.c,i.m.c,e)),hot:ri(No(i.p.hot,i.m.hot,e))};for(let r in s)n.setProperty("--"+r,s[r]);return n.setProperty("--w",e.toFixed(3)),s}var Oo="bg.music";var Bo=["piano","metal"],Ei=(i,e=0,t=1)=>Math.min(t,Math.max(e,+i||0));function Wh(i={}){let e={piano:i.piano||"",metal:i.metal||""},t=i.target??-20,n=i.map||null,s={piano:i.lufs?.piano??n?.piano.lufs??-20,metal:i.lufs?.metal??n?.metal.lufs??-10},r=i.metalTrim??-1.5,a=i.offset||0,o=i.veil??!!n,c=i.follow??.7,l=i.storage===null?null:i.storage||Pe(),h=new Set,f={piano:!1,metal:!1},u={state:"checking",world:Ei(i.world??0),off:!1,auto:!1},m=Ei(i.volume??.3,0,.3),v=0,M=!1,p=!1,g=!1,w=!1,D={},_,E,S,d,T,C={},A=0,B=0,G=null,I=0,k=u.world,V=!1,te=0,W=0,$=0,Y=!1,ne=0,pe="piano",le=Ie();u.off=!!le?.off,le&&Date.now()-le.at<6*36e5&&Number.isFinite(le.t)&&(G=le.t);let be=n?n.p.length-1:0,Z=n?n.metal.end-n.metal.start:0,xe=n?n.piano.end-n.piano.start:0;function me(x){if(!n)return x-a;let L=(x-n.metal.start)/n.beat,P=Math.floor(L/be),q=L-P*be,X=Math.min(be-1,Math.floor(q));return n.p[X]+(n.p[X+1]-n.p[X])*(q-X)+P*xe}function ce(x){if(!n)return x+a;let L=Math.floor((x-n.p[0])/xe),P=x-L*xe,q=0,X=be;for(;X-q>1;){let K=q+X>>1;n.p[K]<=P?q=K:X=K}return n.metal.start+(q+(P-n.p[q])/(n.p[q+1]-n.p[q]))*n.beat+L*Z}function oe(x){if(!n)return 1;let L=(x-n.metal.start)/n.beat,P=(Math.floor(L)%be+be)%be;return(n.p[P+1]-n.p[P])/n.beat}let fe=()=>{let x=ze();h.forEach(L=>{try{L(x)}catch{}})},Re=x=>{u.state!==x&&(u.state=x,navigator.mediaSession&&(navigator.mediaSession.playbackState=x==="on"?"playing":x==="paused"?"paused":"none"),fe())},Me=x=>C[x].els[C[x].act].currentTime;function Be(){return M?C.metal&&(pe==="metal"||!C.piano)?Me("metal"):ce(Me("piano")):G??(n?n.metal.start:0)}function ze(){let x=Be(),L=n?((x-n.metal.start)/n.beat%be+be)%be:0;return{state:u.state,off:u.off,auto:u.auto,world:u.world,time:x,bar:n?Math.floor(L/12)+1:0,lead:I,has:{...f}}}function Pe(){try{let x=window.localStorage;return x.getItem(Oo),x}catch{return null}}function Ie(){try{return JSON.parse(l.getItem(Oo))}catch{return null}}function Ue(x){$=performance.now();let L=u.off;u.off=x??Ie()?.off??u.off;try{l.setItem(Oo,JSON.stringify({off:u.off,t:+Be().toFixed(2),at:Date.now()}))}catch{}u.off!==L&&fe()}let ht=(async()=>{let x=Bo.filter(L=>e[L]);return await Promise.all(x.map(async L=>{if(i.probe===!1){f[L]=!0;return}try{let P=await fetch(e[L],{method:"HEAD"});f[L]=P.ok||P.status===405}catch{f[L]=!1}})),Re(f.piano||f.metal?"off":"none"),u.state!=="none"})(),ke=()=>Bo.filter(x=>C[x]),Je=()=>!!(C.piano&&C.metal),Le=x=>({piano:Je()?Math.cos(x*Math.PI/2):1,metal:Je()?Math.sin(x*Math.PI/2):1}),ot=x=>!o||!Je()||x>=.97?2e4:200*100**x;function Ct(){_=new(window.AudioContext||window.webkitAudioContext);try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}E=_.createGain(),E.gain.value=0,S=_.createGain();let x=_.createWaveShaper(),L=4097,P=.45,q=.7,X=new Float32Array(L);for(let ae=0;ae<L;ae++){let Q=ae/(L-1)*2-1,ye=Math.abs(Q);X[ae]=Math.sign(Q)*(ye<=P?ye:P+(q-P)*Math.tanh((ye-P)/(q-P)))}x.curve=X,x.oversample="4x",S.connect(x).connect(E),(i._tap&&i._tap(E,_)||E).connect(_.destination);let he=u.world>.5&&f.metal||!f.piano?"metal":"piano";for(let ae of Bo){if(!f[ae])continue;let Q={name:ae,els:[],eg:[],act:0,armed:0,start:n?n[ae].start:0,end:n?n[ae].end:0,pads:!!(n&&n.post>0)};Q.trim=_.createGain(),Q.base=Math.min(4,10**((t-s[ae]+(ae==="metal"?r:0))/20)),Q.trim.gain.value=Q.base,Q.wg=_.createGain();for(let ye=0;ye<(Q.pads?2:1);ye++){let Ne=new Audio;new URL(e[ae],location.href).origin!==location.origin&&(Ne.crossOrigin="anonymous"),Ne.preload=ye?"none":"auto",ae===he&&(Ne.src=e[ae]);let rt=_.createGain();rt.gain.value=ye?0:1,_.createMediaElementSource(Ne).connect(rt).connect(Q.trim),Ne.addEventListener("error",()=>{(C[ae]===Q||D[ae]===Q)&&nt(ae)}),Ne.addEventListener("ended",()=>Mt(Q,Ne)),Q.els.push(Ne),Q.eg.push(rt)}if(ae==="metal"?(d=_.createBiquadFilter(),d.type="lowpass",d.Q.value=.5,Q.trim.connect(d).connect(Q.wg)):Q.trim.connect(Q.wg),Q.wg.connect(S),ae!==he){Q.wg.gain.value=0,D[ae]=Q;continue}T=_.createAnalyser(),T.fftSize=2048,Q.trim.connect(T),C[ae]=Q}let re=Le(u.world);for(let ae of ke())C[ae].wg.gain.value=re[ae];d&&(d.frequency.value=ot(u.world));let Te=navigator.mediaSession;if(Te)try{Te.setActionHandler("play",()=>Oe()),Te.setActionHandler("pause",()=>R()),dt()}catch{}}function dt(){let x=navigator.mediaSession,L=i.meta?.[u.world>=.5?"metal":"piano"];x&&window.MediaMetadata&&(x.metadata=new MediaMetadata({title:L?.title||document.title,artist:L?.artist||""}))}function N(){for(let x of Bo){let L=D[x];if(!L||L.els[0].src)continue;let P=L.els[0];P.addEventListener("canplay",()=>{if(D[x]!==L)return;if(delete D[x],M){let X=x==="metal"?Be():me(Be());X>=0&&(P.currentTime=X)}if(C[x]=L,u.state==="on"){P.play().catch(()=>{});let X=L.els[1];L.pads&&X.play().then(()=>{L.els[L.act]!==X&&!L.armed&&X.pause()},()=>{})}let q=Le(u.world);for(let X of ke())C[X].wg.gain.setTargetAtTime(q[X],_.currentTime,.4);d&&d.frequency.setTargetAtTime(ot(u.world),_.currentTime,.4),fe()},{once:!0});for(let q of L.els)q.src=e[x];P.load()}}function nt(x){if(f[x]=!1,delete D[x],C[x])for(let P of C[x].els)try{P.pause()}catch{}if(delete C[x],!C.piano&&!C.metal){A++,clearInterval(B),_&&_.suspend(),Re("none");return}let L=Le(u.world);for(let P of ke())C[P].wg.gain.setTargetAtTime(L[P],_.currentTime,.05);d&&d.frequency.setTargetAtTime(ot(u.world),_.currentTime,.05),fe()}function Mt(x,L){if(!(u.state!=="on"||L!==x.els[x.act])){if(Y){L.currentTime=0,L.play().catch(()=>{});return}if(x.pads){L.currentTime=x.start,L.play().catch(()=>{});return}if(!(x.name!==pe&&Je()))for(let P of ke()){let q=C[P].els[0];q.currentTime=P==="metal"&&C.piano?Math.max(0,a):0,q.play().catch(()=>{})}}}function ft(x,L,P){let q=new Float32Array(T.fftSize),X=performance.now(),K=()=>{if(x!==A||performance.now()-X>4e3)return;T.getFloatTimeDomainData(q);let he=0;for(;he<q.length&&Math.abs(q[he])<1e-5;)he++;if(he===q.length){requestAnimationFrame(K);return}let re=(L.currentTime-P)/(L.playbackRate||1)-(q.length-he)/_.sampleRate;he>0&&re>-.05&&re<.8&&(I=Math.max(0,re))};K()}let _e=(x,L)=>{L=Ei(L,.5,2),(L===1?x.playbackRate!==1:Math.abs(x.playbackRate-L)>.0015)&&(x.playbackRate=L)};function Pt(){if(u.state!=="on")return;let x=performance.now(),L=Math.min(.3,(x-(te||x))/1e3);if(te=x,x-$>2e3&&Ue(),Y)return;if(V){let Q=u.world-k,ye=L/2.5;k=Math.abs(Q)<=ye?u.world:k+Math.sign(Q)*ye,k===u.world&&(V=!1)}else ne||(k=u.world);let P=Ei((k-.15)/.7),q=P*P*(3-2*P);Je()?pe=pe==="piano"?k>.55?"metal":"piano":k<.45?"piano":"metal":pe=C.piano?"piano":"metal";let X=C[pe],K=Je()?C[pe==="piano"?"metal":"piano"]:null,he=X.els[X.act];if(_.state!=="running"||he.paused&&!he.ended){W=W||x,x-W>700&&(W=0,R("outside"));return}if(W=0,he.paused||he.seeking)return;let re=Be(),Te=oe(re),ae={piano:q===0?1:Te**q,metal:q===1?1:Te**(q-1)};if(_e(he,ae[pe]),K){let Q=K.els[K.act];if(!Q.seeking&&Q.readyState>=3){let ye=pe==="metal"?me(he.currentTime):ce(he.currentTime),Ne=K.end-K.start,rt=Q.currentTime-ye;Ne>0&&(rt-=Math.round(rt/Ne)*Ne);let Ge=K.wg.gain.value>.06;if(Q.paused&&Q.play().catch(()=>{}),Math.abs(rt)>(Ge?.4:.15)){let Qe=Q.currentTime-rt+.03;if(Ne>0){for(;Qe>=K.end+(n?n.post:0)-.4;)Qe-=Ne;for(;Qe<K.start-(n?n.pre:0);)Qe+=Ne}Qe>=0&&Qe<(Q.duration||1e9)&&(Q.currentTime=Qe),K.armed=0,_e(Q,ae[K.name])}else _e(Q,ae[K.name]*(1-Ei(rt*1.3,-.12,.12)))}}if(n&&n.d&&C.metal&&c){let Q=(((re-n.metal.start)/n.beat/12-.5)%n.bars+n.bars)%n.bars,ye=Math.floor(Q),Ne=Q-ye,rt=Ei(c*(n.d[ye]*(1-Ne)+n.d[(ye+1)%n.bars]*Ne),-5,4);C.metal.trim.gain.setTargetAtTime(C.metal.base*10**(rt/20),_.currentTime,.5)}for(let Q of ke())C[Q].pads&&Ce(C[Q])}function Ce(x){let L=x.els[x.act],P=x.els[1-x.act],q=x.end-x.start,X=L.currentTime;if(X<x.end-1)return;let K=_.currentTime;if(!x.armed){P.playbackRate=L.playbackRate;try{P.currentTime=X-q+.02}catch{return}P.play().catch(()=>{}),x.armed=performance.now();return}if(P.seeking||P.paused)return;let he=P.currentTime-(X-q),re=X>x.end+n.post-.45;if(_e(P,L.playbackRate*(1-Ei(he*1.5,-.12,.12))),!(re||X>=x.end-.55&&performance.now()-x.armed>350&&Math.abs(he)<.012))return;let Te=x.eg[x.act].gain,ae=x.eg[1-x.act].gain;Te.setValueAtTime(1,K),Te.linearRampToValueAtTime(0,K+.04),ae.setValueAtTime(0,K),ae.linearRampToValueAtTime(1,K+.04),_e(P,L.playbackRate),x.act=1-x.act,x.armed=0,setTimeout(()=>{x.els[x.act]!==L&&L.pause()},200)}function Oe(x){let L=x==="auto";if(!L)Ue(!1);else if((Ie()?.off??u.off)||document.visibilityState==="hidden")return!1;if(u.state==="none"||u.state==="checking")return!1;if(u.state==="on")return!0;try{_||Ct()}catch{return Re("none"),!1}let P=++A,q=!M;u.auto=L,u.state==="loading"?fe():Re("loading"),_.resume().catch(()=>{});for(let ae in D)for(let Q of D[ae].els)Q.src||Q.load();E.gain.cancelScheduledValues(_.currentTime),E.gain.setValueAtTime(0,_.currentTime);let X=ke();if(q){let ae=G??(n?n.metal.start:0);n&&!(ae>=n.metal.start&&ae<n.metal.end)&&(ae=n.metal.start);for(let Q of X){let ye=Q==="metal"?ae:me(ae);if(ye>.01&&Math.abs(C[Q].els[0].currentTime-ye)>.05)try{C[Q].els[0].currentTime=ye}catch{}}}if(q){for(let ae of X)if(C[ae].pads){let Q=C[ae].els[1];Q.play().then(()=>{(!C[ae]||C[ae].els[C[ae].act]!==Q&&!C[ae].armed)&&Q.pause()},()=>{})}}let K=X.map(ae=>C[ae].els[C[ae].act]),he=setTimeout(()=>{if(!(P!==A||u.state!=="loading")){for(let ae of ke())C[ae].els[C[ae].act].readyState<3&&nt(ae);u.state==="loading"&&re()}},9e3),re=()=>{if(clearTimeout(he),P!==A||!ke().length)return;let ae=C.piano?.els[0],Q=C.metal?.els[0];if(Y=!n&&!!(ae&&Q)&&!(i.sync??Math.abs((ae.duration||0)-(Q.duration||0))<3),Y)for(let Ge of ke())C[Ge].els[0].loop=!0;else if(Je()){let Ge=C.metal.els[C.metal.act],Qe=ce(Me("piano"));Math.abs(Ge.currentTime-Qe)>.05&&Qe>=0&&(Ge.currentTime=Qe)}let ye=_.currentTime;E.gain.setValueAtTime(0,ye);let Ne=(v-performance.now())/1e3,rt=Ne>-2&&v?Math.min(1.6,Math.max(.5,Ne)):1.6;E.gain.linearRampToValueAtTime(m*.35,ye+rt*.5),E.gain.linearRampToValueAtTime(m,ye+rt),M=!0,k=u.world,pe=Je()?k>.5?"metal":"piano":ke()[0],te=0,clearInterval(B),B=setInterval(Pt,80),Re("on"),Ue(),N()},Te=K[0].currentTime;return Promise.all(K.map((ae,Q)=>ae.play().then(()=>!0,ye=>ye&&ye.name==="NotAllowedError"?"no":(ye&&ye.name==="AbortError"||nt(X[Q]),!1)))).then(async ae=>{if(P!==A)return;let Q=!ae.includes("no")&&await Promise.race([_.resume().then(()=>!0,()=>!1),new Promise(ye=>setTimeout(()=>ye(_.state==="running"),500))]);if(P===A){if(!Q){clearTimeout(he);for(let ye of K)ye.pause();_.suspend(),Re("off");return}u.state==="loading"&&re()}}),ft(P,K[0],Te),!0}function R(x){if(x||Ue(!0),u.state!=="on"&&u.state!=="loading")return;let L=++A;clearInterval(B),x!=="other"&&Ue();let P=_.currentTime;E.gain.cancelScheduledValues(P),E.gain.setValueAtTime(E.gain.value,P),E.gain.linearRampToValueAtTime(0,P+.6),Re("paused"),setTimeout(()=>{if(L===A){for(let q of ke()){let X=C[q];for(let K of X.els)K.pause();X.armed=0,X.eg.forEach((K,he)=>{K.gain.cancelScheduledValues(0),K.gain.value=he===X.act?1:0})}_.suspend()}},.6*1e3+30)}let b=()=>u.state==="on"||u.state==="loading"&&!u.auto?(R(),!1):Oe(),J=()=>[S.gain,...ke().map(x=>C[x].wg.gain),...d?[d.frequency]:[]];function ve(){if(clearTimeout(ne),ne=0,!_)return;let x=_.currentTime;for(let L of J())L.cancelScheduledValues(x),L.setValueAtTime(L.value,x);S.gain.setTargetAtTime(1,x,.01)}function ue(x){if(u.world=Ei(x),V=!1,!_)return;ve();let L=Le(u.world);for(let P of ke())C[P].wg.gain.setTargetAtTime(L[P],_.currentTime,.05);d&&d.frequency.setTargetAtTime(ot(u.world),_.currentTime,.05)}function Se(x=0){if(u.state!=="on"||!ke().length)return-1;if(n){let he=C.metal?C.metal.els[C.metal.act]:null,re=Be()-I,Te=he?he.playbackRate:1/oe(re),ae=(re-n.metal.start)/n.beat;for(let Q of[1,.5]){let ye=Math.ceil(ae/Q-1e-6)*Q,Ne=(ye-ae)*n.beat/Te*1e3;if(Ne<x&&(Ne+=Q*n.beat/Te*1e3),Ne<=300)return Ne}return-1}let L=i.crossings,P=C.piano?.els[0]||C.metal?.els[0];if(!L)return-1;let q=P.currentTime-I,X=q+x/1e3,K=-1;if(Array.isArray(L))K=L.find(he=>he>=X)??-1;else if(L.bpm>0){let he=60/L.bpm,re=L.first||0;K=re+Math.ceil((X-re)/he-1e-6)*he}return K<0?-1:(K-q)*1e3}function F(x){let L=x==="metal"||x===1||x===!0,P=L?1:0;if(!_||u.state!=="on")return ue(P),k=P,dt(),fe(),L?.08*1e3:0;ve(),u.world=P,dt();let q=_.currentTime,X=Le(P),K=Se(L?.08*1e3:0);(K<0||K>300)&&(K=L?.08*1e3:0);let he=q+K/1e3;if(L){let re=Math.max(q,he-.08);S.gain.cancelScheduledValues(q),S.gain.setValueAtTime(1,re),S.gain.linearRampToValueAtTime(.03,re+.02),S.gain.setValueAtTime(.03,he),S.gain.linearRampToValueAtTime(1,he+.006);for(let Te of ke()){let ae=C[Te].wg.gain;ae.cancelScheduledValues(q),ae.setValueAtTime(ae.value,q),ae.setValueAtTime(X[Te],he)}d&&(d.frequency.cancelScheduledValues(q),d.frequency.setValueAtTime(d.frequency.value,q),d.frequency.setValueAtTime(2e4,he)),V=!1,ne=setTimeout(()=>{ne=0,k=1},Math.max(0,K-40))}else{let Te=Je()?Math.acos(Ei(C.piano.wg.gain.value))/(Math.PI/2):0;for(let ae of ke()){let Q=new Float32Array(64),ye=C[ae].wg.gain;for(let Ne=0;Ne<64;Ne++)Q[Ne]=Le(Te+(P-Te)*(Ne/63))[ae];ye.cancelScheduledValues(q),ye.setValueAtTime(ye.value,q);try{ye.setValueCurveAtTime(Q,he+.001,2.5)}catch{ye.setTargetAtTime(X[ae],he,.6)}}d&&(d.frequency.cancelScheduledValues(q),d.frequency.setValueAtTime(Math.min(2e4,d.frequency.value),he),d.frequency.exponentialRampToValueAtTime(ot(0),he+2.5)),k=Te,V=!0}return fe(),K}let U=()=>ht.then(()=>{u.state!=="on"&&u.state!=="loading"&&Oe("auto")}),H=["pointerdown","pointerup","touchend","click","keydown"];function ie(x){x.target?.closest?.("[data-sound]")||x.type==="keydown"&&(x.key==="Escape"||x.metaKey||x.ctrlKey||x.altKey)||x.button>0||x.type==="pointerdown"&&x.pointerType!=="mouse"||x.type!=="click"&&navigator.userActivation&&!navigator.userActivation.isActive||u.state!=="on"&&!u.off&&Oe("auto")}function ge(x){if(!(p||navigator.connection?.saveData)){p=!0;for(let L of H)document.addEventListener(L,ie,{capture:!0,passive:!0});Promise.resolve(x).then(()=>{w=!0,U()})}}return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?(u.state==="on"||u.state==="loading")&&(g=!0,R("hidden")):(g||w)&&(g=!1,U())}),window.addEventListener("pagehide",()=>{u.state==="on"&&Ue()}),window.addEventListener("storage",x=>{if(x.key!==Oo)return;let L=!!Ie()?.off;L!==u.off&&(u.off=L,L&&R("other"),fe())}),{ready:ht,arrive:ge,play:()=>Oe(),pause:()=>R(),toggle:b,lands:x=>{v=performance.now()+x},setWorld:ue,flip:F,nextCrossing:Se,get:ze,subscribe(x){return h.add(x),()=>h.delete(x)},_peek:()=>({volume:E?.gain.value??0,ctx:_?.state,at:Be(),lead:pe,tw:k,tracks:Object.fromEntries(ke().map(x=>[x,{t:Me(x),rate:C[x].els[C[x].act].playbackRate,act:C[x].act,armed:!!C[x].armed}])),err:Je()?Me("piano")-me(Me("metal"))-Math.round((Me("piano")-me(Me("metal")))/(xe||1e9))*(xe||0):0})}}var sv=`#bg-sound{position:fixed;right:calc(8px + env(safe-area-inset-right,0px));bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:2147483000;box-sizing:border-box;width:44px;height:44px;min-width:44px;min-height:44px;margin:0;padding:0;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(6,7,15,.72);color:#eef0ff;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#bg-sound[hidden]{display:none}
#bg-sound svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
#bg-sound .bg-on,#bg-sound[aria-pressed="true"] .bg-off{display:none}
#bg-sound[aria-pressed="true"] .bg-on{display:inline}
#bg-sound:focus-visible{outline:3px solid currentColor;outline-offset:2px}
@media print{#bg-sound{display:none}}
@media (forced-colors:active){#bg-sound{background:Canvas;color:CanvasText;border:1px solid CanvasText}}`,rv='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9.5h3.5L12.5 5v14l-5-4.5H4z"/><path class="bg-on" d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2"/><path class="bg-off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';function Xh(i,e={}){if(!document.getElementById("bg-sound-css")){let r=document.createElement("style");r.id="bg-sound-css",r.textContent=sv,document.head.append(r)}let t=document.createElement("button");t.type="button",t.id="bg-sound",t.className="music-btn",t.dataset.sound="",t.setAttribute("aria-label",e.label||"Sound"),t.innerHTML=rv;let n=r=>{t.hidden=r.state==="none"||r.state==="checking",t.setAttribute("aria-pressed",String(r.state==="on"||r.state==="loading"&&!r.auto)),t.dataset.state=r.state};t.addEventListener("click",()=>i.toggle());let s=i.subscribe(n);return n(i.get()),{el:t,destroy(){s(),t.remove()}}}var qh={loop:159.99709750566893,beat:.47618183781449086,bars:28,pre:1,post:1.6,metal:{start:1,end:160.99709750566893,lufs:-20.05},piano:{start:1,end:132.1872,lufs:-20.01},p:[1.012,1.558,1.94,2.29,2.628,2.992,3.344,3.691,4.038,4.363,4.723,5.108,5.579,6.064,6.39,6.722,7.072,7.434,7.775,8.137,8.499,8.856,9.199,9.533,9.975,10.406,10.802,11.161,11.529,11.883,12.234,12.729,13.072,13.439,13.756,14.111,14.573,14.989,15.367,15.692,16.075,16.416,16.809,17.199,17.579,18.009,18.438,18.857,19.379,19.776,20.269,20.719,21.101,21.453,21.849,22.205,22.52,22.942,23.478,23.945,24.359,24.75,25.121,25.488,25.841,26.195,26.552,26.902,27.249,27.653,28.059,28.606,28.989,29.503,29.845,30.219,30.596,30.922,31.399,31.842,32.189,32.593,32.936,33.279,33.639,34.23,34.558,34.932,35.276,35.609,36.078,36.455,36.808,37.208,37.626,38.079,38.489,38.973,39.345,39.686,40.055,40.372,40.714,41.085,41.398,41.771,42.128,42.477,42.959,43.415,43.746,44.113,44.511,44.855,45.234,45.603,46.043,46.444,46.856,47.3,47.719,48.107,48.487,48.787,49.126,49.466,49.808,50.159,50.507,50.935,51.413,51.833,52.259,52.615,52.959,53.325,53.705,54.032,54.415,54.735,55.077,55.451,55.836,56.219,56.709,57.149,57.485,57.868,58.227,58.617,58.98,59.437,59.766,60.149,60.492,60.836,61.322,61.659,62.157,62.529,62.895,63.243,63.681,64.05,64.51,64.867,65.249,65.624,66.131,66.67,67.028,67.382,67.736,68.085,68.491,68.833,69.173,69.559,69.969,70.428,70.896,71.184,71.546,71.893,72.254,72.613,72.962,73.362,73.665,74.091,74.477,74.813,75.279,75.769,76.139,76.5,76.835,77.196,77.587,77.933,78.304,78.7,79.095,79.457,79.909,80.391,80.753,81.073,81.466,81.818,82.16,82.522,82.884,83.3,83.686,84.153,84.609,85.037,85.385,85.784,86.139,86.503,86.962,87.346,87.811,88.166,88.547,88.994,89.399,89.83,90.189,90.621,90.939,91.272,91.694,92.104,92.475,92.843,93.182,93.567,94.047,94.526,94.866,95.198,95.548,95.949,96.348,96.735,97.249,97.649,98.004,98.462,98.908,99.432,99.804,100.146,100.511,100.891,101.307,101.728,102.102,102.613,103.036,103.454,103.979,104.499,104.836,105.215,105.591,106.107,106.595,107.076,107.514,107.956,108.289,108.656,109.039,109.46,109.805,110.165,110.512,111,111.494,111.964,112.383,112.788,113.108,113.474,113.819,114.248,114.617,115.018,115.329,115.66,116.035,116.428,116.771,117.154,117.519,117.885,118.369,118.775,119.099,119.47,119.81,120.165,120.539,120.875,121.22,121.649,122.013,122.488,122.849,123.249,123.615,123.983,124.35,124.703,125.163,125.599,125.902,126.298,126.743,127.066,127.546,128.023,128.38,128.805,129.194,129.542,129.933,130.349,130.642,131.056,131.45,131.801,132.187],d:[-4.4,-1.7,.1,-.9,-2,-2,-1.9,1.4,-3.6,-.9,.1,1.1,.4,-1.8,.7,4.4,.2,4.6,-.5,-1.5,-1.2,-1.3,-4.2,-.9,-.2,2.8,.5,-2.8]},Xn={text:"Beethoven, Moonlight Sonata, first movement. Recordings by Paul Pitman (Musopen) and DavidKBD.",href:"https://davidkbd.itch.io/concerto-vol2-classical-music-turned-to-metal-assets-pack",linkText:"DavidKBD"},Yh={piano:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: Paul Pitman (Musopen)"},metal:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: DavidKBD"}};function av(i){let e=Xn.linkText?Xn.text.lastIndexOf(Xn.linkText):-1;if(e>=0&&Xn.href){let t=document.createElement("a");t.href=Xn.href,t.rel="noopener",t.textContent=Xn.linkText,i.replaceChildren(Xn.text.slice(0,e),t,Xn.text.slice(e+Xn.linkText.length))}else i.textContent=Xn.text;i.hidden=!1}function ov(){let i=!!document.querySelector('script[src*="hero.js"]'),e=document.documentElement.classList;return new Promise(t=>{let n=r=>document.readyState==="complete"?setTimeout(t,r):addEventListener("load",()=>setTimeout(t,r),{once:!0});if(!i)return n(400);let s=setInterval(()=>{(e.contains("hero-live")||e.contains("hero-still"))&&(clearInterval(s),setTimeout(t,60))},50);n(3e4)})}function Zh(i,e={}){let t=e.base===void 0?"./":e.base,n=window.builderguyMusic||null;try{if(!n){let r=0;try{r=localStorage.getItem("builderguy.world")==="metal"?1:0}catch{}n=Wh({piano:t+"audio/piano.mp4",metal:t+"audio/metal.mp4",map:qh,meta:Yh,world:r,probe:!1}),window.builderguyMusic=n,window.__music=n,r&&n.setWorld(1)}i&&!document.getElementById("bg-sound")&&document.body.append(Xh(n).el);let s=new Set(document.querySelectorAll("[data-music-credit]"));e.credit&&s.add(e.credit),s.forEach(av),e.follow!==!1&&document.addEventListener("world",r=>{let a=r.detail||{};try{a.moving?n.setWorld(a.w):n.flip(a.world==="metal"?"metal":"piano")}catch{}}),document.addEventListener("room:light",r=>n.lands(r.detail.ms)),n.arrive(ov())}catch{return null}return n}function lv(i,e,t){let n=[],s=Math.PI/180,r=0,a=(l,h,f,u)=>n.push({ang:l,thick:h,k:f,note:r,back:!!u,x:Math.sin(l)*i,z:Math.cos(l)*i,y0:e,y1:t}),o=l=>Math.sin(l*12.9898)*43758.5453%1*.5,c=-74*s;for(let l=0;l<5;l++)a(c,.02-l*.0012,l/30),r++,c+=(8.4-l*.7+o(l)*1.2)*s;for(let l=0;l<3;l++){for(let h=0;h<2;h++)a(c+h*1.1*s,.012-l*8e-4,(5+l*2)/30);r++,c+=(5.6+o(l+9)*.9)*s}c=22*s;for(let l=0;l<3;l++){for(let h=0;h<2;h++)a(c+h*1.05*s,.0105-l*7e-4,(12+l*2)/30);r++,c+=(5.8+o(l+14)*.8)*s}for(let l=0;l<5;l++){for(let h=0;h<3;h++)a(c+h*.85*s,.0075-l*5e-4,(18+l*3)/30);r++,c+=(4.6-l*.15+o(l+21)*.6)*s}for(let l=0;l<6;l++)a((122+l*23+o(l+40)*8)*s,.014-l*.001,.15+l*.12,!0),r++;return n}var cv=`
  ${Ut}
  attribute vec4 aBase;      // x, z, half thickness, register 0 (bass) .. 1 (treble)
  attribute vec4 aSpan;      // y0, y1, phase, far side
  attribute vec4 aPl0, aPl1; // the last two plucks: time, strength, height along the string, direction (radians in xz)
  uniform float uPxM;        // metres per pixel at one metre from the eye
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
    float dist = length(uCamPos - p), px = uPxM*dist;
    float wire = aBase.z*mix(1.0, 1.25, w)*(1.0 + 1.6*smoothstep(0.014, 0.0, min(s, 1.0 - s)));   // a ferrule at each end, where it is made fast
    // the ribbon is the wire plus one pixel of edge each side: the fragment turns that into exact coverage
    float hw = wire + px; vPx = wire/px; vSide = side;
    vX = position.x*2.0;
    p += side*position.x*2.0*hw;
    vW = p; vS = s;
    gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0);
  }`,uv=`
  ${Ut}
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
  }`;function Kh(i,{R:e=2.3,y0:t=1.45,y1:n=5.9}={}){let s=lv(e,t,n),r=s.length,a=56,o=new An,c=new Float32Array((a+1)*2*3),l=[];for(let ce=0;ce<=a;ce++)if(c.set([-.5,ce/a,0,.5,ce/a,0],ce*6),ce<a){let oe=ce*2;l.push(oe,oe+1,oe+2,oe+1,oe+3,oe+2)}o.setAttribute("position",new At(c,3)),o.setIndex(l);let h=new Float32Array(r*4),f=new Float32Array(r*4),u=new Float32Array(r*4),m=new Float32Array(r*4);s.forEach((ce,oe)=>{h.set([ce.x,ce.z,ce.thick*.5,ce.k>1?1:ce.k],oe*4),f.set([ce.y0,ce.y1,oe*.618%1*6.283,ce.back?1:0],oe*4),u[oe*4]=-99,m[oe*4]=-99}),o.setAttribute("aBase",new zt(h,4)),o.setAttribute("aSpan",new zt(f,4));let v=new zt(u,4),M=new zt(m,4);v.setUsage(ni),M.setUsage(ni),o.setAttribute("aPl0",v),o.setAttribute("aPl1",M),o.instanceCount=r;let p={...i,uPxM:{value:.001},tEnv:{value:null},uHasEnv:{value:0}},g=new Rt(o,new yt({uniforms:p,vertexShader:cv,fragmentShader:uv,transparent:!0,depthWrite:!1,side:Gt,blending:zi,blendSrc:Wn,blendDst:Si,blendSrcAlpha:Wn,blendDstAlpha:Si}));g.frustumCulled=!1,g.renderOrder=6,g.name="strings";let w=360,D=new Xt,_=new Float32Array(w*3),E=new Float32Array(w*3),S=new Float32Array(w*2);for(let ce=0;ce<w;ce++)S[ce*2]=-99;D.setAttribute("position",new At(_,3)),D.setAttribute("aVel",new At(E,3)),D.setAttribute("aT",new At(S,2));for(let ce of["position","aVel","aT"])D.attributes[ce].setUsage(ni);let d=new ts(D,new yt({uniforms:p,transparent:!0,depthWrite:!1,blending:yn,vertexShader:`${Ut} attribute vec3 aVel; attribute vec2 aT; uniform float uPxM; varying float vK; varying vec3 vWp;
      void main(){ float age = uTime - aT.x, life = aT.y; vK = age < 0.0 || age > life ? 0.0 : 1.0 - age/life;
        vec3 p = position + aVel*age*exp(-age*1.1) + vec3(0.0, -4.5, 0.0)*age*age; if(p.y < 0.02){ p.y = 0.02; vK *= 0.4; } vWp = p;
        gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); gl_PointSize = max(0.05*vK/(uPxM*max(gl_Position.w, 0.5)), 1.5)*step(0.001, vK); }`,fragmentShader:`${Ut} varying float vK; varying vec3 vWp;
      void main(){ if(vK <= 0.0 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; float r = length(gl_PointCoord - 0.5)*2.0; float a = smoothstep(1.0, 0.1, r);
        gl_FragColor = vec4(mix(uHotColM, vec3(1.0, 0.9, 0.7), vK*vK)*a*vK*5.0, 1.0); }`}));d.frustumCulled=!1,d.renderOrder=7;let T=0,C=12,A=new An;A.setAttribute("position",new At(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),A.setIndex([0,1,2,0,2,3]);let B=new Float32Array(C*4),G=new Float32Array(C*4);for(let ce=0;ce<C;ce++)G[ce*4]=-99;let I=new zt(B,4),k=new zt(G,4);I.setUsage(ni),k.setUsage(ni),A.setAttribute("aH0",I),A.setAttribute("aH1",k),A.instanceCount=C;let V=new Rt(A,new yt({uniforms:p,side:Gt,vertexShader:`${Ut} attribute vec4 aH0, aH1; varying vec3 vN, vWp; varying float vOn;   // aH0: x, y, z, size   aH1: t0, time to fall, spin
      void main(){ float age = uTime - aH1.x; vOn = step(0.0, age)*step(age, aH1.y);
        float k = age/max(aH1.y, 0.01); vec3 c = aH0.xyz; c.y = mix(aH0.y, 0.0, k*k); c.xz += vec2(sin(age*2.3 + aH1.z), cos(age*1.9 + aH1.z))*0.1*k;
        float a1 = age*5.0 + aH1.z, a2 = age*3.1 + aH1.z*2.0; vec3 q = position*aH0.w*vec3(0.5 + 0.5*position.y, 1.25, 1.0);
        q.yz = mat2(cos(a1), -sin(a1), sin(a1), cos(a1))*q.yz; q.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*q.xz;
        vN = vec3(0.0, sin(a1), cos(a1)); vN.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*vN.xz;
        vWp = c + q; gl_Position = projectionMatrix*viewMatrix*vec4(vWp, 1.0); if(vOn < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`${Ut} varying vec3 vN, vWp; varying float vOn;
      void main(){ if(vOn < 0.5 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; vec3 V = normalize(uCamPos - vWp), N = normalize(vN); float f = abs(dot(N, V));
        vec3 col = irid(f*1.3 + vWp.y*0.2)*(0.5 + 3.0*pow(f, 6.0)) + uCoreCol*0.4/(1.0 + dot(uCorePos - vWp, uCorePos - vWp)*0.2);
        gl_FragColor = vec4(applyFogW(col, vWp, 0.0), 1.0); }`}));V.frustumCulled=!1;let te=0,W=0,$=new mn;$.name="strings",$.add(g,d,V);let Y=new O,ne=new O,pe=new O,le=s.map(()=>({x0:0,y0:0,x1:0,y1:0,ok:!1})),be=new Float32Array(64).fill(-9),Z=null,xe=0;function me(ce,oe,fe,Re,Me,Be,ze){let Pe=s[ce],Ie=ce*4,Ue=u[Ie]<=m[Ie]?u:m,ht=Ue===u?v:M;Ue[Ie]=Me,Ue[Ie+1]=oe,Ue[Ie+2]=Math.min(Math.max(fe,.12),.88),Ue[Ie+3]=Re,ht.needsUpdate=!0,xe++;let ke=Pe.y0+(Pe.y1-Pe.y0)*fe;if(Be){let Je=Math.round(7+9*oe);for(let Le=0;Le<Je;Le++){let ot=T++%w,Ct=Math.random(),dt=Math.random(),N=Math.random();_.set([Pe.x,ke+(Ct-.5)*.3,Pe.z],ot*3),E.set([Math.cos(Re)*(1.5+3.5*dt)*oe+(N-.5)*2.2+Pe.x*.5,.6+3.2*Ct,Math.sin(Re)*(1.5+3.5*dt)*oe+(dt-.5)*2.2+Pe.z*.5],ot*3),S.set([Me+N*.05,.35+.6*dt],ot*2)}D.attributes.position.needsUpdate=D.attributes.aVel.needsUpdate=D.attributes.aT.needsUpdate=!0}else if(Me-be[Pe.note]>.25){let Je=te++%C,Le=Math.random(),ot=Pe.x*(.62+.3*Le),Ct=Pe.z*(.62+.3*Le)+(Pe.back?0:.5),dt=Math.sqrt(2*ke/3.4);B.set([ot,ke,Ct,.035+.025*Le],Je*4),G.set([Me,dt,Le*6.28,0],Je*4),I.needsUpdate=k.needsUpdate=!0,i.uRing.value[W++%i.uRing.value.length].set(ot,Ct,Me+dt,.6+.5*oe)}be[Pe.note]=Me,ze&&ze({metal:Be,x:Pe.x,y:ke,z:Pe.z,amp:oe,ang:Re,note:Pe.note})}return{group:$,list:s,count:r,get plucks(){return xe},project(ce,oe){p.uPxM.value=2/Math.max(ce.projectionMatrix.elements[5]*oe,1);for(let fe=0;fe<r;fe++){let Re=s[fe],Me=le[fe];Y.set(Re.x,Re.y0,Re.z).project(ce),ne.set(Re.x,Re.y1,Re.z).project(ce),Me.ok=Y.z<1&&ne.z<1,Me.x0=Y.x,Me.y0=Y.y,Me.x1=ne.x,Me.y1=ne.y}pe.set(1,0,0).applyQuaternion(ce.quaternion)},stroke(ce,oe,fe,Re,Me,Be){if(!Z||fe-Z.t>.25)return Z={x:ce,y:oe,t:fe},0;let ze=[];for(let Ie=0;Ie<r;Ie++){let Ue=le[Ie];if(!Ue.ok)continue;let ht=Ue.y1-Ue.y0;if(Math.abs(ht)<1e-4)continue;let ke=(Z.y-Ue.y0)/ht,Je=(oe-Ue.y0)/ht,Le=Ue.x0+(Ue.x1-Ue.x0)*ke-Z.x,ot=Ue.x0+(Ue.x1-Ue.x0)*Je-ce;if(Le>0==ot>0)continue;let Ct=Math.abs(Le)/(Math.abs(Le)+Math.abs(ot)+1e-6),dt=ke+(Je-ke)*Ct;dt<.03||dt>.97||ze.push({i:Ie,h:dt,f:Ct,dir:Le>0?1:-1})}ze.sort((Ie,Ue)=>Ie.f-Ue.f);let Pe=fe-Z.t;for(let Ie of ze){let Ue=s[Ie.i],ht=Math.min(.42+Re*.55,1.25)*(Ue.back?.7:1),ke=Math.atan2(pe.z*Ie.dir,pe.x*Ie.dir),Je=le[Ie.i].x0+(le[Ie.i].x1-le[Ie.i].x0)*Ie.h,Le=le[Ie.i].y0+(le[Ie.i].y1-le[Ie.i].y0)*Ie.h;me(Ie.i,ht,Ie.h,ke,Z.t+Pe*Ie.f,Me(Je,Le)>.5,Be)}return Z.x=ce,Z.y=oe,Z.t=fe,ze.length},lift(){Z=null},setEnv(ce){ce&&(p.tEnv.value=ce,p.uHasEnv.value=1)},inside(ce,oe){let fe=9,Re=-9,Me=9,Be=-9;for(let ze of le)ze.ok&&(fe=Math.min(fe,ze.x0,ze.x1),Re=Math.max(Re,ze.x0,ze.x1),Me=Math.min(Me,ze.y0),Be=Math.max(Be,ze.y1));return ce>fe&&ce<Re&&oe>Me&&oe<Be},pluck:me}}var Sc={top:{seam:[.5],fx:.5,zoom:1,light:"open",free:1},torqwars:{seam:[.1],fx:.32,zoom:1.32,light:"forge",fy:.46,free:0},road:{seam:[.1],fx:.3,zoom:1.55,light:"embers",free:0},turn:{seam:[.1,.9],fx:.5,zoom:1.12,light:"turn",free:0},notes:{seam:[.9],fx:.68,zoom:1.32,light:"night",fy:.46,free:0},contact:{seam:[.5],fx:.5,zoom:1,light:"calm",free:1}},ai=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),hv=i=>(i=ai(i),i*i*i*(i*(i*6-15)+10)),bc=i=>(String(i||"").match(/-?\d*\.?\d+/g)||[]).map(Number).filter(e=>Number.isFinite(e));function as(i,e,t,n){if(!(n>0))return i.y;let s=i.T===void 0?e:i.T,r=(e-s)/n;i.T=e;let a=2*r/t,o=i.y-(s-a),c=i.v-r+t*o,l=Math.exp(-t*n);return i.y=e-a+(o+c*n)*l,i.v=r+(i.v-r-t*c*n)*l,i.y}var Jh=(i,e)=>{i.y=e,i.v=0,i.T=e};function br(i,e){if(e<=i[0].c)return i[0].v;for(let t=1;t<i.length;t++)if(e<=i[t].c){let n=i[t-1],s=i[t],r=(e-n.c)/Math.max(s.c-n.c,.001),a=hv(r);return n.v+(s.v-n.v)*(n.line?.35*a+.65*r:a)}return i[i.length-1].v}function $h(i=document.documentElement){let e=[...document.querySelectorAll("[data-scene]")].map(E=>{let S=E.dataset.scene,d=Sc[S]||Sc.top,T=A=>{let B=bc(E.dataset[A]);return B.length?B[0]:d[A]},C=bc(E.dataset.seam);return C.length===1&&C.push(...bc(E.dataset.seamTo)),C.length||(C=d.seam),S==="turn"&&C.length<2&&(C=d.seam),{el:E,name:S,seam:C.map(A=>ai(A,0,1)),fx:T("fx"),fy:T("fy")??d.fy??.5,zoom:Math.max(T("zoom"),1),light:E.dataset.light||d.light,free:d.free,top:0,h:1}});e.length||e.push({el:null,name:"top",...Sc.top,fy:.5,top:0,h:1});let t=1,n=0,s=null,r={};for(let E of["seam","fx","fy","zoom","free","pos","lean"])r[E]={y:0,v:0,T:void 0};let a={seam:.5,fx:.5,fy:.5,zoom:1,free:1,pos:0,energy:0,light:e[0].light,scene:e[0].name,moving:!0,dragging:!1,target:null};function o(){t=Math.max(i.clientHeight,1);let E=scrollY;n=Math.max(i.scrollHeight-t,0);for(let A of e)if(A.el){let B=A.el.getBoundingClientRect();A.top=B.top+E,A.h=Math.max(B.height,1)}else A.h=t;e.sort((A,B)=>A.top-B.top);let S=n+t*.5,d=t*.5,T=[],C={fx:[],fy:[],zoom:[],free:[]};e.forEach((A,B)=>{let G=Math.min(.35*t,.4*A.h),I=B===0,k=B===e.length-1,V=I?A.top:Math.min(A.top+G,k?S:1/0),te=k?Math.max(A.top+A.h,V):Math.max(A.top+A.h-G,I?d:V);for(let W in C)C[W].push({c:V,v:A[W]},{c:te,v:A[W]});A.seam.length>1?T.push({c:A.top+.02*A.h,v:A.seam[0],line:!0},{c:A.top+.98*A.h,v:A.seam[1]}):T.push({c:V,v:A.seam[0]},{c:te,v:A.seam[0]})}),s={...C,seam:T}}function c(E=scrollY){let S=ai(E,0,n),d=S+t*.5,T=0;for(;T<e.length-1&&d>=e[T+1].top;)T++;return{seam:br(s.seam,d),fx:br(s.fx,d),fy:br(s.fy,d),zoom:br(s.zoom,d),free:br(s.free,d),pos:S/t,scene:e[T]}}let l={x:.5,has:!1,at:-9,down:!1,id:-1,x0:0,y0:0,s0:.5,drag:!1,off:0,swallow:0},h=e.filter(E=>E.free&&E.el).map(E=>E.el);for(let E of h)E.style.touchAction="pan-y pinch-zoom";let f=()=>Math.max(i.clientWidth,1);function u(){addEventListener("pointermove",d=>{if((d.pointerType==="mouse"||l.down)&&(l.x=ai(d.clientX/f()),l.has=d.pointerType==="mouse",l.at=performance.now()),!l.down||d.pointerId!==l.id)return;let T=d.clientX-l.x0,C=d.clientY-l.y0;if(!l.drag&&Math.abs(T)>8&&Math.abs(T)>Math.abs(C)*1.2){l.drag=!0,l.s0=a.seam,l.x0=d.clientX,i.classList.add("seam-drag");let A=getSelection&&getSelection();A&&A.removeAllRanges&&A.removeAllRanges()}},{passive:!0}),addEventListener("pointerdown",d=>{d.button||!d.isPrimary||a.free<.6||!(d.target.closest&&h.some(T=>T.contains(d.target)))||d.target.closest("button, input, textarea, select, p, li, dl")||Object.assign(l,{down:!0,id:d.pointerId,x0:d.clientX,y0:d.clientY,drag:!1,x:ai(d.clientX/f())})},{passive:!0});let E=()=>{l.drag&&(l.swallow=performance.now(),i.classList.remove("seam-drag")),l.down=l.drag=!1};addEventListener("pointerup",E,{passive:!0}),addEventListener("pointercancel",E,{passive:!0}),addEventListener("blur",E),document.addEventListener("pointerleave",()=>{l.has=!1}),addEventListener("click",d=>{performance.now()-l.swallow<350&&d.detail&&(l.swallow=0,d.preventDefault(),d.stopPropagation())},!0),addEventListener("dragstart",d=>{l.down&&d.preventDefault()});let S=document.createElement("style");if(S.textContent=".seam-drag,.seam-drag *{user-select:none!important;-webkit-user-select:none!important;cursor:ew-resize!important}",document.head.append(S),addEventListener("resize",o),addEventListener("load",o),addEventListener("pageshow",d=>{d.persisted&&(o(),w())}),window.ResizeObserver){let d=new ResizeObserver(o);d.observe(document.body);for(let T of e)T.el&&d.observe(T.el)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(o)}let m={on:!1,y:0,t0:0,hold:!1},v=()=>{m.hold&&(m.hold=!1,i.classList.remove("room-jump"))},M=()=>{m.on=!1,v()};function p(E){if(!E||matchMedia("(prefers-reduced-motion:reduce)").matches)return;let S=getComputedStyle(E),d=ai(E.getBoundingClientRect().top+scrollY-(parseFloat(S.scrollMarginTop)||0)-(parseFloat(getComputedStyle(i).scrollPaddingTop)||0),0,n),T=c(d);Math.abs(d-scrollY)<t*.3||(Object.assign(m,{on:!0,y:d,t0:performance.now()}),Math.abs(T.fx-a.fx)+Math.abs(T.seam-a.seam)>.08&&(m.hold=!0,i.classList.add("room-jump"),setTimeout(v,500)))}addEventListener("click",E=>{let S=!E.defaultPrevented&&!E.button&&!E.metaKey&&!E.ctrlKey&&!E.shiftKey&&E.target.closest&&E.target.closest('a[href*="#"]');if(!S||S.pathname!==location.pathname||!S.hash)return;let d=S.hash.slice(1);try{d=decodeURIComponent(d)}catch{}p(document.getElementById(d))});for(let E of["wheel","touchstart","keydown"])addEventListener(E,()=>{m.on&&performance.now()-m.t0>60&&M()},{passive:!0});{let E=document.createElement("style");E.textContent="main .col,main .split,main .turn{transition:opacity .28s ease}.room-jump main .col,.room-jump main .split,.room-jump main .turn{opacity:0;transition-duration:.09s}",document.head.append(E)}function g(E){a.fx=r.fx.y,a.fy=r.fy.y,a.zoom=r.zoom.y,a.free=ai(r.free.y),a.pos=r.pos.y,a.seam=ai(r.seam.y+r.lean.y*a.free,a.free>.01?.04:0,a.free>.01?.96:1),a.scene!==E.scene.name&&(a.scene=E.scene.name,i.dataset.scene=E.scene.name),a.light=E.scene.light}function w(){let E=c();for(let S of["seam","fx","fy","zoom","free","pos"])Jh(r[S],E[S]);return Jh(r.lean,0),l.off=0,a.energy=0,g(E),i.dataset.scene=a.scene,a}let D={seam:.04,fx:.03,fy:.03,zoom:.035,free:.08,pos:.12,lean:.06};function _(E){m.on&&(Math.abs(scrollY-m.y)<3||performance.now()-m.t0>1600)&&(m.on=!1);let S=Math.min(E,.05),d=m.on?c(m.y):c(),T={},C=m.on||m.hold?2:1;m.on&&(d.pos=ai(scrollY,0,n)/t),a.target=d;for(let G in D)T[G]=r[G].y;as(r.seam,d.seam,13*C,S),as(r.fx,d.fx,12*C,S),as(r.fy,d.fy,12*C,S),as(r.zoom,d.zoom,12*C,S),as(r.free,d.free,9*C,S),as(r.pos,d.pos,10,S),r.free.y<.02&&!l.drag&&(l.off=0),l.drag&&(l.off=ai(l.s0+(l.x*f()-l.x0)/f(),.05,.95)-r.seam.y);let A=l.drag?l.off:l.off+(l.has&&!l.down?.16*(l.x-.5)*(1-Math.min(Math.abs(l.off)*2,.7)):0);as(r.lean,A,l.drag?34:4.5,S);for(let G in D){let I=r[G],k=D[G]*(l.drag&&G==="lean"?3:1),V=I.y-T[G];Math.abs(V)>k&&(I.y=T[G]+Math.sign(V)*k,I.v=Math.sign(V)*Math.min(Math.abs(I.v),k/Math.max(S,1/240)))}let B=Math.min(Math.abs(r.pos.v)/2.2,1);return a.energy+=(B-a.energy)*(1-Math.exp(-S*(B>a.energy?9:2.4))),m.hold&&Math.abs(r.fx.y-d.fx)<.035&&Math.abs(r.seam.y-d.seam)<.06&&v(),g(d),a.dragging=l.drag,a.moving=l.drag||Math.abs(r.lean.v)>4e-4||["seam","fx","zoom","pos"].some(G=>Math.abs(r[G].v)>6e-4||Math.abs(r[G].y-d[G])>6e-4),a}i.classList.add("room-arriving");{let E=()=>setTimeout(()=>{i.classList.remove("room-arriving")},500);document.readyState==="complete"?E():addEventListener("load",E,{once:!0})}return o(),u(),w(),{out:a,step:_,snap:w,measure:o,scenes:e,hand:l}}var dv=[[-5.72,5.5,1.8],[-4.89,4.99,1.8],[-4.33,4.74,1.8],[-3.86,4.57,1.8],[-3.39,4.5,1.8],[-3,4.53,1.8],[-2.67,4.67,1.8],[-2.44,4.84,1.8],[-2.22,5.06,1.8],[-2.05,5.23,1.8],[-1.82,5.31,1.8],[-1.45,5.35,1.8],[-1.02,5.39,1.8],[-.56,5.41,1.8],[.19,5.41,1.8],[.63,5.41,1.8],[1.2,5.36,1.8],[1.78,5.28,1.8],[2.18,5.18,1.8],[2.49,5.13,1.8],[2.92,5.1,1.8],[3.59,5.08,1.8],[4.77,5.07,1.8],[5.51,5.1,1.8],[5.96,5.13,1.8],[6.27,5.38,1.8],[6.62,5.66,1.8],[6.8,5.83,1.8]],an=96,ks=520,jh=5.2,on=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),Gi=i=>(i=on(i),i*i*(3-2*i));function Qh(i,{camera:e,px:t,kick:n=()=>{},tall:s=!1,big:r=1}){let a=new mn;a.name="cross";let o=i.uWave.value,c=i.uRing.value,l=0,h=0,f=0,u=0,m=-9,v=-9,M=[],p={cold:0,hot:0},g=(F,U)=>{p[F]=Math.max(p[F],U)},w={t0:-99,p:new O,hot:!1},D={cold:0,hot:0},_={cold:0,hot:0,bloom:new Ke(.5,.5,0,0),heat:new Ke(.5,.5,0,0),seam:.5,arrivals:0},E=new O,S=new O;_.answer=new qe,_.answerT=new qe(9,9);let d={x:-9,y:-9},T={x:-9,y:-9},C=F=>M.push([l+.09,()=>{_.answer[F]<.3&&(T[F]=l),d[F]=l}]),A=F=>s?.52+(F-.8)*.75:F,B=(F,U)=>{E.set(F*2-1,1-U*2,.5).unproject(e),S.copy(E).sub(e.position).normalize()},G=(F,U)=>{B(F,A(Math.max(U,.8)));let H=S.y<-.02?-e.position.y/S.y:9;return new O().copy(e.position).addScaledVector(S,Math.min(H,13)).setY(0)},I=(F,U)=>{B(F,U);let H=(e.position.z-1.2)/Math.max(-S.z,.05);return new O().copy(e.position).addScaledVector(S,H)},k=F=>(E.copy(F).project(e),[E.x*.5+.5,.5-E.y*.5]),V=(F,U=Math.random())=>F?on(_.seam+.09+.2*U,.1,.95):on(_.seam-.09-.2*U,.05,.9),te=(F,U,H=l)=>c[f++%c.length].set(F.x,F.z,H,U),W=new An,$=new Float32Array(ks*4),Y=new Float32Array(ks*4),ne=new Float32Array(ks*4);for(let F=0;F<ks;F++)ne[F*4]=-99;W.setAttribute("position",new At(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3)),W.setIndex([0,1,2,2,1,3]),W.instanceCount=ks,W.setAttribute("aFrom",new zt($,4)),W.setAttribute("aTo",new zt(Y,4)),W.setAttribute("aT",new zt(ne,4));for(let F of["aFrom","aTo","aT"])W.attributes[F].setUsage(ni);let pe=new Rt(W,new yt({uniforms:i,transparent:!0,depthWrite:!1,blending:yn,side:Gt,vertexShader:`${Ut} attribute vec4 aFrom, aTo, aT; varying vec3 vC; varying vec2 vQ; varying float vL;
      vec3 at(float f){ vec3 p = mix(aFrom.xyz, aTo.xyz, f); p.y += ${(jh/2).toFixed(2)}*aT.y*aT.y*f*(1.0 - f); return p; }
      void main(){ float age = uTime - aT.x, k = age/aT.y, after = max(age - aT.y, 0.0), wet = aT.w; float on = step(0.0, age)*(1.0 - smoothstep(0.0, mix(0.03, 0.9, wet), after));
        float f = clamp(k, 0.0, 1.0), landed = step(1.0, k)*wet; vec3 p = at(f), q = at(max(f - 0.045/aT.y, 0.0)); if(landed > 0.5){ p.y = 0.03; q = p; }
        float cool = mix(aFrom.w, aTo.w, f);
        vec3 c0 = mix(vec3(1.0, 0.84, 0.58), vec3(1.0, 0.36, 0.06), smoothstep(0.0, 0.4, cool));
        c0 = mix(c0, vec3(0.7, 0.18, 0.95), smoothstep(0.45, 0.68, cool)); c0 = mix(c0, uPalA*1.2 + vec3(0.02, 0.09, 0.12), smoothstep(0.68, 0.92, cool));
        float fl = 0.75 + 0.5*hash11(floor(uTime*24.0) + aT.z*991.0);                               // it gutters as it burns
        vC = c0*on*fl*mix(11.0, 8.0, cool)*(0.45 + 0.55*aT.z);
        vec4 a = projectionMatrix*viewMatrix*vec4(q, 1.0), b = projectionMatrix*viewMatrix*vec4(p, 1.0); float asp = uRes.x/uRes.y;
        vec2 d = (b.xy/b.w - a.xy/a.w)*vec2(asp, 1.0); float l = length(d); d = l > 1e-4 ? d/l : vec2(1.0, 0.0);
        float wd = max(projectionMatrix[1][1]*mix(0.02 + 0.03*aT.z*aT.z, 0.11, landed)*${r.toFixed(1)}/max(b.w, 0.5), ${(2.6*r).toFixed(1)}/uRes.y);
        vec4 c = mix(a, b, position.x); vec2 off = vec2(-d.y, d.x)*position.y*wd + d*(position.x*2.0 - 1.0)*wd; off.y *= mix(1.0, 0.35, landed);
        c.xy += off/vec2(asp, 1.0)*c.w; vL = landed; vQ = vec2(position.x*2.0 - 1.0, position.y); gl_Position = on <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : c; }`,fragmentShader:"varying vec3 vC; varying vec2 vQ; varying float vL; void main(){ if(vL > 0.5){ float q = dot(vQ, vQ); gl_FragColor = vec4(vC*0.7*exp(-q*5.0)*max(1.0 - q, 0.0), 1.0); return; } float r = 1.0 - abs(vQ.y), e = smoothstep(-1.0, 0.7, vQ.x)*smoothstep(1.0, 0.8, vQ.x); gl_FragColor = vec4(vC*(pow(r, 5.0) + 0.16*r*r)*e, 1.0); }"}));pe.frustumCulled=!1,pe.renderOrder=12,a.add(pe);let le=(F,U)=>F+(U-F)*Math.random(),be=(F,U)=>F+(U-F)*Math.random()*Math.random();function Z(F,U,H,ie,ge,x,L,P=l){let q=u++%ks;$.set([F.x,F.y,F.z,ie],q*4),Y.set([U.x,U.y,U.z,ge],q*4),ne.set([P,H,x,L?1:0],q*4);for(let X of["aFrom","aTo","aT"])W.attributes[X].needsUpdate=!0;return L&&x>.45&&te(U,.45+.75*x,P+H),P+H}let xe=(F,U,H)=>{let ie=Math.random()*6.283,ge=U*(.3+.7*Math.random());return new O(F.x+Math.cos(ie)*ge,H,F.z+Math.sin(ie)*ge*.7)};function me(F,U,H,ie,ge,x,L){let P=F,q=le(.34,.6);for(let X=0;X<ge;X++){let K=X===ge-1,he=xe(P,.2+1.1*q,K&&x?0:P.y-.05),re=L?Math.min(H+.28,1):Math.min(H+.1,.45);U=Z(P,he,q,H,re,ie,K&&x,U),P=he,H=re,ie*=.72,q*=.55}}let ce=(F,U,H)=>{for(let ie=0;ie<U;ie++){let ge=Math.sqrt(8*H*le(.15,1)/jh),x=xe(F,.4+.5*ge,0),L=be(.25,1),P=Z(F,x,ge,.05,.38,L,!1,l+le(0,.16));Math.random()<.6&&me(x,P,.38,L*.7,2,!1,!1)}},oe={r:2.36,y:2.95,tilt:1.25},fe={r:1.5,y:3.4},Re=F=>{let U=F?le(1.9,3.3):le(-.2,1.3);return new O(Math.cos(U)*oe.r,oe.y-Math.sin(U)*oe.tilt,Math.sin(U)*oe.r*.92)},Me=F=>{B(on(F,.03,.97),A(le(.8,.9)));let U=S.y<-.02?(.28-e.position.y)/S.y:9;return new O().copy(e.position).addScaledVector(S,Math.min(U,13))};function Be(F,U,H){if(l-m<(H?.45:.8))return!1;m=l;let ie=G(F,U);o[h++%o.length].set(ie.x,ie.z,l,1),g("cold",.6),n(!1,.9),C("y"),ot(!1,F);let ge=V(!0),x=G(ge,.84),L=on(ie.distanceTo(x)/14,.2,.34);return M.push([l+L,()=>{let[P,q]=k(x);_.heat.set(P,q-.12,1,0),g("hot",1),ce(x,34,1.7),_.arrivals++;for(let X=0;X<16;X++){let K=le(-.9,1),he=new O(Math.cos(K)*fe.r,fe.y+Math.sin(K)*fe.r,.35),re=le(.35,.95);Z(he,xe(he,.3+.9*re,Math.max(he.y-le(.5,2.4),.1)).setX(he.x+le(.1,1.5)),re,0,.42,be(.2,.85),!1,l+.1*(K+.9)+le(0,.05))}}]),!0}function ze(F,U,H){if(l-v<(H?.45:.8))return!1;v=l;let ie=I(F,U),ge=H?64:24;g("hot",.7),n(!0,.9),C("x"),ot(!0,F);for(let L=0;L<ge*.6;L++){let P=le(.35,1.05),q=xe(ie,.5+1.5*P,Math.max(ie.y-le(.4,2.6),.1));Z(ie,q,P,0,.42,be(.2,.9),!1,l+le(0,.05))}let x=9;for(let L=0;L<ge;L++){let P=l+le(0,.09),q=be(.25,1),X=Math.random();if(X<.55){let K=le(.75,1.6),he=Z(ie,G(V(!1),le(.8,.97)),K,.02,1,q,!0,P);x=Math.min(x,he)}else if(X<.8){let K=Re(Math.random()<.7),he=Z(ie,K,le(.45,1),.02,.45,q,!1,P);me(K,he,.45,q*.85,Math.random()<.5?1:2,!0,!0)}else{let K=Me(V(!1)),he=Z(ie,K,le(.9,1.5),.02,.62,q,!1,P);me(K,he,.62,q*.8,3,!1,!0)}}return M.push([Math.min(x,l+.35),()=>{g("cold",.7),_.arrivals++}]),!0}let Pe=new nr(dv.map(F=>new O().fromArray(F)),!1,"centripetal"),Ie=Array.from({length:121},(F,U)=>Pe.getPoint(U/120)),Ue=[0,1].map(()=>{let F=new Xt,U=new Float32Array(an*2*3),H=new Float32Array(an*2*2),ie=[];for(let L=0;L<an;L++)if(H.set([L/(an-1),-1,L/(an-1),1],L*4),L<an-1){let P=L*2;ie.push(P,P+1,P+2,P+1,P+3,P+2)}F.setAttribute("position",new At(U,3)),F.setAttribute("aS",new At(H,2)),F.setIndex(ie),F.attributes.position.setUsage(ni);let ge={...i,uHead:{value:0},uDir:{value:1},uK:{value:0},uLen:{value:1},uJoin:{value:.4}},x=new Rt(F,new yt({uniforms:ge,transparent:!0,depthTest:!1,depthWrite:!1,blending:yn,side:Gt,vertexShader:"attribute vec2 aS; varying vec2 vS; void main(){ vS = aS; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${Ut} uniform float uHead, uDir, uK, uLen, uJoin; varying vec2 vS;
        void main(){ float place = mix(0.3, 1.0, smoothstep(uJoin - 0.12, uJoin + 0.03, vS.x)); float w = worldUv(gl_FragCoord.xy/uRes), b = (uHead - vS.x)*uDir*uLen;      // b: how far behind the head, in window widths
          float tail = b > 0.0 ? exp(-b*7.0) : exp(-b*b*9000.0), head = exp(-b*b*2600.0), x = vS.y;
          vec3 c = uPalA*(1.0 - w) + uHotColM*w + vec3(0.55, 0.08, 0.75)*4.0*w*(1.0 - w)*0.5;
          float line = exp(-x*x*260.0), glow = pow(max(1.0 - abs(x), 0.0), 3.0);
          float ends = smoothstep(0.0, 0.015, vS.x)*smoothstep(1.0, 0.985, vS.x);
          gl_FragColor = vec4((c*line*(4.0*tail + 0.14) + mix(c, vec3(1.0), 0.6)*line*head*7.0 + c*glow*(head*3.0 + tail*0.3))*uK*ends*place, 1.0); }`}));return x.frustumCulled=!1,x.renderOrder=13,x.visible=!1,a.add(x),{m:x,u:ge,pos:U,on:!1,t0:0,T:1,pts:null,key:"",back:!1,head:new O}}),ht=F=>document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:F}));function ke(F,U,H){(U>1.5||H>1.5)&&(U/=innerWidth,H/=innerHeight),U=on(Number(U)||0,.01,.99),H=on(Number(H)||0,.02,.98);let ie=/build|hot|right|metal/.test(F)?!0:/think|cold|left|piano/.test(F)?!1:U>_.seam,ge=ie+":"+U.toFixed(2)+":"+H.toFixed(2);if(Ue.some(X=>X.on&&X.key===ge&&l-X.t0<X.T*2))return!1;let x=Ue.find(X=>!X.on)||Ue.reduce((X,K)=>X.t0<K.t0?X:K),L=U*innerWidth,P=H*innerHeight,q=[...document.querySelectorAll(".pair__v")].find(X=>{let K=X.getBoundingClientRect();return L>=K.left-2&&L<=K.right+2&&P>=K.top-2&&P<=K.bottom+2})||null;return Object.assign(x,{on:!0,wire:!1,t0:l,key:ge,back:!1,fromHot:ie,x:U,y:H,el:q,col:q&&q.closest(".col"),i0:-1}),Le(x),x.T=on(.35+x.len*.85,.55,1.3),g(ie?"hot":"cold",.3),!0}let Je=Ie.map(()=>[0,0]);function Le(F){let U=[F.x,F.y],H=null,ie=innerWidth,ge=innerHeight;if(F.el&&F.el.isConnected){let Ge=F.el.getBoundingClientRect(),Qe=(F.col||F.el).getBoundingClientRect(),Et=Ge.left-Qe.left<=Qe.right-Ge.right,xt=(Ge.bottom-(F.el.closest(".pair--note")?5.5:8.5))/ge,xn=26,jt=Ge.right;if(F.col)for(let qn of F.col.querySelectorAll(".note__t, .sample, .pair__v")){let de=qn.getBoundingClientRect();de.top<Ge.bottom&&de.bottom>0&&(jt=Math.max(jt,de.right))}let Un=F.fromHot&&Qe.left>ie*.3?!0:!F.fromHot&&Qe.right<ie*.7?!1:Et;U=[(Un?Ge.right:Ge.left)/ie,xt],H=[Un?Math.max(Qe.left-xn,5)/ie:Math.min(jt+xn,ie-5)/ie,xt]}else H=[on(U[0]+(F.fromHot?-.04:.04),.01,.99),U[1]];Ie.forEach((Ge,Qe)=>{let Et=k(Ge);Je[Qe][0]=Et[0],Je[Qe][1]=Et[1]});let x=Ge=>{let Qe=0,Et=9;for(let xt=0;xt<121;xt++){let xn=Math.abs(Je[xt][0]-Ge);xn<Et&&(Et=xn,Qe=xt)}return Qe};if(F.i0<0){let Ge=F.fromHot?-1:1;F.i0=x(on(H[0]+Ge*.07,.05,.95)),F.i1=x(V(!F.fromHot,.7))}let L=12,P=30,q=an-L-P,X=F.pts||(F.pts=Array.from({length:an},()=>[0,0])),K=Je[F.i0],he=F.i1>F.i0?1:-1,re=Je[on(F.i0+4*he,0,120)],Te=Math.hypot(re[0]-K[0],re[1]-K[1])||1,ae=.45*Math.abs(H[1]-K[1]),Q=Math.sign(H[0]-U[0])||(F.fromHot?-1:1),ye=[H[0]+Q*.03,H[1]],Ne=[K[0]-(re[0]-K[0])/Te*.035,K[1]-(re[1]-K[1])/Te*.035+ae*.5];for(let Ge=0;Ge<L;Ge++){let Qe=Ge/L;X[Ge][0]=U[0]+(H[0]-U[0])*Qe,X[Ge][1]=U[1]+(H[1]-U[1])*Qe}for(let Ge=0;Ge<P;Ge++){let Qe=Ge/P,Et=1-Qe;for(let xt=0;xt<2;xt++)X[L+Ge][xt]=H[xt]*Et*Et*Et+ye[xt]*3*Et*Et*Qe+Ne[xt]*3*Et*Qe*Qe+K[xt]*Qe*Qe*Qe}for(let Ge=0;Ge<q;Ge++){let Qe=F.i0+(F.i1-F.i0)*Ge/(q-1),Et=Math.min(Math.floor(Qe),119),xt=Qe-Et;X[L+P+Ge][0]=Je[Et][0]+(Je[Et+1][0]-Je[Et][0])*xt,X[L+P+Ge][1]=Je[Et][1]+(Je[Et+1][1]-Je[Et][1])*xt}let rt=F.S||(F.S=new Float32Array(an));rt[0]=0;for(let Ge=1;Ge<an;Ge++)rt[Ge]=rt[Ge-1]+Math.hypot(X[Ge][0]-X[Ge-1][0],(X[Ge][1]-X[Ge-1][1])/e.aspect);F.len=Math.max(rt[an-1],.05);for(let Ge=0;Ge<an;Ge++)rt[Ge]/=F.len;F.join=rt[L+P],F.exit=rt[L]}function ot(F,U){let H=Ue.find(L=>!L.on)||Ue.find(L=>L.wire)||null;if(!H)return!1;let ie=0,ge=9;for(let L=0;L<121;L+=2){let P=k(Ie[L]),q=Math.abs(P[0]-U);q<ge&&(ge=q,ie=L)}let x=k(Ie[ie]);return Object.assign(H,{on:!0,wire:!0,t0:l,key:"w"+l,back:!1,fromHot:F,x:on(x[0],.01,.99),y:on(x[1],.02,.98),el:null,col:null,i0:-1}),Le(H),H.T=on(.12+H.len*.4,.2,.3),!0}function Ct(F){let U=V(F,.5),H=G(U,.86);g(F?"hot":"cold",.75),o[h++%o.length].set(H.x,H.z,l,.7),te(H,.8,l+.12);let ie=0,ge=9;for(let P=0;P<121;P+=2){let q=Math.abs(k(Ie[P])[0]-U);q<ge&&(ge=q,ie=P)}let[x,L]=k(Ie[ie]);return w.t0=l,w.hot=F,w.p.copy(Ie[ie]),_.bloom.x=x,_.bloom.y=L,C(F?"y":"x"),!0}let dt={people:[-4.3,.9,2.7],play:[-1.5,3.4,1.5],market:[-2.9,4.6,2],making:[3.3,2.3,1.9],selling:[4.6,5,2],finish:[1.5,3.4,1.5]},N=Object.keys(dt),nt={on:!1,k:0,p:new O(0,3.4,1.6),to:new O(0,3.4,1.6),c:new O,turn:0};function Mt(F){if(F==null||F===!1||F==="")return nt.on=!1,!0;let U=String(typeof F=="object"&&F.dataset?F.dataset.skill||F.id||F.textContent:F).trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)[0]||"";if(/^\d+$/.test(U)&&(U=N[(Number(U)+N.length*9)%N.length]),!dt[U]){let H=0;for(let ie of U)H=(H*31+ie.charCodeAt(0))%997;U=N[H%N.length]}return nt.to.fromArray(dt[U]),nt.k<.03&&nt.p.copy(nt.to),nt.on=!0,nt.name=U,!0}let ft=-99,_e=()=>l-ft<8?!1:(ft=l,!0);function Pt(F){n(F.fromHot,.8),C(F.fromHot?"x":"y");let[U,H]=F.pts[an-1];if(F.back=!0,_.arrivals++,w.t0=l,w.hot=!F.fromHot,w.p.lerpVectors(Ie[Math.floor(F.i1)],Ie[Math.floor(F.i1)],0),_.bloom.x=U,_.bloom.y=H,g(F.fromHot?"cold":"hot",1),F.fromHot){let ie=G(on(U,.04,.96),.84);o[h++%o.length].set(ie.x,ie.z,l,.8);for(let ge=0;ge<12;ge++)Z(w.p,G(on(U+le(-.07,.07),.02,.98),le(.8,.95)),le(.75,1.3),.7,1,be(.2,.8),!0,l+le(0,.25))}else{_.heat.set(U,H+.06,1,0);for(let ie=0;ie<20;ie++){let ge=le(.5,1.2);Z(w.p,xe(w.p,.3+.7*ge,Math.max(w.p.y-le(1.2,3),0)),ge,.05,.42,be(.2,.9),!1,l+le(0,.25))}}ht({from:F.fromHot?"build":"think",to:F.fromHot?"think":"build",x:U,y:H})}let Ce=null,Oe=null,R=new O,b=(F,U)=>`rgba(${[F.x,F.y,F.z].map(H=>Math.round(255*Math.pow(on(H),.4545))).join(",")},${U.toFixed(3)})`;function J(F){if(!F.length){Ce&&Ce.style.display!=="none"&&(Oe.clearRect(0,0,Ce.width,Ce.height),Ce.style.display="none");return}Ce||(Ce=document.createElement("canvas"),Ce.setAttribute("aria-hidden","true"),Ce.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;mix-blend-mode:screen",document.body.append(Ce),Oe=Ce.getContext("2d"));let U=innerWidth,H=innerHeight;(Ce.width!==U||Ce.height!==H)&&(Ce.width=U,Ce.height=H),Ce.style.display="block",Oe.clearRect(0,0,U,H),Oe.lineCap="round";for(let{r:ie,f:ge,fade:x,back:L}of F){let P=ie.fromHot?i.uHotColM.value:R.copy(i.uPalA.value).multiplyScalar(.7).addScalar(.22),q=ie.exit+(ie.join-ie.exit)*.7;for(let X=0;X<an-1&&ie.S[X]<q;X++){let K=ie.S[X],he=(ge-K)*(L?-1:1)*ie.len,re=(he>0?Math.exp(-he*9):Math.exp(-he*he*9e3))*(1-Gi((K-ie.exit)/(q-ie.exit)))*x;if(re<.02)continue;let Te=ie.pts[X],ae=ie.pts[X+1],Q=Math.exp(-he*he*1500);for(let[ye,Ne]of[[8,.08],[2,.7]])Oe.strokeStyle=b(P,Ne*re),Oe.lineWidth=ye,Oe.beginPath(),Oe.moveTo(Te[0]*U,Te[1]*H),Oe.lineTo(ae[0]*U,ae[1]*H),Oe.stroke();Q>.3&&(Oe.strokeStyle=`rgba(255,255,255,${(.6*Q*re).toFixed(3)})`,Oe.lineWidth=2,Oe.beginPath(),Oe.moveTo(Te[0]*U,Te[1]*H),Oe.lineTo(ae[0]*U,ae[1]*H),Oe.stroke())}}}let ve=i.uLamp.value,ue=i.uLampC.value;function Se(F,U,H,ie,ge){F<l-1&&(d.x=d.y=T.x=T.y=-9,M.length=0,m=v=-9),l=F,_.seam=H;for(let P=M.length-1;P>=0;P--)M[P][0]<=l&&M.splice(P,1)[0][1]();let x=l-ft<5.2&&l>=ft?.34*Math.pow(Math.sin(Math.PI*(l-ft)/5.2),2):0;for(let P of["cold","hot"])D[P]+=(p[P]-D[P])*(1-Math.exp(-U*(p[P]>D[P]?7:3))),p[P]*=Math.exp(-U*1.5),_[P]=D[P]+x;_.heat.z*=Math.exp(-U*1.5),_.breath=x,nt.k+=((nt.on?1:0)-nt.k)*(1-Math.exp(-U/(nt.on?.16:.3))),nt.k<.002&&(nt.k=0),nt.p.lerp(nt.to,1-Math.exp(-U*7)),_.look=nt.k,_.lookX=nt.p.x;for(let P of["x","y"]){let q=l-d[P]<.55?1:0;_.answer[P]+=(q-_.answer[P])*(1-Math.exp(-U*(q?11:2.2))),_.answer[P]<.002&&(_.answer[P]=0),_.answerT[P]=Math.min(l-T[P],9)}let L=[];Ue.forEach((P,q)=>{if(P.m.visible=P.on,ve[q+1].w=0,!P.on)return;let X=(l-P.t0)/P.T;X>=1&&!P.back&&(P.wire?P.back=!0:Pt(P));let K=P.wire?X<1?.04+.96*X:1:X<1?Gi(.06+.94*X):1-Gi((X-1)/1.15),he=P.wire?X<1?.8:.8*(1-Gi((X-1)/1.2)):X<1?1:.7*(1-Gi((X-1.8)/.4));if(X>2.2){P.on=!1,P.wire=!1,P.m.visible=!1;return}Le(P),!P.wire&&K<P.join+.2&&L.push({r:P,f:K,fade:he,back:X>=1}),P.u.uHead.value=K,P.u.uDir.value=X<1||P.wire?1:-1,P.u.uK.value=he,P.u.uLen.value=P.len,P.u.uJoin.value=P.join;let re=20*t()/ie,Te=P.pts,ae=P.m.geometry.attributes.aS;for(let Ne=0;Ne<an;Ne++){let rt=Te[Math.max(Ne-1,0)],Ge=Te[Math.min(Ne+1,an-1)],Qe=(Ge[0]-rt[0])*e.aspect,Et=rt[1]-Ge[1],xt=Math.hypot(Qe,Et)||1,xn=-Et/xt/e.aspect*re*2,jt=Qe/xt*re*2,Un=Te[Ne][0]*2-1,qn=1-Te[Ne][1]*2;P.pos.set([Un-xn,qn-jt,0,Un+xn,qn+jt,0],Ne*6),ae.array[Ne*4]=ae.array[Ne*4+2]=P.S[Ne]}P.m.geometry.attributes.position.needsUpdate=!0,ae.needsUpdate=!0;let Q=0;for(;Q<an-2&&P.S[Q+1]<K;)Q++;P.head.copy(I(Te[Q][0],Te[Q][1]));let ye=Gi((Te[Q][0]-H)/.3+.5);ve[q+1].set(P.head.x,P.head.y,P.head.z+.6,4.2*he*Gi((K-P.exit)/Math.max(P.join-P.exit,.01))),ue[q+1].copy(i.uPalA.value).lerp(i.uHotColM.value,ye)});{let P=l-w.t0,q=P>0&&P<4?(1-Math.exp(-P*5))*Math.exp(-P*1.25)*1.5:0;_.bloom.z=q,_.bloom.w=w.hot?1:0;let X=7*q,K=3.4*nt.k*(.9+.1*Math.sin(l*1.3)),he=X+K>1e-4?K/(X+K):0,re=Gi((k(nt.p)[0]-H)/.3+.5);nt.c.copy(i.uPalA.value).multiplyScalar(.6).addScalar(.3).lerp(R.copy(i.uHotColM.value).multiplyScalar(.75).addScalar(.2),re),E.set(w.p.x,w.p.y-.3,w.p.z+.9).lerp(nt.p,he),ve[5].set(E.x,E.y,E.z,X+K),ue[5].copy(w.hot?i.uHotColM.value:i.uPalA.value).lerp(nt.c,he)}J(L)}return{group:a,state:_,touch:Be,strike:ze,link:ke,echo:Ct,show:Mt,breathe:_e,update:Se,get busy(){return M.length>0||nt.k>.01||_.answer.x+_.answer.y>.01||Ue.some(F=>F.on)||_.cold>.02||_.hot>.02||_.heat.z>.02||_.bloom.z>.02}}}var ed="builderguy.lit",td=1600,nd=.3,fv=`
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
}`,pv="uniform vec4 uEn, uEnO; varying vec2 vQ; void main(){ vQ = position.xy*7.0; vec4 c = viewMatrix*vec4(uEnO.xyz, 1.0); c.xy += vQ; gl_Position = uEn.x < 0.0 || uEn.x > 0.9 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix*c; }",mv=`uniform vec4 uEn; uniform vec3 uTint; varying vec2 vQ;
void main(){ float r = length(vQ), t = uEn.x, R = 20.0*pow(t/0.95, 1.1765), w = 0.10 + 0.22*R, q = (r - R)/w;
  float gutter = 1.0 - 0.6*exp(-pow((t - 0.13)/0.035, 2.0)), flash = smoothstep(0.0, 0.016, t)*exp(-t*6.5)*gutter;
  vec3 c = uTint*(flash*(0.9*exp(-r*r*1.1) + 0.05/(0.02 + r*r)*exp(-r*0.9)) + 0.16*exp(-q*q)*exp(-t*5.5)) + vec3(1.0)*flash*2.2*exp(-r*r*55.0);
  gl_FragColor = vec4(c*(1.0 - smoothstep(5.0, 7.0, r)), 1.0); }`,gv={ring:[.035,.42,.5,.9,.3],room:[.055,.05,.2,1.6,0],strings:[.07,.2,.4,1.6,0],dust:[.45,0,1,.3,0]},wr=i=>Number(i).toFixed(4);function id(i,e={}){let t={uEn:{value:new Ke(-1,0,0,0)},uEnO:{value:new Ke(0,3.4,0,0)},uEnInv:{value:new pt},uEnRes:{value:new qe(1,1)}},n={lit:!1,t:-1,s:0},s=null,r=null,a=null,o=0,c=0,l=()=>{i.dataset.lit="1";try{sessionStorage.setItem(ed,"1")}catch{}},h=()=>{t.uEn.value.z=1,a&&(a.removeFromParent(),a.geometry.dispose(),a.material.dispose(),a=null)},f=()=>scrollY>innerHeight*nd,u=!1;try{u=!!sessionStorage.getItem(ed)}catch{}e.lit===!0||e.lit!==!1&&(u||i.dataset.lit==="1"||f())?(n.lit=!0,i.dataset.lit="1",h()):i.dataset.lit="0";function m(A){let B=document.getElementById("light");if(!(!B||document.activeElement!==B)){if(A==="key"){let G=B.closest("section")?.querySelector("h1, h2");if(G){G.hasAttribute("tabindex")||(G.tabIndex=-1),G.style.outline="none",G.focus({preventScroll:!0});return}}B.blur()}}let v=new O,M=new O,p=new pn,g=new vi;function w(A,B,G){if(n.lit)return;if(n.lit=!0,l(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:td,by:G}})),m(G),!s){h();return}let{camera:I,core:k,sim:V,shared:te}=s,W=k.uniforms.uOrigin.value,$=t.uEnO.value;$.set(W.x,W.y-1.2,W.z,0),A!==void 0&&(v.set(A/innerWidth*2-1,1-B/innerHeight*2,.5).unproject(I),g.origin.copy(I.position),g.direction.copy(v).sub(I.position).normalize(),g.intersectPlane(p.setFromNormalAndCoplanarPoint(I.getWorldDirection(M),W),v)&&(v.sub(W),v.length()>5.5&&v.setLength(5.5),$.set(W.x+v.x,Math.max(W.y+v.y,.2),W.z+v.z,0)));let Y=V.imp[V.impNext];V.impNext=(V.impNext+1)%V.imp.length,v.set(W.x-$.x,W.y-$.y,W.z-$.z),v.length()<.2&&v.set(0,1,0),Y.pos.copy(W).addScaledVector(v.normalize(),-1.35),Y.vel.copy(v).multiplyScalar(.55),Y.t0=V.t+.1,Y.amp=1,V.rate=Math.max(V.rate,V.base+1.5);{let pe=te.uCoreScr.value.x,le=Math.min(Math.max(((A===void 0?pe*innerWidth:A)/innerWidth-s.seam())*5+.5,0),1),be=te.uPalA.value,Z=te.uHotColM.value,xe=3.2*le*(1-le),me=r.value.set(be.x+(Z.x-be.x)*le,be.y+(Z.y-be.y)*le,be.z+(Z.z-be.z)*le);me.lerp(v.set(.95,.8,.72).multiplyScalar(Math.max(me.x,me.y,me.z)),xe)}let ne=te.uWave.value;ne[ne.length-1].set($.x,$.z,te.uTime.value+.34,.9),c=s.post.comp.uBloom.value,n.t=0,o=performance.now(),s.wake(td+900)}let D=/^(Shift|Control|Alt|Meta|CapsLock|Escape|Fn|Dead)$/;function _(A){if(n.lit)return S();if(A.type==="keydown"){if(D.test(A.key)||A.metaKey||A.ctrlKey||A.altKey)return;let I=document.activeElement,k=I&&I!==document.body&&I.getBoundingClientRect(),V=k&&k.width&&k.bottom>0&&k.top<innerHeight;return w(V?k.left+k.width/2:void 0,V?k.top+k.height/2:void 0,"key"),S()}if(A.button||A.type==="pointerdown"!=(A.pointerType==="mouse")&&A.type!=="click")return;let B=A.clientX,G=A.clientY;if(A.type==="click"&&!A.detail&&A.target.getBoundingClientRect){let I=A.target.getBoundingClientRect();B=I.left+I.width/2,G=I.top+I.height/2}w(B,G,A.type==="click"&&!A.detail?"key":"press"),S()}let E=["pointerdown","pointerup","click","keydown"],S=()=>{for(let A of E)document.removeEventListener(A,_,!0);removeEventListener("scroll",d)};function d(){!n.lit&&!s&&f()&&(w(void 0,void 0,"scroll"),S())}if(!n.lit){for(let A of E)document.addEventListener(A,_,{capture:!0,passive:!0});addEventListener("scroll",d,{passive:!0})}function T(A){s=A;let B=new qe;for(let[G,I]of A.kinds)G.traverse(k=>{let V=k.material;if(!V||!V.isShaderMaterial||V.userData.entry||!/void\s+main\s*\(/.test(V.fragmentShader))return;let[te,W,$,Y,ne]=gv[I],pe=/gl_FragDepth/.test(V.fragmentShader)?"gl_FragDepth":"gl_FragCoord.z";V.userData.entry=!0,V.uniforms={...V.uniforms,...t},V.fragmentShader=V.fragmentShader.replace(/void\s+main\s*\(/,"void enMain(")+fv.replace(/EN_LO/g,wr(te)).replace(/EN_HI/g,wr(W)).replace(/EN_CREST/g,wr(Y)).replace(/EN_EMBER/g,wr(ne)).replace(/EN_T/g,wr($)).replace(/EN_Z/g,pe),V.needsUpdate=!0;let le=k.onBeforeRender;k.onBeforeRender=function(be,Z,xe,...me){if(t.uEn.value.z<.5){let ce=be.getRenderTarget();ce?t.uEnRes.value.set(ce.width,ce.height):t.uEnRes.value.copy(be.getDrawingBufferSize(B)),t.uEnInv.value.multiplyMatrices(xe.projectionMatrix,xe.matrixWorldInverse).invert(),V.uniformsNeedUpdate=!0}le.call(this,be,Z,xe,...me)}});if(!n.lit){r={value:new O(1,1,1)};let G=new Rt(new _i(2,2),new yt({uniforms:{uEn:t.uEn,uEnO:t.uEnO,uTint:r},vertexShader:pv,fragmentShader:mv,transparent:!0,depthTest:!1,depthWrite:!1,blending:yn}));G.frustumCulled=!1,G.renderOrder=50,A.scene.add(G),a=G}f()&&(n.lit=!0,l(),h(),S())}function C(A){let B=t.uEn.value;if(B.z>.5||!s)return;let G=performance.now(),I=A||Math.min((G-o)/1e3,.05);o=G,B.w=s.shared.uTime.value;let k=Math.min(Math.max(scrollY/(innerHeight*nd),0),1);k>n.s&&(n.s=A?Math.min(n.s+(k-n.s)*(1-Math.exp(-I*9))+.002,k):k),n.t>=0&&(n.t+=I,s.post.comp.uBloom.value=c*(1+1.3*Math.exp(-Math.pow((n.t-.3)/.16,2)))),B.x=n.t,B.y=n.s,n.s>=.999&&!n.lit&&(n.lit=!0,l(),S(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:0,by:"scroll"}})),m("scroll")),(n.t>2.3||n.s>=.999&&n.t<0)&&(n.t>=0&&(s.post.comp.uBloom.value=c),h())}return{enter:T,frame:C,light:w,get lit(){return n.lit},state:()=>({lit:n.lit,t:+n.t.toFixed(3),s:+n.s.toFixed(3),settled:t.uEn.value.z>.5})}}async function sd(i){let e=new Uint8Array(i),t=new DataView(i),n=8,s=0,r=0,a=0,o=0,c=[];for(;n<e.length;){let M=t.getUint32(n),p=String.fromCharCode(e[n+4],e[n+5],e[n+6],e[n+7]);if(p==="IHDR"){if(s=t.getUint32(n+8),r=t.getUint32(n+12),a=e[n+16],o=e[n+17],e[n+20])throw new Error("interlaced png")}else if(p==="IDAT")c.push(e.subarray(n+8,n+8+M));else if(p==="IEND")break;n+=12+M}if(o!==0||a!==16&&a!==8)throw new Error("png16: expected greyscale 8 or 16 bit, got type "+o+" depth "+a);let l=new Uint8Array(await new Response(new Blob(c).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),h=a/8,f=s*h,u=new Uint16Array(s*r),m=new Uint8Array(f),v=new Uint8Array(f);for(let M=0,p=0;M<r;M++){let g=l[p++];for(let w=0;w<f;w++){let D=w>=h?m[w-h]:0,_=v[w],E=w>=h?v[w-h]:0,S=l[p++],d=0;if(g===1)d=D;else if(g===2)d=_;else if(g===3)d=D+_>>1;else if(g===4){let T=Math.abs(_-E),C=Math.abs(D-E),A=Math.abs(D+_-2*E);d=T<=C&&T<=A?D:C<=A?_:E}m[w]=S+d&255}if(a===16)for(let w=0;w<s;w++)u[M*s+w]=m[2*w]<<8|m[2*w+1];else for(let w=0;w<s;w++)u[M*s+w]=m[w]*257;v.set(m)}return{width:s,height:r,data:u}}var vv=6,xv=new ns,rd=typeof createImageBitmap=="function",Tr=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(e.status+" "+i);return e};async function Er(i,{nearest:e=!1,mips:t=!1}={}){let n=null;if(rd){let s=await(await Tr(i)).blob();try{n=new sn(await createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})),n.flipY=!1,n.needsUpdate=!0}catch{rd=!1,n=null}}return n||(n=await xv.loadAsync(i),n.flipY=!0),n.colorSpace=nn,n.generateMipmaps=t,n.minFilter=t?Dn:e?bt:Ft,n.magFilter=e?bt:Ft,n.wrapS=n.wrapT=Pn,n}var _v=()=>new Promise(i=>setTimeout(i,0));async function ad(i,e,t,n){let s=new Uint16Array(i*e),r=n.near,a=n.far,o=/recip/i.test(n.encoding||""),c=1/a,l=1/r-1/a,h={w:48,h:30,z:new Float32Array(1440),n:new Uint16Array(1440)};for(let u=0;u<e;u++){let m=(e-1-u)*i,v=u*i,M=Math.floor(u*30/e)*48;for(let p=0;p<i;p++){let g=t(m+p)/65535,w=o?1/(c+g*l):r+g*(a-r);if(s[v+p]=ar.toHalfFloat(w),!(p&3)&&!(u&3)){let D=M+Math.floor(p*48/i);h.z[D]+=w,h.n[D]++}}u%60===59&&await _v()}for(let u=0;u<1440;u++)h.z[u]/=Math.max(h.n[u],1);let f=new xi(s,i,e,ur,rn);return f.userData.soft=h,f.generateMipmaps=!0,f.minFilter=Dn,f.magFilter=Ft,f.needsUpdate=!0,f.colorSpace=nn,f}async function yv(i,e){if(e.packing==="rg8"||/\.webp$/i.test(i)){let n=await createImageBitmap(await(await Tr(i)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),s=new OffscreenCanvas(n.width,n.height),r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(n,0,0);let a=r.getImageData(0,0,n.width,n.height).data;return ad(n.width,n.height,o=>a[o*4]<<8|a[o*4+1],e)}let t=await sd(await(await Tr(i)).arrayBuffer());return ad(t.width,t.height,n=>t.data[n],e)}async function od(i,e,t,n=!1,s=!1){let r=e.files||{},a=_=>!!r[_],o=_=>i+t+(n&&r[_].half||r[_].file),c=e.lightGroups&&e.lightGroups.order||[],l=Math.min(Math.ceil(c.length/3),vv),h=(_,E)=>Promise.all(Array.from({length:l},(S,d)=>a(`${_}_light${d+1}`)?Er(o(`${_}_light${d+1}`),{mips:E}):null)),f=e.depth||{near:3,far:80},u=async _=>{let[E,S,d,T,C,A,B]=await Promise.all([h(_),a(_+"_depth")?yv(o(_+"_depth"),f):null,a(_+"_normal")&&!(n&&r[_+"_normal"].late)?Er(o(_+"_normal")):null,a(_+"_tint")&&!(n&&r[_+"_tint"].late)?Er(o(_+"_tint")):null,a(_+"_masks")?Er(o(_+"_masks")):null,a(_+"_alpha")?Er(o(_+"_alpha")):null,null]),G=/^(switch|blade)_?(\d)$/.exec(_);return{name:_,light:E,depth:S,normal:d,tint:T,masks:C,alpha:A,wet:B,rect:G&&e.layers&&e.layers.blade&&e.layers.blade.rect_uv?e.layers.blade.rect_uv:null,wetInMasks:!!(e.masks&&e.masks.A&&/wet/i.test(e.masks.A)),position:G?Number(G[2]):-1}},m=Object.keys(r).filter(_=>/_light1$/.test(_)&&!(n&&r[_].late)).map(_=>_.replace(/_light1$/,"")).filter(_=>_!=="mirror"),v=e.layers&&Array.isArray(e.layers.order)?e.layers.order:null,M=_=>v&&v.includes(_)?v.indexOf(_):/^far/.test(_)?10:/^mid/.test(_)?20:_==="base"?30:/^(switch|blade)_?\d/.test(_)?40:/^(fg|fore)/.test(_)?60:50;m.sort((_,E)=>M(_)-M(E));let p=await Promise.all(m.map(u)),g=!s&&a("mirror_light1")?await h("mirror",!0):null,w=p[0]&&p[0].light[0]&&p[0].light[0].image,D=[...p.flatMap(_=>[..._.light,_.depth,_.normal,_.tint,_.masks,_.alpha,_.wet]),...g||[]].filter(Boolean);return{layers:p,mirror:g,textures:D,images:l,size:w?[w.width,w.height]:e.size}}async function ld(i,{phone:e=!1}={}){let t=await(await Tr(i+"plates.json")).json();e&&t.phone&&(i+=typeof t.phone=="string"?t.phone:"phone/",t=await(await Tr(i+"plates.json")).json());let n=await fetch(i+"mixes.json").then(h=>h.ok?h.json():null).catch(()=>null),s=t.lightGroups&&t.lightGroups.order||[],r=s.map(h=>(t.lightGroups.scale||{})[h]??1),a=typeof t.half=="string"?t.half:t.half&&t.half.dir,o=Object.values(t.files||{}).some(h=>h.half),c=await od(i,t,a||"",o),l=t.camera;return{json:t,mixes:n,groups:s,scale:r,...c,firstBytes:Object.values(t.files||{}).reduce((h,f)=>h+(o?f.halfBytes||f.bytes||0:f.bytes||0),0),full:a||o?()=>od(i,t,"",!1,!0):null,camera:{position:l.position,target:l.target,up:l.up||[0,1,0],vfov:l.vfovDeg,vfovInner:l.vfovNoOverscanDeg||l.vfovDeg,aspect:l.aspect||t.size[0]/t.size[1]},depth:t.depth||{near:3,far:80},bytes:Object.values(t.files||{}).reduce((h,f)=>h+(f.bytes||0),0)}}var os=18,Mv=`
  ${Ut}
  uniform sampler2D tL0, tL1, tL2, tL3;
  #if NIMG > 4
  uniform sampler2D tL4, tL5;
  #endif
  uniform vec3 uColS[${os}], uColB[${os}], uColI[${os}];      // the three master frames: still, between, in play
  uniform float uScale[${os}], uImages, uExposure, uOld;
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
`,Sv=`  float gW, gRough;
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
`,bv="varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",wv=`
  ${Mv}
  uniform sampler2D tDepth, tNormal, tMasks, tAlpha, tReflL, tTint; uniform mat4 uReflVPL;
  uniform float uHasNormal, uFar, uOpacity, uFade; uniform vec4 uRect;      // uRect: a small layer (the switch blade) lives in this part of the frame
  uniform float uWarpLod, uMirrorTall, uRipple; uniform float uMirrorK, uMirrorD, uLampCap; uniform vec3 uPoolC[3], uPoolH[3]; uniform vec2 uTexel;
  uniform sampler2D tM0, tM1, tM2, tM3;
  #if NIMG > 4
  uniform sampler2D tM4, tM5;
  #endif
  ${Sv}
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
  }`;function cd(i,e,t){let n=e.camera,s=new Zt(n.vfov,n.aspect,.3,200);s.position.fromArray(n.position),s.up.fromArray(n.up),s.lookAt(new O().fromArray(n.target)),s.updateMatrixWorld(!0),s.updateProjectionMatrix();let r=()=>({value:Array.from({length:os},()=>new O)}),a={...i,uStand:{value:.5},uBusy:{value:0},uFade:{value:n.aspect<.8?1:0},uPoolC:{value:[0,1,2].map(()=>new O)},uPoolH:{value:[0,1,2].map(()=>new O)},uMirrorK:{value:1},uLampCap:{value:Number(new URLSearchParams(location.search).get("cap")||.9)},uMirrorD:{value:9},uColS:r(),uColB:r(),uColI:r(),uOld:{value:parseInt(String(e.json.version||"").replace(/\D+/g,""),10)>=6?0:1},uScale:{value:Array.from({length:os},(M,p)=>e.scale[p]??0)},uImages:{value:e.images},uExposure:{value:1},uPlateVP:{value:new pt().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)},uLiveVP:{value:new pt},uLiveVPInv:{value:new pt},uPlatePos:{value:s.position.clone()},uPlateFwd:{value:s.getWorldDirection(new O)}},o=new xi(new Uint8Array([0,0,0,255]),1,1);o.needsUpdate=!0;let c=new xi(new Uint8Array([255,255,255,255]),1,1);c.needsUpdate=!0;let l=(M,p)=>Object.fromEntries((e.images>4?[0,1,2,3,4,5]:[0,1,2,3]).map(g=>[M+g,{value:p&&p[g]||o}])),h=new Xt;h.setAttribute("position",new At(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let f=new mn;f.name="plates";let u=(e.layers.find(M=>M.depth)||{}).depth,m=M=>{let p=M.rect?new Ke(M.rect[0],1-M.rect[3],M.rect[2],1-M.rect[1]):new Ke(0,0,0,0),g=d=>d&&d.image?d.image.height/d.image.width:1,w=!!M.masks,D=e.mirror,_=e.images>4,E={...a,...l("tL",M.light),tDepth:{value:M.depth||u},uRect:{value:p},uOpacity:{value:1},uFar:{value:e.depth.far},uWarpLod:{value:M.alpha&&!M.rect?2.5:5.5},uTexel:{value:new qe(1/e.size[0],1/e.size[1])},uHasNormal:{value:M.normal?1:0},...M.alpha?{tAlpha:{value:M.alpha}}:{},...w?{...l("tM",D),tTint:{value:M.tint||c},tMasks:{value:M.masks},tNormal:{value:M.normal||o},tReflL:{value:t.target.texture},uReflVPL:t.uniforms.uReflVP,uRipple:{value:Number(new URLSearchParams(location.search).get("rip")||.8)},uMirrorTall:{value:D&&D[0]?g(D[0])/g(M.light[0]):1}}:{}},S=new Rt(h,new yt({uniforms:E,defines:{NIMG:_?6:4,...M.alpha?{ALPHA:1}:{},...w?{GROUND:1}:{}},vertexShader:bv,fragmentShader:wv,transparent:!1,depthTest:!0,depthWrite:!0,depthFunc:bs,blending:zi,blendSrc:Wn,blendDst:Si,blendSrcAlpha:Wn,blendDstAlpha:Si}));S.frustumCulled=!1,S.renderOrder=M.rect?-15:M.alpha?-10:-20,S.name="plate_"+M.name,S.userData.position=M.position,f.add(S)};e.layers.forEach(m);let v=new pt;return{group:f,camera:s,groups:e.groups,common:a,mixes:e.mixes,setSwitch(M){let p=Math.min(Math.max(M,0),1)*4;for(let g of f.children)if(g.userData.position>=0){let w=Math.max(0,1-Math.abs(p-g.userData.position));g.visible=w>.004,g.material.uniforms.uOpacity.value=Math.min(1,w*1.15)}},swap(M){for(let p of M.layers){let g=f.getObjectByName("plate_"+p.name);if(!g){m(p);continue}let w=g.material.uniforms,D=(_,E)=>{let S=w[_].value;w[_].value=E,S&&S!==E&&S!==o&&S!==c&&S!==u&&S.dispose()};p.light.forEach((_,E)=>{_&&D("tL"+E,_)});for(let[_,E]of[["depth","tDepth"],["normal","tNormal"],["masks","tMasks"],["alpha","tAlpha"],["tint","tTint"]])p[_]&&w[E]&&D(E,p[_]);p.normal&&(w.uHasNormal.value=1),M.size&&!p.rect&&w.uTexel.value.set(1/M.size[0],1/M.size[1]),M.mirror&&w.tM0&&M.mirror.forEach((_,E)=>{_&&(w["tM"+E].value=_)})}},fov(M){let p=Math.tan(n.vfovInner*Math.PI/360);return Math.atan(Math.min(p,p*n.aspect/M))*360/Math.PI},update(M,p,g=1){a.uLiveVP.value.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse),a.uLiveVPInv.value.copy(v.copy(a.uLiveVP.value).invert()),a.uExposure.value=g;for(let w=0;w<e.groups.length&&w<os;w++)p(e.groups[w],a.uColS.value[w],a.uColB.value[w],a.uColI.value[w])}}}var wt=(i,e,t,n)=>({c:[i,e,t],k:n}),ud={ev:1.25,still:{sky:wt(.14,.27,1,.26),strips:wt(.42,.56,1,.34),core:wt(.2,.36,1,.75),mouth:wt(1,.25,.1,.006),lamps:wt(1,.62,.32,.3),lowback:wt(.22,.38,1,.05),accent:wt(.25,.4,1,.3)},between:{sky:wt(.14,.28,1,.24),strips:wt(.55,.58,.95,.24),core:wt(.2,.36,1,.5),burst:wt(1,.3,.07,.9),mouth:wt(1,.2,.2,.09),hot:wt(1,.2,.04,.5),lowback:wt(1,.24,.05,.14),lamps:wt(1,.6,.3,.3),accent:wt(1,.3,.06,.5)},inplay:{sky:wt(.1,.16,.8,.08),strips:wt(1,.62,.4,.14),burst:wt(1,.26,.05,1.7),mouth:wt(1,.14,.03,.45),hot:wt(1,.12,.02,1),lowback:wt(1,.17,.03,.26),blades:wt(1,.3,.06,1),lamps:wt(1,.4,.15,.3),accent:wt(1,.22,.04,.6)}},Ev={still:["still","piano"],between:["between","both","half"],inplay:["inplay","in_play","metal"]},Tv=i=>Array.isArray(i)?{c:i[0],k:i[1]}:{c:i.colour||i.color||i.c,k:i.strength??i.k??1};function hd(i,e){if(!(e>=6)||!i)return ud;let t=i.frames||i,n={ev:i.ev??-.9};for(let[s,r]of Object.entries(Ev)){let a=r.map(o=>t[o]).find(Boolean);a&&(n[s]=Object.fromEntries(Object.entries(a.groups||a).filter(([,o])=>o&&typeof o=="object").map(([o,c])=>[o,Tv(c)])))}if(!n.still||!n.inplay)return ud;if(!n.between){n.between={};for(let s of[n.still,n.inplay])for(let r in s){let a=n.between[r];n.between[r]=a?{c:a.c.map((o,c)=>(o*a.k+s[r].c[c]*s[r].k)/(a.k+s[r].k||1)),k:(a.k+s[r].k)*.6}:{c:s[r].c,k:s[r].k*.75}}}for(let s in n.inplay)n.inplay[s].k*=.78;return n.pool={c:[wt(.25,.4,1,.98),wt(.2,.35,1,1.3),wt(.2,.35,1,.05)],h:[wt(1,.3,.06,.01),wt(1,.3,.06,.88),wt(1,.2,.04,1.15)]},n}var kt=new URLSearchParams(location.search),Vt=document.documentElement,oi=document.getElementById("hero-canvas"),dd=i=>document.getElementById(i),Fn=(i,e)=>kt.has(i)?Number(kt.get(i)):e,Ti=kt.has("t"),Ar=kt.has("perf");Ti&&Vt.classList.add("hero-shot");kt.has("clean")&&Vt.classList.add("hero-clean");var Av="builderguy.world",Tc="builderguy.still",Rv=i=>{try{return localStorage.getItem(i)}catch{return null}},Ac=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},md={high:{hiDpr:!0,samples:2,maxPx:41e5,shards:13e4,dust:420,refl:.5,reflShards:.4,bloomLevels:5},mid:{samples:4,dprCap:1.5,maxPx:26e5,shards:56e3,dust:300,refl:.5,reflShards:.4,bloomLevels:5},low:{samples:4,dprCap:2,maxPx:16e5,shards:42e3,dust:160,refl:.5,reflShards:.5,bloomLevels:5}};function Cv(){let i=kt.get("tier");return i&&md[i]?i:Math.min(innerWidth,innerHeight)<700||matchMedia("(pointer: coarse)").matches?"low":(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"mid":"high"}if(!document.querySelector("style[data-room-arriving]")){let i=document.createElement("style");i.dataset.roomArriving="",i.textContent="html.room-arriving{scroll-behavior:auto!important}",document.head.append(i),document.documentElement.classList.add("room-arriving"),setTimeout(()=>document.documentElement.classList.remove("room-arriving"),2500)}var Pv=()=>{try{let i=navigator.connection;return!!(i&&(i.saveData||/2g|3g/.test(i.effectiveType||"")))}catch{return!1}};try{Zh(dd("music-slot"),{base:"./",credit:dd("music-credit")})}catch{}var qt=$h(Vt),fd=id(Vt,{lit:kt.has("lit")?kt.get("lit")!=="0":Ti||Ar?!0:void 0}),Rc=(i,e,t)=>(document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:{from:i,to:i==="build"?"think":"build",x:e,y:t}})),!1);window.room={link:Rc,touch:()=>!1,strike:()=>!1};var pd=-9;function ko(i){let e=1-i,t=i<=.5?"metal":"piano",n=i<.3?"metal":i>.7?"piano":"both";Vt.dataset.world!==n&&(Vt.dataset.world=n,n!=="both"&&Ac(Av,n)),!(Math.abs(i-pd)<.0015)&&(pd=i,Vt.style.setProperty("--w",e.toFixed(3)),Vt.style.setProperty("--seam",i.toFixed(4)),document.dispatchEvent(new CustomEvent("world",{detail:{w:e,seam:i,world:t,moving:!0,held:n==="both"}})))}var Ho,sM=new Promise(i=>{Ho=i}),Ai=!1;function wc(i,e){Ai=!!i,e&&Ac(Tc,i?"1":"0"),i?Vt.dataset.still="1":delete Vt.dataset.still;for(let t of document.querySelectorAll(".still-btn"))t.textContent=i?"Resume motion":"Pause motion";window.dispatchEvent(new CustomEvent("still",{detail:{still:Ai}}))}var Ec=!1;function zo(i){if(Ec)return;Ec=!0,Vt.classList.remove("hero-live"),Vt.classList.add("hero-still"),wc(!0,!1),window.room.link=Rc;for(let t of document.querySelectorAll(".still-btn"))i!=="reduced-motion"?t.hidden=!0:t.addEventListener("click",()=>{Ac(Tc,"0"),location.reload()});Vt.dataset.hero=i;let e=()=>ko(qt.snap().seam);addEventListener("scroll",e,{passive:!0}),addEventListener("resize",e),e(),window.builderguy={state:()=>({still:!0,reason:i,scene:qt.out.scene}),stage:qt},Ho(null),window.__ready=!0}function Iv(){let i=Rv(Tc),e=matchMedia("(prefers-reduced-motion: reduce)").matches&&!kt.has("motion");if(ko(qt.out.seam),e&&i!=="0"||kt.has("still"))return zo("reduced-motion");i==="1"&&!Ti&&!Ar&&wc(!0,!1);let t;try{if(!oi||kt.has("nogl")||!document.createElement("canvas").getContext("webgl2"))throw new Error("no webgl2");t=new To({canvas:oi,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"})}catch{return zo("no-webgl")}for(let n of document.querySelectorAll(".still-btn"))n.addEventListener("click",()=>{Ec||wc(!Ai,!0)});Lv(t).catch(n=>{console.error("[hero]",n),zo("error")})}async function Lv(i){let e=Cv(),t=md[e],n=e==="low";i.outputColorSpace=$i,i.toneMapping=Ln,i.autoClear=!1,i.setClearColor(0,1),i.setPixelRatio(1);let s=0,r=!1,a=()=>{s&&cancelAnimationFrame(s),s=0};oi.addEventListener("webglcontextlost",de=>{de.preventDefault(),r=!0,a(),Vt.classList.remove("hero-live")}),oi.addEventListener("webglcontextrestored",()=>location.reload());let o=Sh(),c=0,l=de=>{c=Math.max(c,performance.now()+de)};addEventListener("still",()=>l(300));let h=new ji,f=new Zt(32,1.6,.3,140),u=new O,m=Ah(o,t.shards,7),v=()=>{m.uniforms.uSizeK.value=Math.min(Math.pow(9e4/m.getCount(),.3),1.6)};v();let M=new Promise(de=>new ns().load("./env.webp",we=>{we.colorSpace=nn,we.wrapS=Es,we.minFilter=Dn,we.generateMipmaps=!0,m.uniforms.tEnv.value=we,de(we)},void 0,()=>de(null)));h.add(m.group);let p=Kh(o,{R:2.62,y0:1.72,y1:5.3});h.add(p.group),M.then(de=>p.setEnv(de));let g=Rh(o,4,4);h.add(g.mesh),g.mesh.visible=!1;let w="./plates/"+(kt.get("plates")||"room")+"/",D=innerWidth<innerHeight,_=()=>ld(w,{phone:n&&D}),E;try{E=await _().catch(()=>new Promise(de=>setTimeout(de,500)).then(_))}catch(de){return console.warn("[plates]",de&&de.message),i.dispose(),zo("plates")}if(r)return;let S=cd(o,E,g);h.add(S.group),Vt.dataset.plates=(E.bytes/1e6).toFixed(2)+" MB";let d=E.camera,T=new O().fromArray(d.position),C=new O().fromArray(d.target),A=[],B=async()=>{if(!E.full||Pv())return;let de=await E.full();if(Ti||Ar){de.textures.forEach(we=>i.initTexture(we)),S.swap(de);return}for(let we of de.textures)A.push(()=>i.initTexture(we));A.push(()=>{S.swap(de),window.__sharp=!0})};(Ti||Ar)&&(await B().catch(()=>{}),await M);let G=parseInt(String(E.json.version||"").replace(/\D+/g,""),10)||0,I=hd(E.mixes,G),k=["still","between","inplay"],V=kt.get("pm")==="proof",te=Math.pow(2,Fn("ev",I.ev)),W=Fn("live",.8),$=new O,Y={core:"cold",ringc:"cold",poolc:"cold",burst:"hot",heat:"hot",ringh:"hot",poolh:"hot"},ne=/^(lamps|rim|switch|fill|strips)$/,pe=null,le=0,be=0,Z=null,xe=(de,...we)=>{let We=1+.06*Math.sin(o.uTime.value*.5)+.2*le;for(let Ye=0;Ye<3;Ye++){let it=I[k[Ye]][de],st=we[Ye];if(!it){st.set(0,0,0);continue}st.fromArray(it.c);let mt=it.k;if(!V){let It=it.c[0]>it.c[2],Lt=It?pe.m:pe.p,_n=Y[de];if(!ne.test(de)){let li=Math.max(Lt.a[0],Lt.a[1],Lt.a[2],.001),ci=Math.max(it.c[0],it.c[1],it.c[2]);st.lerp($.fromArray(Lt.a).multiplyScalar(ci/li),_n&&Math.min(...it.c)>.9?0:.28),mt*=.45+.55*Lt.k}_n==="cold"?mt*=We*(1+.8*Z.state.cold):_n==="hot"?mt*=We*(1+.3*be+.6*Z.state.hot):mt*=1+(It?.35*Z.state.hot:.3*Z.state.cold),_n&&Math.min(...it.c)>.9&&st.copy(m.light[_n])}st.multiplyScalar(mt)}},me=Ch(o,t.dust);h.add(me.mesh);let ce=Ph(i,o,t);await ce.ready;let oe=Lh(.6),fe=0,Re=0,Me=1,Be=0;Z=Qh(o,{camera:f,kick:(de,we)=>{let We=oe.imp[oe.impNext],Ye=m.uniforms.uOrigin.value;oe.impNext=(oe.impNext+1)%6,We.pos.set(Ye.x+(de?1.4:-1.4),Ye.y,Ye.z),We.vel.set(de?-.2:.2,.05,0),We.t0=oe.t,We.amp=we},tall:d.aspect<.8,big:n?1.6:1,px:()=>ce.height/Math.max(Re,1)}),h.add(Z.group),Vt.dataset.hero="live",Vt.dataset.tier=e;let Pe=(de,we,We)=>{let Ye=Math.min(Math.max((We-de)/(we-de),0),1);return Ye*Ye*(3-2*Ye)};n&&window.CSS&&CSS.supports("height","100lvh")&&(oi.style.height="100lvh",oi.style.minHeight="100%");function Ie(de){let we=oi.clientWidth||innerWidth,We=oi.clientHeight||innerHeight;if(de!==!0&&we===fe&&(We===Re||n&&Math.abs(We-Re)<140))return;fe=we,Re=We,l(400);let Ye=devicePixelRatio||1,it=(t.hiDpr?Math.min(Math.max(Ye,1.5),2):Math.min(Ye,t.dprCap))*Me;fe*Re*it*it>t.maxPx&&(it=Math.sqrt(t.maxPx/(fe*Re)));let st=Math.max(2,Math.round(fe*it)),mt=Math.max(2,Math.round(Re*it));i.setSize(st,mt,!1),ce.setSize(st,mt),g.setSize(st*t.refl,mt*t.refl),o.uRes.value.set(st,mt),f.aspect=fe/Re,Be=1-Pe(.62,1.2,f.aspect),f.fov=S.fov(f.aspect),me.uniforms.uViewH.value=mt,Vt.dataset.res=st+"x"+mt}addEventListener("resize",Ie);let Ue=Math.tan(d.vfov*Math.PI/360),ht=Ue*d.aspect,ke=.032,Je=d.aspect<.8?new O(0,3.4,0).project(S.camera).y*Ue:null,Le={z:1,x:0,y:0,need:1},ot=new pt,Ct=(de,we)=>.5*(de+we+Math.sqrt((de-we)*(de-we)+.0016));function dt(de,we,We){let Ye=Math.tan(f.fov*Math.PI/360),it=ht/(Ye*f.aspect)*(1-ke),st=Ue/Ye*(1-ke);if(Je!==null){let _n=1+(We-1)*.2,li=Je/Ye,ci=1-2*(.5-.2*Be);for(Le.z=_n,Le.need=0;Le.y=ci-li*Le.z,Le.need=Math.max(1/it,(1-Le.y)/st),!(Le.z>=Le.need-1e-4);)Le.z=Le.need+.001;Le.x=0,f.updateProjectionMatrix(),ot.set(Le.z,0,0,0,0,Le.z,0,Le.y,0,0,1,0,0,0,0,1),f.projectionMatrix.premultiply(ot),f.projectionMatrixInverse.copy(f.projectionMatrix).invert();return}let mt=2*(de+(.5-de)*Be)-1,It=1-2*we,Lt=Math.max((1+Math.abs(mt))/it,(1+Math.abs(It))/st);Le.need=Lt,Le.z=Math.max(1+(We-1)*(1-.6*Be),Lt)<Lt+.12?Math.max(Ct(1+(We-1)*(1-.6*Be),Lt),Lt):1+(We-1)*(1-.6*Be),Le.x=mt,Le.y=It,f.updateProjectionMatrix(),ot.set(Le.z,0,0,mt,0,Le.z,0,It,0,0,1,0,0,0,0,1),f.projectionMatrix.premultiply(ot),f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}let N={x:0,y:0,sx:0,sy:0,has:!1,down:!1,w:new O,v:new O,pt:-9,fresh:!1,near:!1},nt=new vi,Mt=new pn,ft=new O,_e=new O,Pt=new O,Ce=new O(0,-99,0);function Oe(de,we,We){return Pt.set(de,we,.5).unproject(f),nt.origin.copy(f.position),nt.direction.copy(Pt).sub(f.position).normalize(),f.getWorldDirection(ft),Mt.setFromNormalAndCoplanarPoint(ft,m.uniforms.uOrigin.value),nt.intersectPlane(Mt,We)}let R=qt.out.seam,b=0,J=0,ve=0,ue=0,Se=de=>de*.5+.5>R?1:0,F=de=>{if(!de.metal)return;let we=oe.imp[oe.impNext];oe.impNext=(oe.impNext+1)%oe.imp.length,we.pos.set(de.x*.4,de.y,de.z*.4),we.vel.set(Math.cos(de.ang),.2,Math.sin(de.ang)).multiplyScalar(.6),we.t0=oe.t,we.amp=.4+.4*de.amp};function U(de,we){if(Ai||!fe)return;let We=de.clientX/fe,Ye=de.clientY/Re,it=We*2-1,st=1-Ye*2,mt=performance.now()/1e3,It=Math.max(mt-N.pt,1/240);b=It>.3?0:Math.hypot(de.clientX-J,de.clientY-ve)/It,J=de.clientX,ve=de.clientY,b>1400&&(ue=1);let Lt=!qt.out.dragging&&qt.out.energy<.35;!(de.target.closest&&de.target.closest("a, button"))&&Lt&&p.stroke(it,st,o.uTime.value,Math.min(b/fe,3),Se,F),(we||Lt)&&(We<R?(we||b>140)&&Z.touch(We,Ye,we):(we||b>700)&&Z.strike(We,Ye,we)),N.x=it,N.y=st,Oe(it,st,_e)&&(N.has&&It<.2?(N.v.copy(_e).sub(N.w).multiplyScalar(1/It),N.fresh=!0):N.v.set(0,0,0),N.w.copy(_e),N.pt=mt,N.has=!0,N.near=_e.distanceTo(m.uniforms.uOrigin.value)<3.2)}Ti||(addEventListener("pointermove",de=>U(de,!1),{passive:!0}),addEventListener("pointerdown",de=>{de.button||(N.down=!0,N.has=!1,p.lift(),de.pointerType==="mouse"&&U(de,!0))},{passive:!0}),addEventListener("pointerup",de=>{de.pointerType!=="mouse"&&N.down&&U(de,!0),N.down=!1},{passive:!0}),addEventListener("pointercancel",()=>{N.down=!1},{passive:!0}));let H=(de,we)=>de.value.fromArray(we),ie=0,ge=0,x=0,L=qt.out.pos,P=-9,q=0;function X(de,we,We){o.uTime.value=de;{let y=(We.seam-.5)/.4;R=We.seam+.05*Math.min(y*y,1)}let Ye=1-R;we>0&&de-P>1.05+.6*Math.abs(Math.sin(q*2.3))&&Ye>.05&&Sr(de)&&(P=de,q++),de<P&&(P=de-9),be=Math.exp(-(de-P)*5),o.uWorld.value.set((1.22-R)/1.44,1,0,0),o.uWorld2.value.set(0,.4*be,0,q),ge+=((performance.now()/1e3-N.pt<2.5&&N.has&&!Ti?1:0)-ge)*(1-Math.exp(-we/.25)),le+=(Math.min(Math.min(N.v.length()*.06,1)*ge+.55*We.energy,1)-le)*(1-Math.exp(-we*3)),kh(We.light);let it=Hh(de,le);pe=it;let st=it.p,mt=it.m,It=st.k,Lt=mt.k;H(o.uPalA,st.a),H(o.uPalB,st.b),H(o.uPalC,st.c),H(o.uPalMA,mt.a),H(o.uPalMB,mt.b),H(o.uPalMC,mt.c);for(let y of[o.uPalA,o.uPalB,o.uPalC])y.value.multiplyScalar(.45+.55*It);o.uCoreCol.value.fromArray(st.c).multiplyScalar(It*(1+.08*Math.sin(de*.5))),o.uCoreCol2.value.fromArray(st.a).multiplyScalar(It),o.uCoreCol3.value.fromArray(st.b).multiplyScalar(It),o.uCoolCol.value.fromArray(st.b).lerp($.fromArray(st.a),.6).multiplyScalar(1.5*(.4+.6*It)),o.uHotCol.value.fromArray(st.hot).lerp($.fromArray(st.b),.5).multiplyScalar(.7*(.3+.7*It)),o.uCoreColM.value.fromArray(mt.c).multiplyScalar(1.25*Lt),o.uCoolColM.value.fromArray(mt.b),o.uHotColM.value.fromArray(mt.a).multiplyScalar((.5+.5*Lt)*(1+.45*be)),o.uFogCol.value.set(0,0,0),o.uFogColM.value.set(0,0,0),Ti||Gh(it,Ye,de),x+=we*(.045+.14*Ye)+(We.pos-L)*.42,L=We.pos,m.uniforms.uSqueeze.value=0,m.pose(de,x),m.uniforms.uOpen.value=ge*(N.near?1:.3),m.uniforms.uScale.value=1.34-.22*Ye,m.uniforms.uOrigin.value.y=3.4,o.uLead.value=4.2,o.uLeadP.value=1.9,o.uFlow.value=oe.flow,o.uRate.value=oe.rate*(1+Ye),o.uCorePos.value.copy(m.uniforms.uOrigin.value),Ce.y<-50?Ce.copy(N.w):Ce.lerp(N.w,1-Math.exp(-we/.045)),ue*=Math.exp(-we*5);let _n=ge*(1+1.2*ue)*(1-.8*We.energy),li=Pe(-.15,.15,N.x*.5+.5-R);o.uPtr.value.set(Ce.x,Ce.y,Ce.z,_n),o.uLamp.value[0].set(Ce.x,Ce.y,Ce.z+1.2,.9*_n),o.uLampC.value[0].copy(o.uPalA.value).lerp(o.uHotColM.value,li);{let y=m.light,z=o.uCoreScr.value.x,se=1-Pe(-.2,.12,z-.05-R),j=Pe(-.12,.2,z+.05-R);o.uLamp.value[3].set(y.pos.x-.6*y.radius,y.pos.y,y.pos.z+.5,1.9*se*(.3+.7*It)),o.uLampC.value[3].copy(y.cold).multiplyScalar(.55).addScalar(.32),o.uLamp.value[4].set(y.pos.x+.6*y.radius,y.pos.y,y.pos.z+.5,1.1*j*(.4+.6*Lt)*(1+.5*be)),o.uLampC.value[4].copy(y.hot)}if(m.setTouch)for(let y=0;y<6;y++){let z=oe.imp[y],se=oe.t-z.t0;m.setTouch(y,z.amp>0&&se<5?se:-1,Math.min(z.amp,1))}oe.heal=1-.5*Ye;for(let y=0;y<6;y++){let z=oe.imp[y];m.uniforms.uImp.value[y].set(z.pos.x,z.pos.y,z.pos.z,oe.impStrength(y)),m.uniforms.uImpV.value[y].copy(z.vel)}let ci=1-Math.exp(-we*2.2);N.sx+=(N.x*ge-N.sx)*ci,N.sy+=(N.y*ge-N.sy)*ci,kt.has("nodrift")?f.position.copy(T):f.position.set(T.x+Math.sin(de*.11)*.05+N.sx*.08,T.y+Math.sin(de*.083+1.2)*.02+N.sy*.035,T.z+Math.sin(de*.07+.5)*.06),u.set(C.x+(f.position.x-T.x)*.55,C.y+(f.position.y-T.y)*.4,C.z),f.up.set(0,1,0),f.lookAt(u),f.updateMatrixWorld(!0),dt(Fn("fx",We.fx),Fn("fy",We.fy),Fn("zoom",We.zoom)),o.uCamPos.value.copy(f.position),Z.update(de,we,R,ce.height,ce.width),ce.comp.uHeat.value.copy(Z.state.heat),ce.comp.uBloomAt.value.copy(Z.state.bloom),ce.comp.uAspect.value=f.aspect;{let y=Z.state.answer,z=(n?1.4:1)*Fn("ans",.6);ce.comp.uAnswer.value.set(y.x*z*(.6+.4*Pe(.2,.45,R)),y.y*z*(1-.6*Pe(.55,.8,R)))}ce.comp.uAnswerT.value.copy(Z.state.answerT);{let y=m.light,z=$.copy(y.pos).project(f);ft.set(0,0,-1).applyQuaternion(f.quaternion),ce.comp.uLensAt.value.set(z.x*.5+.5,z.y*.5+.5,1.5*y.radius*f.projectionMatrix.elements[5]/(2*12.9),Pt.copy(y.pos).sub(f.position).dot(ft))}if(S.common.uBusy.value=o.uRing.value.some(y=>y.z>-50&&de-y.z<4.5)||o.uWave.value.some(y=>y.z>-50&&de-y.z<4.5)?1:0,S.common.uStand.value=.5-(We.seam-.5)*1.6,I.pool)for(let y=0;y<3;y++)for(let[z,se,j,ee]of[["c",S.common.uPoolC,pe.p,Z.state.cold],["h",S.common.uPoolH,pe.m,Z.state.hot]]){let Ee=I.pool[z][y];se.value[y].fromArray(Ee.c).multiplyScalar(Ee.k*Fn("pool",25)*(.5+.5*j.k)*(1+.5*ee))}S.common.uMirrorK.value=Fn("mk",1),S.common.uMirrorD.value=G>=6?Fn("md",18):9,S.update(f,xe,te/W),ce.comp.uExposure.value=W*(1-.32*Be*(1-We.free)),S.setSwitch((.9-R)/.8),he(),p.project(f,Re),f.getWorldDirection(m.uniforms.uViewDir.value),me.uniforms.uFocus.value=f.position.distanceTo(m.uniforms.uOrigin.value),me.uniforms.uAperture.value=12,me.uniforms.uTanHalf.value=Math.tan(f.fov*Math.PI/360)/Le.z,me.uniforms.uBox0.value.set(f.position.x-9,Math.max(f.position.y-3,.1),f.position.z-16)}let K=kt.has("clean")?[]:[...document.querySelectorAll(".scene--both .split__l, .scene--both .split__r, .turn__a, .turn__b")].filter(de=>!de.querySelector(".split__l, .split__r"));function he(){let de=ce.comp.uWords.value,we=0;for(let We of K){if(we>5)break;let Ye=We.getBoundingClientRect();Ye.width<4||Ye.bottom<-80||Ye.top>Re+80||de[we++].set((Ye.left+Ye.width/2)/fe,(Ye.top+Ye.height/2)/Re,Ye.width/2/fe,Ye.height/2/Re)}for(;we<6;we++)de[we].z=0}let re=[m.group,p.group,me.mesh,Z.group];fd.enter({scene:h,seam:()=>R,camera:f,core:m,sim:oe,shared:o,post:ce,wake:l,kinds:[[m.group,"ring"],[p.group,"strings"],[me.mesh,"dust"],[S.group,"room"]]});function Te(){let de=m.getCount(),we=!kt.has("nolive");me.mesh.visible=Z.group.visible=!1,S.group.visible=!1,m.group.visible=p.group.visible=we,m.setCount(de*t.reflShards),g.render(i,h,f,u),m.setCount(de),g.mesh.visible=!1,S.group.visible=!0;for(let We of re)We.visible=we;i.setRenderTarget(ce.sceneTarget),i.clear(),i.render(h,f),ce.render(f,ie++)}Ie(!0);let ae={stage:qt,sim:oe,core:m,comp:S,lens:Le,cross:Z,getWorld:()=>1-R,state:()=>({t:+o.uTime.value.toFixed(3),still:Ai,scene:qt.out.scene,light:qt.out.light,seam:+qt.out.seam.toFixed(4),fx:+qt.out.fx.toFixed(4),zoom:+Le.z.toFixed(4),x:+Le.x.toFixed(4),need:+Le.need.toFixed(4),energy:+qt.out.energy.toFixed(3),y:scrollY,res:Vt.dataset.res,tier:e,arrivals:Z.state.arrivals})};window.builderguy=ae;let Q=de=>(...we)=>Ai||document.hidden?de===Z.link?Rc(...we):!1:de(...we);if(Object.assign(window.room,{link:Q(Z.link),touch:Q((de,we)=>Z.touch(de,we,!0)),strike:Q((de,we)=>Z.strike(de,we,!0))}),Ti){let de=Fn("t",7)||7,we=1/60,We=()=>({...qt.snap(),...kt.has("seam")?{seam:Fn("seam")}:{},...kt.has("light")?{light:kt.get("light")}:{},energy:0}),Ye=We();for(let st=0;st<de;st+=we)oe.step(we),X(st,we,Ye);ko(Ye.seam);let it=()=>{Ye=We(),X(de,0,Ye),Te()};for(let st=0;st<3;st++)it();i.getContext().finish(),Vt.classList.add("hero-live"),Ho(ae),window.__draw=it,window.__grab=()=>(it(),new Promise(st=>oi.toBlob(mt=>fetch("/__save?name="+encodeURIComponent(kt.get("grab")||"grab"),{method:"POST",body:mt}).then(()=>st(mt.size)),"image/png"))),requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__ready=!0}));return}let ye=0,Ne=0,rt=16.7,Ge=0,Qe=0,Et=0,xt=Ar?{dts:[],cpu:[],done:!1}:null,xn=kt.has("trace")?window.__trace=[]:null;function jt(de){s=requestAnimationFrame(jt);let we=ye?Math.min((de-ye)/1e3,1):1/60;ye=de;let We=qt.step(we);if(ko(We.seam),Ai&&ie>3&&!We.moving&&de>c&&!xt)return;let Ye=Ai?0:Math.min(we,.05);Ne+=Ye,N.fresh&&(!Ai&&oe.pointer(N.w,N.v,N.down,N.near,1)&&Vh(Se(N.x)?"metal":"piano",Ne),N.fresh=!1),oe.base=.55+1.3*(1-We.seam)+.9*We.energy,oe.step(Ye),fd.frame(Ye),A.length&&We.energy<.15&&A.shift()();let it=performance.now();if(X(Ne,Ye,We),Te(),xn&&xn.push([+de.toFixed(1),Math.round(scrollY),+qt.out.seam.toFixed(5),+Le.x.toFixed(5),+Le.z.toFixed(5),We.scene,+(performance.now()-it).toFixed(2),+(Le.z-Le.need).toFixed(4)]),ie===2&&(Vt.classList.add("hero-live"),window.__liveAt=Math.round(performance.now()),setTimeout(()=>B().catch(()=>{}),700)),xt){++Qe>60&&!xt.done&&(xt.dts.push(we*1e3),xt.cpu.push(performance.now()-it),xt.dts.length>=Fn("frames",300)&&Un());return}rt+=(Math.min(we*1e3,100)-rt)*.05,++Qe>150&&Et<4&&!kt.has("fixed")&&(Ge=rt>24?Ge+we:0,Ge>2&&We.energy<.05&&(Ge=0,Et++,rt=16.7,Qe=60,Me>.62?(Me*=.84,Ie(!0)):(m.setCount(m.getCount()*.75),v())))}function Un(){xt.done=!0;let de=i.getContext(),we=new Uint8Array(4),We=40,Ye=()=>{for(let It=0;It<We;It++)Ne+=1/60,oe.step(1/60),X(Ne,1/60,qt.out),Te();de.readPixels(0,0,1,1,de.RGBA,de.UNSIGNED_BYTE,we)};Ye();let it=performance.now();Ye(),Ye();let st=(performance.now()-it)/(We*2),mt=It=>{let Lt=It.slice().sort((_n,li)=>_n-li);return{p50:+Lt[Lt.length>>1].toFixed(2),p95:+Lt[Math.floor(Lt.length*.95)].toFixed(2),max:+Lt[Lt.length-1].toFixed(2)}};window.__perf={fullFrameMs:+st.toFixed(2),frame:mt(xt.dts),script:mt(xt.cpu),res:Vt.dataset.res,tier:e,textures:i.info.memory.textures}}if(kt.has("step")){let de=1e3;window.__step=we=>{de+=we,jt(de),a()}}let qn=()=>{kt.has("step")||!s&&!document.hidden&&!r&&(ye=0,s=requestAnimationFrame(jt))};document.addEventListener("visibilitychange",()=>document.hidden?a():qn()),qt.measure(),qt.snap(),qn(),Ho(ae),oi.dispatchEvent(new CustomEvent("hero:ready",{bubbles:!0,detail:ae})),window.__ready=!0}Iv();export{sM as hero};
