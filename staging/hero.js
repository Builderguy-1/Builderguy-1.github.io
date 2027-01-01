var cu=0,bl=1,uu=2;var dr=1,hu=2,Us=3,Vi=0,_n=1,Qt=2,Ai=0,Os=1,Sn=2,El=3,Tl=4,Gi=5;var Ri=100,du=101,fu=102,pu=103,mu=104,gu=200,ei=201,vu=202,xu=203,Al=204,Ci=205,_u=206,yu=207,Mu=208,Su=209,wu=210,bu=211,Eu=212,Tu=213,Au=214,la=0,Es=1,ca=2,Ts=3,ua=4,ha=5,da=6,fa=7,Rl=0,Ru=1,Cu=2,Vn=0,Cl=1,Pl=2,Il=3,Ll=4,Dl=5,Nl=6,Fl=7;var Ul=300,Pi=301,Wi=302,fr=303,pr=304,As=1e3,zn=1001,pa=1002,Pt=1003,za=1004;var Ol=1005;var Ot=1006,Pu=1007;var Dn=1008;var yn=1009,Bl=1010,zl=1011,Bs=1012,ka=1013,Nn=1014,wn=1015,ln=1016,Ha=1017,Va=1018,rs=1020,kl=35902,Hl=35899,Vl=1021,Gl=1022,cn=1023,oi=1026,ui=1027,zs=1028,Ga=1029,Xi=1030,Wa=1031;var Xa=1033,mr=33776,gr=33777,vr=33778,xr=33779,qa=35840,Ya=35841,Za=35842,Ka=35843,$a=36196,Ja=37492,ja=37496,Qa=37488,eo=37489,_r=37490,to=37491,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,uo=37816,ho=37817,fo=37818,po=37819,mo=37820,go=37821,vo=36492,xo=36494,_o=36495,yo=36283,Mo=36284,yr=36285,So=36286;var $s=2300,ma=2301,ra=2302,vl=2303,xl=2400,_l=2401,yl=2402;var Iu=3200;var Wl=0,Lu=1,sn="",Pn="srgb",Qi="srgb-linear",Js="linear",Dt="srgb";var aa=7680;var Du=519,Nu=512,Fu=513,Uu=514,Xl=515,Ou=516,Bu=517,ql=518,Yl=519,zu=35044,hi=35048;var Zl="300 es",kn=2e3,js=2001;function Md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sd.Float16Array=Float16Array);function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){let i=Rs("canvas");return i.style.display="block",i}var Nc={},Cs=null;function Kl(...i){let e="THREE."+i.shift();Cs?Cs("log",e,...i):console.log(e,...i)}function Hu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=Hu(i);let e="THREE."+i.shift();if(Cs)Cs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=Hu(i);let e="THREE."+i.shift();if(Cs)Cs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ai(...i){let e=i.join(" ");e in Nc||(Nc[e]=!0,at(...i))}function Vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gu={[la]:la,[ca]:da,[ua]:ua,[Ts]:ha,[Es]:Es,[da]:ca,[fa]:fa,[ha]:Ts},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xo=Math.PI/180,ga=180/Math.PI;function Mr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function mt(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function qo(i,e,t){return(1-t)*i+t*e}function wo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $l(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Td(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=$l(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nc=class nc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nc.prototype.isVector2=!0;var Je=nc,ci=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],o=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],p=r[a+1],v=r[a+2],x=r[a+3];if(h!==x||c!==u||o!==p||d!==v){let g=c*u+o*p+d*v+h*x;g<0&&(u=-u,p=-p,v=-v,x=-x,g=-g);let m=1-l;if(g<.9995){let b=Math.acos(g),R=Math.sin(b);m=Math.sin(m*b)/R,l=Math.sin(l*b)/R,c=c*m+u*l,o=o*m+p*l,d=d*m+v*l,h=h*m+x*l}else{c=c*m+u*l,o=o*m+p*l,d=d*m+v*l,h=h*m+x*l;let b=1/Math.sqrt(c*c+o*o+d*d+h*h);c*=b,o*=b,d*=b,h*=b}}e[t]=c,e[t+1]=o,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],d=n[s+3],h=r[a],u=r[a+1],p=r[a+2],v=r[a+3];return e[t]=l*v+d*h+c*p-o*u,e[t+1]=c*v+d*u+o*h-l*p,e[t+2]=o*v+d*p+l*u-c*h,e[t+3]=d*v-l*h-c*u-o*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),d=l(s/2),h=l(r/2),u=c(n/2),p=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*d*h+o*p*v,this._y=o*p*h-u*d*v,this._z=o*d*v+u*p*h,this._w=o*d*h-u*p*v;break;case"YXZ":this._x=u*d*h+o*p*v,this._y=o*p*h-u*d*v,this._z=o*d*v-u*p*h,this._w=o*d*h+u*p*v;break;case"ZXY":this._x=u*d*h-o*p*v,this._y=o*p*h+u*d*v,this._z=o*d*v+u*p*h,this._w=o*d*h-u*p*v;break;case"ZYX":this._x=u*d*h-o*p*v,this._y=o*p*h+u*d*v,this._z=o*d*v-u*p*h,this._w=o*d*h+u*p*v;break;case"YZX":this._x=u*d*h+o*p*v,this._y=o*p*h+u*d*v,this._z=o*d*v-u*p*h,this._w=o*d*h-u*p*v;break;case"XZY":this._x=u*d*h-o*p*v,this._y=o*p*h-u*d*v,this._z=o*d*v+u*p*h,this._w=o*d*h+u*p*v;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],d=t[6],h=t[10],u=n+l+h;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-o)*p,this._z=(a-s)*p}else if(n>l&&n>h){let p=2*Math.sqrt(1+n-l-h);this._w=(d-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+o)/p}else if(l>h){let p=2*Math.sqrt(1+l-n-h);this._w=(r-o)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+d)/p}else{let p=2*Math.sqrt(1+h-n-l);this._w=(a-s)/p,this._x=(r+o)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,d=t._w;return this._x=n*d+a*l+s*o-r*c,this._y=s*d+a*c+r*l-n*o,this._z=r*d+a*o+n*c-s*l,this._w=a*d-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),d=Math.sin(o);c=Math.sin(c*o)/d,t=Math.sin(t*o)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ic=class ic{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*n),d=2*(l*t-r*s),h=2*(r*n-a*t);return this.x=t+c*o+a*h-l*d,this.y=n+c*d+l*o-r*h,this.z=s+c*h+r*d-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ic.prototype.isVector3=!0;var F=ic,Yo=new F,Fc=new ci,sc=class sc{constructor(e,t,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o)}set(e,t,n,s,r,a,l,c,o){let d=this.elements;return d[0]=e,d[1]=s,d[2]=l,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],d=n[4],h=n[7],u=n[2],p=n[5],v=n[8],x=s[0],g=s[3],m=s[6],b=s[1],R=s[4],E=s[7],T=s[2],_=s[5],f=s[8];return r[0]=a*x+l*b+c*T,r[3]=a*g+l*R+c*_,r[6]=a*m+l*E+c*f,r[1]=o*x+d*b+h*T,r[4]=o*g+d*R+h*_,r[7]=o*m+d*E+h*f,r[2]=u*x+p*b+v*T,r[5]=u*g+p*R+v*_,r[8]=u*m+p*E+v*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8];return t*a*d-t*l*o-n*r*d+n*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],h=d*a-l*o,u=l*c-d*r,p=o*r-a*c,v=t*h+n*u+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/v;return e[0]=h*x,e[1]=(s*o-d*n)*x,e[2]=(l*n-s*a)*x,e[3]=u*x,e[4]=(d*t-s*c)*x,e[5]=(s*r-l*t)*x,e[6]=p*x,e[7]=(n*c-o*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sc.prototype.isMatrix3=!0;var ot=sc,Zo=new ot,Uc=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let i={enabled:!0,workingColorSpace:Qi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Dt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Dt&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sn?Js:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qi]:{primaries:e,whitePoint:n,transfer:Js,toXYZ:Uc,fromXYZ:Oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:Uc,fromXYZ:Oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),i}var Mt=Ad();function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var us,va=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{us===void 0&&(us=Rs("canvas")),us.width=e.width,us.height=e.height;let s=us.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=us}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Rs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rd=0,Ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ko(s[a].image)):r.push(Ko(s[a]))}else r=Ko(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?va.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var Cd=0,$o=new F,hn=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=zn,s=zn,r=Ot,a=Dn,l=cn,c=yn,o=i.DEFAULT_ANISOTROPY,d=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Mr(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($o).x}get height(){return this.source.getSize($o).y}get depth(){return this.source.getSize($o).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case As:e.x=e.x-Math.floor(e.x);break;case zn:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case As:e.y=e.y-Math.floor(e.y);break;case zn:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Ul;hn.DEFAULT_ANISOTROPY=1;var rc=class rc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=mt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,o=c[0],d=c[4],h=c[8],u=c[1],p=c[5],v=c[9],x=c[2],g=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+x)<.1&&Math.abs(v+g)<.1&&Math.abs(o+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(o+1)/2,E=(p+1)/2,T=(m+1)/2,_=(d+u)/4,f=(h+x)/4,w=(v+g)/4;return R>E&&R>T?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=_/n,r=f/n):E>T?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=_/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=f/r,s=w/r),this.set(n,s,r,t),this}let b=Math.sqrt((g-v)*(g-v)+(h-x)*(h-x)+(u-d)*(u-d));return Math.abs(b)<.001&&(b=1),this.x=(g-v)/b,this.y=(h-x)/b,this.z=(u-d)/b,this.w=Math.acos((o+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=mt(this.x,e.x,t.x),this.y=mt(this.y,e.y,t.y),this.z=mt(this.z,e.z,t.z),this.w=mt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=mt(this.x,e,t),this.y=mt(this.y,e,t),this.z=mt(this.z,e,t),this.w=mt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rc.prototype.isVector4=!0;var et=rc,xa=class extends li{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ot,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ot,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qs=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Is=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ba=class Ba{constructor(e,t,n,s,r,a,l,c,o,d,h,u,p,v,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o,d,h,u,p,v,x,g)}set(e,t,n,s,r,a,l,c,o,d,h,u,p,v,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=d,m[10]=h,m[14]=u,m[3]=p,m[7]=v,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ba().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,p=a*h,v=l*d,x=l*h;t[0]=c*d,t[4]=-c*h,t[8]=o,t[1]=p+v*o,t[5]=u-x*o,t[9]=-l*c,t[2]=x-u*o,t[6]=v+p*o,t[10]=a*c}else if(e.order==="YXZ"){let u=c*d,p=c*h,v=o*d,x=o*h;t[0]=u+x*l,t[4]=v*l-p,t[8]=a*o,t[1]=a*h,t[5]=a*d,t[9]=-l,t[2]=p*l-v,t[6]=x+u*l,t[10]=a*c}else if(e.order==="ZXY"){let u=c*d,p=c*h,v=o*d,x=o*h;t[0]=u-x*l,t[4]=-a*h,t[8]=v+p*l,t[1]=p+v*l,t[5]=a*d,t[9]=x-u*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let u=a*d,p=a*h,v=l*d,x=l*h;t[0]=c*d,t[4]=v*o-p,t[8]=u*o+x,t[1]=c*h,t[5]=x*o+u,t[9]=p*o-v,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*o,v=l*c,x=l*o;t[0]=c*d,t[4]=x-u*h,t[8]=v*h+p,t[1]=h,t[5]=a*d,t[9]=-l*d,t[2]=-o*d,t[6]=p*h+v,t[10]=u-x*h}else if(e.order==="XZY"){let u=a*c,p=a*o,v=l*c,x=l*o;t[0]=c*d,t[4]=-h,t[8]=o*d,t[1]=u*h+x,t[5]=a*d,t[9]=p*h-v,t[2]=v*h-p,t[6]=l*d,t[10]=x*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Id)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Di.crossVectors(n,Rn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Di.crossVectors(n,Rn)),Di.normalize(),Lr.crossVectors(Rn,Di),s[0]=Di.x,s[4]=Lr.x,s[8]=Rn.x,s[1]=Di.y,s[5]=Lr.y,s[9]=Rn.y,s[2]=Di.z,s[6]=Lr.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],d=n[1],h=n[5],u=n[9],p=n[13],v=n[2],x=n[6],g=n[10],m=n[14],b=n[3],R=n[7],E=n[11],T=n[15],_=s[0],f=s[4],w=s[8],D=s[12],S=s[1],N=s[5],Y=s[9],I=s[13],G=s[2],k=s[6],ae=s[10],X=s[14],ne=s[3],q=s[7],O=s[11],ie=s[15];return r[0]=a*_+l*S+c*G+o*ne,r[4]=a*f+l*N+c*k+o*q,r[8]=a*w+l*Y+c*ae+o*O,r[12]=a*D+l*I+c*X+o*ie,r[1]=d*_+h*S+u*G+p*ne,r[5]=d*f+h*N+u*k+p*q,r[9]=d*w+h*Y+u*ae+p*O,r[13]=d*D+h*I+u*X+p*ie,r[2]=v*_+x*S+g*G+m*ne,r[6]=v*f+x*N+g*k+m*q,r[10]=v*w+x*Y+g*ae+m*O,r[14]=v*D+x*I+g*X+m*ie,r[3]=b*_+R*S+E*G+T*ne,r[7]=b*f+R*N+E*k+T*q,r[11]=b*w+R*Y+E*ae+T*O,r[15]=b*D+R*I+E*X+T*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],d=e[2],h=e[6],u=e[10],p=e[14],v=e[3],x=e[7],g=e[11],m=e[15],b=c*p-o*u,R=l*p-o*h,E=l*u-c*h,T=a*p-o*d,_=a*u-c*d,f=a*h-l*d;return t*(x*b-g*R+m*E)-n*(v*b-g*T+m*_)+s*(v*R-x*T+m*f)-r*(v*E-x*_+g*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],d=e[10];return t*(a*d-l*o)-n*(r*d-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],d=e[8],h=e[9],u=e[10],p=e[11],v=e[12],x=e[13],g=e[14],m=e[15],b=t*l-n*a,R=t*c-s*a,E=t*o-r*a,T=n*c-s*l,_=n*o-r*l,f=s*o-r*c,w=d*x-h*v,D=d*g-u*v,S=d*m-p*v,N=h*g-u*x,Y=h*m-p*x,I=u*m-p*g,G=b*I-R*Y+E*N+T*S-_*D+f*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/G;return e[0]=(l*I-c*Y+o*N)*k,e[1]=(s*Y-n*I-r*N)*k,e[2]=(x*f-g*_+m*T)*k,e[3]=(u*_-h*f-p*T)*k,e[4]=(c*S-a*I-o*D)*k,e[5]=(t*I-s*S+r*D)*k,e[6]=(g*E-v*f-m*R)*k,e[7]=(d*f-u*E+p*R)*k,e[8]=(a*Y-l*S+o*w)*k,e[9]=(n*S-t*Y-r*w)*k,e[10]=(v*_-x*E+m*b)*k,e[11]=(h*E-d*_-p*b)*k,e[12]=(l*D-a*N-c*w)*k,e[13]=(t*N-n*D+s*w)*k,e[14]=(x*R-v*T-g*b)*k,e[15]=(d*T-h*R+u*b)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,o=r*a,d=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,d*l+n,d*c-s*a,0,o*c-s*l,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,d=a+a,h=l+l,u=r*o,p=r*d,v=r*h,x=a*d,g=a*h,m=l*h,b=c*o,R=c*d,E=c*h,T=n.x,_=n.y,f=n.z;return s[0]=(1-(x+m))*T,s[1]=(p+E)*T,s[2]=(v-R)*T,s[3]=0,s[4]=(p-E)*_,s[5]=(1-(u+m))*_,s[6]=(g+b)*_,s[7]=0,s[8]=(v+R)*f,s[9]=(g-b)*f,s[10]=(1-(u+x))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),l=hs.set(s[4],s[5],s[6]).length(),c=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let o=1/a,d=1/l,h=1/c;return Zn.elements[0]*=o,Zn.elements[1]*=o,Zn.elements[2]*=o,Zn.elements[4]*=d,Zn.elements[5]*=d,Zn.elements[6]*=d,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=kn,c=!1){let o=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),v,x;if(c)v=r/(a-r),x=a*r/(a-r);else if(l===kn)v=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(l===js)v=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=h,o[9]=p,o[13]=0,o[2]=0,o[6]=0,o[10]=v,o[14]=x,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=kn,c=!1){let o=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),v,x;if(c)v=1/(a-r),x=a/(a-r);else if(l===kn)v=-2/(a-r),x=-(a+r)/(a-r);else if(l===js)v=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=d,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=h,o[9]=0,o[13]=p,o[2]=0,o[6]=0,o[10]=v,o[14]=x,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ba.prototype.isMatrix4=!0;var xt=Ba,hs=new F,Zn=new xt,Pd=new F(0,0,0),Id=new F(1,1,1),Di=new F,Lr=new F,Rn=new F,Bc=new xt,zc=new ci,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,o),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ld=0,kc=new F,ds=new ci,gi=new xt,Dr=new F,qs=new F,Dd=new F,Nd=new ci,Hc=new F(1,0,0),Vc=new F(0,1,0),Gc=new F(0,0,1),Wc={type:"added"},Fd={type:"removed"},fs={type:"childadded",child:null},Jo={type:"childremoved",child:null},jo=!0,Qo=!0,jn=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Hn,n=new ci,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xt},normalMatrix:{value:new ot}}),this.matrix=new xt,this.matrixWorld=new xt,this.matrixAutoUpdate=jo,this.matrixWorldAutoUpdate=Qo,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.multiply(ds),this}rotateOnWorldAxis(e,t){return ds.setFromAxisAngle(e,t),this.quaternion.premultiply(ds),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(qs,Dr,this.up):gi.lookAt(Dr,qs,this.up),this.quaternion.setFromRotationMatrix(gi),s&&(gi.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(gi),this.quaternion.premultiply(ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),fs.child=e,this.dispatchEvent(fs),fs.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),Jo.child=e,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),fs.child=e,this.dispatchEvent(fs),fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,e,Dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qs,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,d=c.length;o<d;o++){let h=c[o];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),p=a(e.animations),v=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(l){let c=[];for(let o in l){let d=l[o];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qo=e}};jn.DEFAULT_UP=new F(0,1,0);var un=class extends jn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(o,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let d=o.joints["index-finger-tip"],h=o.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,v=.005;o.inputState.pinching&&u>p+v?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&u<=p-v&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function el(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var dt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=bd(e,1),t=mt(t,0,1),n=mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=el(a,r,e+1/3),this.g=el(a,r,e),this.b=el(a,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let n=Wu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return Mt.workingToColorSpace(mn.copy(this),e),Math.round(mt(mn.r*255,0,255))*65536+Math.round(mt(mn.g*255,0,255))*256+Math.round(mt(mn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(mn.copy(this),t);let n=mn.r,s=mn.g,r=mn.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,d=(l+a)/2;if(l===a)c=0,o=0;else{let h=a-l;switch(o=d<=.5?h/(a+l):h/(2-a-l),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=o,e.l=d,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Pn){Mt.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,s=mn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(Zi),Kn.s===0&&(Kn.h=Zi.h),Zi.s===0&&(Zi.h=Kn.h);let n=qo(Kn.h,Zi.h,t),s=qo(Kn.s,Zi.s,t),r=qo(Kn.l,Zi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new dt;dt.NAMES=Wu;var es=class extends jn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new F,vi=new F,tl=new F,xi=new F,ps=new F,ms=new F,Xc=new F,nl=new F,il=new F,sl=new F,rl=new et,al=new et,ol=new et,tr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),$n.subVectors(e,t),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){$n.subVectors(s,t),vi.subVectors(n,t),tl.subVectors(e,t);let a=$n.dot($n),l=$n.dot(vi),c=$n.dot(tl),o=vi.dot(vi),d=vi.dot(tl),h=a*o-l*l;if(h===0)return r.set(0,0,0),null;let u=1/h,p=(o*c-l*d)*u,v=(a*d-l*c)*u;return r.set(1-p-v,v,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(a,xi.y),c.addScaledVector(l,xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return rl.setScalar(0),al.setScalar(0),ol.setScalar(0),rl.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),ol.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rl,r.x),a.addScaledVector(al,r.y),a.addScaledVector(ol,r.z),a}static isFrontFacing(e,t,n,s){return $n.subVectors(n,t),vi.subVectors(e,t),$n.cross(vi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),vi.subVectors(this.a,this.b),$n.cross(vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;ps.subVectors(s,n),ms.subVectors(r,n),nl.subVectors(e,n);let c=ps.dot(nl),o=ms.dot(nl);if(c<=0&&o<=0)return t.copy(n);il.subVectors(e,s);let d=ps.dot(il),h=ms.dot(il);if(d>=0&&h<=d)return t.copy(s);let u=c*h-d*o;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(ps,a);sl.subVectors(e,r);let p=ps.dot(sl),v=ms.dot(sl);if(v>=0&&p<=v)return t.copy(r);let x=p*o-c*v;if(x<=0&&o>=0&&v<=0)return l=o/(o-v),t.copy(n).addScaledVector(ms,l);let g=d*v-p*h;if(g<=0&&h-d>=0&&p-v>=0)return Xc.subVectors(r,s),l=(h-d)/(h-d+(p-v)),t.copy(s).addScaledVector(Xc,l);let m=1/(g+x+u);return a=x*m,l=u*m,t.copy(n).addScaledVector(ps,a).addScaledVector(ms,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Oi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(e.matrixWorld),this.expandByPoint(Jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Jn),Jn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ys),Fr.subVectors(this.max,Ys),gs.subVectors(e.a,Ys),vs.subVectors(e.b,Ys),xs.subVectors(e.c,Ys),!ll(Od,gs,vs,xs,Fr)))return!1;Ni.subVectors(vs,gs),Fi.subVectors(xs,vs),Ki.subVectors(gs,xs);let t=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-Ki.z,Ki.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,Ki.z,0,-Ki.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-Ki.y,Ki.x,0];return ll(t,gs,vs,xs,Fr)?(Ur.crossVectors(Ni,Fi),t=[Ur.x,Ur.y,Ur.z],ll(t,gs,vs,xs,Fr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new F,new F,new F,new F,new F,new F,new F,new F],Jn=new F,Nr=new Oi,gs=new F,vs=new F,xs=new F,Ni=new F,Fi=new F,Ki=new F,Ys=new F,Fr=new F,Ur=new F,$i=new F,Od=[1,0,0,0,1,0,0,0,1];function ll(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let l=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),c=e.dot($i),o=t.dot($i),d=n.dot($i);if(Math.max(-Math.max(c,o,d),Math.min(c,o,d))>l)return!1}return!0}var en=new F,Or=new Je,Bd=0,At=class extends li{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=e!==void 0?$l(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Td(e,this.array)}};var nr=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ir=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var on=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},zd=new Oi,Zs=new F,cl=new F,ts=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(cl)),this.expandByPoint(Zs.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kd=0,Bn=new xt,ul=new jn,_s=new F,Cn=new Oi,Ks=new Oi,si=new F,Br=new F,zr=new F,Kt=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Md(e)?ir:nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Br.addVectors(this.boundingBox.min,Cn.min),zr.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Br),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Ks.setFromBufferAttribute(l),this.morphTargetsRelative?(Br.addVectors(Cn.min,Ks.min),zr.addVectors(Cn.max,Ks.max),Cn.expandByPoint(Br),Cn.expandByPoint(zr)):(Cn.expandByPoint(Ks.min),Cn.expandByPoint(Ks.max))}Cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)si.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(si));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,d=l.count;o<d;o++)si.fromBufferAttribute(l,o),c&&(_s.fromBufferAttribute(e,o),si.add(_s)),s=Math.max(s,n.distanceToSquared(si))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let D=0;D<n.count;D++)l[D]=new F,c[D]=new F;let d=new F,h=new F,u=new F,p=new Je,v=new Je,x=new Je,g=new F,m=new F;function b(D,S,N){o[D]=o[S]=o[N]=1,d.fromBufferAttribute(n,D),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,N),p.fromBufferAttribute(r,D),v.fromBufferAttribute(r,S),x.fromBufferAttribute(r,N),h.sub(d),u.sub(d),v.sub(p),x.sub(p);let Y=1/(v.x*x.y-x.x*v.y);isFinite(Y)&&(g.copy(h).multiplyScalar(x.y).addScaledVector(u,-v.y).multiplyScalar(Y),m.copy(u).multiplyScalar(v.x).addScaledVector(h,-x.x).multiplyScalar(Y),l[D].add(g),l[S].add(g),l[N].add(g),c[D].add(m),c[S].add(m),c[N].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let D=0,S=R.length;D<S;++D){let N=R[D],Y=N.start,I=N.count;for(let G=Y,k=Math.min(e.count,Y+I);G<k;G+=3)b(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let E=new F,T=new F,_=new F,f=new F;function w(D){_.fromBufferAttribute(s,D),f.copy(_);let S=l[D];E.copy(S),E.sub(_.multiplyScalar(_.dot(S))).normalize(),E.lengthSq()===0&&(Math.abs(f.x)<.9?E.set(1,0,0):E.set(0,1,0),E.crossVectors(f,E).normalize()),T.crossVectors(f,S);let Y=T.dot(c[D])<0?-1:1;a.setXYZW(D,E.x,E.y,E.z,Y)}for(let D=0,S=n.count;D<S;++D)o[D]&&w(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new F,r=new F,a=new F,l=new F,c=new F,o=new F,d=new F,h=new F;if(e)for(let u=0,p=e.count;u<p;u+=3){let v=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),o.fromBufferAttribute(n,g),l.add(d),c.add(d),o.add(d),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,o.x,o.y,o.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)si.fromBufferAttribute(e,t),si.normalize(),e.setXYZ(t,si.x,si.y,si.z)}toNonIndexed(){function e(l,c){let o=l.array,d=l.itemSize,h=l.normalized,u=new o.constructor(c.length*d),p=0,v=0;for(let x=0,g=c.length;x<g;x++){l.isInterleavedBufferAttribute?p=c[x]*l.data.stride+l.offset:p=c[x]*d;for(let m=0;m<d;m++)u[v++]=o[p++]}return new At(u,d,h)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let d=0,h=o.length;d<h;d++){let u=o[d],p=e(u,n);c.push(p)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],d=[];for(let h=0,u=o.length;h<u;h++){let p=o[h];d.push(p.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let d=s[o];this.setAttribute(o,d.clone(t))}let r=e.morphAttributes;for(let o in r){let d=[],h=r[o];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[o]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,d=a.length;o<d;o++){let h=a[o];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hl=new F,Hd=new F,Vd=new ot,xn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hl.subVectors(n,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vd.getNormalMatrix(e),s=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gd=0,Bi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=Os,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Ci,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Je().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var yi=new F,dl=new F,kr=new F,Hr=new F,wi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),kr.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(dl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(kr),l=Hr.dot(this.direction),c=-Hr.dot(kr),o=Hr.lengthSq(),d=Math.abs(1-a*a),h,u,p,v;if(d>0)if(h=a*c-l,u=a*l-c,v=r*d,h>=0)if(u>=-v)if(u<=v){let x=1/d;h*=x,u*=x,p=h*(h+a*u+2*l)+u*(a*h+u+2*c)+o}else u=r,h=Math.max(0,-(a*u+l)),p=-h*h+u*(u+2*c)+o;else u=-r,h=Math.max(0,-(a*u+l)),p=-h*h+u*(u+2*c)+o;else u<=-v?(h=Math.max(0,-(-a*r+l)),u=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+o):u<=v?(h=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+o):(h=Math.max(0,-(a*r+l)),u=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+u*(u+2*c)+o);else u=a>0?-r:r,h=Math.max(0,-(a*u+l)),p=-h*h+u*(u+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dl).addScaledVector(kr,u),p}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),s=yi.dot(yi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,o=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return o>=0?(n=(e.min.x-u.x)*o,s=(e.max.x-u.x)*o):(n=(e.max.x-u.x)*o,s=(e.min.x-u.x)*o),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(l=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,d=l.z,h=e.x-a.x,u=e.y-a.y,p=e.z-a.z,v=t.x-a.x,x=t.y-a.y,g=t.z-a.z,m=n.x-a.x,b=n.y-a.y,R=n.z-a.z,E=Math.abs(c),T=Math.abs(o),_=Math.abs(d),f,w,D,S,N,Y,I,G,k,ae,X,ne;if(E>=T&&E>=_?(D=c,Y=h,k=v,ne=m,c>=0?(f=o,w=d,S=u,N=p,I=x,G=g,ae=b,X=R):(f=d,w=o,S=p,N=u,I=g,G=x,ae=R,X=b)):T>=_?(D=o,Y=u,k=x,ne=b,o>=0?(f=d,w=c,S=p,N=h,I=g,G=v,ae=R,X=m):(f=c,w=d,S=h,N=p,I=v,G=g,ae=m,X=R)):(D=d,Y=p,k=g,ne=R,d>=0?(f=c,w=o,S=h,N=u,I=v,G=x,ae=m,X=b):(f=o,w=c,S=u,N=h,I=x,G=v,ae=b,X=m)),D===0)return null;let q=f/D,O=w/D,ie=1/D,W=S-q*Y,Se=N-O*Y,$=I-q*k,ce=G-O*k,se=ae-q*ne,de=X-O*ne,te=se*ce-de*$,be=W*de-Se*se,Fe=$*Se-ce*W;if(s){if(te<0||be<0||Fe<0)return null}else if((te<0||be<0||Fe<0)&&(te>0||be>0||Fe>0))return null;let ve=te+be+Fe;if(ve===0)return null;let De=ie*(te*Y+be*k+Fe*ne);return(ve>0?De<0:De>0)?null:this.at(De/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_a=class extends Bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qc=new xt,Ji=new wi,Vr=new ts,Yc=new F,Gr=new F,Wr=new F,Xr=new F,Zc=new F,Kc=new F,$c=new F,qr=new Je,Yr=new Je,Zr=new Je,fl=new et,Kr=new et,Jc=new F,$r=new F,Rt=class extends jn{constructor(e=new Kt,t=new _a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Kr.setScalar(0);for(let o=0,d=a.length;o<d;o++){let h=c[o];h!==0&&(fl.fromBufferAttribute(a[o],t),l?Kr.addScaledVector(fl,h):Kr.addScaledVector(fl.sub(n),h))}n.add(Kr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Ji.copy(e.ray).recast(e.near),!(Vr.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Vr,Yc)===null||Ji.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&(qc.copy(r).invert(),Ji.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let g=u[v],m=a[g.materialIndex],b=Math.max(g.start,p.start),R=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let E=b,T=R;E<T;E+=3){let _=l.getX(E),f=l.getX(E+1),w=l.getX(E+2);s=Jr(this,m,e,n,o,d,h,_,f,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){let b=l.getX(g),R=l.getX(g+1),E=l.getX(g+2);s=Jr(this,a,e,n,o,d,h,b,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,x=u.length;v<x;v++){let g=u[v],m=a[g.materialIndex],b=Math.max(g.start,p.start),R=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let E=b,T=R;E<T;E+=3){let _=E,f=E+1,w=E+2;s=Jr(this,m,e,n,o,d,h,_,f,w),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=v,m=x;g<m;g+=3){let b=g,R=g+1,E=g+2;s=Jr(this,a,e,n,o,d,h,b,R,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Wd(i,e,t,n,s,r,a,l){let c;if(e.side===_n?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===Vi,l),c===null)return null;$r.copy(l),$r.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo($r);return o<t.near||o>t.far?null:{distance:o,point:$r.clone(),object:i}}function Jr(i,e,t,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,Gr),i.getVertexAttribute("position",c,Wr),i.getVertexAttribute("position",o,Xr);let d=Wd(i,e,t,n,Gr,Wr,Xr,Jc);if(d){let h=new F;tr.getBarycoord(Jc,Gr,Wr,Xr,h),s&&(i.getVertexAttribute("uv",l,qr),i.getVertexAttribute("uv",c,Yr),i.getVertexAttribute("uv",o,Zr),d.uv=new Je().addScaledVector(qr,h.x).addScaledVector(Yr,h.y).addScaledVector(Zr,h.z)),r&&(i.getVertexAttribute("uv1",l,qr),i.getVertexAttribute("uv1",c,Yr),i.getVertexAttribute("uv1",o,Zr),d.uv1=new Je().addScaledVector(qr,h.x).addScaledVector(Yr,h.y).addScaledVector(Zr,h.z)),a&&(i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Kc),i.getVertexAttribute("normal",o,$c),d.normal=new F().addScaledVector(Zc,h.x).addScaledVector(Kc,h.y).addScaledVector($c,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:l,b:c,c:o,normal:new F,materialIndex:0};tr.getNormal(Gr,Wr,Xr,u.normal),d.face=u,d.barycoord=h}return d}var bi=class extends hn{constructor(e=null,t=1,n=1,s,r,a,l,c,o=Pt,d=Pt,h,u){super(null,a,l,c,o,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wt=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ji=new ts,Xd=new Je(.5,.5),jr=new F,ns=class{constructor(e=new xn,t=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],d=r[4],h=r[5],u=r[6],p=r[7],v=r[8],x=r[9],g=r[10],m=r[11],b=r[12],R=r[13],E=r[14],T=r[15];if(s[0].setComponents(o-a,p-d,m-v,T-b).normalize(),s[1].setComponents(o+a,p+d,m+v,T+b).normalize(),s[2].setComponents(o+l,p+h,m+x,T+R).normalize(),s[3].setComponents(o-l,p-h,m-x,T-R).normalize(),n)s[4].setComponents(c,u,g,E).normalize(),s[5].setComponents(o-c,p-u,m-g,T-E).normalize();else if(s[4].setComponents(o-c,p-u,m-g,T-E).normalize(),t===kn)s[5].setComponents(o+c,p+u,m+g,T+E).normalize();else if(t===js)s[5].setComponents(c,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=Xd.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jr.x=s.normal.x>0?e.max.x:e.min.x,jr.y=s.normal.y>0?e.max.y:e.min.y,jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jc=new xt,ya=class i{constructor(){this.coordinateSystem=kn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(jc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ma=class extends Bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qc=new xt,Ml=new wi,Qr=new ts,ea=new F,is=class extends jn{constructor(e=new Kt,t=new Ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,e.ray.intersectsSphere(Qr)===!1)return;Qc.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(Qc);let l=r/s.getMaxScaleOnAxis(),c=l*l,o=n.index,h=n.attributes.position;if(o!==null){let u=Math.max(0,a.start),p=Math.min(o.count,a.start+a.count);for(let v=u,x=p;v<x;v++){let g=o.getX(v);ea.fromBufferAttribute(h,g),eu(ea,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=u,x=p;v<x;v++)ea.fromBufferAttribute(h,v),eu(ea,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function eu(i,e,t,n,s,r,a){let l=Ml.distanceSqToPoint(i);if(l<t){let c=new F;Ml.closestPointToPoint(i,c),c.applyMatrix4(n);let o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var sr=class extends hn{constructor(e=[],t=Pi,n,s,r,a,l,c,o,d){super(e,t,n,s,r,a,l,c,o,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Qn=class extends hn{constructor(e,t,n=Nn,s,r,a,l=Pt,c=Pt,o,d=oi,h=1){if(d!==oi&&d!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,l,c,d,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rr=class extends Qn{constructor(e,t=Nn,n=Pi,s,r,a=Pt,l=Pt,c,o=oi){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,l,c,o),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ar=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ds=class i extends Kt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],d=[],h=[],u=0,p=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new on(o,3)),this.setAttribute("normal",new on(d,3)),this.setAttribute("uv",new on(h,2));function v(x,g,m,b,R,E,T,_,f,w,D){let S=E/f,N=T/w,Y=E/2,I=T/2,G=_/2,k=f+1,ae=w+1,X=0,ne=0,q=new F;for(let O=0;O<ae;O++){let ie=O*N-I;for(let W=0;W<k;W++){let Se=W*S-Y;q[x]=Se*b,q[g]=ie*R,q[m]=G,o.push(q.x,q.y,q.z),q[x]=0,q[g]=0,q[m]=_>0?1:-1,d.push(q.x,q.y,q.z),h.push(W/f),h.push(1-O/w),X+=1}}for(let O=0;O<w;O++)for(let ie=0;ie<f;ie++){let W=u+ie+k*O,Se=u+ie+k*(O+1),$=u+(ie+1)+k*(O+1),ce=u+(ie+1)+k*O;c.push(W,Se,ce),c.push(Se,$,ce),ne+=6}l.addGroup(p,ne,D),p+=ne,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Sa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,p=(a-d)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new Je:new F);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],a=[],l=new F,c=new xt;for(let p=0;p<=e;p++){let v=p/e;s[p]=this.getTangentAt(v,new F)}r[0]=new F,a[0]=new F;let o=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=o&&(o=d,n.set(1,0,0)),h<=o&&(o=h,n.set(0,1,0)),u<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let v=Math.acos(mt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,v))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(mt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(p=-p);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],p*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Jl(){let i=0,e=0,t=0,n=0;function s(r,a,l,c){i=r,e=l,t=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,d,h){let u=(a-r)/o-(l-r)/(o+d)+(l-a)/d,p=(l-a)/d-(c-a)/(d+h)+(c-l)/h;u*=d,p*=d,s(a,l,u,p)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var tu=new F,nu=new F,pl=new Jl,ml=new Jl,gl=new Jl,or=class extends Sa{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,d;this.closed||l>0?o=s[(l-1)%r]:(nu.subVectors(s[0],s[1]).add(s[0]),o=nu);let h=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?d=s[(l+2)%r]:(tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=tu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(o.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),pl.initNonuniformCatmullRom(o.x,h.x,u.x,d.x,v,x,g),ml.initNonuniformCatmullRom(o.y,h.y,u.y,d.y,v,x,g),gl.initNonuniformCatmullRom(o.z,h.z,u.z,d.z,v,x,g)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(o.x,h.x,u.x,d.x,this.tension),ml.initCatmullRom(o.y,h.y,u.y,d.y,this.tension),gl.initCatmullRom(o.z,h.z,u.z,d.z,this.tension));return n.set(pl.calc(c),ml.calc(c),gl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Ei=class i extends Kt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,d=c+1,h=e/l,u=t/c,p=[],v=[],x=[],g=[];for(let m=0;m<d;m++){let b=m*u-a;for(let R=0;R<o;R++){let E=R*h-r;v.push(E,-b,0),x.push(0,0,1),g.push(R/l),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let b=0;b<l;b++){let R=b+o*m,E=b+o*(m+1),T=b+1+o*(m+1),_=b+1+o*m;p.push(R,E,_),p.push(E,T,_)}this.setIndex(p),this.setAttribute("position",new on(v,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},lr=class i extends Kt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],o=[],d=[],h=e,u=(t-e)/s,p=new F,v=new Je;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let m=r+g/n*a;p.x=h*Math.cos(m),p.y=h*Math.sin(m),c.push(p.x,p.y,p.z),o.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,d.push(v.x,v.y)}h+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let m=0;m<n;m++){let b=m+g,R=b,E=b+n+1,T=b+n+2,_=b+1;l.push(R,E,_),l.push(E,T,_)}}this.setIndex(l),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(o,3)),this.setAttribute("uv",new on(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var cr=class i extends Kt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],d=[],h=[],u=new F,p=new F,v=new F;for(let x=0;x<=n;x++){let g=a+x/n*l;for(let m=0;m<=s;m++){let b=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(b),p.y=(e+t*Math.cos(g))*Math.sin(b),p.z=t*Math.sin(g),o.push(p.x,p.y,p.z),u.x=e*Math.cos(b),u.y=e*Math.sin(b),v.subVectors(p,u).normalize(),d.push(v.x,v.y,v.z),h.push(m/s),h.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let m=(s+1)*x+g-1,b=(s+1)*(x-1)+g-1,R=(s+1)*(x-1)+g,E=(s+1)*x+g;c.push(m,b,E),c.push(b,R,E)}this.setIndex(c),this.setAttribute("position",new on(o,3)),this.setAttribute("normal",new on(d,3)),this.setAttribute("uv",new on(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function as(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(iu(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(iu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=as(i[t]);for(let s in n)e[s]=n[s]}return e}function iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Xu={clone:as,merge:gn},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Et=class extends Bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=as(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Je().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new et().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wa=class extends Et{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ba=class extends Bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends Bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ys(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ta(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends zi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case _l:r=e,l=2*t-n;break;case yl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _l:a=e,c=2*n-t;break;case yl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let o=(n-t)*.5,d=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,v=(n-t)/(s-t),x=v*v,g=x*v,m=-u*g+2*u*x-u*v,b=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*v+1,R=(-1-p)*g+(1.5+p)*x+.5*v,E=p*g-p*x;for(let T=0;T!==l;++T)r[T]=m*a[d+T]+b*a[o+T]+R*a[c+T]+E*a[h+T];return r}},Aa=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==l;++u)r[u]=a[o+u]*h+a[c+u]*d;return r}},Ra=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ca=class extends zi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,d=this.inTangents,h=this.outTangents;if(!d||!h){let v=(n-t)/(s-t),x=1-v;for(let g=0;g!==l;++g)r[g]=a[o+g]*x+a[c+g]*v;return r}let u=l*2,p=e-1;for(let v=0;v!==l;++v){let x=a[o+v],g=a[c+v],m=p*u+v*2,b=h[m],R=h[m+1],E=e*u+v*2,T=d[E],_=d[E+1],f=$d(n,t,b,T,s);r[v]=qu(f,x,R,_,g)}return r}};function qu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $d(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=qu(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Kd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ys(t,this.TimeBufferType),this.values=ys(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ys(e.times,Array),values:ys(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ta(e.settings)&&(n.settings={inTangents:ys(e.settings.inTangents,Array),outTangents:ys(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $s:t=this.InterpolantFactoryMethodDiscrete;break;case ma:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break;case vl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return ma;case this.InterpolantFactoryMethodSmooth:return ra;case this.InterpolantFactoryMethodBezier:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ta(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ta(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){lt("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){lt("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&wd(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){lt("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ra,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],d=e[l+1];if(o!==d&&(l!==1||o!==e[0]))if(s)c=!0;else{let h=l*n,u=h-n,p=h+n;for(let v=0;v!==n;++v){let x=t[h+v];if(x!==t[u+v]||x!==t[p+v]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let h=l*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ta(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ru(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=ma;var ki=class extends In{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=$s;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="color";var Ia=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Ia.prototype.ValueTypeName="number";var La=class extends zi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let d=o+l;o!==d;o+=4)ci.slerpFlat(r,0,a,o-l,a,o,c);return r}},ur=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends In{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=$s;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};Da.prototype.ValueTypeName="vector";var oa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(au(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!au(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function au(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Na=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){l++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,l),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return o.push(d,h),this},this.removeHandler=function(d){let h=o.indexOf(d);return h!==-1&&o.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=o.length;h<u;h+=2){let p=o[h],v=o[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yu=new Na,Ns=class{constructor(e){this.manager=e!==void 0?e:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ms=new WeakMap,Fa=class extends Ns{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=oa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Ms.get(a);h===void 0&&(h=[],Ms.set(a,h)),h.push({onLoad:t,onError:s})}return a}let l=Rs("img");function c(){d(),t&&t(this);let h=Ms.get(this)||[];for(let u=0;u<h.length;u++){let p=h[u];p.onLoad&&p.onLoad(this)}Ms.delete(this),r.manager.itemEnd(e)}function o(h){d(),s&&s(h),oa.remove(`image:${e}`);let u=Ms.get(this)||[];for(let p=0;p<u.length;p++){let v=u[p];v.onError&&v.onError(h)}Ms.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){l.removeEventListener("load",c,!1),l.removeEventListener("error",o,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),oa.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var ss=class extends Ns{constructor(e){super(e)}load(e,t,n,s){let r=new hn,a=new Fa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var na=new F,ia=new ci,ri=new F,Ti=class extends jn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xt,this.projectionMatrix=new xt,this.projectionMatrixInverse=new xt,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(na,ia,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(na,ia,ri),ri.x===1&&ri.y===1&&ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,ia,ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new F,ou=new Je,lu=new Je,nn=class extends Ti{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ga*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,ou,lu),t.subVectors(lu,ou)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ua=class extends Ti{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=d*this.view.offsetY,c=l-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ln=class extends Kt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ss=-90,ws=1,Fs=class extends jn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new nn(Ss,ws,e,t);s.layers=this.layers,this.add(s);let r=new nn(Ss,ws,e,t);r.layers=this.layers,this.add(r);let a=new nn(Ss,ws,e,t);a.layers=this.layers,this.add(a);let l=new nn(Ss,ws,e,t);l.layers=this.layers,this.add(l);let c=new nn(Ss,ws,e,t);c.layers=this.layers,this.add(c);let o=new nn(Ss,ws,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Oa=class extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ql="\\[\\]\\.:\\/",Jd=new RegExp("["+Ql+"]","g"),ec="[^"+Ql+"]",jd="[^"+Ql.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",ec),ef=/(WCOD+)?/.source.replace("WCOD",jd),tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),sf=new RegExp("^"+Qd+ef+tf+nf+"$"),rf=["material","materials","bones","map"],sa=["__proto__","constructor","prototype"],Sl=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(e){let t=sf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(sa.includes(n)||sa.includes(t.objectIndex)||sa.includes(s)||sa.includes(r)){lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===o){o=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Sl;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var ac=class ac{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ac.prototype.isMatrix2=!0;var wl=ac;var Mi=af();function af(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):o<-14?(n[c]=1024>>-o-14,n[c|256]=1024>>-o-14|32768,s[c]=-o-1,s[c|256]=-o-1):o<=15?(n[c]=o+15<<10,n[c|256]=o+15<<10|32768,s[c]=13,s[c|256]=13):o<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,d=0;for(;(o&8388608)===0;)o<<=1,d-=8388608;o&=-8388609,d+=947912704,r[c]=o|d}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function of(i){Math.abs(i)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),i=mt(i,-65504,65504),Mi.floatView[0]=i;let e=Mi.uint32View[0],t=e>>23&511;return Mi.baseTable[t]+((e&8388607)>>Mi.shiftTable[t])}function lf(i){let e=i>>10;return Mi.uint32View[0]=Mi.mantissaTable[Mi.offsetTable[e]+(i&1023)]+Mi.exponentTable[e],Mi.floatView[0]}var hr=class{static toHalfFloat(e){return of(e)}static fromHalfFloat(e){return lf(e)}};function tc(i,e,t,n){let s=cf(n);switch(t){case Vl:return i*e;case zs:return i*e/s.components*s.byteLength;case Ga:return i*e/s.components*s.byteLength;case Xi:return i*e*2/s.components*s.byteLength;case Wa:return i*e*2/s.components*s.byteLength;case Gl:return i*e*3/s.components*s.byteLength;case cn:return i*e*4/s.components*s.byteLength;case Xa:return i*e*4/s.components*s.byteLength;case mr:case gr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vr:case xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case qa:case Za:return Math.max(i,8)*Math.max(e,8)/2;case $a:case Ja:case Qa:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case _r:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vo:case xo:case _o:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yo:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yr:case So:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cf(i){switch(i){case yn:case Bl:return{byteLength:1,components:1};case Bs:case zl:case ln:return{byteLength:2,components:1};case Ha:case Va:return{byteLength:2,components:4};case Nn:case ka:case wn:return{byteLength:4,components:1};case kl:case Hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hf(i){let e=new WeakMap;function t(c,o){let d=c.array,h=c.usage,u=d.byteLength,p=i.createBuffer();i.bindBuffer(o,p),i.bufferData(o,d,h),c.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=i.HALF_FLOAT;else if(d instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,o,d){let h=o.array,u=o.updateRanges;if(i.bindBuffer(d,c),u.length===0)i.bufferSubData(d,0,h);else{u.sort(s);let p=0;for(let v=1;v<u.length;v++){let x=u[p],g=u[v];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let v=0,x=u.length;v<x;v++){let g=u[v];i.bufferSubData(d,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(i.deleteBuffer(o.buffer),e.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,o));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,o),d.version=c.version}}return{get:r,remove:a,update:l}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ef=`#ifdef USE_IRIDESCENCE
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
#endif`,Tf=`#ifdef USE_BUMPMAP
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
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jf=`#ifdef USE_GRADIENTMAP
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
}`,Qf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ip=`#ifdef USE_ANISOTROPY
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`uniform sampler2D dfgLUT;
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
}`,up=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ep=`#if defined( USE_MORPHCOLORS )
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
#endif`,Tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Np=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$p=`float getShadowMask() {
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
}`,Jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jp=`#ifdef USE_SKINNING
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
#endif`,Qp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,em=`#ifdef USE_SKINNING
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
#endif`,tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,am=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dm=`uniform sampler2D t2D;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform float backgroundBlurriness;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vm=`#include <common>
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
}`,xm=`#if DEPTH_PACKING == 3200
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
}`,_m=`#define DISTANCE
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
}`,ym=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`uniform float scale;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define NORMAL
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
}`,Dm=`#define PHONG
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
}`,Nm=`#define PHONG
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
}`,Fm=`#define STANDARD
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
}`,Um=`#define STANDARD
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
}`,Om=`#define TOON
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
}`,Bm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 color;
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
}`,Gm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,ft={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:vf,aomap_fragment:xf,aomap_pars_fragment:_f,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:wf,bsdfs:bf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:If,color_pars_fragment:Lf,color_pars_vertex:Df,color_vertex:Nf,common:Ff,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Of,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:kf,colorspace_fragment:Hf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:Yf,fog_vertex:Zf,fog_pars_vertex:Kf,fog_fragment:$f,fog_pars_fragment:Jf,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:up,lights_fragment_maps:hp,lights_fragment_end:dp,lightprobes_pars_fragment:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:vp,map_fragment:xp,map_pars_fragment:_p,map_particle_fragment:yp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:wp,morphinstance_vertex:bp,morphcolor_vertex:Ep,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Pp,normal_pars_fragment:Ip,normal_pars_vertex:Lp,normal_vertex:Dp,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Bp,opaque_fragment:zp,packing:kp,premultiplied_alpha_fragment:Hp,project_vertex:Vp,dithering_fragment:Gp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Kp,shadowmask_pars_fragment:$p,skinbase_vertex:Jp,skinning_pars_vertex:jp,skinning_vertex:Qp,skinnormal_vertex:em,specularmap_fragment:tm,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:um,background_vert:hm,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:vm,depth_frag:xm,distance_vert:_m,distance_frag:ym,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:wm,linedashed_frag:bm,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Im,meshnormal_frag:Lm,meshphong_vert:Dm,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Um,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:zm,points_frag:km,shadow_vert:Hm,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Wm},br=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new Et({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Ai});r.uniforms.tEquirect.value=t;let a=new Rt(s,r),l=t.minFilter;return t.minFilter===Dn&&(t.minFilter=Ot),new Fs(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},To=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fs(1,10,null),this._boxMesh=new Rt(new Ds(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Pi||e.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ao(i,e,t){return new br(i,{minFilter:Dn,generateMipmaps:e,type:ln,colorSpace:Qi,depthBuffer:t})}function Hs(i,e,t){return new Et({name:i,uniforms:e,vertexShader:ft.cube_vert,fragmentShader:t,side:_n,blending:Ai,depthTest:!1,depthWrite:!1})}function Zu(i){return Hs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ku(i){return Hs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xm=256,$u=256,qm=512,cc=class{constructor(e){this._cubeMapGenerator=new To(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wo(6/r),16),Xm),l=Math.min(2*a,$u),c=2/l,o=2/a,d=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ao(a,!1,!1),n.texture.minFilter=Ot);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ym());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Pi||e.mapping===Wi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wo(s),$u),qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ao(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ym(){return Hs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},fi={basic:{uniforms:gn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:ft.meshbasic_vert,fragmentShader:ft.meshbasic_frag},lambert:{uniforms:gn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:ft.meshlambert_vert,fragmentShader:ft.meshlambert_frag},phong:{uniforms:gn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ft.meshphong_vert,fragmentShader:ft.meshphong_frag},standard:{uniforms:gn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag},toon:{uniforms:gn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new dt(0)}}]),vertexShader:ft.meshtoon_vert,fragmentShader:ft.meshtoon_frag},matcap:{uniforms:gn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:ft.meshmatcap_vert,fragmentShader:ft.meshmatcap_frag},points:{uniforms:gn([Ge.points,Ge.fog]),vertexShader:ft.points_vert,fragmentShader:ft.points_frag},dashed:{uniforms:gn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ft.linedashed_vert,fragmentShader:ft.linedashed_frag},depth:{uniforms:gn([Ge.common,Ge.displacementmap]),vertexShader:ft.depth_vert,fragmentShader:ft.depth_frag},normal:{uniforms:gn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:ft.meshnormal_vert,fragmentShader:ft.meshnormal_frag},sprite:{uniforms:gn([Ge.sprite,Ge.fog]),vertexShader:ft.sprite_vert,fragmentShader:ft.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ft.background_vert,fragmentShader:ft.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ft.backgroundCube_vert,fragmentShader:ft.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ft.cube_vert,fragmentShader:ft.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ft.equirect_vert,fragmentShader:ft.equirect_frag},distance:{uniforms:gn([Ge.common,Ge.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ft.distance_vert,fragmentShader:ft.distance_frag},shadow:{uniforms:gn([Ge.lights,Ge.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:ft.shadow_vert,fragmentShader:ft.shadow_frag}};fi.physical={uniforms:gn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ft.meshphysical_vert,fragmentShader:ft.meshphysical_frag};var bo={r:0,b:0,g:0},Zm=new xt,gh=new ot;gh.set(-1,0,0,0,1,0,0,0,1);function Km(i,e,t,n,s,r){let a=new dt(0),l=s===!0?0:1,c,o,d=null,h=0,u=null,p=new WeakMap,v=null;function x(T){let _=T.isScene===!0?T.background:null;if(_&&_.isTexture){let f=_.mapping;(f===Pi||f===Wi||f===fr||f===pr)&&T.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=g(T):_=e.get(_)}return _}function g(T){let _=T.background,f=p.get(T);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(T,f));let w=T.backgroundBlurriness;if(f.texture!==_||f.version!==_.pmremVersion||f.blurriness!==w){let D=_.image;if(!(D&&(_.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;v===null&&(v=new cc(i)),f.renderTarget=v.fromTexture(_,w,f.renderTarget),f.texture!==_&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),_.addEventListener("dispose",f.onTextureDispose),f.texture=_),f.version=_.pmremVersion,f.blurriness=w}return f.renderTarget.texture}function m(T){let _=!1,f=x(T);f===null?R(a,l):f&&f.isColor&&(R(f,1),_=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(T,_){let f=x(_);f&&f.isCubeTexture?(o===void 0&&(o=new Rt(new Ds(1,1,1),new Et({name:"BackgroundCubeMaterial",uniforms:as(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(w,D,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=f,o.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(_.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(gh),o.material.toneMapped=Mt.getTransfer(f.colorSpace)!==Dt,(d!==f||h!==f.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),o.layers.enableAll(),T.unshift(o,o.geometry,o.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new Rt(new Ei(2,2),new Et({name:"BackgroundMaterial",uniforms:as(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Mt.getTransfer(f.colorSpace)!==Dt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||h!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function R(T,_){T.getRGB(bo,jl(i)),t.buffers.color.setClear(bo.r,bo.g,bo.b,_,r)}function E(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),l=_,R(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,R(a,l)},render:m,addToRenderList:b,dispose:E}}function $m(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(N,Y,I,G,k){let ae=!1,X=h(N,G,I,Y);r!==X&&(r=X,o(r.object)),ae=p(N,G,I,k),ae&&v(N,G,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,E(N,Y,I,G),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function o(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function h(N,Y,I,G){let k=G.wireframe===!0,ae=n[Y.id];ae===void 0&&(ae={},n[Y.id]=ae);let X=N.isInstancedMesh===!0?N.id:0,ne=ae[X];ne===void 0&&(ne={},ae[X]=ne);let q=ne[I.id];q===void 0&&(q={},ne[I.id]=q);let O=q[k];return O===void 0&&(O=u(c()),q[k]=O),O}function u(N){let Y=[],I=[],G=[];for(let k=0;k<t;k++)Y[k]=0,I[k]=0,G[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:I,attributeDivisors:G,object:N,attributes:{},index:null}}function p(N,Y,I,G){let k=r.attributes,ae=Y.attributes,X=0,ne=I.getAttributes();for(let q in ne)if(ne[q].location>=0){let ie=k[q],W=ae[q];if(W===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(W=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(W=N.instanceColor)),ie===void 0||ie.attribute!==W||W&&ie.data!==W.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function v(N,Y,I,G){let k={},ae=Y.attributes,X=0,ne=I.getAttributes();for(let q in ne)if(ne[q].location>=0){let ie=ae[q];ie===void 0&&(q==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),q==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor));let W={};W.attribute=ie,ie&&ie.data&&(W.data=ie.data),k[q]=W,X++}r.attributes=k,r.attributesNum=X,r.index=G}function x(){let N=r.newAttributes;for(let Y=0,I=N.length;Y<I;Y++)N[Y]=0}function g(N){m(N,0)}function m(N,Y){let I=r.newAttributes,G=r.enabledAttributes,k=r.attributeDivisors;I[N]=1,G[N]===0&&(i.enableVertexAttribArray(N),G[N]=1),k[N]!==Y&&(i.vertexAttribDivisor(N,Y),k[N]=Y)}function b(){let N=r.newAttributes,Y=r.enabledAttributes;for(let I=0,G=Y.length;I<G;I++)Y[I]!==N[I]&&(i.disableVertexAttribArray(I),Y[I]=0)}function R(N,Y,I,G,k,ae,X){X===!0?i.vertexAttribIPointer(N,Y,I,k,ae):i.vertexAttribPointer(N,Y,I,G,k,ae)}function E(N,Y,I,G){x();let k=G.attributes,ae=I.getAttributes(),X=Y.defaultAttributeValues;for(let ne in ae){let q=ae[ne];if(q.location>=0){let O=k[ne];if(O===void 0&&(ne==="instanceMatrix"&&N.instanceMatrix&&(O=N.instanceMatrix),ne==="instanceColor"&&N.instanceColor&&(O=N.instanceColor)),O!==void 0){let ie=O.normalized,W=O.itemSize,Se=e.get(O);if(Se===void 0)continue;let $=Se.buffer,ce=Se.type,se=Se.bytesPerElement,de=ce===i.INT||ce===i.UNSIGNED_INT||O.gpuType===ka;if(O.isInterleavedBufferAttribute){let te=O.data,be=te.isInterleavedBuffer===!0?te.stride:te.itemSize,Fe=O.offset;if(te.isInstancedInterleavedBuffer||te.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)m(q.location+ve,te.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ve=0;ve<q.locationSize;ve++)g(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ve=0;ve<q.locationSize;ve++)R(q.location+ve,W/q.locationSize,ce,ie,be*se,(Fe+W/q.locationSize*ve)*se,de)}else{if(O.isInstancedBufferAttribute){for(let te=0;te<q.locationSize;te++)m(q.location+te,O.meshPerAttribute);N.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let te=0;te<q.locationSize;te++)g(q.location+te);i.bindBuffer(i.ARRAY_BUFFER,$);for(let te=0;te<q.locationSize;te++)R(q.location+te,W/q.locationSize,ce,ie,W*se,W/q.locationSize*te*se,de)}}else if(X!==void 0){let ie=X[ne];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(q.location,ie);break;case 3:i.vertexAttrib3fv(q.location,ie);break;case 4:i.vertexAttrib4fv(q.location,ie);break;default:i.vertexAttrib1fv(q.location,ie)}}}}b()}function T(){D();for(let N in n){let Y=n[N];for(let I in Y){let G=Y[I];for(let k in G){let ae=G[k];for(let X in ae)d(ae[X].object),delete ae[X];delete G[k]}}delete n[N]}}function _(N){if(n[N.id]===void 0)return;let Y=n[N.id];for(let I in Y){let G=Y[I];for(let k in G){let ae=G[k];for(let X in ae)d(ae[X].object),delete ae[X];delete G[k]}}delete n[N.id]}function f(N){for(let Y in n){let I=n[Y];for(let G in I){let k=I[G];if(k[N.id]===void 0)continue;let ae=k[N.id];for(let X in ae)d(ae[X].object),delete ae[X];delete k[N.id]}}}function w(N){for(let Y in n){let I=n[Y],G=N.isInstancedMesh===!0?N.id:0,k=I[G];if(k!==void 0){for(let ae in k){let X=k[ae];for(let ne in X)d(X[ne].object),delete X[ne];delete k[ae]}delete I[G],Object.keys(I).length===0&&delete n[Y]}}}function D(){S(),a=!0,r!==s&&(r=s,o(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:D,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:_,releaseStatesOfObject:w,releaseStatesOfProgram:f,initAttributes:x,enableAttribute:g,disableUnusedAttributes:b}}function Jm(i,e,t){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function a(c,o,d){d!==0&&(i.drawArraysInstanced(n,c,o,d),t.update(o,n,d))}function l(c,o,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,d);let u=0;for(let p=0;p<d;p++)u+=o[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==cn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let w=f===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==yn&&f!==wn&&!w&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",d=c(o);d!==o&&(at("WebGLRenderer:",o,"not supported, using",d,"instead."),o=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:E,maxSamples:T,samples:_}}function Qm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new xn,l=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){let v=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,m=i.get(h);if(!s||v===null||v.length===0||r&&!g)r?d(null):o();else{let b=r?0:n,R=b*4,E=m.clippingState||null;c.value=E,E=d(v,u,R,p);for(let T=0;T!==R;++T)E[T]=t[T];m.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,p,v){let x=h!==null?h.length:0,g=null;if(x!==0){if(g=c.value,v!==!0||g===null){let m=p+x*4,b=u.matrixWorldInverse;l.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,E=p;R!==x;++R,E+=4)a.copy(h[R]).applyMatrix4(b,l),a.normal.toArray(g,E),g[E+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Ju=256,e0=3,t0=20,vh=256,xh=16,n0=3,i0=new F,s0=new dt,Ro=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new To(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=i0}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,v=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(s0));let g=new Fs(n,s,d);return g.position.copy(l),g.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=v,e.background=x,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ju,wo(e))}_fromTexture(e,t){e.mapping===Pi||e.mapping===Wi?this._setSize(e.image.length===0?Ju:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ao(e,!1,!1),n=Math.log2(e)-e0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ao(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=r0(),this._integrationMaterial=a0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-n0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(vh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function r0(){return Hs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vh}u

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
	`)}function a0(){return Hs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xh}},`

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
	`)}function o0(){return Hs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${t0}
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
	`)}function l0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===fr||p===pr)if(e.has(u)){let v=e.get(u).texture;return l(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let x=new br(v.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",o),l(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,v=p===fr||p===pr,x=p===Pi||p===Wi;if(v||x){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ro(i)),g=v?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let b=u.image;return v&&b&&b.height>0||x&&b&&c(b)?(n===null&&(n=new Ro(i)),g=v?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function l(u,p){return p===fr?u.mapping=Pi:p===pr&&(u.mapping=Wi),u}function c(u){let p=0,v=6;for(let x=0;x<v;x++)u[x]!==void 0&&p++;return p===v}function o(u){let p=u.target;p.removeEventListener("dispose",o);let v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function c0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function u0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function l(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",l),delete s[v.id],a.unregister(v);let x=r.get(v);x&&(e.remove(x),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function o(v,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function d(v){let x=v.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function h(v){let x=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let b=x!==null?x.count:g.count-1,R=g.count>=65535?ir:nr,E=new R(Math.ceil(b/3)*6,1),T=E.array;if(x!==null){let f=x.array;m=x.version;for(let w=0,D=0;w<b;w+=3){let S=f[w+0],N=f[w+1],Y=f[w+2];T[D++]=S,T[D++]=N,T[D++]=N,T[D++]=Y,T[D++]=Y,T[D++]=S}}else{m=g.version;for(let f=0,w=0;f<b;f+=3){let D=f+0,S=f+1,N=f+2;T[w++]=D,T[w++]=S,T[w++]=S,T[w++]=N,T[w++]=N,T[w++]=D}}E.version=m;let _=r.get(v);_&&e.remove(_),r.set(v,E)}function u(v){let x=r.get(v);if(x){let g=v.index;g!==null&&x.version<g.version&&h(v)}else h(v);return r.get(v)}function p(){for(let v in s){let x=s[v].deref();x!==void 0&&c(x)}}return{get:o,update:d,getWireframeAttribute:u,dispose:p}}function h0(i,e,t){let n;function s(h){n=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function o(h,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,h*a,p),t.update(u,n,p))}function d(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];t.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=d}function d0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function f0(i,e,t){let n=new WeakMap,s=new et;function r(a,l,c){let o=a.morphTargetInfluences,d=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(l);if(u===void 0||u.count!==h){let D=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let p=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],R=0;p===!0&&(R=1),v===!0&&(R=2),x===!0&&(R=3);let E=l.attributes.position.count*R,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let _=new Float32Array(E*T*4*h),f=new Qs(_,E,T,h);f.type=wn,f.needsUpdate=!0;let w=R*4;for(let S=0;S<h;S++){let N=g[S],Y=m[S],I=b[S],G=E*T*4*S;for(let k=0;k<N.count;k++){let ae=k*w;p===!0&&(s.fromBufferAttribute(N,k),_[G+ae+0]=s.x,_[G+ae+1]=s.y,_[G+ae+2]=s.z,_[G+ae+3]=0),v===!0&&(s.fromBufferAttribute(Y,k),_[G+ae+4]=s.x,_[G+ae+5]=s.y,_[G+ae+6]=s.z,_[G+ae+7]=0),x===!0&&(s.fromBufferAttribute(I,k),_[G+ae+8]=s.x,_[G+ae+9]=s.y,_[G+ae+10]=s.z,_[G+ae+11]=I.itemSize===4?s.w:1)}}u={count:h,texture:f,size:new Je(E,T)},n.set(l,u),l.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<o.length;x++)p+=o[x];let v=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function p0(i,e,t,n,s){let r=new WeakMap;function a(o){let d=s.render.frame,h=o.geometry,u=e.get(o,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==d&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,d))),o.isSkinnedMesh){let p=o.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function l(){r=new WeakMap}function c(o){let d=o.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:l}}var m0={[Cl]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Il]:"CINEON_TONE_MAPPING",[Ll]:"ACES_FILMIC_TONE_MAPPING",[Nl]:"AGX_TONE_MAPPING",[Fl]:"NEUTRAL_TONE_MAPPING",[Dl]:"CUSTOM_TONE_MAPPING"};function g0(i,e,t,n,s,r){let a=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,d=new Kt;d.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new on([0,2,0,0,2,0],2));let h=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Rt(d,h),p=new Ua(-1,1,1,-1,0,1),v=null,x=null,g=!1,m,b=null,R=[],E=!1,T=performance.now();this.setSize=function(_,f){a.setSize(_,f),l!==null&&l.setSize(_,f),c!==null&&c.setSize(_,f);for(let w=0;w<R.length;w++){let D=R[w];D.setSize&&D.setSize(_,f)}},this.setEffects=function(_){R=_,E=R.length>0&&R[0].isRenderPass===!0;let f=a.width,w=a.height;R.length>0&&l===null&&(l=new jt(f,w,{type:ln,depthBuffer:!1,stencilBuffer:!1}),c=new jt(f,w,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&R.some(S=>S.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&o===null&&(o=new Qn(f,w),r===!0&&(o.format=ui,o.type=rs)),a.dispose(),a.depthTexture=D?o:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let S=0;S<R.length;S++){let N=R[S];N.setSize&&N.setSize(f,w),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(o)}},this.begin=function(_,f){if(g||_.toneMapping===Vn&&R.length===0)return!1;if(b=f,f!==null){let w=f.width,D=f.height;(a.width!==w||a.height!==D)&&this.setSize(w,D)}return E===!1&&_.setRenderTarget(a),m=_.toneMapping,_.toneMapping=Vn,!0},this.hasRenderPass=function(){return E},this.end=function(_){_.toneMapping=m,g=!0;let f=performance.now(),w=(f-T)/1e3;T=f;let D=a,S=l;for(let N=0;N<R.length;N++){let Y=R[N];Y.enabled!==!1&&(Y.render(_,S,D,w),Y.needsSwap!==!1&&(D=S,S=S===l?c:l))}if(v!==_.outputColorSpace||x!==_.toneMapping){v=_.outputColorSpace,x=_.toneMapping,h.defines={},Mt.getTransfer(v)===Dt&&(h.defines.SRGB_TRANSFER="");let N=m0[x];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=D.texture,_.setRenderTarget(b),_.render(u,p),b=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),d.dispose(),h.dispose()}}var _h=new hn,yh=new Qn(1,1),Mh=new rr(1),Sh=new Qs,wh=new Is,bh=new sr,ju=[],Qu=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function Vs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ju[s];if(r===void 0&&(r=new Float32Array(s),ju[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function an(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Po(i,e){let t=Qu[e];t===void 0&&(t=new Int32Array(e),Qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function v0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function x0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2fv(this.addr,e),an(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(rn(t,e))return;i.uniform3fv(this.addr,e),an(t,e)}}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4fv(this.addr,e),an(t,e)}}function M0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),an(t,n)}}function S0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),an(t,n)}}function w0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(rn(t,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),an(t,n)}}function b0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2iv(this.addr,e),an(t,e)}}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3iv(this.addr,e),an(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4iv(this.addr,e),an(t,e)}}function R0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(rn(t,e))return;i.uniform2uiv(this.addr,e),an(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(rn(t,e))return;i.uniform3uiv(this.addr,e),an(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(rn(t,e))return;i.uniform4uiv(this.addr,e),an(t,e)}}function Io(i){return i.version===0&&(i.compareFunction=Yl,i.needsUpdate=!0),i}function L0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Io(yh):r=_h,t.setTexture2D(e||r,s)}function D0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wh,s)}function N0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Io(Mh):r=bh,t.setTextureCube(e||r,s)}function F0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sh,s)}function U0(i){switch(i){case 5126:return v0;case 35664:return x0;case 35665:return _0;case 35666:return y0;case 35674:return M0;case 35675:return S0;case 35676:return w0;case 5124:case 35670:return b0;case 35667:case 35671:return E0;case 35668:case 35672:return T0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}function O0(i,e){i.uniform1fv(this.addr,e)}function B0(i,e){let t=Vs(e,this.size,2);i.uniform2fv(this.addr,t)}function z0(i,e){let t=Vs(e,this.size,3);i.uniform3fv(this.addr,t)}function k0(i,e){let t=Vs(e,this.size,4);i.uniform4fv(this.addr,t)}function H0(i,e){let t=Vs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V0(i,e){let t=Vs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function G0(i,e){let t=Vs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function W0(i,e){i.uniform1iv(this.addr,e)}function X0(i,e){i.uniform2iv(this.addr,e)}function q0(i,e){i.uniform3iv(this.addr,e)}function Y0(i,e){i.uniform4iv(this.addr,e)}function Z0(i,e){i.uniform1uiv(this.addr,e)}function K0(i,e){i.uniform2uiv(this.addr,e)}function $0(i,e){i.uniform3uiv(this.addr,e)}function J0(i,e){i.uniform4uiv(this.addr,e)}function j0(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Io(yh):a=_h;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Q0(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wh,r[a])}function eg(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Io(Mh):a=bh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function tg(i,e,t){let n=this.cache,s=e.length,r=Po(t,s);rn(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sh,r[a])}function ng(i){switch(i){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return H0;case 35675:return V0;case 35676:return G0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return K0;case 36295:return $0;case 36296:return J0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}var uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U0(t.type)}},hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ng(t.type)}},dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function ih(i,e){i.seq.push(e),i.map[e.id]=e}function ig(i,e,t){let n=i.name,s=n.length;for(oc.lastIndex=0;;){let r=oc.exec(n),a=oc.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){ih(t,o===void 0?new uc(l,i,e):new hc(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new dc(l),ih(t,h)),t=h}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);ig(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sg=37297,rg=0;function ag(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var rh=new ot;function og(i){Mt._getMatrix(rh,Mt.workingColorSpace,i);let e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case Js:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ah(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ag(i.getShaderSource(e),l)}else return r}function lg(i,e){let t=og(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cg={[Cl]:"Linear",[Pl]:"Reinhard",[Il]:"Cineon",[Ll]:"ACESFilmic",[Nl]:"AgX",[Fl]:"Neutral",[Dl]:"Custom"};function ug(i,e){let t=cg[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Eo=new F;function hg(){Mt.getLuminanceCoefficients(Eo);let i=Eo.x.toFixed(4),e=Eo.y.toFixed(4),t=Eo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function fg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function wr(i){return i!==""}function oh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(mg,gg)}function gg(i,e){let t=ft[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fc(t)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(vg,xg)}function xg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _g={[dr]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function yg(i){return _g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mg={[Wi]:"ENVMAP_MODE_REFRACTION"};function Sg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wg={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function bg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wg[i.combine]||"ENVMAP_BLENDING_NONE"}function Eg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=yg(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Sg(t),h=bg(t),u=dg(t),p=fg(r),v=s.createProgram(),x,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(wr).join(`
`),g.length>0&&(g+=`
`)):(x=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),g=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?ft.tonemapping_pars_fragment:"",t.toneMapping!==Vn?ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ft.colorspace_pars_fragment,lg("linearToOutputTexel",t.outputColorSpace),hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=fc(a),a=oh(a,t),a=lh(a,t),l=fc(l),l=oh(l,t),l=lh(l,t),a=ch(a),l=ch(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=m+x+a,R=m+g+l,E=sh(s,s.VERTEX_SHADER,b),T=sh(s,s.FRAGMENT_SHADER,R);s.attachShader(v,E),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function _(S){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(v)||"",Y=s.getShaderInfoLog(E)||"",I=s.getShaderInfoLog(T)||"",G=N.trim(),k=Y.trim(),ae=I.trim(),X=!0,ne=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,E,T);else{let q=ah(s,E,"vertex"),O=ah(s,T,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+G+`
`+q+`
`+O)}else G!==""?at("WebGLProgram: Program Info Log:",G):(k===""||ae==="")&&(ne=!1);ne&&(S.diagnostics={runnable:X,programLog:G,vertexShader:{log:k,prefix:x},fragmentShader:{log:ae,prefix:g}})}s.deleteShader(E),s.deleteShader(T),f=new ks(s,v),w=pg(s,v)}let f;this.getUniforms=function(){return f===void 0&&_(this),f};let w;this.getAttributes=function(){return w===void 0&&_(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,sg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}var Tg=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mc(e),t.set(e,n)),n}},mc=class{constructor(e){this.id=Tg++,this.code=e,this.usedTimes=0}};function Ag(i){return i===Xi||i===_r||i===yr}function Rg(i,e,t,n,s,r){let a=new er,l=new pc,c=new Set,o=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return c.add(f),f===0?"uv":`uv${f}`}function v(f,w,D,S,N,Y){let I=S.fog,G=N.geometry,k=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?S.environment:null,ae=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,X=e.get(f.envMap||k,ae),ne=u[f.type],q=n.precision;f.precision!==null&&(q=n.getMaxPrecision(f.precision),q!==f.precision&&at("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead."));let O=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ie=O!==void 0?O.length:0,W=0;G.morphAttributes.position!==void 0&&(W=1),G.morphAttributes.normal!==void 0&&(W=2),G.morphAttributes.color!==void 0&&(W=3);let Se,$,ce,se;if(ne){let z=fi[ne];Se=z.vertexShader,$=z.fragmentShader}else{Se=f.vertexShader,$=f.fragmentShader;let z=l.getVertexShaderStage(f),_e=l.getFragmentShaderStage(f);l.update(f,z,_e),ce=z.id,se=_e.id}let de=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),be=N.isInstancedMesh===!0,Fe=N.isBatchedMesh===!0,ve=!!f.map,De=!!f.matcap,Ne=!!X,ke=Ne&&X.isPMREMTexture===!0,ze=!!f.aoMap,qe=!!f.lightMap,ct=!!f.bumpMap&&f.wireframe===!1,tt=!!f.normalMap,st=!!f.displacementMap,it=!!f.emissiveMap,_t=!!f.metalnessMap,St=!!f.roughnessMap,wt=f.anisotropy>0,B=f.clearcoat>0,kt=f.diffuseRoughness>0,gt=f.dispersion>0,yt=f.retroreflectivity>0,fe=f.iridescence>0,Nt=f.sheen>0,Ze=f.transmission>0,$e=wt&&!!f.anisotropyMap,A=B&&!!f.clearcoatMap,y=B&&!!f.clearcoatNormalMap,Z=B&&!!f.clearcoatRoughnessMap,ye=kt&&!!f.diffuseRoughnessMap,oe=fe&&!!f.iridescenceMap,Pe=fe&&!!f.iridescenceThicknessMap,Ie=Nt&&!!f.sheenColorMap,ge=Nt&&!!f.sheenRoughnessMap,me=!!f.specularMap,Te=!!f.specularColorMap,Oe=!!f.specularIntensityMap,L=Ze&&!!f.transmissionMap,pe=Ze&&!!f.thicknessMap,Me=!!f.gradientMap,Ce=!!f.alphaMap,U=f.alphaTest>0,ee=!!f.alphaHash,C=!!f.extensions,P=Vn;f.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(P=i.toneMapping);let K=ke?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,J={shaderID:ne,shaderType:f.type,shaderName:f.name,vertexShader:Se,fragmentShader:$,defines:f.defines,customVertexShaderID:ce,customFragmentShaderID:se,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:Fe,batchingColor:Fe&&N._colorsTexture!==null,instancing:be,instancingColor:be&&N.instanceColor!==null,instancingMorph:be&&N.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ve,matcap:De,envMap:Ne,envMapMode:Ne&&X.mapping,envMapPMREM:ke,envMapMaxLod:ke?K.length-1:null,envMapSize:ke?K[0].width:null,aoMap:ze,lightMap:qe,bumpMap:ct,normalMap:tt,displacementMap:st,emissiveMap:it,normalMapObjectSpace:tt&&f.normalMapType===Lu,normalMapTangentSpace:tt&&f.normalMapType===Wl,packedNormalMap:tt&&f.normalMapType===Wl&&Ag(f.normalMap.format),metalnessMap:_t,roughnessMap:St,anisotropy:wt,anisotropyMap:$e,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:Z,diffuseRoughness:kt,diffuseRoughnessMap:ye,dispersion:gt,retroreflection:yt,iridescence:fe,iridescenceMap:oe,iridescenceThicknessMap:Pe,sheen:Nt,sheenColorMap:Ie,sheenRoughnessMap:ge,specularMap:me,specularColorMap:Te,specularIntensityMap:Oe,transmission:Ze,transmissionMap:L,thicknessMap:pe,gradientMap:Me,opaque:f.transparent===!1&&f.blending===Os&&f.alphaToCoverage===!1,alphaMap:Ce,alphaTest:U,alphaHash:ee,combine:f.combine,mapUv:ve&&p(f.map.channel),aoMapUv:ze&&p(f.aoMap.channel),lightMapUv:qe&&p(f.lightMap.channel),bumpMapUv:ct&&p(f.bumpMap.channel),normalMapUv:tt&&p(f.normalMap.channel),displacementMapUv:st&&p(f.displacementMap.channel),emissiveMapUv:it&&p(f.emissiveMap.channel),metalnessMapUv:_t&&p(f.metalnessMap.channel),roughnessMapUv:St&&p(f.roughnessMap.channel),anisotropyMapUv:$e&&p(f.anisotropyMap.channel),clearcoatMapUv:A&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:y&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:ge&&p(f.sheenRoughnessMap.channel),specularMapUv:me&&p(f.specularMap.channel),specularColorMapUv:Te&&p(f.specularColorMap.channel),specularIntensityMapUv:Oe&&p(f.specularIntensityMap.channel),transmissionMapUv:L&&p(f.transmissionMap.channel),thicknessMapUv:pe&&p(f.thicknessMap.channel),alphaMapUv:Ce&&p(f.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(tt||wt),vertexNormals:!!G.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(ve||Ce),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||G.attributes.normal===void 0&&tt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:te,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:W,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(z=>z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:P,decodeVideoTexture:ve&&f.map.isVideoTexture===!0&&Mt.getTransfer(f.map.colorSpace)===Dt,decodeVideoTextureEmissive:it&&f.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(f.emissiveMap.colorSpace)===Dt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Qt,flipSided:f.side===_n,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:C&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(C&&f.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return J.vertexUv1s=c.has(1),J.vertexUv2s=c.has(2),J.vertexUv3s=c.has(3),c.clear(),J}function x(f){let w=[];if(f.shaderID?w.push(f.shaderID):(w.push(f.customVertexShaderID),w.push(f.customFragmentShaderID)),f.defines!==void 0)for(let D in f.defines)w.push(D),w.push(f.defines[D]);return f.isRawShaderMaterial===!1&&(g(w,f),m(w,f)),w.push(f.customProgramCacheKey),w.join()}function g(f,w){f.push(w.precision),f.push(w.outputColorSpace),f.push(w.envMapMode),f.push(w.envMapPMREM),f.push(w.envMapMaxLod),f.push(w.envMapSize),f.push(w.mapUv),f.push(w.alphaMapUv),f.push(w.lightMapUv),f.push(w.aoMapUv),f.push(w.bumpMapUv),f.push(w.normalMapUv),f.push(w.displacementMapUv),f.push(w.emissiveMapUv),f.push(w.metalnessMapUv),f.push(w.roughnessMapUv),f.push(w.anisotropyMapUv),f.push(w.clearcoatMapUv),f.push(w.clearcoatNormalMapUv),f.push(w.clearcoatRoughnessMapUv),f.push(w.diffuseRoughnessMapUv),f.push(w.iridescenceMapUv),f.push(w.iridescenceThicknessMapUv),f.push(w.sheenColorMapUv),f.push(w.sheenRoughnessMapUv),f.push(w.specularMapUv),f.push(w.specularColorMapUv),f.push(w.specularIntensityMapUv),f.push(w.transmissionMapUv),f.push(w.thicknessMapUv),f.push(w.combine),f.push(w.fogExp2),f.push(w.sizeAttenuation),f.push(w.morphTargetsCount),f.push(w.numSunLights),f.push(w.numDirLights),f.push(w.numPointLights),f.push(w.numSpotLights),f.push(w.numSpotLightMaps),f.push(w.numHemiLights),f.push(w.numRectAreaLights),f.push(w.numSunLightShadows),f.push(w.numDirLightShadows),f.push(w.numPointLightShadows),f.push(w.numSpotLightShadows),f.push(w.numSpotLightShadowsWithMaps),f.push(w.numLightProbeGrids),f.push(w.shadowMapType),f.push(w.toneMapping),f.push(w.numClippingPlanes),f.push(w.numClipIntersection),f.push(w.depthPacking)}function m(f,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function b(f){let w=u[f.type],D;if(w){let S=fi[w];D=Xu.clone(S.uniforms)}else D=f.uniforms;return D}function R(f,w){let D=d.get(w);return D!==void 0?++D.usedTimes:(D=new Eg(i,w,f,s),o.push(D),d.set(w,D)),D}function E(f){if(--f.usedTimes===0){let w=o.indexOf(f);o[w]=o[o.length-1],o.pop(),d.delete(f.cacheKey),f.destroy()}}function T(f){l.remove(f)}function _(){l.dispose()}return{getParameters:v,getProgramCacheKey:x,getUniforms:b,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:o,dispose:_}}function Cg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function l(u,p,v,x,g,m){let b=i[e];return b===void 0?(b={id:u.id,object:u,geometry:p,material:v,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:m},i[e]=b):(b.id=u.id,b.object=u,b.geometry=p,b.material=v,b.materialVariant=a(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=g,b.group=m),e++,b}function c(u,p,v,x,g,m,b){b.reversedDepth===!0&&(g=-g);let R=l(u,p,v,x,g,m);v.transmission>0?n.push(R):v.transparent===!0?s.push(R):t.push(R)}function o(u,p,v,x,g,m){let b=l(u,p,v,x,g,m);v.transmission>0?n.unshift(b):v.transparent===!0?s.unshift(b):t.unshift(b)}function d(u,p){t.length>1&&t.sort(u||Pg),n.length>1&&n.sort(p||hh),s.length>1&&s.sort(p||hh)}function h(){for(let u=e,p=i.length;u<p;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:h,sort:d}}function Ig(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new dt};break;case"SpotLight":t={position:new F,direction:new F,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ng=0;function Fg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ug(i){let e=new Lg,t=Dg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new xt,a=new xt;function l(o){let d=0,h=0,u=0,p=0,v=0,x=0,g=0,m=0,b=0,R=0,E=0,T=0,_=0,f=0,w=0,D=0;o.sort(Fg);for(let N=0,Y=o.length;N<Y;N++){let I=o[N],G=I.color,k=I.intensity,ae=I.distance,X=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xi?X=I.shadow.map.texture:X=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=G.r*k,h+=G.g*k,u+=G.b*k;else if(I.isSunLight){let ne=e.get(I);if(ne.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,O=t.get(I);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[v]=O,n.sunShadowMap[v]=X;let ie=q.getViewportCount();for(let W=0;W<ie;W++)n.sunShadowMatrix[x+W]=q.getMatrix(W),n.sunShadowCascade[x+W]=q._cascadeData[W];x+=ie,v++}n.sun[p]=ne,p++}else if(I.isDirectionalLight){let ne=e.get(I);if(ne.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let q=I.shadow,O=t.get(I);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.directionalShadow[g]=O,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=I.shadow.matrix,T++}n.directional[g]=ne,g++}else if(I.isSpotLight){let ne=e.get(I);ne.position.setFromMatrixPosition(I.matrixWorld),ne.color.copy(G).multiplyScalar(k),ne.distance=ae,ne.coneCos=Math.cos(I.angle),ne.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ne.decay=I.decay,n.spot[b]=ne;let q=I.shadow;if(I.map&&(n.spotLightMap[w]=I.map,w++,q.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[b]=q.matrix,I.castShadow){let O=t.get(I);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.spotShadow[b]=O,n.spotShadowMap[b]=X,f++}b++}else if(I.isRectAreaLight){let ne=e.get(I);ne.color.copy(G).multiplyScalar(k),ne.halfWidth.set(I.width*.5,0,0),ne.halfHeight.set(0,I.height*.5,0),n.rectArea[R]=ne,R++}else if(I.isPointLight){let ne=e.get(I);if(ne.color.copy(I.color).multiplyScalar(I.intensity),ne.distance=I.distance,ne.decay=I.decay,I.castShadow){let q=I.shadow,O=t.get(I);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,O.shadowCameraNear=q.camera.near,O.shadowCameraFar=q.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=I.shadow.matrix,_++}n.point[m]=ne,m++}else if(I.isHemisphereLight){let ne=e.get(I);ne.skyColor.copy(I.color).multiplyScalar(k),ne.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[E]=ne,E++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let S=n.hash;(S.sunLength!==p||S.directionalLength!==g||S.pointLength!==m||S.spotLength!==b||S.rectAreaLength!==R||S.hemiLength!==E||S.numSunShadows!==v||S.numDirectionalShadows!==T||S.numPointShadows!==_||S.numSpotShadows!==f||S.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=g,n.spot.length=b,n.rectArea.length=R,n.point.length=m,n.hemi.length=E,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+w-D,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=D,S.sunLength=p,S.directionalLength=g,S.pointLength=m,S.spotLength=b,S.rectAreaLength=R,S.hemiLength=E,S.numSunShadows=v,S.numDirectionalShadows=T,S.numPointShadows=_,S.numSpotShadows=f,S.numSpotMaps=w,n.version=Ng++)}function c(o,d){let h=0,u=0,p=0,v=0,x=0,g=0,m=d.matrixWorldInverse;for(let b=0,R=o.length;b<R;b++){let E=o[b];if(E.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),h++}else if(E.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(E.isSpotLight){let T=n.spot[v];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),v++}else if(E.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(m),p++}else if(E.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:n}}function fh(i){let e=new Ug(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){n.push(h)}function c(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function o(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Og(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new fh(i),e.set(s,[l])):r>=a.length?(l=new fh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`,kg=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Hg=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ph=new xt,Sr=new F,lc=new F;function Vg(i,e,t){let n=new ns,s=new Je,r=new Je,a=new et,l=new ba,c=new Ea,o={},d=t.maxTextureSize,h={[Vi]:_n,[_n]:Vi,[Qt]:Qt},u=new Et({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Bg,fragmentShader:zg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let v=new Kt;v.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Rt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=dr;let m=this.type;this.render=function(_,f,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;this.type===hu&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=dr);let D=i.getRenderTarget(),S=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Ai),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let I=m!==this.type;I&&f.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(k=>k.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,k=_.length;G<k;G++){let ae=_[G],X=ae.shadow;if(X===void 0){at("WebGLShadowMap:",ae,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ne=X.getFrameExtents();s.multiply(ne),r.copy(X.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ne.x),s.x=r.x*ne.x,X.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ne.y),s.y=r.y*ne.y,X.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=q,X.map===null||I===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Us){if(ae.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new jt(s.x,s.y,{format:Xi,type:ln,minFilter:Ot,magFilter:Ot,generateMipmaps:!1}),X.map.texture.name=ae.name+".shadowMap",X.map.depthTexture=new Qn(s.x,s.y,wn),X.map.depthTexture.name=ae.name+".shadowMapDepth",X.map.depthTexture.format=oi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pt,X.map.depthTexture.magFilter=Pt}else ae.isPointLight?(X.map=new br(s.x),X.map.depthTexture=new rr(s.x,Nn)):(X.map=new jt(s.x,s.y),X.map.depthTexture=new Qn(s.x,s.y,Nn)),X.map.depthTexture.name=ae.name+".shadowMap",X.map.depthTexture.format=oi,this.type===dr?(X.map.depthTexture.compareFunction=q?ql:Xl,X.map.depthTexture.minFilter=Ot,X.map.depthTexture.magFilter=Ot):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pt,X.map.depthTexture.magFilter=Pt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let O=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();ae.isPointLight!==!0&&X.updateMatrices(ae,w);let ie=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let W=0;W<O;W++){let Se=X.getCamera(W);if(ae.isPointLight){let $=X.camera,ce=X.matrix,se=ae.distance||$.far;se!==$.far&&($.far=se,$.updateProjectionMatrix()),Sr.setFromMatrixPosition(ae.matrixWorld),$.position.copy(Sr),lc.copy($.position),lc.add(kg[W]),$.up.copy(Hg[W]),$.lookAt(lc),$.updateMatrixWorld(),ce.makeTranslation(-Sr.x,-Sr.y,-Sr.z),ph.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ph,$.coordinateSystem,$.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,W),i.clear();else{W===0&&(i.setRenderTarget(X.map),i.clear());let $=X.getViewport(W);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),Y.viewport(a)}n=X.getFrustum(W),E(f,w,Se,ae,ie,this.type)}X.isPointLightShadow!==!0&&this.type===Us&&b(X,w),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(D,S,N)};function b(_,f){let w=e.update(x);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null?_.mapPass=new jt(s.x,s.y,{format:Xi,type:ln}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),u.uniforms.shadow_pass.value=_.map.depthTexture,u.uniforms.resolution.value.set(_.map.width,_.map.height),u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(f,null,w,u,x,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(f,null,w,p,x,null)}function R(_,f,w,D){let S=null,N=w.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(N!==void 0)S=N;else if(S=w.isPointLight===!0?c:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let Y=S.uuid,I=f.uuid,G=o[Y];G===void 0&&(G={},o[Y]=G);let k=G[I];k===void 0&&(k=S.clone(),G[I]=k,f.addEventListener("dispose",T)),S=k}if(S.visible=f.visible,S.wireframe=f.wireframe,D===Us?S.side=f.shadowSide!==null?f.shadowSide:f.side:S.side=f.shadowSide!==null?f.shadowSide:h[f.side],S.alphaMap=f.alphaMap,S.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,S.map=f.map,S.clipShadows=f.clipShadows,S.clippingPlanes=f.clippingPlanes,S.clipIntersection=f.clipIntersection,S.displacementMap=f.displacementMap,S.displacementScale=f.displacementScale,S.displacementBias=f.displacementBias,S.wireframeLinewidth=f.wireframeLinewidth,S.linewidth=f.linewidth,w.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Y=i.properties.get(S);Y.light=w}return S}function E(_,f,w,D,S,N){if(_.visible===!1)return;if(_.layers.test(S)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&N===Us)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,_.matrixWorld);let G=e.update(_),k=_.material;if(Array.isArray(k)){let ae=G.groups;for(let X=0,ne=ae.length;X<ne;X++){let q=ae[X],O=k[q.materialIndex];if(O&&O.visible){let ie=R(_,O,D,N);_.onBeforeShadow(i,_,f,w,G,ie,q),i.renderBufferDirect(w,null,G,ie,_,q),_.onAfterShadow(i,_,f,w,G,ie,q)}}}else if(k.visible){let ae=R(_,k,D,N);_.onBeforeShadow(i,_,f,w,G,ae,null),i.renderBufferDirect(w,null,G,ae,_,null),_.onAfterShadow(i,_,f,w,G,ae,null)}}let I=_.children;for(let G=0,k=I.length;G<k;G++)E(I[G],f,w,D,S,N)}function T(_){_.target.removeEventListener("dispose",T);for(let w in o){let D=o[w],S=_.target.uuid;S in D&&(D[S].dispose(),delete D[S])}}}function Gg(i,e){function t(){let L=!1,pe=new et,Me=null,Ce=new et(0,0,0,0);return{setMask:function(U){Me!==U&&!L&&(i.colorMask(U,U,U,U),Me=U)},setLocked:function(U){L=U},setClear:function(U,ee,C,P,K){K===!0&&(U*=P,ee*=P,C*=P),pe.set(U,ee,C,P),Ce.equals(pe)===!1&&(i.clearColor(U,ee,C,P),Ce.copy(pe))},reset:function(){L=!1,Me=null,Ce.set(-1,0,0,0)}}}function n(){let L=!1,pe=!1,Me=null,Ce=null,U=null;return{setReversed:function(ee){if(pe!==ee){let C=e.get("EXT_clip_control");ee?C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT):C.clipControlEXT(C.LOWER_LEFT_EXT,C.NEGATIVE_ONE_TO_ONE_EXT),pe=ee;let P=U;U=null,this.setClear(P)}},getReversed:function(){return pe},setTest:function(ee){ee?te(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(ee){Me!==ee&&!L&&(i.depthMask(ee),Me=ee)},setFunc:function(ee){if(pe&&(ee=Gu[ee]),Ce!==ee){switch(ee){case la:i.depthFunc(i.NEVER);break;case Es:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=ee}},setLocked:function(ee){L=ee},setClear:function(ee){U!==ee&&(U=ee,pe&&(ee=1-ee),i.clearDepth(ee))},reset:function(){L=!1,Me=null,Ce=null,U=null,pe=!1}}}function s(){let L=!1,pe=null,Me=null,Ce=null,U=null,ee=null,C=null,P=null,K=null;return{setTest:function(J){L||(J?te(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(J){pe!==J&&!L&&(i.stencilMask(J),pe=J)},setFunc:function(J,z,_e){(Me!==J||Ce!==z||U!==_e)&&(i.stencilFunc(J,z,_e),Me=J,Ce=z,U=_e)},setOp:function(J,z,_e){(ee!==J||C!==z||P!==_e)&&(i.stencilOp(J,z,_e),ee=J,C=z,P=_e)},setLocked:function(J){L=J},setClear:function(J){K!==J&&(i.clearStencil(J),K=J)},reset:function(){L=!1,pe=null,Me=null,Ce=null,U=null,ee=null,C=null,P=null,K=null}}}let r=new t,a=new n,l=new s,c={},o=new WeakMap,d={},h={},u={},p=new WeakMap,v=[],x=null,g=!1,m=null,b=null,R=null,E=null,T=null,_=null,f=null,w=new dt(0,0,0),D=0,S=!1,N=null,Y=null,I=null,G=null,k=null,ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(q)[1]),X=ne>=1):q.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),X=ne>=2);let O=null,ie={},W=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),$=new et().fromArray(W),ce=new et().fromArray(Se);function se(L,pe,Me,Ce){let U=new Uint8Array(4),ee=i.createTexture();i.bindTexture(L,ee),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let C=0;C<Me;C++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,U):i.texImage2D(pe+C,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,U);return ee}let de={};de[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),te(i.DEPTH_TEST),a.setFunc(Ts),tt(!1),st(bl),te(i.CULL_FACE),qe(Ai);function te(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function be(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function Fe(L,pe){return L===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pe&&u[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),u[i.DRAW_FRAMEBUFFER]=pe,u[i.READ_FRAMEBUFFER]=pe,!0):u[L]===pe?!1:(i.bindFramebuffer(L,pe),u[L]=pe,!0)}function ve(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),u[L]||null}function De(L,pe){let Me=v,Ce=!1;if(L){Me=p.get(pe),Me===void 0&&(Me=[],p.set(pe,Me));let U=L.textures;if(Me.length!==U.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,C=U.length;ee<C;ee++)Me[ee]=i.COLOR_ATTACHMENT0+ee;Me.length=U.length,Ce=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(Me)}function Ne(L){return x!==L?(i.useProgram(L),x=L,!0):!1}let ke={[Ri]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};ke[pu]=i.MIN,ke[mu]=i.MAX;let ze={[gu]:i.ZERO,[ei]:i.ONE,[vu]:i.SRC_COLOR,[Al]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[Ci]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[Tu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function qe(L,pe,Me,Ce,U,ee,C,P,K,J){if(L===Ai){g===!0&&(be(i.BLEND),g=!1);return}if(g===!1&&(te(i.BLEND),g=!0),L!==Gi){if(L!==m||J!==S){if((b!==Ri||T!==Ri)&&(i.blendEquation(i.FUNC_ADD),b=Ri,T=Ri),J)switch(L){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",L);break}else switch(L){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",L);break}R=null,E=null,_=null,f=null,w.set(0,0,0),D=0,m=L,S=J}return}U=U||pe,ee=ee||Me,C=C||Ce,(pe!==b||U!==T)&&(i.blendEquationSeparate(ke[pe],ke[U]),b=pe,T=U),(Me!==R||Ce!==E||ee!==_||C!==f)&&(i.blendFuncSeparate(ze[Me],ze[Ce],ze[ee],ze[C]),R=Me,E=Ce,_=ee,f=C),(P.equals(w)===!1||K!==D)&&(i.blendColor(P.r,P.g,P.b,K),w.copy(P),D=K),m=L,S=!1}function ct(L,pe){L.side===Qt?be(i.CULL_FACE):te(i.CULL_FACE);let Me=L.side===_n;pe&&(Me=!Me),tt(Me),L.blending===Os&&L.transparent===!1?qe(Ai):qe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Ce=L.stencilWrite;l.setTest(Ce),Ce&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),_t(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(L){N!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),N=L)}function st(L){L!==cu?(te(i.CULL_FACE),L!==Y&&(L===bl?i.cullFace(i.BACK):L===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),Y=L}function it(L){L!==I&&(X&&i.lineWidth(L),I=L)}function _t(L,pe,Me){L?(te(i.POLYGON_OFFSET_FILL),(G!==pe||k!==Me)&&(G=pe,k=Me,a.getReversed()&&(pe=-pe,Me=-Me),i.polygonOffset(pe,Me))):be(i.POLYGON_OFFSET_FILL)}function St(L){L?te(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function wt(L){L===void 0&&(L=i.TEXTURE0+ae-1),O!==L&&(i.activeTexture(L),O=L)}function B(L,pe,Me){Me===void 0&&(O===null?Me=i.TEXTURE0+ae-1:Me=O);let Ce=ie[Me];Ce===void 0&&(Ce={type:void 0,texture:void 0},ie[Me]=Ce),(Ce.type!==L||Ce.texture!==pe)&&(O!==Me&&(i.activeTexture(Me),O=Me),i.bindTexture(L,pe||de[L]),Ce.type=L,Ce.texture=pe)}function kt(){let L=ie[O];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function fe(){try{i.texSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function Ze(){try{i.compressedTexSubImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function $e(){try{i.compressedTexSubImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function A(){try{i.texStorage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function Z(){try{i.texImage2D(...arguments)}catch(L){lt("WebGLState:",L)}}function ye(){try{i.texImage3D(...arguments)}catch(L){lt("WebGLState:",L)}}function oe(L){return h[L]!==void 0?h[L]:i.getParameter(L)}function Pe(L,pe){h[L]!==pe&&(i.pixelStorei(L,pe),h[L]=pe)}function Ie(L){$.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function ge(L){ce.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),ce.copy(L))}function me(L,pe){let Me=o.get(pe);Me===void 0&&(Me=new WeakMap,o.set(pe,Me));let Ce=Me.get(L);Ce===void 0&&(Ce=i.getUniformBlockIndex(pe,L.name),i.uniformBlockBinding(pe,Ce,Ce),Me.set(L,Ce))}function Te(L,pe,Me){let U=o.get(pe).get(L);c[U]!==Me&&(i.bindBufferBase(i.UNIFORM_BUFFER,U,Me),c[U]=Me)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},O=null,ie={},u={},c={},p=new WeakMap,v=[],x=null,g=!1,m=null,b=null,R=null,E=null,T=null,_=null,f=null,w=new dt(0,0,0),D=0,S=!1,N=null,Y=null,I=null,G=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:te,disable:be,bindFramebuffer:Fe,getBoundFramebuffer:ve,drawBuffers:De,useProgram:Ne,setBlending:qe,setMaterial:ct,setFlipSided:tt,setCullFace:st,setLineWidth:it,setPolygonOffset:_t,setScissorTest:St,activeTexture:wt,bindTexture:B,unbindTexture:kt,compressedTexImage2D:gt,compressedTexImage3D:yt,texImage2D:Z,texImage3D:ye,pixelStorei:Pe,getParameter:oe,updateUBOMapping:me,uniformBlockBinding:Te,texStorage2D:A,texStorage3D:y,texSubImage2D:fe,texSubImage3D:Nt,compressedTexSubImage2D:Ze,compressedTexSubImage3D:$e,scissor:Ie,viewport:ge,reset:Oe}}function Wg(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new Je,d=new WeakMap,h=new Set,u,p=new WeakMap,v=new Set,x=new FinalizationRegistry(A=>v.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):Rs("canvas")}function b(A,y,Z){let ye=1,oe=$e(A);if((oe.width>Z||oe.height>Z)&&(ye=Z/Math.max(oe.width,oe.height)),ye<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Pe=Math.floor(ye*oe.width),Ie=Math.floor(ye*oe.height);u===void 0&&(u=m(Pe,Ie));let ge=y?m(Pe,Ie):u;return ge.width=Pe,ge.height=Ie,ge.getContext("2d").drawImage(A,0,0,Pe,Ie),at("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+Pe+"x"+Ie+")."),ge}else return"data"in A&&at("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),A;return A}function R(A){return A.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function E(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,y,Z,ye,oe,Pe=!1){if(A!==null){if(i[A]!==void 0)return i[A];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Ie;ye&&(Ie=e.get("EXT_texture_norm16"),Ie||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ge=y;if(y===i.RED&&(Z===i.FLOAT&&(ge=i.R32F),Z===i.HALF_FLOAT&&(ge=i.R16F),Z===i.UNSIGNED_BYTE&&(ge=i.R8),Z===i.UNSIGNED_SHORT&&Ie&&(ge=Ie.R16_EXT),Z===i.SHORT&&Ie&&(ge=Ie.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ge=i.R8UI),Z===i.UNSIGNED_SHORT&&(ge=i.R16UI),Z===i.UNSIGNED_INT&&(ge=i.R32UI),Z===i.BYTE&&(ge=i.R8I),Z===i.SHORT&&(ge=i.R16I),Z===i.INT&&(ge=i.R32I)),y===i.RG&&(Z===i.FLOAT&&(ge=i.RG32F),Z===i.HALF_FLOAT&&(ge=i.RG16F),Z===i.UNSIGNED_BYTE&&(ge=i.RG8),Z===i.UNSIGNED_SHORT&&Ie&&(ge=Ie.RG16_EXT),Z===i.SHORT&&Ie&&(ge=Ie.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ge=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ge=i.RG16UI),Z===i.UNSIGNED_INT&&(ge=i.RG32UI),Z===i.BYTE&&(ge=i.RG8I),Z===i.SHORT&&(ge=i.RG16I),Z===i.INT&&(ge=i.RG32I)),y===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),Z===i.UNSIGNED_INT&&(ge=i.RGB32UI),Z===i.BYTE&&(ge=i.RGB8I),Z===i.SHORT&&(ge=i.RGB16I),Z===i.INT&&(ge=i.RGB32I)),y===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ge=i.RGBA32UI),Z===i.BYTE&&(ge=i.RGBA8I),Z===i.SHORT&&(ge=i.RGBA16I),Z===i.INT&&(ge=i.RGBA32I)),y===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ie&&(ge=Ie.RGB16_EXT),Z===i.SHORT&&Ie&&(ge=Ie.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ge=i.R11F_G11F_B10F)),y===i.RGBA){let me=Pe?Js:Mt.getTransfer(oe);Z===i.FLOAT&&(ge=i.RGBA32F),Z===i.HALF_FLOAT&&(ge=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ge=me===Dt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ie&&(ge=Ie.RGBA16_EXT),Z===i.SHORT&&Ie&&(ge=Ie.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function f(A,y){let Z;return A?y===null||y===Nn||y===rs?Z=i.DEPTH24_STENCIL8:y===wn?Z=i.DEPTH32F_STENCIL8:y===Bs&&(Z=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Nn||y===rs?Z=i.DEPTH_COMPONENT24:y===wn?Z=i.DEPTH_COMPONENT32F:y===Bs&&(Z=i.DEPTH_COMPONENT16),Z}function w(A,y){return R(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pt&&A.minFilter!==Ot?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function D(A){let y=new WeakRef(A);n.get(A).__ref=y,v.add(y),x.register(A,y,y)}function S(A){let y=n.get(A).__ref;y!==void 0&&(v.delete(y),x.unregister(y))}function N(A){I(A.target)}function Y(A){G(A.target)}function I(A){A.removeEventListener("dispose",N),S(A),ae(A),A.isVideoTexture&&d.delete(A),A.isHTMLTexture&&h.delete(A)}function G(A){A.removeEventListener("dispose",Y),S(A),ne(A)}function k(){for(let A of v){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?G(y):I(y))}v.clear(),h.clear()}function ae(A){let y=n.get(A);if(y.__webglInit===void 0)return;let Z=A.source,ye=p.get(Z);if(ye){let oe=ye[y.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&X(A),Object.keys(ye).length===0&&p.delete(Z)}n.remove(A)}function X(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let Z=A.source,ye=p.get(Z);delete ye[y.__cacheKey],a.memory.textures--}function ne(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Z=A.depthTexture;if(Z&&Z.renderTarget===A&&I(Z),A.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(y.__webglFramebuffer[oe]))for(let Pe=0;Pe<y.__webglFramebuffer[oe].length;Pe++)i.deleteFramebuffer(y.__webglFramebuffer[oe][Pe]);else i.deleteFramebuffer(y.__webglFramebuffer[oe]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[oe])}else{if(Array.isArray(y.__webglFramebuffer))for(let oe=0;oe<y.__webglFramebuffer.length;oe++)i.deleteFramebuffer(y.__webglFramebuffer[oe]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let oe=0;oe<y.__webglColorRenderbuffer.length;oe++)y.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[oe]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ye=A.textures;for(let oe=0,Pe=ye.length;oe<Pe;oe++){let Ie=n.get(ye[oe]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(ye[oe])}n.remove(A)}let q=0;function O(){q=0}function ie(){return q}function W(A){q=A}function Se(){let A=q;return A>=s.maxTextures&&at("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,A}function $(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function ce(A,y){let Z=n.get(A);if(A.isVideoTexture&&Nt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&Z.__version!==A.version){let ye=A.image;if(ye===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{qe(Z,A,y);return}}else A.isExternalTexture&&(Z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+y)}function se(A,y){let Z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Z.__version!==A.version){qe(Z,A,y);return}else A.isExternalTexture&&(Z.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+y)}function de(A,y){let Z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&Z.__version!==A.version){qe(Z,A,y);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+y)}function te(A,y){let Z=n.get(A);if(A.version>0&&Z.__version!==A.version){ct(Z,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+y)}let be={[As]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},Fe={[Pt]:i.NEAREST,[za]:i.NEAREST_MIPMAP_NEAREST,[Ol]:i.NEAREST_MIPMAP_LINEAR,[Ot]:i.LINEAR,[Pu]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},ve={[Nu]:i.NEVER,[Yl]:i.ALWAYS,[Fu]:i.LESS,[Xl]:i.LEQUAL,[Uu]:i.EQUAL,[ql]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function De(A,y){let Z=y.magFilter,ye=y.minFilter;if(y.type===wn&&y.format!==oi&&y.format!==ui&&e.has("OES_texture_float_linear")===!1&&((Z!==Pt||ye!==Pt&&ye!==za)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Pt,ye=ye!==Pt&&ye!==Ot&&y.mipmaps.length>0?za:Pt),i.texParameteri(A,i.TEXTURE_WRAP_S,be[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,be[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,be[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Fe[Z]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Fe[ye]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ve[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Pt||y.minFilter!==Ol&&y.minFilter!==Dn||y.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ne(A,y){let Z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",N),D(y));let ye=y.source,oe=p.get(ye);oe===void 0&&(oe={},p.set(ye,oe));let Pe=$(y);if(Pe!==A.__cacheKey){oe[Pe]===void 0&&(oe[Pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),oe[Pe].usedTimes++;let Ie=oe[A.__cacheKey];Ie!==void 0&&(oe[A.__cacheKey].usedTimes--,Ie.usedTimes===0&&X(y)),A.__cacheKey=Pe,A.__webglTexture=oe[Pe].texture}return Z}function ke(A,y,Z){return Math.floor(Math.floor(A/Z)/y)}function ze(A,y,Z,ye){let Pe=A.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Z,ye,y.data);else{Pe.sort((Oe,L)=>Oe.start-L.start);let Ie=0;for(let Oe=1;Oe<Pe.length;Oe++){let L=Pe[Ie],pe=Pe[Oe],Me=L.start+L.count,Ce=ke(pe.start,y.width,4),U=ke(L.start,y.width,4);pe.start<=Me+1&&Ce===U&&ke(pe.start+pe.count-1,y.width,4)===Ce?L.count=Math.max(L.count,pe.start+pe.count-L.start):(++Ie,Pe[Ie]=pe)}Pe.length=Ie+1;let ge=t.getParameter(i.UNPACK_ROW_LENGTH),me=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Oe=0,L=Pe.length;Oe<L;Oe++){let pe=Pe[Oe],Me=Math.floor(pe.start/4),Ce=Math.ceil(pe.count/4),U=Me%y.width,ee=Math.floor(Me/y.width),C=Ce,P=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,U),t.pixelStorei(i.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(i.TEXTURE_2D,0,U,ee,C,P,Z,ye,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ge),t.pixelStorei(i.UNPACK_SKIP_PIXELS,me),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function qe(A,y,Z){let ye=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ye=i.TEXTURE_3D);let oe=Ne(A,y),Pe=y.source;t.bindTexture(ye,A.__webglTexture,i.TEXTURE0+Z);let Ie=n.get(Pe);if(Pe.version!==Ie.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let P=Mt.getPrimaries(Mt.workingColorSpace),K=y.colorSpace===sn?null:Mt.getPrimaries(y.colorSpace),J=y.colorSpace===sn||P===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let me=b(y.image,!1,s.maxTextureSize);me=Ze(y,me);let Te=r.convert(y.format,y.colorSpace),Oe=r.convert(y.type),L=_(y.internalFormat,Te,Oe,y.normalized,y.colorSpace,y.isVideoTexture);De(ye,y);let pe,Me=y.mipmaps,Ce=y.isVideoTexture!==!0,U=Ie.__version===void 0||oe===!0,ee=Pe.dataReady,C=w(y,me);if(y.isDepthTexture)L=f(y.format===ui,y.type),U&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,L,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,L,me.width,me.height,0,Te,Oe,null));else if(y.isDataTexture)if(Me.length>0){Ce&&U&&t.texStorage2D(i.TEXTURE_2D,C,L,Me[0].width,Me[0].height);for(let P=0,K=Me.length;P<K;P++)pe=Me[P],Ce?ee&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,pe.width,pe.height,Te,Oe,pe.data):t.texImage2D(i.TEXTURE_2D,P,L,pe.width,pe.height,0,Te,Oe,pe.data);y.generateMipmaps=!1}else Ce?(U&&t.texStorage2D(i.TEXTURE_2D,C,L,me.width,me.height),ee&&ze(y,me,Te,Oe)):t.texImage2D(i.TEXTURE_2D,0,L,me.width,me.height,0,Te,Oe,me.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ce&&U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,C,L,Me[0].width,Me[0].height,me.depth);for(let P=0,K=Me.length;P<K;P++)if(pe=Me[P],y.format!==cn)if(Te!==null)if(Ce){if(ee)if(y.layerUpdates.size>0){let J=tc(pe.width,pe.height,y.format,y.type);for(let z of y.layerUpdates){let _e=pe.data.subarray(z*J/pe.data.BYTES_PER_ELEMENT,(z+1)*J/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,z,pe.width,pe.height,1,Te,_e)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,pe.width,pe.height,me.depth,Te,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,P,L,pe.width,pe.height,me.depth,0,pe.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?ee&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,P,0,0,0,pe.width,pe.height,me.depth,Te,Oe,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,P,L,pe.width,pe.height,me.depth,0,Te,Oe,pe.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ce&&U&&t.texStorage2D(i.TEXTURE_2D,C,L,Me[0].width,Me[0].height);for(let P=0,K=Me.length;P<K;P++)pe=Me[P],y.format!==cn?Te!==null?Ce?ee&&t.compressedTexSubImage2D(i.TEXTURE_2D,P,0,0,pe.width,pe.height,Te,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,P,L,pe.width,pe.height,0,pe.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?ee&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,pe.width,pe.height,Te,Oe,pe.data):t.texImage2D(i.TEXTURE_2D,P,L,pe.width,pe.height,0,Te,Oe,pe.data)}else if(y.isDataArrayTexture)if(Ce){if(U&&t.texStorage3D(i.TEXTURE_2D_ARRAY,C,L,me.width,me.height,me.depth),ee)if(y.layerUpdates.size>0){let P=tc(me.width,me.height,y.format,y.type);for(let K of y.layerUpdates){let J=me.data.subarray(K*P/me.data.BYTES_PER_ELEMENT,(K+1)*P/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,me.width,me.height,1,Te,Oe,J)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Te,Oe,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,me.width,me.height,me.depth,0,Te,Oe,me.data);else if(y.isData3DTexture)Ce?(U&&t.texStorage3D(i.TEXTURE_3D,C,L,me.width,me.height,me.depth),ee&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Te,Oe,me.data)):t.texImage3D(i.TEXTURE_3D,0,L,me.width,me.height,me.depth,0,Te,Oe,me.data);else if(y.isFramebufferTexture){if(U)if(Ce)t.texStorage2D(i.TEXTURE_2D,C,L,me.width,me.height);else{let P=me.width,K=me.height;for(let J=0;J<C;J++)t.texImage2D(i.TEXTURE_2D,J,L,P,K,0,Te,Oe,null),P>>=1,K>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let P=i.canvas;if(P.getAttribute("content")!=="drawable"&&P.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==P){P.appendChild(me),h.add(y),P.onpaint=_e=>{let Ae=_e.changedElements;for(let j of h)Ae.includes(j.image)&&(j.needsUpdate=!0)},P.requestPaint();return}let K;try{K=P.getElementImageDefaultSize(me)}catch(_e){if(_e.name!=="InvalidStateError")throw _e;P.requestPaint();return}let J=Math.ceil(K.width),z=Math.ceil(K.height);if(J===0||z===0)return;(U||A.__width!==J||A.__height!==z)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,J,z,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=J,A.__height=z),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,me,{width:J,height:z}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(Ce&&U){let P=$e(Me[0]);t.texStorage2D(i.TEXTURE_2D,C,L,P.width,P.height)}for(let P=0,K=Me.length;P<K;P++)pe=Me[P],Ce?ee&&t.texSubImage2D(i.TEXTURE_2D,P,0,0,Te,Oe,pe):t.texImage2D(i.TEXTURE_2D,P,L,Te,Oe,pe);y.generateMipmaps=!1}else if(Ce){if(U){let P=$e(me);t.texStorage2D(i.TEXTURE_2D,C,L,P.width,P.height)}ee&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Oe,me)}else t.texImage2D(i.TEXTURE_2D,0,L,Te,Oe,me);R(y)&&y.mipmapsAutoUpdate===!0&&E(ye),Ie.__version=Pe.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function ct(A,y,Z){if(y.image.length!==6)return;let ye=Ne(A,y),oe=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+Z);let Pe=n.get(oe);if(oe.version!==Pe.__version||ye===!0){t.activeTexture(i.TEXTURE0+Z);let Ie=Mt.getPrimaries(Mt.workingColorSpace),ge=y.colorSpace===sn?null:Mt.getPrimaries(y.colorSpace),me=y.colorSpace===sn||Ie===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let Te=y.isCompressedTexture||y.image[0].isCompressedTexture,Oe=y.image[0]&&y.image[0].isDataTexture,L=[];for(let z=0;z<6;z++)!Te&&!Oe?L[z]=b(y.image[z],!0,s.maxCubemapSize):L[z]=Oe?y.image[z].image:y.image[z],L[z]=Ze(y,L[z]);let pe=L[0],Me=r.convert(y.format,y.colorSpace),Ce=r.convert(y.type),U=_(y.internalFormat,Me,Ce,y.normalized,y.colorSpace),ee=y.isVideoTexture!==!0,C=Pe.__version===void 0||ye===!0,P=oe.dataReady,K=w(y,pe);De(i.TEXTURE_CUBE_MAP,y);let J;if(y.isDepthTexture){if(U=f(y.format===ui,y.type),C)if(ee)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,U,pe.width,pe.height);else for(let z=0;z<6;z++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,U,pe.width,pe.height,0,Me,Ce,null)}else if(Te){ee&&C&&t.texStorage2D(i.TEXTURE_CUBE_MAP,K,U,pe.width,pe.height);for(let z=0;z<6;z++){J=L[z].mipmaps;for(let _e=0;_e<J.length;_e++){let Ae=J[_e];y.format!==cn?Me!==null?ee?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e,0,0,Ae.width,Ae.height,Me,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e,U,Ae.width,Ae.height,0,Ae.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e,0,0,Ae.width,Ae.height,Me,Ce,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e,U,Ae.width,Ae.height,0,Me,Ce,Ae.data)}}}else{if(J=y.mipmaps,ee&&C){J.length>0&&K++;let z=$e(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,K,U,z.width,z.height)}for(let z=0;z<6;z++)if(Oe){ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,L[z].width,L[z].height,Me,Ce,L[z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,U,L[z].width,L[z].height,0,Me,Ce,L[z].data);for(let _e=0;_e<J.length;_e++){let j=J[_e].image[z].image;ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e+1,0,0,j.width,j.height,Me,Ce,j.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e+1,U,j.width,j.height,0,Me,Ce,j.data)}}else{ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,Me,Ce,L[z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,U,Me,Ce,L[z]);for(let _e=0;_e<J.length;_e++){let Ae=J[_e];ee?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e+1,0,0,Me,Ce,Ae.image[z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e+1,U,Me,Ce,Ae.image[z])}}}R(y)&&y.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),Pe.__version=oe.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function tt(A,y,Z,ye,oe,Pe){let Ie=r.convert(Z.format,Z.colorSpace),ge=r.convert(Z.type),me=_(Z.internalFormat,Ie,ge,Z.normalized,Z.colorSpace),Te=n.get(y),Oe=n.get(Z);if(Oe.__renderTarget=y,!Te.__hasExternalTextures){let L=Math.max(1,y.width>>Pe),pe=Math.max(1,y.height>>Pe);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,Pe,me,L,pe,y.depth,0,Ie,ge,null):t.texImage2D(oe,Pe,me,L,pe,0,Ie,ge,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),fe(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,oe,Oe.__webglTexture,0,yt(y)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,oe,Oe.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function st(A,y,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let ye=y.depthTexture,oe=ye&&ye.isDepthTexture?ye.type:null,Pe=f(y.stencilBuffer,oe),Ie=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(y),Pe,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(y),Pe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,A)}else{let ye=y.textures;for(let oe=0;oe<ye.length;oe++){let Pe=ye[oe],Ie=r.convert(Pe.format,Pe.colorSpace),ge=r.convert(Pe.type),me=_(Pe.internalFormat,Ie,ge,Pe.normalized,Pe.colorSpace);fe(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(y),me,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(y),me,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,me,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function it(A,y,Z){let ye=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(y.depthTexture);oe.__renderTarget=y;let Pe=ye?y.depthTexture.image[0]:y.depthTexture.image;(!oe.__webglTexture||Pe.width!==y.width||Pe.height!==y.height)&&(Pe.width=y.width,Pe.height=y.height,y.depthTexture.needsUpdate=!0),ye?te(y.depthTexture,0):ce(y.depthTexture,0);let Ie=oe.__webglTexture,ge=yt(y),me=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Te=y.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===oi)fe(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,me,Ie,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Te,me,Ie,0);else if(y.depthTexture.format===ui)fe(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,me,Ie,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,Te,me,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _t(A){let y=n.get(A),Z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let ye=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ye){let oe=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ye.removeEventListener("dispose",oe)};ye.addEventListener("dispose",oe),y.__depthDisposeCallback=oe}y.__boundDepthTexture=ye}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(Z)for(let ye=0;ye<6;ye++)it(y.__webglFramebuffer[ye],A,ye);else A.texture.mipmaps.length>0?it(y.__webglFramebuffer[0],A,0):it(y.__webglFramebuffer,A,0);else if(Z){y.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ye]),y.__webglDepthbuffer[ye]===void 0)y.__webglDepthbuffer[ye]=i.createRenderbuffer(),st(y.__webglDepthbuffer[ye],A,!1);else{let oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=y.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Pe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),st(y.__webglDepthbuffer,A,!1);else{let oe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(A,y,Z){let ye=n.get(A);y!==void 0&&tt(ye.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&_t(A)}function wt(A){let y=A.texture,Z=n.get(A),ye=n.get(y);A.addEventListener("dispose",Y),D(A);let oe=A.textures,Pe=A.isWebGLCubeRenderTarget===!0,Ie=oe.length>1;if(Ie||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=y.version,a.memory.textures++),Pe){Z.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(y.mipmaps.length>0){Z.__webglFramebuffer[ge]=[];for(let me=0;me<y.mipmaps.length;me++)Z.__webglFramebuffer[ge][me]=i.createFramebuffer()}else Z.__webglFramebuffer[ge]=i.createFramebuffer()}else{if(y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ge=0;ge<y.mipmaps.length;ge++)Z.__webglFramebuffer[ge]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ge=0,me=oe.length;ge<me;ge++){let Te=n.get(oe[ge]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&fe(A)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ge=0;ge<oe.length;ge++){let me=oe[ge];Z.__webglColorRenderbuffer[ge]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ge]);let Te=r.convert(me.format,me.colorSpace),Oe=r.convert(me.type),L=_(me.internalFormat,Te,Oe,me.normalized,me.colorSpace,A.isXRRenderTarget===!0),pe=yt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,L,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ge])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),st(Z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),De(i.TEXTURE_CUBE_MAP,y);for(let ge=0;ge<6;ge++)if(y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)tt(Z.__webglFramebuffer[ge][me],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,me);else tt(Z.__webglFramebuffer[ge],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);R(y)?E(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ge=0,me=oe.length;ge<me;ge++){let Te=oe[ge],Oe=n.get(Te),L=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(L=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Oe.__webglTexture),De(L,Te),tt(Z.__webglFramebuffer,A,Te,i.COLOR_ATTACHMENT0+ge,L,0),R(Te)&&E(L)}t.unbindTexture()}else{let ge=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ge=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ge,ye.__webglTexture),De(ge,y),y.mipmaps.length>0)for(let me=0;me<y.mipmaps.length;me++)tt(Z.__webglFramebuffer[me],A,y,i.COLOR_ATTACHMENT0,ge,me);else tt(Z.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,ge,0);R(y)?E(ge):y.mipmaps.length>0&&i.texParameteri(ge,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&_t(A)}function B(A){let y=A.textures;for(let Z=0,ye=y.length;Z<ye;Z++){let oe=y[Z];if(R(oe)&&oe.mipmapsAutoUpdate===!0){let Pe=T(A),Ie=n.get(oe).__webglTexture;t.bindTexture(Pe,Ie),E(Pe),t.unbindTexture()}}}let kt=[];function gt(A){if(A.samples>0){if(fe(A)===!1){let y=A.textures,Z=A.width,ye=A.height,oe=i.COLOR_BUFFER_BIT,Pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(A),ge=y.length>1;if(ge)for(let Te=0;Te<y.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Te=0;Te<y.length;Te++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ge){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let Oe=n.get(y[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,Z,ye,0,0,Z,ye,oe,i.NEAREST),c===!0&&(kt.length=0,kt.push(i.COLOR_ATTACHMENT0+Te),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&kt.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,kt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ge)for(let Te=0;Te<y.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Te]);let Oe=n.get(y[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function yt(A){return Math.min(s.maxSamples,A.samples)}function fe(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Nt(A){let y=a.render.frame;d.get(A)!==y&&(d.set(A,y),A.update())}function Ze(A,y){let Z=A.colorSpace,ye=A.format,oe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||Z!==Qi&&Z!==sn&&(Mt.getTransfer(Z)===Dt?(ye!==cn||oe!==yn)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",Z)),y}function $e(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(o.width=A.naturalWidth||A.width,o.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(o.width=A.displayWidth,o.height=A.displayHeight):(o.width=A.width,o.height=A.height),o}this.allocateTextureUnit=Se,this.resetTextureUnits=O,this.getTextureUnits=ie,this.setTextureUnits=W,this.setTexture2D=ce,this.setTexture2DArray=se,this.setTexture3D=de,this.setTextureCube=te,this.rebindTextures=St,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=fe,this.dispose=k}function Xg(i,e){function t(n,s=sn){let r,a=Mt.getTransfer(s);if(n===yn)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===zl)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===Nn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Gl)return i.RGB;if(n===cn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===zs)return i.RED;if(n===Ga)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===mr||n===gr||n===vr||n===xr)if(a===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===qa||n===Ya||n===Za||n===Ka)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===ja||n===Qa||n===eo||n===_r||n===to)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return a===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qa)return r.COMPRESSED_R11_EAC;if(n===eo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_r)return r.COMPRESSED_RG11_EAC;if(n===to)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ho)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vo||n===xo||n===_o)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===vo)return a===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yo||n===Mo||n===yr||n===So)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Et({vertexShader:qg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vc=class extends li{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,d=null,h=null,u=null,p=null,v=null,x=typeof XRWebGLBinding<"u",g=new gc,m={},b=t.getContextAttributes(),R=null,E=null,T=[],_=[],f=new Je,w=null,D=null,S=new nn;S.viewport=new et;let N=new nn;N.viewport=new et;let Y=[S,N],I=new Oa,G=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ce=T[$];return ce===void 0&&(ce=new Ls,T[$]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function($){let ce=T[$];return ce===void 0&&(ce=new Ls,T[$]=ce),ce.getGripSpace()},this.getHand=function($){let ce=T[$];return ce===void 0&&(ce=new Ls,T[$]=ce),ce.getHandSpace()};function ae($){let ce=_.indexOf($.inputSource);if(ce===-1)return;let se=T[ce];se!==void 0&&(se.update($.inputSource,$.frame,o||a),se.dispatchEvent({type:$.type,data:$.inputSource}))}function X(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let $=0;$<T.length;$++){let ce=_[$];ce!==null&&(_[$]=null,T[$].disconnect(ce))}G=null,k=null,g.reset();for(let $ in m)delete m[$];if(e.setRenderTarget(R),p=null,u=null,h=null,s=null,E=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(f.width,f.height,!1),D!==null){let $=D.camera;$.fov=D.fov,$.zoom=D.zoom,$.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){l=$,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function($){o=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(f),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,de=null,te=null;b.depth&&(te=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?ui:oi,de=b.stencil?rs:Nn);let be={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new jt(u.textureWidth,u.textureHeight,{format:cn,type:yn,depthTexture:new Qn(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new jt(p.framebufferWidth,p.framebufferHeight,{format:cn,type:yn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ne($){for(let ce=0;ce<$.removed.length;ce++){let se=$.removed[ce],de=_.indexOf(se);de>=0&&(_[de]=null,T[de].disconnect(se))}for(let ce=0;ce<$.added.length;ce++){let se=$.added[ce],de=_.indexOf(se);if(de===-1){for(let be=0;be<T.length;be++)if(be>=_.length){_.push(se),de=be;break}else if(_[be]===null){_[be]=se,de=be;break}if(de===-1)break}let te=T[de];te&&te.connect(se)}}function q($,ce){ce===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ce.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let ce=$.near,se=$.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(se=g.depthFar)),I.near=N.near=S.near=ce,I.far=N.far=S.far=se,(G!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),G=I.near,k=I.far),I.layers.mask=$.layers.mask|6,S.layers.mask=I.layers.mask&-5,N.layers.mask=I.layers.mask&-3;let de=$.parent,te=I.cameras;q(I,de);for(let be=0;be<te.length;be++)q(te[be],de);I.projectionMatrix.copy(S.projectionMatrix),I.projectionMatrixInverse.copy(S.projectionMatrixInverse),D===null&&$.isPerspectiveCamera&&(D={camera:$,fov:$.fov,zoom:$.zoom}),O($,I,de)};function O($,ce,se){se===null?$.matrix.copy(ce.matrixWorld):($.matrix.copy(se.matrixWorld),$.matrix.invert(),$.matrix.multiply(ce.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ce.projectionMatrix),$.projectionMatrixInverse.copy(ce.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ga*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function($){return m[$]};let ie=null;function W($,ce){if(d=ce.getViewerPose(o||a),v=ce,d!==null){let se=d.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let de=!1;se.length!==I.cameras.length&&(I.cameras.length=0,de=!0);for(let ve=0;ve<se.length;ve++){let De=se[ve],Ne=null;if(p!==null)Ne=p.getViewport(De);else{let ze=h.getViewSubImage(u,De);Ne=ze.viewport,ve===0&&(e.setRenderTargetTextures(E,ze.colorTexture,ze.depthStencilTexture),e.setRenderTarget(E))}let ke=Y[ve];ke===void 0&&(ke=new nn,ke.layers.enable(ve),ke.viewport=new et,Y[ve]=ke),ke.matrix.fromArray(De.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(De.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ve===0&&(I.matrix.copy(ke.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),de===!0&&I.cameras.push(ke)}let te=s.enabledFeatures;if(te&&te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let ve=h.getDepthInformation(se[0]);ve&&ve.isValid&&ve.texture&&g.init(ve,s.renderState)}if(te&&te.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let ve=0;ve<se.length;ve++){let De=se[ve].camera;if(De){let Ne=m[De];Ne||(Ne=new ar,m[De]=Ne);let ke=h.getCameraImage(De);Ne.sourceTexture=ke}}}}for(let se=0;se<T.length;se++){let de=_[se],te=T[se];de!==null&&te!==void 0&&te.update(de,ce,o||a)}ie&&ie($,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),v=null}let Se=new mh;Se.setAnimationLoop(W),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}},Zg=new xt,Eh=new ot;Eh.set(-1,0,0,0,1,0,0,0,1);function Kg(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,jl(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,R,E){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),h(g,m)):m.isMeshPhongMaterial?(r(g,m),d(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,E)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?c(g,m,b,R):m.isSpriteMaterial?o(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===_n&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===_n&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m),R=b.envMap,E=b.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Eh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,b,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function d(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function h(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===_n&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $g(i,e,t,n){let s={},r={};function a(b,R){let E=R.program;n.uniformBlockBinding(b,E,s[b.id])}function l(b,R){let E=s[b.id];E===void 0&&(v(b),E=c(b),s[b.id]=E,b.addEventListener("dispose",g));let T=R.program;n.updateUBOMapping(b,T);let _=e.render.frame;r[b.id]!==_&&(o(b),r[b.id]=_)}function c(b){let R=i.createBuffer(),E=b.__size,T=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,E,T),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function o(b){let R=s[b.id],E=b.uniforms,T=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let _=0,f=E.length;_<f;_++){let w=E[_];if(Array.isArray(w))for(let D=0,S=w.length;D<S;D++)d(w[D],_,D,T);else d(w,_,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,R,E,T){if(u(b,R,E,T)===!0){let _=b.__offset,f=b.value;if(Array.isArray(f)){let w=0;for(let D=0;D<f.length;D++){let S=f[D],N=x(S,!0);h(S,b.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,b.__data)}}function h(b,R,E){typeof b=="number"||typeof b=="boolean"?R[E]=b:b.isMatrix3?(R[E]=b.elements[0],R[E+1]=b.elements[1],R[E+2]=b.elements[2],R[E+3]=0,R[E+4]=b.elements[3],R[E+5]=b.elements[4],R[E+6]=b.elements[5],R[E+7]=0,R[E+8]=b.elements[6],R[E+9]=b.elements[7],R[E+10]=b.elements[8],R[E+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-E),E):b.toArray(R,E)}function u(b,R,E,T){let _=b.value,f=R+"_"+E;if(Array.isArray(_)){T[f]===void 0&&(T[f]=[]);let w=T[f],D=!1;for(let S=0;S<_.length;S++)p(_[S],w,S)===!0&&(D=!0);return D}return p(_,T,f)}function p(b,R,E){if(R[E]===void 0)return typeof b=="number"||typeof b=="boolean"?R[E]=b:ArrayBuffer.isView(b)?R[E]=b.slice():R[E]=b.clone(),!0;{let T=R[E];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return R[E]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(T.equals(b)===!1)return T.copy(b),!0}}return!1}function v(b){let R=b.uniforms,E=0,T=16;for(let f=0,w=R.length;f<w;f++){let D=Array.isArray(R[f])?R[f]:[R[f]];for(let S=0,N=D.length;S<N;S++){let Y=D[S],I=Array.isArray(Y.value)?Y.value:[Y.value],G=Array.isArray(R[f])||Array.isArray(Y.value),k=E;for(let X=0,ne=I.length;X<ne;X++){let q=I[X],O=x(q,G),ie=E%T,W=ie%O.boundary,Se=ie+W;E+=W,Se!==0&&T-Se<O.storage&&(E+=T-Se),X===0&&(k=E),E+=O.storage}let ae=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ae((E-k)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=k}}let _=E%T;return _>0&&(E+=T-_),b.__size=E,b.__cache={},this}function x(b,R){let E={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(E.boundary=4,E.storage=4):b.isVector2?(E.boundary=8,E.storage=8):b.isVector3||b.isColor?(E.boundary=16,E.storage=12):b.isVector4?(E.boundary=16,E.storage=16):b.isMatrix3?(E.boundary=16,E.storage=48):b.isMatrix4?(E.boundary=16,E.storage=64):b.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(E.boundary=16,E.storage=b.byteLength):at("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(b){let R=b.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:m}}var Jg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function jg(){return di===null&&(di=new bi(Jg,16,16,Xi,ln),di.name="DFG_LUT",di.minFilter=Ot,di.magFilter=Ot,di.wrapS=zn,di.wrapT=zn,di.generateMipmaps=!1,di.needsUpdate=!0),di}var Co=class{constructor(e={}){let{canvas:t=ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=yn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let x=p,g=new Set([Xa,Wa,Ga]),m=new Set([yn,Nn,Bs,rs,Ha,Va]),b=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,_=null,f=[],w=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,N=!1,Y=null,I=null,G=null,k=null;this._outputColorSpace=Pn;let ae=0,X=0,ne=null,q=-1,O=null,ie=new et,W=new et,Se=null,$=new dt(0),ce=0,se=t.width,de=t.height,te=1,be=null,Fe=null,ve=new et(0,0,se,de),De=new et(0,0,se,de),Ne=!1,ke=new ns,ze=new ya,qe=!1,ct=!1,tt=new xt,st=new F,it=new et,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function wt(){return ne===null?te:1}let B=n;function kt(M,H){return t.getContext(M,H)}let gt,yt,fe,Nt,Ze,$e,A,y,Z,ye,oe,Pe,Ie,ge,me,Te,Oe,L,pe,Me,Ce,U,ee;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",J,!1),t.addEventListener("webglcontextcreationerror",z,!1),B===null){let H="webgl2";if(B=kt(H,M),B===null)throw kt(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}C()}catch(M){throw t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",z,!1),lt("WebGLRenderer: "+M.message),M}function C(){gt=new c0(B),gt.init(),Ce=new Xg(B,gt),yt=new jm(B,gt,e,Ce),fe=new Gg(B,gt),yt.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),I=B.createFramebuffer(),G=B.createFramebuffer(),k=B.createFramebuffer(),Nt=new d0(B),Ze=new Cg,$e=new Wg(B,gt,fe,Ze,yt,Ce,Nt),A=new l0(S),y=new hf(B),U=new $m(B,y),Z=new u0(B,y,Nt,U),ye=new p0(B,Z,y,U,Nt),L=new f0(B,yt,$e),me=new Qm(Ze),oe=new Rg(S,A,gt,yt,U,me),Pe=new Kg(S,Ze),Ie=new Ig,ge=new Og(gt),Oe=new Km(S,A,fe,ye,v,c),Te=new Vg(S,ye,yt),ee=new $g(B,Nt,yt,fe),pe=new Jm(B,gt,Nt),Me=new h0(B,gt,Nt),Nt.programs=oe.programs,S.capabilities=yt,S.extensions=gt,S.properties=Ze,S.renderLists=Ie,S.shadowMap=Te,S.state=fe,S.info=Nt}x!==yn&&(D=new g0(x,t.width,t.height,l,s,r));let P=new vc(S,B);this.xr=P,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(M){M===void 0||M===te||(te=M,this.setSize(se,de,!1))},this.getSize=function(M){return M.set(se,de)},this.setSize=function(M,H,he=!0){if(P.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}se=M,de=H,t.width=Math.floor(M*te),t.height=Math.floor(H*te),he===!0&&(t.style.width=M+"px",t.style.height=H+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,H)},this.getDrawingBufferSize=function(M){return M.set(se*te,de*te).floor()},this.setDrawingBufferSize=function(M,H,he){se=M,de=H,te=he,t.width=Math.floor(M*he),t.height=Math.floor(H*he),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,M,H)},this.setEffects=function(M){if(x===yn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let H=0;H<M.length;H++)if(M[H].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ie)},this.getViewport=function(M){return M.copy(ve)},this.setViewport=function(M,H,he,re){M.isVector4?ve.set(M.x,M.y,M.z,M.w):ve.set(M,H,he,re),fe.viewport(ie.copy(ve).multiplyScalar(wt()).round())},this.getScissor=function(M){return M.copy(De)},this.setScissor=function(M,H,he,re){M.isVector4?De.set(M.x,M.y,M.z,M.w):De.set(M,H,he,re),fe.scissor(W.copy(De).multiplyScalar(wt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(M){fe.setScissorTest(Ne=M)},this.setOpaqueSort=function(M){be=M},this.setTransparentSort=function(M){Fe=M},this.getClearColor=function(M){return M.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(M=!0,H=!0,he=!0){let re=0;if(M){let le=!1;if(ne!==null){let Ue=ne.texture.format;le=g.has(Ue)}if(le){let Ue=ne.texture.type,Ke=m.has(Ue),Be=Oe.getClearColor(),Ve=Oe.getClearAlpha(),Qe=Be.r,V=Be.g,ue=Be.b;Ke?(b[0]=Qe,b[1]=V,b[2]=ue,b[3]=Ve,B.clearBufferuiv(B.COLOR,0,b)):(R[0]=Qe,R[1]=V,R[2]=ue,R[3]=Ve,B.clearBufferiv(B.COLOR,0,R))}else re|=B.COLOR_BUFFER_BIT}H&&(re|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(re|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&B.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),Y=M},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",J,!1),t.removeEventListener("webglcontextcreationerror",z,!1),D!==null&&D.dispose(),Oe.dispose(),Ie.dispose(),ge.dispose(),$e.dispose(),Ze.dispose(),A.dispose(),ye.dispose(),Z.dispose(),U.dispose(),ee.dispose(),oe.dispose(),P.dispose(),P.removeEventListener("sessionstart",je),P.removeEventListener("sessionend",Tt),ht.stop()};function K(M){M.preventDefault(),Kl("WebGLRenderer: Context Lost."),N=!0}function J(){Kl("WebGLRenderer: Context Restored."),N=!1;let M=Nt.autoReset,H=Te.enabled,he=Te.autoUpdate,re=Te.needsUpdate,le=Te.type;C(),Nt.autoReset=M,Te.enabled=H,Te.autoUpdate=he,Te.needsUpdate=re,Te.type=le}function z(M){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _e(M){let H=M.target;H.removeEventListener("dispose",_e),Ae(H)}function Ae(M){j(M),Ze.remove(M)}function j(M){let H=Ze.get(M).programs;H!==void 0&&(H.forEach(function(he){oe.releaseProgram(he)}),(M.isShaderMaterial||M.isNodeMaterial)&&oe.releaseShaderCache(M))}this.renderBufferDirect=function(M,H,he,re,le,Ue){H===null&&(H=_t);let Ke=le.isMesh&&le.matrixWorld.determinantAffine()<0,Be=Fn(M,H,he,re,le);fe.setMaterial(re,Ke);let Ve=he.index,Qe=1;if(re.wireframe===!0){if(Ve=Z.getWireframeAttribute(he),Ve===void 0)return;Qe=2}let V=he.drawRange,ue=he.attributes.position,Q=V.start*Qe,we=(V.start+V.count)*Qe;Ue!==null&&(Q=Math.max(Q,Ue.start*Qe),we=Math.min(we,(Ue.start+Ue.count)*Qe)),Ve!==null?(Q=Math.max(Q,0),we=Math.min(we,Ve.count)):ue!=null&&(Q=Math.max(Q,0),we=Math.min(we,ue.count));let He=we-Q;if(He<0||He===1/0)return;U.setup(le,re,Be,he,Ve);let We,Xe=pe;if(Ve!==null&&(We=y.get(Ve),Xe=Me,Xe.setIndex(We)),le.isMesh)re.wireframe===!0?(fe.setLineWidth(re.wireframeLinewidth*wt()),Xe.setMode(B.LINES)):Xe.setMode(B.TRIANGLES);else if(le.isLine){let ut=re.linewidth;ut===void 0&&(ut=1),fe.setLineWidth(ut*wt()),le.isLineSegments?Xe.setMode(B.LINES):le.isLineLoop?Xe.setMode(B.LINE_LOOP):Xe.setMode(B.LINE_STRIP)}else le.isPoints?Xe.setMode(B.POINTS):le.isSprite&&Xe.setMode(B.TRIANGLES);if(le.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let ut=le._multiDrawStarts,Le=le._multiDrawCounts,bt=le._multiDrawCount,nt=Ve?y.get(Ve).bytesPerElement:1,Jt=Ze.get(re).currentProgram.getUniforms();for(let Ye=0;Ye<bt;Ye++)Jt.setValue(B,"_gl_DrawID",Ye),Xe.render(ut[Ye]/nt,Le[Ye])}else if(le.isInstancedMesh)Xe.renderInstances(Q,He,le.count);else if(he.isInstancedBufferGeometry){let ut=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Le=Math.min(he.instanceCount,ut);Xe.renderInstances(Q,He,Le)}else Xe.render(Q,He)};function Ee(M,H,he,re){Y!==null&&M.isNodeMaterial&&Y.setObject(re,M),qe===!0&&me.setState(M,he,!1),M.transparent===!0&&M.side===Qt&&M.forceSinglePass===!1?(M.side=_n,M.needsUpdate=!0,pt(M,H,re),M.side=Vi,M.needsUpdate=!0,pt(M,H,re),M.side=Qt):pt(M,H,re)}this.compile=function(M,H,he=null){he===null&&(he=M),Y!==null&&Y.renderStart(M,H,he),_=ge.get(he),_.init(H),w.push(_),he.traverseVisible(function(le){le.isLight&&le.layers.test(H.layers)&&(_.pushLight(le),le.castShadow&&_.pushShadow(le))}),M!==he&&M.traverseVisible(function(le){le.isLight&&le.layers.test(H.layers)&&(_.pushLight(le),le.castShadow&&_.pushShadow(le))}),_.setupLights(),Y!==null&&Y.updateLights(_.state.lightsArray),ct=this.localClippingEnabled,qe=me.init(this.clippingPlanes,ct),qe===!0&&me.setGlobalState(this.clippingPlanes,H),Y!==null&&Te.render(_.state.shadowsArray,he,H);let re=new Set;return M.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Ue=le.material;if(Ue)if(Array.isArray(Ue))for(let Ke=0;Ke<Ue.length;Ke++){let Be=Ue[Ke];Ee(Be,he,H,le),re.add(Be)}else Ee(Ue,he,H,le),re.add(Ue)}),_=w.pop(),Y!==null&&Y.renderEnd(),re},this.compileAsync=function(M,H,he=null){let re=this.compile(M,H,he);return new Promise(le=>{function Ue(){if(re.forEach(function(Ke){let Ve=Ze.get(Ke).currentProgram;(Ve===void 0||Ve.isReady())&&re.delete(Ke)}),re.size===0){le(M);return}setTimeout(Ue,10)}gt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let xe=null;function Re(M){xe&&xe(M)}function je(){ht.stop()}function Tt(){ht.start()}let ht=new mh;ht.setAnimationLoop(Re),typeof self<"u"&&ht.setContext(self),this.setAnimationLoop=function(M){xe=M,P.setAnimationLoop(M),M===null?ht.stop():ht.start()},P.addEventListener("sessionstart",je),P.addEventListener("sessionend",Tt),this.render=function(M,H){if(H!==void 0&&H.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;Y!==null&&Y.renderStart(M,H);let he=P.enabled===!0&&P.isPresenting===!0,re=D!==null&&(ne===null||he)&&D.begin(S,ne);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),P.enabled===!0&&P.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(P.cameraAutoUpdate===!0&&P.updateCamera(H),H=P.getCamera()),M.isScene===!0&&M.onBeforeRender(S,M,H,ne),_=ge.get(M,w.length),_.init(H),_.state.textureUnits=$e.getTextureUnits(),w.push(_),tt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?ze.setFromArrayCamera(H):ke.setFromProjectionMatrix(tt,kn,H.reversedDepth),ct=this.localClippingEnabled,qe=me.init(this.clippingPlanes,ct),T=Ie.get(M,f.length),T.init(),f.push(T),this.info.render.frame++,P.enabled===!0&&P.isPresenting===!0){let Ke=S.xr.getDepthSensingMesh();Ke!==null&&qt(Ke,H,-1/0,S.sortObjects)}qt(M,H,0,S.sortObjects),T.finish(),Y!==null&&Y.updateLights(_.state.lightsArray),S.sortObjects===!0&&T.sort(be,Fe),St=P.enabled===!1||P.isPresenting===!1||P.hasDepthSensing()===!1,St&&Oe.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),qe===!0&&me.beginShadows();let le=_.state.shadowsArray;if(Te.render(le,M,H),qe===!0&&me.endShadows(),(re&&D.hasRenderPass())===!1){let Ke=T.opaque,Be=T.transmissive;if(_.setupLights(),H.isArrayCamera){let Ve=H.cameras;if(Be.length>0)for(let Qe=0,V=Ve.length;Qe<V;Qe++){let ue=Ve[Qe];qn(Ke,Be,M,ue)}St&&Oe.render(M);for(let Qe=0,V=Ve.length;Qe<V;Qe++){let ue=Ve[Qe];Lt(T,M,ue,ue.viewport)}}else Be.length>0&&qn(Ke,Be,M,H),St&&Oe.render(M),Lt(T,M,H)}ne!==null&&X===0&&($e.updateMultisampleRenderTarget(ne),$e.updateRenderTargetMipmap(ne)),re&&D.end(S),M.isScene===!0&&M.onAfterRender(S,M,H),U.resetDefaultState(),q=-1,O=null,w.pop(),w.length>0?(_=w[w.length-1],$e.setTextureUnits(_.state.textureUnits),qe===!0&&me.setGlobalState(S.clippingPlanes,_.state.camera)):_=null,f.pop(),f.length>0?T=f[f.length-1]:T=null,Y!==null&&Y.renderEnd()};function qt(M,H,he,re){if(M.visible===!1)return;if(M.layers.test(H.layers)){if(M.isGroup)he=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(H);else if(M.isLight)_.pushLight(M),M.castShadow&&_.pushShadow(M);else if(M.isSprite){let Ke=H.isArrayCamera?ze:ke;if(!M.frustumCulled||M.intersectsFrustum(Ke)){re&&it.setFromMatrixPosition(M.matrixWorld).applyMatrix4(tt);let Be=ye.update(M),Ve=M.material;Ve.visible&&T.push(M,Be,Ve,he,it.z,null,H)}}else if(M.isMesh||M.isLine||M.isPoints){let Ke=H.isArrayCamera?ze:ke;if(!M.frustumCulled||M.intersectsFrustum(Ke)){let Be=ye.update(M),Ve=M.material;if(re&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),it.copy(M.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),it.copy(Be.boundingSphere.center)),it.applyMatrix4(M.matrixWorld).applyMatrix4(tt)),Array.isArray(Ve)){let Qe=Be.groups;for(let V=0,ue=Qe.length;V<ue;V++){let Q=Qe[V],we=Ve[Q.materialIndex];we&&we.visible&&T.push(M,Be,we,he,it.z,Q,H)}}else Ve.visible&&T.push(M,Be,Ve,he,it.z,null,H)}}}let Ue=M.children;for(let Ke=0,Be=Ue.length;Ke<Be;Ke++)qt(Ue[Ke],H,he,re)}function Lt(M,H,he,re){let{opaque:le,transmissive:Ue,transparent:Ke}=M;_.setupLightsView(he),qe===!0&&me.setGlobalState(S.clippingPlanes,he),re&&fe.viewport(ie.copy(re)),le.length>0&&Zt(le,H,he),Ue.length>0&&Zt(Ue,H,he),Ke.length>0&&Zt(Ke,H,he),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function qn(M,H,he,re){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[re.id]===void 0){let Q=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[re.id]=new jt(1,1,{generateMipmaps:!0,type:Q?ln:yn,minFilter:Dn,samples:Math.max(4,yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Ue=_.state.transmissionRenderTarget[re.id],Ke=re.viewport||ie;Ue.setSize(Ke.z*S.transmissionResolutionScale,Ke.w*S.transmissionResolutionScale);let Be=S.getRenderTarget(),Ve=S.getActiveCubeFace(),Qe=S.getActiveMipmapLevel();S.setRenderTarget(Ue),S.getClearColor($),ce=S.getClearAlpha(),ce<1&&S.setClearColor(16777215,.5),S.clear(),St&&Oe.render(he);let V=S.toneMapping;S.toneMapping=Vn;let ue=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),_.setupLightsView(re),qe===!0&&me.setGlobalState(S.clippingPlanes,re),Zt(M,he,re),$e.updateMultisampleRenderTarget(Ue),$e.updateRenderTargetMipmap(Ue),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Q=!1;for(let we=0,He=H.length;we<He;we++){let We=H[we],{object:Xe,geometry:ut,material:Le,group:bt}=We;if(Le.side===Qt&&Xe.layers.test(re.layers)){let nt=Le.side;Le.side=_n,Le.needsUpdate=!0,tn(Xe,he,re,ut,Le,bt),Le.side=nt,Le.needsUpdate=!0,Q=!0}}Q===!0&&($e.updateMultisampleRenderTarget(Ue),$e.updateRenderTargetMipmap(Ue))}S.setRenderTarget(Be,Ve,Qe),S.setClearColor($,ce),ue!==void 0&&(re.viewport=ue),S.toneMapping=V}function Zt(M,H,he){let re=H.isScene===!0?H.overrideMaterial:null;for(let le=0,Ue=M.length;le<Ue;le++){let Ke=M[le],{object:Be,geometry:Ve,group:Qe}=Ke,V=Ke.material;V.allowOverride===!0&&re!==null&&(V=re),Be.layers.test(he.layers)&&tn(Be,H,he,Ve,V,Qe)}}function tn(M,H,he,re,le,Ue){Y!==null&&le.isNodeMaterial&&Y.setObject(M,le),M.onBeforeRender(S,H,he,re,le,Ue),M.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),le.onBeforeRender(S,H,he,re,M,Ue),le.transparent===!0&&le.side===Qt&&le.forceSinglePass===!1?(le.side=_n,le.needsUpdate=!0,S.renderBufferDirect(he,H,re,le,M,Ue),le.side=Vi,le.needsUpdate=!0,S.renderBufferDirect(he,H,re,le,M,Ue),le.side=Qt):S.renderBufferDirect(he,H,re,le,M,Ue),M.onAfterRender(S,H,he,re,le,Ue)}function rt(M){let H=0;for(let he of M)he.texture!==null&&H++;return H}function pt(M,H,he){H.isScene!==!0&&(H=_t);let re=Ze.get(M),le=_.state.lights,Ue=_.state.shadowsArray,Ke=le.state.version,Be=oe.getParameters(M,le.state,Ue,H,he,_.state.lightProbeGridArray),Ve=oe.getProgramCacheKey(Be),Qe=re.programs;re.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?H.environment:null,re.fog=H.fog;let V=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;re.envMap=A.get(M.envMap||re.environment,V),re.envMapRotation=re.environment!==null&&M.envMap===null?H.environmentRotation:M.envMapRotation,Qe===void 0&&(M.addEventListener("dispose",_e),Qe=new Map,re.programs=Qe,re.programVariants=new Map);let ue=Qe.get(Ve);if(ue!==void 0){if(re.currentProgram===ue&&re.lightsStateVersion===Ke)return Tn(M,Be),ue}else Be.uniforms=oe.getUniforms(M),Y!==null&&M.isNodeMaterial&&Y.build(M,he,Be),M.onBeforeCompile(Be,S),ue=oe.acquireProgram(Be,Ve),Qe.set(Ve,ue),re.uniforms=Be.uniforms;let Q=re.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Q.clippingPlanes=me.uniform),Tn(M,Be),re.needsLights=Yn(M),re.lightsStateVersion=Ke,re.needsLights&&(Q.ambientLightColor.value=le.state.ambient,Q.sunLights.value=le.state.sun,Q.sunLightShadows.value=le.state.sunShadow,Q.directionalLights.value=le.state.directional,Q.directionalLightShadows.value=le.state.directionalShadow,Q.spotLights.value=le.state.spot,Q.spotLightShadows.value=le.state.spotShadow,Q.rectAreaLights.value=le.state.rectArea,Q.ltc_1.value=le.state.rectAreaLTC1,Q.ltc_2.value=le.state.rectAreaLTC2,Q.pointLights.value=le.state.point,Q.pointLightShadows.value=le.state.pointShadow,Q.hemisphereLights.value=le.state.hemi,Q.sunShadowMatrix.value=le.state.sunShadowMatrix,Q.sunShadowCascade.value=le.state.sunShadowCascade,Q.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Q.spotLightMatrix.value=le.state.spotLightMatrix,Q.spotLightMap.value=le.state.spotLightMap,Q.pointShadowMatrix.value=le.state.pointShadowMatrix),re.numLightProbeGrids=rt(_.state.lightProbeGridArray),re.currentProgram=ue,re.uniformsList=null,ue}function Ft(M,H,he,re,le){let Ue=Ze.get(M),Ke=Ue.currentProgram.id+","+re+","+le,Be=Ue.programVariants.get(Ke);return Be===void 0?(Be=pt(M,H,he),Ue.programVariants.set(Ke,Be)):(Ue.currentProgram=Be,Ue.uniformsList=null,Ue.outputColorSpace=re,Ue.toneMapping=le),Be}function Bt(M){if(M.uniformsList===null){let H=M.currentProgram.getUniforms();M.uniformsList=ks.seqWithValue(H.seq,M.uniforms)}return M.uniformsList}function Tn(M,H){let he=Ze.get(M);he.outputColorSpace=H.outputColorSpace,he.batching=H.batching,he.batchingColor=H.batchingColor,he.instancing=H.instancing,he.instancingColor=H.instancingColor,he.instancingMorph=H.instancingMorph,he.skinning=H.skinning,he.morphTargets=H.morphTargets,he.morphNormals=H.morphNormals,he.morphColors=H.morphColors,he.morphTargetsCount=H.morphTargetsCount,he.numClippingPlanes=H.numClippingPlanes,he.numIntersection=H.numClipIntersection,he.vertexAlphas=H.vertexAlphas,he.vertexTangents=H.vertexTangents,he.toneMapping=H.toneMapping}function Fn(M,H,he,re,le){H.isScene!==!0&&(H=_t),$e.resetTextureUnits();let Ue=H.fog,Ke=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?H.environment:null,Be=ne===null?S.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Mt.workingColorSpace,Ve=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,Qe=A.get(re.envMap||Ke,Ve),V=re.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,ue=!!he.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Q=!!he.morphAttributes.position,we=!!he.morphAttributes.normal,He=!!he.morphAttributes.color,We=Vn;re.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(We=S.toneMapping);let Xe=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,ut=Xe!==void 0?Xe.length:0,Le=Ze.get(re),bt=_.state.lights;if(qe===!0&&(ct===!0||M!==O)){let Ut=M===O&&re.id===q;me.setState(re,M,Ut)}let nt=!1,Jt=!1;re.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==bt.state.version||le.isBatchedMesh&&Le.batching===!1||!le.isBatchedMesh&&Le.batching===!0||le.isBatchedMesh&&Le.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Le.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Le.instancing===!1||!le.isInstancedMesh&&Le.instancing===!0||le.isSkinnedMesh&&Le.skinning===!1||!le.isSkinnedMesh&&Le.skinning===!0||le.isInstancedMesh&&Le.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Le.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Le.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Le.instancingMorph===!1&&le.morphTexture!==null||Le.envMap!==Qe||re.fog===!0&&Le.fog!==Ue||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==me.numPlanes||Le.numIntersection!==me.numIntersection)||Le.vertexAlphas!==V||Le.vertexTangents!==ue||Le.morphTargets!==Q||Le.morphNormals!==we||Le.morphColors!==He||Le.morphTargetsCount!==ut||Le.numLightProbeGrids!==rt(_.state.lightProbeGridArray)?nt=!0:(Le.outputColorSpace!==Be||Le.toneMapping!==We)&&(Jt=!0):(nt=!0,Le.__version=re.version);let Ye=Le.currentProgram;(nt===!0||Jt===!0)&&(Ye=Jt===!0?Ft(re,H,le,Be,We):pt(re,H,le),Y&&re.isNodeMaterial&&Y.onUpdateProgram(re,Ye,Le));let Ct=!1,vn=!1,On=!1,vt=Ye.getUniforms(),Gt=Le.uniforms;if(fe.useProgram(Ye.program)&&(Ct=!0,vn=!0,On=!0),re.id!==q&&(q=re.id,vn=!0),Ct||O!==M){fe.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),vt.setValue(B,"projectionMatrix",M.projectionMatrix),vt.setValue(B,"viewMatrix",M.matrixWorldInverse);let Yt=vt.map.cameraPosition;Yt!==void 0&&Yt.setValue(B,st.setFromMatrixPosition(M.matrixWorld)),yt.logarithmicDepthBuffer&&vt.setValue(B,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&vt.setValue(B,"isOrthographic",M.isOrthographicCamera===!0),O!==M&&(O=M,vn=!0,On=!0)}if(Le.needsLights&&(bt.state.sunShadowMap.length>0&&vt.setValue(B,"sunShadowMap",bt.state.sunShadowMap,$e),bt.state.directionalShadowMap.length>0&&vt.setValue(B,"directionalShadowMap",bt.state.directionalShadowMap,$e),bt.state.spotShadowMap.length>0&&vt.setValue(B,"spotShadowMap",bt.state.spotShadowMap,$e),bt.state.pointShadowMap.length>0&&vt.setValue(B,"pointShadowMap",bt.state.pointShadowMap,$e)),le.isSkinnedMesh){vt.setOptional(B,le,"bindMatrix"),vt.setOptional(B,le,"bindMatrixInverse");let Ut=le.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),vt.setValue(B,"boneTexture",Ut.boneTexture,$e))}le.isBatchedMesh&&(vt.setOptional(B,le,"batchingTexture"),vt.setValue(B,"batchingTexture",le._matricesTexture,$e),vt.setOptional(B,le,"batchingIdTexture"),vt.setValue(B,"batchingIdTexture",le._indirectTexture,$e),vt.setOptional(B,le,"batchingColorTexture"),le._colorsTexture!==null&&vt.setValue(B,"batchingColorTexture",le._colorsTexture,$e));let Mn=he.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&L.update(le,he,Ye),(vn||Le.receiveShadow!==le.receiveShadow)&&(Le.receiveShadow=le.receiveShadow,vt.setValue(B,"receiveShadow",le.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&H.environment!==null&&(Gt.envMapIntensity.value=H.environmentIntensity),Gt.dfgLUT!==void 0&&(Gt.dfgLUT.value=jg()),vn){if(vt.setValue(B,"toneMappingExposure",S.toneMappingExposure),Le.needsLights&&Un(Gt,On),Ue&&re.fog===!0&&Pe.refreshFogUniforms(Gt,Ue),Pe.refreshMaterialUniforms(Gt,re,te,de,_.state.transmissionRenderTarget[M.id]),Le.needsLights&&Le.numLightProbeGrids>0){let Ut=E,Yt=0;for(let ii of _.state.lightProbeGridArray)ii.texture!==null&&(Ut.textures[Yt]=ii.texture,Ut.min[Yt]=ii.boundingBox.min,Ut.max[Yt]=ii.boundingBox.max,Ut.resolution[Yt]=ii.resolution,Ut.intensity[Yt]=ii.intensity,Yt++);for(let ii in Ut)Ut[ii].length=Yt;Gt.probesSH.value=Ut.textures,Gt.probesMin.value=Ut.min,Gt.probesMax.value=Ut.max,Gt.probesResolution.value=Ut.resolution,Gt.probesIntensity.value=Ut.intensity}ks.upload(B,Bt(Le),Gt,$e)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(ks.upload(B,Bt(Le),Gt,$e),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&vt.setValue(B,"center",le.center),vt.setValue(B,"modelViewMatrix",le.modelViewMatrix),vt.setValue(B,"normalMatrix",le.normalMatrix),vt.setValue(B,"modelMatrix",le.matrixWorld),re.uniformsGroups!==void 0){let Ut=re.uniformsGroups;for(let Yt=0,ii=Ut.length;Yt<ii;Yt++){let Dc=Ut[Yt];ee.update(Dc,Ye),ee.bind(Dc,Ye)}}return Ye}function Un(M,H){M.ambientLightColor.needsUpdate=H,M.sunLights.needsUpdate=H,M.sunLightShadows.needsUpdate=H,M.directionalLights.needsUpdate=H,M.directionalLightShadows.needsUpdate=H,M.pointLights.needsUpdate=H,M.pointLightShadows.needsUpdate=H,M.spotLights.needsUpdate=H,M.spotLightShadows.needsUpdate=H,M.rectAreaLights.needsUpdate=H,M.hemisphereLights.needsUpdate=H}function Yn(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(M,H,he){let re=Ze.get(M);re.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ze.get(M.texture).__webglTexture=H,Ze.get(M.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:he,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,H){let he=Ze.get(M);he.__webglFramebuffer=H,he.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(M,H=0,he=0){ne=M,ae=H,X=he;let re=null,le=!1,Ue=!1;if(M){let Be=Ze.get(M);if(Be.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(B.FRAMEBUFFER,Be.__webglFramebuffer),ie.copy(M.viewport),W.copy(M.scissor),Se=M.scissorTest,fe.viewport(ie),fe.scissor(W),fe.setScissorTest(Se),q=-1;return}else if(Be.__webglFramebuffer===void 0)$e.setupRenderTarget(M);else if(Be.__hasExternalTextures)$e.rebindTextures(M,Ze.get(M.texture).__webglTexture,Ze.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let V=M.depthTexture;if(Be.__boundDepthTexture!==V){if(V!==null&&Ze.has(V)&&(M.width!==V.image.width||M.height!==V.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(M)}}let Ve=M.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ue=!0);let Qe=Ze.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Qe[H])?re=Qe[H][he]:re=Qe[H],le=!0):M.samples>0&&$e.useMultisampledRTT(M)===!1?re=Ze.get(M).__webglMultisampledFramebuffer:Array.isArray(Qe)?re=Qe[he]:re=Qe,ie.copy(M.viewport),W.copy(M.scissor),Se=M.scissorTest}else ie.copy(ve).multiplyScalar(te).round(),W.copy(De).multiplyScalar(te).round(),Se=Ne;if(he!==0&&(re=I),fe.bindFramebuffer(B.FRAMEBUFFER,re)&&fe.drawBuffers(M,re),fe.viewport(ie),fe.scissor(W),fe.setScissorTest(Se),le){let Be=Ze.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Be.__webglTexture,he)}else if(Ue){let Be=H;for(let Ve=0;Ve<M.textures.length;Ve++){let Qe=Ze.get(M.textures[Ve]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ve,Qe.__webglTexture,he,Be)}}else if(M!==null&&he!==0){let Be=Ze.get(M.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Be.__webglTexture,he)}q=-1};function An(M){let H=Ze.get(M);return(H.__readFormat!==M.format||H.__readType!==M.type)&&(H.__readFormat=M.format,H.__readType=M.type,H.__formatReadable=yt.textureFormatReadable(M.format),H.__typeReadable=yt.textureTypeReadable(M.type)),H}this.readRenderTargetPixels=function(M,H,he,re,le,Ue,Ke,Be=0){if(!(M&&M.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ve=Ve[Ke]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let Qe=fe.getBoundFramebuffer(B.READ_FRAMEBUFFER);fe.bindFramebuffer(B.READ_FRAMEBUFFER,Ve);try{let V=M.textures[Be],ue=V.format,Q=V.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be);let we=An(V);if(we.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(we.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=M.width-re&&he>=0&&he<=M.height-le&&B.readPixels(H,he,re,le,Ce.convert(ue),Ce.convert(Q),Ue)}finally{fe.bindFramebuffer(B.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(M,H,he,re,le,Ue,Ke,Be=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ze.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ve=Ve[Ke]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(H>=0&&H<=M.width-re&&he>=0&&he<=M.height-le){let Qe=fe.getBoundFramebuffer(B.READ_FRAMEBUFFER);fe.bindFramebuffer(B.READ_FRAMEBUFFER,Ve);let V=M.textures[Be],ue=V.format,Q=V.type;M.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Be);let we=An(V);if(we.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(we.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.bufferData(B.PIXEL_PACK_BUFFER,Ue.byteLength,B.STREAM_READ),B.readPixels(H,he,re,le,Ce.convert(ue),Ce.convert(Q),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(B.READ_FRAMEBUFFER,Qe);let We=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Vu(B,We,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,He),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ue),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(He),B.deleteSync(We),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,H=null,he=0){let re=Math.pow(2,-he),le=Math.floor(M.image.width*re),Ue=Math.floor(M.image.height*re),Ke=H!==null?H.x:0,Be=H!==null?H.y:0;$e.setTexture2D(M,0),fe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,he,0,0,Ke,Be,le,Ue),fe.unbindTexture()},this.copyTextureToTexture=function(M,H,he=null,re=null,le=0,Ue=0){let Ke,Be,Ve,Qe,V,ue,Q,we,He,We=M.isCompressedTexture?M.mipmaps[Ue]:M.image;if(he!==null)Ke=he.max.x-he.min.x,Be=he.max.y-he.min.y,Ve=he.isBox3?he.max.z-he.min.z:1,Qe=he.min.x,V=he.min.y,ue=he.isBox3?he.min.z:0;else{let vt=Math.pow(2,-le);Ke=Math.floor(M.width*vt),Be=Math.floor(M.height*vt),M.isDataArrayTexture?Ve=We.depth:M.isData3DTexture?Ve=Math.floor(We.depth*vt):Ve=1,Qe=0,V=0,ue=0}re!==null?(Q=re.x,we=re.y,He=re.z):(Q=0,we=0,He=0);let Xe=Ce.convert(H.format),ut=Ce.convert(H.type),Le;H.isData3DTexture?($e.setTexture3D(H,0),Le=B.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?($e.setTexture2DArray(H,0),Le=B.TEXTURE_2D_ARRAY):($e.setTexture2D(H,0),Le=B.TEXTURE_2D),fe.activeTexture(B.TEXTURE0),fe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),fe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),fe.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let bt=fe.getParameter(B.UNPACK_ROW_LENGTH),nt=fe.getParameter(B.UNPACK_IMAGE_HEIGHT),Jt=fe.getParameter(B.UNPACK_SKIP_PIXELS),Ye=fe.getParameter(B.UNPACK_SKIP_ROWS),Ct=fe.getParameter(B.UNPACK_SKIP_IMAGES);fe.pixelStorei(B.UNPACK_ROW_LENGTH,We.width),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,We.height),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,Qe),fe.pixelStorei(B.UNPACK_SKIP_ROWS,V),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,ue);let vn=M.isDataArrayTexture||M.isData3DTexture,On=H.isDataArrayTexture||H.isData3DTexture;if(M.isDepthTexture){let vt=Ze.get(M),Gt=Ze.get(H),Mn=Ze.get(vt.__renderTarget),Ut=Ze.get(Gt.__renderTarget);fe.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Yt=0;Yt<Ve;Yt++)vn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.get(M).__webglTexture,le,ue+Yt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ze.get(H).__webglTexture,Ue,He+Yt)),B.blitFramebuffer(Qe,V,Qe+Ke,V+Be,Q,we,Q+Ke,we+Be,B.DEPTH_BUFFER_BIT,B.NEAREST);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(le!==0||M.isRenderTargetTexture||Ze.has(M)){let vt=Ze.get(M),Gt=Ze.get(H);fe.bindFramebuffer(B.READ_FRAMEBUFFER,G),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Mn=0;Mn<Ve;Mn++)vn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vt.__webglTexture,le,ue+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vt.__webglTexture,le),On?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gt.__webglTexture,Ue,He+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Gt.__webglTexture,Ue),le!==0?B.blitFramebuffer(Qe,V,Qe+Ke,V+Be,Q,we,Q+Ke,we+Be,B.COLOR_BUFFER_BIT,B.NEAREST):On?B.copyTexSubImage3D(Le,Ue,Q,we,He+Mn,Qe,V,Ke,Be):B.copyTexSubImage2D(Le,Ue,Q,we,Qe,V,Ke,Be);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else On?M.isDataTexture||M.isData3DTexture?B.texSubImage3D(Le,Ue,Q,we,He,Ke,Be,Ve,Xe,ut,We.data):H.isCompressedArrayTexture?B.compressedTexSubImage3D(Le,Ue,Q,we,He,We.width,We.height,Ve,Xe,We.data):B.texSubImage3D(Le,Ue,Q,we,He,Ke,Be,Ve,Xe,ut,We):M.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ue,Q,we,Ke,Be,Xe,ut,We.data):M.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ue,Q,we,We.width,We.height,Xe,We.data):B.texSubImage2D(B.TEXTURE_2D,Ue,Q,we,Ke,Be,Xe,ut,We);fe.pixelStorei(B.UNPACK_ROW_LENGTH,bt),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,nt),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),fe.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,Ct),Ue===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&B.generateMipmap(Le),fe.unbindTexture()},this.initRenderTarget=function(M){Ze.get(M).__webglFramebuffer===void 0&&$e.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?$e.setTextureCube(M,0):M.isData3DTexture?$e.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?$e.setTexture2DArray(M,0):$e.setTexture2D(M,0),fe.unbindTexture()},this.resetState=function(){ae=0,X=0,ne=null,fe.reset(),U.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var zt=`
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
`;var Er={ground:new dt(395023),cool:new dt(8164351),hot:new dt(16738893),ice:new dt(13625087),lilac:new dt(11637759),teal:new dt(4186319)},Lo=new F(0,3.62,0);function Th(){let i=(e,t=1)=>new F(e.r,e.g,e.b).multiplyScalar(t);return{uTime:{value:0},uCamPos:{value:new F},uCorePos:{value:Lo.clone()},uHotPos:{value:new F(-5.4,.55,-1.6)},uCoolCol:{value:i(Er.cool,1)},uCoreCol:{value:i(Er.ice,1)},uCoreCol2:{value:i(Er.teal,1)},uCoreCol3:{value:i(Er.lilac,1)},uHotCol:{value:i(Er.hot,1)},uFogCol:{value:new F(.0045,.006,.017)},uFogDen:{value:.02},uClip:{value:0},uPtr:{value:new et(0,-99,0,0)},uSwitch:{value:new et(0,-99,0,1)},uBeamA:{value:new et(0,0,0,0)},uBeamB:{value:new et(0,-1,0,0)},uTitleL:{value:[0,1,2,3,4].map(()=>new et(0,-99,0,0))},uTitleC:{value:[0,1,2,3,4].map(()=>new F(1,1,1))},uTitleOn:{value:0},uPalA:{value:new F(.8,.93,1)},uPalB:{value:new F(.66,.5,1)},uPalC:{value:new F(.16,.86,.8)},uPalMA:{value:new F(1,.1,.1)},uPalMB:{value:new F(.6,1,.1)},uPalMC:{value:new F(1,1,1)},uCoolColM:{value:new F(.5,.1,.12)},uCoreColM:{value:new F(1,.9,.85)},uHotColM:{value:new F(1,.2,.1)},uFogColM:{value:new F(.012,.002,.003)},uWorld:{value:new et(0,1,0,0)},uWorld2:{value:new et(0,0,0,0)},uRes:{value:new Je(1440,900)},uSil:{value:0},uInk:{value:1},uLead:{value:1},uLeadP:{value:1},uRing:{value:Array.from({length:10}).map(()=>new et(0,0,-99,0))},uWave:{value:[0,1,2,3].map(()=>new et(0,0,-99,0))},uLamp:{value:[0,1,2,3,4,5].map(()=>new et(0,-99,0,0))},uLampC:{value:[0,1,2,3,4,5].map(()=>new F)},uReflCore:{value:new et(.5,.5,1,.1)},uCoreScr:{value:new Je(.5,.5)},uFlow:{value:0},uRate:{value:1}}}function Ah(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var qi=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function Ii(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=i-n,l=e-s,c=t-r;a=a*a*(3-2*a),l=l*l*(3-2*l),c=c*c*(3-2*c);let o=(d,h,u)=>d+(h-d)*u;return o(o(o(qi(n,s,r),qi(n+1,s,r),a),o(qi(n,s+1,r),qi(n+1,s+1,r),a),l),o(o(qi(n,s,r+1),qi(n+1,s,r+1),a),o(qi(n,s+1,r+1),qi(n+1,s+1,r+1),a),l),c)}var Do=(i,e,t)=>.6*Ii(i,e,t)+.4*Ii(i*2.3+7.1,e*2.3+3.3,t*2.3+1.7),bn=.8,No=.29,xc=1.55,Rh=i=>bn*(1+.05*Math.sin(2*i+1.1)+.035*Math.sin(3*i+.4)),Ch=i=>No*(.66+.34*Math.sin(i-1.9)+.2*Math.sin(2*i+.6)+.14*Math.sin(5*i+2.2)+.08*Math.sin(9*i+.7)),_c=`
  uniform float uZone;
  float zoneAt(vec4 clip){
    vec2 uv = clip.xy/max(clip.w, 1e-4)*0.5 + 0.5;
    float tear = 0.11*(vnoise2(vec2(uv.y*6.0, uTime*0.5)) - 0.5) + 0.06*(uv.y - 0.5);      // the tear's slow shape only: its fast tremble is not followed
    return (uv.x - mix(1.22, -0.22, uWorld.x) - tear)/max(uZone, 0.02);
  }
`,Ph=`
  ${zt}
  ${_c}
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
  }`,Qg=Ph.replace("void main(){",`attribute float aI; uniform vec2 uExpCorner, uExpDim; uniform float uExpSel; varying vec4 vOut;
  void main(){`).replace("vec2 corner = position.xy;","vec2 corner = uExpCorner;").replace(/gl_Position = projectionMatrix\*viewMatrix\*vec4\(wp, 1\.0\);\s*\}\s*$/,`
    vOut = uExpSel < 0.5 ? vec4(wp, kind) : uExpSel < 1.5 ? vec4(wp, wi) : uExpSel < 2.5 ? vec4(wp, heat) : uExpSel < 3.5 ? vec4(ink, form)
      : uExpSel < 4.5 ? vec4(slab, spike, wire, life) : vec4(uRot*n, 0.35 + 2.2*r2);
    gl_Position = vec4((vec2(mod(aI, uExpDim.x), floor(aI/uExpDim.x)) + 0.5)/uExpDim*2.0 - 1.0, 0.0, 1.0); gl_PointSize = 1.0;
  }`),ev=`
  ${zt}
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
  }`,tv=`
  ${zt}
  ${_c}
  uniform mat3 uRot; uniform vec3 uOrigin; uniform float uScale, uSqueeze, uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec3 vN; varying float vWv;
  void main(){
    float th = atan(position.y, position.x);
    float a = th - uSpin;
    float rr = ${bn.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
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
  }`,nv=`
  ${zt}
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
  }`,iv=`
  ${zt}
  ${_c}
  uniform mat3 uRot; uniform vec3 uOrigin; uniform float uScale, uSqueeze, uSpin;
  varying vec3 vW; varying vec2 vP; varying float vWv;
  void main(){
    vec3 p = vec3(position.xy, 0.0);
    float sc = mix(1.0, 0.85, uSqueeze)*uScale;
    vW = uOrigin + uRot*(p*sc); vP = position.xy;
    gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
    vWv = clamp(smoothstep(-0.45, 0.15, zoneAt(gl_Position))*uWorld.y + uWorld.z, 0.0, 1.0);
  }`,sv=`
  ${zt}
  uniform float uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec2 vP; varying float vWv;
  void main(){
    if(uSil > 0.5 || (uClip > 0.5 && vW.y < 0.0)) discard;
    float a = atan(vP.y, vP.x) - uSpin, r = length(vP);
    float rr = ${bn.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
    float thick = clamp(0.66 + 0.34*sin(a - 1.9) + 0.2*sin(2.0*a + 0.6), 0.2, 1.2);
    float dr = (r - rr)/(${No.toFixed(3)}*thick);
    float low = smoothstep(0.1, -0.85, vP.y/max(r, 1e-3));
    float body = exp(-dr*dr*1.3)*(dr < 0.0 ? exp(-dr*dr*1.6) : 1.0), heart = exp(-dr*dr*mix(14.0, 11.0, low));      // it does not fill the hole
    float mx = max(max(uPalA.r, uPalA.g), max(uPalA.b, 1e-3));
    vec3 D = pow(uPalA/mx, vec3(1.3));
    float kP = dot(uCoreCol, vec3(0.3333)), kM = clamp(dot(uCoreColM, vec3(0.3333))/1.25, 0.25, 1.6)*(1.0 + 0.5*uWorld2.y);
    vec3 cold = D*kP*(0.2*body + 0.1*heart);
    vec3 hot = (vec3(1.0, 0.16, 0.012)*(1.5 + 0.5*low)*body + mix(vec3(1.0, 0.3, 0.035), vec3(1.0, 0.93, 0.82), 0.4)*(3.0 + 1.2*low)*heart)*kM;
    vec3 col = mix(cold, hot*(1.0 + 1.1*uAnswer.x), vWv)*(1.0 - 0.6*smoothstep(0.0, 0.6, uWorld2.x));
    gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b))*2.0, 0.0, 1.0));
  }`,rv=i=>i>=1e5?34e3:i>=5e4?22e3:Math.min(i,14e3);function Ih(i,e,t=7){let n=Ah(t),s=new un;s.name="core";let r=rv(e),a=Ah(t*977+131),l=new Float32Array(r*4),c=new Float32Array(r*4),o=new Float32Array(r*4),d=new Float32Array(r*4),h=new Float32Array(r*4),u=new Float32Array(r*4),p=Math.PI*2,v=bn*.35;for(let I=0;I<r;I++){let G=n(),k=G<.58?0:G<.93?1:2,ae=n(),X=ae<.62?.0095+n()*.005:ae<.955?.0145+n()*.0075:.03+n()*.012,ne=0,q=0,O=0,ie=0,W=0,Se=1,$=1,ce=0,se=0,de=1;if(k===0)for(let be=0;be<30;be++){let Fe=n()*p,ve=n()*p,De=Math.max(Ch(Fe),No*.5),Ne=Math.pow(n(),.42);n()<.15&&(Ne=1+Math.min(-Math.log(1-n()*.999)*.3,1.5)),ce=De*Ne;let ke=Rh(Fe),ze=Math.cos(ve),qe=Math.sin(ve);ne=Math.cos(Fe)*(ke+ce*ze),q=Math.sin(Fe)*(ke+ce*ze),O=ce*qe*.9,ie=Math.cos(Fe)*ze,W=Math.sin(Fe)*ze,Se=qe,$=Math.min(Ne,1);let ct=Do(ne*3.3+11,q*3.3+5,O*3.3+2),tt=Ii(ne*9+2,q*9+7,O*9+4);if(ct>.43&&tt>.25+.3*(Ne>.8?1:0)||Ne<.35)break}else if(k===1){for(let be=0;be<60;be++){se=Math.pow(n(),1.55);let Fe=.8+.25*se,ve=-.08+.1*Math.sin(se*3.1+.6);ne=ve+(n()*2-1)*Fe,q=v+se*(xc+bn-v);let De=ne*3.4+q*1.1+.8;O=.2*Math.sin(De)+(n()-.5)*.1*(1+se);let Ne=-.2*3.4*Math.cos(De),ke=1/Math.hypot(Ne,.15,1);ie=Ne*ke,W=.15*ke,Se=ke;let ze=Math.abs(ne-ve)/Fe,qe=Do(ne*2.2+3,q*1.6+9,.5)-.3*ze*ze*ze,ct=ne+.05*Math.sin(q*2.1+ne*3),tt=.6*Ii(ct*5.5+1,.3,4.2)+.4*Ii(ct*15+8,.7,1.1),st=se<.22?qe>.33:tt>.4+.32*(se-.22)/.78+.15*ze,it=se>.3&&n()<.05;if((st||it)&&(Math.hypot(ne,q)>bn-.05||be>50))break}se>.6&&(X*=.85),$=.95,ce=0}else{let be=n()*p,Fe=n()*p;ce=Math.max(Ch(be),.1)*(1.25+2*n()*n());let De=Rh(be),Ne=Math.cos(Fe)*.5+.45,ke=Math.sqrt(Math.max(1-Ne*Ne,0))*(n()<.5?-1:1);ne=Math.cos(be)*(De+ce*Ne),q=Math.sin(be)*(De+ce*Ne),O=ce*ke*.9,ie=Math.cos(be)*Ne,W=Math.sin(be)*Ne,Se=ke,$=1,X*=.85}l[I*4]=ne,l[I*4+1]=q,l[I*4+2]=O,l[I*4+3]=X;let te=(ae>=.955&&ae<.985?.016+(X-.03)*.4:X)*(k===0?.9:.86);if(k===1){let be=0;for(let Fe=0;Fe<80;Fe++){let ve=a()*2-1;be=Math.pow(a(),1.25),ne=ve*(.98-.12*be)-.03;let De=Math.sqrt(Math.max(bn*bn-ne*ne*.62,.04))-.2+.22*(Ii(ne*2.4+5,.4,2.2)-.5);q=De+be*(bn+xc-De);let Ne=ne*3.1+q*.9+.8;O=.17*Math.sin(Ne)+.08*Math.sin(ne*7.3+1.2)+(a()-.5)*.08*(1+be);let ke=Do(ne*1.15+3,q*.95+9,.5),ze=Ii(ne*6+2,q*6+4,1.5),qe=!1;for(let[_t,St,wt,B]of[[-.42,.16,.12,.2],[.2,-.1,.3,.16],[.62,.12,.05,.12]]){let kt=_t+St*be+.05*Math.sin(be*7+_t*9);be>wt&&Math.abs(ne-kt)<B*(be-wt)*(.7+.6*ze)&&(qe=!0)}let ct=Math.abs(ve),tt=Math.pow(1-be,1.9)*(1-.6*ct*ct*ct*ct),st=!qe&&ke>.2+.5*be*be&&a()<.04+.96*tt,it=a()<.035*(1-.5*be);if((st||it)&&(Math.hypot(ne,q)>bn-.02||Fe>70))break}de=be,be>.6&&(te*=.9)}else de=$;c[I*4]=ne,c[I*4+1]=q,c[I*4+2]=O,c[I*4+3]=te,o[I*4]=ie,o[I*4+1]=W,o[I*4+2]=Se,o[I*4+3]=de,d[I*4]=n(),d[I*4+1]=n(),d[I*4+2]=n(),d[I*4+3]=n(),h[I*4]=Math.min(Math.max(.5+(.7*Ii(ne*.95+4,q*.95+8,O*.95+1)+.3*Ii(ne*2.3+1,q*2.3+6,O*2.3+3)-.5)*2.3+(n()-.5)*.05,0),1),h[I*4+1]=n(),h[I*4+2]=k,h[I*4+3]=n(),u[I*4]=ce,u[I*4+1]=se,u[I*4+2]=Do(ne*1.1+20,q*1.1+3,O*1.1+6)+(n()-.5)*.1,u[I*4+3]=n()}let x=new Ln;x.setAttribute("position",new At(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),x.setIndex([0,1,2,2,1,3]),x.setAttribute("aP",new Wt(c,4)),x.setAttribute("aT",new Wt(o,4)),x.setAttribute("aR",new Wt(d,4)),x.setAttribute("aC",new Wt(h,4)),x.setAttribute("aH",new Wt(l,4)),x.setAttribute("aE",new Wt(u,4)),x.instanceCount=r;let g={...i,uRot:{value:new ot},uOrigin:{value:Lo.clone()},uSpin:{value:0},uAnswer:{value:new et(0,0,9,0)},uZone:{value:.26},uImp:{value:[0,1,2,3,4,5].map(()=>new et(0,3.6,0,0))},uImpV:{value:[0,1,2,3,4,5].map(()=>new F)},uImpT:{value:[0,1,2,3,4,5].map(()=>new Je(-1,0))},uViewDir:{value:new F(0,0,-1)},uSizeK:{value:1},uScale:{value:1},uSqueeze:{value:0},uOpen:{value:0},tEnv:{value:null}},m=new Et({uniforms:g,side:Qt,vertexShader:Ph,fragmentShader:ev,alphaToCoverage:!0}),b=new Et({uniforms:g,vertexShader:tv,fragmentShader:nv}),R=new Rt(x,m);R.frustumCulled=!1;let E=new cr(bn,1,10,120);{let I=E.attributes.position,G=E.attributes.normal;for(let k=0;k<I.count;k++)I.setXYZ(k,I.getX(k)-G.getX(k),I.getY(k)-G.getY(k),I.getZ(k)-G.getZ(k))}let T=new Rt(E,b);T.frustumCulled=!1;let _=new Et({uniforms:g,vertexShader:iv,fragmentShader:sv,transparent:!0,depthWrite:!1,blending:Gi,blendEquation:Ri,blendSrc:ei,blendDst:ei,side:Qt}),f=new lr(.3,1.45,96,6),w=new Rt(f,_);w.frustumCulled=!1,w.renderOrder=2,s.add(R,T,w);let D=new xt,S=new Hn,N={cold:new F(.3,.5,1),coldK:1,hot:new F(1,.5,.2),hotK:1,pos:Lo.clone(),radius:bn},Y=()=>{let I=g.uPalA.value,G=Math.max(I.x,I.y,I.z,.001),k=g.uCoreCol.value,ae=g.uCoreColM.value,X=g.uHotColM.value;N.cold.set(Math.pow(I.x/G,1.3),Math.pow(I.y/G,1.3),Math.pow(I.z/G,1.3)),N.coldK=(k.x+k.y+k.z)/3,N.hot.set(1+.16*(X.x-1),.36+.16*(X.y-.36),.05+.16*(X.z-.05)),N.hot.set(N.hot.x*.7+.3,N.hot.y*.7+.28,N.hot.z*.7+.25),N.hotK=Math.min(Math.max((ae.x+ae.y+ae.z)/3/1.25,.25),1.6)*(1+.5*g.uWorld2.value.y),N.pos.copy(g.uOrigin.value),N.radius=bn*g.uScale.value};return{group:s,shards:R,body:T,glow:w,uniforms:g,maxCount:r,light:N,ring:{radius:bn,tube:No,curtain:xc},setCount(I){x.instanceCount=Math.max(Math.min(1e3,r),Math.min(r,Math.floor(I)))},getCount(){return x.instanceCount},setZone(I){g.uZone.value=I},setTouch(I,G,k=1){g.uImpT.value[I].set(G,k)},pose(I,G){g.uSpin.value=G;{let k=0,ae=0,X=9,ne=g.uOrigin.value.x;for(let q=0;q<6;q++){let O=g.uImpT.value[q].x,ie=g.uImpT.value[q].y;if(!(O<0||O>3||ie<=0))if(g.uImp.value[q].x<ne){let W=Math.min(Math.max((O-.1)/.28,0),1),Se=W*W*(3-2*W)*Math.exp(-Math.max(O-.38,0)*2.6);k=Math.max(k,Se*ie)}else O<X&&O<1.2&&(X=O,ae=ie)}g.uAnswer.value.set(Math.min(k,1),Math.min(ae,1),X,0)}S.set(-.1+.04*Math.sin(I*.21),.3*Math.sin(I*.13+.6),.03*Math.sin(I*.17+1)),D.makeRotationFromEuler(S),g.uRot.value.setFromMatrix4(D),Y()},exportState(I,G){let ae=Math.ceil(r/256),X=new Float32Array(r);for(let se=0;se<r;se++)X[se]=se;let ne=new jt(256,ae,{type:wn,format:cn,depthBuffer:!1,minFilter:Pt,magFilter:Pt}),q=new Ln;q.setAttribute("position",new At(new Float32Array(3),3));for(let se of["aP","aT","aR","aC","aH","aE"])q.setAttribute(se,x.getAttribute(se));q.setAttribute("aI",new Wt(X,1)),q.instanceCount=r;let O={...g,uExpCorner:{value:new Je},uExpSel:{value:0},uExpDim:{value:new Je(256,ae)}},ie=new Et({uniforms:O,vertexShader:Qg,fragmentShader:"varying vec4 vOut; void main(){ gl_FragColor = vOut; }",blending:Ai,depthTest:!1,depthWrite:!1}),W=new is(q,ie);W.frustumCulled=!1;let Se=new es;Se.add(W);let $=I.getRenderTarget(),ce=[];for(let[se,de,te]of[[0,0,0],[1,1,0],[2,0,1],[3,0,0],[4,0,0],[5,0,0]]){O.uExpSel.value=se,O.uExpCorner.value.set(de,te),I.setRenderTarget(ne),I.setClearColor(0,0),I.clear(),I.render(Se,G);let be=new Float32Array(256*ae*4);I.readRenderTargetPixels(ne,0,0,256,ae,be),ce.push(be)}return I.setRenderTarget($),ne.dispose(),q.dispose(),ie.dispose(),{count:r,width:256,height:ae,passes:ce,rot:g.uRot.value.elements.slice(),origin:g.uOrigin.value.toArray(),scale:g.uScale.value,spin:g.uSpin.value,time:g.uTime.value,zone:g.uZone.value,seam:g.uWorld.value.x}},dispose(){x.dispose(),E.dispose(),f.dispose(),m.dispose(),b.dispose(),_.dispose()}}}function Lh(i,e,t){let n=new jt(e,t,{type:ln,format:cn,depthBuffer:!0,stencilBuffer:!1,minFilter:Ot,magFilter:Ot,generateMipmaps:!1});n.texture.colorSpace=sn;let s=new nn,r={...i,uRefl:{value:n.texture},uReflVP:{value:new xt},uWaves:{value:1},uSqueeze:{value:.5}},a=new Ei(280,170,1,1);a.rotateX(-Math.PI/2),a.translate(22,0,-5);let l=new Et({uniforms:r,side:Qt,vertexShader:`
      varying vec3 vW;
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      ${zt}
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
      }`}),c=new Rt(a,l);c.name="water",c.frustumCulled=!1,c.renderOrder=5;let o=new F;return{mesh:c,target:n,uniforms:r,setSize(d,h){n.setSize(Math.max(2,Math.floor(d)),Math.max(2,Math.floor(h)))},render(d,h,u,p){s.fov=Math.min(u.fov*2.3,96),s.aspect=u.aspect,s.near=u.near,s.far=u.far,s.updateProjectionMatrix(),s.position.set(u.position.x,-u.position.y,u.position.z),o.set(p.x,-p.y,p.z),s.up.set(0,1,0),s.lookAt(o),s.updateMatrixWorld(!0),r.uReflVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let v=i.uCamPos.value,x=v.y;c.visible=!1,i.uClip.value=1,v.y=-x;{let _=i.uCorePos.value,f=s.projectionMatrix.elements,w=u.projectionMatrix.elements;o.copy(_).project(s);let D=o.x,S=o.y;o.set(_.x,_.y+1.5,_.z).project(s),i.uReflCore.value.set(D*.5+.5,S*.5+.5,f[0]/w[0],Math.abs(o.y-S)*.5),o.copy(_).project(u),i.uCoreScr.value.set(o.x*.5+.5,o.y*.5+.5)}let g=i.uWorld.value.x,m=i.uRes.value.x,b=i.uRes.value.y,R=u.projectionMatrix.elements,T=((1.22-1.44*g)*2-1+R[8])/R[0]*s.projectionMatrix.elements[0];i.uWorld.value.x=(1.22-(T*.5+.5))/1.44,i.uRes.value.set(n.width,n.height),d.setRenderTarget(n),d.clear(),d.render(h,s),i.uWorld.value.x=g,i.uRes.value.set(m,b),v.y=x,i.uClip.value=0,c.visible=!0},dispose(){n.dispose(),a.dispose(),l.dispose()}}}function Dh(i,e){let t=99173,n=()=>(t=t*1664525+1013904223>>>0,t/4294967296),s=new Float32Array(e*4);for(let o=0;o<e;o++)s[o*4]=n(),s[o*4+1]=n(),s[o*4+2]=n(),s[o*4+3]=n();let r=new Ln;r.setAttribute("position",new At(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("aR",new Wt(s,4)),r.instanceCount=e;let a={...i,uFocus:{value:13},uAperture:{value:60},uViewH:{value:900},uTanHalf:{value:.2867},uBox0:{value:new F(-8,.1,-7)},uBox1:{value:new F(18,9,20)}},l=new Et({uniforms:a,transparent:!0,depthWrite:!1,depthTest:!0,blending:Sn,vertexShader:`
      ${zt}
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
      }`}),c=new Rt(r,l);return c.frustumCulled=!1,c.renderOrder=10,c.name="dust",{mesh:c,uniforms:a,dispose(){r.dispose(),l.dispose()}}}var av="varying vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";function yc(i,e,t,n=!1,s=0){let r=new jt(Math.max(2,i|0),Math.max(2,e|0),{type:t,format:cn,depthBuffer:n,stencilBuffer:!1,samples:s,minFilter:Ot,magFilter:Ot,generateMipmaps:!1});return r.texture.colorSpace=sn,r}function Nh(i,e,t){let n=new Kt;n.setAttribute("position",new At(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let s=new Rt(n,null);s.frustumCulled=!1;let r=new Ti,a=ln,l=t.bloomLevels||5,c=2,o=2,d=yc(2,2,a,!0,t.samples||0);d.depthTexture=new Qn(2,2,Nn),d.depthTexture.minFilter=d.depthTexture.magFilter=Pt;let h=yc(2,2,yn),u=[];for(let f=0;f<l;f++)u.push(yc(2,2,a));let p=(f,w,D={})=>new Et({vertexShader:av,fragmentShader:f,uniforms:w,depthTest:!1,depthWrite:!1,...D}),v=p(`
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
    }`,{tScene:{value:d.texture},uTexel:{value:new Je},uThresh:{value:1.7}}),x=p(`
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
    }`,{tSrc:{value:null},uTexel:{value:new Je}}),g=p(`
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGain;
    void main(){
      vec2 t = uTexel;
      vec3 o = texture2D(tSrc, vUv).rgb*4.0;
      o += (texture2D(tSrc, vUv+vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv-vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv+vec2(0.0,t.y)).rgb + texture2D(tSrc, vUv-vec2(0.0,t.y)).rgb)*2.0;
      o += texture2D(tSrc, vUv+t).rgb + texture2D(tSrc, vUv-t).rgb + texture2D(tSrc, vUv+vec2(t.x,-t.y)).rgb + texture2D(tSrc, vUv+vec2(-t.x,t.y)).rgb;
      gl_FragColor = vec4(o/16.0*uGain, 1.0);
    }`,{tSrc:{value:null},uTexel:{value:new Je},uGain:{value:1}},{blending:Sn,transparent:!0}),m=40,b=new Is(new Uint8Array(m*m*m*4),m,m,m);b.format=cn,b.minFilter=b.magFilter=Ot,b.unpackAlignment=1,b.needsUpdate=!0;let R=new Promise((f,w)=>{let D=new Image;D.onload=()=>{let S=document.createElement("canvas");S.width=m,S.height=m*m;let N=S.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});N.drawImage(D,0,0),b.image.data.set(N.getImageData(0,0,m,m*m).data),b.needsUpdate=!0,f()},D.onerror=()=>w(new Error("agx.webp")),D.src="./agx.webp"}),E=p(`
    ${zt}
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
    }`,{tScene:{value:d.texture},tBloom:{value:u[0].texture},tCube:{value:b},uAnswer:{value:new Je},uAnswerT:{value:new Je(9,9)},uHeat:{value:new et(.5,.5,0,0)},uBloomAt:{value:new et(.5,.5,0,0)},uWords:{value:Array.from({length:6},()=>new et)},uAspect:{value:1.6},tDepth:{value:d.depthTexture},uLensAt:{value:new et(.5,.5,.3,12.9)},uTexel:{value:new Je(1/2160,1/1350)},...e,uBloom:{value:Number(new URLSearchParams(location.search).get("pbloom")??.06)},uExposure:{value:1}}),T=p(`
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
    }`,{tSrc:{value:h.texture},uTexel:{value:new Je},uGrain:{value:.012},uSeed:{value:0},uFxaa:{value:1}}),_=(f,w)=>{s.material=f,i.setRenderTarget(w),i.render(s,r)};return{ready:R,sceneTarget:d,comp:E.uniforms,final:T.uniforms,bright:v.uniforms,get width(){return c},get height(){return o},setSize(f,w){c=f|0,o=w|0,d.setSize(c,o),h.setSize(c,o);let D=c>>1,S=o>>1;for(let N=0;N<l;N++)u[N].setSize(Math.max(2,D),Math.max(2,S)),D>>=1,S>>=1;v.uniforms.uTexel.value.set(1/c,1/o),T.uniforms.uTexel.value.set(1/c,1/o),E.uniforms.uTexel.value.set(1/c,1/o),E.uniforms.uAspect.value=c/o},render(f,w){_(v,u[0]);for(let D=1;D<l;D++)x.uniforms.tSrc.value=u[D-1].texture,x.uniforms.uTexel.value.set(1/u[D-1].width,1/u[D-1].height),_(x,u[D]);for(let D=l-1;D>0;D--)g.uniforms.tSrc.value=u[D].texture,g.uniforms.uTexel.value.set(1/u[D].width,1/u[D].height),g.uniforms.uGain.value=1,_(g,u[D-1]);_(E,h),T.uniforms.uSeed.value=w%1024/1024*7+.37,_(T,null)},dispose(){[d,h,...u].forEach(f=>f.dispose()),n.dispose()}}}var Fh=1,ov=3.6;function Uh(i=.25){let e={t:0,flow:0,rate:Fh,base:Fh,shed:.1,bulge:0,lastFlick:-10,glow:1,imp:[0,1,2,3,4,5].map(()=>({pos:new F(0,3.6,0),vel:new F,t0:-100,amp:0})),impNext:0,impLastT:-10,impLast:new F(99,99,99)};return e.step=t=>{e.t+=t;let n=e.base*(1+.12*Math.sin(e.t*.37));e.rate+=(n-e.rate)*t/(e.rate>n?2.4:1.2),e.flow+=e.rate*t*4.6;let s=Math.min(Math.max((e.rate-e.base-.2)/2,0),1),r=.1+.5*s;e.shed+=(r-e.shed)*t*(r>e.shed?4:.7),e.bulge+=(s-e.bulge)*t*5,e.glow=1+.3*s},e.impStrength=t=>{let n=e.imp[t],s=e.t-n.t0,r=s/(e.heal||1);if(s<0||r>5)return 0;let a=r<2.5?.7*(1-Math.pow(1-r/2.5,2)):.7+.3*((r-2.5)/2.5);return n.amp*Math.min(s/.15,1)*(1-a)},e.pointer=(t,n,s,r=!0,a=1)=>{let l=n.length();if(!r)return!1;if(e.t-e.impLastT>.07&&(t.distanceTo(e.impLast)>.22||e.t-e.impLastT>.3)&&l>.15){let c=e.imp[e.impNext];e.impNext=(e.impNext+1)%e.imp.length,c.pos.copy(t),c.vel.copy(n).multiplyScalar(1/Math.max(l,.001)).multiplyScalar(Math.min(l*.09,.9)),c.t0=e.t,c.amp=Math.min(.35+l*.07,1.25)*(s?1.4:1)*a,e.impLastT=e.t,e.impLast.copy(t)}return l>8.5&&e.t-e.lastFlick>.35?(e.flick(l),!0):!1},e.flick=t=>{e.rate=Math.min(Math.max(e.rate,e.base)+Math.min(Math.max(t*.07,.7),1.7),ov),e.lastFlick=e.t},e}function Fo(i,e,t,n){i=(i%360+360)%360;let s=(1-Math.abs(2*t-1))*e,r=s*(1-Math.abs(i/60%2-1)),a=t-s/2,l=i<60?s:i<120?r:i<240?0:i<300?r:s,c=i<60?r:i<180?s:i<240?r:0,o=i<120?0:i<180?r:i<300?s:r;return n[0]=Math.pow(l+a,2.2),n[1]=Math.pow(c+a,2.2),n[2]=Math.pow(o+a,2.2),n}var zo={open:{cold:[[218,.9,.6,200,1,6.5],[208,.85,.63,262,1,6],[222,.6,.5,210,.5,4],[213,.95,.61,38,1,7],[226,.8,.6,200,.92,5.5]],hot:[[20,1,.56,214,1,6],[30,.8,.66,12,1,5],[14,1,.55,40,1,6.6],[16,.9,.42,30,.45,4],[24,1,.57,356,1,6]]},forge:{cold:[[216,.9,.6,205,.95,7],[210,.85,.62,226,.9,7]],hot:[[18,1,.56,210,1,6.4],[32,.75,.68,14,1,4.8],[12,1,.54,34,1,6.6],[16,.9,.42,28,.5,4],[24,1,.57,4,1,6]]},embers:{cold:[[218,.8,.56,205,.85,7],[212,.8,.58,226,.8,7]],hot:[[28,1,.55,8,.86,6.6],[18,1,.5,36,.62,5.2],[33,.95,.59,14,.92,6],[12,.95,.42,30,.45,4.4]]},turn:{cold:[[214,.92,.61,200,1,8],[222,.9,.6,206,1,8]],hot:[[20,1,.56,36,1,8],[13,1,.55,30,1,8]]},night:{cold:[[220,.85,.6,205,1,8],[208,.8,.64,226,1,8],[218,.5,.5,210,.5,4.6],[214,.92,.61,262,.95,7.4],[202,.85,.62,222,1,7.6]],hot:[[24,1,.55,8,.9,8],[16,1,.53,34,.85,8]]},calm:{cold:[[216,.85,.6,205,.78,8],[210,.8,.62,226,.74,8],[220,.6,.5,210,.48,5]],hot:[[22,1,.55,8,.78,8],[15,1,.53,32,.74,8],[20,.95,.43,30,.46,5]]}},P1=Object.keys(zo),bc="open",Hh=(i,e,t)=>({key:i,soft:e,cross:t,i:0,at:-99,from:null,now:null,name:"open"}),Vh=Hh("cold",!0,1.8),Gh=Hh("hot",!1,.18),Bo=(i,e,t)=>{i.from=i.now?i.now.slice():null,i.i=e,i.at=t},lv={bench:"embers",road:"embers",tide:"night",notes:"night",rest:"calm",contact:"calm",torqwars:"forge",top:"open"},Wh=i=>{bc=zo[i]?i:lv[i]||"open"},Oh=()=>({a:[0,0,0],b:[0,0,0],c:[0,0,0],hot:[0,0,0],k:1,h:0,s:1,state:0,lift:0}),Mc={p:Oh(),m:Oh()},Bh=(i,e,t)=>{let n=e-i;return n>180&&(n-=360),n<-180&&(n+=360),i+n*t};function zh(i,e,t,n){e<i.at-1&&(i.at=e,i.from=null,i.now=null),i.name!==bc&&e-i.at>(i.soft?.5:.52)&&(i.soft||Tr(e))&&(i.name=bc,Bo(i,0,e));let s=zo[i.name][i.key];i.at<-50&&Bo(i,0,e),e-i.at>s[i.i%s.length][5]&&(i.soft||Tr(e))&&Bo(i,(i.i+1)%s.length,e);let r=s[i.i%s.length],a=Math.min((e-i.at)/i.cross,1),l=i.from?i.soft?a*a*(3-2*a):1-Math.pow(1-a,3):1,c=i.from||r,o=[Bh(c[0],r[0],l),c[1]+(r[1]-c[1])*l,c[2]+(r[2]-c[2])*l,Bh(c[3],r[3],l),c[4]+(r[4]-c[4])*l];i.now=o;let d=o[0]+(i.soft?n*14:-n*8);return Fo(d,o[1],o[2],t.a),Fo(o[3],i.soft?.92:1,i.soft?.56:.54,t.b),Fo(d,i.soft?o[1]*.92:o[1]*.35,i.soft?Math.min(o[2]+.12,.76):Math.min(o[2]+.2,.94),t.c),Fo(i.soft?24:o[0],i.soft?.9:1,i.soft?.6:.58,t.hot),t.k=o[4],t.h=d,t.s=o[1],t.state=i.i,t.lift=0,t}var kh=.52,Uo=-9;function Tr(i,e){return i<Uo&&(Uo=i-kh),!e&&i-Uo<kh?!1:(Uo=i,!0)}function Xh(i,e=0){return zh(Vh,i,Mc.p,e),zh(Gh,i,Mc.m,e),Mc}var Sc=-9;function qh(i,e){if(e-Sc<.7&&e>=Sc)return;Sc=e;let t=i==="metal"?Gh:Vh;e-t.at<1.2||!t.soft&&!Tr(e)||Bo(t,(t.i+1)%zo[t.name][t.key].length,e)}var wc=-1,pi=i=>`rgb(${Math.round(Math.pow(Math.min(Math.max(i[0],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[1],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[2],0),1),1/2.2)*255)})`,Oo=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t];function Yh(i,e,t){if(t-wc<.15&&t>=wc)return null;wc=t;let n=document.documentElement.style,s={p1:pi(i.p.a),p2:pi(i.p.b),p3:pi(i.p.c),m1:pi(i.m.a),m2:pi(i.m.b),m3:pi(i.m.c),c1:pi(Oo(i.p.a,i.m.a,e)),c2:pi(Oo(i.p.b,i.m.b,e)),c3:pi(Oo(i.p.c,i.m.c,e)),hot:pi(Oo(i.p.hot,i.m.hot,e))};for(let r in s)n.setProperty("--"+r,s[r]);return n.setProperty("--w",e.toFixed(3)),s}var ko="bg.music";var Ho=["piano","metal"],Li=(i,e=0,t=1)=>Math.min(t,Math.max(e,+i||0));function Zh(i={}){let e={piano:i.piano||"",metal:i.metal||""},t=i.target??-20,n=i.map||null,s={piano:i.lufs?.piano??n?.piano.lufs??-20,metal:i.lufs?.metal??n?.metal.lufs??-10},r=i.metalTrim??-1.5,a=i.offset||0,l=i.veil??!!n,c=i.follow??.7,o=i.storage===null?null:i.storage||ze(),d=new Set,h={piano:!1,metal:!1},u={state:"checking",world:Li(i.world??0),off:!1,auto:!1},p=Li(i.volume??.3,0,.3),v=!1,x=0,g=!1,m=!1,b=!1,R=!1,E={},T,_,f,w,D,S={},N=0,Y=0,I=null,G=0,k=u.world,ae=!1,X=0,ne=0,q=0,O=!1,ie=0,W="piano",Se=qe();u.off=!!Se?.off,Se&&Date.now()-Se.at<6*36e5&&Number.isFinite(Se.t)&&(I=Se.t);let $=n?n.p.length-1:0,ce=n?n.metal.end-n.metal.start:0,se=n?n.piano.end-n.piano.start:0;function de(U){if(!n)return U-a;let ee=(U-n.metal.start)/n.beat,C=Math.floor(ee/$),P=ee-C*$,K=Math.min($-1,Math.floor(P));return n.p[K]+(n.p[K+1]-n.p[K])*(P-K)+C*se}function te(U){if(!n)return U+a;let ee=Math.floor((U-n.p[0])/se),C=U-ee*se,P=0,K=$;for(;K-P>1;){let J=P+K>>1;n.p[J]<=C?P=J:K=J}return n.metal.start+(P+(C-n.p[P])/(n.p[P+1]-n.p[P]))*n.beat+ee*ce}function be(U){if(!n)return 1;let ee=(U-n.metal.start)/n.beat,C=(Math.floor(ee)%$+$)%$;return(n.p[C+1]-n.p[C])/n.beat}let Fe=()=>{let U=ke();d.forEach(ee=>{try{ee(U)}catch{}})},ve=U=>{u.state!==U&&(u.state=U,navigator.mediaSession&&(navigator.mediaSession.playbackState=U==="on"?"playing":U==="paused"?"paused":"none"),Fe())},De=U=>S[U].els[S[U].act].currentTime;function Ne(){return g?S.metal&&(W==="metal"||!S.piano)?De("metal"):te(De("piano")):I??(n?n.metal.start:0)}function ke(){let U=Ne(),ee=n?((U-n.metal.start)/n.beat%$+$)%$:0;return{state:u.state,off:u.off,auto:u.auto,world:u.world,time:U,bar:n?Math.floor(ee/12)+1:0,lead:G,has:{...h}}}function ze(){try{let U=window.localStorage;return U.getItem(ko),U}catch{return null}}function qe(){try{return JSON.parse(o.getItem(ko))}catch{return null}}function ct(U){q=performance.now();let ee=u.off;u.off=U??qe()?.off??u.off;try{o.setItem(ko,JSON.stringify({off:u.off,t:+Ne().toFixed(2),at:Date.now()}))}catch{}u.off!==ee&&Fe()}let tt=(async()=>{let U=Ho.filter(ee=>e[ee]);return await Promise.all(U.map(async ee=>{if(i.probe===!1){h[ee]=!0;return}try{let C=await fetch(e[ee],{method:"HEAD"});h[ee]=C.ok||C.status===405}catch{h[ee]=!1}})),ve(h.piano||h.metal?"off":"none"),u.state!=="none"})(),st=()=>Ho.filter(U=>S[U]),it=()=>!!(S.piano&&S.metal),_t=U=>({piano:it()?Math.cos(U*Math.PI/2):1,metal:it()?Math.sin(U*Math.PI/2):1}),St=U=>!l||!it()||U>=.97?2e4:200*100**U;function wt(){T||(T=new(window.AudioContext||window.webkitAudioContext))}function B(){wt(),_=T.createGain(),_.gain.value=0,f=T.createGain();let U=T.createWaveShaper(),ee=4097,C=.45,P=.7,K=new Float32Array(ee);for(let j=0;j<ee;j++){let Ee=j/(ee-1)*2-1,xe=Math.abs(Ee);K[j]=Math.sign(Ee)*(xe<=C?xe:C+(P-C)*Math.tanh((xe-C)/(P-C)))}U.curve=K,U.oversample="4x",f.connect(U).connect(_),(i._tap&&i._tap(_,T)||_).connect(T.destination);let z=u.world>.5&&h.metal||!h.piano?"metal":"piano";for(let j of Ho){if(!h[j])continue;let Ee={name:j,els:[],eg:[],act:0,armed:0,start:n?n[j].start:0,end:n?n[j].end:0,pads:!!(n&&n.post>0)};Ee.trim=T.createGain(),Ee.base=Math.min(4,10**((t-s[j]+(j==="metal"?r:0))/20)),Ee.trim.gain.value=Ee.base,Ee.wg=T.createGain();for(let xe=0;xe<(Ee.pads?2:1);xe++){let Re=new Audio;new URL(e[j],location.href).origin!==location.origin&&(Re.crossOrigin="anonymous"),Re.preload=xe?"none":"auto",j===z&&(Re.src=e[j]);let je=T.createGain();je.gain.value=xe?0:1,T.createMediaElementSource(Re).connect(je).connect(Ee.trim),Re.addEventListener("error",()=>{S[j]!==Ee&&E[j]!==Ee||(Ee===S[j]&&Re===Ee.els[Ee.act]&&(Ee.tries=(Ee.tries||0)+1)<=3?setTimeout(()=>fe(Ee,Re),700*Ee.tries):yt(j))}),Re.addEventListener("ended",()=>Nt(Ee,Re)),Ee.els.push(Re),Ee.eg.push(je)}if(j==="metal"?(w=T.createBiquadFilter(),w.type="lowpass",w.Q.value=.5,Ee.trim.connect(w).connect(Ee.wg)):Ee.trim.connect(Ee.wg),Ee.wg.connect(f),j!==z){Ee.wg.gain.value=0,E[j]=Ee;continue}D=T.createAnalyser(),D.fftSize=2048,Ee.trim.connect(D),S[j]=Ee}let _e=_t(u.world);for(let j of st())S[j].wg.gain.value=_e[j];w&&(w.frequency.value=St(u.world));let Ae=navigator.mediaSession;if(Ae)try{Ae.setActionHandler("play",()=>Z()),Ae.setActionHandler("pause",()=>ye()),kt()}catch{}}function kt(){let U=navigator.mediaSession,ee=i.meta?.[u.world>=.5?"metal":"piano"];U&&window.MediaMetadata&&(U.metadata=new MediaMetadata({title:ee?.title||document.title,artist:ee?.artist||""}))}function gt(){for(let U of Ho){let ee=E[U];if(!ee||ee.els[0].src)continue;let C=ee.els[0];C.addEventListener("canplay",()=>{if(E[U]!==ee)return;if(delete E[U],g){let K=U==="metal"?Ne():de(Ne());K>=0&&(C.currentTime=K)}if(S[U]=ee,u.state==="on"){C.play().catch(()=>{});let K=ee.els[1];ee.pads&&K.play().then(()=>{ee.els[ee.act]!==K&&!ee.armed&&K.pause()},()=>{})}let P=_t(u.world);for(let K of st())S[K].wg.gain.setTargetAtTime(P[K],T.currentTime,.4);w&&w.frequency.setTargetAtTime(St(u.world),T.currentTime,.4),Fe()},{once:!0});for(let P of ee.els)P.src=e[U];C.load()}}function yt(U){if(h[U]=!1,delete E[U],S[U])for(let C of S[U].els)try{C.pause()}catch{}if(delete S[U],!S.piano&&!S.metal){N++,clearInterval(Y),T&&T.suspend(),ve("none");return}let ee=_t(u.world);for(let C of st())S[C].wg.gain.setTargetAtTime(ee[C],T.currentTime,.05);w&&w.frequency.setTargetAtTime(St(u.world),T.currentTime,.05),Fe()}function fe(U,ee){if(S[U.name]!==U)return;let C=ee.currentTime||U.at||0,P=u.state;U.at=C,P==="on"&&ye("line"),ee.load(),C&&(ee.currentTime=C),(P==="on"||v)&&Z("auto")}function Nt(U,ee){if(!(u.state!=="on"||ee!==U.els[U.act])){if(O){ee.currentTime=0,ee.play().catch(()=>{});return}if(U.pads){ee.currentTime=U.start,ee.play().catch(()=>{});return}if(!(U.name!==W&&it()))for(let C of st()){let P=S[C].els[0];P.currentTime=C==="metal"&&S.piano?Math.max(0,a):0,P.play().catch(()=>{})}}}function Ze(U,ee,C){let P=new Float32Array(D.fftSize),K=performance.now(),J=()=>{if(U!==N||performance.now()-K>4e3)return;D.getFloatTimeDomainData(P);let z=0;for(;z<P.length&&Math.abs(P[z])<1e-5;)z++;if(z===P.length){requestAnimationFrame(J);return}let _e=(ee.currentTime-C)/(ee.playbackRate||1)-(P.length-z)/T.sampleRate;z>0&&_e>-.05&&_e<.8&&(G=Math.max(0,_e))};J()}let $e=(U,ee)=>{ee=Li(ee,.5,2),(ee===1?U.playbackRate!==1:Math.abs(U.playbackRate-ee)>.0015)&&(U.playbackRate=ee)};function A(){if(u.state!=="on")return;let U=performance.now(),ee=Math.min(.3,(U-(X||U))/1e3);if(X=U,U-q>2e3&&ct(),O)return;if(ae){let Ee=u.world-k,xe=ee/2.5;k=Math.abs(Ee)<=xe?u.world:k+Math.sign(Ee)*xe,k===u.world&&(ae=!1)}else ie||(k=u.world);let C=Li((k-.15)/.7),P=C*C*(3-2*C);it()?W=W==="piano"?k>.55?"metal":"piano":k<.45?"piano":"metal":W=S.piano?"piano":"metal";let K=S[W],J=it()?S[W==="piano"?"metal":"piano"]:null,z=K.els[K.act];if(T.state!=="running"||z.paused&&!z.ended){ne=ne||U,U-ne>700&&(ne=0,ye("outside"));return}if(ne=0,z.paused||z.seeking)return;let _e=Ne(),Ae=be(_e),j={piano:P===0?1:Ae**P,metal:P===1?1:Ae**(P-1)};if($e(z,j[W]),J){let Ee=J.els[J.act];if(!Ee.seeking&&Ee.readyState>=3){let xe=W==="metal"?de(z.currentTime):te(z.currentTime),Re=J.end-J.start,je=Ee.currentTime-xe;Re>0&&(je-=Math.round(je/Re)*Re);let Tt=J.wg.gain.value>.06;if(Ee.paused&&Ee.play().catch(()=>{}),Math.abs(je)>(Tt?.4:.15)){let ht=Ee.currentTime-je+.03;if(Re>0){for(;ht>=J.end+(n?n.post:0)-.4;)ht-=Re;for(;ht<J.start-(n?n.pre:0);)ht+=Re}ht>=0&&ht<(Ee.duration||1e9)&&(Ee.currentTime=ht),J.armed=0,$e(Ee,j[J.name])}else $e(Ee,j[J.name]*(1-Li(je*1.3,-.12,.12)))}}if(n&&n.d&&S.metal&&c){let Ee=(((_e-n.metal.start)/n.beat/12-.5)%n.bars+n.bars)%n.bars,xe=Math.floor(Ee),Re=Ee-xe,je=Li(c*(n.d[xe]*(1-Re)+n.d[(xe+1)%n.bars]*Re),-5,4);S.metal.trim.gain.setTargetAtTime(S.metal.base*10**(je/20),T.currentTime,.5)}for(let Ee of st())S[Ee].pads&&y(S[Ee])}function y(U){let ee=U.els[U.act],C=U.els[1-U.act],P=U.end-U.start,K=ee.currentTime;if(K<U.end-1)return;let J=T.currentTime;if(!U.armed){C.playbackRate=ee.playbackRate;try{C.currentTime=K-P+.02}catch{return}C.play().catch(()=>{}),U.armed=performance.now();return}if(C.seeking||C.paused)return;let z=C.currentTime-(K-P),_e=K>U.end+n.post-.45;if($e(C,ee.playbackRate*(1-Li(z*1.5,-.12,.12))),!(_e||K>=U.end-.55&&performance.now()-U.armed>350&&Math.abs(z)<.012))return;let Ae=U.eg[U.act].gain,j=U.eg[1-U.act].gain;Ae.setValueAtTime(1,J),Ae.linearRampToValueAtTime(0,J+.04),j.setValueAtTime(0,J),j.linearRampToValueAtTime(1,J+.04),$e(C,ee.playbackRate),U.act=1-U.act,U.armed=0,setTimeout(()=>{U.els[U.act]!==ee&&ee.pause()},200)}function Z(U,ee){let C=U==="auto";if(!C)ct(!1);else if((qe()?.off??u.off)||document.visibilityState==="hidden")return!1;if(u.state==="none"||u.state==="checking")return!1;if(u.state==="on")return!0;try{_||B()}catch{return ve("none"),!1}if((!C||ee)&&(v=!0),v||L())try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let P=++N,K=!g;u.auto=C,u.state==="loading"?Fe():ve("loading"),T.resume().catch(()=>{});for(let xe in E)for(let Re of E[xe].els)Re.src||Re.load();_.gain.cancelScheduledValues(T.currentTime),_.gain.setValueAtTime(0,T.currentTime);let J=st();if(K){let xe=I??(n?n.metal.start:0);n&&!(xe>=n.metal.start&&xe<n.metal.end)&&(xe=n.metal.start);for(let Re of J){let je=Re==="metal"?xe:de(xe);if(je>.01&&Math.abs(S[Re].els[0].currentTime-je)>.05)try{S[Re].els[0].currentTime=je}catch{}}}if(K){for(let xe of J)if(S[xe].pads){let Re=S[xe].els[1];Re.play().then(()=>{(!S[xe]||S[xe].els[S[xe].act]!==Re&&!S[xe].armed)&&Re.pause()},()=>{})}}let z=J.map(xe=>S[xe].els[S[xe].act]),_e=setTimeout(()=>{if(P!==N||u.state!=="loading"||T.state!=="running")return;let xe=st().filter(Re=>S[Re].els[S[Re].act].readyState<3);xe.length!==st().length&&(xe.forEach(yt),u.state==="loading"&&Ae())},9e3),Ae=()=>{if(clearTimeout(_e),P!==N||!st().length)return;let xe=S.piano?.els[0],Re=S.metal?.els[0];if(O=!n&&!!(xe&&Re)&&!(i.sync??Math.abs((xe.duration||0)-(Re.duration||0))<3),O)for(let qt of st())S[qt].els[0].loop=!0;else if(it()){let qt=S.metal.els[S.metal.act],Lt=te(De("piano"));Math.abs(qt.currentTime-Lt)>.05&&Lt>=0&&(qt.currentTime=Lt)}let je=T.currentTime;_.gain.setValueAtTime(0,je);let Tt=(x-performance.now())/1e3,ht=Tt>-2&&x?Math.min(1.6,Math.max(.5,Tt)):1.6;_.gain.linearRampToValueAtTime(p*.35,je+ht*.5),_.gain.linearRampToValueAtTime(p,je+ht),g=!0,k=u.world,W=it()?k>.5?"metal":"piano":st()[0],X=0,clearInterval(Y),Y=setInterval(A,80),ve("on"),ct(),gt()},j=z[0].currentTime,Ee=()=>Promise.all(z.map(xe=>xe.play().then(()=>!0,Re=>Re&&Re.name==="NotAllowedError"?"no":!1))).then(async xe=>{if(P!==N)return;let Re=!xe.includes("no");if(Re&&xe.includes(!1)){setTimeout(()=>{P===N&&u.state==="loading"&&Ee()},250);return}let je=performance.now();for(;Re&&T.state!=="running";){if(await Promise.race([T.resume().catch(()=>{}),new Promise(Tt=>setTimeout(Tt,120))]),P!==N)return;!v&&performance.now()-je>500&&(Re=!1)}if(P===N){if(!Re){clearTimeout(_e);for(let Tt of z)Tt.pause();v||T.suspend(),ve("off");return}u.state==="loading"&&Ae()}});return Ee(),Ze(P,z[0],j),!0}function ye(U){if(U||(ct(!0),v=!1),u.state!=="on"&&u.state!=="loading")return;let ee=++N;clearInterval(Y),U!=="other"&&ct();let C=T.currentTime;_.gain.cancelScheduledValues(C),_.gain.setValueAtTime(_.gain.value,C),_.gain.linearRampToValueAtTime(0,C+.6),ve("paused"),setTimeout(()=>{if(ee===N){for(let P of st()){let K=S[P];for(let J of K.els)J.pause();K.armed=0,K.eg.forEach((J,z)=>{J.gain.cancelScheduledValues(0),J.gain.value=z===K.act?1:0})}T.suspend()}},.6*1e3+30)}let oe=()=>u.state==="on"||u.state==="loading"&&!u.auto?(ye(),!1):Z(),Pe=()=>[f.gain,...st().map(U=>S[U].wg.gain),...w?[w.frequency]:[]];function Ie(){if(clearTimeout(ie),ie=0,!_)return;let U=T.currentTime;for(let ee of Pe())ee.cancelScheduledValues(U),ee.setValueAtTime(ee.value,U);f.gain.setTargetAtTime(1,U,.01)}function ge(U){if(u.world=Li(U),ae=!1,!_)return;Ie();let ee=_t(u.world);for(let C of st())S[C].wg.gain.setTargetAtTime(ee[C],T.currentTime,.05);w&&w.frequency.setTargetAtTime(St(u.world),T.currentTime,.05)}function me(U=0){if(u.state!=="on"||!st().length)return-1;if(n){let z=S.metal?S.metal.els[S.metal.act]:null,_e=Ne()-G,Ae=z?z.playbackRate:1/be(_e),j=(_e-n.metal.start)/n.beat;for(let Ee of[1,.5]){let xe=Math.ceil(j/Ee-1e-6)*Ee,Re=(xe-j)*n.beat/Ae*1e3;if(Re<U&&(Re+=Ee*n.beat/Ae*1e3),Re<=300)return Re}return-1}let ee=i.crossings,C=S.piano?.els[0]||S.metal?.els[0];if(!ee)return-1;let P=C.currentTime-G,K=P+U/1e3,J=-1;if(Array.isArray(ee))J=ee.find(z=>z>=K)??-1;else if(ee.bpm>0){let z=60/ee.bpm,_e=ee.first||0;J=_e+Math.ceil((K-_e)/z-1e-6)*z}return J<0?-1:(J-P)*1e3}function Te(U){let ee=U==="metal"||U===1||U===!0,C=ee?1:0;if(!_||u.state!=="on")return ge(C),k=C,kt(),Fe(),ee?.08*1e3:0;Ie(),u.world=C,kt();let P=T.currentTime,K=_t(C),J=me(ee?.08*1e3:0);(J<0||J>300)&&(J=ee?.08*1e3:0);let z=P+J/1e3;if(ee){let _e=Math.max(P,z-.08);f.gain.cancelScheduledValues(P),f.gain.setValueAtTime(1,_e),f.gain.linearRampToValueAtTime(.03,_e+.02),f.gain.setValueAtTime(.03,z),f.gain.linearRampToValueAtTime(1,z+.006);for(let Ae of st()){let j=S[Ae].wg.gain;j.cancelScheduledValues(P),j.setValueAtTime(j.value,P),j.setValueAtTime(K[Ae],z)}w&&(w.frequency.cancelScheduledValues(P),w.frequency.setValueAtTime(w.frequency.value,P),w.frequency.setValueAtTime(2e4,z)),ae=!1,ie=setTimeout(()=>{ie=0,k=1},Math.max(0,J-40))}else{let Ae=it()?Math.acos(Li(S.piano.wg.gain.value))/(Math.PI/2):0;for(let j of st()){let Ee=new Float32Array(64),xe=S[j].wg.gain;for(let Re=0;Re<64;Re++)Ee[Re]=_t(Ae+(C-Ae)*(Re/63))[j];xe.cancelScheduledValues(P),xe.setValueAtTime(xe.value,P);try{xe.setValueCurveAtTime(Ee,z+.001,2.5)}catch{xe.setTargetAtTime(K[j],z,.6)}}w&&(w.frequency.cancelScheduledValues(P),w.frequency.setValueAtTime(Math.min(2e4,w.frequency.value),z),w.frequency.exponentialRampToValueAtTime(St(0),z+2.5)),k=Ae,ae=!0}return Fe(),J}let Oe=()=>tt.then(()=>{u.state!=="on"&&u.state!=="loading"&&Z("auto")}),L=()=>!!navigator.userActivation?.hasBeenActive,pe=["pointerdown","pointerup","touchend","click","keydown"];function Me(U){U.target?.closest?.("[data-sound]")||U.type==="keydown"&&(U.key==="Escape"||U.metaKey||U.ctrlKey||U.altKey)||U.button>0||U.type==="pointerdown"&&U.pointerType!=="mouse"||U.type!=="click"&&navigator.userActivation&&!L()||u.state==="on"||u.off||u.state==="loading"&&v&&T?.state==="running"||Z("auto",!navigator.userActivation||L())}function Ce(U){if(!(m||navigator.connection?.saveData)){m=!0;for(let ee of pe)document.addEventListener(ee,Me,{capture:!0,passive:!0});u.off||setTimeout(()=>{if(!u.off)try{wt()}catch{}},i.early===!1?400:0),Promise.resolve(U).then(()=>{R=!0,Oe()})}}return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?(u.state==="on"||u.state==="loading")&&(b=!0,ye("hidden")):(b||R)&&(b=!1,Oe())}),window.addEventListener("pagehide",()=>{u.state==="on"&&ct()}),window.addEventListener("storage",U=>{if(U.key!==ko)return;let ee=!!qe()?.off;ee!==u.off&&(u.off=ee,ee&&ye("other"),Fe())}),{ready:tt,arrive:Ce,play:()=>Z(),pause:()=>ye(),toggle:oe,lands:U=>{x=performance.now()+U},setWorld:ge,flip:Te,nextCrossing:me,get:ke,subscribe(U){return d.add(U),()=>d.delete(U)},_peek:()=>({volume:_?.gain.value??0,ctx:T?.state,at:Ne(),lead:W,tw:k,tracks:Object.fromEntries(st().map(U=>[U,{t:De(U),rate:S[U].els[S[U].act].playbackRate,act:S[U].act,armed:!!S[U].armed}])),err:it()?De("piano")-de(De("metal"))-Math.round((De("piano")-de(De("metal")))/(se||1e9))*(se||0):0})}}var cv=`#bg-sound{position:fixed;right:calc(8px + env(safe-area-inset-right,0px));bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:2147483000;box-sizing:border-box;width:44px;height:44px;min-width:44px;min-height:44px;margin:0;padding:0;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(6,7,15,.72);color:#eef0ff;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#bg-sound[hidden]{display:none}
#bg-sound svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
#bg-sound .bg-on,#bg-sound[aria-pressed="true"] .bg-off{display:none}
#bg-sound[aria-pressed="true"] .bg-on{display:inline}
#bg-sound:focus-visible{outline:3px solid currentColor;outline-offset:2px}
@media print{#bg-sound{display:none}}
@media (forced-colors:active){#bg-sound{background:Canvas;color:CanvasText;border:1px solid CanvasText}}`,uv='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9.5h3.5L12.5 5v14l-5-4.5H4z"/><path class="bg-on" d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2"/><path class="bg-off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';function Kh(i,e={}){if(!document.getElementById("bg-sound-css")){let r=document.createElement("style");r.id="bg-sound-css",r.textContent=cv,document.head.append(r)}let t=document.createElement("button");t.type="button",t.id="bg-sound",t.className="music-btn",t.dataset.sound="",t.setAttribute("aria-label",e.label||"Sound"),t.innerHTML=uv;let n=r=>{t.hidden=r.state==="none"||r.state==="checking",t.setAttribute("aria-pressed",String(r.state==="on"||r.state==="loading"&&!r.auto)),t.dataset.state=r.state};t.addEventListener("click",()=>i.toggle());let s=i.subscribe(n);return n(i.get()),{el:t,destroy(){s(),t.remove()}}}var $h={loop:159.99709750566893,beat:.47618183781449086,bars:28,pre:1,post:1.6,metal:{start:1,end:160.99709750566893,lufs:-20.05},piano:{start:1,end:132.1872,lufs:-20.01},p:[1.012,1.558,1.94,2.29,2.628,2.992,3.344,3.691,4.038,4.363,4.723,5.108,5.579,6.064,6.39,6.722,7.072,7.434,7.775,8.137,8.499,8.856,9.199,9.533,9.975,10.406,10.802,11.161,11.529,11.883,12.234,12.729,13.072,13.439,13.756,14.111,14.573,14.989,15.367,15.692,16.075,16.416,16.809,17.199,17.579,18.009,18.438,18.857,19.379,19.776,20.269,20.719,21.101,21.453,21.849,22.205,22.52,22.942,23.478,23.945,24.359,24.75,25.121,25.488,25.841,26.195,26.552,26.902,27.249,27.653,28.059,28.606,28.989,29.503,29.845,30.219,30.596,30.922,31.399,31.842,32.189,32.593,32.936,33.279,33.639,34.23,34.558,34.932,35.276,35.609,36.078,36.455,36.808,37.208,37.626,38.079,38.489,38.973,39.345,39.686,40.055,40.372,40.714,41.085,41.398,41.771,42.128,42.477,42.959,43.415,43.746,44.113,44.511,44.855,45.234,45.603,46.043,46.444,46.856,47.3,47.719,48.107,48.487,48.787,49.126,49.466,49.808,50.159,50.507,50.935,51.413,51.833,52.259,52.615,52.959,53.325,53.705,54.032,54.415,54.735,55.077,55.451,55.836,56.219,56.709,57.149,57.485,57.868,58.227,58.617,58.98,59.437,59.766,60.149,60.492,60.836,61.322,61.659,62.157,62.529,62.895,63.243,63.681,64.05,64.51,64.867,65.249,65.624,66.131,66.67,67.028,67.382,67.736,68.085,68.491,68.833,69.173,69.559,69.969,70.428,70.896,71.184,71.546,71.893,72.254,72.613,72.962,73.362,73.665,74.091,74.477,74.813,75.279,75.769,76.139,76.5,76.835,77.196,77.587,77.933,78.304,78.7,79.095,79.457,79.909,80.391,80.753,81.073,81.466,81.818,82.16,82.522,82.884,83.3,83.686,84.153,84.609,85.037,85.385,85.784,86.139,86.503,86.962,87.346,87.811,88.166,88.547,88.994,89.399,89.83,90.189,90.621,90.939,91.272,91.694,92.104,92.475,92.843,93.182,93.567,94.047,94.526,94.866,95.198,95.548,95.949,96.348,96.735,97.249,97.649,98.004,98.462,98.908,99.432,99.804,100.146,100.511,100.891,101.307,101.728,102.102,102.613,103.036,103.454,103.979,104.499,104.836,105.215,105.591,106.107,106.595,107.076,107.514,107.956,108.289,108.656,109.039,109.46,109.805,110.165,110.512,111,111.494,111.964,112.383,112.788,113.108,113.474,113.819,114.248,114.617,115.018,115.329,115.66,116.035,116.428,116.771,117.154,117.519,117.885,118.369,118.775,119.099,119.47,119.81,120.165,120.539,120.875,121.22,121.649,122.013,122.488,122.849,123.249,123.615,123.983,124.35,124.703,125.163,125.599,125.902,126.298,126.743,127.066,127.546,128.023,128.38,128.805,129.194,129.542,129.933,130.349,130.642,131.056,131.45,131.801,132.187],d:[-4.4,-1.7,.1,-.9,-2,-2,-1.9,1.4,-3.6,-.9,.1,1.1,.4,-1.8,.7,4.4,.2,4.6,-.5,-1.5,-1.2,-1.3,-4.2,-.9,-.2,2.8,.5,-2.8]},ti={text:"Beethoven, Moonlight Sonata, first movement. Recordings by Paul Pitman (Musopen) and DavidKBD.",href:"https://davidkbd.itch.io/concerto-vol2-classical-music-turned-to-metal-assets-pack",linkText:"DavidKBD"},Jh={piano:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: Paul Pitman (Musopen)"},metal:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: DavidKBD"}};function hv(i){let e=ti.linkText?ti.text.lastIndexOf(ti.linkText):-1;if(e>=0&&ti.href){let t=document.createElement("a");t.href=ti.href,t.rel="noopener",t.textContent=ti.linkText,t.style.cssText="position:relative;z-index:1;display:inline-block;padding:24px 6px 2px;margin:-24px -6px -2px",i.replaceChildren(ti.text.slice(0,e),t,ti.text.slice(e+ti.linkText.length))}else i.textContent=ti.text;i.hidden=!1}function dv(){let i=!!document.querySelector('script[src*="hero.js"]'),e=document.documentElement.classList;return new Promise(t=>{let n=r=>document.readyState==="complete"?setTimeout(t,r):addEventListener("load",()=>setTimeout(t,r),{once:!0});if(!i)return n(400);let s=setInterval(()=>{(document.documentElement.dataset.plates||e.contains("hero-live")||e.contains("hero-still"))&&(clearInterval(s),t())},50);n(3e4)})}function jh(i,e={}){let t=e.base===void 0?"./":e.base,n=window.builderguyMusic||null;try{if(!n){let r=0;try{r=localStorage.getItem("builderguy.world")==="metal"?1:0}catch{}n=Zh({piano:t+"audio/piano.mp4",metal:t+"audio/metal.mp4",map:$h,meta:Jh,world:r,probe:!1}),window.builderguyMusic=n,window.__music=n,r&&n.setWorld(1)}i&&!document.getElementById("bg-sound")&&document.body.append(Kh(n).el);let s=new Set(document.querySelectorAll("[data-music-credit]"));e.credit&&s.add(e.credit),s.forEach(hv),e.follow!==!1&&document.addEventListener("world",r=>{let a=r.detail||{};try{a.moving?n.setWorld(a.w):n.flip(a.world==="metal"?"metal":"piano")}catch{}}),document.addEventListener("room:light",r=>n.lands(r.detail.ms)),n.arrive(dv())}catch{return null}return n}function fv(i,e,t){let n=[],s=Math.PI/180,r=0,a=(o,d,h,u)=>n.push({ang:o,thick:d,k:h,note:r,back:!!u,x:Math.sin(o)*i,z:Math.cos(o)*i,y0:e,y1:t}),l=o=>Math.sin(o*12.9898)*43758.5453%1*.5,c=-74*s;for(let o=0;o<5;o++)a(c,.02-o*.0012,o/30),r++,c+=(8.4-o*.7+l(o)*1.2)*s;for(let o=0;o<3;o++){for(let d=0;d<2;d++)a(c+d*1.1*s,.012-o*8e-4,(5+o*2)/30);r++,c+=(5.6+l(o+9)*.9)*s}c=22*s;for(let o=0;o<3;o++){for(let d=0;d<2;d++)a(c+d*1.05*s,.0105-o*7e-4,(12+o*2)/30);r++,c+=(5.8+l(o+14)*.8)*s}for(let o=0;o<5;o++){for(let d=0;d<3;d++)a(c+d*.85*s,.0075-o*5e-4,(18+o*3)/30);r++,c+=(4.6-o*.15+l(o+21)*.6)*s}for(let o=0;o<6;o++)a((122+o*23+l(o+40)*8)*s,.014-o*.001,.15+o*.12,!0),r++;return n}var pv=`
  ${zt}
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
  }`,mv=`
  ${zt}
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
  }`;function Qh(i,{R:e=2.3,y0:t=1.45,y1:n=5.9}={}){let s=fv(e,t,n),r=s.length,a=56,l=new Ln,c=new Float32Array((a+1)*2*3),o=[];for(let de=0;de<=a;de++)if(c.set([-.5,de/a,0,.5,de/a,0],de*6),de<a){let te=de*2;o.push(te,te+1,te+2,te+1,te+3,te+2)}l.setAttribute("position",new At(c,3)),l.setIndex(o);let d=new Float32Array(r*4),h=new Float32Array(r*4),u=new Float32Array(r*4),p=new Float32Array(r*4);s.forEach((de,te)=>{d.set([de.x,de.z,de.thick*.5,de.k>1?1:de.k],te*4),h.set([de.y0,de.y1,te*.618%1*6.283,de.back?1:0],te*4),u[te*4]=-99,p[te*4]=-99}),l.setAttribute("aBase",new Wt(d,4)),l.setAttribute("aSpan",new Wt(h,4));let v=new Wt(u,4),x=new Wt(p,4);v.setUsage(hi),x.setUsage(hi),l.setAttribute("aPl0",v),l.setAttribute("aPl1",x),l.instanceCount=r;let g={...i,uPxM:{value:.001},tEnv:{value:null},uHasEnv:{value:0},uHand:{value:new et(0,0,0,1.6)}},m=new Rt(l,new Et({uniforms:g,vertexShader:pv,fragmentShader:mv,transparent:!0,depthWrite:!1,side:Qt,blending:Gi,blendSrc:ei,blendDst:Ci,blendSrcAlpha:ei,blendDstAlpha:Ci}));m.frustumCulled=!1,m.renderOrder=6,m.name="strings";let b=360,R=new Kt,E=new Float32Array(b*3),T=new Float32Array(b*3),_=new Float32Array(b*2);for(let de=0;de<b;de++)_[de*2]=-99;R.setAttribute("position",new At(E,3)),R.setAttribute("aVel",new At(T,3)),R.setAttribute("aT",new At(_,2));for(let de of["position","aVel","aT"])R.attributes[de].setUsage(hi);let f=new is(R,new Et({uniforms:g,transparent:!0,depthWrite:!1,blending:Sn,vertexShader:`${zt} attribute vec3 aVel; attribute vec2 aT; uniform float uPxM; varying float vK; varying vec3 vWp;
      void main(){ float age = uTime - aT.x, life = aT.y; vK = age < 0.0 || age > life ? 0.0 : 1.0 - age/life;
        vec3 p = position + aVel*age*exp(-age*1.1) + vec3(0.0, -4.5, 0.0)*age*age; if(p.y < 0.02){ p.y = 0.02; vK *= 0.4; } vWp = p;
        gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); gl_PointSize = max(0.05*vK/(uPxM*max(gl_Position.w, 0.5)), 1.5)*step(0.001, vK); }`,fragmentShader:`${zt} varying float vK; varying vec3 vWp;
      void main(){ if(vK <= 0.0 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; float r = length(gl_PointCoord - 0.5)*2.0; float a = smoothstep(1.0, 0.1, r);
        gl_FragColor = vec4(mix(uHotColM, vec3(1.0, 0.9, 0.7), vK*vK)*a*vK*5.0, 1.0); }`}));f.frustumCulled=!1,f.renderOrder=7;let w=0,D=12,S=new Ln;S.setAttribute("position",new At(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),S.setIndex([0,1,2,0,2,3]);let N=new Float32Array(D*4),Y=new Float32Array(D*4);for(let de=0;de<D;de++)Y[de*4]=-99;let I=new Wt(N,4),G=new Wt(Y,4);I.setUsage(hi),G.setUsage(hi),S.setAttribute("aH0",I),S.setAttribute("aH1",G),S.instanceCount=D;let k=new Rt(S,new Et({uniforms:g,side:Qt,vertexShader:`${zt} attribute vec4 aH0, aH1; varying vec3 vN, vWp; varying float vOn;   // aH0: x, y, z, size   aH1: t0, time to fall, spin
      void main(){ float age = uTime - aH1.x; vOn = step(0.0, age)*step(age, aH1.y);
        float k = age/max(aH1.y, 0.01); vec3 c = aH0.xyz; c.y = mix(aH0.y, 0.0, k*k); c.xz += vec2(sin(age*2.3 + aH1.z), cos(age*1.9 + aH1.z))*0.1*k;
        float a1 = age*5.0 + aH1.z, a2 = age*3.1 + aH1.z*2.0; vec3 q = position*aH0.w*vec3(0.5 + 0.5*position.y, 1.25, 1.0);
        q.yz = mat2(cos(a1), -sin(a1), sin(a1), cos(a1))*q.yz; q.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*q.xz;
        vN = vec3(0.0, sin(a1), cos(a1)); vN.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*vN.xz;
        vWp = c + q; gl_Position = projectionMatrix*viewMatrix*vec4(vWp, 1.0); if(vOn < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`${zt} varying vec3 vN, vWp; varying float vOn;
      void main(){ if(vOn < 0.5 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; vec3 V = normalize(uCamPos - vWp), N = normalize(vN); float f = abs(dot(N, V));
        vec3 col = irid(f*1.3 + vWp.y*0.2)*(0.5 + 3.0*pow(f, 6.0)) + uCoreCol*0.4/(1.0 + dot(uCorePos - vWp, uCorePos - vWp)*0.2);
        gl_FragColor = vec4(applyFogW(col, vWp, 0.0), 1.0); }`}));k.frustumCulled=!1;let ae=0,X=0,ne=new un;ne.name="strings",ne.add(m,f,k);let q=new F,O=new F,ie=new F,W=s.map(()=>({x0:0,y0:0,x1:0,y1:0,ok:!1})),Se=new Float32Array(64).fill(-9),$=null,ce=0;function se(de,te,be,Fe,ve,De,Ne){let ke=s[de],ze=de*4,qe=u[ze]<=p[ze]?u:p,ct=qe===u?v:x;qe[ze]=ve,qe[ze+1]=te,qe[ze+2]=Math.min(Math.max(be,.12),.88),qe[ze+3]=Fe,ct.needsUpdate=!0,ce++;let tt=ke.y0+(ke.y1-ke.y0)*be;if(De){let st=Math.round(7+9*te);for(let it=0;it<st;it++){let _t=w++%b,St=Math.random(),wt=Math.random(),B=Math.random();E.set([ke.x,tt+(St-.5)*.3,ke.z],_t*3),T.set([Math.cos(Fe)*(1.5+3.5*wt)*te+(B-.5)*2.2+ke.x*.5,.6+3.2*St,Math.sin(Fe)*(1.5+3.5*wt)*te+(wt-.5)*2.2+ke.z*.5],_t*3),_.set([ve+B*.05,.35+.6*wt],_t*2)}R.attributes.position.needsUpdate=R.attributes.aVel.needsUpdate=R.attributes.aT.needsUpdate=!0}else if(ve-Se[ke.note]>.25){let st=ae++%D,it=Math.random(),_t=ke.x*(.62+.3*it),St=ke.z*(.62+.3*it)+(ke.back?0:.5),wt=Math.sqrt(2*tt/3.4);N.set([_t,tt,St,.035+.025*it],st*4),Y.set([ve,wt,it*6.28,0],st*4),I.needsUpdate=G.needsUpdate=!0,i.uRing.value[X++%i.uRing.value.length].set(_t,St,ve+wt,.6+.5*te)}Se[ke.note]=ve,Ne&&Ne({metal:De,x:ke.x,y:tt,z:ke.z,amp:te,ang:Fe,note:ke.note})}return{group:ne,list:s,count:r,get plucks(){return ce},project(de,te){g.uPxM.value=2/Math.max(de.projectionMatrix.elements[5]*te,1);for(let be=0;be<r;be++){let Fe=s[be],ve=W[be];q.set(Fe.x,Fe.y0,Fe.z).project(de),O.set(Fe.x,Fe.y1,Fe.z).project(de),ve.ok=q.z<1&&O.z<1,ve.x0=q.x,ve.y0=q.y,ve.x1=O.x,ve.y1=O.y}ie.set(1,0,0).applyQuaternion(de.quaternion)},stroke(de,te,be,Fe,ve,De){if(!$||be-$.t>.25)return $={x:de,y:te,t:be},0;let Ne=[];for(let ze=0;ze<r;ze++){let qe=W[ze];if(!qe.ok)continue;let ct=qe.y1-qe.y0;if(Math.abs(ct)<1e-4)continue;let tt=($.y-qe.y0)/ct,st=(te-qe.y0)/ct,it=qe.x0+(qe.x1-qe.x0)*tt-$.x,_t=qe.x0+(qe.x1-qe.x0)*st-de;if(it>0==_t>0)continue;let St=Math.abs(it)/(Math.abs(it)+Math.abs(_t)+1e-6),wt=tt+(st-tt)*St;wt<.03||wt>.97||Ne.push({i:ze,h:wt,f:St,dir:it>0?1:-1})}Ne.sort((ze,qe)=>ze.f-qe.f);let ke=be-$.t;for(let ze of Ne){let qe=s[ze.i],ct=Math.min(.42+Fe*.55,1.25)*(qe.back?.7:1),tt=Math.atan2(ie.z*ze.dir,ie.x*ze.dir),st=W[ze.i].x0+(W[ze.i].x1-W[ze.i].x0)*ze.h,it=W[ze.i].y0+(W[ze.i].y1-W[ze.i].y0)*ze.h;se(ze.i,ct,ze.h,tt,$.t+ke*ze.f,ve(st,it)>.5,De)}return $.x=de,$.y=te,$.t=be,Ne.length},lift(){$=null},hand(de,te,be,Fe,ve){let De=g.uHand.value,Ne=De.z<.01?1:1-Math.exp(-ve/.09);return De.x+=(de-De.x)*Ne,De.y+=(te-De.y)*Ne,De.z+=(be-De.z)*(1-Math.exp(-ve/.2)),De.w=Fe,De},quiet(de,te,be){let Fe=-1,ve=-1;for(let ze=0;ze<r;ze++){let qe=W[ze],ct=s[ze];if(!qe.ok||ct.back)continue;let tt=(qe.x0+qe.x1)/2;if(Math.abs(tt)>.86)continue;let st=(te(tt,0)>.5?0:1)+Math.random()*.9;st>ve&&(ve=st,Fe=ze)}if(Fe<0)return!1;let De=W[Fe],Ne=(De.x0+De.x1)/2,ke=te(Ne,0)>.5;return se(Fe,ke?.3:.85,.6,Math.atan2(ie.z,ie.x),de,ke,be),!0},setEnv(de){de&&(g.tEnv.value=de,g.uHasEnv.value=1)},inside(de,te){let be=9,Fe=-9,ve=9,De=-9;for(let Ne of W)Ne.ok&&(be=Math.min(be,Ne.x0,Ne.x1),Fe=Math.max(Fe,Ne.x0,Ne.x1),ve=Math.min(ve,Ne.y0),De=Math.max(De,Ne.y1));return de>be&&de<Fe&&te>ve&&te<De},pluck:se}}var Ec={top:{seam:[.5],fx:.5,zoom:1,light:"open",free:1},torqwars:{seam:[.1],fx:.32,zoom:1.32,light:"forge",fy:.46,free:0},road:{seam:[.1],fx:.3,zoom:1.55,light:"embers",free:0},turn:{seam:[.1,.9],fx:.5,zoom:1.12,light:"turn",free:0},notes:{seam:[.9],fx:.68,zoom:1.32,light:"night",fy:.46,free:0},contact:{seam:[.5],fx:.5,zoom:1,light:"calm",free:1},skills:{seam:[.5],fx:.5,zoom:1.12,light:"open",free:0}},Wn=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),gv=i=>(i=Wn(i),i*i*i*(i*(i*6-15)+10)),Tc=i=>(String(i||"").match(/-?\d*\.?\d+/g)||[]).map(Number).filter(e=>Number.isFinite(e));function os(i,e,t,n){if(!(n>0))return i.y;let s=i.T===void 0?e:i.T,r=(e-s)/n;i.T=e;let a=2*r/t,l=i.y-(s-a),c=i.v-r+t*l,o=Math.exp(-t*n);return i.y=e-a+(l+c*n)*o,i.v=r+(i.v-r-t*c*n)*o,i.y}var ed=(i,e)=>{i.y=e,i.v=0,i.T=e};function Ac(i,e,t){if(!i||!i.closest)return!1;if(i.closest("a, button, input, textarea, select, label, summary, [contenteditable]"))return!0;let n=null;try{let a=document.caretRangeFromPoint?document.caretRangeFromPoint(e,t):document.caretPositionFromPoint?document.caretPositionFromPoint(e,t):null;n=a&&(a.startContainer||a.offsetNode)}catch{}if(!n||n.nodeType!==3||!n.textContent.trim()||!n.parentElement)return!1;let s=n.parentElement.closest(".line")||n.parentElement;if(parseFloat(getComputedStyle(s).opacity)<.1)return!1;let r=document.createRange();r.selectNodeContents(n);for(let a of r.getClientRects())if(e>=a.left-8&&e<=a.right+8&&t>=a.top-6&&t<=a.bottom+6)return!0;return!1}var td=24,vv=.62;function Ar(i,e){if(e<=i[0].c)return i[0].v;for(let t=1;t<i.length;t++)if(e<=i[t].c){let n=i[t-1],s=i[t],r=(e-n.c)/Math.max(s.c-n.c,.001),a=gv(r);return n.v+(s.v-n.v)*(n.line?.35*a+.65*r:a)}return i[i.length-1].v}function nd(i=document.documentElement){let e=[...document.querySelectorAll("[data-scene]")].map(O=>{let ie=O.dataset.scene,W=Ec[ie]||Ec.top,Se=ce=>{let se=Tc(O.dataset[ce]);return se.length?se[0]:W[ce]},$=Tc(O.dataset.seam);return $.length===1&&$.push(...Tc(O.dataset.seamTo)),$.length||($=W.seam),ie==="turn"&&$.length<2&&($=W.seam),{el:O,name:ie,seam:$.map(ce=>Wn(ce,0,1)),fx:Se("fx"),fy:Se("fy")??W.fy??.5,zoom:Math.max(Se("zoom"),1),light:O.dataset.light||W.light,free:W.free,top:0,h:1}});e.length||e.push({el:null,name:"top",...Ec.top,fy:.5,top:0,h:1});let t=1,n=0,s=null,r={};for(let O of["seam","fx","fy","zoom","free","pos","lean"])r[O]={y:0,v:0,T:void 0};let a={seam:.5,fx:.5,fy:.5,zoom:1,free:1,pos:0,energy:0,light:e[0].light,scene:e[0].name,moving:!0,dragging:!1,target:null};function l(){t=Math.max(i.clientHeight,1);let O=scrollY;n=Math.max(i.scrollHeight-t,0);for(let ce of e)if(ce.el){let se=ce.el.getBoundingClientRect();ce.top=se.top+O,ce.h=Math.max(se.height,1)}else ce.h=t;f(),m=null,e.sort((ce,se)=>ce.top-se.top);let ie=n+t*.5,W=t*.5,Se=[],$={fx:[],fy:[],zoom:[],free:[]};e.forEach((ce,se)=>{let de=Math.min(.42*t,.45*ce.h),te=Math.min(.2*t,.3*ce.h),be=se===0,Fe=se===e.length-1,ve=be?ce.top:Math.min(ce.top+te,Fe?ie:1/0),De=Fe?Math.max(ce.top+ce.h,ve):Math.max(ce.top+ce.h-de,be?W:ve),Ne=.016,ke=ce.zoom>1.05?.009:0;for(let ze in $){let qe=ze==="zoom"?Ne*ce.zoom:ze==="fy"?-ke:0;$[ze].push({c:ve,v:ze==="zoom"?Math.max(ce[ze]-qe,1):ce[ze]-qe,line:!!qe},{c:De,v:ce[ze]+qe})}ce.seam.length>1?Se.push({c:ce.top+.02*ce.h,v:ce.seam[0],line:!0},{c:ce.top+.98*ce.h,v:ce.seam[1]}):Se.push({c:ve,v:ce.seam[0]},{c:De,v:ce.seam[0]})}),s={...$,seam:Se}}function c(O=scrollY){let ie=Wn(O,0,n),W=ie+t*.5,Se=0;for(;Se<e.length-1&&W>=e[Se+1].top;)Se++;return{seam:Ar(s.seam,W),fx:Ar(s.fx,W),fy:Ar(s.fy,W),zoom:Ar(s.zoom,W),free:Ar(s.free,W),pos:ie/t,scene:e[Se]}}let o={x:.5,has:!1,at:-9,down:!1,id:-1,x0:0,y0:0,s0:.5,drag:!1,off:0,swallow:0},d=e.filter(O=>O.free&&O.el).map(O=>O.el);for(let O of e)O.el&&(O.el.style.touchAction="pan-y pinch-zoom");let h={down:!1,id:-1,x0:0,y0:0,x:0,drag:!1,push:0,y:0,v:0},u=()=>{h.drag&&(o.swallow=performance.now(),i.classList.remove("seam-drag")),h.down=h.drag=!1};function p(O){h.down=!1,!(!O.isPrimary||O.clientX<td||O.clientX>D()-td||Ac(O.target,O.clientX,O.clientY))&&Object.assign(h,{down:!0,id:O.pointerId,x0:O.clientX,y0:O.clientY,x:O.clientX,drag:!1})}function v(O){if(!h.down||O.pointerId!==h.id)return;h.x=O.clientX;let ie=O.clientX-h.x0,W=O.clientY-h.y0;!h.drag&&Math.abs(ie)>10&&Math.abs(ie)>Math.abs(W)*1.3&&(h.drag=!0,h.x0=O.clientX-Math.sign(ie)*4,i.classList.add("seam-drag"))}function x(O){let ie=h.drag?Wn((h.x-h.x0)/D()*.85,-.34,.34):0,W=ie+h.push,Se=h.drag?30:7.5,$=h.drag?1:.5;for(let ce=Math.min(O,.1);ce>1e-5;){let se=Math.min(ce,.004);ce-=se,h.v+=(Se*Se*(W-h.y)-2*$*Se*h.v)*se,h.y+=h.v*se}return h.y}let g=[],m=null,b=-9,R=0,E=0,T=null,_=matchMedia("(hover: none), (pointer: coarse)");function f(){let O=scrollY;g=[...new Set(document.querySelectorAll('[data-pass], .note, #torqwars h2, [data-skill], [data-scene="skills"] li'))].map(ie=>{let W=ie.getBoundingClientRect(),Se=ie.closest("[data-scene]");return{el:ie,c:W.top+O+Math.min(W.height/2,40),side:Se&&Se.dataset.side||"",skill:!!(ie.dataset.skill||Se&&Se.dataset.scene==="skills"),name:ie.dataset.skill||ie.dataset.pass||ie.dataset.place||ie.id||""}}).filter(ie=>ie.el.getClientRects().length)}function w(O){E+=O;let ie=scrollY+vv*t,W=m;if(m=ie,W===null||W===ie||!T||N.on||!_.matches||Math.abs(ie-W)>t*.5)return;let Se=null;for(let se of g)(se.c-W)*(se.c-ie)<=0&&(!Se||Math.abs(se.c-ie)<Math.abs(Se.c-ie))&&(Se=se);if(!Se||E-b<.42)return;b=E;for(let se of g)se.el.classList.toggle("at-line",se===Se);let $=/build/.test(Se.side)?"build":/think/.test(Se.side)?"think":R++%2?"build":"think",ce={el:Se.el,side:$,name:Se.name,skill:Se.skill};T(ce),document.dispatchEvent(new CustomEvent("room:pass",{detail:ce}))}let D=()=>Math.max(i.clientWidth,1);function S(){addEventListener("pointermove",W=>{if(W.pointerType!=="mouse"&&h.down)return v(W);if((W.pointerType==="mouse"||o.down)&&(o.x=Wn(W.clientX/D()),o.has=W.pointerType==="mouse",o.at=performance.now()),!o.down||W.pointerId!==o.id)return;let Se=W.clientX-o.x0,$=W.clientY-o.y0;if(!o.drag&&Math.abs(Se)>8&&Math.abs(Se)>Math.abs($)*1.2){o.drag=!0,o.s0=a.seam,o.x0=W.clientX,i.classList.add("seam-drag");let ce=getSelection&&getSelection();ce&&ce.removeAllRanges&&ce.removeAllRanges()}},{passive:!0}),addEventListener("pointerdown",W=>{if(W.pointerType!=="mouse")return p(W);W.button||!W.isPrimary||a.free<.6||!(W.target.closest&&d.some(Se=>Se.contains(W.target)))||W.target.closest("button, input, textarea, select, p, li, dl")||Object.assign(o,{down:!0,id:W.pointerId,x0:W.clientX,y0:W.clientY,drag:!1,x:Wn(W.clientX/D())})},{passive:!0});let O=()=>{u(),o.drag&&(o.swallow=performance.now(),i.classList.remove("seam-drag")),o.down=o.drag=!1};addEventListener("pointerup",O,{passive:!0}),addEventListener("pointercancel",O,{passive:!0}),addEventListener("blur",O),document.addEventListener("pointerleave",()=>{o.has=!1}),addEventListener("click",W=>{performance.now()-o.swallow<350&&W.detail&&(o.swallow=0,W.preventDefault(),W.stopPropagation())},!0),addEventListener("dragstart",W=>{o.down&&W.preventDefault()});let ie=document.createElement("style");if(ie.textContent=".seam-drag,.seam-drag *{user-select:none!important;-webkit-user-select:none!important;cursor:ew-resize!important}",document.head.append(ie),addEventListener("resize",l),addEventListener("load",l),addEventListener("pageshow",W=>{W.persisted&&(l(),ae())}),window.ResizeObserver){let W=new ResizeObserver(l);W.observe(document.body);for(let Se of e)Se.el&&W.observe(Se.el)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(l)}let N={on:!1,y:0,t0:0,hold:!1},Y=()=>{N.hold&&(N.hold=!1,i.classList.remove("room-jump"))},I=()=>{N.on=!1,Y()};function G(O){if(!O||matchMedia("(prefers-reduced-motion:reduce)").matches)return;let ie=getComputedStyle(O),W=Wn(O.getBoundingClientRect().top+scrollY-(parseFloat(ie.scrollMarginTop)||0)-(parseFloat(getComputedStyle(i).scrollPaddingTop)||0),0,n),Se=c(W);Math.abs(W-scrollY)<t*.3||(Object.assign(N,{on:!0,y:W,t0:performance.now()}),Math.abs(Se.fx-a.fx)+Math.abs(Se.seam-a.seam)>.08&&(N.hold=!0,i.classList.add("room-jump"),setTimeout(Y,500)))}addEventListener("click",O=>{let ie=!O.defaultPrevented&&!O.button&&!O.metaKey&&!O.ctrlKey&&!O.shiftKey&&O.target.closest&&O.target.closest('a[href*="#"]');if(!ie||ie.pathname!==location.pathname||!ie.hash)return;let W=ie.hash.slice(1);try{W=decodeURIComponent(W)}catch{}G(document.getElementById(W))});for(let O of["wheel","touchstart","keydown"])addEventListener(O,()=>{N.on&&performance.now()-N.t0>60&&I()},{passive:!0});{let O=document.createElement("style");O.textContent="main .col,main .split,main .turn{transition:opacity .28s ease}.room-jump main .col,.room-jump main .split,.room-jump main .turn{opacity:0;transition-duration:.09s}",document.head.append(O)}function k(O){a.fx=r.fx.y,a.fy=r.fy.y,a.zoom=r.zoom.y,a.free=Wn(r.free.y),a.pos=r.pos.y,a.seam=Wn(r.seam.y+r.lean.y*a.free+h.y,a.free>.01||Math.abs(h.y)>.001?.04:0,a.free>.01||Math.abs(h.y)>.001?.96:1),a.scene!==O.scene.name&&(a.scene=O.scene.name,i.dataset.scene=O.scene.name),a.light=O.scene.light}function ae(){let O=c();for(let ie of["seam","fx","fy","zoom","free","pos"])ed(r[ie],O[ie]);return ed(r.lean,0),o.off=0,h.y=h.v=0,m=null,a.energy=0,k(O),i.dataset.scene=a.scene,a}let X={seam:.04,fx:.03,fy:.03,zoom:.035,free:.08,pos:.12,lean:.06};function ne(O){if(N.on&&(Math.abs(scrollY-N.y)<3||performance.now()-N.t0>1600)){let de=Math.abs(scrollY-N.y)<3;N.on=!1,de&&q.onArrive&&q.onArrive(c(N.y).scene)}let ie=Math.min(O,.05),W=N.on?c(N.y):c(),Se={},$=N.on||N.hold?2:1;N.on&&(W.pos=Wn(scrollY,0,n)/t),a.target=W;for(let de in X)Se[de]=r[de].y;os(r.seam,W.seam,15*$,ie),os(r.fx,W.fx,14*$,ie),os(r.fy,W.fy,14*$,ie),os(r.zoom,W.zoom,14*$,ie),os(r.free,W.free,9*$,ie),os(r.pos,W.pos,10,ie),r.free.y<.02&&!o.drag&&(o.off=0),o.drag&&(o.off=Wn(o.s0+(o.x*D()-o.x0)/D(),.05,.95)-r.seam.y);let ce=o.drag?o.off:o.off+(o.has&&!o.down?.16*(o.x-.5)*(1-Math.min(Math.abs(o.off)*2,.7)):0);os(r.lean,ce,o.drag?34:4.5,ie);for(let de in X){let te=r[de],be=X[de]*(o.drag&&de==="lean"?3:1),Fe=te.y-Se[de];Math.abs(Fe)>be&&(te.y=Se[de]+Math.sign(Fe)*be,te.v=Math.sign(Fe)*Math.min(Math.abs(te.v),be*60))}let se=Math.min(Math.abs(r.pos.v)/2.2,1);return a.energy+=(se-a.energy)*(1-Math.exp(-ie*(se>a.energy?9:2.4))),N.hold&&Math.abs(r.fx.y-W.fx)<.035&&Math.abs(r.seam.y-W.seam)<.06&&Y(),x(ie),w(ie),k(W),a.dragging=o.drag||h.drag,a.moving=o.drag||h.drag||Math.abs(h.v)>4e-4||Math.abs(h.y-h.push)>6e-4||Math.abs(r.lean.v)>4e-4||["seam","fx","zoom","pos"].some(de=>Math.abs(r[de].v)>6e-4||Math.abs(r[de].y-W[de])>6e-4),a}i.classList.add("room-arriving");{let O=()=>setTimeout(()=>{i.classList.remove("room-arriving")},500);document.readyState==="complete"?O():addEventListener("load",O,{once:!0})}let q={out:a,step:ne,snap:ae,measure:l,scenes:e,hand:o,thumb:h,onArrive:null,set onPass(O){T=O},push(O){h.push=Wn(O,-.3,.3)}};return l(),S(),ae(),q}var xv=[[-5.72,5.5,1.8],[-4.89,4.99,1.8],[-4.33,4.74,1.8],[-3.86,4.57,1.8],[-3.39,4.5,1.8],[-3,4.53,1.8],[-2.67,4.67,1.8],[-2.44,4.84,1.8],[-2.22,5.06,1.8],[-2.05,5.23,1.8],[-1.82,5.31,1.8],[-1.45,5.35,1.8],[-1.02,5.39,1.8],[-.56,5.41,1.8],[.19,5.41,1.8],[.63,5.41,1.8],[1.2,5.36,1.8],[1.78,5.28,1.8],[2.18,5.18,1.8],[2.49,5.13,1.8],[2.92,5.1,1.8],[3.59,5.08,1.8],[4.77,5.07,1.8],[5.51,5.1,1.8],[5.96,5.13,1.8],[6.27,5.38,1.8],[6.62,5.66,1.8],[6.8,5.83,1.8]],dn=96,Gs=520,id=5.2,fn=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),Yi=i=>(i=fn(i),i*i*(3-2*i));function sd(i,{camera:e,px:t,kick:n=()=>{},surface:s=()=>null,tall:r=!1,big:a=1,lamps:l=1}){let c=new un;c.name="cross";let o=i.uWave.value,d=i.uRing.value,h=0,u=0,p=0,v=0,x=-9,g=-9,m=[],b={cold:0,hot:0},R=(C,P)=>{b[C]=Math.max(b[C],P)},E={t0:-99,p:new F,hot:!1},T={cold:0,hot:0},_={cold:0,hot:0,bloom:new et(.5,.5,0,0),heat:new et(.5,.5,0,0),seam:.5,arrivals:0},f=new F,w=new F;_.answer=new Je,_.answerT=new Je(9,9);let D={x:-9,y:-9},S={x:-9,y:-9},N={x:1,y:1},Y=(C,P=1)=>{_.answer[C]<.3&&h-D[C]>.55&&(S[C]=h),N[C]=h-D[C]<.55?Math.max(N[C],P):P,D[C]=h},I=(C,P=1)=>m.push([h+.09,()=>Y(C,P)]),G=C=>r?.52+(C-.8)*.75:C,k=(C,P)=>{f.set(C*2-1,1-P*2,.5).unproject(e),w.copy(f).sub(e.position).normalize()},ae=(C,P)=>{k(C,G(Math.max(P,.8)));let K=w.y<-.02?-e.position.y/w.y:9;return new F().copy(e.position).addScaledVector(w,Math.min(K,13)).setY(0)},X=(C,P)=>{k(C,P);let K=(e.position.z-1.2)/Math.max(-w.z,.05);return new F().copy(e.position).addScaledVector(w,K)},ne=C=>(f.copy(C).project(e),[f.x*.5+.5,.5-f.y*.5]),q=(C,P=Math.random())=>C?fn(_.seam+.09+.2*P,.1,.95):fn(_.seam-.09-.2*P,.05,.9),O=(C,P,K=h)=>d[p++%d.length].set(C.x,C.z,K,P),ie=new Ln,W=new Float32Array(Gs*4),Se=new Float32Array(Gs*4),$=new Float32Array(Gs*4);for(let C=0;C<Gs;C++)$[C*4]=-99;ie.setAttribute("position",new At(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3)),ie.setIndex([0,1,2,2,1,3]),ie.instanceCount=Gs,ie.setAttribute("aFrom",new Wt(W,4)),ie.setAttribute("aTo",new Wt(Se,4)),ie.setAttribute("aT",new Wt($,4));for(let C of["aFrom","aTo","aT"])ie.attributes[C].setUsage(hi);let ce=new Rt(ie,new Et({uniforms:i,transparent:!0,depthWrite:!1,blending:Sn,side:Qt,vertexShader:`${zt} attribute vec4 aFrom, aTo, aT; varying vec3 vC; varying vec2 vQ; varying float vL;
      vec3 at(float f){ vec3 p = mix(aFrom.xyz, aTo.xyz, f); p.y += ${(id/2).toFixed(2)}*aT.y*aT.y*f*(1.0 - f); return p; }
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
        c.xy += off/vec2(asp, 1.0)*c.w; vL = landed; vQ = vec2(position.x*2.0 - 1.0, position.y); gl_Position = on <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : c; }`,fragmentShader:"varying vec3 vC; varying vec2 vQ; varying float vL; void main(){ if(vL > 0.5){ float q = dot(vQ, vQ); gl_FragColor = vec4(vC*0.7*exp(-q*5.0)*max(1.0 - q, 0.0), 1.0); return; } float r = 1.0 - abs(vQ.y), e = smoothstep(-1.0, 0.7, vQ.x)*smoothstep(1.0, 0.8, vQ.x); gl_FragColor = vec4(vC*(pow(r, 5.0) + 0.16*r*r)*e, 1.0); }"}));ce.frustumCulled=!1,ce.renderOrder=12,c.add(ce);let se=(C,P)=>C+(P-C)*Math.random(),de=(C,P)=>C+(P-C)*Math.random()*Math.random();function te(C,P,K,J,z,_e,Ae,j=h){let Ee=v++%Gs;W.set([C.x,C.y,C.z,J],Ee*4),Se.set([P.x,P.y,P.z,z],Ee*4),$.set([j,K,_e,Ae?1:0],Ee*4);for(let xe of["aFrom","aTo","aT"])ie.attributes[xe].needsUpdate=!0;return Ae&&_e>.45&&O(P,.45+.75*_e,j+K),j+K}let be=(C,P,K)=>{let J=Math.random()*6.283,z=P*(.3+.7*Math.random());return new F(C.x+Math.cos(J)*z,K,C.z+Math.sin(J)*z*.7)};function Fe(C,P,K,J,z,_e,Ae){let j=C,Ee=se(.34,.6);for(let xe=0;xe<z;xe++){let Re=xe===z-1,je=be(j,.2+1.1*Ee,Re&&_e?0:j.y-.05),Tt=Ae?Math.min(K+.28,1):Math.min(K+.1,.45);P=te(j,je,Ee,K,Tt,J,Re&&_e,P),j=je,K=Tt,J*=.72,Ee*=.55}}let ve=(C,P,K)=>{for(let J=0;J<P;J++){let z=Math.sqrt(8*K*se(.15,1)/id),_e=be(C,.4+.5*z,0),Ae=de(.25,1),j=te(C,_e,z,.05,.38,Ae,!1,h+se(0,.16));Math.random()<.6&&Fe(_e,j,.38,Ae*.7,2,!1,!1)}},De={r:2.36,y:2.95,tilt:1.25},Ne={r:1.5,y:3.4},ke=C=>{let P=C?se(1.9,3.3):se(-.2,1.3);return new F(Math.cos(P)*De.r,De.y-Math.sin(P)*De.tilt,Math.sin(P)*De.r*.92)},ze=C=>{k(fn(C,.03,.97),G(se(.8,.9)));let P=w.y<-.02?(.28-e.position.y)/w.y:9;return new F().copy(e.position).addScaledVector(w,Math.min(P,13))};function qe(C,P,K){if(h-x<(K?.45:.8))return!1;x=h;let J=ae(C,P);o[u++%o.length].set(J.x,J.z,h,1),R("cold",.6),n(!1,K?.9:.5),I("y",K?1:.4),K&&A(!1,C);let z=q(!0),_e=ae(z,.84),Ae=fn(J.distanceTo(_e)/14,.2,.34);return m.push([h+Ae,()=>{let[j,Ee]=ne(_e);if(_.heat.set(j,Ee-.12,K?1:.5,0),R("hot",K?1:.5),ve(_e,K?34:9,K?1.7:1.1),_.arrivals++,K)for(let xe=0;xe<16;xe++){let Re=se(-.9,1),je=new F(Math.cos(Re)*Ne.r,Ne.y+Math.sin(Re)*Ne.r,.35),Tt=se(.35,.95);te(je,be(je,.3+.9*Tt,Math.max(je.y-se(.5,2.4),.1)).setX(je.x+se(.1,1.5)),Tt,0,.42,de(.2,.85),!1,h+.1*(Re+.9)+se(0,.05))}}]),!0}function ct(C,P,K){if(h-g<(K?.45:.8))return!1;g=h;let J=X(C,P),z=K?64:24;R("hot",.7),n(!0,K?.9:.6),I("x",K?1:.5),K&&A(!0,C);for(let Ae=0;Ae<z*.6;Ae++){let j=se(.35,1.05),Ee=be(J,.5+1.5*j,Math.max(J.y-se(.4,2.6),.1));te(J,Ee,j,0,.42,de(.2,.9),!1,h+se(0,.05))}let _e=9;for(let Ae=0;Ae<z;Ae++){let j=h+se(0,.09),Ee=de(.25,1),xe=Math.random();if(xe<.55){let Re=se(.75,1.6),je=te(J,ae(q(!1),se(.8,.97)),Re,.02,1,Ee,!0,j);_e=Math.min(_e,je)}else if(xe<.8){let Re=ke(Math.random()<.7),je=te(J,Re,se(.45,1),.02,.45,Ee,!1,j);Fe(Re,je,.45,Ee*.85,Math.random()<.5?1:2,!0,!0)}else{let Re=ze(q(!1)),je=te(J,Re,se(.9,1.5),.02,.62,Ee,!1,j);Fe(Re,je,.62,Ee*.8,3,!1,!0)}}return m.push([Math.min(_e,h+.35),()=>{R("cold",.7),_.arrivals++}]),!0}let tt=-9,st=-9,it=-9;function _t(C,P,K){if(h-tt<.45)return!1;tt=h;let J=C>_.seam;if(R(J?"hot":"cold",.45),n(J,.45),K){let z=X(C,P);for(let _e=0;_e<12;_e++){let Ae=se(.2,.46),j=be(z,.5+1.6*Ae,z.y+(J?se(-.9,.3):se(-.6,.35)));te(z,j,Ae,J?.03:.78,J?.42:1,se(.6,1),!1,h+se(0,.025))}}if(k(C,P),w.y<-.05){let z=-e.position.y/w.y;z<14&&(f.copy(e.position).addScaledVector(w,z),o[u++%o.length].set(f.x,f.z,h,.55))}return!0}function St(C,P=.6){if(h-st<.42)return!1;if(st=h,R(C?"hot":"cold",.75*P),Y(C?"y":"x",.75*P),n(C,.5*P),C)ve(ae(q(!0),.84),Math.round(9*P),1.1);else{let K=ae(q(!1),.86);o[u++%o.length].set(K.x,K.z,h,.7*P)}return!0}function wt(C,P,K){let J=C?"hot":"cold";if(b[J]=Math.max(b[J],.95*P),!!K&&(Y(C?"y":"x",.35+.65*P),h-it>(C?.34:1.25)))if(it=h,n(C,.35+.4*P),C)ve(ke(!1),3+Math.round(4*P),.9);else{let z=ae(q(!1),.85);O(z,.5+.5*P)}}function B(){let C=ke(!1),P=ae(q(!1,.55),.85),K=2.1,J=te(C,P,K,.04,1,1,!0);for(let z=1;z<5;z++)te(C,P,K,.04,1,1-.17*z,!1,h+.045*z);for(let z=0;z<2;z++)te(C,be(P,.7,0),K*se(.78,.94),.1,1,se(.3,.5),!0,h+se(.05,.3));R("hot",.35),m.push([J,()=>{R("cold",.6),Y("x",.5),n(!1,.5)}])}let kt=new or(xv.map(C=>new F().fromArray(C)),!1,"centripetal"),gt=Array.from({length:121},(C,P)=>kt.getPoint(P/120)),yt=[0,1].map(()=>{let C=new Kt,P=new Float32Array(dn*2*3),K=new Float32Array(dn*2*2),J=[];for(let Ae=0;Ae<dn;Ae++)if(K.set([Ae/(dn-1),-1,Ae/(dn-1),1],Ae*4),Ae<dn-1){let j=Ae*2;J.push(j,j+1,j+2,j+1,j+3,j+2)}C.setAttribute("position",new At(P,3)),C.setAttribute("aS",new At(K,2)),C.setIndex(J),C.attributes.position.setUsage(hi);let z={...i,uHead:{value:0},uDir:{value:1},uK:{value:0},uLen:{value:1},uJoin:{value:.4}},_e=new Rt(C,new Et({uniforms:z,transparent:!0,depthTest:!1,depthWrite:!1,blending:Sn,side:Qt,vertexShader:"attribute vec2 aS; varying vec2 vS; void main(){ vS = aS; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${zt} uniform float uHead, uDir, uK, uLen, uJoin; varying vec2 vS;
        void main(){ float place = mix(0.3, 1.0, smoothstep(uJoin - 0.12, uJoin + 0.03, vS.x)); float w = worldUv(gl_FragCoord.xy/uRes), b = (uHead - vS.x)*uDir*uLen;      // b: how far behind the head, in window widths
          float tail = b > 0.0 ? exp(-b*7.0) : exp(-b*b*9000.0), head = exp(-b*b*2600.0), x = vS.y;
          vec3 c = uPalA*(1.0 - w) + uHotColM*w + vec3(0.55, 0.08, 0.75)*4.0*w*(1.0 - w)*0.5;
          float line = exp(-x*x*260.0), glow = pow(max(1.0 - abs(x), 0.0), 3.0);
          float ends = smoothstep(0.0, 0.015, vS.x)*smoothstep(1.0, 0.985, vS.x);
          gl_FragColor = vec4((c*line*(4.0*tail + 0.14) + mix(c, vec3(1.0), 0.6)*line*head*7.0 + c*glow*(head*3.0 + tail*0.3))*uK*ends*place, 1.0); }`}));return _e.frustumCulled=!1,_e.renderOrder=13,_e.visible=!1,c.add(_e),{m:_e,u:z,pos:P,on:!1,t0:0,T:1,pts:null,key:"",back:!1,head:new F}}),fe=C=>document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:C}));function Nt(C,P,K){(P>1.5||K>1.5)&&(P/=innerWidth,K/=innerHeight),P=fn(Number(P)||0,.01,.99),K=fn(Number(K)||0,.02,.98);let J=/build|hot|right|metal/.test(C)?!0:/think|cold|left|piano/.test(C)?!1:P>_.seam,z=J+":"+P.toFixed(2)+":"+K.toFixed(2);if(yt.some(xe=>xe.on&&xe.key===z&&h-xe.t0<xe.T*2))return!1;let _e=yt.find(xe=>!xe.on)||yt.reduce((xe,Re)=>xe.t0<Re.t0?xe:Re),Ae=P*innerWidth,j=K*innerHeight,Ee=[...document.querySelectorAll(".pair__v")].find(xe=>{let Re=xe.getBoundingClientRect();return Ae>=Re.left-2&&Ae<=Re.right+2&&j>=Re.top-2&&j<=Re.bottom+2})||null;return Object.assign(_e,{on:!0,wire:!1,t0:h,key:z,back:!1,fromHot:J,x:P,y:K,el:Ee,col:Ee&&Ee.closest(".col"),i0:-1}),$e(_e),_e.T=fn(.35+_e.len*.85,.55,1.3),R(J?"hot":"cold",.3),!0}let Ze=gt.map(()=>[0,0]);function $e(C){let P=[C.x,C.y],K=null,J=innerWidth,z=innerHeight;if(C.el&&C.el.isConnected){let rt=C.el.getBoundingClientRect(),pt=(C.col||C.el).getBoundingClientRect(),Ft=rt.left-pt.left<=pt.right-rt.right,Bt=(rt.bottom-(C.el.closest(".pair--note")?5.5:8.5))/z,Tn=26,Fn=rt.right;if(C.col)for(let Yn of C.col.querySelectorAll(".note__t, .sample, .pair__v")){let An=Yn.getBoundingClientRect();An.top<rt.bottom&&An.bottom>0&&(Fn=Math.max(Fn,An.right))}let Un=C.fromHot&&pt.left>J*.3?!0:!C.fromHot&&pt.right<J*.7?!1:Ft;P=[(Un?rt.right:rt.left)/J,Bt],K=[Un?Math.max(pt.left-Tn,5)/J:Math.min(Fn+Tn,J-5)/J,Bt]}else K=[fn(P[0]+(C.fromHot?-.04:.04),.01,.99),P[1]];gt.forEach((rt,pt)=>{let Ft=ne(rt);Ze[pt][0]=Ft[0],Ze[pt][1]=Ft[1]});let _e=rt=>{let pt=0,Ft=9;for(let Bt=0;Bt<121;Bt++){let Tn=Math.abs(Ze[Bt][0]-rt);Tn<Ft&&(Ft=Tn,pt=Bt)}return pt};if(C.i0<0){let rt=C.fromHot?-1:1;C.i0=_e(fn(K[0]+rt*.07,.05,.95)),C.i1=_e(q(!C.fromHot,.7))}let Ae=12,j=30,Ee=dn-Ae-j,xe=C.pts||(C.pts=Array.from({length:dn},()=>[0,0])),Re=Ze[C.i0],je=C.i1>C.i0?1:-1,Tt=Ze[fn(C.i0+4*je,0,120)],ht=Math.hypot(Tt[0]-Re[0],Tt[1]-Re[1])||1,qt=.45*Math.abs(K[1]-Re[1]),Lt=Math.sign(K[0]-P[0])||(C.fromHot?-1:1),qn=[K[0]+Lt*.03,K[1]],Zt=[Re[0]-(Tt[0]-Re[0])/ht*.035,Re[1]-(Tt[1]-Re[1])/ht*.035+qt*.5];for(let rt=0;rt<Ae;rt++){let pt=rt/Ae;xe[rt][0]=P[0]+(K[0]-P[0])*pt,xe[rt][1]=P[1]+(K[1]-P[1])*pt}for(let rt=0;rt<j;rt++){let pt=rt/j,Ft=1-pt;for(let Bt=0;Bt<2;Bt++)xe[Ae+rt][Bt]=K[Bt]*Ft*Ft*Ft+qn[Bt]*3*Ft*Ft*pt+Zt[Bt]*3*Ft*pt*pt+Re[Bt]*pt*pt*pt}for(let rt=0;rt<Ee;rt++){let pt=C.i0+(C.i1-C.i0)*rt/(Ee-1),Ft=Math.min(Math.floor(pt),119),Bt=pt-Ft;xe[Ae+j+rt][0]=Ze[Ft][0]+(Ze[Ft+1][0]-Ze[Ft][0])*Bt,xe[Ae+j+rt][1]=Ze[Ft][1]+(Ze[Ft+1][1]-Ze[Ft][1])*Bt}let tn=C.S||(C.S=new Float32Array(dn));tn[0]=0;for(let rt=1;rt<dn;rt++)tn[rt]=tn[rt-1]+Math.hypot(xe[rt][0]-xe[rt-1][0],(xe[rt][1]-xe[rt-1][1])/e.aspect);C.len=Math.max(tn[dn-1],.05);for(let rt=0;rt<dn;rt++)tn[rt]/=C.len;C.join=tn[Ae+j],C.exit=tn[Ae]}function A(C,P){let K=yt.find(Ae=>!Ae.on)||yt.find(Ae=>Ae.wire)||null;if(!K)return!1;let J=0,z=9;for(let Ae=0;Ae<121;Ae+=2){let j=ne(gt[Ae]),Ee=Math.abs(j[0]-P);Ee<z&&(z=Ee,J=Ae)}let _e=ne(gt[J]);return Object.assign(K,{on:!0,wire:!0,t0:h,key:"w"+h,back:!1,fromHot:C,x:fn(_e[0],.01,.99),y:fn(_e[1],.02,.98),el:null,col:null,i0:-1}),$e(K),K.T=fn(.12+K.len*.4,.2,.3),!0}function y(C){let P=q(C,.5),K=ae(P,.86);R(C?"hot":"cold",.75),o[u++%o.length].set(K.x,K.z,h,.7),O(K,.8,h+.12);let J=0,z=9;for(let j=0;j<121;j+=2){let Ee=Math.abs(ne(gt[j])[0]-P);Ee<z&&(z=Ee,J=j)}let[_e,Ae]=ne(gt[J]);return E.t0=h,E.hot=C,E.p.copy(gt[J]),_.bloom.x=_e,_.bloom.y=Ae,I(C?"y":"x"),!0}let Z={play:[.405,.5,-1.9,3.5,1.5],risk:[.41,.33,-2.5,4.75,1.9],making:[.375,.66,-2.5,1.7,2],people:[.595,.5,1.9,3.5,1.5],selling:[.59,.33,2.4,5.1,1.9],hosting:[.625,.66,2.5,1.7,2]},ye=Object.keys(Z);Object.assign(Z,{arena:Z.play,slit:Z.risk,frame:Z.making,hall:Z.people,stair:Z.selling,steps:Z.hosting});let oe={on:!1,k:0,until:0,name:null,hot:!1,p:new F(0,3.4,1.6),to:new F(0,3.4,1.6),c:new F};function Pe(C,P,K=.7,J=!1){if(C==null||C===!1||C==="")return oe.on=!1,oe.name=null,!1;let z=String(typeof C=="object"&&C.dataset?C.dataset.skill||C.dataset.place||C.id||C.textContent:C).trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)[0]||"";if(/^\d+$/.test(z)&&(z=ye[(Number(z)+ye.length*9)%ye.length]),!Z[z]){let xe=0;for(let Re of z)xe=(xe*31+Re.charCodeAt(0))%997;z=ye[xe%ye.length]}if(z===oe.name&&oe.on)return oe.until=J?1/0:h+6,!1;let _e=Z[z],Ae=_e[0]>.5,j=/build|hot|right|metal/.test(P||"")?!0:/think|cold|left|piano/.test(P||"")?!1:Ae,Ee=j===Ae?_e[0]:1-_e[0];return s(Ee,_e[1],oe.to)||oe.to.set(j===Ae?_e[2]:-_e[2],_e[3],_e[4]),oe.k<.03&&oe.p.copy(oe.to),Object.assign(oe,{on:!0,name:z,hot:j,until:J?1/0:h+6}),K>0&&St(j,K),!0}let Ie=-99,ge=()=>h-Ie<8?!1:(Ie=h,!0);function me(C){n(C.fromHot,.8),I(C.fromHot?"x":"y");let[P,K]=C.pts[dn-1];if(C.back=!0,_.arrivals++,E.t0=h,E.hot=!C.fromHot,E.p.lerpVectors(gt[Math.floor(C.i1)],gt[Math.floor(C.i1)],0),_.bloom.x=P,_.bloom.y=K,R(C.fromHot?"cold":"hot",1),C.fromHot){let J=ae(fn(P,.04,.96),.84);o[u++%o.length].set(J.x,J.z,h,.8);for(let z=0;z<12;z++)te(E.p,ae(fn(P+se(-.07,.07),.02,.98),se(.8,.95)),se(.75,1.3),.7,1,de(.2,.8),!0,h+se(0,.25))}else{_.heat.set(P,K+.06,1,0);for(let J=0;J<20;J++){let z=se(.5,1.2);te(E.p,be(E.p,.3+.7*z,Math.max(E.p.y-se(1.2,3),0)),z,.05,.42,de(.2,.9),!1,h+se(0,.25))}}fe({from:C.fromHot?"build":"think",to:C.fromHot?"think":"build",x:P,y:K})}let Te=null,Oe=null,L=new F,pe=(C,P)=>`rgba(${[C.x,C.y,C.z].map(K=>Math.round(255*Math.pow(fn(K),.4545))).join(",")},${P.toFixed(3)})`;function Me(C){if(!C.length){Te&&Te.style.display!=="none"&&(Oe.clearRect(0,0,Te.width,Te.height),Te.style.display="none");return}Te||(Te=document.createElement("canvas"),Te.setAttribute("aria-hidden","true"),Te.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;mix-blend-mode:screen",document.body.append(Te),Oe=Te.getContext("2d"));let P=innerWidth,K=innerHeight;(Te.width!==P||Te.height!==K)&&(Te.width=P,Te.height=K),Te.style.display="block",Oe.clearRect(0,0,P,K),Oe.lineCap="round";for(let{r:J,f:z,fade:_e,back:Ae}of C){let j=J.fromHot?i.uHotColM.value:L.copy(i.uPalA.value).multiplyScalar(.7).addScalar(.22),Ee=J.exit+(J.join-J.exit)*.7;for(let xe=0;xe<dn-1&&J.S[xe]<Ee;xe++){let Re=J.S[xe],je=(z-Re)*(Ae?-1:1)*J.len,Tt=(je>0?Math.exp(-je*9):Math.exp(-je*je*9e3))*(1-Yi((Re-J.exit)/(Ee-J.exit)))*_e;if(Tt<.02)continue;let ht=J.pts[xe],qt=J.pts[xe+1],Lt=Math.exp(-je*je*1500);for(let[qn,Zt]of[[8,.08],[2,.7]])Oe.strokeStyle=pe(j,Zt*Tt),Oe.lineWidth=qn,Oe.beginPath(),Oe.moveTo(ht[0]*P,ht[1]*K),Oe.lineTo(qt[0]*P,qt[1]*K),Oe.stroke();Lt>.3&&(Oe.strokeStyle=`rgba(255,255,255,${(.6*Lt*Tt).toFixed(3)})`,Oe.lineWidth=2,Oe.beginPath(),Oe.moveTo(ht[0]*P,ht[1]*K),Oe.lineTo(qt[0]*P,qt[1]*K),Oe.stroke())}}}let Ce=i.uLamp.value,U=i.uLampC.value;function ee(C,P,K,J,z){C<h-1&&(D.x=D.y=S.x=S.y=-9,m.length=0,x=g=-9),h=C,_.seam=K;for(let j=m.length-1;j>=0;j--)m[j][0]<=h&&m.splice(j,1)[0][1]();let _e=h-Ie<5.2&&h>=Ie?.34*Math.pow(Math.sin(Math.PI*(h-Ie)/5.2),2):0;for(let j of["cold","hot"])T[j]+=(b[j]-T[j])*(1-Math.exp(-P*(b[j]>T[j]?7:3))),b[j]*=Math.exp(-P*1.5),_[j]=T[j]+_e;_.heat.z*=Math.exp(-P*1.5),_.breath=_e,oe.on&&h>oe.until&&(oe.on=!1,oe.name=null),oe.on&&R(oe.hot?"hot":"cold",.22),oe.k+=((oe.on?1:0)-oe.k)*(1-Math.exp(-P/(oe.on?.16:.3))),oe.k<.002&&(oe.k=0),oe.p.lerp(oe.to,1-Math.exp(-P*7)),_.look=oe.k,_.lookX=oe.p.x;for(let j of["x","y"]){let Ee=h-D[j]<.55?N[j]:0;_.answer[j]+=(Ee-_.answer[j])*(1-Math.exp(-P*(Ee>_.answer[j]?11:2.2))),_.answer[j]<.002&&(_.answer[j]=0),_.answerT[j]=Math.min(h-S[j],9)}let Ae=[];yt.forEach((j,Ee)=>{if(j.m.visible=j.on,Ce[Ee+1].w=0,!j.on)return;let xe=(h-j.t0)/j.T;xe>=1&&!j.back&&(j.wire?j.back=!0:me(j));let Re=j.wire?xe<1?.04+.96*xe:1:xe<1?Yi(.06+.94*xe):1-Yi((xe-1)/1.15),je=j.wire?xe<1?.8:.8*(1-Yi((xe-1)/1.2)):xe<1?1:.7*(1-Yi((xe-1.8)/.4));if(xe>2.2){j.on=!1,j.wire=!1,j.m.visible=!1;return}$e(j),!j.wire&&Re<j.join+.2&&Ae.push({r:j,f:Re,fade:je,back:xe>=1}),j.u.uHead.value=Re,j.u.uDir.value=xe<1||j.wire?1:-1,j.u.uK.value=je,j.u.uLen.value=j.len,j.u.uJoin.value=j.join;let Tt=20*t()/J,ht=j.pts,qt=j.m.geometry.attributes.aS;for(let Zt=0;Zt<dn;Zt++){let tn=ht[Math.max(Zt-1,0)],rt=ht[Math.min(Zt+1,dn-1)],pt=(rt[0]-tn[0])*e.aspect,Ft=tn[1]-rt[1],Bt=Math.hypot(pt,Ft)||1,Tn=-Ft/Bt/e.aspect*Tt*2,Fn=pt/Bt*Tt*2,Un=ht[Zt][0]*2-1,Yn=1-ht[Zt][1]*2;j.pos.set([Un-Tn,Yn-Fn,0,Un+Tn,Yn+Fn,0],Zt*6),qt.array[Zt*4]=qt.array[Zt*4+2]=j.S[Zt]}j.m.geometry.attributes.position.needsUpdate=!0,qt.needsUpdate=!0;let Lt=0;for(;Lt<dn-2&&j.S[Lt+1]<Re;)Lt++;j.head.copy(X(ht[Lt][0],ht[Lt][1]));let qn=Yi((ht[Lt][0]-K)/.3+.5);Ce[Ee+1].set(j.head.x,j.head.y,j.head.z+.6,40*l*je*Yi((Re-j.exit)/Math.max(j.join-j.exit,.01))),U[Ee+1].copy(i.uPalA.value).lerp(i.uHotColM.value,qn)});{let j=h-E.t0,Ee=j>0&&j<4?(1-Math.exp(-j*5))*Math.exp(-j*1.25)*1.5:0;_.bloom.z=Ee,_.bloom.w=E.hot?1:0;let xe=55*l*Ee,Re=90*l*oe.k*(.9+.1*Math.sin(h*1.3)),je=xe+Re>1e-4?Re/(xe+Re):0,Tt=Yi((ne(oe.p)[0]-K)/.3+.5);oe.c.copy(i.uPalA.value).multiplyScalar(.6).addScalar(.3).lerp(L.copy(i.uHotColM.value).multiplyScalar(.5).add(f.set(.55,.26,.1)),Tt),f.set(E.p.x,E.p.y-.3,E.p.z+.9).lerp(oe.p,je),Ce[5].set(f.x,f.y,f.z,xe+Re),U[5].copy(E.hot?i.uHotColM.value:i.uPalA.value).lerp(oe.c,je)}Me(Ae)}return{group:c,state:_,touch:qe,strike:ct,link:Nt,echo:y,show:Pe,breathe:ge,feel:_t,cue:St,hold:wt,drift:B,update:ee,get busy(){return m.length>0||oe.k>.01||_.answer.x+_.answer.y>.01||yt.some(C=>C.on)||_.cold>.02||_.hot>.02||_.heat.z>.02||_.bloom.z>.02}}}var rd="builderguy.lit",ad=1600,od=.3,_v=`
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
}`,yv="uniform vec4 uEn, uEnO; varying vec2 vQ; void main(){ vQ = position.xy*7.0; vec4 c = viewMatrix*vec4(uEnO.xyz, 1.0); c.xy += vQ; gl_Position = uEn.x < 0.0 || uEn.x > 0.9 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix*c; }",Mv=`uniform vec4 uEn; uniform vec3 uTint; varying vec2 vQ;
void main(){ float r = length(vQ), t = uEn.x, R = 20.0*pow(t/0.95, 1.1765), w = 0.10 + 0.22*R, q = (r - R)/w;
  float gutter = 1.0 - 0.6*exp(-pow((t - 0.13)/0.035, 2.0)), flash = smoothstep(0.0, 0.016, t)*exp(-t*6.5)*gutter;
  vec3 c = uTint*(flash*(0.9*exp(-r*r*1.1) + 0.05/(0.02 + r*r)*exp(-r*0.9)) + 0.16*exp(-q*q)*exp(-t*5.5)) + vec3(1.0)*flash*2.2*exp(-r*r*55.0);
  gl_FragColor = vec4(c*(1.0 - smoothstep(5.0, 7.0, r)), 1.0); }`,Sv={ring:[.035,.42,.5,.9,.3],room:[.055,.05,.2,1.6,0],strings:[.07,.2,.4,1.6,0],dust:[.45,0,1,.3,0]},Rr=i=>Number(i).toFixed(4);function ld(i,e={}){let t={uEn:{value:new et(-1,0,0,0)},uEnO:{value:new et(0,3.4,0,0)},uEnInv:{value:new xt},uEnRes:{value:new Je(1,1)}},n={lit:!1,t:-1,s:0},s=null,r=null,a=null,l=0,c=0,o=()=>{i.dataset.lit="1";try{sessionStorage.setItem(rd,"1")}catch{}},d=()=>{t.uEn.value.z=1,a&&(a.removeFromParent(),a.geometry.dispose(),a.material.dispose(),a=null)},h=()=>scrollY>innerHeight*od,u=!1;try{u=!!sessionStorage.getItem(rd)}catch{}e.lit===!0||e.lit!==!1&&(u||i.dataset.lit==="1"||h())?(n.lit=!0,i.dataset.lit="1",d()):i.dataset.lit="0";function p(S){let N=document.getElementById("light");if(!(!N||document.activeElement!==N)){if(S==="key"){let Y=N.closest("section")?.querySelector("h1, h2");if(Y){Y.hasAttribute("tabindex")||(Y.tabIndex=-1),Y.style.outline="none",Y.focus({preventScroll:!0});return}}N.blur()}}let v=new F,x=new F,g=new xn,m=new wi;function b(S,N,Y){if(n.lit)return;if(n.lit=!0,o(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:ad,by:Y}})),p(Y),!s){d();return}let{camera:I,core:G,sim:k,shared:ae}=s,X=G.uniforms.uOrigin.value,ne=t.uEnO.value;ne.set(X.x,X.y-1.2,X.z,0),S!==void 0&&(v.set(S/innerWidth*2-1,1-N/innerHeight*2,.5).unproject(I),m.origin.copy(I.position),m.direction.copy(v).sub(I.position).normalize(),m.intersectPlane(g.setFromNormalAndCoplanarPoint(I.getWorldDirection(x),X),v)&&(v.sub(X),v.length()>5.5&&v.setLength(5.5),ne.set(X.x+v.x,Math.max(X.y+v.y,.2),X.z+v.z,0)));let q=k.imp[k.impNext];k.impNext=(k.impNext+1)%k.imp.length,v.set(X.x-ne.x,X.y-ne.y,X.z-ne.z),v.length()<.2&&v.set(0,1,0),q.pos.copy(X).addScaledVector(v.normalize(),-1.35),q.vel.copy(v).multiplyScalar(.55),q.t0=k.t+.1,q.amp=1,k.rate=Math.max(k.rate,k.base+1.5);{let ie=ae.uCoreScr.value.x,W=Math.min(Math.max(((S===void 0?ie*innerWidth:S)/innerWidth-s.seam())*5+.5,0),1),Se=ae.uPalA.value,$=ae.uHotColM.value,ce=3.2*W*(1-W),se=r.value.set(Se.x+($.x-Se.x)*W,Se.y+($.y-Se.y)*W,Se.z+($.z-Se.z)*W);se.lerp(v.set(.95,.8,.72).multiplyScalar(Math.max(se.x,se.y,se.z)),ce)}let O=ae.uWave.value;O[O.length-1].set(ne.x,ne.z,ae.uTime.value+.34,.9),c=s.post.comp.uBloom.value,n.t=0,l=performance.now(),s.wake(ad+900)}let R=/^(Shift|Control|Alt|Meta|CapsLock|Escape|Fn|Dead)$/;function E(S){if(n.lit)return _();if(S.type==="keydown"){if(R.test(S.key)||S.metaKey||S.ctrlKey||S.altKey)return;let I=document.activeElement,G=I&&I!==document.body&&I.getBoundingClientRect(),k=G&&G.width&&G.bottom>0&&G.top<innerHeight;return b(k?G.left+G.width/2:void 0,k?G.top+G.height/2:void 0,"key"),_()}if(S.button||S.type==="pointerdown"!=(S.pointerType==="mouse")&&S.type!=="click")return;let N=S.clientX,Y=S.clientY;if(S.type==="click"&&!S.detail&&S.target.getBoundingClientRect){let I=S.target.getBoundingClientRect();N=I.left+I.width/2,Y=I.top+I.height/2}b(N,Y,S.type==="click"&&!S.detail?"key":"press"),_()}let T=["pointerdown","pointerup","click","keydown"],_=()=>{for(let S of T)document.removeEventListener(S,E,!0);removeEventListener("scroll",f)};function f(){!n.lit&&!s&&h()&&(b(void 0,void 0,"scroll"),_())}if(!n.lit){for(let S of T)document.addEventListener(S,E,{capture:!0,passive:!0});addEventListener("scroll",f,{passive:!0})}function w(S){s=S;let N=new Je;for(let[Y,I]of S.kinds)Y.traverse(G=>{let k=G.material;if(!k||!k.isShaderMaterial||k.userData.entry||!/void\s+main\s*\(/.test(k.fragmentShader))return;let[ae,X,ne,q,O]=Sv[I],ie=/gl_FragDepth/.test(k.fragmentShader)?"gl_FragDepth":"gl_FragCoord.z";k.userData.entry=!0,k.uniforms={...k.uniforms,...t},k.fragmentShader=k.fragmentShader.replace(/void\s+main\s*\(/,"void enMain(")+_v.replace(/EN_LO/g,Rr(ae)).replace(/EN_HI/g,Rr(X)).replace(/EN_CREST/g,Rr(q)).replace(/EN_EMBER/g,Rr(O)).replace(/EN_T/g,Rr(ne)).replace(/EN_Z/g,ie),k.needsUpdate=!0;let W=G.onBeforeRender;G.onBeforeRender=function(Se,$,ce,...se){if(t.uEn.value.z<.5){let de=Se.getRenderTarget();de?t.uEnRes.value.set(de.width,de.height):t.uEnRes.value.copy(Se.getDrawingBufferSize(N)),t.uEnInv.value.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse).invert(),k.uniformsNeedUpdate=!0}W.call(this,Se,$,ce,...se)}});if(!n.lit){r={value:new F(1,1,1)};let Y=new Rt(new Ei(2,2),new Et({uniforms:{uEn:t.uEn,uEnO:t.uEnO,uTint:r},vertexShader:yv,fragmentShader:Mv,transparent:!0,depthTest:!1,depthWrite:!1,blending:Sn}));Y.frustumCulled=!1,Y.renderOrder=50,S.scene.add(Y),a=Y}h()&&(n.lit=!0,o(),d(),_())}function D(S){let N=t.uEn.value;if(N.z>.5||!s)return;let Y=performance.now(),I=S||Math.min((Y-l)/1e3,.05);l=Y,N.w=s.shared.uTime.value;let G=Math.min(Math.max(scrollY/(innerHeight*od),0),1);G>n.s&&(n.s=S?Math.min(n.s+(G-n.s)*(1-Math.exp(-I*9))+.002,G):G),n.t>=0&&(n.t+=I,s.post.comp.uBloom.value=c*(1+1.3*Math.exp(-Math.pow((n.t-.3)/.16,2)))),N.x=n.t,N.y=n.s,n.s>=.999&&!n.lit&&(n.lit=!0,o(),_(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:0,by:"scroll"}})),p("scroll")),(n.t>2.3||n.s>=.999&&n.t<0)&&(n.t>=0&&(s.post.comp.uBloom.value=c),d())}return{enter:w,frame:D,light:b,get lit(){return n.lit},state:()=>({lit:n.lit,t:+n.t.toFixed(3),s:+n.s.toFixed(3),settled:t.uEn.value.z>.5})}}async function cd(i){let e=new Uint8Array(i),t=new DataView(i),n=8,s=0,r=0,a=0,l=0,c=[];for(;n<e.length;){let x=t.getUint32(n),g=String.fromCharCode(e[n+4],e[n+5],e[n+6],e[n+7]);if(g==="IHDR"){if(s=t.getUint32(n+8),r=t.getUint32(n+12),a=e[n+16],l=e[n+17],e[n+20])throw new Error("interlaced png")}else if(g==="IDAT")c.push(e.subarray(n+8,n+8+x));else if(g==="IEND")break;n+=12+x}if(l!==0||a!==16&&a!==8)throw new Error("png16: expected greyscale 8 or 16 bit, got type "+l+" depth "+a);let o=new Uint8Array(await new Response(new Blob(c).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),d=a/8,h=s*d,u=new Uint16Array(s*r),p=new Uint8Array(h),v=new Uint8Array(h);for(let x=0,g=0;x<r;x++){let m=o[g++];for(let b=0;b<h;b++){let R=b>=d?p[b-d]:0,E=v[b],T=b>=d?v[b-d]:0,_=o[g++],f=0;if(m===1)f=R;else if(m===2)f=E;else if(m===3)f=R+E>>1;else if(m===4){let w=Math.abs(E-T),D=Math.abs(R-T),S=Math.abs(R+E-2*T);f=w<=D&&w<=S?R:D<=S?E:T}p[b]=_+f&255}if(a===16)for(let b=0;b<s;b++)u[x*s+b]=p[2*b]<<8|p[2*b+1];else for(let b=0;b<s;b++)u[x*s+b]=p[b]*257;v.set(p)}return{width:s,height:r,data:u}}var wv=6,bv=new ss,Pr=typeof createImageBitmap=="function",Ev=Pr?(async()=>{try{let i=Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAACCAAAAAC86un7AAAADElEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC"),r=>r.charCodeAt(0)),e=await createImageBitmap(new Blob([i],{type:"image/png"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=document.createElement("canvas");t.width=1,t.height=2;let n=t.getContext("2d");n.drawImage(e,0,0),e.close();let s=n.getImageData(0,0,1,2).data;return s[0]<90&&s[4]>160}catch{return!1}})():Promise.resolve(!1),Xs=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(e.status+" "+i);return e};async function Ws(i,{nearest:e=!1,mips:t=!1}={}){let n=null;if(Pr&&!await Ev&&(Pr=!1),Pr){let s=await(await Xs(i)).blob();try{n=new hn(await createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})),n.flipY=!1,n.needsUpdate=!0;let r=n.image;n.onUpdate=()=>{r.close(),n.onUpdate=null}}catch{Pr=!1,n=null}}return n||(n=await bv.loadAsync(i),n.flipY=!0),n.colorSpace=sn,n.generateMipmaps=t,n.minFilter=t?Dn:e?Pt:Ot,n.magFilter=e?Pt:Ot,n.wrapS=n.wrapT=zn,n}var Tv=()=>new Promise(i=>setTimeout(i,0));async function ud(i,e,t,n){let s=new Uint16Array(i*e),r=n.near,a=n.far,l=/recip/i.test(n.encoding||""),c=1/a,o=1/r-1/a;for(let h=0;h<e;h++){let u=(e-1-h)*i,p=h*i;for(let v=0;v<i;v++){let x=t(u+v)/65535,g=l?1/(c+x*o):r+x*(a-r);s[p+v]=hr.toHalfFloat(g)}h%60===59&&await Tv()}let d=new bi(s,i,e,zs,ln);return d.generateMipmaps=!0,d.minFilter=Dn,d.magFilter=Ot,d.needsUpdate=!0,d.colorSpace=sn,d}var Cr=null;function Av(i,e,t){let n=e.image.width,s=e.image.height,r=new jt(n,s,{format:zs,type:ln,depthBuffer:!1,generateMipmaps:!0,minFilter:Dn,magFilter:Ot});if(r.texture.colorSpace=sn,!Cr){let u=new Kt;u.setAttribute("position",new At(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),Cr=new Rt(u,new Et({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uA:{value:0},uB:{value:1},uRecip:{value:1}},vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; uniform float uA, uB, uRecip; void main(){ vec2 c = floor(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rg*255.0 + 0.5); float v = uA + uB*(c.x*256.0 + c.y)/65535.0; gl_FragColor = vec4(uRecip > 0.5 ? 1.0/v : v, 0.0, 0.0, 1.0); }"})),Cr.frustumCulled=!1}let a=Cr.material.uniforms,l=/recip/i.test(t.encoding||""),c=i.getRenderTarget();a.t.value=e,a.uRecip.value=l?1:0,a.uA.value=l?1/t.far:t.near,a.uB.value=l?1/t.near-1/t.far:t.far-t.near,i.setRenderTarget(r);let o=i.getContext(),d=o.checkFramebufferStatus(o.FRAMEBUFFER)===o.FRAMEBUFFER_COMPLETE;if(d&&i.render(Cr,new Ti),i.setRenderTarget(c),a.t.value=null,e.dispose(),!d)return r.dispose(),null;let h=r.texture;return h.addEventListener("dispose",()=>r.dispose()),h}async function Rv(i,e,t){if(t&&e.packing==="rg8"){let s=await Ws(i,{nearest:!0}),r=s.image&&s.image.width>0?Av(t,s,e):null;if(r)return r}if(e.packing==="rg8"||/\.webp$/i.test(i)){let s=await createImageBitmap(await(await Xs(i)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),r=document.createElement("canvas");r.width=s.width,r.height=s.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0);let l=a.getImageData(0,0,s.width,s.height).data;return ud(s.width,s.height,c=>l[c*4]<<8|l[c*4+1],e)}let n=await cd(await(await Xs(i)).arrayBuffer());return ud(n.width,n.height,s=>n.data[s],e)}async function hd(i,e,t,{small:n=!1,keepMirror:s=!1,lean:r=!1,large:a=!1,renderer:l=null}={}){let c=e.files||{},o=f=>!!c[f],d=f=>i+t+((n||r&&/_(light\d|alpha|masks)$/.test(f))&&c[f].half||a&&c[f].large||c[f].file),h=e.lightGroups&&e.lightGroups.order||[],u=Math.min(Math.ceil(h.length/3),wv),p=(f,w)=>Promise.all(Array.from({length:u},(D,S)=>o(`${f}_light${S+1}`)?Ws(d(`${f}_light${S+1}`),{mips:w}):null)),v=e.depth||{near:3,far:80},x=async f=>{let[w,D,S,N,Y,I,G]=await Promise.all([p(f),o(f+"_depth")?Rv(d(f+"_depth"),v,l):null,o(f+"_normal")&&!(n&&c[f+"_normal"].late)?Ws(d(f+"_normal")):null,o(f+"_tint")&&!(n&&c[f+"_tint"].late)?Ws(d(f+"_tint")):null,o(f+"_masks")?Ws(d(f+"_masks")):null,o(f+"_alpha")?Ws(d(f+"_alpha")):null,null]),k=/^(switch|blade)_?(\d)$/.exec(f);return{name:f,light:w,depth:D,normal:S,tint:N,masks:Y,alpha:I,wet:G,rect:k&&e.layers&&e.layers.blade&&e.layers.blade.rect_uv?e.layers.blade.rect_uv:null,wetInMasks:!!(e.masks&&e.masks.A&&/wet/i.test(e.masks.A)),position:k?Number(k[2]):-1}},g=Object.keys(c).filter(f=>/_light1$/.test(f)&&!(n&&c[f].late)).map(f=>f.replace(/_light1$/,"")).filter(f=>f!=="mirror"),m=e.layers&&Array.isArray(e.layers.order)?e.layers.order:null,b=f=>m&&m.includes(f)?m.indexOf(f):/^far/.test(f)?10:/^mid/.test(f)?20:f==="base"?30:/^(switch|blade)_?\d/.test(f)?40:/^(fg|fore)/.test(f)?60:50;g.sort((f,w)=>b(f)-b(w));let[R,E]=await Promise.all([Promise.all(g.map(x)),!s&&o("mirror_light1")?p("mirror",!0):null]),T=R[0]&&R[0].light[0]&&R[0].light[0].image,_=[...R.flatMap(f=>[...f.light,f.depth,f.normal,f.tint,f.masks,f.alpha,f.wet]),...E||[]].filter(Boolean);return{layers:R,mirror:E,textures:_,images:u,size:T?[T.width,T.height]:e.size}}async function dd(i,{phone:e=!1,lean:t=!1,large:n=!1,renderer:s=null}={}){let r=null;if(e){let p=i.replace(/\/$/,"_phone/");r=await Xs(p+"plates.json").then(v=>v.json()).catch(()=>null),r&&(i=p)}r||(r=await(await Xs(i+"plates.json")).json(),e&&r.phone&&(i+=typeof r.phone=="string"?r.phone:"phone/",r=await(await Xs(i+"plates.json")).json()));let a=r.mixes||await fetch(i+"mixes.json").then(p=>p.ok?p.json():null).catch(()=>null),l=r.lightGroups&&r.lightGroups.order||[],c=l.map(p=>(r.lightGroups.scale||{})[p]??1),o=typeof r.half=="string"?r.half:r.half&&r.half.dir,d=Object.values(r.files||{}).some(p=>p.half),h=await hd(i,r,o||"",{small:d,renderer:s}),u=r.camera;return{json:r,mixes:a,groups:l,scale:c,...h,firstBytes:Object.values(r.files||{}).reduce((p,v)=>p+(d?v.halfBytes||v.bytes||0:v.bytes||0),0),full:o||d?()=>hd(i,r,"",{keepMirror:!0,lean:t,large:n,renderer:s}):null,camera:{position:u.position,target:u.target,up:u.up||[0,1,0],vfov:u.vfovDeg,vfovInner:u.vfovNoOverscanDeg||u.vfovDeg,aspect:u.aspect||r.size[0]/r.size[1]},depth:r.depth||{near:3,far:80},bytes:Object.values(r.files||{}).reduce((p,v)=>p+(v.bytes||0),0)}}var ls=18,Cv=`
  ${zt}
  uniform sampler2D tL0, tL1, tL2, tL3;
  #if NIMG > 4
  uniform sampler2D tL4, tL5;
  #endif
  uniform vec3 uColS[${ls}], uColB[${ls}], uColI[${ls}];      // the three master frames: still, between, in play
  uniform float uScale[${ls}], uImages, uExposure, uOld;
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
`,Pv=`  float gW, gRough;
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
`,Iv="varying vec2 vN; void main(){ vN = position.xy; gl_Position = vec4(position.xy, 0.0, 1.0); }",Lv=`
  ${Cv}
  uniform sampler2D tDepth, tNormal, tMasks, tAlpha, tReflL, tTint; uniform mat4 uReflVPL;
  uniform float uHasNormal, uFar, uOpacity, uFade; uniform vec4 uRect;      // uRect: a small layer (the switch blade) lives in this part of the frame
  uniform float uWarpLod, uMirrorTall, uRipple; uniform float uMirrorK, uMirrorD, uLampCap; uniform vec3 uPoolC[3], uPoolH[3]; uniform vec2 uTexel;
  uniform sampler2D tM0, tM1, tM2, tM3;
  #if NIMG > 4
  uniform sampler2D tM4, tM5;
  #endif
  ${Pv}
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
  }`;function fd(i,e,t){let n=e.camera,s=new nn(n.vfov,n.aspect,.3,200);s.position.fromArray(n.position),s.up.fromArray(n.up),s.lookAt(new F().fromArray(n.target)),s.updateMatrixWorld(!0),s.updateProjectionMatrix();let r=()=>({value:Array.from({length:ls},()=>new F)}),a={...i,uStand:{value:.5},uBusy:{value:0},uFade:{value:n.aspect<.8?1:0},uPoolC:{value:[0,1,2].map(()=>new F)},uPoolH:{value:[0,1,2].map(()=>new F)},uMirrorK:{value:1},uLampCap:{value:Number(new URLSearchParams(location.search).get("cap")||.9)},uMirrorD:{value:9},uColS:r(),uColB:r(),uColI:r(),uOld:{value:parseInt(String(e.json.version||"").replace(/\D+/g,""),10)>=6?0:1},uScale:{value:Array.from({length:ls},(x,g)=>e.scale[g]??0)},uImages:{value:e.images},uExposure:{value:1},uPlateVP:{value:new xt().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)},uLiveVP:{value:new xt},uLiveVPInv:{value:new xt},uPlatePos:{value:s.position.clone()},uPlateFwd:{value:s.getWorldDirection(new F)}},l=new bi(new Uint8Array([0,0,0,255]),1,1);l.needsUpdate=!0;let c=new bi(new Uint8Array([255,255,255,255]),1,1);c.needsUpdate=!0;let o=(x,g)=>Object.fromEntries((e.images>4?[0,1,2,3,4,5]:[0,1,2,3]).map(m=>[x+m,{value:g&&g[m]||l}])),d=new Kt;d.setAttribute("position",new At(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let h=new un;h.name="plates";let u=(e.layers.find(x=>x.depth)||{}).depth,p=x=>{let g=x.rect?new et(x.rect[0],1-x.rect[3],x.rect[2],1-x.rect[1]):new et(0,0,0,0),m=f=>f&&f.image?f.image.height/f.image.width:1,b=!!x.masks,R=e.mirror,E=e.images>4,T={...a,...o("tL",x.light),tDepth:{value:x.depth||u},uRect:{value:g},uOpacity:{value:1},uFar:{value:e.depth.far},uWarpLod:{value:x.alpha&&!x.rect?2.5:5.5},uTexel:{value:new Je(1/e.size[0],1/e.size[1])},uHasNormal:{value:x.normal?1:0},...x.alpha?{tAlpha:{value:x.alpha}}:{},...b?{...o("tM",R),tTint:{value:x.tint||c},tMasks:{value:x.masks},tNormal:{value:x.normal||l},tReflL:{value:t.target.texture},uReflVPL:t.uniforms.uReflVP,uRipple:{value:Number(new URLSearchParams(location.search).get("rip")||.8)},uMirrorTall:{value:R&&R[0]?m(R[0])/m(x.light[0]):1}}:{}},_=new Rt(d,new Et({uniforms:T,defines:{NIMG:E?6:4,...x.alpha?{ALPHA:1}:{},...b?{GROUND:1}:{}},vertexShader:Iv,fragmentShader:Lv,transparent:!1,depthTest:!0,depthWrite:!0,depthFunc:Es,blending:Gi,blendSrc:ei,blendDst:Ci,blendSrcAlpha:ei,blendDstAlpha:Ci}));_.frustumCulled=!1,_.renderOrder=x.rect?-15:x.alpha?-10:-20,_.name="plate_"+x.name,_.userData.position=x.position,h.add(_)};e.layers.forEach(p);let v=new xt;return{group:h,camera:s,groups:e.groups,common:a,mixes:e.mixes,setSwitch(x){let g=Math.min(Math.max(x,0),1)*4;for(let m of h.children)if(m.userData.position>=0){let b=Math.max(0,1-Math.abs(g-m.userData.position));m.visible=b>.004,m.material.uniforms.uOpacity.value=Math.min(1,b*1.15)}},swap(x){for(let g of x.layers){let m=h.getObjectByName("plate_"+g.name);if(!m){p(g);continue}let b=m.material.uniforms,R=(E,T)=>{let _=b[E].value;b[E].value=T,_&&_!==T&&_!==l&&_!==c&&_!==u&&_.dispose()};g.light.forEach((E,T)=>{E&&R("tL"+T,E)});for(let[E,T]of[["depth","tDepth"],["normal","tNormal"],["masks","tMasks"],["alpha","tAlpha"],["tint","tTint"]])g[E]&&b[T]&&R(T,g[E]);g.normal&&(b.uHasNormal.value=1),x.size&&!g.rect&&b.uTexel.value.set(1/x.size[0],1/x.size[1]),x.mirror&&b.tM0&&x.mirror.forEach((E,T)=>{E&&(b["tM"+T].value=E)})}},fov(x){let g=Math.tan(n.vfovInner*Math.PI/360);return Math.atan(Math.min(g,g*n.aspect/x))*360/Math.PI},update(x,g,m=1){a.uLiveVP.value.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),a.uLiveVPInv.value.copy(v.copy(a.uLiveVP.value).invert()),a.uExposure.value=m;for(let b=0;b<e.groups.length&&b<ls;b++)g(e.groups[b],a.uColS.value[b],a.uColB.value[b],a.uColI.value[b])}}}var It=(i,e,t,n)=>({c:[i,e,t],k:n}),pd={ev:1.25,still:{sky:It(.14,.27,1,.26),strips:It(.42,.56,1,.34),core:It(.2,.36,1,.75),mouth:It(1,.25,.1,.006),lamps:It(1,.62,.32,.3),lowback:It(.22,.38,1,.05),accent:It(.25,.4,1,.3)},between:{sky:It(.14,.28,1,.24),strips:It(.55,.58,.95,.24),core:It(.2,.36,1,.5),burst:It(1,.3,.07,.9),mouth:It(1,.2,.2,.09),hot:It(1,.2,.04,.5),lowback:It(1,.24,.05,.14),lamps:It(1,.6,.3,.3),accent:It(1,.3,.06,.5)},inplay:{sky:It(.1,.16,.8,.08),strips:It(1,.62,.4,.14),burst:It(1,.26,.05,1.7),mouth:It(1,.14,.03,.45),hot:It(1,.12,.02,1),lowback:It(1,.17,.03,.26),blades:It(1,.3,.06,1),lamps:It(1,.4,.15,.3),accent:It(1,.22,.04,.6)}},Dv={still:["still","piano"],between:["between","both","half"],inplay:["inplay","in_play","metal"]},Nv=i=>Array.isArray(i)?{c:i[0],k:i[1]}:{c:i.colour||i.color||i.c,k:i.strength??i.k??1};function md(i,e){if(!(e>=6)||!i)return pd;let t=i.frames||i,n={ev:i.ev??-.9};for(let[s,r]of Object.entries(Dv)){let a=r.map(l=>t[l]).find(Boolean);a&&(n[s]=Object.fromEntries(Object.entries(a.groups||a).filter(([,l])=>l&&typeof l=="object").map(([l,c])=>[l,Nv(c)])))}if(!n.still||!n.inplay)return pd;if(!n.between){n.between={};for(let s of[n.still,n.inplay])for(let r in s){let a=n.between[r];n.between[r]=a?{c:a.c.map((l,c)=>(l*a.k+s[r].c[c]*s[r].k)/(a.k+s[r].k||1)),k:(a.k+s[r].k)*.6}:{c:s[r].c,k:s[r].k*.75}}}for(let s in n.inplay)n.inplay[s].k*=.78;return n.pool={c:[It(.25,.4,1,.98),It(.2,.35,1,1.3),It(.2,.35,1,.05)],h:[It(1,.3,.06,.01),It(1,.3,.06,.88),It(1,.2,.04,1.15)]},n}var Xt=new URLSearchParams(location.search),$t=document.documentElement,mi=document.getElementById("hero-canvas"),gd=i=>document.getElementById(i),En=(i,e)=>Xt.has(i)?Number(Xt.get(i)):e,ni=Xt.has("t"),Ir=Xt.has("perf");ni&&$t.classList.add("hero-shot");Xt.has("clean")&&$t.classList.add("hero-clean");var Fv="builderguy.world",Pc="builderguy.still",Uv=i=>{try{return localStorage.getItem(i)}catch{return null}},Ic=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},yd={high:{hiDpr:!0,samples:2,maxPx:41e5,shards:13e4,dust:420,refl:.5,reflShards:.4,bloomLevels:5},mid:{samples:4,dprCap:1.5,maxPx:26e5,shards:56e3,dust:300,refl:.5,reflShards:.4,bloomLevels:5},low:{samples:4,dprCap:2,maxPx:16e5,shards:42e3,dust:160,refl:.5,reflShards:.5,bloomLevels:5}};function Ov(){let i=Xt.get("tier");return i&&yd[i]?i:Math.min(innerWidth,innerHeight)<700||matchMedia("(pointer: coarse)").matches?"low":(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"mid":"high"}if(!document.querySelector("style[data-room-arriving]")){let i=document.createElement("style");i.dataset.roomArriving="",i.textContent="html.room-arriving{scroll-behavior:auto!important}",document.head.append(i),document.documentElement.classList.add("room-arriving"),setTimeout(()=>document.documentElement.classList.remove("room-arriving"),2500)}var vd="builderguy.lost",Rc=i=>{try{let[e,t]=(sessionStorage.getItem(vd)||"0 0").split(" ").map(Number),n=Date.now()-t<6e5?e:0;return i&&sessionStorage.setItem(vd,n+1+" "+Date.now()),i?n+1:n}catch{return i?9:0}},Bv=()=>{try{let i=navigator.connection;return!!(i&&(i.saveData||/2g|3g/.test(i.effectiveType||"")))}catch{return!1}};try{jh(gd("music-slot"),{base:"./",credit:gd("music-credit")})}catch{}var Vt=nd($t),xd=ld($t,{lit:Xt.has("lit")?Xt.get("lit")!=="0":ni||Ir?!0:void 0}),Lc=(i,e,t)=>(document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:{from:i,to:i==="build"?"think":"build",x:e,y:t}})),!1);window.room={link:Lc,touch:()=>!1,strike:()=>!1,show:()=>!1};var _d=-9;function Vo(i){let e=1-i,t=i<=.5?"metal":"piano",n=i<.3?"metal":i>.7?"piano":"both";$t.dataset.world!==n&&($t.dataset.world=n,n!=="both"&&Ic(Fv,n)),!(Math.abs(i-_d)<.0015)&&(_d=i,$t.style.setProperty("--w",e.toFixed(3)),$t.style.setProperty("--seam",i.toFixed(4)),document.dispatchEvent(new CustomEvent("world",{detail:{w:e,seam:i,world:t,moving:!0,held:n==="both"}})))}var Go,dM=new Promise(i=>{Go=i}),Xn=!1;function Cc(i,e){Xn=!!i,e&&Ic(Pc,i?"1":"0"),i?$t.dataset.still="1":delete $t.dataset.still;for(let t of document.querySelectorAll(".still-btn"))t.textContent=i?"Resume motion":"Pause motion";window.dispatchEvent(new CustomEvent("still",{detail:{still:Xn}}))}var Wo=!1;function cs(i){if(Wo)return;Wo=!0,$t.classList.remove("hero-live"),$t.classList.add("hero-still"),Cc(!0,!1),window.room.link=Lc,window.room.show=()=>!1;for(let t of document.querySelectorAll(".still-btn"))i!=="reduced-motion"?t.hidden=!0:t.addEventListener("click",()=>{Ic(Pc,"0"),location.reload()});$t.dataset.hero=i;let e=()=>Vo(Vt.snap().seam);addEventListener("scroll",e,{passive:!0}),addEventListener("resize",e),e(),window.builderguy={state:()=>({still:!0,reason:i,scene:Vt.out.scene}),stage:Vt},Go(null),window.__ready=!0}function zv(){let i=Uv(Pc),e=matchMedia("(prefers-reduced-motion: reduce)").matches&&!Xt.has("motion");if(Vo(Vt.out.seam),e&&i!=="0"||Xt.has("still"))return cs("reduced-motion");i==="1"&&!ni&&!Ir&&Cc(!0,!1);let t;try{if(!mi||Xt.has("nogl")||!document.createElement("canvas").getContext("webgl2"))throw new Error("no webgl2");if(t=new Co({canvas:mi,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!t.extensions.has("EXT_color_buffer_float")&&!t.extensions.has("EXT_color_buffer_half_float"))throw t.dispose(),new Error("no half floats")}catch{return cs("no-webgl")}if(Rc()>2)return t.dispose(),cs("lost");for(let n of document.querySelectorAll(".still-btn"))n.addEventListener("click",()=>{Wo||Cc(!Xn,!0)});kv(t).catch(n=>{console.error("[hero]",n),cs("error")})}async function kv(i){let e=Ov(),t={...yd[e]},n=e==="low",s=n&&Rc()>1;s&&Object.assign(t,{samples:2,maxPx:1e6});{let V=i.getContext(),ue=V.getInternalformatParameter(V.RENDERBUFFER,V.RGBA16F,V.SAMPLES);t.samples=Math.min(t.samples,ue&&ue.length?ue[0]:0)}i.outputColorSpace=Qi,i.toneMapping=Vn,i.autoClear=!1,i.setClearColor(0,1),i.setPixelRatio(1);let r=0,a=!1,l=()=>{r&&cancelAnimationFrame(r),r=0};mi.addEventListener("webglcontextlost",V=>{V.preventDefault(),!a&&(a=!0,l(),$t.classList.remove("hero-live"),Rc(!0)>2&&cs("lost"))}),mi.addEventListener("webglcontextrestored",()=>{Wo||location.reload()}),i.debug.onShaderError=(V,ue,Q,we)=>{console.error("[hero] shader",V.getProgramInfoLog(ue),V.getShaderInfoLog(Q),V.getShaderInfoLog(we)),a=!0,l(),cs("shader")};let c="./plates/"+(Xt.get("plates")||"room")+"/",o=innerWidth<innerHeight,d=Math.min(innerWidth,innerHeight)>=700,h=()=>dd(c,{phone:n&&o,lean:n&&!o,large:d,renderer:i}),u=h().catch(()=>new Promise(V=>setTimeout(V,500)).then(h));u.catch(()=>{});let p=Th(),v=0,x=V=>{v=Math.max(v,performance.now()+V)};addEventListener("still",()=>x(300));let g=new es,m=new nn(32,1.6,.3,140),b=new F,R=Ih(p,t.shards,7),E=()=>{R.uniforms.uSizeK.value=Math.min(Math.pow(9e4/R.getCount(),.3),1.6)};E();let T=new Promise(V=>new ss().load("./env.webp",ue=>{ue.colorSpace=sn,ue.wrapS=As,ue.minFilter=Dn,ue.generateMipmaps=!0,R.uniforms.tEnv.value=ue,V(ue)},void 0,()=>V(null)));g.add(R.group);let _=Qh(p,{R:2.62,y0:1.72,y1:5.3});g.add(_.group),T.then(V=>_.setEnv(V));let f=Lh(p,4,4);g.add(f.mesh),f.mesh.visible=!1;let w,D=Nh(i,p,t);D.ready.catch(()=>{});try{w=await u}catch(V){return console.warn("[plates]",V&&V.message),i.dispose(),cs("plates")}if(a)return;let S=fd(p,w,f);g.add(S.group),$t.dataset.plates=(w.bytes/1e6).toFixed(2)+" MB";let N=w.camera,Y=new F().fromArray(N.position),I=new F().fromArray(N.target),G=[],k=async()=>{if(!w.full||Bv()||s)return;let V=await w.full();if(ni||Ir){V.textures.forEach(ue=>i.initTexture(ue)),S.swap(V);return}for(let ue of V.textures)G.push(()=>i.initTexture(ue));G.push(()=>{let ue=new Set(S.group.children);S.swap(V),window.__sharp=!0;let Q=S.group.children.filter(He=>!ue.has(He));if(!Q.length)return;for(let He of Q)He.layers.set(31);i.setRenderTarget(D.sceneTarget);let we=new un;we.children=Q,i.compileAsync(we,m,g).catch(()=>{}).then(()=>{for(let He of Q)He.layers.set(0)})})};(ni||Ir)&&(await k().catch(()=>{}),await T);let ae=parseInt(String(w.json.version||"").replace(/\D+/g,""),10)||0,X=md(w.mixes,ae),ne=["still","between","inplay"],q=Xt.get("pm")==="proof",O=Math.pow(2,En("ev",X.ev)),ie=En("live",.8),W=new F,Se={core:"cold",ringc:"cold",poolc:"cold",burst:"hot",heat:"hot",ringh:"hot",poolh:"hot"},$=/^(lamps|rim|switch|fill|strips)$/,ce=null,se=0,de=0,te=null,be=(V,...ue)=>{let Q=1+.06*Math.sin(p.uTime.value*.5)+.2*se;for(let we=0;we<3;we++){let He=X[ne[we]][V],We=ue[we];if(!He){We.set(0,0,0);continue}We.fromArray(He.c);let Xe=He.k;if(!q){let ut=He.c[0]>He.c[2],Le=ut?ce.m:ce.p,bt=Se[V];if(!$.test(V)){let nt=Math.max(Le.a[0],Le.a[1],Le.a[2],.001),Jt=Math.max(He.c[0],He.c[1],He.c[2]);We.lerp(W.fromArray(Le.a).multiplyScalar(Jt/nt),bt&&Math.min(...He.c)>.9?0:.28),Xe*=.45+.55*Le.k}bt==="cold"?Xe*=Q*(1+.8*te.state.cold):bt==="hot"?Xe*=Q*(1+.3*de+.6*te.state.hot):Xe*=1+(ut?.35*te.state.hot:.3*te.state.cold),bt&&Math.min(...He.c)>.9&&We.copy(R.light[bt])}We.multiplyScalar(Xe)}},Fe=Dh(p,t.dust);g.add(Fe.mesh),await D.ready;let ve=Uh(.6),De=0,Ne=0,ke=1,ze=0;te=sd(p,{camera:m,kick:(V,ue)=>{let Q=ve.imp[ve.impNext],we=R.uniforms.uOrigin.value;ve.impNext=(ve.impNext+1)%6,Q.pos.set(we.x+(V?1.4:-1.4),we.y,we.z),Q.vel.set(V?-.2:.2,.05,0),Q.t0=ve.t,Q.amp=ue},surface:(V,ue,Q)=>Oe(V,ue,Q,.5),lamps:n?.15:1,tall:N.aspect<.8,big:n?1.6:1,px:()=>D.height/Math.max(Ne,1)}),g.add(te.group),$t.dataset.hero="live",$t.dataset.tier=e;let ct=(V,ue,Q)=>{let we=Math.min(Math.max((Q-V)/(ue-V),0),1);return we*we*(3-2*we)};n&&window.CSS&&CSS.supports("height","100lvh")&&(mi.style.height="100lvh",mi.style.minHeight="100%");function tt(V){let ue=mi.clientWidth||innerWidth,Q=mi.clientHeight||innerHeight;if(V!==!0&&ue===De&&(Q===Ne||n&&Math.abs(Q-Ne)<140))return;De=ue,Ne=Q,x(400);let we=devicePixelRatio||1,He=(t.hiDpr?Math.min(Math.max(we,1.5),2):Math.min(we,t.dprCap))*ke;De*Ne*He*He>t.maxPx&&(He=Math.sqrt(t.maxPx/(De*Ne)));let We=Math.max(2,Math.round(De*He)),Xe=Math.max(2,Math.round(Ne*He));i.setSize(We,Xe,!1),D.setSize(We,Xe),f.setSize(We*t.refl,Xe*t.refl),p.uRes.value.set(We,Xe),m.aspect=De/Ne,ze=1-ct(.62,1.2,m.aspect),m.fov=S.fov(m.aspect),Fe.uniforms.uViewH.value=Xe,$t.dataset.res=We+"x"+Xe}let st=0;addEventListener("resize",()=>{if(!n)return tt();clearTimeout(st),st=setTimeout(tt,120)});let it=Math.tan(N.vfov*Math.PI/360),_t=it*N.aspect,St=.032,wt=N.aspect<.8?new F(0,3.4,0).project(S.camera).y*it:null,B={z:1,x:0,y:0,need:1},kt=new xt,gt=(V,ue)=>.5*(V+ue+Math.sqrt((V-ue)*(V-ue)+.0016));function yt(V,ue,Q){let we=Math.tan(m.fov*Math.PI/360),He=_t/(we*m.aspect)*(1-St),We=it/we*(1-St);if(wt!==null){let bt=1+(Q-1)*.2,nt=wt/we,Jt=1-2*(.5-.2*ze);for(B.z=bt,B.need=0;B.y=Jt-nt*B.z,B.need=Math.max(1/He,(1-B.y)/We),!(B.z>=B.need-1e-4);)B.z=B.need+.001;B.x=0,m.updateProjectionMatrix(),kt.set(B.z,0,0,0,0,B.z,0,B.y,0,0,1,0,0,0,0,1),m.projectionMatrix.premultiply(kt),m.projectionMatrixInverse.copy(m.projectionMatrix).invert();return}let Xe=2*(V+(.5-V)*ze)-1,ut=1-2*ue,Le=Math.max((1+Math.abs(Xe))/He,(1+Math.abs(ut))/We);B.need=Le,B.z=Math.max(1+(Q-1)*(1-.6*ze),Le)<Le+.12?Math.max(gt(1+(Q-1)*(1-.6*ze),Le),Le):1+(Q-1)*(1-.6*ze),B.x=Xe,B.y=ut,m.updateProjectionMatrix(),kt.set(B.z,0,0,Xe,0,B.z,0,ut,0,0,1,0,0,0,0,1),m.projectionMatrix.premultiply(kt),m.projectionMatrixInverse.copy(m.projectionMatrix).invert()}let fe={x:0,y:0,sx:0,sy:0,has:!1,down:!1,w:new F,v:new F,pt:-9,fresh:!1,near:!1},Nt=new wi,Ze=new xn,$e=new F,A=new F,y=new F,Z=new F(0,-99,0),ye=new F,oe=new F(0,-99,0),Pe=96,Ie=60,ge=S.camera.getWorldDirection(new F),me=new F,Te=null;!n&&w.json.files&&w.json.files.base_depth&&w.json.depth&&w.json.depth.packing==="rg8"&&(async()=>{let V=w.json.files.base_depth,ue=w.json.depth,Q=await createImageBitmap(await(await fetch(c+(V.half||V.file))).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),we=document.createElement("canvas");we.width=Q.width,we.height=Q.height;let He=we.getContext("2d",{willReadFrequently:!0});He.drawImage(Q,0,0);let We=He.getImageData(0,0,Q.width,Q.height).data,Xe=new Float32Array(Pe*Ie),ut=new Uint16Array(Pe*Ie),Le=1/ue.far,bt=(1/ue.near-1/ue.far)/65535;for(let nt=0;nt<Q.height;nt+=2)for(let Jt=0;Jt<Q.width;Jt+=2){let Ye=(nt*Q.width+Jt)*4,Ct=Math.min(Math.floor(nt/Q.height*Ie),Ie-1)*Pe+Math.min(Math.floor(Jt/Q.width*Pe),Pe-1);Xe[Ct]+=Le+(We[Ye]<<8|We[Ye+1])*bt,ut[Ct]++}for(let nt=0;nt<Xe.length;nt++)Xe[nt]=Math.max(Xe[nt]/Math.max(ut[nt],1),1/19);Te=Xe})().catch(()=>{});function Oe(V,ue,Q,we=0){if(!Te)return null;let He=Math.min(Math.max(V*Pe-.5,0),Pe-1.001),We=Math.min(Math.max(ue*Ie-.5,0),Ie-1.001),Xe=Math.floor(He),ut=Math.floor(We),Le=He-Xe,bt=We-ut,nt=ut*Pe+Xe,Jt=1/((Te[nt]*(1-Le)+Te[nt+1]*Le)*(1-bt)+(Te[nt+Pe]*(1-Le)+Te[nt+Pe+1]*Le)*bt);return me.set(V*2-1,1-ue*2,.5).unproject(S.camera).sub(Y).normalize(),Q.copy(Y).addScaledVector(me,Jt/Math.max(me.dot(ge),.2)-we)}let L={x:0,y:0,e:new Hn,m4:new xt,m3:new ot};function pe(V,ue,Q){return y.set(V,ue,.5).unproject(m),Nt.origin.copy(m.position),Nt.direction.copy(y).sub(m.position).normalize(),m.getWorldDirection($e),Ze.setFromNormalAndCoplanarPoint($e,R.uniforms.uOrigin.value),Nt.intersectPlane(Ze,Q)}let Me=Vt.out.seam,Ce=0,U=0,ee=0,C=0,P=V=>V*.5+.5>Me?1:0,K=V=>{if(!V.metal)return;let ue=ve.imp[ve.impNext];ve.impNext=(ve.impNext+1)%ve.imp.length,ue.pos.set(V.x*.4,V.y,V.z*.4),ue.vel.set(Math.cos(V.ang),.2,Math.sin(V.ang)).multiplyScalar(.6),ue.t0=ve.t,ue.amp=.4+.4*V.amp};function J(V,ue){if(Xn||!De)return;let Q=V.clientX/De,we=V.clientY/Ne,He=Q*2-1,We=1-we*2,Xe=performance.now()/1e3,ut=Math.max(Xe-fe.pt,1/240);Ce=ut>.3?0:Math.hypot(V.clientX-U,V.clientY-ee)/ut,U=V.clientX,ee=V.clientY,Ce>1400&&(C=1);let Le=!Vt.out.dragging&&Vt.out.energy<.35;!(V.target.closest&&V.target.closest("a, button"))&&Le&&_.stroke(He,We,p.uTime.value,Math.min(Ce/De,3),P,K);let bt=!ue&&V.target.closest&&V.target.closest("a, button, p, li, h1, h2, h3, dl, .skill");(ue||Le&&!bt)&&(Q<Me?(ue||Ce>140)&&te.touch(Q,we,ue):(ue||Ce>700)&&te.strike(Q,we,ue)),fe.x=He,fe.y=We,pe(He,We,A)&&(fe.has&&ut<.2?(fe.v.copy(A).sub(fe.w).multiplyScalar(1/ut),fe.fresh=!0):fe.v.set(0,0,0),fe.w.copy(A),fe.pt=Xe,fe.has=!0,fe.near=A.distanceTo(R.uniforms.uOrigin.value)<3.2,y.copy(Nt.origin).addScaledVector(Nt.direction,12).project(S.camera),Oe(y.x*.5+.5,.5-y.y*.5,ye,.35)||ye.copy(A).setZ(A.z+1.2))}let z={down:!1,x0:0,y0:0,ux:.5,t:0,moved:!1,ok:!1,held:!1,hot:!1,level:0,glow:0},_e=0,Ae=!1,j=!1,Ee=-1,xe=()=>{_e=0,Ae=!1,j=!1,Ee=-1};function Re(V){if(Xn||!De||!V.isPrimary)return;let ue=V.clientX/De,Q=V.clientY/Ne;if(Object.assign(z,{down:!0,x0:V.clientX,y0:V.clientY,ux:ue,t:0,moved:!1,held:!1,ok:V.clientX>24&&V.clientX<De-24&&!Ac(V.target,V.clientX,V.clientY)}),fe.x=ue*2-1,fe.y=1-Q*2,U=V.clientX,ee=V.clientY,pe(fe.x,fe.y,A)&&(fe.w.copy(A),oe.copy(A),ye.copy(A).setZ(A.z+1.2),Z.copy(ye),fe.v.set(0,0,0),fe.has=!0,fe.pt=performance.now()/1e3,fe.near=A.distanceTo(R.uniforms.uOrigin.value)<3.2,fe.near)){let we=ve.imp[ve.impNext];ve.impNext=(ve.impNext+1)%ve.imp.length,we.pos.copy(A),we.vel.set(0,.12,0),we.t0=ve.t,we.amp=.7}te.feel(ue,Q,z.ok)}function je(V,ue){ue&&z.down&&!z.held&&!z.moved&&!Vt.out.dragging&&J(V,!0),z.down=!1,fe.has&&(fe.pt=Math.min(fe.pt,performance.now()/1e3-1.7))}function Tt(V,ue){z.glow+=((z.down?1:0)-z.glow)*(1-Math.exp(-V/(z.down?.03:.32))),z.down&&z.ok&&!z.moved&&!ue.dragging&&!z.held&&(z.t+=V)>.45&&(z.held=!0,z.hot=z.ux>Me);let Q=z.held&&z.down;z.level+=((Q?1:0)-z.level)*(1-Math.exp(-V*(Q?1.5:1.2))),z.level>.004?(te.hold(z.hot,z.level,Q),Vt.push((z.hot?-.13:.13)*z.level)):z.level&&(z.level=0,Vt.push(0)),V>0&&!ni&&!ue.moving&&!z.down?(_e+=V,!Ae&&_e>12&&(Ae=!0,n?te.drift():te.breathe()&&(Ee=_e+2.1)),Ee>0&&_e>=Ee&&(Ee=-1,_.quiet(p.uTime.value,P,K),te.drift()),n&&Ae&&_e>18&&!te.busy&&(j=!0)):(ue.moving||z.down)&&xe()}if(!ni){addEventListener("pointermove",Q=>{Q.pointerType!=="mouse"&&z.down&&Math.hypot(Q.clientX-z.x0,Q.clientY-z.y0)>10&&(z.moved=!0),J(Q,!1)},{passive:!0});for(let Q of["pointermove","touchstart"])addEventListener(Q,xe,{passive:!0});let V=Q=>Q.target&&Q.target.closest?Q.target.closest(".skill"):null,ue=matchMedia("(hover: hover)");for(let Q of["pointerover","focusin"])document.addEventListener(Q,we=>{let He=V(we);He&&(Q==="focusin"||we.pointerType==="mouse"&&ue.matches)&&window.room.show(He,He.classList.contains("skill--hot")?"build":He.classList.contains("skill--cold")?"think":"",.4,!0)});for(let Q of["pointerout","focusout"])document.addEventListener(Q,we=>{let He=V(we);He&&!(we.relatedTarget&&He.contains(we.relatedTarget))&&(Q==="focusout"||we.pointerType==="mouse")&&window.room.show(null)});addEventListener("pointerdown",Q=>{Q.button||(xe(),fe.down=!0,fe.has=!1,_.lift(),Q.pointerType==="mouse"?J(Q,!0):Re(Q))},{passive:!0}),addEventListener("pointerup",Q=>{Q.pointerType!=="mouse"&&fe.down&&je(Q,!0),fe.down=!1},{passive:!0}),addEventListener("pointercancel",Q=>{Q.pointerType!=="mouse"&&je(Q,!1),fe.down=!1},{passive:!0});for(let Q of["scroll","keydown","wheel"])addEventListener(Q,xe,{passive:!0});Vt.onPass=Q=>{Xn||document.hidden||(Q.skill?te.show(Q.name,""):te.cue(Q.side==="build",.6))}}let ht=(V,ue)=>V.value.fromArray(ue),qt=0,Lt=0,qn=0,Zt=Vt.out.pos,tn=-9,rt=0;function pt(V,ue,Q){p.uTime.value=V;{let Ye=(Q.seam-.5)/.4;Me=Q.seam+.05*Math.min(Ye*Ye,1)}let we=1-Me;ue>0&&V-tn>1.05+.6*Math.abs(Math.sin(rt*2.3))&&we>.05&&Tr(V)&&(tn=V,rt++),V<tn&&(tn=V-9),de=Math.exp(-(V-tn)*5),p.uWorld.value.set((1.22-Me)/1.44,1,0,0),p.uWorld2.value.set(0,.4*de,0,rt),Lt+=((performance.now()/1e3-fe.pt<2.5&&fe.has&&!ni?1:0)-Lt)*(1-Math.exp(-ue/.25)),Tt(ue,Q),se+=(Math.min(Math.min(fe.v.length()*.06,1)*Lt+.55*Q.energy,1)-se)*(1-Math.exp(-ue*3)),Wh(Q.light);let He=Xh(V,se);ce=He;let We=He.p,Xe=He.m,ut=We.k,Le=Xe.k;ht(p.uPalA,We.a),ht(p.uPalB,We.b),ht(p.uPalC,We.c),ht(p.uPalMA,Xe.a),ht(p.uPalMB,Xe.b),ht(p.uPalMC,Xe.c);for(let Ye of[p.uPalA,p.uPalB,p.uPalC])Ye.value.multiplyScalar(.45+.55*ut);p.uCoreCol.value.fromArray(We.c).multiplyScalar(ut*(1+.08*Math.sin(V*.5))),p.uCoreCol2.value.fromArray(We.a).multiplyScalar(ut),p.uCoreCol3.value.fromArray(We.b).multiplyScalar(ut),p.uCoolCol.value.fromArray(We.b).lerp(W.fromArray(We.a),.6).multiplyScalar(1.5*(.4+.6*ut)),p.uHotCol.value.fromArray(We.hot).lerp(W.fromArray(We.b),.5).multiplyScalar(.7*(.3+.7*ut)),p.uCoreColM.value.fromArray(Xe.c).multiplyScalar(1.25*Le),p.uCoolColM.value.fromArray(Xe.b),p.uHotColM.value.fromArray(Xe.a).multiplyScalar((.5+.5*Le)*(1+.45*de)),p.uFogCol.value.set(0,0,0),p.uFogColM.value.set(0,0,0),ni||Yh(He,we,V),qn+=ue*(.045+.14*we)+(Q.pos-Zt)*.42,Zt=Q.pos,R.uniforms.uSqueeze.value=0,R.pose(V,qn);{let Ye=1-Math.exp(-ue*2.6),Ct=te.state.look||0;L.x+=((1-Ct)*fe.sx*.15+Ct*Math.max(Math.min((te.state.lookX||0)*.07,.2),-.2)-L.x)*Ye,L.y+=(-fe.sy*.07*(1-Ct)-L.y)*Ye,R.uniforms.uRot.value.premultiply(L.m3.setFromMatrix4(L.m4.makeRotationFromEuler(L.e.set(L.y,L.x,0))))}R.uniforms.uOpen.value=Lt*(fe.near?1:.3),R.uniforms.uScale.value=1.34-.22*we,R.uniforms.uOrigin.value.y=3.4,p.uLead.value=4.2,p.uLeadP.value=1.9,p.uFlow.value=ve.flow,p.uRate.value=ve.rate*(1+we),p.uCorePos.value.copy(R.uniforms.uOrigin.value),oe.y<-50||Lt<.03?(oe.copy(fe.w),Z.copy(ye)):(oe.lerp(fe.w,1-Math.exp(-ue/.045)),Z.lerp(ye,1-Math.exp(-ue/.07))),C*=Math.exp(-ue*5);let bt=Math.max(Lt,1.5*z.glow)*(1+1.2*C)*(1-.8*Q.energy),nt=ct(-.15,.15,fe.x*.5+.5-Me);p.uPtr.value.set(oe.x,oe.y,oe.z,bt),p.uLamp.value[0].set(Z.x,Z.y,Z.z,En("lk",n?.9:70)*bt),_.hand(fe.x,fe.y,Lt*(1-.8*Q.energy)*(ni?0:1),m.aspect,ue),p.uLampC.value[0].copy(p.uPalA.value).lerp(p.uHotColM.value,nt);{let Ye=R.light,Ct=p.uCoreScr.value.x,vn=1-ct(-.2,.12,Ct-.05-Me),On=ct(-.12,.2,Ct+.05-Me);p.uLamp.value[3].set(Ye.pos.x-.6*Ye.radius,Ye.pos.y,Ye.pos.z+.5,1.9*vn*(.3+.7*ut)),p.uLampC.value[3].copy(Ye.cold).multiplyScalar(.55).addScalar(.32);let vt=te.state.answer.y,Gt=Math.min(te.state.answerT.y/.3,1.25),Mn=-1.15+1.9*Math.min(Gt,1),Ut=vt*(.35+.65*Math.exp(-Math.pow((Gt-.8)/.5,2))),Yt=Math.min(vt*1.2,1);p.uLamp.value[4].set(Ye.pos.x+Ye.radius*(.6+Yt*(1.05*Math.cos(Mn)-.6)),Ye.pos.y+Yt*1.05*Ye.radius*Math.sin(Mn),Ye.pos.z+.5+.5*Yt,1.1*On*(.4+.6*Le)*(1+.5*de)+En("ig",n?5.5:150)*Ut*(.35+.65*On)),p.uLampC.value[4].copy(Ye.hot)}if(R.setTouch)for(let Ye=0;Ye<6;Ye++){let Ct=ve.imp[Ye],vn=ve.t-Ct.t0;R.setTouch(Ye,Ct.amp>0&&vn<5?vn:-1,Math.min(Ct.amp,1))}ve.heal=1-.5*we;for(let Ye=0;Ye<6;Ye++){let Ct=ve.imp[Ye];R.uniforms.uImp.value[Ye].set(Ct.pos.x,Ct.pos.y,Ct.pos.z,ve.impStrength(Ye)),R.uniforms.uImpV.value[Ye].copy(Ct.vel)}let Jt=1-Math.exp(-ue*2.2);fe.sx+=(fe.x*Lt-fe.sx)*Jt,fe.sy+=(fe.y*Lt-fe.sy)*Jt,Xt.has("nodrift")?m.position.copy(Y):m.position.set(Y.x+Math.sin(V*.11)*.05+fe.sx*.08,Y.y+Math.sin(V*.083+1.2)*.02+fe.sy*.035,Y.z+Math.sin(V*.07+.5)*.06),b.set(I.x+(m.position.x-Y.x)*.55,I.y+(m.position.y-Y.y)*.4,I.z),m.up.set(0,1,0),m.lookAt(b),m.updateMatrixWorld(!0),yt(En("fx",Q.fx),En("fy",Q.fy),En("zoom",Q.zoom)),p.uCamPos.value.copy(m.position),te.update(V,ue,Me,D.height,D.width),D.comp.uHeat.value.copy(te.state.heat),D.comp.uBloomAt.value.copy(te.state.bloom),D.comp.uAspect.value=m.aspect;{let Ye=te.state.answer,Ct=(n?1.4:1)*En("ans",.6);D.comp.uAnswer.value.set(Ye.x*Ct*(.6+.4*ct(.2,.45,Me)),Ye.y*Ct*(n?1:1.7)*(1-.6*ct(.55,.8,Me)))}D.comp.uAnswerT.value.copy(te.state.answerT);{let Ye=R.light,Ct=W.copy(Ye.pos).project(m);$e.set(0,0,-1).applyQuaternion(m.quaternion),D.comp.uLensAt.value.set(Ct.x*.5+.5,Ct.y*.5+.5,1.5*Ye.radius*m.projectionMatrix.elements[5]/(2*12.9),y.copy(Ye.pos).sub(m.position).dot($e))}if(S.common.uBusy.value=p.uRing.value.some(Ye=>Ye.z>-50&&V-Ye.z<4.5)||p.uWave.value.some(Ye=>Ye.z>-50&&V-Ye.z<4.5)?1:0,S.common.uStand.value=.5-(Q.seam-.5)*1.6,X.pool)for(let Ye=0;Ye<3;Ye++)for(let[Ct,vn,On,vt]of[["c",S.common.uPoolC,ce.p,te.state.cold],["h",S.common.uPoolH,ce.m,te.state.hot]]){let Gt=X.pool[Ct][Ye];vn.value[Ye].fromArray(Gt.c).multiplyScalar(Gt.k*En("pool",25)*(.5+.5*On.k)*(1+.5*vt))}S.common.uMirrorK.value=En("mk",1),S.common.uMirrorD.value=ae>=6?En("md",18):9,S.update(m,be,O/ie),D.comp.uExposure.value=ie*(1-.32*ze*(1-Q.free)),S.setSwitch((.9-Me)/.8),Bt(),_.project(m,Ne),m.getWorldDirection(R.uniforms.uViewDir.value),Fe.uniforms.uFocus.value=m.position.distanceTo(R.uniforms.uOrigin.value),Fe.uniforms.uAperture.value=12,Fe.uniforms.uTanHalf.value=Math.tan(m.fov*Math.PI/360)/B.z,Fe.uniforms.uBox0.value.set(m.position.x-9,Math.max(m.position.y-3,.1),m.position.z-16)}let Ft=Xt.has("clean")?[]:[...document.querySelectorAll(".scene--both .split__l, .scene--both .split__r, .turn__a, .turn__b")].filter(V=>!V.querySelector(".split__l, .split__r"));function Bt(){let V=D.comp.uWords.value,ue=0;for(let Q of Ft){if(ue>5)break;let we=Q.getBoundingClientRect();we.width<4||we.bottom<-80||we.top>Ne+80||V[ue++].set((we.left+we.width/2)/De,(we.top+we.height/2)/Ne,we.width/2/De,we.height/2/Ne)}for(;ue<6;ue++)V[ue].z=0}let Tn=[R.group,_.group,Fe.mesh,te.group];xd.enter({scene:g,seam:()=>Me,camera:m,core:R,sim:ve,shared:p,post:D,wake:x,kinds:[[R.group,"ring"],[_.group,"strings"],[Fe.mesh,"dust"],[S.group,"room"]]});function Fn(){let V=R.getCount(),ue=!Xt.has("nolive");Fe.mesh.visible=te.group.visible=!1,S.group.visible=!1,R.group.visible=_.group.visible=ue,R.setCount(V*t.reflShards),f.render(i,g,m,b),R.setCount(V),f.mesh.visible=!1,S.group.visible=!0;for(let Q of Tn)Q.visible=ue;i.setRenderTarget(D.sceneTarget),i.clear(),i.render(g,m),D.render(m,qt++)}tt(!0);let Un={stage:Vt,sim:ve,core:R,comp:S,lens:B,cross:te,getWorld:()=>1-Me,probe:()=>[Z.x,Z.y,Z.z,L.x,L.y,_.hand(fe.x,fe.y,Lt,m.aspect,0).x,Lt].map(V=>+V.toFixed(4)),state:()=>({t:+p.uTime.value.toFixed(3),still:Xn,scene:Vt.out.scene,light:Vt.out.light,seam:+Vt.out.seam.toFixed(4),fx:+Vt.out.fx.toFixed(4),zoom:+B.z.toFixed(4),x:+B.x.toFixed(4),need:+B.need.toFixed(4),energy:+Vt.out.energy.toFixed(3),y:scrollY,res:$t.dataset.res,tier:e,arrivals:te.state.arrivals})};window.builderguy=Un;let Yn=V=>(...ue)=>Xn||document.hidden?V===te.link?Lc(...ue):!1:V(...ue);if(Object.assign(window.room,{link:Yn(te.link),touch:Yn((V,ue)=>te.touch(V,ue,!0)),strike:Yn((V,ue)=>te.strike(V,ue,!0)),show:Yn((V,ue,Q,we)=>(x(600),te.show(V,ue,Q,we)))}),Vt.onArrive=V=>{if(Xn||document.hidden||!V)return;let ue=V.el&&V.el.dataset.side;te.echo(ue==="build"?!0:ue==="think"?!1:Me<.5)},ni){let V=En("t",7)||7,ue=1/60,Q=()=>({...Vt.snap(),...Xt.has("seam")?{seam:En("seam")}:{},...Xt.has("light")?{light:Xt.get("light")}:{},energy:0}),we=Q();for(let We=0;We<V;We+=ue)ve.step(ue),pt(We,ue,we);Vo(we.seam);let He=()=>{we=Q(),pt(V,0,we),Fn()};for(let We=0;We<3;We++)He();i.getContext().finish(),$t.classList.add("hero-live"),Go(Un),window.__draw=He,window.__grab=()=>(He(),new Promise(We=>mi.toBlob(Xe=>fetch("/__save?name="+encodeURIComponent(Xt.get("grab")||"grab"),{method:"POST",body:Xe}).then(()=>We(Xe.size)),"image/png"))),requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__ready=!0}));return}let An=0,M=0,H=16.7,he=0,re=0,le=0,Ue=Ir?{dts:[],cpu:[],done:!1}:null,Ke=Xt.has("trace")?window.__trace=[]:null;function Be(V){if(r=requestAnimationFrame(Be),j&&An&&V-An<29)return;let ue=An?Math.min((V-An)/1e3,1):1/60;An=V;let Q=Vt.step(ue);if(Vo(Q.seam),Xn&&qt>3&&!Q.moving&&V>v&&!Ue)return;let we=Xn?0:Math.min(ue,.05);M+=we,fe.fresh&&(!Xn&&ve.pointer(fe.w,fe.v,fe.down,fe.near,1)&&qh(P(fe.x)?"metal":"piano",M),fe.fresh=!1),ve.base=(.55+1.3*(1-Q.seam)+.9*Q.energy)*(1+(z.hot?.9:-.5)*z.level),ve.step(we),xd.frame(we),G.length&&Q.energy<.15&&G.shift()();let He=performance.now();if(pt(M,we,Q),Fn(),Ke&&Ke.push([+V.toFixed(1),Math.round(scrollY),+Vt.out.seam.toFixed(5),+B.x.toFixed(5),+B.z.toFixed(5),Q.scene,+(performance.now()-He).toFixed(2),+(B.z-B.need).toFixed(4)]),qt===2&&($t.classList.add("hero-live"),window.__liveAt=Math.round(performance.now()),setTimeout(()=>k().catch(()=>{}),700)),Ue){++re>60&&!Ue.done&&(Ue.dts.push(ue*1e3),Ue.cpu.push(performance.now()-He),Ue.dts.length>=En("frames",300)&&Ve());return}j||(H+=(Math.min(ue*1e3,100)-H)*.05,++re>150&&le<4&&!Xt.has("fixed")&&(he=H>24?he+ue:0,he>2&&Q.energy<.05&&(he=0,le++,H=16.7,re=60,ke>.62?(ke*=.84,tt(!0)):(R.setCount(R.getCount()*.75),E()))))}function Ve(){Ue.done=!0;let V=i.getContext(),ue=new Uint8Array(4),Q=40,we=()=>{for(let ut=0;ut<Q;ut++)M+=1/60,ve.step(1/60),pt(M,1/60,Vt.out),Fn();V.readPixels(0,0,1,1,V.RGBA,V.UNSIGNED_BYTE,ue)};we();let He=performance.now();we(),we();let We=(performance.now()-He)/(Q*2),Xe=ut=>{let Le=ut.slice().sort((bt,nt)=>bt-nt);return{p50:+Le[Le.length>>1].toFixed(2),p95:+Le[Math.floor(Le.length*.95)].toFixed(2),max:+Le[Le.length-1].toFixed(2)}};window.__perf={fullFrameMs:+We.toFixed(2),frame:Xe(Ue.dts),script:Xe(Ue.cpu),res:$t.dataset.res,tier:e,textures:i.info.memory.textures}}if(Xt.has("step")){let V=1e3;window.__step=ue=>{V+=ue,Be(V),l()}}let Qe=()=>{Xt.has("step")||!r&&!document.hidden&&!a&&(An=0,r=requestAnimationFrame(Be))};document.addEventListener("visibilitychange",()=>document.hidden?l():Qe()),Vt.measure(),Vt.snap(),Qe(),Go(Un),mi.dispatchEvent(new CustomEvent("hero:ready",{bubbles:!0,detail:Un})),window.__ready=!0}zv();export{dM as hero};
