var ku=0,Ql=1,Hu=2;var Ur=1,Vu=2,sr=3,rs=0,Un=1,hn=2,Hi=0,rr=1,Bn=2,ec=3,tc=4,as=5;var Vi=100,Gu=101,Wu=102,qu=103,Xu=104,Yu=200,fi=201,Zu=202,$u=203,nc=204,Gi=205,Ku=206,Ju=207,ju=208,Qu=209,eh=210,th=211,nh=212,ih=213,sh=214,Oa=0,Ys=1,Ba=2,Zs=3,za=4,ka=5,Ha=6,Va=7,ic=0,rh=1,ah=2,ti=0,sc=1,rc=2,ac=3,oc=4,lc=5,cc=6,uc=7;var hc=300,Wi=301,os=302,Or=303,Br=304,$s=1e3,jn=1001,Ga=1002,Ft=1003,mo=1004;var dc=1005;var qt=1006,oh=1007;var zn=1008;var En=1009,fc=1010,pc=1011,ar=1012,go=1013,Zn=1014,kn=1015,vn=1016,vo=1017,xo=1018,Ss=1020,mc=35902,zr=35899,gc=1021,kr=1022,pn=1023,yi=1026,Si=1027,bs=1028,_o=1029,ls=1030,yo=1031;var Mo=1033,Hr=33776,Vr=33777,Gr=33778,Wr=33779,wo=35840,So=35841,bo=35842,Eo=35843,To=36196,Ao=37492,Ro=37496,Co=37488,Po=37489,qr=37490,Io=37491,Lo=37808,Do=37809,No=37810,Fo=37811,Uo=37812,Oo=37813,Bo=37814,zo=37815,ko=37816,Ho=37817,Vo=37818,Go=37819,Wo=37820,qo=37821,Xo=36492,Yo=36494,Zo=36495,$o=36283,Ko=36284,Xr=36285,Jo=36286;var _r=2300,Wa=2301,Na=2302,Xl=2303,Yl=2400,Zl=2401,$l=2402;var lh=3200;var vc=0,ch=1,mn="",Wn="srgb",vs="srgb-linear",yr="linear",zt="srgb";var Fa=7680;var uh=519,hh=512,dh=513,fh=514,xc=515,ph=516,mh=517,_c=518,yc=519,gh=35044,bi=35048;var Mc="300 es",Qn=2e3,Mr=2001;function af(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var of={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(of.Float16Array=Float16Array);function lf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ks(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function vh(){let i=Ks("canvas");return i.style.display="block",i}var uu={},Js=null;function wc(...i){let e="THREE."+i.shift();Js?Js("log",e,...i):console.log(e,...i)}function xh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function at(...i){i=xh(i);let e="THREE."+i.shift();if(Js)Js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=xh(i);let e="THREE."+i.shift();if(Js)Js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _i(...i){let e=i.join(" ");e in uu||(uu[e]=!0,at(...i))}function _h(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yh={[Oa]:Oa,[Ba]:Ha,[za]:za,[Zs]:ka,[Ys]:Ys,[Ha]:Ba,[Va]:Va,[ka]:Zs},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yl=Math.PI/180,qa=180/Math.PI;function Yr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[e&255]+Cn[e>>8&255]+"-"+Cn[e>>16&15|64]+Cn[e>>24&255]+"-"+Cn[t&63|128]+Cn[t>>8&255]+"-"+Cn[t>>16&255]+Cn[t>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function St(i,e,t){return Math.max(e,Math.min(t,i))}function cf(i,e){return(i%e+e)%e}function Ml(i,e,t){return(1-t)*i+t*e}function jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Sc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function uf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function hf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Cc=class Cc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;var Qe=Cc,wi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],m=r[a+1],v=r[a+2],_=r[a+3];if(h!==_||c!==u||l!==m||d!==v){let g=c*u+l*m+d*v+h*_;g<0&&(u=-u,m=-m,v=-v,_=-_,g=-g);let p=1-o;if(g<.9995){let x=Math.acos(g),S=Math.sin(x);p=Math.sin(p*x)/S,o=Math.sin(o*x)/S,c=c*p+u*o,l=l*p+m*o,d=d*p+v*o,h=h*p+_*o}else{c=c*p+u*o,l=l*p+m*o,d=d*p+v*o,h=h*p+_*o;let x=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=x,l*=x,d*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+d*h+c*m-l*u,e[t+1]=c*v+d*u+l*h-o*m,e[t+2]=l*v+d*m+o*u-c*h,e[t+3]=d*v-o*h-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(r/2),u=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*d*h+l*m*v,this._y=l*m*h-u*d*v,this._z=l*d*v+u*m*h,this._w=l*d*h-u*m*v;break;case"YXZ":this._x=u*d*h+l*m*v,this._y=l*m*h-u*d*v,this._z=l*d*v-u*m*h,this._w=l*d*h+u*m*v;break;case"ZXY":this._x=u*d*h-l*m*v,this._y=l*m*h+u*d*v,this._z=l*d*v+u*m*h,this._w=l*d*h-u*m*v;break;case"ZYX":this._x=u*d*h-l*m*v,this._y=l*m*h+u*d*v,this._z=l*d*v-u*m*h,this._w=l*d*h+u*m*v;break;case"YZX":this._x=u*d*h+l*m*v,this._y=l*m*h+u*d*v,this._z=l*d*v-u*m*h,this._w=l*d*h-u*m*v;break;case"XZY":this._x=u*d*h-l*m*v,this._y=l*m*h-u*d*v,this._z=l*d*v+u*m*h,this._w=l*d*h+u*m*v;break;default:at("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(d-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Pc=class Pc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-r*h,this.z=s+c*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wl.copy(this).projectOnVector(e),this.sub(wl)}reflect(e){return this.sub(wl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(St(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pc.prototype.isVector3=!0;var U=Pc,wl=new U,hu=new wi,Ic=class Ic{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],m=n[5],v=n[8],_=s[0],g=s[3],p=s[6],x=s[1],S=s[4],T=s[7],R=s[2],y=s[5],f=s[8];return r[0]=a*_+o*x+c*R,r[3]=a*g+o*S+c*y,r[6]=a*p+o*T+c*f,r[1]=l*_+d*x+h*R,r[4]=l*g+d*S+h*y,r[7]=l*p+d*T+h*f,r[2]=u*_+m*x+v*R,r[5]=u*g+m*S+v*y,r[8]=u*p+m*T+v*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*r,m=l*r-a*c,v=t*h+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=h*_,e[1]=(s*l-d*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(d*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sl.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sl.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ic.prototype.isMatrix3=!0;var ot=Ic,Sl=new ot,du=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function df(){let i={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mn?yr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[vs]:{primaries:e,whitePoint:n,transfer:yr,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Wn},outputColorSpaceConfig:{drawingBufferColorSpace:Wn}},[Wn]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Wn}}}),i}var Rt=df();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,Xa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ls===void 0&&(Ls=Ks("canvas")),Ls.width=e.width,Ls.height=e.height;let s=Ls.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ls}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ks("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Oi(t[n]/255)*255):t[n]=Oi(t[n]);return{data:t,width:e.width,height:e.height}}else return at("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ff=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bl(s[a].image)):r.push(bl(s[a]))}else r=bl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(at("Texture: Unable to serialize Texture."),{})}var pf=0,El=new U,bn=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=jn,s=jn,r=qt,a=zn,o=pn,c=En,l=i.DEFAULT_ANISOTROPY,d=mn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Yr(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(El).x}get height(){return this.source.getSize(El).y}get depth(){return this.source.getSize(El).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){at(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case jn:e.x=e.x<0?0:1;break;case Ga:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case jn:e.y=e.y<0?0:1;break;case Ga:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=hc;bn.DEFAULT_ANISOTROPY=1;var Lc=class Lc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],m=c[5],v=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+_)<.1&&Math.abs(v+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,T=(m+1)/2,R=(p+1)/2,y=(d+u)/4,f=(h+_)/4,b=(v+g)/4;return S>T&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=y/n,r=f/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=y/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=f/r,s=b/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-v)*(g-v)+(h-_)*(h-_)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(h-_)/x,this.z=(u-d)/x,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(St(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;var it=Lc,Ya=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends Ya{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},wr=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qs=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var po=class po{constructor(e,t,n,s,r,a,o,c,l,d,h,u,m,v,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,h,u,m,v,_,g)}set(e,t,n,s,r,a,o,c,l,d,h,u,m,v,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=m,p[7]=v,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new po().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),a=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,m=a*h,v=o*d,_=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=m+v*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=v+m*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*d,m=c*h,v=l*d,_=l*h;t[0]=u+_*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=m*o-v,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*d,m=c*h,v=l*d,_=l*h;t[0]=u-_*o,t[4]=-a*h,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*d,m=a*h,v=o*d,_=o*h;t[0]=c*d,t[4]=v*l-m,t[8]=u*l+_,t[1]=c*h,t[5]=_*l+u,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,m=a*l,v=o*c,_=o*l;t[0]=c*d,t[4]=_-u*h,t[8]=v*h+m,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=m*h+v,t[10]=u-_*h}else if(e.order==="XZY"){let u=a*c,m=a*l,v=o*c,_=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+_,t[5]=a*d,t[9]=m*h-v,t[2]=v*h-m,t[6]=o*d,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mf,e,gf)}lookAt(e,t,n){let s=this.elements;return Vn.subVectors(e,t),Vn.lengthSq()===0&&(Vn.z=1),Vn.normalize(),Ki.crossVectors(n,Vn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Vn.x+=1e-4:Vn.z+=1e-4,Vn.normalize(),Ki.crossVectors(n,Vn)),Ki.normalize(),oa.crossVectors(Vn,Ki),s[0]=Ki.x,s[4]=oa.x,s[8]=Vn.x,s[1]=Ki.y,s[5]=oa.y,s[9]=Vn.y,s[2]=Ki.z,s[6]=oa.z,s[10]=Vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],m=n[13],v=n[2],_=n[6],g=n[10],p=n[14],x=n[3],S=n[7],T=n[11],R=n[15],y=s[0],f=s[4],b=s[8],E=s[12],A=s[1],z=s[5],L=s[9],N=s[13],k=s[2],H=s[6],O=s[10],G=s[14],X=s[3],$=s[7],ie=s[11],Y=s[15];return r[0]=a*y+o*A+c*k+l*X,r[4]=a*f+o*z+c*H+l*$,r[8]=a*b+o*L+c*O+l*ie,r[12]=a*E+o*N+c*G+l*Y,r[1]=d*y+h*A+u*k+m*X,r[5]=d*f+h*z+u*H+m*$,r[9]=d*b+h*L+u*O+m*ie,r[13]=d*E+h*N+u*G+m*Y,r[2]=v*y+_*A+g*k+p*X,r[6]=v*f+_*z+g*H+p*$,r[10]=v*b+_*L+g*O+p*ie,r[14]=v*E+_*N+g*G+p*Y,r[3]=x*y+S*A+T*k+R*X,r[7]=x*f+S*z+T*H+R*$,r[11]=x*b+S*L+T*O+R*ie,r[15]=x*E+S*N+T*G+R*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],m=e[14],v=e[3],_=e[7],g=e[11],p=e[15],x=c*m-l*u,S=o*m-l*h,T=o*u-c*h,R=a*m-l*d,y=a*u-c*d,f=a*h-o*d;return t*(_*x-g*S+p*T)-n*(v*x-g*R+p*y)+s*(v*S-_*R+p*f)-r*(v*T-_*y+g*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(a*d-o*l)-n*(r*d-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],m=e[11],v=e[12],_=e[13],g=e[14],p=e[15],x=t*o-n*a,S=t*c-s*a,T=t*l-r*a,R=n*c-s*o,y=n*l-r*o,f=s*l-r*c,b=d*_-h*v,E=d*g-u*v,A=d*p-m*v,z=h*g-u*_,L=h*p-m*_,N=u*p-m*g,k=x*N-S*L+T*z+R*A-y*E+f*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/k;return e[0]=(o*N-c*L+l*z)*H,e[1]=(s*L-n*N-r*z)*H,e[2]=(_*f-g*y+p*R)*H,e[3]=(u*y-h*f-m*R)*H,e[4]=(c*A-a*N-l*E)*H,e[5]=(t*N-s*A+r*E)*H,e[6]=(g*T-v*f-p*S)*H,e[7]=(d*f-u*T+m*S)*H,e[8]=(a*L-o*A+l*b)*H,e[9]=(n*A-t*L-r*b)*H,e[10]=(v*y-_*T+p*x)*H,e[11]=(h*T-d*y-m*x)*H,e[12]=(o*E-a*z-c*b)*H,e[13]=(t*z-n*E+s*b)*H,e[14]=(_*S-v*R-g*x)*H,e[15]=(d*R-h*S+u*x)*H,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,h=o+o,u=r*l,m=r*d,v=r*h,_=a*d,g=a*h,p=o*h,x=c*l,S=c*d,T=c*h,R=n.x,y=n.y,f=n.z;return s[0]=(1-(_+p))*R,s[1]=(m+T)*R,s[2]=(v-S)*R,s[3]=0,s[4]=(m-T)*y,s[5]=(1-(u+p))*y,s[6]=(g+x)*y,s[7]=0,s[8]=(v+S)*f,s[9]=(g-x)*f,s[10]=(1-(u+_))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),c=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let l=1/a,d=1/o,h=1/c;return oi.elements[0]*=l,oi.elements[1]*=l,oi.elements[2]*=l,oi.elements[4]*=d,oi.elements[5]*=d,oi.elements[6]*=d,oi.elements[8]*=h,oi.elements[9]*=h,oi.elements[10]*=h,t.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),v,_;if(c)v=r/(a-r),_=a*r/(a-r);else if(o===Qn)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Mr)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),v,_;if(c)v=1/(a-r),_=a/(a-r);else if(o===Qn)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===Mr)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};po.prototype.isMatrix4=!0;var Et=po,Ds=new U,oi=new Et,mf=new U(0,0,0),gf=new U(1,1,1),Ki=new U,oa=new U,Vn=new U,pu=new Et,mu=new wi,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(St(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:at("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var Sr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vf=0,gu=new U,Ns=new wi,Ii=new Et,la=new U,mr=new U,xf=new U,_f=new wi,vu=new U(1,0,0),xu=new U(0,1,0),_u=new U(0,0,1),yu={type:"added"},yf={type:"removed"},Fs={type:"childadded",child:null},Tl={type:"childremoved",child:null},Al=!0,Rl=!0,hi=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=Yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new ei,n=new wi,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new ot}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Al,this.matrixWorldAutoUpdate=Rl,this.matrixWorldNeedsUpdate=!1,this.layers=new Sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(vu,e)}rotateY(e){return this.rotateOnAxis(xu,e)}rotateZ(e){return this.rotateOnAxis(_u,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vu,e)}translateY(e){return this.translateOnAxis(xu,e)}translateZ(e){return this.translateOnAxis(_u,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(mr,la,this.up):Ii.lookAt(la,mr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Ii),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(yu),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yf),Tl.child=e,this.dispatchEvent(Tl),Tl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(yu),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,_f,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Al}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Al=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rl=e}};hi.DEFAULT_UP=new U(0,1,0);var yn=class extends hi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mf={type:"move"},er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),m=.02,v=.005;l.inputState.pinching&&u>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Cl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var xt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Wn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=cf(e,1),t=St(t,0,1),n=St(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Cl(a,r,e+1/3),this.g=Cl(a,r,e),this.b=Cl(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Wn){function n(r){r!==void 0&&parseFloat(r)<1&&at("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:at("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);at("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Wn){let n=Mh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):at("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Oi(e.r),this.g=Oi(e.g),this.b=Oi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Wn){return Rt.workingToColorSpace(Pn.copy(this),e),Math.round(St(Pn.r*255,0,255))*65536+Math.round(St(Pn.g*255,0,255))*256+Math.round(St(Pn.b*255,0,255))}getHexString(e=Wn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Pn.copy(this),t);let n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Wn){Rt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,n=Pn.g,s=Pn.b;return e!==Wn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(li),this.setHSL(li.h+e,li.s+t,li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(li),e.getHSL(ds),li.s===0&&(li.h=ds.h),ds.s===0&&(ds.h=li.h);let n=Ml(li.h,ds.h,t),s=Ml(li.s,ds.s,t),r=Ml(li.l,ds.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new xt;xt.NAMES=Mh;var xs=class extends hi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new U,Li=new U,Pl=new U,Di=new U,Us=new U,Os=new U,Mu=new U,Il=new U,Ll=new U,Dl=new U,Nl=new it,Fl=new it,Ul=new it,br=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),Li.subVectors(n,t),Pl.subVectors(e,t);let a=ci.dot(ci),o=ci.dot(Li),c=ci.dot(Pl),l=Li.dot(Li),d=Li.dot(Pl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,m=(l*c-o*d)*u,v=(a*d-o*c)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Di)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Di.x),c.addScaledVector(a,Di.y),c.addScaledVector(o,Di.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Nl.setScalar(0),Fl.setScalar(0),Ul.setScalar(0),Nl.fromBufferAttribute(e,t),Fl.fromBufferAttribute(e,n),Ul.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Nl,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(Ul,r.z),a}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),Li.subVectors(e,t),ci.cross(Li).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ci.cross(Li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,n),Os.subVectors(r,n),Il.subVectors(e,n);let c=Us.dot(Il),l=Os.dot(Il);if(c<=0&&l<=0)return t.copy(n);Ll.subVectors(e,s);let d=Us.dot(Ll),h=Os.dot(Ll);if(d>=0&&h<=d)return t.copy(s);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),t.copy(n).addScaledVector(Us,a);Dl.subVectors(e,r);let m=Us.dot(Dl),v=Os.dot(Dl);if(v>=0&&m<=v)return t.copy(r);let _=m*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Os,o);let g=d*v-m*h;if(g<=0&&h-d>=0&&m-v>=0)return Mu.subVectors(r,s),o=(h-d)/(h-d+(m-v)),t.copy(s).addScaledVector(Mu,o);let p=1/(g+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(Us,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},es=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ca.copy(n.boundingBox)),ca.applyMatrix4(e.matrixWorld),this.union(ca)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gr),ua.subVectors(this.max,gr),Bs.subVectors(e.a,gr),zs.subVectors(e.b,gr),ks.subVectors(e.c,gr),!Ol(wf,Bs,zs,ks,ua)))return!1;Ji.subVectors(zs,Bs),ji.subVectors(ks,zs),fs.subVectors(Bs,ks);let t=[0,-Ji.z,Ji.y,0,-ji.z,ji.y,0,-fs.z,fs.y,Ji.z,0,-Ji.x,ji.z,0,-ji.x,fs.z,0,-fs.x,-Ji.y,Ji.x,0,-ji.y,ji.x,0,-fs.y,fs.x,0];return Ol(t,Bs,zs,ks,ua)?(ha.crossVectors(Ji,ji),t=[ha.x,ha.y,ha.z],Ol(t,Bs,zs,ks,ua)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new U,new U,new U,new U,new U,new U,new U,new U],ui=new U,ca=new es,Bs=new U,zs=new U,ks=new U,Ji=new U,ji=new U,fs=new U,gr=new U,ua=new U,ha=new U,ps=new U,wf=[1,0,0,0,1,0,0,0,1];function Ol(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),c=e.dot(ps),l=t.dot(ps),d=n.dot(ps);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var fn=new U,da=new Qe,Sf=0,Ct=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gh,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?Sc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix3(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):uf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hf(e,this.array)}};var Er=class extends Ct{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Tr=class extends Ct{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mn=class extends Ct{constructor(e,t,n){super(new Float32Array(e),t,n)}},bf=new es,vr=new U,Bl=new U,_s=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bf.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);let t=vr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(vr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(Bl)),this.expandByPoint(vr.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ef=0,Jn=new Et,zl=new hi,Hs=new U,Gn=new es,xr=new es,vi=new U,fa=new U,pa=new U,sn=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(af(e)?Tr:Er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return zl.lookAt(e),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&at("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(fa.addVectors(this.boundingBox.min,Gn.min),pa.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(fa),this.boundingBox.expandByPoint(pa)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(fa.addVectors(Gn.min,xr.min),pa.addVectors(Gn.max,xr.max),Gn.expandByPoint(fa),Gn.expandByPoint(pa)):(Gn.expandByPoint(xr.min),Gn.expandByPoint(xr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)vi.fromBufferAttribute(o,l),c&&(Hs.fromBufferAttribute(e,l),vi.add(Hs)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ct(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let E=0;E<n.count;E++)o[E]=new U,c[E]=new U;let d=new U,h=new U,u=new U,m=new Qe,v=new Qe,_=new Qe,g=new U,p=new U;function x(E,A,z){l[E]=l[A]=l[z]=1,d.fromBufferAttribute(n,E),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,z),m.fromBufferAttribute(r,E),v.fromBufferAttribute(r,A),_.fromBufferAttribute(r,z),h.sub(d),u.sub(d),v.sub(m),_.sub(m);let L=1/(v.x*_.y-_.x*v.y);isFinite(L)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(L),p.copy(u).multiplyScalar(v.x).addScaledVector(h,-_.x).multiplyScalar(L),o[E].add(g),o[A].add(g),o[z].add(g),c[E].add(p),c[A].add(p),c[z].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let E=0,A=S.length;E<A;++E){let z=S[E],L=z.start,N=z.count;for(let k=L,H=Math.min(e.count,L+N);k<H;k+=3)x(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let T=new U,R=new U,y=new U,f=new U;function b(E){y.fromBufferAttribute(s,E),f.copy(y);let A=o[E];T.copy(A),T.sub(y.multiplyScalar(y.dot(A))).normalize(),T.lengthSq()===0&&(Math.abs(f.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(f,T).normalize()),R.crossVectors(f,A);let L=R.dot(c[E])<0?-1:1;a.setXYZW(E,T.x,T.y,T.z,L)}for(let E=0,A=n.count;E<A;++E)l[E]&&b(E);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ct(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,d=new U,h=new U;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(d),c.add(d),l.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d),m=0,v=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*d;for(let p=0;p<d;p++)u[v++]=l[m++]}return new Ct(u,d,h)}if(this.index===null)return at("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){let u=l[d],m=e(u,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let m=l[h];d.push(m.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,m=h.length;u<m;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var kl=new U,Tf=new U,Af=new ot,Fn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=kl.subVectors(n,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(kl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Af.getNormalMatrix(e),s=this.coplanarPoint(kl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rf=0,ts=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=Yr(),this.name="",this.type="Material",this.blending=rr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nc,this.blendDst=Gi,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fa,this.stencilZFail=Fa,this.stencilZPass=Fa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){at(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){at(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Qe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fi=new U,Hl=new U,ma=new U,ga=new U,Bi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Hl.copy(e).add(t).multiplyScalar(.5),ma.copy(t).sub(e).normalize(),ga.copy(this.origin).sub(Hl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ma),o=ga.dot(this.direction),c=-ga.dot(ma),l=ga.lengthSq(),d=Math.abs(1-a*a),h,u,m,v;if(d>0)if(h=a*c-o,u=a*o-c,v=r*d,h>=0)if(u>=-v)if(u<=v){let _=1/d;h*=_,u*=_,m=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),m=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),m=-h*h+u*(u+2*c)+l;else u<=-v?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+u*(u+2*c)+l):u<=v?(h=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),m=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Hl).addScaledVector(ma,u),m}intersectSphere(e,t){if(e.radius<0)return null;Fi.subVectors(e.center,this.origin);let n=Fi.dot(this.direction),s=Fi.dot(Fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,m=e.z-a.z,v=t.x-a.x,_=t.y-a.y,g=t.z-a.z,p=n.x-a.x,x=n.y-a.y,S=n.z-a.z,T=Math.abs(c),R=Math.abs(l),y=Math.abs(d),f,b,E,A,z,L,N,k,H,O,G,X;if(T>=R&&T>=y?(E=c,L=h,H=v,X=p,c>=0?(f=l,b=d,A=u,z=m,N=_,k=g,O=x,G=S):(f=d,b=l,A=m,z=u,N=g,k=_,O=S,G=x)):R>=y?(E=l,L=u,H=_,X=x,l>=0?(f=d,b=c,A=m,z=h,N=g,k=v,O=S,G=p):(f=c,b=d,A=h,z=m,N=v,k=g,O=p,G=S)):(E=d,L=m,H=g,X=S,d>=0?(f=c,b=l,A=h,z=u,N=v,k=_,O=p,G=x):(f=l,b=c,A=u,z=h,N=_,k=v,O=x,G=p)),E===0)return null;let $=f/E,ie=b/E,Y=1/E,se=A-$*L,te=z-ie*L,D=N-$*H,me=k-ie*H,le=O-$*X,ce=G-ie*X,de=le*me-ce*D,he=se*ce-te*le,Oe=D*te-me*se;if(s){if(de<0||he<0||Oe<0)return null}else if((de<0||he<0||Oe<0)&&(de>0||he>0||Oe>0))return null;let Ee=de+he+Oe;if(Ee===0)return null;let We=Y*(de*L+he*H+Oe*X);return(Ee>0?We<0:We>0)?null:this.at(We/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Za=class extends ts{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},wu=new Et,ms=new Bi,va=new _s,Su=new U,xa=new U,_a=new U,ya=new U,bu=new U,Eu=new U,Tu=new U,Ma=new Qe,wa=new Qe,Sa=new Qe,Vl=new it,ba=new it,Au=new U,Ea=new U,Pt=class extends hi{constructor(e=new sn,t=new Za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){ba.setScalar(0);for(let l=0,d=a.length;l<d;l++){let h=c[l];h!==0&&(Vl.fromBufferAttribute(a[l],t),o?ba.addScaledVector(Vl,h):ba.addScaledVector(Vl.sub(n),h))}n.add(ba)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(va.containsPoint(ms.origin)===!1&&(ms.intersectSphere(va,Su)===null||ms.origin.distanceToSquared(Su)>(e.far-e.near)**2))&&(wu.copy(r).invert(),ms.copy(e.ray).applyMatrix4(wu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let g=u[v],p=a[g.materialIndex],x=Math.max(g.start,m.start),S=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let T=x,R=S;T<R;T+=3){let y=o.getX(T),f=o.getX(T+1),b=o.getX(T+2);s=Ta(this,p,e,n,l,d,h,y,f,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=v,p=_;g<p;g+=3){let x=o.getX(g),S=o.getX(g+1),T=o.getX(g+2);s=Ta(this,a,e,n,l,d,h,x,S,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let g=u[v],p=a[g.materialIndex],x=Math.max(g.start,m.start),S=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let T=x,R=S;T<R;T+=3){let y=T,f=T+1,b=T+2;s=Ta(this,p,e,n,l,d,h,y,f,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=v,p=_;g<p;g+=3){let x=g,S=g+1,T=g+2;s=Ta(this,a,e,n,l,d,h,x,S,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Cf(i,e,t,n,s,r,a,o){let c;if(e.side===Un?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===rs,o),c===null)return null;Ea.copy(o),Ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ea);return l<t.near||l>t.far?null:{distance:l,point:Ea.clone(),object:i}}function Ta(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,xa),i.getVertexAttribute("position",c,_a),i.getVertexAttribute("position",l,ya);let d=Cf(i,e,t,n,xa,_a,ya,Au);if(d){let h=new U;br.getBarycoord(Au,xa,_a,ya,h),s&&(i.getVertexAttribute("uv",o,Ma),i.getVertexAttribute("uv",c,wa),i.getVertexAttribute("uv",l,Sa),d.uv=new Qe().addScaledVector(Ma,h.x).addScaledVector(wa,h.y).addScaledVector(Sa,h.z)),r&&(i.getVertexAttribute("uv1",o,Ma),i.getVertexAttribute("uv1",c,wa),i.getVertexAttribute("uv1",l,Sa),d.uv1=new Qe().addScaledVector(Ma,h.x).addScaledVector(wa,h.y).addScaledVector(Sa,h.z)),a&&(i.getVertexAttribute("normal",o,bu),i.getVertexAttribute("normal",c,Eu),i.getVertexAttribute("normal",l,Tu),d.normal=new U().addScaledVector(bu,h.x).addScaledVector(Eu,h.y).addScaledVector(Tu,h.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};br.getNormal(xa,_a,ya,u.normal),d.face=u,d.barycoord=h}return d}var qn=class extends bn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ft,d=Ft,h,u){super(null,a,o,c,l,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tn=class extends Ct{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var gs=new _s,Pf=new Qe(.5,.5),Aa=new U,ys=class{constructor(e=new Fn,t=new Fn,n=new Fn,s=new Fn,r=new Fn,a=new Fn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],m=r[7],v=r[8],_=r[9],g=r[10],p=r[11],x=r[12],S=r[13],T=r[14],R=r[15];if(s[0].setComponents(l-a,m-d,p-v,R-x).normalize(),s[1].setComponents(l+a,m+d,p+v,R+x).normalize(),s[2].setComponents(l+o,m+h,p+_,R+S).normalize(),s[3].setComponents(l-o,m-h,p-_,R-S).normalize(),n)s[4].setComponents(c,u,g,T).normalize(),s[5].setComponents(l-c,m-u,p-g,R-T).normalize();else if(s[4].setComponents(l-c,m-u,p-g,R-T).normalize(),t===Qn)s[5].setComponents(l+c,m+u,p+g,R+T).normalize();else if(t===Mr)s[5].setComponents(c,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Pf.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Aa.x=s.normal.x>0?e.max.x:e.min.x,Aa.y=s.normal.y>0?e.max.y:e.min.y,Aa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Aa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new Et,$a=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ys),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ys),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Ka=class extends ts{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Cu=new Et,Kl=new Bi,Ra=new _s,Ca=new U,Ms=class extends hi{constructor(e=new sn,t=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(s),Ra.radius+=r,e.ray.intersectsSphere(Ra)===!1)return;Cu.copy(s).invert(),Kl.copy(e.ray).applyMatrix4(Cu);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let v=u,_=m;v<_;v++){let g=l.getX(v);Ca.fromBufferAttribute(h,g),Pu(Ca,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=u,_=m;v<_;v++)Ca.fromBufferAttribute(h,v),Pu(Ca,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pu(i,e,t,n,s,r,a){let o=Kl.distanceSqToPoint(i);if(o<t){let c=new U;Kl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ar=class extends bn{constructor(e=[],t=Wi,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var di=class extends bn{constructor(e,t,n=Zn,s,r,a,o=Ft,c=Ft,l,d=yi,h=1){if(d!==yi&&d!==Si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Rr=class extends di{constructor(e,t=Zn,n=Wi,s,r,a=Ft,o=Ft,c,l=yi){let d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Cr=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},tr=class i extends sn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],h=[],u=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Mn(l,3)),this.setAttribute("normal",new Mn(d,3)),this.setAttribute("uv",new Mn(h,2));function v(_,g,p,x,S,T,R,y,f,b,E){let A=T/f,z=R/b,L=T/2,N=R/2,k=y/2,H=f+1,O=b+1,G=0,X=0,$=new U;for(let ie=0;ie<O;ie++){let Y=ie*z-N;for(let se=0;se<H;se++){let te=se*A-L;$[_]=te*x,$[g]=Y*S,$[p]=k,l.push($.x,$.y,$.z),$[_]=0,$[g]=0,$[p]=y>0?1:-1,d.push($.x,$.y,$.z),h.push(se/f),h.push(1-ie/b),G+=1}}for(let ie=0;ie<b;ie++)for(let Y=0;Y<f;Y++){let se=u+Y+H*ie,te=u+Y+H*(ie+1),D=u+(Y+1)+H*(ie+1),me=u+(Y+1)+H*ie;c.push(se,te,me),c.push(te,D,me),X+=6}o.addGroup(m,X,E),m+=X,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ja=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){at("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,m=(a-d)/u;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Qe:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new Et;for(let m=0;m<=e;m++){let v=m/e;s[m]=this.getTangentAt(v,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(St(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(St(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function bc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,h){let u=(a-r)/l-(o-r)/(l+d)+(o-a)/d,m=(o-a)/d-(c-a)/(d+h)+(c-o)/h;u*=d,m*=d,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Iu=new U,Lu=new U,Gl=new bc,Wl=new bc,ql=new bc,Pr=class extends Ja{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(Lu.subVectors(s[0],s[1]).add(s[0]),l=Lu);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Iu.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Iu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(d),m);_<1e-4&&(_=1),v<1e-4&&(v=_),g<1e-4&&(g=_),Gl.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,v,_,g),Wl.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,v,_,g),ql.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,v,_,g)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),Wl.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),ql.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(Gl.calc(c),Wl.calc(c),ql.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var zi=class i extends sn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,u=t/c,m=[],v=[],_=[],g=[];for(let p=0;p<d;p++){let x=p*u-a;for(let S=0;S<l;S++){let T=S*h-r;v.push(T,-x,0),_.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let S=x+l*p,T=x+l*(p+1),R=x+1+l*(p+1),y=x+1+l*p;m.push(S,T,y),m.push(T,R,y)}this.setIndex(m),this.setAttribute("position",new Mn(v,3)),this.setAttribute("normal",new Mn(_,3)),this.setAttribute("uv",new Mn(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ir=class i extends sn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],d=[],h=e,u=(t-e)/s,m=new U,v=new Qe;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let p=r+g/n*a;m.x=h*Math.cos(p),m.y=h*Math.sin(p),c.push(m.x,m.y,m.z),l.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,d.push(v.x,v.y)}h+=u}for(let _=0;_<s;_++){let g=_*(n+1);for(let p=0;p<n;p++){let x=p+g,S=x,T=x+n+1,R=x+n+2,y=x+1;o.push(S,T,y),o.push(T,R,y)}}this.setIndex(o),this.setAttribute("position",new Mn(c,3)),this.setAttribute("normal",new Mn(l,3)),this.setAttribute("uv",new Mn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Lr=class i extends sn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],d=[],h=[],u=new U,m=new U,v=new U;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let p=0;p<=s;p++){let x=p/s*r;m.x=(e+t*Math.cos(g))*Math.cos(x),m.y=(e+t*Math.cos(g))*Math.sin(x),m.z=t*Math.sin(g),l.push(m.x,m.y,m.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),v.subVectors(m,u).normalize(),d.push(v.x,v.y,v.z),h.push(p/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let p=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,S=(s+1)*(_-1)+g,T=(s+1)*_+g;c.push(p,x,T),c.push(x,S,T)}this.setIndex(c),this.setAttribute("position",new Mn(l,3)),this.setAttribute("normal",new Mn(d,3)),this.setAttribute("uv",new Mn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Du(s))s.isRenderTargetTexture?(at("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function In(i){let e={};for(let t=0;t<i.length;t++){let n=Es(i[t]);for(let s in n)e[s]=n[s]}return e}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function If(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ec(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var wh={clone:Es,merge:In},Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends ts{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=If(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new xt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Et().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ja=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qa=class extends ts{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},eo=class extends ts{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Pa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},to=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=e,o=2*t-n;break;case $l:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Zl:a=e,c=2*n-t;break;case $l:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),_=v*v,g=_*v,p=-u*g+2*u*_-u*v,x=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*v+1,S=(-1-m)*g+(1.5+m)*_+.5*v,T=m*g-m*_;for(let R=0;R!==o;++R)r[R]=p*a[d+R]+x*a[l+R]+S*a[c+R]+T*a[h+R];return r}},no=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*d;return r}},io=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},so=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this.inTangents,h=this.outTangents;if(!d||!h){let v=(n-t)/(s-t),_=1-v;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*v;return r}let u=o*2,m=e-1;for(let v=0;v!==o;++v){let _=a[l+v],g=a[c+v],p=m*u+v*2,x=h[p],S=h[p+1],T=e*u+v*2,R=d[T],y=d[T+1],f=Ff(n,t,x,R,s);r[v]=Sh(f,_,S,y,g)}return r}};function Sh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Nf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ff(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Sh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Nf(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Xn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Pa(e.settings)&&(n.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new to(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new so(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case _r:t=this.InterpolantFactoryMethodDiscrete;break;case Wa:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break;case Xl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return at("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return Xl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Pa(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Pa(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){ut("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){ut("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&lf(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){ut("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,u=h-n,m=h+n;for(let v=0;v!==n;++v){let _=t[h+v];if(_!==t[u+v]||_!==t[m+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Pa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Xn.prototype.ValueTypeName="";Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=Wa;var is=class extends Xn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=_r;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var ro=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};ro.prototype.ValueTypeName="color";var ao=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};ao.prototype.ValueTypeName="number";var oo=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)wi.slerpFlat(r,0,a,l-o,a,l,c);return r}},Dr=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}};Dr.prototype.ValueTypeName="quaternion";Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Xn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=_r;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var lo=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}};lo.prototype.ValueTypeName="vector";var Ua={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Uu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Uu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Uu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var co=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let m=l[h],v=l[h+1];if(m.global&&(m.lastIndex=0),m.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bh=new co,nr=class{constructor(e){this.manager=e!==void 0?e:bh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};nr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gs=new WeakMap,uo=class extends nr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ua.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Gs.get(a);h===void 0&&(h=[],Gs.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=Ks("img");function c(){d(),t&&t(this);let h=Gs.get(this)||[];for(let u=0;u<h.length;u++){let m=h[u];m.onLoad&&m.onLoad(this)}Gs.delete(this),r.manager.itemEnd(e)}function l(h){d(),s&&s(h),Ua.remove(`image:${e}`);let u=Gs.get(this)||[];for(let m=0;m<u.length;m++){let v=u[m];v.onError&&v.onError(h)}Gs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ua.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ws=class extends nr{constructor(e){super(e)}load(e,t,n,s){let r=new bn,a=new uo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var Ia=new U,La=new wi,xi=new U,ki=class extends hi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ia,La,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ia,La,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,xi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new U,Ou=new Qe,Bu=new Qe,gn=class extends ki{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qa*2*Math.atan(Math.tan(yl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,Ou,Bu),t.subVectors(Bu,Ou)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ho=class extends ki{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Yn=class extends sn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ws=-90,qs=1,ir=class extends hi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(Ws,qs,e,t);s.layers=this.layers,this.add(s);let r=new gn(Ws,qs,e,t);r.layers=this.layers,this.add(r);let a=new gn(Ws,qs,e,t);a.layers=this.layers,this.add(a);let o=new gn(Ws,qs,e,t);o.layers=this.layers,this.add(o);let c=new gn(Ws,qs,e,t);c.layers=this.layers,this.add(c);let l=new gn(Ws,qs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},fo=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Tc="\\[\\]\\.:\\/",Uf=new RegExp("["+Tc+"]","g"),Ac="[^"+Tc+"]",Of="[^"+Tc.replace("\\.","")+"]",Bf=/((?:WC+[\/:])*)/.source.replace("WC",Ac),zf=/(WCOD+)?/.source.replace("WCOD",Of),kf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),Hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),Vf=new RegExp("^"+Bf+zf+kf+Hf+"$"),Gf=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],Jl=class{constructor(e,t,n){let s=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Uf,"")}static parseTrackName(e){let t=Vf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){at("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(t.objectIndex)||Da.includes(s)||Da.includes(r)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Jl;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Dx=new Float32Array(1);var Dc=class Dc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Dc.prototype.isMatrix2=!0;var jl=Dc,zu=new Qe,Nr=class{constructor(e=new Qe(1/0,1/0),t=new Qe(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=zu.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zu).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var Ui=Wf();function Wf(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,d=0;for(;(l&8388608)===0;)l<<=1,d-=8388608;l&=-8388609,d+=947912704,r[c]=l|d}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function qf(i){Math.abs(i)>65504&&at("DataUtils.toHalfFloat(): Value out of range."),i=St(i,-65504,65504),Ui.floatView[0]=i;let e=Ui.uint32View[0],t=e>>23&511;return Ui.baseTable[t]+((e&8388607)>>Ui.shiftTable[t])}function Xf(i){let e=i>>10;return Ui.uint32View[0]=Ui.mantissaTable[Ui.offsetTable[e]+(i&1023)]+Ui.exponentTable[e],Ui.floatView[0]}var Fr=class{static toHalfFloat(e){return qf(e)}static fromHalfFloat(e){return Xf(e)}};function Rc(i,e,t,n){let s=Yf(n);switch(t){case gc:return i*e;case bs:return i*e/s.components*s.byteLength;case _o:return i*e/s.components*s.byteLength;case ls:return i*e*2/s.components*s.byteLength;case yo:return i*e*2/s.components*s.byteLength;case kr:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case Mo:return i*e*4/s.components*s.byteLength;case Hr:case Vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case So:case Eo:return Math.max(i,16)*Math.max(e,8)/4;case wo:case bo:return Math.max(i,8)*Math.max(e,8)/2;case To:case Ao:case Co:case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ro:case qr:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xo:case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $o:case Ko:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Xr:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yf(i){switch(i){case En:case fc:return{byteLength:1,components:1};case ar:case pc:case vn:return{byteLength:2,components:1};case vo:case xo:return{byteLength:2,components:4};case Zn:case go:case kn:return{byteLength:4,components:1};case mc:case zr:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?at("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Xh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $f(i){let e=new WeakMap;function t(c,l){let d=c.array,h=c.usage,u=d.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,d,h),c.onUploadCallback();let v;if(d instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)v=i.HALF_FLOAT;else if(d instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=i.SHORT;else if(d instanceof Uint32Array)v=i.UNSIGNED_INT;else if(d instanceof Int32Array)v=i.INT;else if(d instanceof Int8Array)v=i.BYTE;else if(d instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:m,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,d){let h=l.array,u=l.updateRanges;if(i.bindBuffer(d,c),u.length===0)i.bufferSubData(d,0,h);else{u.sort(s);let m=0;for(let v=1;v<u.length;v++){let _=u[m],g=u[v];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++m,u[m]=g)}u.length=m+1;for(let v=0,_=u.length;v<_;v++){let g=u[v];i.bufferSubData(d,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let d=e.get(c);if(d===void 0)e.set(c,t(c,l));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,c,l),d.version=c.version}}return{get:r,remove:a,update:o}}var Kf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ep=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ap=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,op=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cp=`#ifdef USE_IRIDESCENCE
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
#endif`,up=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_p=`#define PI 3.141592653589793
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
} // validated`,yp=`vec3 transformedNormal = objectNormal;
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
#endif`,Mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ep="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Hp=`#ifdef USE_ANISOTROPY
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
#endif`,Vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xp=`PhysicalMaterial material;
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
#endif`,Yp=`uniform sampler2D dfgLUT;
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
}`,Zp=`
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
#endif`,$p=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,im=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rm=`#if defined( USE_POINTS_UV )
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
#endif`,am=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,om=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`#ifdef USE_MORPHTARGETS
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
#endif`,dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xm=`#ifdef USE_NORMALMAP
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
#endif`,_m=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Im=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gm=`#ifdef USE_TRANSMISSION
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
#endif`,Wm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Km=`uniform sampler2D t2D;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`uniform float backgroundBlurriness;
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t0=`#include <common>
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
}`,n0=`#if DEPTH_PACKING == 3200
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
}`,i0=`#define DISTANCE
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
}`,s0=`#define DISTANCE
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o0=`uniform float scale;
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
}`,l0=`uniform vec3 diffuse;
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
}`,c0=`#include <common>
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
}`,u0=`uniform vec3 diffuse;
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
}`,h0=`#define LAMBERT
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
}`,d0=`#define LAMBERT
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
}`,f0=`#define MATCAP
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
}`,p0=`#define MATCAP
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
}`,m0=`#define NORMAL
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
}`,g0=`#define NORMAL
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
}`,v0=`#define PHONG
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
}`,x0=`#define PHONG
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
}`,_0=`#define STANDARD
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
}`,y0=`#define STANDARD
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
}`,M0=`#define TOON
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
}`,w0=`#define TOON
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
}`,S0=`uniform float size;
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
}`,b0=`uniform vec3 diffuse;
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
}`,E0=`#include <common>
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
}`,T0=`uniform vec3 color;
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
}`,A0=`uniform float rotation;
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
}`,R0=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Kf,alphahash_pars_fragment:Jf,alphamap_fragment:jf,alphamap_pars_fragment:Qf,alphatest_fragment:ep,alphatest_pars_fragment:tp,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:ap,beginnormal_vertex:op,bsdfs:lp,iridescence_fragment:cp,bumpmap_pars_fragment:up,clipping_planes_fragment:hp,clipping_planes_pars_fragment:dp,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:vp,color_vertex:xp,common:_p,defaultnormal_vertex:yp,displacementmap_pars_vertex:Mp,displacementmap_vertex:wp,emissivemap_fragment:Sp,emissivemap_pars_fragment:bp,colorspace_fragment:Ep,colorspace_pars_fragment:Tp,envmap_fragment:Ap,envmap_common_pars_fragment:Rp,envmap_pars_fragment:Cp,envmap_pars_vertex:Pp,envmap_physical_pars_fragment:Hp,envmap_vertex:Ip,fog_vertex:Lp,fog_pars_vertex:Dp,fog_fragment:Np,fog_pars_fragment:Fp,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Op,lights_lambert_fragment:Bp,lights_lambert_pars_fragment:zp,lights_pars_begin:kp,lights_toon_fragment:Vp,lights_toon_pars_fragment:Gp,lights_phong_fragment:Wp,lights_phong_pars_fragment:qp,lights_physical_fragment:Xp,lights_physical_pars_fragment:Yp,lights_fragment_begin:Zp,lights_fragment_maps:$p,lights_fragment_end:Kp,lightprobes_pars_fragment:Jp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:em,logdepthbuf_vertex:tm,map_fragment:nm,map_pars_fragment:im,map_particle_fragment:sm,map_particle_pars_fragment:rm,metalnessmap_fragment:am,metalnessmap_pars_fragment:om,morphinstance_vertex:lm,morphcolor_vertex:cm,morphnormal_vertex:um,morphtarget_pars_vertex:hm,morphtarget_vertex:dm,normal_fragment_begin:fm,normal_fragment_maps:pm,normal_pars_fragment:mm,normal_pars_vertex:gm,normal_vertex:vm,normalmap_pars_fragment:xm,clearcoat_normal_fragment_begin:_m,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:Mm,iridescence_pars_fragment:wm,opaque_fragment:Sm,packing:bm,premultiplied_alpha_fragment:Em,project_vertex:Tm,dithering_fragment:Am,dithering_pars_fragment:Rm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Pm,shadowmap_pars_fragment:Im,shadowmap_pars_vertex:Lm,shadowmap_vertex:Dm,shadowmask_pars_fragment:Nm,skinbase_vertex:Fm,skinning_pars_vertex:Um,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:zm,specularmap_pars_fragment:km,tonemapping_fragment:Hm,tonemapping_pars_fragment:Vm,transmission_fragment:Gm,transmission_pars_fragment:Wm,uv_pars_fragment:qm,uv_pars_vertex:Xm,uv_vertex:Ym,worldpos_vertex:Zm,background_vert:$m,background_frag:Km,backgroundCube_vert:Jm,backgroundCube_frag:jm,cube_vert:Qm,cube_frag:e0,depth_vert:t0,depth_frag:n0,distance_vert:i0,distance_frag:s0,equirect_vert:r0,equirect_frag:a0,linedashed_vert:o0,linedashed_frag:l0,meshbasic_vert:c0,meshbasic_frag:u0,meshlambert_vert:h0,meshlambert_frag:d0,meshmatcap_vert:f0,meshmatcap_frag:p0,meshnormal_vert:m0,meshnormal_frag:g0,meshphong_vert:v0,meshphong_frag:x0,meshphysical_vert:_0,meshphysical_frag:y0,meshtoon_vert:M0,meshtoon_frag:w0,points_vert:S0,points_frag:b0,shadow_vert:E0,shadow_frag:T0,sprite_vert:A0,sprite_frag:R0},Kr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tr(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:Es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Hi});r.uniforms.tEquirect.value=t;let a=new Pt(s,r),o=t.minFilter;return t.minFilter===zn&&(t.minFilter=qt),new ir(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},tl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ir(1,10,null),this._boxMesh=new Pt(new tr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Wi||e.mapping===os?(this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Eh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Th(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Eh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nl(i,e,t){return new Kr(i,{minFilter:zn,generateMipmaps:e,type:vn,colorSpace:vs,depthBuffer:t})}function lr(i,e,t){return new It({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:Un,blending:Hi,depthTest:!1,depthWrite:!1})}function Eh(i){return lr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Th(i){return lr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C0=256,Ah=256,P0=512,Uc=class{constructor(e){this._cubeMapGenerator=new tl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(jo(6/r),16),C0),o=Math.min(2*a,Ah),c=2/o,l=2/a,d=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nl(a,!1,!1),n.texture.minFilter=qt);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=I0());let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Wi||e.mapping===os?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(jo(s),Ah),P0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function I0(){return lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xe={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Ti={basic:{uniforms:In([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:In([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:In([Xe.common,Xe.specularmap,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,Xe.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:In([Xe.common,Xe.envmap,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.roughnessmap,Xe.metalnessmap,Xe.fog,Xe.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:In([Xe.common,Xe.aomap,Xe.lightmap,Xe.emissivemap,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.gradientmap,Xe.fog,Xe.lights,{emissive:{value:new xt(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:In([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,Xe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:In([Xe.points,Xe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:In([Xe.common,Xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:In([Xe.common,Xe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:In([Xe.common,Xe.bumpmap,Xe.normalmap,Xe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:In([Xe.sprite,Xe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:In([Xe.common,Xe.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:In([Xe.lights,Xe.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ti.physical={uniforms:In([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Qo={r:0,b:0,g:0},L0=new Et,Yh=new ot;Yh.set(-1,0,0,0,1,0,0,0,1);function D0(i,e,t,n,s,r){let a=new xt(0),o=s===!0?0:1,c,l,d=null,h=0,u=null,m=new WeakMap,v=null;function _(R){let y=R.isScene===!0?R.background:null;if(y&&y.isTexture){let f=y.mapping;(f===Wi||f===os||f===Or||f===Br)&&R.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=g(R):y=e.get(y)}return y}function g(R){let y=R.background,f=m.get(R);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(R,f));let b=R.backgroundBlurriness;if(f.texture!==y||f.version!==y.pmremVersion||f.blurriness!==b){let E=y.image;if(!(E&&(y.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;v===null&&(v=new Uc(i)),f.renderTarget=v.fromTexture(y,b,f.renderTarget),f.texture!==y&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),y.addEventListener("dispose",f.onTextureDispose),f.texture=y),f.version=y.pmremVersion,f.blurriness=b}return f.renderTarget.texture}function p(R){let y=!1,f=_(R);f===null?S(a,o):f&&f.isColor&&(S(f,1),y=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,y){let f=_(y);f&&f.isCubeTexture?(l===void 0&&(l=new Pt(new tr(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Es(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L0.makeRotationFromEuler(y.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yh),l.material.toneMapped=Rt.getTransfer(f.colorSpace)!==zt,(d!==f||h!==f.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new Pt(new zi(2,2),new It({name:"BackgroundMaterial",uniforms:Es(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Rt.getTransfer(f.colorSpace)!==zt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(d!==f||h!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=f,h=f.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function S(R,y){R.getRGB(Qo,Ec(i)),t.buffers.color.setClear(Qo.r,Qo.g,Qo.b,y,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(R,y=1){a.set(R),o=y,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,S(a,o)},render:p,addToRenderList:x,dispose:T}}function N0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(z,L,N,k,H){let O=!1,G=h(z,k,N,L);r!==G&&(r=G,l(r.object)),O=m(z,k,N,H),O&&v(z,k,N,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,T(z,L,N,k),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return i.createVertexArray()}function l(z){return i.bindVertexArray(z)}function d(z){return i.deleteVertexArray(z)}function h(z,L,N,k){let H=k.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let G=z.isInstancedMesh===!0?z.id:0,X=O[G];X===void 0&&(X={},O[G]=X);let $=X[N.id];$===void 0&&($={},X[N.id]=$);let ie=$[H];return ie===void 0&&(ie=u(c()),$[H]=ie),ie}function u(z){let L=[],N=[],k=[];for(let H=0;H<t;H++)L[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:k,object:z,attributes:{},index:null}}function m(z,L,N,k){let H=r.attributes,O=L.attributes,G=0,X=N.getAttributes();for(let $ in X)if(X[$].location>=0){let Y=H[$],se=O[$];if(se===void 0&&($==="instanceMatrix"&&z.instanceMatrix&&(se=z.instanceMatrix),$==="instanceColor"&&z.instanceColor&&(se=z.instanceColor)),Y===void 0||Y.attribute!==se||se&&Y.data!==se.data)return!0;G++}return r.attributesNum!==G||r.index!==k}function v(z,L,N,k){let H={},O=L.attributes,G=0,X=N.getAttributes();for(let $ in X)if(X[$].location>=0){let Y=O[$];Y===void 0&&($==="instanceMatrix"&&z.instanceMatrix&&(Y=z.instanceMatrix),$==="instanceColor"&&z.instanceColor&&(Y=z.instanceColor));let se={};se.attribute=Y,Y&&Y.data&&(se.data=Y.data),H[$]=se,G++}r.attributes=H,r.attributesNum=G,r.index=k}function _(){let z=r.newAttributes;for(let L=0,N=z.length;L<N;L++)z[L]=0}function g(z){p(z,0)}function p(z,L){let N=r.newAttributes,k=r.enabledAttributes,H=r.attributeDivisors;N[z]=1,k[z]===0&&(i.enableVertexAttribArray(z),k[z]=1),H[z]!==L&&(i.vertexAttribDivisor(z,L),H[z]=L)}function x(){let z=r.newAttributes,L=r.enabledAttributes;for(let N=0,k=L.length;N<k;N++)L[N]!==z[N]&&(i.disableVertexAttribArray(N),L[N]=0)}function S(z,L,N,k,H,O,G){G===!0?i.vertexAttribIPointer(z,L,N,H,O):i.vertexAttribPointer(z,L,N,k,H,O)}function T(z,L,N,k){_();let H=k.attributes,O=N.getAttributes(),G=L.defaultAttributeValues;for(let X in O){let $=O[X];if($.location>=0){let ie=H[X];if(ie===void 0&&(X==="instanceMatrix"&&z.instanceMatrix&&(ie=z.instanceMatrix),X==="instanceColor"&&z.instanceColor&&(ie=z.instanceColor)),ie!==void 0){let Y=ie.normalized,se=ie.itemSize,te=e.get(ie);if(te===void 0)continue;let D=te.buffer,me=te.type,le=te.bytesPerElement,ce=me===i.INT||me===i.UNSIGNED_INT||ie.gpuType===go;if(ie.isInterleavedBufferAttribute){let de=ie.data,he=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Oe=ie.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ee=0;Ee<$.locationSize;Ee++)p($.location+Ee,de.meshPerAttribute);z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ee=0;Ee<$.locationSize;Ee++)g($.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,D);for(let Ee=0;Ee<$.locationSize;Ee++)S($.location+Ee,se/$.locationSize,me,Y,he*le,(Oe+se/$.locationSize*Ee)*le,ce)}else{if(ie.isInstancedBufferAttribute){for(let de=0;de<$.locationSize;de++)p($.location+de,ie.meshPerAttribute);z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let de=0;de<$.locationSize;de++)g($.location+de);i.bindBuffer(i.ARRAY_BUFFER,D);for(let de=0;de<$.locationSize;de++)S($.location+de,se/$.locationSize,me,Y,se*le,se/$.locationSize*de*le,ce)}}else if(G!==void 0){let Y=G[X];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv($.location,Y);break;case 3:i.vertexAttrib3fv($.location,Y);break;case 4:i.vertexAttrib4fv($.location,Y);break;default:i.vertexAttrib1fv($.location,Y)}}}}x()}function R(){E();for(let z in n){let L=n[z];for(let N in L){let k=L[N];for(let H in k){let O=k[H];for(let G in O)d(O[G].object),delete O[G];delete k[H]}}delete n[z]}}function y(z){if(n[z.id]===void 0)return;let L=n[z.id];for(let N in L){let k=L[N];for(let H in k){let O=k[H];for(let G in O)d(O[G].object),delete O[G];delete k[H]}}delete n[z.id]}function f(z){for(let L in n){let N=n[L];for(let k in N){let H=N[k];if(H[z.id]===void 0)continue;let O=H[z.id];for(let G in O)d(O[G].object),delete O[G];delete H[z.id]}}}function b(z){for(let L in n){let N=n[L],k=z.isInstancedMesh===!0?z.id:0,H=N[k];if(H!==void 0){for(let O in H){let G=H[O];for(let X in G)d(G[X].object),delete G[X];delete H[O]}delete N[k],Object.keys(N).length===0&&delete n[L]}}}function E(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:A,dispose:R,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function F0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,d){d!==0&&(i.drawArraysInstanced(n,c,l,d),t.update(l,n,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,d);let u=0;for(let m=0;m<d;m++)u+=l[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function U0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==pn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let b=f===vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==En&&f!==kn&&!b&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(at("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&at("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&at("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),y=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:T,maxSamples:R,samples:y}}function O0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Fn,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let m=h.length!==0||u||n!==0||s;return s=u,n=h.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,m){let v=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||v===null||v.length===0||r&&!g)r?d(null):l();else{let x=r?0:n,S=x*4,T=p.clippingState||null;c.value=T,T=d(v,u,S,m);for(let R=0;R!==S;++R)T[R]=t[R];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,m,v){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=c.value,v!==!0||g===null){let p=m+_*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,T=m;S!==_;++S,T+=4)a.copy(h[S]).applyMatrix4(x,o),a.normal.toArray(g,T),g[T+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Rh=256,B0=3,z0=20,Zh=256,$h=16,k0=3,H0=new U,V0=new xt,il=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=H0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(V0));let g=new ir(n,s,d);return g.position.copy(o),g.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=v,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Rh,jo(e))}_fromTexture(e,t){e.mapping===Wi||e.mapping===os?this._setSize(e.image.length===0?Rh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nl(e,!1,!1),n=Math.log2(e)-B0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=G0(),this._integrationMaterial=W0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$h);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-k0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Zh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=q0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function G0(){return lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zh}u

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
	`)}function W0(){return lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$h}},`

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
	`)}function q0(){return lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z0}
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
	`)}function X0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Or||m===Br)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new Kr(v.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===Or||m===Br,_=m===Wi||m===os;if(v||_){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new il(i)),g=v?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return v&&x&&x.height>0||_&&x&&c(x)?(n===null&&(n=new il(i)),g=v?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,m){return m===Or?u.mapping=Wi:m===Br&&(u.mapping=os),u}function c(u){let m=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&m++;return m===v}function l(u){let m=u.target;m.removeEventListener("dispose",l);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function d(u){let m=u.target;m.removeEventListener("dispose",d);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Y0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function Z0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let _=r.get(v);_&&(e.remove(_),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(v){let _=v.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function h(v){let _=v.index,g=v.attributes.position,p=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,S=g.count>=65535?Tr:Er,T=new S(Math.ceil(x/3)*6,1),R=T.array;if(_!==null){let f=_.array;p=_.version;for(let b=0,E=0;b<x;b+=3){let A=f[b+0],z=f[b+1],L=f[b+2];R[E++]=A,R[E++]=z,R[E++]=z,R[E++]=L,R[E++]=L,R[E++]=A}}else{p=g.version;for(let f=0,b=0;f<x;f+=3){let E=f+0,A=f+1,z=f+2;R[b++]=E,R[b++]=A,R[b++]=A,R[b++]=z,R[b++]=z,R[b++]=E}}T.version=p;let y=r.get(v);y&&e.remove(y),r.set(v,T)}function u(v){let _=r.get(v);if(_){let g=v.index;g!==null&&_.version<g.version&&h(v)}else h(v);return r.get(v)}function m(){for(let v in s){let _=s[v].deref();_!==void 0&&c(_)}}return{get:l,update:d,getWireframeAttribute:u,dispose:m}}function $0(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function l(h,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,h*a,m),t.update(u,n,m))}function d(h,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,m);let _=0;for(let g=0;g<m;g++)_+=u[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function K0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ut("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function J0(i,e,t){let n=new WeakMap,s=new it;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let E=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;m===!0&&(S=1),v===!0&&(S=2),_===!0&&(S=3);let T=o.attributes.position.count*S,R=1;T>e.maxTextureSize&&(R=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let y=new Float32Array(T*R*4*h),f=new wr(y,T,R,h);f.type=kn,f.needsUpdate=!0;let b=S*4;for(let A=0;A<h;A++){let z=g[A],L=p[A],N=x[A],k=T*R*4*A;for(let H=0;H<z.count;H++){let O=H*b;m===!0&&(s.fromBufferAttribute(z,H),y[k+O+0]=s.x,y[k+O+1]=s.y,y[k+O+2]=s.z,y[k+O+3]=0),v===!0&&(s.fromBufferAttribute(L,H),y[k+O+4]=s.x,y[k+O+5]=s.y,y[k+O+6]=s.z,y[k+O+7]=0),_===!0&&(s.fromBufferAttribute(N,H),y[k+O+8]=s.x,y[k+O+9]=s.y,y[k+O+10]=s.z,y[k+O+11]=N.itemSize===4?s.w:1)}}u={count:h,texture:f,size:new Qe(T,R)},n.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function j0(i,e,t,n,s){let r=new WeakMap;function a(l){let d=s.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==d&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,d))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==d&&(m.update(),r.set(m,d))}return u}function o(){r=new WeakMap}function c(l){let d=l.target;d.removeEventListener("dispose",c),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var Q0={[sc]:"LINEAR_TONE_MAPPING",[rc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[oc]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[uc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function eg(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,d=new sn;d.setAttribute("position",new Mn([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Mn([0,2,0,0,2,0],2));let h=new ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pt(d,h),m=new ho(-1,1,1,-1,0,1),v=null,_=null,g=!1,p,x=null,S=[],T=!1,R=performance.now();this.setSize=function(y,f){a.setSize(y,f),o!==null&&o.setSize(y,f),c!==null&&c.setSize(y,f);for(let b=0;b<S.length;b++){let E=S[b];E.setSize&&E.setSize(y,f)}},this.setEffects=function(y){S=y,T=S.length>0&&S[0].isRenderPass===!0;let f=a.width,b=a.height;S.length>0&&o===null&&(o=new un(f,b,{type:vn,depthBuffer:!1,stencilBuffer:!1}),c=new un(f,b,{type:vn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&S.some(A=>A.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&l===null&&(l=new di(f,b),r===!0&&(l.format=Si,l.type=Ss)),a.dispose(),a.depthTexture=E?l:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let A=0;A<S.length;A++){let z=S[A];z.setSize&&z.setSize(f,b),E&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(l)}},this.begin=function(y,f){if(g||y.toneMapping===ti&&S.length===0)return!1;if(x=f,f!==null){let b=f.width,E=f.height;(a.width!==b||a.height!==E)&&this.setSize(b,E)}return T===!1&&y.setRenderTarget(a),p=y.toneMapping,y.toneMapping=ti,!0},this.hasRenderPass=function(){return T},this.end=function(y){y.toneMapping=p,g=!0;let f=performance.now(),b=(f-R)/1e3;R=f;let E=a,A=o;for(let z=0;z<S.length;z++){let L=S[z];L.enabled!==!1&&(L.render(y,A,E,b),L.needsSwap!==!1&&(E=A,A=A===o?c:o))}if(v!==y.outputColorSpace||_!==y.toneMapping){v=y.outputColorSpace,_=y.toneMapping,h.defines={},Rt.getTransfer(v)===zt&&(h.defines.SRGB_TRANSFER="");let z=Q0[_];z&&(h.defines[z]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=E.texture,y.setRenderTarget(x),y.render(u,m),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}var Kh=new bn,Jh=new di(1,1),jh=new Rr(1),Qh=new wr,ed=new Qs,td=new Ar,Ch=[],Ph=[],Ih=new Float32Array(16),Lh=new Float32Array(9),Dh=new Float32Array(4);function cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ch[s];if(r===void 0&&(r=new Float32Array(s),Ch[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function xn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=Ph[e];t===void 0&&(t=new Int32Array(e),Ph[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Dh.set(n),i.uniformMatrix2fv(this.addr,!1,Dh),_n(t,n)}}function ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Lh.set(n),i.uniformMatrix3fv(this.addr,!1,Lh),_n(t,n)}}function og(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(xn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(xn(t,n))return;Ih.set(n),i.uniformMatrix4fv(this.addr,!1,Ih),_n(t,n)}}function lg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function dg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function mg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function al(i){return i.version===0&&(i.compareFunction=yc,i.needsUpdate=!0),i}function gg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=al(Jh):r=Kh,t.setTexture2D(e||r,s)}function vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ed,s)}function xg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=al(jh):r=td,t.setTextureCube(e||r,s)}function _g(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qh,s)}function yg(i){switch(i){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return ug;case 35669:case 35673:return hg;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return _g}}function Mg(i,e){i.uniform1fv(this.addr,e)}function wg(i,e){let t=cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Sg(i,e){let t=cr(e,this.size,3);i.uniform3fv(this.addr,t)}function bg(i,e){let t=cr(e,this.size,4);i.uniform4fv(this.addr,t)}function Eg(i,e){let t=cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Tg(i,e){let t=cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Ag(i,e){let t=cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Rg(i,e){i.uniform1iv(this.addr,e)}function Cg(i,e){i.uniform2iv(this.addr,e)}function Pg(i,e){i.uniform3iv(this.addr,e)}function Ig(i,e){i.uniform4iv(this.addr,e)}function Lg(i,e){i.uniform1uiv(this.addr,e)}function Dg(i,e){i.uniform2uiv(this.addr,e)}function Ng(i,e){i.uniform3uiv(this.addr,e)}function Fg(i,e){i.uniform4uiv(this.addr,e)}function Ug(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=al(Jh):a=Kh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Og(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ed,r[a])}function Bg(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=al(jh):a=td;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function zg(i,e,t){let n=this.cache,s=e.length,r=rl(t,s);xn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qh,r[a])}function kg(i){switch(i){case 5126:return Mg;case 35664:return wg;case 35665:return Sg;case 35666:return bg;case 35674:return Eg;case 35675:return Tg;case 35676:return Ag;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Fg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ug;case 35679:case 36299:case 36307:return Og;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return zg}}var Oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=yg(t.type)}},Bc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kg(t.type)}},zc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Nc=/(\w+)(\])?(\[|\.)?/g;function Nh(i,e){i.seq.push(e),i.map[e.id]=e}function Hg(i,e,t){let n=i.name,s=n.length;for(Nc.lastIndex=0;;){let r=Nc.exec(n),a=Nc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Nh(t,l===void 0?new Oc(o,i,e):new Bc(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new zc(o),Nh(t,h)),t=h}}}var or=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Hg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Vg=37297,Gg=0;function Wg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Uh=new ot;function qg(i){Rt._getMatrix(Uh,Rt.workingColorSpace,i);let e=`mat3( ${Uh.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case yr:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return at("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Oh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Wg(i.getShaderSource(e),o)}else return r}function Xg(i,e){let t=qg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yg={[sc]:"Linear",[rc]:"Reinhard",[ac]:"Cineon",[oc]:"ACESFilmic",[cc]:"AgX",[uc]:"Neutral",[lc]:"Custom"};function Zg(i,e){let t=Yg[e];return t===void 0?(at("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var el=new U;function $g(){Rt.getLuminanceCoefficients(el);let i=el.x.toFixed(4),e=el.y.toFixed(4),t=el.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function Jg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function $r(i){return i!==""}function Bh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(Qg,ev)}function ev(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kc(t)}var tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(i){return i.replace(tv,nv)}function nv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var iv={[Ur]:"SHADOWMAP_TYPE_PCF",[sr]:"SHADOWMAP_TYPE_VSM"};function sv(i){return iv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var rv={[os]:"ENVMAP_MODE_REFRACTION"};function av(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":rv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ov={[ic]:"ENVMAP_BLENDING_MULTIPLY",[rh]:"ENVMAP_BLENDING_MIX",[ah]:"ENVMAP_BLENDING_ADD"};function lv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ov[i.combine]||"ENVMAP_BLENDING_NONE"}function cv(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=sv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=av(t),h=lv(t),u=Kg(t),m=Jg(r),v=s.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($r).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($r).join(`
`),g.length>0&&(g+=`
`)):(_=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),g=[Hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?_t.tonemapping_pars_fragment:"",t.toneMapping!==ti?Zg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Xg("linearToOutputTexel",t.outputColorSpace),$g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),a=kc(a),a=Bh(a,t),a=zh(a,t),o=kc(o),o=Bh(o,t),o=zh(o,t),a=kh(a),o=kh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=p+_+a,S=p+g+o,T=Fh(s,s.VERTEX_SHADER,x),R=Fh(s,s.FRAGMENT_SHADER,S);s.attachShader(v,T),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function y(A){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(v)||"",L=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(R)||"",k=z.trim(),H=L.trim(),O=N.trim(),G=!0,X=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,R);else{let $=Oh(s,T,"vertex"),ie=Oh(s,R,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+k+`
`+$+`
`+ie)}else k!==""?at("WebGLProgram: Program Info Log:",k):(H===""||O==="")&&(X=!1);X&&(A.diagnostics={runnable:G,programLog:k,vertexShader:{log:H,prefix:_},fragmentShader:{log:O,prefix:g}})}s.deleteShader(T),s.deleteShader(R),f=new or(s,v),b=jg(s,v)}let f;this.getUniforms=function(){return f===void 0&&y(this),f};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,Vg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=R,this}var uv=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vc(e),t.set(e,n)),n}},Vc=class{constructor(e){this.id=uv++,this.code=e,this.usedTimes=0}};function hv(i){return i===ls||i===qr||i===Xr}function dv(i,e,t,n,s,r){let a=new Sr,o=new Hc,c=new Set,l=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return c.add(f),f===0?"uv":`uv${f}`}function v(f,b,E,A,z,L){let N=A.fog,k=z.geometry,H=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,O=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,G=e.get(f.envMap||H,O),X=u[f.type],$=n.precision;f.precision!==null&&($=n.getMaxPrecision(f.precision),$!==f.precision&&at("WebGLProgram.getParameters:",f.precision,"not supported, using",$,"instead."));let ie=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Y=ie!==void 0?ie.length:0,se=0;k.morphAttributes.position!==void 0&&(se=1),k.morphAttributes.normal!==void 0&&(se=2),k.morphAttributes.color!==void 0&&(se=3);let te,D,me,le;if(X){let K=Ti[X];te=K.vertexShader,D=K.fragmentShader}else{te=f.vertexShader,D=f.fragmentShader;let K=o.getVertexShaderStage(f),ye=o.getFragmentShaderStage(f);o.update(f,K,ye),me=K.id,le=ye.id}let ce=i.getRenderTarget(),de=i.state.buffers.depth.getReversed(),he=z.isInstancedMesh===!0,Oe=z.isBatchedMesh===!0,Ee=!!f.map,We=!!f.matcap,$e=!!G,Re=$e&&G.isPMREMTexture===!0,He=!!f.aoMap,Te=!!f.lightMap,ht=!!f.bumpMap&&f.wireframe===!1,Pe=!!f.normalMap,Ve=!!f.displacementMap,qe=!!f.emissiveMap,dt=!!f.metalnessMap,lt=!!f.roughnessMap,Tt=f.anisotropy>0,W=f.clearcoat>0,Ht=f.diffuseRoughness>0,pt=f.dispersion>0,mt=f.retroreflectivity>0,Ue=f.iridescence>0,Gt=f.sheen>0,Ye=f.transmission>0,ke=Tt&&!!f.anisotropyMap,I=W&&!!f.clearcoatMap,M=W&&!!f.clearcoatNormalMap,ee=W&&!!f.clearcoatRoughnessMap,ne=Ht&&!!f.diffuseRoughnessMap,ae=Ue&&!!f.iridescenceMap,Ne=Ue&&!!f.iridescenceThicknessMap,Ie=Gt&&!!f.sheenColorMap,pe=Gt&&!!f.sheenRoughnessMap,ve=!!f.specularMap,we=!!f.specularColorMap,Fe=!!f.specularIntensityMap,F=Ye&&!!f.transmissionMap,ge=Ye&&!!f.thicknessMap,Se=!!f.gradientMap,Ce=!!f.alphaMap,B=f.alphaTest>0,j=!!f.alphaHash,P=!!f.extensions,C=ti;f.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(C=i.toneMapping);let J=Re?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Z={shaderID:X,shaderType:f.type,shaderName:f.name,vertexShader:te,fragmentShader:D,defines:f.defines,customVertexShaderID:me,customFragmentShaderID:le,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:$,batching:Oe,batchingColor:Oe&&z._colorsTexture!==null,instancing:he,instancingColor:he&&z.instanceColor!==null,instancingMorph:he&&z.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ee,matcap:We,envMap:$e,envMapMode:$e&&G.mapping,envMapPMREM:Re,envMapMaxLod:Re?J.length-1:null,envMapSize:Re?J[0].width:null,aoMap:He,lightMap:Te,bumpMap:ht,normalMap:Pe,displacementMap:Ve,emissiveMap:qe,normalMapObjectSpace:Pe&&f.normalMapType===ch,normalMapTangentSpace:Pe&&f.normalMapType===vc,packedNormalMap:Pe&&f.normalMapType===vc&&hv(f.normalMap.format),metalnessMap:dt,roughnessMap:lt,anisotropy:Tt,anisotropyMap:ke,clearcoat:W,clearcoatMap:I,clearcoatNormalMap:M,clearcoatRoughnessMap:ee,diffuseRoughness:Ht,diffuseRoughnessMap:ne,dispersion:pt,retroreflection:mt,iridescence:Ue,iridescenceMap:ae,iridescenceThicknessMap:Ne,sheen:Gt,sheenColorMap:Ie,sheenRoughnessMap:pe,specularMap:ve,specularColorMap:we,specularIntensityMap:Fe,transmission:Ye,transmissionMap:F,thicknessMap:ge,gradientMap:Se,opaque:f.transparent===!1&&f.blending===rr&&f.alphaToCoverage===!1,alphaMap:Ce,alphaTest:B,alphaHash:j,combine:f.combine,mapUv:Ee&&m(f.map.channel),aoMapUv:He&&m(f.aoMap.channel),lightMapUv:Te&&m(f.lightMap.channel),bumpMapUv:ht&&m(f.bumpMap.channel),normalMapUv:Pe&&m(f.normalMap.channel),displacementMapUv:Ve&&m(f.displacementMap.channel),emissiveMapUv:qe&&m(f.emissiveMap.channel),metalnessMapUv:dt&&m(f.metalnessMap.channel),roughnessMapUv:lt&&m(f.roughnessMap.channel),anisotropyMapUv:ke&&m(f.anisotropyMap.channel),clearcoatMapUv:I&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:M&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ne&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:pe&&m(f.sheenRoughnessMap.channel),specularMapUv:ve&&m(f.specularMap.channel),specularColorMapUv:we&&m(f.specularColorMap.channel),specularIntensityMapUv:Fe&&m(f.specularIntensityMap.channel),transmissionMapUv:F&&m(f.transmissionMap.channel),thicknessMapUv:ge&&m(f.thicknessMap.channel),alphaMapUv:Ce&&m(f.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Pe||Tt),vertexNormals:!!k.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!k.attributes.uv&&(Ee||Ce),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||k.attributes.normal===void 0&&Pe===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:se,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(K=>K.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:C,decodeVideoTexture:Ee&&f.map.isVideoTexture===!0&&Rt.getTransfer(f.map.colorSpace)===zt,decodeVideoTextureEmissive:qe&&f.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(f.emissiveMap.colorSpace)===zt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===hn,flipSided:f.side===Un,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:P&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P&&f.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Z.vertexUv1s=c.has(1),Z.vertexUv2s=c.has(2),Z.vertexUv3s=c.has(3),c.clear(),Z}function _(f){let b=[];if(f.shaderID?b.push(f.shaderID):(b.push(f.customVertexShaderID),b.push(f.customFragmentShaderID)),f.defines!==void 0)for(let E in f.defines)b.push(E),b.push(f.defines[E]);return f.isRawShaderMaterial===!1&&(g(b,f),p(b,f)),b.push(f.customProgramCacheKey),b.join()}function g(f,b){f.push(b.precision),f.push(b.outputColorSpace),f.push(b.envMapMode),f.push(b.envMapPMREM),f.push(b.envMapMaxLod),f.push(b.envMapSize),f.push(b.mapUv),f.push(b.alphaMapUv),f.push(b.lightMapUv),f.push(b.aoMapUv),f.push(b.bumpMapUv),f.push(b.normalMapUv),f.push(b.displacementMapUv),f.push(b.emissiveMapUv),f.push(b.metalnessMapUv),f.push(b.roughnessMapUv),f.push(b.anisotropyMapUv),f.push(b.clearcoatMapUv),f.push(b.clearcoatNormalMapUv),f.push(b.clearcoatRoughnessMapUv),f.push(b.diffuseRoughnessMapUv),f.push(b.iridescenceMapUv),f.push(b.iridescenceThicknessMapUv),f.push(b.sheenColorMapUv),f.push(b.sheenRoughnessMapUv),f.push(b.specularMapUv),f.push(b.specularColorMapUv),f.push(b.specularIntensityMapUv),f.push(b.transmissionMapUv),f.push(b.thicknessMapUv),f.push(b.combine),f.push(b.fogExp2),f.push(b.sizeAttenuation),f.push(b.morphTargetsCount),f.push(b.numSunLights),f.push(b.numDirLights),f.push(b.numPointLights),f.push(b.numSpotLights),f.push(b.numSpotLightMaps),f.push(b.numHemiLights),f.push(b.numRectAreaLights),f.push(b.numSunLightShadows),f.push(b.numDirLightShadows),f.push(b.numPointLightShadows),f.push(b.numSpotLightShadows),f.push(b.numSpotLightShadowsWithMaps),f.push(b.numLightProbeGrids),f.push(b.shadowMapType),f.push(b.toneMapping),f.push(b.numClippingPlanes),f.push(b.numClipIntersection),f.push(b.depthPacking)}function p(f,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function x(f){let b=u[f.type],E;if(b){let A=Ti[b];E=wh.clone(A.uniforms)}else E=f.uniforms;return E}function S(f,b){let E=d.get(b);return E!==void 0?++E.usedTimes:(E=new cv(i,b,f,s),l.push(E),d.set(b,E)),E}function T(f){if(--f.usedTimes===0){let b=l.indexOf(f);l[b]=l[l.length-1],l.pop(),d.delete(f.cacheKey),f.destroy()}}function R(f){o.remove(f)}function y(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:T,releaseShaderCache:R,programs:l,dispose:y}}function fv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Gh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,_,g,p){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:m,material:v,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[e]=x):(x.id=u.id,x.object=u,x.geometry=m,x.material=v,x.materialVariant=a(u),x.groupOrder=_,x.renderOrder=u.renderOrder,x.z=g,x.group=p),e++,x}function c(u,m,v,_,g,p,x){x.reversedDepth===!0&&(g=-g);let S=o(u,m,v,_,g,p);v.transmission>0?n.push(S):v.transparent===!0?s.push(S):t.push(S)}function l(u,m,v,_,g,p){let x=o(u,m,v,_,g,p);v.transmission>0?n.unshift(x):v.transparent===!0?s.unshift(x):t.unshift(x)}function d(u,m){t.length>1&&t.sort(u||pv),n.length>1&&n.sort(m||Vh),s.length>1&&s.sort(m||Vh)}function h(){for(let u=e,m=i.length;u<m;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:d}}function mv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Gh,i.set(n,[a])):s>=r.length?(a=new Gh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function gv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new xt};break;case"SpotLight":t={position:new U,direction:new U,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function vv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var xv=0;function _v(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yv(i){let e=new gv,t=vv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new Et,a=new Et;function o(l){let d=0,h=0,u=0,m=0,v=0,_=0,g=0,p=0,x=0,S=0,T=0,R=0,y=0,f=0,b=0,E=0;l.sort(_v);for(let z=0,L=l.length;z<L;z++){let N=l[z],k=N.color,H=N.intensity,O=N.distance,G=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ls?G=N.shadow.map.texture:G=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=k.r*H,h+=k.g*H,u+=k.b*H;else if(N.isSunLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),n.sunShadow[v]=ie,n.sunShadowMap[v]=G;let Y=$.getViewportCount();for(let se=0;se<Y;se++)n.sunShadowMatrix[_+se]=$.getMatrix(se),n.sunShadowCascade[_+se]=$._cascadeData[se];_+=Y,v++}n.sun[m]=X,m++}else if(N.isDirectionalLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let $=N.shadow,ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.directionalShadow[g]=ie,n.directionalShadowMap[g]=G,n.directionalShadowMatrix[g]=N.shadow.matrix,R++}n.directional[g]=X,g++}else if(N.isSpotLight){let X=e.get(N);X.position.setFromMatrixPosition(N.matrixWorld),X.color.copy(k).multiplyScalar(H),X.distance=O,X.coneCos=Math.cos(N.angle),X.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),X.decay=N.decay,n.spot[x]=X;let $=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,$.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[x]=$.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,n.spotShadow[x]=ie,n.spotShadowMap[x]=G,f++}x++}else if(N.isRectAreaLight){let X=e.get(N);X.color.copy(k).multiplyScalar(H),X.halfWidth.set(N.width*.5,0,0),X.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=X,S++}else if(N.isPointLight){let X=e.get(N);if(X.color.copy(N.color).multiplyScalar(N.intensity),X.distance=N.distance,X.decay=N.decay,N.castShadow){let $=N.shadow,ie=t.get(N);ie.shadowIntensity=$.intensity,ie.shadowBias=$.bias,ie.shadowNormalBias=$.normalBias,ie.shadowRadius=$.radius,ie.shadowMapSize=$.mapSize,ie.shadowCameraNear=$.camera.near,ie.shadowCameraFar=$.camera.far,n.pointShadow[p]=ie,n.pointShadowMap[p]=G,n.pointShadowMatrix[p]=N.shadow.matrix,y++}n.point[p]=X,p++}else if(N.isHemisphereLight){let X=e.get(N);X.skyColor.copy(N.color).multiplyScalar(H),X.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[T]=X,T++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xe.LTC_FLOAT_1,n.rectAreaLTC2=Xe.LTC_FLOAT_2):(n.rectAreaLTC1=Xe.LTC_HALF_1,n.rectAreaLTC2=Xe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let A=n.hash;(A.sunLength!==m||A.directionalLength!==g||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==S||A.hemiLength!==T||A.numSunShadows!==v||A.numDirectionalShadows!==R||A.numPointShadows!==y||A.numSpotShadows!==f||A.numSpotMaps!==b)&&(n.sun.length=m,n.directional.length=g,n.spot.length=x,n.rectArea.length=S,n.point.length=p,n.hemi.length=T,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=y,n.pointShadowMap.length=y,n.pointShadowMatrix.length=y,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,A.sunLength=m,A.directionalLength=g,A.pointLength=p,A.spotLength=x,A.rectAreaLength=S,A.hemiLength=T,A.numSunShadows=v,A.numDirectionalShadows=R,A.numPointShadows=y,A.numSpotShadows=f,A.numSpotMaps=b,n.version=xv++)}function c(l,d){let h=0,u=0,m=0,v=0,_=0,g=0,p=d.matrixWorldInverse;for(let x=0,S=l.length;x<S;x++){let T=l[x];if(T.isSunLight){let R=n.sun[h];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(p),h++}else if(T.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(T.isSpotLight){let R=n.spot[v];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),v++}else if(T.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(p),m++}else if(T.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Wh(i){let e=new yv(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){e.setupView(t,h)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Mv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Wh(i),e.set(s,[o])):r>=a.length?(o=new Wh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`,bv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ev=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],qh=new Et,Zr=new U,Fc=new U;function Tv(i,e,t){let n=new ys,s=new Qe,r=new Qe,a=new it,o=new Qa,c=new eo,l={},d=t.maxTextureSize,h={[rs]:Un,[Un]:rs,[hn]:hn},u=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:wv,fragmentShader:Sv}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new sn;v.setAttribute("position",new Ct(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let p=this.type;this.render=function(y,f,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;this.type===Vu&&(at("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let E=i.getRenderTarget(),A=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Hi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let N=p!==this.type;N&&f.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(H=>H.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,H=y.length;k<H;k++){let O=y[k],G=O.shadow;if(G===void 0){at("WebGLShadowMap:",O,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let X=G.getFrameExtents();s.multiply(X),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/X.x),s.x=r.x*X.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/X.y),s.y=r.y*X.y,G.mapSize.y=r.y));let $=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===sr){if(O.isPointLight){at("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new un(s.x,s.y,{format:ls,type:vn,minFilter:qt,magFilter:qt,generateMipmaps:!1}),G.map.texture.name=O.name+".shadowMap",G.map.depthTexture=new di(s.x,s.y,kn),G.map.depthTexture.name=O.name+".shadowMapDepth",G.map.depthTexture.format=yi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft}else O.isPointLight?(G.map=new Kr(s.x),G.map.depthTexture=new Rr(s.x,Zn)):(G.map=new un(s.x,s.y),G.map.depthTexture=new di(s.x,s.y,Zn)),G.map.depthTexture.name=O.name+".shadowMap",G.map.depthTexture.format=yi,this.type===Ur?(G.map.depthTexture.compareFunction=$?_c:xc,G.map.depthTexture.minFilter=qt,G.map.depthTexture.magFilter=qt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Ft,G.map.depthTexture.magFilter=Ft);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let ie=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();O.isPointLight!==!0&&G.updateMatrices(O,b);let Y=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:b.layers;for(let se=0;se<ie;se++){let te=G.getCamera(se);if(O.isPointLight){let D=G.camera,me=G.matrix,le=O.distance||D.far;le!==D.far&&(D.far=le,D.updateProjectionMatrix()),Zr.setFromMatrixPosition(O.matrixWorld),D.position.copy(Zr),Fc.copy(D.position),Fc.add(bv[se]),D.up.copy(Ev[se]),D.lookAt(Fc),D.updateMatrixWorld(),me.makeTranslation(-Zr.x,-Zr.y,-Zr.z),qh.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),G._frustum.setFromProjectionMatrix(qh,D.coordinateSystem,D.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,se),i.clear();else{se===0&&(i.setRenderTarget(G.map),i.clear());let D=G.getViewport(se);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),L.viewport(a)}n=G.getFrustum(se),T(f,b,te,O,Y,this.type)}G.isPointLightShadow!==!0&&this.type===sr&&x(G,b),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(E,A,z)};function x(y,f){let b=e.update(_);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,m.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),y.mapPass===null?y.mapPass=new un(s.x,s.y,{format:ls,type:vn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),u.uniforms.shadow_pass.value=y.map.depthTexture,u.uniforms.resolution.value.set(y.map.width,y.map.height),u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(f,null,b,u,_,null),m.uniforms.shadow_pass.value=y.mapPass.texture,m.uniforms.resolution.value.set(y.map.width,y.map.height),m.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(f,null,b,m,_,null)}function S(y,f,b,E){let A=null,z=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(z!==void 0)A=z;else if(A=b.isPointLight===!0?c:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let L=A.uuid,N=f.uuid,k=l[L];k===void 0&&(k={},l[L]=k);let H=k[N];H===void 0&&(H=A.clone(),k[N]=H,f.addEventListener("dispose",R)),A=H}if(A.visible=f.visible,A.wireframe=f.wireframe,E===sr?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:h[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let L=i.properties.get(A);L.light=b}return A}function T(y,f,b,E,A,z){if(y.visible===!1)return;if(y.layers.test(A)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&z===sr)&&(!y.frustumCulled||y.intersectsFrustum(n))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let k=e.update(y),H=y.material;if(Array.isArray(H)){let O=k.groups;for(let G=0,X=O.length;G<X;G++){let $=O[G],ie=H[$.materialIndex];if(ie&&ie.visible){let Y=S(y,ie,E,z);y.onBeforeShadow(i,y,f,b,k,Y,$),i.renderBufferDirect(b,null,k,Y,y,$),y.onAfterShadow(i,y,f,b,k,Y,$)}}}else if(H.visible){let O=S(y,H,E,z);y.onBeforeShadow(i,y,f,b,k,O,null),i.renderBufferDirect(b,null,k,O,y,null),y.onAfterShadow(i,y,f,b,k,O,null)}}let N=y.children;for(let k=0,H=N.length;k<H;k++)T(N[k],f,b,E,A,z)}function R(y){y.target.removeEventListener("dispose",R);for(let b in l){let E=l[b],A=y.target.uuid;A in E&&(E[A].dispose(),delete E[A])}}}function Av(i,e){function t(){let F=!1,ge=new it,Se=null,Ce=new it(0,0,0,0);return{setMask:function(B){Se!==B&&!F&&(i.colorMask(B,B,B,B),Se=B)},setLocked:function(B){F=B},setClear:function(B,j,P,C,J){J===!0&&(B*=C,j*=C,P*=C),ge.set(B,j,P,C),Ce.equals(ge)===!1&&(i.clearColor(B,j,P,C),Ce.copy(ge))},reset:function(){F=!1,Se=null,Ce.set(-1,0,0,0)}}}function n(){let F=!1,ge=!1,Se=null,Ce=null,B=null;return{setReversed:function(j){if(ge!==j){let P=e.get("EXT_clip_control");j?P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT):P.clipControlEXT(P.LOWER_LEFT_EXT,P.NEGATIVE_ONE_TO_ONE_EXT),ge=j;let C=B;B=null,this.setClear(C)}},getReversed:function(){return ge},setTest:function(j){j?de(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(j){Se!==j&&!F&&(i.depthMask(j),Se=j)},setFunc:function(j){if(ge&&(j=yh[j]),Ce!==j){switch(j){case Oa:i.depthFunc(i.NEVER);break;case Ys:i.depthFunc(i.ALWAYS);break;case Ba:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case ka:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Va:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=j}},setLocked:function(j){F=j},setClear:function(j){B!==j&&(B=j,ge&&(j=1-j),i.clearDepth(j))},reset:function(){F=!1,Se=null,Ce=null,B=null,ge=!1}}}function s(){let F=!1,ge=null,Se=null,Ce=null,B=null,j=null,P=null,C=null,J=null;return{setTest:function(Z){F||(Z?de(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Z){ge!==Z&&!F&&(i.stencilMask(Z),ge=Z)},setFunc:function(Z,K,ye){(Se!==Z||Ce!==K||B!==ye)&&(i.stencilFunc(Z,K,ye),Se=Z,Ce=K,B=ye)},setOp:function(Z,K,ye){(j!==Z||P!==K||C!==ye)&&(i.stencilOp(Z,K,ye),j=Z,P=K,C=ye)},setLocked:function(Z){F=Z},setClear:function(Z){J!==Z&&(i.clearStencil(Z),J=Z)},reset:function(){F=!1,ge=null,Se=null,Ce=null,B=null,j=null,P=null,C=null,J=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,d={},h={},u={},m=new WeakMap,v=[],_=null,g=!1,p=null,x=null,S=null,T=null,R=null,y=null,f=null,b=new xt(0,0,0),E=0,A=!1,z=null,L=null,N=null,k=null,H=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,X=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec($)[1]),G=X>=1):$.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=X>=2);let ie=null,Y={},se=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),D=new it().fromArray(se),me=new it().fromArray(te);function le(F,ge,Se,Ce){let B=new Uint8Array(4),j=i.createTexture();i.bindTexture(F,j),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let P=0;P<Se;P++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,B):i.texImage2D(ge+P,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,B);return j}let ce={};ce[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(i.DEPTH_TEST),a.setFunc(Zs),Pe(!1),Ve(Ql),de(i.CULL_FACE),Te(Hi);function de(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function he(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function Oe(F,ge){return F===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ge&&u[i.READ_FRAMEBUFFER]===ge?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ge),u[i.DRAW_FRAMEBUFFER]=ge,u[i.READ_FRAMEBUFFER]=ge,!0):u[F]===ge?!1:(i.bindFramebuffer(F,ge),u[F]=ge,!0)}function Ee(F){return F===i.FRAMEBUFFER&&(F=i.DRAW_FRAMEBUFFER),u[F]||null}function We(F,ge){let Se=v,Ce=!1;if(F){Se=m.get(ge),Se===void 0&&(Se=[],m.set(ge,Se));let B=F.textures;if(Se.length!==B.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let j=0,P=B.length;j<P;j++)Se[j]=i.COLOR_ATTACHMENT0+j;Se.length=B.length,Ce=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(Se)}function $e(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let Re={[Vi]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};Re[qu]=i.MIN,Re[Xu]=i.MAX;let He={[Yu]:i.ZERO,[fi]:i.ONE,[Zu]:i.SRC_COLOR,[nc]:i.SRC_ALPHA,[eh]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[Ku]:i.DST_ALPHA,[$u]:i.ONE_MINUS_SRC_COLOR,[Gi]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[th]:i.CONSTANT_COLOR,[nh]:i.ONE_MINUS_CONSTANT_COLOR,[ih]:i.CONSTANT_ALPHA,[sh]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(F,ge,Se,Ce,B,j,P,C,J,Z){if(F===Hi){g===!0&&(he(i.BLEND),g=!1);return}if(g===!1&&(de(i.BLEND),g=!0),F!==as){if(F!==p||Z!==A){if((x!==Vi||R!==Vi)&&(i.blendEquation(i.FUNC_ADD),x=Vi,R=Vi),Z)switch(F){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFunc(i.ONE,i.ONE);break;case ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case tc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",F);break}else switch(F){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ec:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",F);break}S=null,T=null,y=null,f=null,b.set(0,0,0),E=0,p=F,A=Z}return}B=B||ge,j=j||Se,P=P||Ce,(ge!==x||B!==R)&&(i.blendEquationSeparate(Re[ge],Re[B]),x=ge,R=B),(Se!==S||Ce!==T||j!==y||P!==f)&&(i.blendFuncSeparate(He[Se],He[Ce],He[j],He[P]),S=Se,T=Ce,y=j,f=P),(C.equals(b)===!1||J!==E)&&(i.blendColor(C.r,C.g,C.b,J),b.copy(C),E=J),p=F,A=!1}function ht(F,ge){F.side===hn?he(i.CULL_FACE):de(i.CULL_FACE);let Se=F.side===Un;ge&&(Se=!Se),Pe(Se),F.blending===rr&&F.transparent===!1?Te(Hi):Te(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ce=F.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),dt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?de(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(F){z!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),z=F)}function Ve(F){F!==ku?(de(i.CULL_FACE),F!==L&&(F===Ql?i.cullFace(i.BACK):F===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),L=F}function qe(F){F!==N&&(G&&i.lineWidth(F),N=F)}function dt(F,ge,Se){F?(de(i.POLYGON_OFFSET_FILL),(k!==ge||H!==Se)&&(k=ge,H=Se,a.getReversed()&&(ge=-ge,Se=-Se),i.polygonOffset(ge,Se))):he(i.POLYGON_OFFSET_FILL)}function lt(F){F?de(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Tt(F){F===void 0&&(F=i.TEXTURE0+O-1),ie!==F&&(i.activeTexture(F),ie=F)}function W(F,ge,Se){Se===void 0&&(ie===null?Se=i.TEXTURE0+O-1:Se=ie);let Ce=Y[Se];Ce===void 0&&(Ce={type:void 0,texture:void 0},Y[Se]=Ce),(Ce.type!==F||Ce.texture!==ge)&&(ie!==Se&&(i.activeTexture(Se),ie=Se),i.bindTexture(F,ge||ce[F]),Ce.type=F,Ce.texture=ge)}function Ht(){let F=Y[ie];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function Ue(){try{i.texSubImage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function ke(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function I(){try{i.texStorage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function M(){try{i.texStorage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function ee(){try{i.texImage2D(...arguments)}catch(F){ut("WebGLState:",F)}}function ne(){try{i.texImage3D(...arguments)}catch(F){ut("WebGLState:",F)}}function ae(F){return h[F]!==void 0?h[F]:i.getParameter(F)}function Ne(F,ge){h[F]!==ge&&(i.pixelStorei(F,ge),h[F]=ge)}function Ie(F){D.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),D.copy(F))}function pe(F){me.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),me.copy(F))}function ve(F,ge){let Se=l.get(ge);Se===void 0&&(Se=new WeakMap,l.set(ge,Se));let Ce=Se.get(F);Ce===void 0&&(Ce=i.getUniformBlockIndex(ge,F.name),i.uniformBlockBinding(ge,Ce,Ce),Se.set(F,Ce))}function we(F,ge,Se){let B=l.get(ge).get(F);c[B]!==Se&&(i.bindBufferBase(i.UNIFORM_BUFFER,B,Se),c[B]=Se)}function Fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},ie=null,Y={},u={},c={},m=new WeakMap,v=[],_=null,g=!1,p=null,x=null,S=null,T=null,R=null,y=null,f=null,b=new xt(0,0,0),E=0,A=!1,z=null,L=null,N=null,k=null,H=null,D.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:he,bindFramebuffer:Oe,getBoundFramebuffer:Ee,drawBuffers:We,useProgram:$e,setBlending:Te,setMaterial:ht,setFlipSided:Pe,setCullFace:Ve,setLineWidth:qe,setPolygonOffset:dt,setScissorTest:lt,activeTexture:Tt,bindTexture:W,unbindTexture:Ht,compressedTexImage2D:pt,compressedTexImage3D:mt,texImage2D:ee,texImage3D:ne,pixelStorei:Ne,getParameter:ae,updateUBOMapping:ve,uniformBlockBinding:we,texStorage2D:I,texStorage3D:M,texSubImage2D:Ue,texSubImage3D:Gt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:ke,scissor:Ie,viewport:pe,reset:Fe}}function Rv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,d=new WeakMap,h=new Set,u,m=new WeakMap,v=new Set,_=new FinalizationRegistry(I=>v.delete(I)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,M){return g?new OffscreenCanvas(I,M):Ks("canvas")}function x(I,M,ee){let ne=1,ae=ke(I);if((ae.width>ee||ae.height>ee)&&(ne=ee/Math.max(ae.width,ae.height)),ne<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Ne=Math.floor(ne*ae.width),Ie=Math.floor(ne*ae.height);u===void 0&&(u=p(Ne,Ie));let pe=M?p(Ne,Ie):u;return pe.width=Ne,pe.height=Ie,pe.getContext("2d").drawImage(I,0,0,Ne,Ie),at("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+Ne+"x"+Ie+")."),pe}else return"data"in I&&at("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function S(I){return I.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function T(I){i.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(I,M,ee,ne,ae,Ne=!1){if(I!==null){if(i[I]!==void 0)return i[I];at("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;ne&&(Ie=e.get("EXT_texture_norm16"),Ie||at("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=M;if(M===i.RED&&(ee===i.FLOAT&&(pe=i.R32F),ee===i.HALF_FLOAT&&(pe=i.R16F),ee===i.UNSIGNED_BYTE&&(pe=i.R8),ee===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.R16_EXT),ee===i.SHORT&&Ie&&(pe=Ie.R16_SNORM_EXT)),M===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(pe=i.R8UI),ee===i.UNSIGNED_SHORT&&(pe=i.R16UI),ee===i.UNSIGNED_INT&&(pe=i.R32UI),ee===i.BYTE&&(pe=i.R8I),ee===i.SHORT&&(pe=i.R16I),ee===i.INT&&(pe=i.R32I)),M===i.RG&&(ee===i.FLOAT&&(pe=i.RG32F),ee===i.HALF_FLOAT&&(pe=i.RG16F),ee===i.UNSIGNED_BYTE&&(pe=i.RG8),ee===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.RG16_EXT),ee===i.SHORT&&Ie&&(pe=Ie.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(pe=i.RG8UI),ee===i.UNSIGNED_SHORT&&(pe=i.RG16UI),ee===i.UNSIGNED_INT&&(pe=i.RG32UI),ee===i.BYTE&&(pe=i.RG8I),ee===i.SHORT&&(pe=i.RG16I),ee===i.INT&&(pe=i.RG32I)),M===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),ee===i.UNSIGNED_INT&&(pe=i.RGB32UI),ee===i.BYTE&&(pe=i.RGB8I),ee===i.SHORT&&(pe=i.RGB16I),ee===i.INT&&(pe=i.RGB32I)),M===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),ee===i.UNSIGNED_INT&&(pe=i.RGBA32UI),ee===i.BYTE&&(pe=i.RGBA8I),ee===i.SHORT&&(pe=i.RGBA16I),ee===i.INT&&(pe=i.RGBA32I)),M===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGB16_EXT),ee===i.SHORT&&Ie&&(pe=Ie.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),M===i.RGBA){let ve=Ne?yr:Rt.getTransfer(ae);ee===i.FLOAT&&(pe=i.RGBA32F),ee===i.HALF_FLOAT&&(pe=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(pe=ve===zt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGBA16_EXT),ee===i.SHORT&&Ie&&(pe=Ie.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function f(I,M){let ee;return I?M===null||M===Zn||M===Ss?ee=i.DEPTH24_STENCIL8:M===kn?ee=i.DEPTH32F_STENCIL8:M===ar&&(ee=i.DEPTH24_STENCIL8,at("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Zn||M===Ss?ee=i.DEPTH_COMPONENT24:M===kn?ee=i.DEPTH_COMPONENT32F:M===ar&&(ee=i.DEPTH_COMPONENT16),ee}function b(I,M){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ft&&I.minFilter!==qt?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function E(I){let M=new WeakRef(I);n.get(I).__ref=M,v.add(M),_.register(I,M,M)}function A(I){let M=n.get(I).__ref;M!==void 0&&(v.delete(M),_.unregister(M))}function z(I){N(I.target)}function L(I){k(I.target)}function N(I){I.removeEventListener("dispose",z),A(I),O(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&h.delete(I)}function k(I){I.removeEventListener("dispose",L),A(I),X(I)}function H(){for(let I of v){let M=I.deref();M!==void 0&&(M.isRenderTarget===!0?k(M):N(M))}v.clear(),h.clear()}function O(I){let M=n.get(I);if(M.__webglInit===void 0)return;let ee=I.source,ne=m.get(ee);if(ne){let ae=ne[M.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&G(I),Object.keys(ne).length===0&&m.delete(ee)}n.remove(I)}function G(I){let M=n.get(I);i.deleteTexture(M.__webglTexture);let ee=I.source,ne=m.get(ee);delete ne[M.__cacheKey],a.memory.textures--}function X(I){let M=n.get(I);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ee=I.depthTexture;if(ee&&ee.renderTarget===I&&N(ee),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(M.__webglFramebuffer[ae]))for(let Ne=0;Ne<M.__webglFramebuffer[ae].length;Ne++)i.deleteFramebuffer(M.__webglFramebuffer[ae][Ne]);else i.deleteFramebuffer(M.__webglFramebuffer[ae]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[ae])}else{if(Array.isArray(M.__webglFramebuffer))for(let ae=0;ae<M.__webglFramebuffer.length;ae++)i.deleteFramebuffer(M.__webglFramebuffer[ae]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ae=0;ae<M.__webglColorRenderbuffer.length;ae++)M.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[ae]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let ne=I.textures;for(let ae=0,Ne=ne.length;ae<Ne;ae++){let Ie=n.get(ne[ae]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(ne[ae])}n.remove(I)}let $=0;function ie(){$=0}function Y(){return $}function se(I){$=I}function te(){let I=$;return I>=s.maxTextures&&at("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,I}function D(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.mipmapsAutoUpdate),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function me(I,M){let ee=n.get(I);if(I.isVideoTexture&&Gt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&ee.__version!==I.version){let ne=I.image;if(ne===null)at("WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)at("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(ee,I,M);return}}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+M)}function le(I,M){let ee=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){Te(ee,I,M);return}else I.isExternalTexture&&(ee.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+M)}function ce(I,M){let ee=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&ee.__version!==I.version){Te(ee,I,M);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+M)}function de(I,M){let ee=n.get(I);if(I.version>0&&ee.__version!==I.version){ht(ee,I,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+M)}let he={[$s]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},Oe={[Ft]:i.NEAREST,[mo]:i.NEAREST_MIPMAP_NEAREST,[dc]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[oh]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},Ee={[hh]:i.NEVER,[yc]:i.ALWAYS,[dh]:i.LESS,[xc]:i.LEQUAL,[fh]:i.EQUAL,[_c]:i.GEQUAL,[ph]:i.GREATER,[mh]:i.NOTEQUAL};function We(I,M){let ee=M.magFilter,ne=M.minFilter;if(M.type===kn&&M.format!==yi&&M.format!==Si&&e.has("OES_texture_float_linear")===!1&&((ee!==Ft||ne!==Ft&&ne!==mo)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=Ft,ne=ne!==Ft&&ne!==qt&&M.mipmaps.length>0?mo:Ft),i.texParameteri(I,i.TEXTURE_WRAP_S,he[M.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,he[M.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,he[M.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Oe[ee]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Oe[ne]),M.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ee[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ft||M.minFilter!==dc&&M.minFilter!==zn||M.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function $e(I,M){let ee=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",z),E(M));let ne=M.source,ae=m.get(ne);ae===void 0&&(ae={},m.set(ne,ae));let Ne=D(M);if(Ne!==I.__cacheKey){ae[Ne]===void 0&&(ae[Ne]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),ae[Ne].usedTimes++;let Ie=ae[I.__cacheKey];Ie!==void 0&&(ae[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&G(M)),I.__cacheKey=Ne,I.__webglTexture=ae[Ne].texture}return ee}function Re(I,M,ee){return Math.floor(Math.floor(I/ee)/M)}function He(I,M,ee,ne){let Ne=I.updateRanges;if(Ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,ee,ne,M.data);else{Ne.sort((Fe,F)=>Fe.start-F.start);let Ie=0;for(let Fe=1;Fe<Ne.length;Fe++){let F=Ne[Ie],ge=Ne[Fe],Se=F.start+F.count,Ce=Re(ge.start,M.width,4),B=Re(F.start,M.width,4);ge.start<=Se+1&&Ce===B&&Re(ge.start+ge.count-1,M.width,4)===Ce?F.count=Math.max(F.count,ge.start+ge.count-F.start):(++Ie,Ne[Ie]=ge)}Ne.length=Ie+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),ve=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Fe=0,F=Ne.length;Fe<F;Fe++){let ge=Ne[Fe],Se=Math.floor(ge.start/4),Ce=Math.ceil(ge.count/4),B=Se%M.width,j=Math.floor(Se/M.width),P=Ce,C=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,B),t.pixelStorei(i.UNPACK_SKIP_ROWS,j),t.texSubImage2D(i.TEXTURE_2D,0,B,j,P,C,ee,ne,M.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Te(I,M,ee){let ne=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ne=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ne=i.TEXTURE_3D);let ae=$e(I,M),Ne=M.source;t.bindTexture(ne,I.__webglTexture,i.TEXTURE0+ee);let Ie=n.get(Ne);if(Ne.version!==Ie.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let C=Rt.getPrimaries(Rt.workingColorSpace),J=M.colorSpace===mn?null:Rt.getPrimaries(M.colorSpace),Z=M.colorSpace===mn||C===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let ve=x(M.image,!1,s.maxTextureSize);ve=Ye(M,ve);let we=r.convert(M.format,M.colorSpace),Fe=r.convert(M.type),F=y(M.internalFormat,we,Fe,M.normalized,M.colorSpace,M.isVideoTexture);We(ne,M);let ge,Se=M.mipmaps,Ce=M.isVideoTexture!==!0,B=Ie.__version===void 0||ae===!0,j=Ne.dataReady,P=b(M,ve);if(M.isDepthTexture)F=f(M.format===Si,M.type),B&&(Ce?t.texStorage2D(i.TEXTURE_2D,1,F,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,F,ve.width,ve.height,0,we,Fe,null));else if(M.isDataTexture)if(Se.length>0){Ce&&B&&t.texStorage2D(i.TEXTURE_2D,P,F,Se[0].width,Se[0].height);for(let C=0,J=Se.length;C<J;C++)ge=Se[C],Ce?j&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,ge.width,ge.height,we,Fe,ge.data):t.texImage2D(i.TEXTURE_2D,C,F,ge.width,ge.height,0,we,Fe,ge.data);M.generateMipmaps=!1}else Ce?(B&&t.texStorage2D(i.TEXTURE_2D,P,F,ve.width,ve.height),j&&He(M,ve,we,Fe)):t.texImage2D(i.TEXTURE_2D,0,F,ve.width,ve.height,0,we,Fe,ve.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ce&&B&&t.texStorage3D(i.TEXTURE_2D_ARRAY,P,F,Se[0].width,Se[0].height,ve.depth);for(let C=0,J=Se.length;C<J;C++)if(ge=Se[C],M.format!==pn)if(we!==null)if(Ce){if(j)if(M.layerUpdates.size>0){let Z=Rc(ge.width,ge.height,M.format,M.type);for(let K of M.layerUpdates){let ye=ge.data.subarray(K*Z/ge.data.BYTES_PER_ELEMENT,(K+1)*Z/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,K,ge.width,ge.height,1,we,ye)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,ge.width,ge.height,ve.depth,we,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,C,F,ge.width,ge.height,ve.depth,0,ge.data,0,0);else at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,C,0,0,0,ge.width,ge.height,ve.depth,we,Fe,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,C,F,ge.width,ge.height,ve.depth,0,we,Fe,ge.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Ce&&B&&t.texStorage2D(i.TEXTURE_2D,P,F,Se[0].width,Se[0].height);for(let C=0,J=Se.length;C<J;C++)ge=Se[C],M.format!==pn?we!==null?Ce?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,C,0,0,ge.width,ge.height,we,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,C,F,ge.width,ge.height,0,ge.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?j&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,ge.width,ge.height,we,Fe,ge.data):t.texImage2D(i.TEXTURE_2D,C,F,ge.width,ge.height,0,we,Fe,ge.data)}else if(M.isDataArrayTexture)if(Ce){if(B&&t.texStorage3D(i.TEXTURE_2D_ARRAY,P,F,ve.width,ve.height,ve.depth),j)if(M.layerUpdates.size>0){let C=Rc(ve.width,ve.height,M.format,M.type);for(let J of M.layerUpdates){let Z=ve.data.subarray(J*C/ve.data.BYTES_PER_ELEMENT,(J+1)*C/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ve.width,ve.height,1,we,Fe,Z)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,we,Fe,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,F,ve.width,ve.height,ve.depth,0,we,Fe,ve.data);else if(M.isData3DTexture)Ce?(B&&t.texStorage3D(i.TEXTURE_3D,P,F,ve.width,ve.height,ve.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,we,Fe,ve.data)):t.texImage3D(i.TEXTURE_3D,0,F,ve.width,ve.height,ve.depth,0,we,Fe,ve.data);else if(M.isFramebufferTexture){if(B)if(Ce)t.texStorage2D(i.TEXTURE_2D,P,F,ve.width,ve.height);else{let C=ve.width,J=ve.height;for(let Z=0;Z<P;Z++)t.texImage2D(i.TEXTURE_2D,Z,F,C,J,0,we,Fe,null),C>>=1,J>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let C=i.canvas;if(C.getAttribute("content")!=="drawable"&&C.setAttribute("content","drawable"),ve.hasAttribute("drawable")||ve.setAttribute("drawable",""),ve.parentNode!==C){C.appendChild(ve),h.add(M),C.onpaint=ye=>{let Ae=ye.changedElements;for(let Q of h)Ae.includes(Q.image)&&(Q.needsUpdate=!0)},C.requestPaint();return}let J;try{J=C.getElementImageDefaultSize(ve)}catch(ye){if(ye.name!=="InvalidStateError")throw ye;C.requestPaint();return}let Z=Math.ceil(J.width),K=Math.ceil(J.height);if(Z===0||K===0)return;(B||I.__width!==Z||I.__height!==K)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Z,K,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Z,I.__height=K),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ve,{width:Z,height:K}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Ce&&B){let C=ke(Se[0]);t.texStorage2D(i.TEXTURE_2D,P,F,C.width,C.height)}for(let C=0,J=Se.length;C<J;C++)ge=Se[C],Ce?j&&t.texSubImage2D(i.TEXTURE_2D,C,0,0,we,Fe,ge):t.texImage2D(i.TEXTURE_2D,C,F,we,Fe,ge);M.generateMipmaps=!1}else if(Ce){if(B){let C=ke(ve);t.texStorage2D(i.TEXTURE_2D,P,F,C.width,C.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,Fe,ve)}else t.texImage2D(i.TEXTURE_2D,0,F,we,Fe,ve);S(M)&&M.mipmapsAutoUpdate===!0&&T(ne),Ie.__version=Ne.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function ht(I,M,ee){if(M.image.length!==6)return;let ne=$e(I,M),ae=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+ee);let Ne=n.get(ae);if(ae.version!==Ne.__version||ne===!0){t.activeTexture(i.TEXTURE0+ee);let Ie=Rt.getPrimaries(Rt.workingColorSpace),pe=M.colorSpace===mn?null:Rt.getPrimaries(M.colorSpace),ve=M.colorSpace===mn||Ie===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let we=M.isCompressedTexture||M.image[0].isCompressedTexture,Fe=M.image[0]&&M.image[0].isDataTexture,F=[];for(let K=0;K<6;K++)!we&&!Fe?F[K]=x(M.image[K],!0,s.maxCubemapSize):F[K]=Fe?M.image[K].image:M.image[K],F[K]=Ye(M,F[K]);let ge=F[0],Se=r.convert(M.format,M.colorSpace),Ce=r.convert(M.type),B=y(M.internalFormat,Se,Ce,M.normalized,M.colorSpace),j=M.isVideoTexture!==!0,P=Ne.__version===void 0||ne===!0,C=ae.dataReady,J=b(M,ge);We(i.TEXTURE_CUBE_MAP,M);let Z;if(M.isDepthTexture){if(B=f(M.format===Si,M.type),P)if(j)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,B,ge.width,ge.height);else for(let K=0;K<6;K++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,B,ge.width,ge.height,0,Se,Ce,null)}else if(we){j&&P&&t.texStorage2D(i.TEXTURE_CUBE_MAP,J,B,ge.width,ge.height);for(let K=0;K<6;K++){Z=F[K].mipmaps;for(let ye=0;ye<Z.length;ye++){let Ae=Z[ye];M.format!==pn?Se!==null?j?C&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,Ae.width,Ae.height,Se,Ae.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,B,Ae.width,Ae.height,0,Ae.data):at("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,Ae.width,Ae.height,Se,Ce,Ae.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,B,Ae.width,Ae.height,0,Se,Ce,Ae.data)}}}else{if(Z=M.mipmaps,j&&P){Z.length>0&&J++;let K=ke(F[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,J,B,K.width,K.height)}for(let K=0;K<6;K++)if(Fe){j?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,F[K].width,F[K].height,Se,Ce,F[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,B,F[K].width,F[K].height,0,Se,Ce,F[K].data);for(let ye=0;ye<Z.length;ye++){let Q=Z[ye].image[K].image;j?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,Q.width,Q.height,Se,Ce,Q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,B,Q.width,Q.height,0,Se,Ce,Q.data)}}else{j?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se,Ce,F[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,B,Se,Ce,F[K]);for(let ye=0;ye<Z.length;ye++){let Ae=Z[ye];j?C&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,Se,Ce,Ae.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,B,Se,Ce,Ae.image[K])}}}S(M)&&M.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),Ne.__version=ae.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Pe(I,M,ee,ne,ae,Ne){let Ie=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),ve=y(ee.internalFormat,Ie,pe,ee.normalized,ee.colorSpace),we=n.get(M),Fe=n.get(ee);if(Fe.__renderTarget=M,!we.__hasExternalTextures){let F=Math.max(1,M.width>>Ne),ge=Math.max(1,M.height>>Ne);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,Ne,ve,F,ge,M.depth,0,Ie,pe,null):t.texImage2D(ae,Ne,ve,F,ge,0,Ie,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ne,ae,Fe.__webglTexture,0,mt(M)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ne,ae,Fe.__webglTexture,Ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ve(I,M,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,I),M.depthBuffer){let ne=M.depthTexture,ae=ne&&ne.isDepthTexture?ne.type:null,Ne=f(M.stencilBuffer,ae),Ie=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ue(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(M),Ne,M.width,M.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(M),Ne,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,I)}else{let ne=M.textures;for(let ae=0;ae<ne.length;ae++){let Ne=ne[ae],Ie=r.convert(Ne.format,Ne.colorSpace),pe=r.convert(Ne.type),ve=y(Ne.internalFormat,Ie,pe,Ne.normalized,Ne.colorSpace);Ue(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(M),ve,M.width,M.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(M),ve,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,ve,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qe(I,M,ee){let ne=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(M.depthTexture);ae.__renderTarget=M;let Ne=ne?M.depthTexture.image[0]:M.depthTexture.image;(!ae.__webglTexture||Ne.width!==M.width||Ne.height!==M.height)&&(Ne.width=M.width,Ne.height=M.height,M.depthTexture.needsUpdate=!0),ne?de(M.depthTexture,0):me(M.depthTexture,0);let Ie=ae.__webglTexture,pe=mt(M),ve=ne?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,we=M.depthTexture.format===Si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===yi)Ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ve,Ie,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,we,ve,Ie,0);else if(M.depthTexture.format===Si)Ue(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,ve,Ie,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,we,ve,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(I){let M=n.get(I),ee=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let ne=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),ne){let ae=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,ne.removeEventListener("dispose",ae)};ne.addEventListener("dispose",ae),M.__depthDisposeCallback=ae}M.__boundDepthTexture=ne}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(ee)for(let ne=0;ne<6;ne++)qe(M.__webglFramebuffer[ne],I,ne);else I.texture.mipmaps.length>0?qe(M.__webglFramebuffer[0],I,0):qe(M.__webglFramebuffer,I,0);else if(ee){M.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[ne]),M.__webglDepthbuffer[ne]===void 0)M.__webglDepthbuffer[ne]=i.createRenderbuffer(),Ve(M.__webglDepthbuffer[ne],I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=M.__webglDepthbuffer[ne];i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ne)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ve(M.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,Ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(I,M,ee){let ne=n.get(I);M!==void 0&&Pe(ne.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&dt(I)}function Tt(I){let M=I.texture,ee=n.get(I),ne=n.get(M);I.addEventListener("dispose",L),E(I);let ae=I.textures,Ne=I.isWebGLCubeRenderTarget===!0,Ie=ae.length>1;if(Ie||(ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture()),ne.__version=M.version,a.memory.textures++),Ne){ee.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(M.mipmaps.length>0){ee.__webglFramebuffer[pe]=[];for(let ve=0;ve<M.mipmaps.length;ve++)ee.__webglFramebuffer[pe][ve]=i.createFramebuffer()}else ee.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(M.mipmaps.length>0){ee.__webglFramebuffer=[];for(let pe=0;pe<M.mipmaps.length;pe++)ee.__webglFramebuffer[pe]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let pe=0,ve=ae.length;pe<ve;pe++){let we=n.get(ae[pe]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ue(I)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let pe=0;pe<ae.length;pe++){let ve=ae[pe];ee.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[pe]);let we=r.convert(ve.format,ve.colorSpace),Fe=r.convert(ve.type),F=y(ve.internalFormat,we,Fe,ve.normalized,ve.colorSpace,I.isXRRenderTarget===!0),ge=mt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,F,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,ee.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),Ve(ee.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture),We(i.TEXTURE_CUBE_MAP,M);for(let pe=0;pe<6;pe++)if(M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)Pe(ee.__webglFramebuffer[pe][ve],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ve);else Pe(ee.__webglFramebuffer[pe],I,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);S(M)?T(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let pe=0,ve=ae.length;pe<ve;pe++){let we=ae[pe],Fe=n.get(we),F=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(F=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,Fe.__webglTexture),We(F,we),Pe(ee.__webglFramebuffer,I,we,i.COLOR_ATTACHMENT0+pe,F,0),S(we)&&T(F)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ne.__webglTexture),We(pe,M),M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)Pe(ee.__webglFramebuffer[ve],I,M,i.COLOR_ATTACHMENT0,pe,ve);else Pe(ee.__webglFramebuffer,I,M,i.COLOR_ATTACHMENT0,pe,0);S(M)?T(pe):M.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&dt(I)}function W(I){let M=I.textures;for(let ee=0,ne=M.length;ee<ne;ee++){let ae=M[ee];if(S(ae)&&ae.mipmapsAutoUpdate===!0){let Ne=R(I),Ie=n.get(ae).__webglTexture;t.bindTexture(Ne,Ie),T(Ne),t.unbindTexture()}}}let Ht=[];function pt(I){if(I.samples>0){if(Ue(I)===!1){let M=I.textures,ee=I.width,ne=I.height,ae=i.COLOR_BUFFER_BIT,Ne=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(I),pe=M.length>1;if(pe)for(let we=0;we<M.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let we=0;we<M.length;we++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[we]);let Fe=n.get(M[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,ee,ne,0,0,ee,ne,ae,i.NEAREST),c===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+we),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ht.push(Ne),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let we=0;we<M.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[we]);let Fe=n.get(M[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&c){let M=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function mt(I){return Math.min(s.maxSamples,I.samples)}function Ue(I){let M=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(I){let M=a.render.frame;d.get(I)!==M&&(d.set(I,M),I.update())}function Ye(I,M){let ee=I.colorSpace,ne=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ee!==vs&&ee!==mn&&(Rt.getTransfer(ee)===zt?(ne!==pn||ae!==En)&&at("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",ee)),M}function ke(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=te,this.resetTextureUnits=ie,this.getTextureUnits=Y,this.setTextureUnits=se,this.setTexture2D=me,this.setTexture2DArray=le,this.setTexture3D=ce,this.setTextureCube=de,this.rebindTextures=lt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ue,this.dispose=H}function Cv(i,e){function t(n,s=mn){let r,a=Rt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===vo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===zr)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fc)return i.BYTE;if(n===pc)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===go)return i.INT;if(n===Zn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===vn)return i.HALF_FLOAT;if(n===gc)return i.ALPHA;if(n===kr)return i.RGB;if(n===pn)return i.RGBA;if(n===yi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===bs)return i.RED;if(n===_o)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===yo)return i.RG_INTEGER;if(n===Mo)return i.RGBA_INTEGER;if(n===Hr||n===Vr||n===Gr||n===Wr)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===So||n===bo||n===Eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Ao||n===Ro||n===Co||n===Po||n===qr||n===Io)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Ao)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ro)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Co)return r.COMPRESSED_R11_EAC;if(n===Po)return r.COMPRESSED_SIGNED_R11_EAC;if(n===qr)return r.COMPRESSED_RG11_EAC;if(n===Io)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Lo||n===Do||n===No||n===Fo||n===Uo||n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Vo||n===Go||n===Wo||n===qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Lo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Do)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===No)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Go)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xo||n===Yo||n===Zo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xo)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Zo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$o||n===Ko||n===Xr||n===Jo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,Gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Cr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:Pv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wc=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,m=null,v=null,_=typeof XRWebGLBinding<"u",g=new Gc,p={},x=t.getContextAttributes(),S=null,T=null,R=[],y=[],f=new Qe,b=null,E=null,A=new gn;A.viewport=new it;let z=new gn;z.viewport=new it;let L=[A,z],N=new fo,k=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let me=R[D];return me===void 0&&(me=new er,R[D]=me),me.getTargetRaySpace()},this.getControllerGrip=function(D){let me=R[D];return me===void 0&&(me=new er,R[D]=me),me.getGripSpace()},this.getHand=function(D){let me=R[D];return me===void 0&&(me=new er,R[D]=me),me.getHandSpace()};function O(D){let me=y.indexOf(D.inputSource);if(me===-1)return;let le=R[me];le!==void 0&&(le.update(D.inputSource,D.frame,l||a),le.dispatchEvent({type:D.type,data:D.inputSource}))}function G(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",X);for(let D=0;D<R.length;D++){let me=y[D];me!==null&&(y[D]=null,R[D].disconnect(me))}k=null,H=null,g.reset();for(let D in p)delete p[D];if(e.setRenderTarget(S),m=null,u=null,h=null,s=null,T=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(f.width,f.height,!1),E!==null){let D=E.camera;D.fov=E.fov,D.zoom=E.zoom,D.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&at("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&at("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(D){l=D},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",G),s.addEventListener("inputsourceschange",X),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ce=null,de=null;x.depth&&(de=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=x.stencil?Si:yi,ce=x.stencil?Ss:Zn);let he={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(he),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new un(u.textureWidth,u.textureHeight,{format:pn,type:En,depthTexture:new di(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let le={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new un(m.framebufferWidth,m.framebufferHeight,{format:pn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(D){for(let me=0;me<D.removed.length;me++){let le=D.removed[me],ce=y.indexOf(le);ce>=0&&(y[ce]=null,R[ce].disconnect(le))}for(let me=0;me<D.added.length;me++){let le=D.added[me],ce=y.indexOf(le);if(ce===-1){for(let he=0;he<R.length;he++)if(he>=y.length){y.push(le),ce=he;break}else if(y[he]===null){y[he]=le,ce=he;break}if(ce===-1)break}let de=R[ce];de&&de.connect(le)}}function $(D,me){me===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(me.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let me=D.near,le=D.far;g.texture!==null&&(g.depthNear>0&&(me=g.depthNear),g.depthFar>0&&(le=g.depthFar)),N.near=z.near=A.near=me,N.far=z.far=A.far=le,(k!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,H=N.far),N.layers.mask=D.layers.mask|6,A.layers.mask=N.layers.mask&-5,z.layers.mask=N.layers.mask&-3;let ce=D.parent,de=N.cameras;$(N,ce);for(let he=0;he<de.length;he++)$(de[he],ce);N.projectionMatrix.copy(A.projectionMatrix),N.projectionMatrixInverse.copy(A.projectionMatrixInverse),E===null&&D.isPerspectiveCamera&&(E={camera:D,fov:D.fov,zoom:D.zoom}),ie(D,N,ce)};function ie(D,me,le){le===null?D.matrix.copy(me.matrixWorld):(D.matrix.copy(le.matrixWorld),D.matrix.invert(),D.matrix.multiply(me.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(me.projectionMatrix),D.projectionMatrixInverse.copy(me.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=qa*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(D){c=D,u!==null&&(u.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(D){return p[D]};let Y=null;function se(D,me){if(d=me.getViewerPose(l||a),v=me,d!==null){let le=d.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let ce=!1;le.length!==N.cameras.length&&(N.cameras.length=0,ce=!0);for(let Ee=0;Ee<le.length;Ee++){let We=le[Ee],$e=null;if(m!==null)$e=m.getViewport(We);else{let He=h.getViewSubImage(u,We);$e=He.viewport,Ee===0&&(e.setRenderTargetTextures(T,He.colorTexture,He.depthStencilTexture),e.setRenderTarget(T))}let Re=L[Ee];Re===void 0&&(Re=new gn,Re.layers.enable(Ee),Re.viewport=new it,L[Ee]=Re),Re.matrix.fromArray(We.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(We.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set($e.x,$e.y,$e.width,$e.height),Ee===0&&(N.matrix.copy(Re.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ce===!0&&N.cameras.push(Re)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let Ee=h.getDepthInformation(le[0]);Ee&&Ee.isValid&&Ee.texture&&g.init(Ee,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let Ee=0;Ee<le.length;Ee++){let We=le[Ee].camera;if(We){let $e=p[We];$e||($e=new Cr,p[We]=$e);let Re=h.getCameraImage(We);$e.sourceTexture=Re}}}}for(let le=0;le<R.length;le++){let ce=y[le],de=R[le];ce!==null&&de!==void 0&&de.update(ce,me,l||a)}Y&&Y(D,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),v=null}let te=new Xh;te.setAnimationLoop(se),this.setAnimationLoop=function(D){Y=D},this.dispose=function(){}}},Lv=new Et,nd=new ot;nd.set(-1,0,0,0,1,0,0,0,1);function Dv(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ec(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,S,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),d(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&m(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Un&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Un&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=e.get(p),S=x.envMap,T=x.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(T)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(nd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,x){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Un&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Nv(i,e,t,n){let s={},r={};function a(x,S){let T=S.program;n.uniformBlockBinding(x,T,s[x.id])}function o(x,S){let T=s[x.id];T===void 0&&(v(x),T=c(x),s[x.id]=T,x.addEventListener("dispose",g));let R=S.program;n.updateUBOMapping(x,R);let y=e.render.frame;r[x.id]!==y&&(l(x),r[x.id]=y)}function c(x){let S=i.createBuffer(),T=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(x){let S=s[x.id],T=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let y=0,f=T.length;y<f;y++){let b=T[y];if(Array.isArray(b))for(let E=0,A=b.length;E<A;E++)d(b[E],y,E,R);else d(b,y,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,S,T,R){if(u(x,S,T,R)===!0){let y=x.__offset,f=x.value;if(Array.isArray(f)){let b=0;for(let E=0;E<f.length;E++){let A=f[E],z=_(A,!0);h(A,x.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else h(f,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,y,x.__data)}}function h(x,S,T){typeof x=="number"||typeof x=="boolean"?S[T]=x:x.isMatrix3?(S[T]=x.elements[0],S[T+1]=x.elements[1],S[T+2]=x.elements[2],S[T+3]=0,S[T+4]=x.elements[3],S[T+5]=x.elements[4],S[T+6]=x.elements[5],S[T+7]=0,S[T+8]=x.elements[6],S[T+9]=x.elements[7],S[T+10]=x.elements[8],S[T+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-T),T):x.toArray(S,T)}function u(x,S,T,R){let y=x.value,f=S+"_"+T;if(Array.isArray(y)){R[f]===void 0&&(R[f]=[]);let b=R[f],E=!1;for(let A=0;A<y.length;A++)m(y[A],b,A)===!0&&(E=!0);return E}return m(y,R,f)}function m(x,S,T){if(S[T]===void 0)return typeof x=="number"||typeof x=="boolean"?S[T]=x:ArrayBuffer.isView(x)?S[T]=x.slice():S[T]=x.clone(),!0;{let R=S[T];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return S[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function v(x){let S=x.uniforms,T=0,R=16;for(let f=0,b=S.length;f<b;f++){let E=Array.isArray(S[f])?S[f]:[S[f]];for(let A=0,z=E.length;A<z;A++){let L=E[A],N=Array.isArray(L.value)?L.value:[L.value],k=Array.isArray(S[f])||Array.isArray(L.value),H=T;for(let G=0,X=N.length;G<X;G++){let $=N[G],ie=_($,k),Y=T%R,se=Y%ie.boundary,te=Y+se;T+=se,te!==0&&R-te<ie.storage&&(T+=R-te),G===0&&(H=T),T+=ie.storage}let O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((T-H)/Float32Array.BYTES_PER_ELEMENT),L.__offset=H}}let y=T%R;return y>0&&(T+=R-y),x.__size=T,x.__cache={},this}function _(x,S){let T={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(T.boundary=4,T.storage=4):x.isVector2?(T.boundary=8,T.storage=8):x.isVector3||x.isColor?(T.boundary=16,T.storage=12):x.isVector4?(T.boundary=16,T.storage=16):x.isMatrix3?(T.boundary=16,T.storage=48):x.isMatrix4?(T.boundary=16,T.storage=64):x.isTexture?at("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(T.boundary=16,T.storage=x.byteLength):at("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(x){let S=x.target;S.removeEventListener("dispose",g),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:p}}var Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function Uv(){return Ei===null&&(Ei=new qn(Fv,16,16,ls,vn),Ei.name="DFG_LUT",Ei.minFilter=qt,Ei.magFilter=qt,Ei.wrapS=jn,Ei.wrapT=jn,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var sl=class{constructor(e={}){let{canvas:t=vh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:m=En}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let _=m,g=new Set([Mo,yo,_o]),p=new Set([En,Zn,ar,Ss,vo,xo]),x=new Uint32Array(4),S=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,y=null,f=[],b=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,z=!1,L=null,N=null,k=null,H=null;this._outputColorSpace=Wn;let O=0,G=0,X=null,$=-1,ie=null,Y=new it,se=new it,te=null,D=new xt(0),me=0,le=t.width,ce=t.height,de=1,he=null,Oe=null,Ee=new it(0,0,le,ce),We=new it(0,0,le,ce),$e=!1,Re=new ys,He=new $a,Te=!1,ht=!1,Pe=new Et,Ve=new U,qe=new it,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function Tt(){return X===null?de:1}let W=n;function Ht(w,q){return t.getContext(w,q)}let pt,mt,Ue,Gt,Ye,ke,I,M,ee,ne,ae,Ne,Ie,pe,ve,we,Fe,F,ge,Se,Ce,B,j;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",K,!1),W===null){let q="webgl2";if(W=Ht(q,w),W===null)throw Ht(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}P()}catch(w){throw t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",K,!1),ut("WebGLRenderer: "+w.message),w}function P(){pt=new Y0(W),pt.init(),Ce=new Cv(W,pt),mt=new U0(W,pt,e,Ce),Ue=new Av(W,pt),mt.reversedDepthBuffer&&u&&Ue.buffers.depth.setReversed(!0),N=W.createFramebuffer(),k=W.createFramebuffer(),H=W.createFramebuffer(),Gt=new K0(W),Ye=new fv,ke=new Rv(W,pt,Ue,Ye,mt,Ce,Gt),I=new X0(A),M=new $f(W),B=new N0(W,M),ee=new Z0(W,M,Gt,B),ne=new j0(W,ee,M,B,Gt),F=new J0(W,mt,ke),ve=new O0(Ye),ae=new dv(A,I,pt,mt,B,ve),Ne=new Dv(A,Ye),Ie=new mv,pe=new Mv(pt),Fe=new D0(A,I,Ue,ne,v,c),we=new Tv(A,ne,mt),j=new Nv(W,Gt,mt,Ue),ge=new F0(W,pt,Gt),Se=new $0(W,pt,Gt),Gt.programs=ae.programs,A.capabilities=mt,A.extensions=pt,A.properties=Ye,A.renderLists=Ie,A.shadowMap=we,A.state=Ue,A.info=Gt}_!==En&&(E=new eg(_,t.width,t.height,o,s,r));let C=new Wc(A,W);this.xr=C,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let w=pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(w){w===void 0||w===de||(de=w,this.setSize(le,ce,!1))},this.getSize=function(w){return w.set(le,ce)},this.setSize=function(w,q,fe=!0){if(C.isPresenting){at("WebGLRenderer: Can't change size while VR device is presenting.");return}le=w,ce=q,t.width=Math.floor(w*de),t.height=Math.floor(q*de),fe===!0&&(t.style.width=w+"px",t.style.height=q+"px"),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(le*de,ce*de).floor()},this.setDrawingBufferSize=function(w,q,fe){le=w,ce=q,de=fe,t.width=Math.floor(w*fe),t.height=Math.floor(q*fe),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,w,q)},this.setEffects=function(w){if(_===En){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let q=0;q<w.length;q++)if(w[q].isOutputPass===!0){at("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(Ee)},this.setViewport=function(w,q,fe,re){w.isVector4?Ee.set(w.x,w.y,w.z,w.w):Ee.set(w,q,fe,re),Ue.viewport(Y.copy(Ee).multiplyScalar(Tt()).round())},this.getScissor=function(w){return w.copy(We)},this.setScissor=function(w,q,fe,re){w.isVector4?We.set(w.x,w.y,w.z,w.w):We.set(w,q,fe,re),Ue.scissor(se.copy(We).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(w){Ue.setScissorTest($e=w)},this.setOpaqueSort=function(w){he=w},this.setTransparentSort=function(w){Oe=w},this.getClearColor=function(w){return w.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,fe=!0){let re=0;if(w){let oe=!1;if(X!==null){let Be=X.texture.format;oe=g.has(Be)}if(oe){let Be=X.texture.type,Ke=p.has(Be),ze=Fe.getClearColor(),Ge=Fe.getClearAlpha(),et=ze.r,tt=ze.g,ft=ze.b;Ke?(x[0]=et,x[1]=tt,x[2]=ft,x[3]=Ge,W.clearBufferuiv(W.COLOR,0,x)):(S[0]=et,S[1]=tt,S[2]=ft,S[3]=Ge,W.clearBufferiv(W.COLOR,0,S))}else re|=W.COLOR_BUFFER_BIT}q&&(re|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(re|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),re!==0&&W.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",K,!1),E!==null&&E.dispose(),Fe.dispose(),Ie.dispose(),pe.dispose(),ke.dispose(),Ye.dispose(),I.dispose(),ne.dispose(),ee.dispose(),B.dispose(),j.dispose(),ae.dispose(),C.dispose(),C.removeEventListener("sessionstart",Le),C.removeEventListener("sessionend",bt),yt.stop()};function J(w){w.preventDefault(),wc("WebGLRenderer: Context Lost."),z=!0}function Z(){wc("WebGLRenderer: Context Restored."),z=!1;let w=Gt.autoReset,q=we.enabled,fe=we.autoUpdate,re=we.needsUpdate,oe=we.type;P(),Gt.autoReset=w,we.enabled=q,we.autoUpdate=fe,we.needsUpdate=re,we.type=oe}function K(w){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ye(w){let q=w.target;q.removeEventListener("dispose",ye),Ae(q)}function Ae(w){Q(w),Ye.remove(w)}function Q(w){let q=Ye.get(w).programs;q!==void 0&&(q.forEach(function(fe){ae.releaseProgram(fe)}),(w.isShaderMaterial||w.isNodeMaterial)&&ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,fe,re,oe,Be){q===null&&(q=dt);let Ke=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,ze=dn(w,q,fe,re,oe);Ue.setMaterial(re,Ke);let Ge=fe.index,et=1;if(re.wireframe===!0){if(Ge=ee.getWireframeAttribute(fe),Ge===void 0)return;et=2}let tt=fe.drawRange,ft=fe.attributes.position,Je=tt.start*et,vt=(tt.start+tt.count)*et;Be!==null&&(Je=Math.max(Je,Be.start*et),vt=Math.min(vt,(Be.start+Be.count)*et)),Ge!==null?(Je=Math.max(Je,0),vt=Math.min(vt,Ge.count)):ft!=null&&(Je=Math.max(Je,0),vt=Math.min(vt,ft.count));let Yt=vt-Je;if(Yt<0||Yt===1/0)return;B.setup(oe,re,ze,fe,Ge);let Bt,Vt=ge;if(Ge!==null&&(Bt=M.get(Ge),Vt=Se,Vt.setIndex(Bt)),oe.isMesh)re.wireframe===!0?(Ue.setLineWidth(re.wireframeLinewidth*Tt()),Vt.setMode(W.LINES)):Vt.setMode(W.TRIANGLES);else if(oe.isLine){let Wt=re.linewidth;Wt===void 0&&(Wt=1),Ue.setLineWidth(Wt*Tt()),oe.isLineSegments?Vt.setMode(W.LINES):oe.isLineLoop?Vt.setMode(W.LINE_LOOP):Vt.setMode(W.LINE_STRIP)}else oe.isPoints?Vt.setMode(W.POINTS):oe.isSprite&&Vt.setMode(W.TRIANGLES);if(oe.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))Vt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Wt=oe._multiDrawStarts,je=oe._multiDrawCounts,nn=oe._multiDrawCount,At=Ge?M.get(Ge).bytesPerElement:1,ri=Ye.get(re).currentProgram.getUniforms();for(let on=0;on<nn;on++)ri.setValue(W,"_gl_DrawID",on),Vt.render(Wt[on]/At,je[on])}else if(oe.isInstancedMesh)Vt.renderInstances(Je,Yt,oe.count);else if(fe.isInstancedBufferGeometry){let Wt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,je=Math.min(fe.instanceCount,Wt);Vt.renderInstances(Je,Yt,je)}else Vt.render(Je,Yt)};function Me(w,q,fe,re){L!==null&&w.isNodeMaterial&&L.setObject(re,w),Te===!0&&ve.setState(w,fe,!1),w.transparent===!0&&w.side===hn&&w.forceSinglePass===!1?(w.side=Un,w.needsUpdate=!0,gt(w,q,re),w.side=rs,w.needsUpdate=!0,gt(w,q,re),w.side=hn):gt(w,q,re)}this.compile=function(w,q,fe=null){fe===null&&(fe=w),L!==null&&L.renderStart(w,q,fe),y=pe.get(fe),y.init(q),b.push(y),fe.traverseVisible(function(oe){oe.isLight&&oe.layers.test(q.layers)&&(y.pushLight(oe),oe.castShadow&&y.pushShadow(oe))}),w!==fe&&w.traverseVisible(function(oe){oe.isLight&&oe.layers.test(q.layers)&&(y.pushLight(oe),oe.castShadow&&y.pushShadow(oe))}),y.setupLights(),L!==null&&L.updateLights(y.state.lightsArray),ht=this.localClippingEnabled,Te=ve.init(this.clippingPlanes,ht),Te===!0&&ve.setGlobalState(this.clippingPlanes,q),L!==null&&we.render(y.state.shadowsArray,fe,q);let re=new Set;return w.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Be=oe.material;if(Be)if(Array.isArray(Be))for(let Ke=0;Ke<Be.length;Ke++){let ze=Be[Ke];Me(ze,fe,q,oe),re.add(ze)}else Me(Be,fe,q,oe),re.add(Be)}),y=b.pop(),L!==null&&L.renderEnd(),re},this.compileAsync=function(w,q,fe=null){let re=this.compile(w,q,fe);return new Promise(oe=>{function Be(){if(re.forEach(function(Ke){let Ge=Ye.get(Ke).currentProgram;(Ge===void 0||Ge.isReady())&&re.delete(Ke)}),re.size===0){oe(w);return}setTimeout(Be,10)}pt.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let _e=null;function be(w){_e&&_e(w)}function Le(){yt.stop()}function bt(){yt.start()}let yt=new Xh;yt.setAnimationLoop(be),typeof self<"u"&&yt.setContext(self),this.setAnimationLoop=function(w){_e=w,C.setAnimationLoop(w),w===null?yt.stop():yt.start()},C.addEventListener("sessionstart",Le),C.addEventListener("sessionend",bt),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;L!==null&&L.renderStart(w,q);let fe=C.enabled===!0&&C.isPresenting===!0,re=E!==null&&(X===null||fe)&&E.begin(A,X);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(C.cameraAutoUpdate===!0&&C.updateCamera(q),q=C.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,q,X),y=pe.get(w,b.length),y.init(q),y.state.textureUnits=ke.getTextureUnits(),b.push(y),Pe.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?He.setFromArrayCamera(q):Re.setFromProjectionMatrix(Pe,Qn,q.reversedDepth),ht=this.localClippingEnabled,Te=ve.init(this.clippingPlanes,ht),R=Ie.get(w,f.length),R.init(),f.push(R),this.info.render.frame++,C.enabled===!0&&C.isPresenting===!0){let Ke=A.xr.getDepthSensingMesh();Ke!==null&&Jt(Ke,q,-1/0,A.sortObjects)}Jt(w,q,0,A.sortObjects),R.finish(),L!==null&&L.updateLights(y.state.lightsArray),A.sortObjects===!0&&R.sort(he,Oe),lt=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,lt&&Fe.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Te===!0&&ve.beginShadows();let oe=y.state.shadowsArray;if(we.render(oe,w,q),Te===!0&&ve.endShadows(),(re&&E.hasRenderPass())===!1){let Ke=R.opaque,ze=R.transmissive;if(y.setupLights(),q.isArrayCamera){let Ge=q.cameras;if(ze.length>0)for(let et=0,tt=Ge.length;et<tt;et++){let ft=Ge[et];Hn(Ke,ze,w,ft)}lt&&Fe.render(w);for(let et=0,tt=Ge.length;et<tt;et++){let ft=Ge[et];Qt(R,w,ft,ft.viewport)}}else ze.length>0&&Hn(Ke,ze,w,q),lt&&Fe.render(w),Qt(R,w,q)}X!==null&&G===0&&(ke.updateMultisampleRenderTarget(X),ke.updateRenderTargetMipmap(X)),re&&E.end(A),w.isScene===!0&&w.onAfterRender(A,w,q),B.resetDefaultState(),$=-1,ie=null,b.pop(),b.length>0?(y=b[b.length-1],ke.setTextureUnits(y.state.textureUnits),Te===!0&&ve.setGlobalState(A.clippingPlanes,y.state.camera)):y=null,f.pop(),f.length>0?R=f[f.length-1]:R=null,L!==null&&L.renderEnd()};function Jt(w,q,fe,re){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)fe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let Ke=q.isArrayCamera?He:Re;if(!w.frustumCulled||w.intersectsFrustum(Ke)){re&&qe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pe);let ze=ne.update(w),Ge=w.material;Ge.visible&&R.push(w,ze,Ge,fe,qe.z,null,q)}}else if(w.isMesh||w.isLine||w.isPoints){let Ke=q.isArrayCamera?He:Re;if(!w.frustumCulled||w.intersectsFrustum(Ke)){let ze=ne.update(w),Ge=w.material;if(re&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),qe.copy(w.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),qe.copy(ze.boundingSphere.center)),qe.applyMatrix4(w.matrixWorld).applyMatrix4(Pe)),Array.isArray(Ge)){let et=ze.groups;for(let tt=0,ft=et.length;tt<ft;tt++){let Je=et[tt],vt=Ge[Je.materialIndex];vt&&vt.visible&&R.push(w,ze,vt,fe,qe.z,Je,q)}}else Ge.visible&&R.push(w,ze,Ge,fe,qe.z,null,q)}}}let Be=w.children;for(let Ke=0,ze=Be.length;Ke<ze;Ke++)Jt(Be[Ke],q,fe,re)}function Qt(w,q,fe,re){let{opaque:oe,transmissive:Be,transparent:Ke}=w;y.setupLightsView(fe),Te===!0&&ve.setGlobalState(A.clippingPlanes,fe),re&&Ue.viewport(Y.copy(re)),oe.length>0&&an(oe,q,fe),Be.length>0&&an(Be,q,fe),Ke.length>0&&an(Ke,q,fe),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function Hn(w,q,fe,re){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[re.id]===void 0){let Je=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[re.id]=new un(1,1,{generateMipmaps:!0,type:Je?vn:En,minFilter:zn,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Be=y.state.transmissionRenderTarget[re.id],Ke=re.viewport||Y;Be.setSize(Ke.z*A.transmissionResolutionScale,Ke.w*A.transmissionResolutionScale);let ze=A.getRenderTarget(),Ge=A.getActiveCubeFace(),et=A.getActiveMipmapLevel();A.setRenderTarget(Be),A.getClearColor(D),me=A.getClearAlpha(),me<1&&A.setClearColor(16777215,.5),A.clear(),lt&&Fe.render(fe);let tt=A.toneMapping;A.toneMapping=ti;let ft=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),y.setupLightsView(re),Te===!0&&ve.setGlobalState(A.clippingPlanes,re),an(w,fe,re),ke.updateMultisampleRenderTarget(Be),ke.updateRenderTargetMipmap(Be),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let vt=0,Yt=q.length;vt<Yt;vt++){let Bt=q[vt],{object:Vt,geometry:Wt,material:je,group:nn}=Bt;if(je.side===hn&&Vt.layers.test(re.layers)){let At=je.side;je.side=Un,je.needsUpdate=!0,Rn(Vt,fe,re,Wt,je,nn),je.side=At,je.needsUpdate=!0,Je=!0}}Je===!0&&(ke.updateMultisampleRenderTarget(Be),ke.updateRenderTargetMipmap(Be))}A.setRenderTarget(ze,Ge,et),A.setClearColor(D,me),ft!==void 0&&(re.viewport=ft),A.toneMapping=tt}function an(w,q,fe){let re=q.isScene===!0?q.overrideMaterial:null;for(let oe=0,Be=w.length;oe<Be;oe++){let Ke=w[oe],{object:ze,geometry:Ge,group:et}=Ke,tt=Ke.material;tt.allowOverride===!0&&re!==null&&(tt=re),ze.layers.test(fe.layers)&&Rn(ze,q,fe,Ge,tt,et)}}function Rn(w,q,fe,re,oe,Be){L!==null&&oe.isNodeMaterial&&L.setObject(w,oe),w.onBeforeRender(A,q,fe,re,oe,Be),w.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),oe.onBeforeRender(A,q,fe,re,w,Be),oe.transparent===!0&&oe.side===hn&&oe.forceSinglePass===!1?(oe.side=Un,oe.needsUpdate=!0,A.renderBufferDirect(fe,q,re,oe,w,Be),oe.side=rs,oe.needsUpdate=!0,A.renderBufferDirect(fe,q,re,oe,w,Be),oe.side=hn):A.renderBufferDirect(fe,q,re,oe,w,Be),w.onAfterRender(A,q,fe,re,oe,Be)}function rt(w){let q=0;for(let fe of w)fe.texture!==null&&q++;return q}function gt(w,q,fe){q.isScene!==!0&&(q=dt);let re=Ye.get(w),oe=y.state.lights,Be=y.state.shadowsArray,Ke=oe.state.version,ze=ae.getParameters(w,oe.state,Be,q,fe,y.state.lightProbeGridArray),Ge=ae.getProgramCacheKey(ze),et=re.programs;re.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?q.environment:null,re.fog=q.fog;let tt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;re.envMap=I.get(w.envMap||re.environment,tt),re.envMapRotation=re.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,et===void 0&&(w.addEventListener("dispose",ye),et=new Map,re.programs=et,re.programVariants=new Map);let ft=et.get(Ge);if(ft!==void 0){if(re.currentProgram===ft&&re.lightsStateVersion===Ke)return Sn(w,ze),ft}else ze.uniforms=ae.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,fe,ze),w.onBeforeCompile(ze,A),ft=ae.acquireProgram(ze,Ge),et.set(Ge,ft),re.uniforms=ze.uniforms;let Je=re.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Je.clippingPlanes=ve.uniform),Sn(w,ze),re.needsLights=Ci(w),re.lightsStateVersion=Ke,re.needsLights&&(Je.ambientLightColor.value=oe.state.ambient,Je.sunLights.value=oe.state.sun,Je.sunLightShadows.value=oe.state.sunShadow,Je.directionalLights.value=oe.state.directional,Je.directionalLightShadows.value=oe.state.directionalShadow,Je.spotLights.value=oe.state.spot,Je.spotLightShadows.value=oe.state.spotShadow,Je.rectAreaLights.value=oe.state.rectArea,Je.ltc_1.value=oe.state.rectAreaLTC1,Je.ltc_2.value=oe.state.rectAreaLTC2,Je.pointLights.value=oe.state.point,Je.pointLightShadows.value=oe.state.pointShadow,Je.hemisphereLights.value=oe.state.hemi,Je.sunShadowMatrix.value=oe.state.sunShadowMatrix,Je.sunShadowCascade.value=oe.state.sunShadowCascade,Je.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Je.spotLightMatrix.value=oe.state.spotLightMatrix,Je.spotLightMap.value=oe.state.spotLightMap,Je.pointShadowMatrix.value=oe.state.pointShadowMatrix),re.numLightProbeGrids=rt(y.state.lightProbeGridArray),re.currentProgram=ft,re.uniformsList=null,ft}function Dt(w,q,fe,re,oe){let Be=Ye.get(w),Ke=Be.currentProgram.id+","+re+","+oe,ze=Be.programVariants.get(Ke);return ze===void 0?(ze=gt(w,q,fe),Be.programVariants.set(Ke,ze)):(Be.currentProgram=ze,Be.uniformsList=null,Be.outputColorSpace=re,Be.toneMapping=oe),ze}function Ot(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=or.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function Sn(w,q){let fe=Ye.get(w);fe.outputColorSpace=q.outputColorSpace,fe.batching=q.batching,fe.batchingColor=q.batchingColor,fe.instancing=q.instancing,fe.instancingColor=q.instancingColor,fe.instancingMorph=q.instancingMorph,fe.skinning=q.skinning,fe.morphTargets=q.morphTargets,fe.morphNormals=q.morphNormals,fe.morphColors=q.morphColors,fe.morphTargetsCount=q.morphTargetsCount,fe.numClippingPlanes=q.numClippingPlanes,fe.numIntersection=q.numClipIntersection,fe.vertexAlphas=q.vertexAlphas,fe.vertexTangents=q.vertexTangents,fe.toneMapping=q.toneMapping}function dn(w,q,fe,re,oe){q.isScene!==!0&&(q=dt),ke.resetTextureUnits();let Be=q.fog,Ke=re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial?q.environment:null,ze=X===null?A.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Rt.workingColorSpace,Ge=re.isMeshStandardMaterial||re.isMeshLambertMaterial&&!re.envMap||re.isMeshPhongMaterial&&!re.envMap,et=I.get(re.envMap||Ke,Ge),tt=re.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ft=!!fe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Je=!!fe.morphAttributes.position,vt=!!fe.morphAttributes.normal,Yt=!!fe.morphAttributes.color,Bt=ti;re.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Bt=A.toneMapping);let Vt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Wt=Vt!==void 0?Vt.length:0,je=Ye.get(re),nn=y.state.lights;if(Te===!0&&(ht===!0||w!==ie)){let Zt=w===ie&&re.id===$;ve.setState(re,w,Zt)}let At=!1,ri=!1;re.version===je.__version?je.needsLights&&je.lightsStateVersion!==nn.state.version||oe.isBatchedMesh&&je.batching===!1||!oe.isBatchedMesh&&je.batching===!0||oe.isBatchedMesh&&je.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&je.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&je.instancing===!1||!oe.isInstancedMesh&&je.instancing===!0||oe.isSkinnedMesh&&je.skinning===!1||!oe.isSkinnedMesh&&je.skinning===!0||oe.isInstancedMesh&&je.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&je.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&je.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&je.instancingMorph===!1&&oe.morphTexture!==null||je.envMap!==et||re.fog===!0&&je.fog!==Be||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ve.numPlanes||je.numIntersection!==ve.numIntersection)||je.vertexAlphas!==tt||je.vertexTangents!==ft||je.morphTargets!==Je||je.morphNormals!==vt||je.morphColors!==Yt||je.morphTargetsCount!==Wt||je.numLightProbeGrids!==rt(y.state.lightProbeGridArray)?At=!0:(je.outputColorSpace!==ze||je.toneMapping!==Bt)&&(ri=!0):(At=!0,je.__version=re.version);let on=je.currentProgram;(At===!0||ri===!0)&&(on=ri===!0?Dt(re,q,oe,ze,Bt):gt(re,q,oe),L&&re.isNodeMaterial&&L.onUpdateProgram(re,on,je));let Zi=!1,ai=!1,Pi=!1,Mt=on.getUniforms(),ln=je.uniforms;if(Ue.useProgram(on.program)&&(Zi=!0,ai=!0,Pi=!0),re.id!==$&&($=re.id,ai=!0),Zi||ie!==w){Ue.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Mt.setValue(W,"projectionMatrix",w.projectionMatrix),Mt.setValue(W,"viewMatrix",w.matrixWorldInverse);let en=Mt.map.cameraPosition;en!==void 0&&en.setValue(W,Ve.setFromMatrixPosition(w.matrixWorld)),mt.logarithmicDepthBuffer&&Mt.setValue(W,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Mt.setValue(W,"isOrthographic",w.isOrthographicCamera===!0),ie!==w&&(ie=w,ai=!0,Pi=!0)}if(je.needsLights&&(nn.state.sunShadowMap.length>0&&Mt.setValue(W,"sunShadowMap",nn.state.sunShadowMap,ke),nn.state.directionalShadowMap.length>0&&Mt.setValue(W,"directionalShadowMap",nn.state.directionalShadowMap,ke),nn.state.spotShadowMap.length>0&&Mt.setValue(W,"spotShadowMap",nn.state.spotShadowMap,ke),nn.state.pointShadowMap.length>0&&Mt.setValue(W,"pointShadowMap",nn.state.pointShadowMap,ke)),oe.isSkinnedMesh){Mt.setOptional(W,oe,"bindMatrix"),Mt.setOptional(W,oe,"bindMatrixInverse");let Zt=oe.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Mt.setValue(W,"boneTexture",Zt.boneTexture,ke))}oe.isBatchedMesh&&(Mt.setOptional(W,oe,"batchingTexture"),Mt.setValue(W,"batchingTexture",oe._matricesTexture,ke),Mt.setOptional(W,oe,"batchingIdTexture"),Mt.setValue(W,"batchingIdTexture",oe._indirectTexture,ke),Mt.setOptional(W,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Mt.setValue(W,"batchingColorTexture",oe._colorsTexture,ke));let Dn=fe.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&F.update(oe,fe,on),(ai||je.receiveShadow!==oe.receiveShadow)&&(je.receiveShadow=oe.receiveShadow,Mt.setValue(W,"receiveShadow",oe.receiveShadow)),(re.isMeshStandardMaterial||re.isMeshLambertMaterial||re.isMeshPhongMaterial)&&re.envMap===null&&q.environment!==null&&(ln.envMapIntensity.value=q.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=Uv()),ai){if(Mt.setValue(W,"toneMappingExposure",A.toneMappingExposure),je.needsLights&&gi(ln,Pi),Be&&re.fog===!0&&Ne.refreshFogUniforms(ln,Be),Ne.refreshMaterialUniforms(ln,re,de,ce,y.state.transmissionRenderTarget[w.id]),je.needsLights&&je.numLightProbeGrids>0){let Zt=T,en=0;for(let V of y.state.lightProbeGridArray)V.texture!==null&&(Zt.textures[en]=V.texture,Zt.min[en]=V.boundingBox.min,Zt.max[en]=V.boundingBox.max,Zt.resolution[en]=V.resolution,Zt.intensity[en]=V.intensity,en++);for(let V in Zt)Zt[V].length=en;ln.probesSH.value=Zt.textures,ln.probesMin.value=Zt.min,ln.probesMax.value=Zt.max,ln.probesResolution.value=Zt.resolution,ln.probesIntensity.value=Zt.intensity}or.upload(W,Ot(je),ln,ke)}if(re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(or.upload(W,Ot(je),ln,ke),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Mt.setValue(W,"center",oe.center),Mt.setValue(W,"modelViewMatrix",oe.modelViewMatrix),Mt.setValue(W,"normalMatrix",oe.normalMatrix),Mt.setValue(W,"modelMatrix",oe.matrixWorld),re.uniformsGroups!==void 0){let Zt=re.uniformsGroups;for(let en=0,V=Zt.length;en<V;en++){let ue=Zt[en];j.update(ue,on),j.bind(ue,on)}}return on}function gi(w,q){w.ambientLightColor.needsUpdate=q,w.sunLights.needsUpdate=q,w.sunLightShadows.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function Ci(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(w,q,fe){let re=Ye.get(w);re.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),Ye.get(w.texture).__webglTexture=q,Ye.get(w.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:fe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let fe=Ye.get(w);fe.__webglFramebuffer=q,fe.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,fe=0){X=w,O=q,G=fe;let re=null,oe=!1,Be=!1;if(w){let ze=Ye.get(w);if(ze.__useDefaultFramebuffer!==void 0){Ue.bindFramebuffer(W.FRAMEBUFFER,ze.__webglFramebuffer),Y.copy(w.viewport),se.copy(w.scissor),te=w.scissorTest,Ue.viewport(Y),Ue.scissor(se),Ue.setScissorTest(te),$=-1;return}else if(ze.__webglFramebuffer===void 0)ke.setupRenderTarget(w);else if(ze.__hasExternalTextures)ke.rebindTextures(w,Ye.get(w.texture).__webglTexture,Ye.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let tt=w.depthTexture;if(ze.__boundDepthTexture!==tt){if(tt!==null&&Ye.has(tt)&&(w.width!==tt.image.width||w.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(w)}}let Ge=w.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Be=!0);let et=Ye.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(et[q])?re=et[q][fe]:re=et[q],oe=!0):w.samples>0&&ke.useMultisampledRTT(w)===!1?re=Ye.get(w).__webglMultisampledFramebuffer:Array.isArray(et)?re=et[fe]:re=et,Y.copy(w.viewport),se.copy(w.scissor),te=w.scissorTest}else Y.copy(Ee).multiplyScalar(de).round(),se.copy(We).multiplyScalar(de).round(),te=$e;if(fe!==0&&(re=N),Ue.bindFramebuffer(W.FRAMEBUFFER,re)&&Ue.drawBuffers(w,re),Ue.viewport(Y),Ue.scissor(se),Ue.setScissorTest(te),oe){let ze=Ye.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+q,ze.__webglTexture,fe)}else if(Be){let ze=q;for(let Ge=0;Ge<w.textures.length;Ge++){let et=Ye.get(w.textures[Ge]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ge,et.__webglTexture,fe,ze)}}else if(w!==null&&fe!==0){let ze=Ye.get(w.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ze.__webglTexture,fe)}$=-1};function $n(w){let q=Ye.get(w);return(q.__readFormat!==w.format||q.__readType!==w.type)&&(q.__readFormat=w.format,q.__readType=w.type,q.__formatReadable=mt.textureFormatReadable(w.format),q.__typeReadable=mt.textureTypeReadable(w.type)),q}this.readRenderTargetPixels=function(w,q,fe,re,oe,Be,Ke,ze=0){if(!(w&&w.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let et=Ue.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,Ge);try{let tt=w.textures[ze],ft=tt.format,Je=tt.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ze);let vt=$n(tt);if(vt.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(vt.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-re&&fe>=0&&fe<=w.height-oe&&W.readPixels(q,fe,re,oe,Ce.convert(ft),Ce.convert(Je),Be)}finally{Ue.bindFramebuffer(W.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(w,q,fe,re,oe,Be,Ke,ze=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ge=Ge[Ke]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(q>=0&&q<=w.width-re&&fe>=0&&fe<=w.height-oe){let et=Ue.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,Ge);let tt=w.textures[ze],ft=tt.format,Je=tt.type;w.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+ze);let vt=$n(tt);if(vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Yt),W.bufferData(W.PIXEL_PACK_BUFFER,Be.byteLength,W.STREAM_READ),W.readPixels(q,fe,re,oe,Ce.convert(ft),Ce.convert(Je),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ue.bindFramebuffer(W.READ_FRAMEBUFFER,et);let Bt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await _h(W,Bt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Yt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Be),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(Yt),W.deleteSync(Bt),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,fe=0){let re=Math.pow(2,-fe),oe=Math.floor(w.image.width*re),Be=Math.floor(w.image.height*re),Ke=q!==null?q.x:0,ze=q!==null?q.y:0;ke.setTexture2D(w,0),Ue.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,fe,0,0,Ke,ze,oe,Be),Ue.unbindTexture()},this.copyTextureToTexture=function(w,q,fe=null,re=null,oe=0,Be=0){let Ke,ze,Ge,et,tt,ft,Je,vt,Yt,Bt=w.isCompressedTexture?w.mipmaps[Be]:w.image;if(fe!==null)Ke=fe.max.x-fe.min.x,ze=fe.max.y-fe.min.y,Ge=fe.isBox3?fe.max.z-fe.min.z:1,et=fe.min.x,tt=fe.min.y,ft=fe.isBox3?fe.min.z:0;else{let Mt=Math.pow(2,-oe);Ke=Math.floor(w.width*Mt),ze=Math.floor(w.height*Mt),w.isDataArrayTexture?Ge=Bt.depth:w.isData3DTexture?Ge=Math.floor(Bt.depth*Mt):Ge=1,et=0,tt=0,ft=0}re!==null?(Je=re.x,vt=re.y,Yt=re.z):(Je=0,vt=0,Yt=0);let Vt=Ce.convert(q.format),Wt=Ce.convert(q.type),je;q.isData3DTexture?(ke.setTexture3D(q,0),je=W.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(ke.setTexture2DArray(q,0),je=W.TEXTURE_2D_ARRAY):(ke.setTexture2D(q,0),je=W.TEXTURE_2D),Ue.activeTexture(W.TEXTURE0),Ue.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,q.flipY),Ue.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ue.pixelStorei(W.UNPACK_ALIGNMENT,q.unpackAlignment);let nn=Ue.getParameter(W.UNPACK_ROW_LENGTH),At=Ue.getParameter(W.UNPACK_IMAGE_HEIGHT),ri=Ue.getParameter(W.UNPACK_SKIP_PIXELS),on=Ue.getParameter(W.UNPACK_SKIP_ROWS),Zi=Ue.getParameter(W.UNPACK_SKIP_IMAGES);Ue.pixelStorei(W.UNPACK_ROW_LENGTH,Bt.width),Ue.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Bt.height),Ue.pixelStorei(W.UNPACK_SKIP_PIXELS,et),Ue.pixelStorei(W.UNPACK_SKIP_ROWS,tt),Ue.pixelStorei(W.UNPACK_SKIP_IMAGES,ft);let ai=w.isDataArrayTexture||w.isData3DTexture,Pi=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let Mt=Ye.get(w),ln=Ye.get(q),Dn=Ye.get(Mt.__renderTarget),Zt=Ye.get(ln.__renderTarget);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let en=0;en<Ge;en++)ai&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(w).__webglTexture,oe,ft+en),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ye.get(q).__webglTexture,Be,Yt+en)),W.blitFramebuffer(et,tt,et+Ke,tt+ze,Je,vt,Je+Ke,vt+ze,W.DEPTH_BUFFER_BIT,W.NEAREST);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(oe!==0||w.isRenderTargetTexture||Ye.has(w)){let Mt=Ye.get(w),ln=Ye.get(q);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,k),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,H);for(let Dn=0;Dn<Ge;Dn++)ai?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mt.__webglTexture,oe,ft+Dn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mt.__webglTexture,oe),Pi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ln.__webglTexture,Be,Yt+Dn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ln.__webglTexture,Be),oe!==0?W.blitFramebuffer(et,tt,et+Ke,tt+ze,Je,vt,Je+Ke,vt+ze,W.COLOR_BUFFER_BIT,W.NEAREST):Pi?W.copyTexSubImage3D(je,Be,Je,vt,Yt+Dn,et,tt,Ke,ze):W.copyTexSubImage2D(je,Be,Je,vt,et,tt,Ke,ze);Ue.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Pi?w.isDataTexture||w.isData3DTexture?W.texSubImage3D(je,Be,Je,vt,Yt,Ke,ze,Ge,Vt,Wt,Bt.data):q.isCompressedArrayTexture?W.compressedTexSubImage3D(je,Be,Je,vt,Yt,Bt.width,Bt.height,Ge,Vt,Bt.data):W.texSubImage3D(je,Be,Je,vt,Yt,Ke,ze,Ge,Vt,Wt,Bt):w.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Be,Je,vt,Ke,ze,Vt,Wt,Bt.data):w.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Be,Je,vt,Bt.width,Bt.height,Vt,Bt.data):W.texSubImage2D(W.TEXTURE_2D,Be,Je,vt,Ke,ze,Vt,Wt,Bt);Ue.pixelStorei(W.UNPACK_ROW_LENGTH,nn),Ue.pixelStorei(W.UNPACK_IMAGE_HEIGHT,At),Ue.pixelStorei(W.UNPACK_SKIP_PIXELS,ri),Ue.pixelStorei(W.UNPACK_SKIP_ROWS,on),Ue.pixelStorei(W.UNPACK_SKIP_IMAGES,Zi),Be===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&W.generateMipmap(je),Ue.unbindTexture()},this.initRenderTarget=function(w){Ye.get(w).__webglFramebuffer===void 0&&ke.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ke.setTextureCube(w,0):w.isData3DTexture?ke.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ke.setTexture2DArray(w,0):ke.setTexture2D(w,0),Ue.unbindTexture()},this.resetState=function(){O=0,G=0,X=null,Ue.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var $t=`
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
`;var Jr={ground:new xt(395023),cool:new xt(8164351),hot:new xt(16738893),ice:new xt(13625087),lilac:new xt(11637759),teal:new xt(4186319)},ol=new U(0,3.62,0);function id(){let i=(e,t=1)=>new U(e.r,e.g,e.b).multiplyScalar(t);return{uTime:{value:0},uCamPos:{value:new U},uCorePos:{value:ol.clone()},uHotPos:{value:new U(-5.4,.55,-1.6)},uCoolCol:{value:i(Jr.cool,1)},uCoreCol:{value:i(Jr.ice,1)},uCoreCol2:{value:i(Jr.teal,1)},uCoreCol3:{value:i(Jr.lilac,1)},uHotCol:{value:i(Jr.hot,1)},uFogCol:{value:new U(.0045,.006,.017)},uFogDen:{value:.02},uClip:{value:0},uPtr:{value:new it(0,-99,0,0)},uSwitch:{value:new it(0,-99,0,1)},uBeamA:{value:new it(0,0,0,0)},uBeamB:{value:new it(0,-1,0,0)},uTitleL:{value:[0,1,2,3,4].map(()=>new it(0,-99,0,0))},uTitleC:{value:[0,1,2,3,4].map(()=>new U(1,1,1))},uTitleOn:{value:0},uPalA:{value:new U(.8,.93,1)},uPalB:{value:new U(.66,.5,1)},uPalC:{value:new U(.16,.86,.8)},uPalMA:{value:new U(1,.1,.1)},uPalMB:{value:new U(.6,1,.1)},uPalMC:{value:new U(1,1,1)},uCoolColM:{value:new U(.5,.1,.12)},uCoreColM:{value:new U(1,.9,.85)},uHotColM:{value:new U(1,.2,.1)},uFogColM:{value:new U(.012,.002,.003)},uWorld:{value:new it(0,1,0,0)},uWorld2:{value:new it(0,0,0,0)},uRes:{value:new Qe(1440,900)},uSil:{value:0},uInk:{value:1},uLead:{value:1},uLeadP:{value:1},uRing:{value:Array.from({length:10}).map(()=>new it(0,0,-99,0))},uWave:{value:[0,1,2,3].map(()=>new it(0,0,-99,0))},uLamp:{value:[0,1,2,3,4,5].map(()=>new it(0,-99,0,0))},uLampC:{value:[0,1,2,3,4,5].map(()=>new U)},uReflCore:{value:new it(.5,.5,1,.1)},uCoreScr:{value:new Qe(.5,.5)},uFlow:{value:0},uRate:{value:1}}}function sd(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var cs=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function qi(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=i-n,o=e-s,c=t-r;a=a*a*(3-2*a),o=o*o*(3-2*o),c=c*c*(3-2*c);let l=(d,h,u)=>d+(h-d)*u;return l(l(l(cs(n,s,r),cs(n+1,s,r),a),l(cs(n,s+1,r),cs(n+1,s+1,r),a),o),l(l(cs(n,s,r+1),cs(n+1,s,r+1),a),l(cs(n,s+1,r+1),cs(n+1,s+1,r+1),a),o),c)}var ll=(i,e,t)=>.6*qi(i,e,t)+.4*qi(i*2.3+7.1,e*2.3+3.3,t*2.3+1.7),Ln=.8,cl=.29,qc=1.55,rd=i=>Ln*(1+.05*Math.sin(2*i+1.1)+.035*Math.sin(3*i+.4)),ad=i=>cl*(.66+.34*Math.sin(i-1.9)+.2*Math.sin(2*i+.6)+.14*Math.sin(5*i+2.2)+.08*Math.sin(9*i+.7)),Xc=`
  uniform float uZone;
  float zoneAt(vec4 clip){
    vec2 uv = clip.xy/max(clip.w, 1e-4)*0.5 + 0.5;
    float tear = 0.11*(vnoise2(vec2(uv.y*6.0, uTime*0.5)) - 0.5) + 0.06*(uv.y - 0.5);      // the tear's slow shape only: its fast tremble is not followed
    return (uv.x - mix(1.22, -0.22, uWorld.x) - tear)/max(uZone, 0.02);
  }
`,Yc=`
  uniform vec4 uTurn; uniform float uRest, uStrand, uSide;
  float strandAt(float x){ return (x - uSide)/0.3; }
  float wringY(float y){ return y*mix(1.0, y < 0.0 ? uTurn.z : 1.0, uTurn.x) + uTurn.x*(0.62*smoothstep(0.0, 0.95, y)*(1.0 - smoothstep(0.95, 2.4, y))); }
  float wringA(float y){ return uTurn.x*uTurn.w*y + uTurn.y; }
  vec3 wring(vec3 p, float cur){
    float a = uTurn.x; vec2 er = normalize(p.xy + vec2(1e-5, 0.0)), c = er*${Ln.toFixed(3)}*(1.0 - cur), d = p.xy - c;
    float thin = mix(1.0, 0.62, a)*mix(1.0, 0.5, uRest*(1.0 - cur));
    float cx = mix(c.x, sign(c.x)*0.37*pow(abs(er.x), 0.55)*(1.0 - cur), a), dx = d.x*mix(thin, mix(1.0, 0.36, a), cur);
    vec3 q = vec3(cx + dx, wringY(c.y + d.y*mix(thin, 1.0, cur)), p.z*mix(thin, 1.0, cur));
    float g = wringA(q.y), co = cos(g), si = sin(g);
    return vec3(co*q.x + si*q.z, q.y, co*q.z - si*q.x);
  }
`,od=`
  ${$t}
  ${Xc}
  ${Yc}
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
    vec2 homeD = vec2(cos(r1*6.283 + spin), sin(r1*6.283 + spin)); float home = isCur*smoothstep(0.0, 1.0, uRest*1.5 - 0.5*hcC);      // the curtain comes down into the ring, its lowest discs first
    vec3 homeP = vec3(homeD*(${Ln.toFixed(3)} + 0.16*(r2 - 0.5)), 0.2*(r3 - 0.5));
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
    float zc = zoneAt(projectionMatrix*viewMatrix*vec4(uOrigin + uRot*(wring(pc, isCur)*uScale), 1.0));
    zc = mix(zc, strandAt(p.x), uStrand);                                     // wrung, the matter goes by the strand, not by the place in the frame: pieces cross over at its two ends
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
    float sector = smoothstep(0.2, 0.9, dot(er, vec2(0.75, -0.66)))*isRing*(1.0 - max(uTurn.x, uRest));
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
    len *= 1.0 - 0.3*uTurn.x*isRing; wd *= 1.0 - 0.45*uTurn.x*isRing*max(slab, 0.4);      // a strand is thinner than the ring: finer steel
    len *= 1.0 - 0.55*uRest; wd *= 1.0 - uRest*mix(0.35, 0.6, slab);                                // at rest: short, close, no thorns
    if(isLoose > 0.5){
      // sparks: they leave the hot body, arc outward and fall, and are born again inside it
      float fly = fract(t*(0.11 + 0.15*r2) + r3);
      vec3 vel = normalize(nT + tang*0.9*(r1 - 0.35) + vec3(0.0, 0.3, 0.0));
      ph = p - nT*aE.x*0.9 + vel*fly*(0.75 + 1.25*r4) + vec3(0.0, -0.5*fly*fly, 0.0);
      dh = normalize(vel*(0.75 + 1.25*r4) + vec3(0.0, -1.0*fly, 0.0));
      life = fly;
      len = hsize*(1.2 + 2.6*(1.0 - fly)); wd = hsize*0.6*(1.0 - 0.4*fly);
      if(r5 > 0.4*(1.0 - 0.8*uRest)) life = 1.0;                                             // half of them rest inside the body at any time
    }
    { float k = 1.0 - 0.75*home - 0.6*uRest*isLoose; len *= k; wd *= k; }                               // the wires that came home are fine ones, and few sparks still fly
    vec3 sh = normalize(cross(dh, normalize(nT + (aR.yzx - 0.5)*0.9)));
    vec3 nh = cross(sh, dh);

    // ---- a touch runs round the ring: from where the hand was, both ways, and meets itself on the far side
    float pulse = 0.0, gather = 0.0;
    float thD = mix(atan(p.y, p.x), 1.5708, isCur);
    vec3 pl = mix(mix(pc, ph, geo), homeP, home);
    pl += nT*uWorld.w*(0.08 + 0.5*r2*r2);                                   // the slam: everything jumps once
    pl += nT*thrown*(0.4 + 1.6*r2) + vec3(0.0, thrown*(0.6*r4 - 0.15), 0.0); // the settle: what was thrown hangs, then comes home
    float sc = mix(1.0, 0.85, uSqueeze)*uScale;
    pl = wring(pl, isCur*(1.0 - home));
    mat3 mR = uRot;
    { float g = wringA(pl.y), co = cos(g), si = sin(g); mR = uRot*mat3(co, 0.0, -si, 0.0, 1.0, 0.0, si, 0.0, co); dh = normalize(mix(dh, vec3(dh.x*0.5, sign(dh.y + 1e-4)*(abs(dh.y) + 0.5), dh.z*0.5), 0.7*uTurn.x*(1.0 - isLoose))); sh = normalize(cross(dh, nh)); nh = cross(sh, dh); }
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
    wp += mR*nT*pulse*0.035*sc;
    // nothing is ever drawn smaller than about two and a half pixels: fewer discs, never finer ones
    vec4 cc = projectionMatrix*viewMatrix*vec4(wp, 1.0);
    float pxPerUnit = projectionMatrix[1][1]*uRes.y*0.5/max(cc.w, 0.1)*sc;
    float grow = max(1.0, 1.3/max(aP.w*pxPerUnit, 1e-3));
    float growW = mix(max(1.0, 1.6/max(wd*pxPerUnit, 1e-3)), 1.0, skinOff);
    vec3 offC = (uc*corner.x + vc*corner.y)*size*grow;
    vec3 offH = dh*corner.x*len + sh*corner.y*wd*growW;
    vec3 off = mix(offC, offH, geo)*sc;
    vec3 n = normalize(mix(nc, nh, geo));
    wp += mR*off;
    if(life > 0.93 && wi > 0.3) wp = vec3(0.0, -400.0, 0.0);                 // a spent spark is already black; it leaves unseen

    // ---- light on the body as a whole, so the ring reads as a solid thing: lit from above and in front, deep in shadow inside
    vec3 nTw = mR*nT, V = normalize(uCamPos - wp);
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

    vW = wp; vN = mR*n; vNt = nTw;
    vNd = vN + mR*(uc*corner.x*0.45*(1.0 - geo) + mix(vc*0.45, sh*1.6, geo)*corner.y)*0.42;      // a disc is slightly domed; it creases into two ground faces
    vInk = ink;
    vQ = vec4(corner, wi, 0.35 + 2.2*r2);
    vK = vec4(form, heat, life, kind);
    vB = vec3(warm, frost, pulse);
    gl_Position = projectionMatrix*viewMatrix*vec4(wp, 1.0);
  }`,Ov=od.replace("void main(){",`attribute float aI; uniform vec2 uExpCorner, uExpDim; uniform float uExpSel; varying vec4 vOut;
  void main(){`).replace("vec2 corner = position.xy;","vec2 corner = uExpCorner;").replace(/gl_Position = projectionMatrix\*viewMatrix\*vec4\(wp, 1\.0\);\s*\}\s*$/,`
    vOut = uExpSel < 0.5 ? vec4(wp, kind) : uExpSel < 1.5 ? vec4(wp, wi) : uExpSel < 2.5 ? vec4(wp, heat) : uExpSel < 3.5 ? vec4(ink, form)
      : uExpSel < 4.5 ? vec4(slab, spike, wire, life) : vec4(uRot*n, 0.35 + 2.2*r2);
    gl_Position = vec4((vec2(mod(aI, uExpDim.x), floor(aI/uExpDim.x)) + 0.5)/uExpDim*2.0 - 1.0, 0.0, 1.0); gl_PointSize = 1.0;
  }`),Bv=`
  ${$t}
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
  }`,zv=`
  ${$t}
  ${Xc}
  ${Yc}
  uniform mat3 uRot; uniform vec3 uOrigin; uniform float uScale, uSqueeze, uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec3 vN; varying float vWv;
  void main(){
    float th = atan(position.y, position.x);
    float a = th - uSpin;
    float rr = ${Ln.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
    float thick = 0.66 + 0.34*sin(a - 1.9) + 0.2*sin(2.0*a + 0.6);
    vec3 cl = vec3(cos(th), sin(th), 0.0)*rr;
    float zc = zoneAt(projectionMatrix*viewMatrix*vec4(uOrigin + uRot*(wring(cl, 0.0)*uScale), 1.0)); zc = mix(zc, strandAt(cl.x), uStrand);
    float w = clamp(smoothstep(-0.3, 0.2, zc)*uWorld.y + uWorld.z, 0.0, 1.0);
    float low = smoothstep(0.1, -0.85, sin(th));
    vec3 p = cl + normal*(0.004 + 0.2*clamp(thick, 0.3, 1.2))*w*(1.0 - 0.4*uTurn.x - 0.38*uRest)*(1.0 + 0.2*low)*(1.0 + 0.25*uWorld2.y + 0.18*uAnswer.x);
    p = wring(p, 0.0); float bg = wringA(p.y), bc = cos(bg), bs = sin(bg);
    p *= mix(1.0, 0.85, uSqueeze)*uScale*(1.0 - 0.5*smoothstep(0.0, 0.6, uWorld2.x));
    vW = uOrigin + uRot*p; vN = uRot*vec3(bc*normal.x + bs*normal.z, normal.y, bc*normal.z - bs*normal.x); vWv = w;
    gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
    if(w < 0.01) gl_Position = vec4(0.0, 0.0, -3.0, 1.0);
  }`,kv=`
  ${$t}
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
  }`,Hv=`
  ${$t}
  ${Xc}
  ${Yc}
  uniform mat3 uRot; uniform vec3 uOrigin; uniform float uScale, uSqueeze, uSpin;
  varying vec3 vW; varying vec2 vP; varying float vWv;
  void main(){
    vec3 p = vec3(position.xy, 0.0);
    float sc = mix(1.0, 0.85, uSqueeze)*uScale;
    vW = uOrigin + uRot*(wring(p, 0.0)*sc); vP = position.xy;
    gl_Position = projectionMatrix*viewMatrix*vec4(vW, 1.0);
    vWv = clamp(smoothstep(-0.45, 0.15, mix(zoneAt(gl_Position), strandAt(position.x), uStrand))*uWorld.y + uWorld.z, 0.0, 1.0);
  }`,Vv=`
  ${$t}
  uniform float uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec2 vP; varying float vWv;
  void main(){
    if(uSil > 0.5 || (uClip > 0.5 && vW.y < 0.0)) discard;
    float a = atan(vP.y, vP.x) - uSpin, r = length(vP);
    float rr = ${Ln.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
    float thick = clamp(0.66 + 0.34*sin(a - 1.9) + 0.2*sin(2.0*a + 0.6), 0.2, 1.2);
    float dr = (r - rr)/(${cl.toFixed(3)}*thick);
    float low = smoothstep(0.1, -0.85, vP.y/max(r, 1e-3));
    float body = exp(-dr*dr*1.3)*(dr < 0.0 ? exp(-dr*dr*1.6) : 1.0), heart = exp(-dr*dr*mix(14.0, 11.0, low));      // it does not fill the hole
    float mx = max(max(uPalA.r, uPalA.g), max(uPalA.b, 1e-3));
    vec3 D = pow(uPalA/mx, vec3(1.3));
    float kP = dot(uCoreCol, vec3(0.3333)), kM = clamp(dot(uCoreColM, vec3(0.3333))/1.25, 0.25, 1.6)*(1.0 + 0.5*uWorld2.y);
    vec3 cold = D*kP*(0.2*body + 0.1*heart);
    vec3 hot = (vec3(1.0, 0.16, 0.012)*(1.5 + 0.5*low)*body + mix(vec3(1.0, 0.3, 0.035), vec3(1.0, 0.93, 0.82), 0.4)*(3.0 + 1.2*low)*heart)*kM;
    vec3 col = mix(cold, hot*(1.0 + 1.1*uAnswer.x), vWv)*(1.0 - 0.6*smoothstep(0.0, 0.6, uWorld2.x));
    gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b))*2.0, 0.0, 1.0));
  }`,Gv=i=>i>=1e5?34e3:i>=5e4?22e3:Math.min(i,14e3);function ld(i,e,t=7,n=!1){let s=sd(t),r=new yn;r.name="core";let a=Gv(e),o=sd(t*977+131),c=new Float32Array(a*4),l=new Float32Array(a*4),d=new Float32Array(a*4),h=new Float32Array(a*4),u=new Float32Array(a*4),m=new Float32Array(a*4),v=Math.PI*2,_=Ln*.35,g=(O,G)=>{for(let X=O;X<G;X++){let $=s(),ie=$<.58?0:$<.93?1:2,Y=s(),se=Y<.62?.0095+s()*.005:Y<.955?.0145+s()*.0075:.03+s()*.012,te=0,D=0,me=0,le=0,ce=0,de=1,he=1,Oe=0,Ee=0,We=1;if(ie===0)for(let Re=0;Re<30;Re++){let He=s()*v,Te=s()*v,ht=Math.max(ad(He),cl*.5),Pe=Math.pow(s(),.42);s()<.15&&(Pe=1+Math.min(-Math.log(1-s()*.999)*.3,1.5)),Oe=ht*Pe;let Ve=rd(He),qe=Math.cos(Te),dt=Math.sin(Te);te=Math.cos(He)*(Ve+Oe*qe),D=Math.sin(He)*(Ve+Oe*qe),me=Oe*dt*.9,le=Math.cos(He)*qe,ce=Math.sin(He)*qe,de=dt,he=Math.min(Pe,1);let lt=ll(te*3.3+11,D*3.3+5,me*3.3+2),Tt=qi(te*9+2,D*9+7,me*9+4);if(lt>.43&&Tt>.25+.3*(Pe>.8?1:0)||Pe<.35)break}else if(ie===1){for(let Re=0;Re<60;Re++){Ee=Math.pow(s(),1.55);let He=.8+.25*Ee,Te=-.08+.1*Math.sin(Ee*3.1+.6);te=Te+(s()*2-1)*He,D=_+Ee*(qc+Ln-_);let ht=te*3.4+D*1.1+.8;me=.2*Math.sin(ht)+(s()-.5)*.1*(1+Ee);let Pe=-.2*3.4*Math.cos(ht),Ve=1/Math.hypot(Pe,.15,1);le=Pe*Ve,ce=.15*Ve,de=Ve;let qe=Math.abs(te-Te)/He,dt=ll(te*2.2+3,D*1.6+9,.5)-.3*qe*qe*qe,lt=te+.05*Math.sin(D*2.1+te*3),Tt=.6*qi(lt*5.5+1,.3,4.2)+.4*qi(lt*15+8,.7,1.1),W=Ee<.22?dt>.33:Tt>.4+.32*(Ee-.22)/.78+.15*qe,Ht=Ee>.3&&s()<.05;if((W||Ht)&&(Math.hypot(te,D)>Ln-.05||Re>50))break}Ee>.6&&(se*=.85),he=.95,Oe=0}else{let Re=s()*v,He=s()*v;Oe=Math.max(ad(Re),.1)*(1.25+2*s()*s());let ht=rd(Re),Pe=Math.cos(He)*.5+.45,Ve=Math.sqrt(Math.max(1-Pe*Pe,0))*(s()<.5?-1:1);te=Math.cos(Re)*(ht+Oe*Pe),D=Math.sin(Re)*(ht+Oe*Pe),me=Oe*Ve*.9,le=Math.cos(Re)*Pe,ce=Math.sin(Re)*Pe,de=Ve,he=1,se*=.85}c[X*4]=te,c[X*4+1]=D,c[X*4+2]=me,c[X*4+3]=se;let $e=(Y>=.955&&Y<.985?.016+(se-.03)*.4:se)*(ie===0?.9:.86);if(ie===1){let Re=0;for(let He=0;He<80;He++){let Te=o()*2-1;Re=Math.pow(o(),1.25),te=Te*(.98-.12*Re)-.03;let ht=Math.sqrt(Math.max(Ln*Ln-te*te*.62,.04))-.2+.22*(qi(te*2.4+5,.4,2.2)-.5);D=ht+Re*(Ln+qc-ht);let Pe=te*3.1+D*.9+.8;me=.17*Math.sin(Pe)+.08*Math.sin(te*7.3+1.2)+(o()-.5)*.08*(1+Re);let Ve=ll(te*1.15+3,D*.95+9,.5),qe=qi(te*6+2,D*6+4,1.5),dt=!1;for(let[pt,mt,Ue,Gt]of[[-.42,.16,.12,.2],[.2,-.1,.3,.16],[.62,.12,.05,.12]]){let Ye=pt+mt*Re+.05*Math.sin(Re*7+pt*9);Re>Ue&&Math.abs(te-Ye)<Gt*(Re-Ue)*(.7+.6*qe)&&(dt=!0)}let lt=Math.abs(Te),Tt=Math.pow(1-Re,1.9)*(1-.6*lt*lt*lt*lt),W=!dt&&Ve>.2+.5*Re*Re&&o()<.04+.96*Tt,Ht=o()<.035*(1-.5*Re);if((W||Ht)&&(Math.hypot(te,D)>Ln-.02||He>70))break}We=Re,Re>.6&&($e*=.9)}else We=he;l[X*4]=te,l[X*4+1]=D,l[X*4+2]=me,l[X*4+3]=$e,d[X*4]=le,d[X*4+1]=ce,d[X*4+2]=de,d[X*4+3]=We,h[X*4]=s(),h[X*4+1]=s(),h[X*4+2]=s(),h[X*4+3]=s(),u[X*4]=Math.min(Math.max(.5+(.7*qi(te*.95+4,D*.95+8,me*.95+1)+.3*qi(te*2.3+1,D*2.3+6,me*2.3+3)-.5)*2.3+(s()-.5)*.05,0),1),u[X*4+1]=s(),u[X*4+2]=ie,u[X*4+3]=s(),m[X*4]=Oe,m[X*4+1]=Ee,m[X*4+2]=ll(te*1.1+20,D*1.1+3,me*1.1+6)+(s()-.5)*.1,m[X*4+3]=s()}};n||g(0,a);let p=n?(async()=>{for(let O=0;O<a;){let G=performance.now();for(;O<a&&performance.now()-G<12;)g(O,Math.min(O+100,a)),O+=100;O<a&&await new Promise(X=>setTimeout(X,0))}})():Promise.resolve(),x=new Yn;x.setAttribute("position",new Ct(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),x.setIndex([0,1,2,2,1,3]),x.setAttribute("aP",new tn(l,4)),x.setAttribute("aT",new tn(d,4)),x.setAttribute("aR",new tn(h,4)),x.setAttribute("aC",new tn(u,4)),x.setAttribute("aH",new tn(c,4)),x.setAttribute("aE",new tn(m,4)),x.instanceCount=a;let S={...i,uRot:{value:new ot},uOrigin:{value:ol.clone()},uSpin:{value:0},uAnswer:{value:new it(0,0,9,0)},uZone:{value:.26},uImp:{value:[0,1,2,3,4,5].map(()=>new it(0,3.6,0,0))},uImpV:{value:[0,1,2,3,4,5].map(()=>new U)},uImpT:{value:[0,1,2,3,4,5].map(()=>new Qe(-1,0))},uViewDir:{value:new U(0,0,-1)},uTurn:{value:new it(0,0,1.9,2.1)},uRest:{value:0},uStrand:{value:0},uSide:{value:0},uSizeK:{value:1},uScale:{value:1},uSqueeze:{value:0},uOpen:{value:0},tEnv:{value:null}},T=new It({uniforms:S,side:hn,vertexShader:od,fragmentShader:Bv,alphaToCoverage:!0}),R=new It({uniforms:S,vertexShader:zv,fragmentShader:kv}),y=new Pt(x,T);y.frustumCulled=!1;let f=new Lr(Ln,1,10,120);{let O=f.attributes.position,G=f.attributes.normal;for(let X=0;X<O.count;X++)O.setXYZ(X,O.getX(X)-G.getX(X),O.getY(X)-G.getY(X),O.getZ(X)-G.getZ(X))}let b=new Pt(f,R);b.frustumCulled=!1;let E=new It({uniforms:S,vertexShader:Hv,fragmentShader:Vv,transparent:!0,depthWrite:!1,blending:as,blendEquation:Vi,blendSrc:fi,blendDst:fi,side:hn}),A=new Ir(.3,1.45,96,6),z=new Pt(A,E);z.frustumCulled=!1,z.renderOrder=2,r.add(y,b,z);let L=new Et,N=new ei,k={cold:new U(.3,.5,1),coldK:1,hot:new U(1,.5,.2),hotK:1,pos:ol.clone(),radius:Ln},H=()=>{let O=S.uPalA.value,G=Math.max(O.x,O.y,O.z,.001),X=S.uCoreCol.value,$=S.uCoreColM.value,ie=S.uHotColM.value;k.cold.set(Math.pow(O.x/G,1.3),Math.pow(O.y/G,1.3),Math.pow(O.z/G,1.3)),k.coldK=(X.x+X.y+X.z)/3,k.hot.set(1+.16*(ie.x-1),.36+.16*(ie.y-.36),.05+.16*(ie.z-.05)),k.hot.set(k.hot.x*.7+.3,k.hot.y*.7+.28,k.hot.z*.7+.25),k.hotK=Math.min(Math.max(($.x+$.y+$.z)/3/1.25,.25),1.6)*(1+.5*S.uWorld2.value.y),k.pos.copy(S.uOrigin.value),k.radius=Ln*S.uScale.value};return{group:r,shards:y,body:b,glow:z,uniforms:S,maxCount:a,light:k,ready:p,ring:{radius:Ln,tube:cl,curtain:qc},setCount(O){x.instanceCount=Math.max(Math.min(1e3,a),Math.min(a,Math.floor(O)))},getCount(){return x.instanceCount},setZone(O){S.uZone.value=O},setTouch(O,G,X=1){S.uImpT.value[O].set(G,X)},pose(O,G,X=0){S.uSpin.value=G;{let $=0,ie=0,Y=9,se=S.uOrigin.value.x;for(let te=0;te<6;te++){let D=S.uImpT.value[te].x,me=S.uImpT.value[te].y;if(!(D<0||D>3||me<=0))if(S.uImp.value[te].x<se){let le=Math.min(Math.max((D-.1)/.28,0),1),ce=le*le*(3-2*le)*Math.exp(-Math.max(D-.38,0)*2.6);$=Math.max($,ce*me)}else D<Y&&D<1.2&&(Y=D,ie=me)}S.uAnswer.value.set(Math.min($,1),Math.min(ie,1),Y,0)}{let $=1-.85*X;N.set(-.1+.04*$*Math.sin(O*.21),.3*$*Math.sin(O*.13+.6),.03*$*Math.sin(O*.17+1))}L.makeRotationFromEuler(N),S.uRot.value.setFromMatrix4(L),H()},exportState(O,G){let $=Math.ceil(a/256),ie=new Float32Array(a);for(let he=0;he<a;he++)ie[he]=he;let Y=new un(256,$,{type:kn,format:pn,depthBuffer:!1,minFilter:Ft,magFilter:Ft}),se=new Yn;se.setAttribute("position",new Ct(new Float32Array(3),3));for(let he of["aP","aT","aR","aC","aH","aE"])se.setAttribute(he,x.getAttribute(he));se.setAttribute("aI",new tn(ie,1)),se.instanceCount=a;let te={...S,uExpCorner:{value:new Qe},uExpSel:{value:0},uExpDim:{value:new Qe(256,$)}},D=new It({uniforms:te,vertexShader:Ov,fragmentShader:"varying vec4 vOut; void main(){ gl_FragColor = vOut; }",blending:Hi,depthTest:!1,depthWrite:!1}),me=new Ms(se,D);me.frustumCulled=!1;let le=new xs;le.add(me);let ce=O.getRenderTarget(),de=[];for(let[he,Oe,Ee]of[[0,0,0],[1,1,0],[2,0,1],[3,0,0],[4,0,0],[5,0,0]]){te.uExpSel.value=he,te.uExpCorner.value.set(Oe,Ee),O.setRenderTarget(Y),O.setClearColor(0,0),O.clear(),O.render(le,G);let We=new Float32Array(256*$*4);O.readRenderTargetPixels(Y,0,0,256,$,We),de.push(We)}return O.setRenderTarget(ce),Y.dispose(),se.dispose(),D.dispose(),{count:a,width:256,height:$,passes:de,rot:S.uRot.value.elements.slice(),origin:S.uOrigin.value.toArray(),scale:S.uScale.value,spin:S.uSpin.value,time:S.uTime.value,zone:S.uZone.value,seam:S.uWorld.value.x}},dispose(){x.dispose(),f.dispose(),A.dispose(),T.dispose(),R.dispose(),E.dispose()}}}function cd(i,e,t){let n=new un(e,t,{type:vn,format:pn,depthBuffer:!0,stencilBuffer:!1,minFilter:qt,magFilter:qt,generateMipmaps:!1});n.texture.colorSpace=mn;let s=new gn,r={...i,uRefl:{value:n.texture},uReflVP:{value:new Et},uWaves:{value:1},uSqueeze:{value:.5}},a=new zi(280,170,1,1);a.rotateX(-Math.PI/2),a.translate(22,0,-5);let o=new It({uniforms:r,side:hn,vertexShader:`
      varying vec3 vW;
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      ${$t}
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
      }`}),c=new Pt(a,o);c.name="water",c.frustumCulled=!1,c.renderOrder=5;let l=new U;return{mesh:c,target:n,uniforms:r,setSize(d,h){n.setSize(Math.max(2,Math.floor(d)),Math.max(2,Math.floor(h)))},render(d,h,u,m){s.fov=Math.min(u.fov*2.3,96),s.aspect=u.aspect,s.near=u.near,s.far=u.far,s.updateProjectionMatrix(),s.position.set(u.position.x,-u.position.y,u.position.z),l.set(m.x,-m.y,m.z),s.up.set(0,1,0),s.lookAt(l),s.updateMatrixWorld(!0),r.uReflVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let v=i.uCamPos.value,_=v.y;c.visible=!1,i.uClip.value=1,v.y=-_;{let y=i.uCorePos.value,f=s.projectionMatrix.elements,b=u.projectionMatrix.elements;l.copy(y).project(s);let E=l.x,A=l.y;l.set(y.x,y.y+1.5,y.z).project(s),i.uReflCore.value.set(E*.5+.5,A*.5+.5,f[0]/b[0],Math.abs(l.y-A)*.5),l.copy(y).project(u),i.uCoreScr.value.set(l.x*.5+.5,l.y*.5+.5)}let g=i.uWorld.value.x,p=i.uRes.value.x,x=i.uRes.value.y,S=u.projectionMatrix.elements,R=((1.22-1.44*g)*2-1+S[8])/S[0]*s.projectionMatrix.elements[0];i.uWorld.value.x=(1.22-(R*.5+.5))/1.44,i.uRes.value.set(n.width,n.height),d.setRenderTarget(n),d.clear(),d.render(h,s),i.uWorld.value.x=g,i.uRes.value.set(p,x),v.y=_,i.uClip.value=0,c.visible=!0},dispose(){n.dispose(),a.dispose(),o.dispose()}}}function ud(i,e){let t=99173,n=()=>(t=t*1664525+1013904223>>>0,t/4294967296),s=new Float32Array(e*4);for(let l=0;l<e;l++)s[l*4]=n(),s[l*4+1]=n(),s[l*4+2]=n(),s[l*4+3]=n();let r=new Yn;r.setAttribute("position",new Ct(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("aR",new tn(s,4)),r.instanceCount=e;let a={...i,uFocus:{value:13},uAperture:{value:60},uViewH:{value:900},uTanHalf:{value:.2867},uBox0:{value:new U(-8,.1,-7)},uBox1:{value:new U(18,9,20)}},o=new It({uniforms:a,transparent:!0,depthWrite:!1,depthTest:!0,blending:Bn,vertexShader:`
      ${$t}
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
      }`}),c=new Pt(r,o);return c.frustumCulled=!1,c.renderOrder=10,c.name="dust",{mesh:c,uniforms:a,dispose(){r.dispose(),o.dispose()}}}var Wv="varying vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",hd=zr;function Zc(i,e,t,n=!1,s=0){let r=new un(Math.max(2,i|0),Math.max(2,e|0),{type:t,format:t===hd?kr:pn,depthBuffer:n,stencilBuffer:!1,samples:s,minFilter:qt,magFilter:qt,generateMipmaps:!1});return r.texture.colorSpace=mn,r}function dd(i,e,t){let n=new sn;n.setAttribute("position",new Ct(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let s=new Pt(n,null);s.frustumCulled=!1;let r=new ki,a=!t.hiDpr||!i.extensions.has("EXT_color_buffer_float")||new URLSearchParams(location.search).has("hf")?vn:hd,o=t.bloomLevels||5,c=2,l=2,d=Zc(2,2,a,!0,t.samples||0);d.depthTexture=new di(2,2,Zn),d.depthTexture.minFilter=d.depthTexture.magFilter=Ft;let h=Zc(2,2,En),u=[];for(let f=0;f<o;f++)u.push(Zc(2,2,a));let m=(f,b,E={})=>new It({vertexShader:Wv,fragmentShader:f,uniforms:b,depthTest:!1,depthWrite:!1,...E}),v=m(`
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
    }`,{tScene:{value:d.texture},uTexel:{value:new Qe},uThresh:{value:1.7}}),_=m(`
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
    }`,{tSrc:{value:null},uTexel:{value:new Qe}}),g=m(`
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGain;
    void main(){
      vec2 t = uTexel;
      vec3 o = texture2D(tSrc, vUv).rgb*4.0;
      o += (texture2D(tSrc, vUv+vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv-vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv+vec2(0.0,t.y)).rgb + texture2D(tSrc, vUv-vec2(0.0,t.y)).rgb)*2.0;
      o += texture2D(tSrc, vUv+t).rgb + texture2D(tSrc, vUv-t).rgb + texture2D(tSrc, vUv+vec2(t.x,-t.y)).rgb + texture2D(tSrc, vUv+vec2(-t.x,t.y)).rgb;
      gl_FragColor = vec4(o/16.0*uGain, 1.0);
    }`,{tSrc:{value:null},uTexel:{value:new Qe},uGain:{value:1}},{blending:Bn,transparent:!0}),p=40,x=new Qs(new Uint8Array(p*p*p*4),p,p,p);x.format=pn,x.minFilter=x.magFilter=qt,x.unpackAlignment=1,x.needsUpdate=!0;let S=new Promise((f,b)=>{let E=new Image;E.onload=()=>{let A=document.createElement("canvas");A.width=p,A.height=p*p;let z=A.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});z.drawImage(E,0,0),x.image.data.set(z.getImageData(0,0,p,p*p).data),x.needsUpdate=!0,f()},E.onerror=()=>b(new Error("agx.webp")),E.src="./agx.webp"}),T=m(`
    ${$t}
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
    }`,{tScene:{value:d.texture},tBloom:{value:u[0].texture},tCube:{value:x},uAnswer:{value:new Qe},uAnswerT:{value:new Qe(9,9)},uHeat:{value:new it(.5,.5,0,0)},uBloomAt:{value:new it(.5,.5,0,0)},uWords:{value:Array.from({length:6},()=>new it)},uAspect:{value:1.6},tDepth:{value:d.depthTexture},uLensAt:{value:new it(.5,.5,.3,12.9)},uTexel:{value:new Qe(1/2160,1/1350)},...e,uBloom:{value:Number(new URLSearchParams(location.search).get("pbloom")??.06)},uExposure:{value:1}}),R=m(`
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
    }`,{tSrc:{value:h.texture},uTexel:{value:new Qe},uGrain:{value:.012},uSeed:{value:0},uFxaa:{value:1}}),y=(f,b)=>{s.material=f,i.setRenderTarget(b),i.render(s,r)};return{async warm(){for(let[f,b]of[[T,h],[v,u[0]],[_,u[1]],[g,u[0]],[R,null]]){let E=new Pt(n,f),A=i.getRenderTarget();i.setRenderTarget(b);let z=i.compileAsync(E,r);i.setRenderTarget(A),await z}},ready:S,sceneTarget:d,comp:T.uniforms,final:R.uniforms,bright:v.uniforms,get width(){return c},get height(){return l},setSize(f,b){c=f|0,l=b|0,d.setSize(c,l),h.setSize(c,l);let E=c>>1,A=l>>1;for(let z=0;z<o;z++)u[z].setSize(Math.max(2,E),Math.max(2,A)),E>>=1,A>>=1;v.uniforms.uTexel.value.set(1/c,1/l),R.uniforms.uTexel.value.set(1/c,1/l),T.uniforms.uTexel.value.set(1/c,1/l),T.uniforms.uAspect.value=c/l},render(f,b){y(v,u[0]);for(let E=1;E<o;E++)_.uniforms.tSrc.value=u[E-1].texture,_.uniforms.uTexel.value.set(1/u[E-1].width,1/u[E-1].height),y(_,u[E]);for(let E=o-1;E>0;E--)g.uniforms.tSrc.value=u[E].texture,g.uniforms.uTexel.value.set(1/u[E].width,1/u[E].height),g.uniforms.uGain.value=1,y(g,u[E-1]);y(T,h),R.uniforms.uSeed.value=b%1024/1024*7+.37,y(R,null)},dispose(){[d,h,...u].forEach(f=>f.dispose()),n.dispose()}}}var fd=1,qv=3.6;function pd(i=.25){let e={t:0,flow:0,rate:fd,base:fd,shed:.1,bulge:0,lastFlick:-10,glow:1,imp:[0,1,2,3,4,5].map(()=>({pos:new U(0,3.6,0),vel:new U,t0:-100,amp:0})),impNext:0,impLastT:-10,impLast:new U(99,99,99)};return e.step=t=>{e.t+=t;let n=e.base*(1+.12*Math.sin(e.t*.37));e.rate+=(n-e.rate)*t/(e.rate>n?2.4:1.2),e.flow+=e.rate*t*4.6;let s=Math.min(Math.max((e.rate-e.base-.2)/2,0),1),r=.1+.5*s;e.shed+=(r-e.shed)*t*(r>e.shed?4:.7),e.bulge+=(s-e.bulge)*t*5,e.glow=1+.3*s},e.impStrength=t=>{let n=e.imp[t],s=e.t-n.t0,r=s/(e.heal||1);if(s<0||r>5)return 0;let a=r<2.5?.7*(1-Math.pow(1-r/2.5,2)):.7+.3*((r-2.5)/2.5);return n.amp*Math.min(s/.15,1)*(1-a)},e.pointer=(t,n,s,r=!0,a=1)=>{let o=n.length();if(!r)return!1;if(e.t-e.impLastT>.07&&(t.distanceTo(e.impLast)>.22||e.t-e.impLastT>.3)&&o>.15){let c=e.imp[e.impNext];e.impNext=(e.impNext+1)%e.imp.length,c.pos.copy(t),c.vel.copy(n).multiplyScalar(1/Math.max(o,.001)).multiplyScalar(Math.min(o*.09,.9)),c.t0=e.t,c.amp=Math.min(.35+o*.07,1.25)*(s?1.4:1)*a,e.impLastT=e.t,e.impLast.copy(t)}return o>8.5&&e.t-e.lastFlick>.35?(e.flick(o),!0):!1},e.flick=t=>{e.rate=Math.min(Math.max(e.rate,e.base)+Math.min(Math.max(t*.07,.7),1.7),qv),e.lastFlick=e.t},e}function ul(i,e,t,n){i=(i%360+360)%360;let s=(1-Math.abs(2*t-1))*e,r=s*(1-Math.abs(i/60%2-1)),a=t-s/2,o=i<60?s:i<120?r:i<240?0:i<300?r:s,c=i<60?r:i<180?s:i<240?r:0,l=i<120?0:i<180?r:i<300?s:r;return n[0]=Math.pow(o+a,2.2),n[1]=Math.pow(c+a,2.2),n[2]=Math.pow(l+a,2.2),n}var pl={open:{cold:[[218,.9,.6,200,1,6.5],[208,.85,.63,262,1,6],[222,.6,.5,210,.5,4],[213,.95,.61,38,1,7],[226,.8,.6,200,.92,5.5]],hot:[[20,1,.56,214,1,6],[30,.8,.66,12,1,5],[14,1,.55,40,1,6.6],[16,.9,.42,30,.45,4],[24,1,.57,356,1,6]]},forge:{cold:[[216,.9,.6,205,.95,7],[210,.85,.62,226,.9,7]],hot:[[18,1,.56,210,1,6.4],[32,.75,.68,14,1,4.8],[12,1,.54,34,1,6.6],[16,.9,.42,28,.5,4],[24,1,.57,4,1,6]]},embers:{cold:[[218,.8,.56,205,.85,7],[212,.8,.58,226,.8,7]],hot:[[28,1,.55,8,.86,6.6],[18,1,.5,36,.62,5.2],[33,.95,.59,14,.92,6],[12,.95,.42,30,.45,4.4]]},turn:{cold:[[214,.92,.61,200,1,8],[222,.9,.6,206,1,8]],hot:[[20,1,.56,36,1,8],[13,1,.55,30,1,8]]},night:{cold:[[220,.85,.6,205,1,8],[208,.8,.64,226,1,8],[218,.5,.5,210,.5,4.6],[214,.92,.61,262,.95,7.4],[202,.85,.62,222,1,7.6]],hot:[[24,1,.55,8,.9,8],[16,1,.53,34,.85,8]]},low:{cold:[[216,.85,.6,205,.5,8],[210,.8,.62,226,.46,8]],hot:[[22,1,.55,8,.52,8],[15,1,.53,32,.48,8]]},calm:{cold:[[216,.85,.6,205,.78,8],[210,.8,.62,226,.74,8],[220,.6,.5,210,.48,5]],hot:[[22,1,.55,8,.78,8],[15,1,.53,32,.74,8],[20,.95,.43,30,.46,5]]}},MM=Object.keys(pl),jc="open",_d=(i,e,t)=>({key:i,soft:e,cross:t,i:0,at:-99,from:null,now:null,name:"open"}),yd=_d("cold",!0,1.8),Md=_d("hot",!1,.18),fl=(i,e,t)=>{i.from=i.now?i.now.slice():null,i.i=e,i.at=t},Xv={bench:"embers",road:"embers",tide:"night",notes:"night",rest:"calm",contact:"calm",torqwars:"forge",top:"open"},wd=i=>{jc=pl[i]?i:Xv[i]||"open"},md=()=>({a:[0,0,0],b:[0,0,0],c:[0,0,0],hot:[0,0,0],k:1,h:0,s:1,state:0,lift:0}),$c={p:md(),m:md()},gd=(i,e,t)=>{let n=e-i;return n>180&&(n-=360),n<-180&&(n+=360),i+n*t};function vd(i,e,t,n){e<i.at-1&&(i.at=e,i.from=null,i.now=null),i.name!==jc&&e-i.at>(i.soft?.5:.52)&&(i.soft||jr(e))&&(i.name=jc,fl(i,0,e));let s=pl[i.name][i.key];i.at<-50&&fl(i,0,e),e-i.at>s[i.i%s.length][5]&&(i.soft||jr(e))&&fl(i,(i.i+1)%s.length,e);let r=s[i.i%s.length],a=Math.min((e-i.at)/i.cross,1),o=i.from?i.soft?a*a*(3-2*a):1-Math.pow(1-a,3):1,c=i.from||r,l=[gd(c[0],r[0],o),c[1]+(r[1]-c[1])*o,c[2]+(r[2]-c[2])*o,gd(c[3],r[3],o),c[4]+(r[4]-c[4])*o];i.now=l;let d=l[0]+(i.soft?n*14:-n*8);return ul(d,l[1],l[2],t.a),ul(l[3],i.soft?.92:1,i.soft?.56:.54,t.b),ul(d,i.soft?l[1]*.92:l[1]*.35,i.soft?Math.min(l[2]+.12,.76):Math.min(l[2]+.2,.94),t.c),ul(i.soft?24:l[0],i.soft?.9:1,i.soft?.6:.58,t.hot),t.k=l[4],t.h=d,t.s=l[1],t.state=i.i,t.lift=0,t}var xd=.52,hl=-9;function jr(i,e){return i<hl&&(hl=i-xd),!e&&i-hl<xd?!1:(hl=i,!0)}function Sd(i,e=0){return vd(yd,i,$c.p,e),vd(Md,i,$c.m,e),$c}var Kc=-9;function bd(i,e){if(e-Kc<.7&&e>=Kc)return;Kc=e;let t=i==="metal"?Md:yd;e-t.at<1.2||!t.soft&&!jr(e)||fl(t,(t.i+1)%pl[t.name][t.key].length,e)}var Jc=-1,Ai=i=>`rgb(${Math.round(Math.pow(Math.min(Math.max(i[0],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[1],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[2],0),1),1/2.2)*255)})`,dl=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t];function Ed(i,e,t){if(t-Jc<.15&&t>=Jc)return null;Jc=t;let n=document.documentElement.style,s={p1:Ai(i.p.a),p2:Ai(i.p.b),p3:Ai(i.p.c),m1:Ai(i.m.a),m2:Ai(i.m.b),m3:Ai(i.m.c),c1:Ai(dl(i.p.a,i.m.a,e)),c2:Ai(dl(i.p.b,i.m.b,e)),c3:Ai(dl(i.p.c,i.m.c,e)),hot:Ai(dl(i.p.hot,i.m.hot,e))};for(let r in s)n.setProperty("--"+r,s[r]);return n.setProperty("--w",e.toFixed(3)),s}var ml="bg.music";var gl=["piano","metal"],Xi=(i,e=0,t=1)=>Math.min(t,Math.max(e,+i||0));function Td(i={}){let e={piano:i.piano||"",metal:i.metal||""},t=i.target??-20,n=i.map||null,s={piano:i.lufs?.piano??n?.piano.lufs??-20,metal:i.lufs?.metal??n?.metal.lufs??-10},r=i.metalTrim??-1.5,a=i.offset||0,o=i.veil??!!n,c=i.follow??.7,l=i.storage===null?null:i.storage||He(),d=new Set,h={piano:!1,metal:!1},u={state:"checking",world:Xi(i.world??0),off:!1,auto:!1},m=Xi(i.volume??.3,0,.3),v=!1,_=0,g=!1,p=!1,x=!1,S=!1,T={},R,y,f,b,E,A={},z=0,L=0,N=null,k=0,H=u.world,O=!1,G=0,X=0,$=0,ie=!1,Y=0,se="piano",te=Te();u.off=!!te?.off,te&&Date.now()-te.at<6*36e5&&Number.isFinite(te.t)&&(N=te.t);let D=n?n.p.length-1:0,me=n?n.metal.end-n.metal.start:0,le=n?n.piano.end-n.piano.start:0;function ce(B){if(!n)return B-a;let j=(B-n.metal.start)/n.beat,P=Math.floor(j/D),C=j-P*D,J=Math.min(D-1,Math.floor(C));return n.p[J]+(n.p[J+1]-n.p[J])*(C-J)+P*le}function de(B){if(!n)return B+a;let j=Math.floor((B-n.p[0])/le),P=B-j*le,C=0,J=D;for(;J-C>1;){let Z=C+J>>1;n.p[Z]<=P?C=Z:J=Z}return n.metal.start+(C+(P-n.p[C])/(n.p[C+1]-n.p[C]))*n.beat+j*me}function he(B){if(!n)return 1;let j=(B-n.metal.start)/n.beat,P=(Math.floor(j)%D+D)%D;return(n.p[P+1]-n.p[P])/n.beat}let Oe=()=>{let B=Re();d.forEach(j=>{try{j(B)}catch{}})},Ee=B=>{u.state!==B&&(u.state=B,navigator.mediaSession&&(navigator.mediaSession.playbackState=B==="on"?"playing":B==="paused"?"paused":"none"),Oe())},We=B=>A[B].els[A[B].act].currentTime;function $e(){return g?A.metal&&(se==="metal"||!A.piano)?We("metal"):de(We("piano")):N??(n?n.metal.start:0)}function Re(){let B=$e(),j=n?((B-n.metal.start)/n.beat%D+D)%D:0;return{state:u.state,off:u.off,auto:u.auto,world:u.world,time:B,bar:n?Math.floor(j/12)+1:0,lead:k,has:{...h}}}function He(){try{let B=window.localStorage;return B.getItem(ml),B}catch{return null}}function Te(){try{return JSON.parse(l.getItem(ml))}catch{return null}}function ht(B){$=performance.now();let j=u.off;u.off=B??Te()?.off??u.off;try{l.setItem(ml,JSON.stringify({off:u.off,t:+$e().toFixed(2),at:Date.now()}))}catch{}u.off!==j&&Oe()}let Pe=(async()=>{let B=gl.filter(j=>e[j]);return await Promise.all(B.map(async j=>{if(i.probe===!1){h[j]=!0;return}try{let P=await fetch(e[j],{method:"HEAD"});h[j]=P.ok||P.status===405}catch{h[j]=!1}})),Ee(h.piano||h.metal?"off":"none"),u.state!=="none"})(),Ve=()=>gl.filter(B=>A[B]),qe=()=>!!(A.piano&&A.metal),dt=B=>({piano:qe()?Math.cos(B*Math.PI/2):1,metal:qe()?Math.sin(B*Math.PI/2):1}),lt=B=>!o||!qe()||B>=.97?2e4:200*100**B;function Tt(){R||(R=new(window.AudioContext||window.webkitAudioContext))}function W(){Tt(),y=R.createGain(),y.gain.value=0,f=R.createGain();let B=R.createWaveShaper(),j=4097,P=.45,C=.7,J=new Float32Array(j);for(let Q=0;Q<j;Q++){let Me=Q/(j-1)*2-1,_e=Math.abs(Me);J[Q]=Math.sign(Me)*(_e<=P?_e:P+(C-P)*Math.tanh((_e-P)/(C-P)))}B.curve=J,B.oversample="4x",f.connect(B).connect(y),(i._tap&&i._tap(y,R)||y).connect(R.destination);let K=u.world>.5&&h.metal||!h.piano?"metal":"piano";for(let Q of gl){if(!h[Q])continue;let Me={name:Q,els:[],eg:[],act:0,armed:0,start:n?n[Q].start:0,end:n?n[Q].end:0,pads:!!(n&&n.post>0)};Me.trim=R.createGain(),Me.base=Math.min(4,10**((t-s[Q]+(Q==="metal"?r:0))/20)),Me.trim.gain.value=Me.base,Me.wg=R.createGain();for(let _e=0;_e<(Me.pads?2:1);_e++){let be=new Audio;new URL(e[Q],location.href).origin!==location.origin&&(be.crossOrigin="anonymous"),be.preload=_e?"none":"auto",Q===K&&(be.src=e[Q]);let Le=R.createGain();Le.gain.value=_e?0:1,R.createMediaElementSource(be).connect(Le).connect(Me.trim),be.addEventListener("error",()=>{A[Q]!==Me&&T[Q]!==Me||(Me===A[Q]&&be===Me.els[Me.act]&&(Me.tries=(Me.tries||0)+1)<=3?setTimeout(()=>Ue(Me,be),700*Me.tries):mt(Q))}),be.addEventListener("ended",()=>Gt(Me,be)),Me.els.push(be),Me.eg.push(Le)}if(Q==="metal"?(b=R.createBiquadFilter(),b.type="lowpass",b.Q.value=.5,Me.trim.connect(b).connect(Me.wg)):Me.trim.connect(Me.wg),Me.wg.connect(f),Q!==K){Me.wg.gain.value=0,T[Q]=Me;continue}E=R.createAnalyser(),E.fftSize=2048,Me.trim.connect(E),A[Q]=Me}let ye=dt(u.world);for(let Q of Ve())A[Q].wg.gain.value=ye[Q];b&&(b.frequency.value=lt(u.world));let Ae=navigator.mediaSession;if(Ae)try{Ae.setActionHandler("play",()=>ee()),Ae.setActionHandler("pause",()=>ne()),Ht()}catch{}}function Ht(){let B=navigator.mediaSession,j=i.meta?.[u.world>=.5?"metal":"piano"];B&&window.MediaMetadata&&(B.metadata=new MediaMetadata({title:j?.title||document.title,artist:j?.artist||""}))}function pt(){for(let B of gl){let j=T[B];if(!j||j.els[0].src)continue;let P=j.els[0];P.addEventListener("canplay",()=>{if(T[B]!==j)return;if(delete T[B],g){let J=B==="metal"?$e():ce($e());J>=0&&(P.currentTime=J)}if(A[B]=j,u.state==="on"){P.play().catch(()=>{});let J=j.els[1];j.pads&&J.play().then(()=>{j.els[j.act]!==J&&!j.armed&&J.pause()},()=>{})}let C=dt(u.world);for(let J of Ve())A[J].wg.gain.setTargetAtTime(C[J],R.currentTime,.4);b&&b.frequency.setTargetAtTime(lt(u.world),R.currentTime,.4),Oe()},{once:!0});for(let C of j.els)C.src=e[B];P.load()}}function mt(B){if(h[B]=!1,delete T[B],A[B])for(let P of A[B].els)try{P.pause()}catch{}if(delete A[B],!A.piano&&!A.metal){z++,clearInterval(L),R&&R.suspend(),Ee("none");return}let j=dt(u.world);for(let P of Ve())A[P].wg.gain.setTargetAtTime(j[P],R.currentTime,.05);b&&b.frequency.setTargetAtTime(lt(u.world),R.currentTime,.05),Oe()}function Ue(B,j){if(A[B.name]!==B)return;let P=j.currentTime||B.at||0,C=u.state;B.at=P,C==="on"&&ne("line"),j.load(),P&&(j.currentTime=P),(C==="on"||v)&&ee("auto")}function Gt(B,j){if(!(u.state!=="on"||j!==B.els[B.act])){if(ie){j.currentTime=0,j.play().catch(()=>{});return}if(B.pads){j.currentTime=B.start,j.play().catch(()=>{});return}if(!(B.name!==se&&qe()))for(let P of Ve()){let C=A[P].els[0];C.currentTime=P==="metal"&&A.piano?Math.max(0,a):0,C.play().catch(()=>{})}}}function Ye(B,j,P){let C=new Float32Array(E.fftSize),J=performance.now(),Z=()=>{if(B!==z||performance.now()-J>4e3)return;E.getFloatTimeDomainData(C);let K=0;for(;K<C.length&&Math.abs(C[K])<1e-5;)K++;if(K===C.length){requestAnimationFrame(Z);return}let ye=(j.currentTime-P)/(j.playbackRate||1)-(C.length-K)/R.sampleRate;K>0&&ye>-.05&&ye<.8&&(k=Math.max(0,ye))};Z()}let ke=(B,j)=>{j=Xi(j,.5,2),(j===1?B.playbackRate!==1:Math.abs(B.playbackRate-j)>.0015)&&(B.playbackRate=j)};function I(){if(u.state!=="on")return;let B=performance.now(),j=Math.min(.3,(B-(G||B))/1e3);if(G=B,B-$>2e3&&ht(),ie)return;if(O){let Me=u.world-H,_e=j/2.5;H=Math.abs(Me)<=_e?u.world:H+Math.sign(Me)*_e,H===u.world&&(O=!1)}else Y||(H=u.world);let P=Xi((H-.15)/.7),C=P*P*(3-2*P);qe()?se=se==="piano"?H>.55?"metal":"piano":H<.45?"piano":"metal":se=A.piano?"piano":"metal";let J=A[se],Z=qe()?A[se==="piano"?"metal":"piano"]:null,K=J.els[J.act];if(R.state!=="running"||K.paused&&!K.ended){X=X||B,B-X>700&&(X=0,ne("outside"));return}if(X=0,K.paused||K.seeking)return;let ye=$e(),Ae=he(ye),Q={piano:C===0?1:Ae**C,metal:C===1?1:Ae**(C-1)};if(ke(K,Q[se]),Z){let Me=Z.els[Z.act];if(!Me.seeking&&Me.readyState>=3){let _e=se==="metal"?ce(K.currentTime):de(K.currentTime),be=Z.end-Z.start,Le=Me.currentTime-_e;be>0&&(Le-=Math.round(Le/be)*be);let bt=Z.wg.gain.value>.06;if(Me.paused&&Me.play().catch(()=>{}),Math.abs(Le)>(bt?.4:.15)){let yt=Me.currentTime-Le+.03;if(be>0){for(;yt>=Z.end+(n?n.post:0)-.4;)yt-=be;for(;yt<Z.start-(n?n.pre:0);)yt+=be}yt>=0&&yt<(Me.duration||1e9)&&(Me.currentTime=yt),Z.armed=0,ke(Me,Q[Z.name])}else ke(Me,Q[Z.name]*(1-Xi(Le*1.3,-.12,.12)))}}if(n&&n.d&&A.metal&&c){let Me=(((ye-n.metal.start)/n.beat/12-.5)%n.bars+n.bars)%n.bars,_e=Math.floor(Me),be=Me-_e,Le=Xi(c*(n.d[_e]*(1-be)+n.d[(_e+1)%n.bars]*be),-5,4);A.metal.trim.gain.setTargetAtTime(A.metal.base*10**(Le/20),R.currentTime,.5)}for(let Me of Ve())A[Me].pads&&M(A[Me])}function M(B){let j=B.els[B.act],P=B.els[1-B.act],C=B.end-B.start,J=j.currentTime;if(J<B.end-1)return;let Z=R.currentTime;if(!B.armed){P.playbackRate=j.playbackRate;try{P.currentTime=J-C+.02}catch{return}P.play().catch(()=>{}),B.armed=performance.now();return}if(P.seeking||P.paused)return;let K=P.currentTime-(J-C),ye=J>B.end+n.post-.45;if(ke(P,j.playbackRate*(1-Xi(K*1.5,-.12,.12))),!(ye||J>=B.end-.55&&performance.now()-B.armed>350&&Math.abs(K)<.012))return;let Ae=B.eg[B.act].gain,Q=B.eg[1-B.act].gain;Ae.setValueAtTime(1,Z),Ae.linearRampToValueAtTime(0,Z+.04),Q.setValueAtTime(0,Z),Q.linearRampToValueAtTime(1,Z+.04),ke(P,j.playbackRate),B.act=1-B.act,B.armed=0,setTimeout(()=>{B.els[B.act]!==j&&j.pause()},200)}function ee(B,j){let P=B==="auto";if(!P)ht(!1);else if((Te()?.off??u.off)||document.visibilityState==="hidden")return!1;if(u.state==="none"||u.state==="checking")return!1;if(u.state==="on")return!0;try{y||W()}catch{return Ee("none"),!1}if((!P||j)&&(v=!0),v||F())try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}let C=++z,J=!g;u.auto=P,u.state==="loading"?Oe():Ee("loading"),R.resume().catch(()=>{});for(let _e in T)for(let be of T[_e].els)be.src||be.load();y.gain.cancelScheduledValues(R.currentTime),y.gain.setValueAtTime(0,R.currentTime);let Z=Ve();if(J){let _e=N??(n?n.metal.start:0);n&&!(_e>=n.metal.start&&_e<n.metal.end)&&(_e=n.metal.start);for(let be of Z){let Le=be==="metal"?_e:ce(_e);if(Le>.01&&Math.abs(A[be].els[0].currentTime-Le)>.05)try{A[be].els[0].currentTime=Le}catch{}}}if(J){for(let _e of Z)if(A[_e].pads){let be=A[_e].els[1];be.play().then(()=>{(!A[_e]||A[_e].els[A[_e].act]!==be&&!A[_e].armed)&&be.pause()},()=>{})}}let K=Z.map(_e=>A[_e].els[A[_e].act]),ye=setTimeout(()=>{if(C!==z||u.state!=="loading"||R.state!=="running")return;let _e=Ve().filter(be=>A[be].els[A[be].act].readyState<3);_e.length!==Ve().length&&(_e.forEach(mt),u.state==="loading"&&Ae())},9e3),Ae=()=>{if(clearTimeout(ye),C!==z||!Ve().length)return;let _e=A.piano?.els[0],be=A.metal?.els[0];if(ie=!n&&!!(_e&&be)&&!(i.sync??Math.abs((_e.duration||0)-(be.duration||0))<3),ie)for(let Jt of Ve())A[Jt].els[0].loop=!0;else if(qe()){let Jt=A.metal.els[A.metal.act],Qt=de(We("piano"));Math.abs(Jt.currentTime-Qt)>.05&&Qt>=0&&(Jt.currentTime=Qt)}let Le=R.currentTime;y.gain.setValueAtTime(0,Le);let bt=(_-performance.now())/1e3,yt=bt>-2&&_?Math.min(1.6,Math.max(.5,bt)):1.6;y.gain.linearRampToValueAtTime(m*.35,Le+yt*.5),y.gain.linearRampToValueAtTime(m,Le+yt),g=!0,H=u.world,se=qe()?H>.5?"metal":"piano":Ve()[0],G=0,clearInterval(L),L=setInterval(I,80),Ee("on"),ht(),pt()},Q=K[0].currentTime,Me=()=>Promise.all(K.map(_e=>_e.play().then(()=>!0,be=>be&&be.name==="NotAllowedError"?"no":!1))).then(async _e=>{if(C!==z)return;let be=!_e.includes("no");if(be&&_e.includes(!1)){setTimeout(()=>{C===z&&u.state==="loading"&&Me()},250);return}let Le=performance.now();for(;be&&R.state!=="running";){if(await Promise.race([R.resume().catch(()=>{}),new Promise(bt=>setTimeout(bt,120))]),C!==z)return;!v&&performance.now()-Le>500&&(be=!1)}if(C===z){if(!be){clearTimeout(ye);for(let bt of K)bt.pause();v||R.suspend(),Ee("off");return}u.state==="loading"&&Ae()}});return Me(),Ye(C,K[0],Q),!0}function ne(B){if(B||(ht(!0),v=!1),u.state!=="on"&&u.state!=="loading")return;let j=++z;clearInterval(L),B!=="other"&&ht();let P=R.currentTime;y.gain.cancelScheduledValues(P),y.gain.setValueAtTime(y.gain.value,P),y.gain.linearRampToValueAtTime(0,P+.6),Ee("paused"),setTimeout(()=>{if(j===z){for(let C of Ve()){let J=A[C];for(let Z of J.els)Z.pause();J.armed=0,J.eg.forEach((Z,K)=>{Z.gain.cancelScheduledValues(0),Z.gain.value=K===J.act?1:0})}R.suspend()}},.6*1e3+30)}let ae=()=>u.state==="on"||u.state==="loading"&&!u.auto?(ne(),!1):ee(),Ne=()=>[f.gain,...Ve().map(B=>A[B].wg.gain),...b?[b.frequency]:[]];function Ie(){if(clearTimeout(Y),Y=0,!y)return;let B=R.currentTime;for(let j of Ne())j.cancelScheduledValues(B),j.setValueAtTime(j.value,B);f.gain.setTargetAtTime(1,B,.01)}function pe(B){if(u.world=Xi(B),O=!1,!y)return;Ie();let j=dt(u.world);for(let P of Ve())A[P].wg.gain.setTargetAtTime(j[P],R.currentTime,.05);b&&b.frequency.setTargetAtTime(lt(u.world),R.currentTime,.05)}function ve(B=0){if(u.state!=="on"||!Ve().length)return-1;if(n){let K=A.metal?A.metal.els[A.metal.act]:null,ye=$e()-k,Ae=K?K.playbackRate:1/he(ye),Q=(ye-n.metal.start)/n.beat;for(let Me of[1,.5]){let _e=Math.ceil(Q/Me-1e-6)*Me,be=(_e-Q)*n.beat/Ae*1e3;if(be<B&&(be+=Me*n.beat/Ae*1e3),be<=300)return be}return-1}let j=i.crossings,P=A.piano?.els[0]||A.metal?.els[0];if(!j)return-1;let C=P.currentTime-k,J=C+B/1e3,Z=-1;if(Array.isArray(j))Z=j.find(K=>K>=J)??-1;else if(j.bpm>0){let K=60/j.bpm,ye=j.first||0;Z=ye+Math.ceil((J-ye)/K-1e-6)*K}return Z<0?-1:(Z-C)*1e3}function we(B){let j=B==="metal"||B===1||B===!0,P=j?1:0;if(!y||u.state!=="on")return pe(P),H=P,Ht(),Oe(),j?.08*1e3:0;Ie(),u.world=P,Ht();let C=R.currentTime,J=dt(P),Z=ve(j?.08*1e3:0);(Z<0||Z>300)&&(Z=j?.08*1e3:0);let K=C+Z/1e3;if(j){let ye=Math.max(C,K-.08);f.gain.cancelScheduledValues(C),f.gain.setValueAtTime(1,ye),f.gain.linearRampToValueAtTime(.03,ye+.02),f.gain.setValueAtTime(.03,K),f.gain.linearRampToValueAtTime(1,K+.006);for(let Ae of Ve()){let Q=A[Ae].wg.gain;Q.cancelScheduledValues(C),Q.setValueAtTime(Q.value,C),Q.setValueAtTime(J[Ae],K)}b&&(b.frequency.cancelScheduledValues(C),b.frequency.setValueAtTime(b.frequency.value,C),b.frequency.setValueAtTime(2e4,K)),O=!1,Y=setTimeout(()=>{Y=0,H=1},Math.max(0,Z-40))}else{let Ae=qe()?Math.acos(Xi(A.piano.wg.gain.value))/(Math.PI/2):0;for(let Q of Ve()){let Me=new Float32Array(64),_e=A[Q].wg.gain;for(let be=0;be<64;be++)Me[be]=dt(Ae+(P-Ae)*(be/63))[Q];_e.cancelScheduledValues(C),_e.setValueAtTime(_e.value,C);try{_e.setValueCurveAtTime(Me,K+.001,2.5)}catch{_e.setTargetAtTime(J[Q],K,.6)}}b&&(b.frequency.cancelScheduledValues(C),b.frequency.setValueAtTime(Math.min(2e4,b.frequency.value),K),b.frequency.exponentialRampToValueAtTime(lt(0),K+2.5)),H=Ae,O=!0}return Oe(),Z}let Fe=()=>Pe.then(()=>{u.state!=="on"&&u.state!=="loading"&&ee("auto")}),F=()=>!!navigator.userActivation?.hasBeenActive,ge=["pointerdown","pointerup","touchend","click","keydown"];function Se(B){B.target?.closest?.("[data-sound]")||B.type==="keydown"&&(B.key==="Escape"||B.metaKey||B.ctrlKey||B.altKey)||B.button>0||B.type==="pointerdown"&&B.pointerType!=="mouse"||B.type!=="click"&&navigator.userActivation&&!F()||u.state==="on"||u.off||u.state==="loading"&&v&&R?.state==="running"||ee("auto",!navigator.userActivation||F())}function Ce(B){if(!(p||navigator.connection?.saveData)){p=!0;for(let j of ge)document.addEventListener(j,Se,{capture:!0,passive:!0});u.off||setTimeout(()=>{if(!u.off)try{Tt()}catch{}},i.early===!1?400:0),Promise.resolve(B).then(()=>{S=!0,Fe()})}}return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?(u.state==="on"||u.state==="loading")&&(x=!0,ne("hidden")):(x||S)&&(x=!1,Fe())}),window.addEventListener("pagehide",()=>{u.state==="on"&&ht()}),window.addEventListener("storage",B=>{if(B.key!==ml)return;let j=!!Te()?.off;j!==u.off&&(u.off=j,j&&ne("other"),Oe())}),{ready:Pe,arrive:Ce,play:()=>ee(),pause:()=>ne(),toggle:ae,lands:B=>{_=performance.now()+B},setWorld:pe,flip:we,nextCrossing:ve,get:Re,subscribe(B){return d.add(B),()=>d.delete(B)},_peek:()=>({volume:y?.gain.value??0,ctx:R?.state,at:$e(),lead:se,tw:H,tracks:Object.fromEntries(Ve().map(B=>[B,{t:We(B),rate:A[B].els[A[B].act].playbackRate,act:A[B].act,armed:!!A[B].armed}])),err:qe()?We("piano")-ce(We("metal"))-Math.round((We("piano")-ce(We("metal")))/(le||1e9))*(le||0):0})}}var Yv=`#bg-sound{position:fixed;right:calc(8px + env(safe-area-inset-right,0px));bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:2147483000;box-sizing:border-box;width:44px;height:44px;min-width:44px;min-height:44px;margin:0;padding:0;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(6,7,15,.72);color:#eef0ff;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#bg-sound[hidden]{display:none}
#bg-sound svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
#bg-sound .bg-on,#bg-sound[aria-pressed="true"] .bg-off{display:none}
#bg-sound[aria-pressed="true"] .bg-on{display:inline}
#bg-sound:focus-visible{outline:3px solid currentColor;outline-offset:2px}
@media (max-width:43.74em),(max-height:32.5em){#bg-sound{background:radial-gradient(closest-side,rgba(5,5,8,.8) 45%,rgba(5,5,8,0))}}
@media print{#bg-sound{display:none}}
@media (forced-colors:active){#bg-sound{background:Canvas;color:CanvasText;border:1px solid CanvasText}}`,Zv='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9.5h3.5L12.5 5v14l-5-4.5H4z"/><path class="bg-on" d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2"/><path class="bg-off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';function Ad(i,e={}){if(!document.getElementById("bg-sound-css")){let r=document.createElement("style");r.id="bg-sound-css",r.textContent=Yv,document.head.append(r)}let t=document.createElement("button");t.type="button",t.id="bg-sound",t.className="music-btn",t.dataset.sound="",t.setAttribute("aria-label",e.label||"Sound"),t.innerHTML=Zv;let n=r=>{t.hidden=r.state==="none"||r.state==="checking",t.setAttribute("aria-pressed",String(r.state==="on"||r.state==="loading"&&!r.auto)),t.dataset.state=r.state};t.addEventListener("click",()=>i.toggle());let s=i.subscribe(n);return n(i.get()),{el:t,destroy(){s(),t.remove()}}}var Rd={loop:159.99709750566893,beat:.47618183781449086,bars:28,pre:1,post:1.6,metal:{start:1,end:160.99709750566893,lufs:-20.05},piano:{start:1,end:132.1872,lufs:-20.01},p:[1.012,1.558,1.94,2.29,2.628,2.992,3.344,3.691,4.038,4.363,4.723,5.108,5.579,6.064,6.39,6.722,7.072,7.434,7.775,8.137,8.499,8.856,9.199,9.533,9.975,10.406,10.802,11.161,11.529,11.883,12.234,12.729,13.072,13.439,13.756,14.111,14.573,14.989,15.367,15.692,16.075,16.416,16.809,17.199,17.579,18.009,18.438,18.857,19.379,19.776,20.269,20.719,21.101,21.453,21.849,22.205,22.52,22.942,23.478,23.945,24.359,24.75,25.121,25.488,25.841,26.195,26.552,26.902,27.249,27.653,28.059,28.606,28.989,29.503,29.845,30.219,30.596,30.922,31.399,31.842,32.189,32.593,32.936,33.279,33.639,34.23,34.558,34.932,35.276,35.609,36.078,36.455,36.808,37.208,37.626,38.079,38.489,38.973,39.345,39.686,40.055,40.372,40.714,41.085,41.398,41.771,42.128,42.477,42.959,43.415,43.746,44.113,44.511,44.855,45.234,45.603,46.043,46.444,46.856,47.3,47.719,48.107,48.487,48.787,49.126,49.466,49.808,50.159,50.507,50.935,51.413,51.833,52.259,52.615,52.959,53.325,53.705,54.032,54.415,54.735,55.077,55.451,55.836,56.219,56.709,57.149,57.485,57.868,58.227,58.617,58.98,59.437,59.766,60.149,60.492,60.836,61.322,61.659,62.157,62.529,62.895,63.243,63.681,64.05,64.51,64.867,65.249,65.624,66.131,66.67,67.028,67.382,67.736,68.085,68.491,68.833,69.173,69.559,69.969,70.428,70.896,71.184,71.546,71.893,72.254,72.613,72.962,73.362,73.665,74.091,74.477,74.813,75.279,75.769,76.139,76.5,76.835,77.196,77.587,77.933,78.304,78.7,79.095,79.457,79.909,80.391,80.753,81.073,81.466,81.818,82.16,82.522,82.884,83.3,83.686,84.153,84.609,85.037,85.385,85.784,86.139,86.503,86.962,87.346,87.811,88.166,88.547,88.994,89.399,89.83,90.189,90.621,90.939,91.272,91.694,92.104,92.475,92.843,93.182,93.567,94.047,94.526,94.866,95.198,95.548,95.949,96.348,96.735,97.249,97.649,98.004,98.462,98.908,99.432,99.804,100.146,100.511,100.891,101.307,101.728,102.102,102.613,103.036,103.454,103.979,104.499,104.836,105.215,105.591,106.107,106.595,107.076,107.514,107.956,108.289,108.656,109.039,109.46,109.805,110.165,110.512,111,111.494,111.964,112.383,112.788,113.108,113.474,113.819,114.248,114.617,115.018,115.329,115.66,116.035,116.428,116.771,117.154,117.519,117.885,118.369,118.775,119.099,119.47,119.81,120.165,120.539,120.875,121.22,121.649,122.013,122.488,122.849,123.249,123.615,123.983,124.35,124.703,125.163,125.599,125.902,126.298,126.743,127.066,127.546,128.023,128.38,128.805,129.194,129.542,129.933,130.349,130.642,131.056,131.45,131.801,132.187],d:[-4.4,-1.7,.1,-.9,-2,-2,-1.9,1.4,-3.6,-.9,.1,1.1,.4,-1.8,.7,4.4,.2,4.6,-.5,-1.5,-1.2,-1.3,-4.2,-.9,-.2,2.8,.5,-2.8]},pi={text:"Beethoven, Moonlight Sonata, first movement. Recordings by Paul Pitman (Musopen) and DavidKBD.",href:"https://davidkbd.itch.io/concerto-vol2-classical-music-turned-to-metal-assets-pack",linkText:"DavidKBD"},Cd={piano:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: Paul Pitman (Musopen)"},metal:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: DavidKBD"}};function $v(i){let e=pi.linkText?pi.text.lastIndexOf(pi.linkText):-1;if(e>=0&&pi.href){let t=document.createElement("a");t.href=pi.href,t.rel="noopener",t.textContent=pi.linkText,t.style.cssText="position:relative;z-index:1;display:inline-block;padding:24px 6px 2px;margin:-24px -6px -2px",i.replaceChildren(pi.text.slice(0,e),t,pi.text.slice(e+pi.linkText.length))}else i.textContent=pi.text;i.hidden=!1}function Kv(){let i=!!document.querySelector('script[src*="hero.js"]'),e=document.documentElement.classList;return new Promise(t=>{let n=r=>document.readyState==="complete"?setTimeout(t,r):addEventListener("load",()=>setTimeout(t,r),{once:!0});if(!i)return n(400);let s=setInterval(()=>{(document.documentElement.dataset.plates||e.contains("hero-live")||e.contains("hero-still"))&&(clearInterval(s),t())},50);n(3e4)})}function Pd(i,e={}){let t=e.base===void 0?"./":e.base,n=window.builderguyMusic||null;try{if(!n){let r=0;try{r=localStorage.getItem("builderguy.world")==="metal"?1:0}catch{}n=Td({piano:t+"audio/piano.mp4",metal:t+"audio/metal.mp4",map:Rd,meta:Cd,world:r,probe:!1}),window.builderguyMusic=n,window.__music=n,r&&n.setWorld(1)}i&&!document.getElementById("bg-sound")&&document.body.append(Ad(n).el);let s=new Set(document.querySelectorAll("[data-music-credit]"));e.credit&&s.add(e.credit),s.forEach($v),e.follow!==!1&&document.addEventListener("world",r=>{let a=r.detail||{};try{a.moving?n.setWorld(a.w):n.flip(a.world==="metal"?"metal":"piano")}catch{}}),document.addEventListener("room:light",r=>n.lands(r.detail.ms)),n.arrive(Kv())}catch{return null}return n}function Jv(i,e,t){let n=[],s=Math.PI/180,r=0,a=(l,d,h,u)=>n.push({ang:l,thick:d,k:h,note:r,back:!!u,x:Math.sin(l)*i,z:Math.cos(l)*i,y0:e,y1:t}),o=l=>Math.sin(l*12.9898)*43758.5453%1*.5,c=-74*s;for(let l=0;l<5;l++)a(c,.02-l*.0012,l/30),r++,c+=(8.4-l*.7+o(l)*1.2)*s;for(let l=0;l<3;l++){for(let d=0;d<2;d++)a(c+d*1.1*s,.012-l*8e-4,(5+l*2)/30);r++,c+=(5.6+o(l+9)*.9)*s}c=22*s;for(let l=0;l<3;l++){for(let d=0;d<2;d++)a(c+d*1.05*s,.0105-l*7e-4,(12+l*2)/30);r++,c+=(5.8+o(l+14)*.8)*s}for(let l=0;l<5;l++){for(let d=0;d<3;d++)a(c+d*.85*s,.0075-l*5e-4,(18+l*3)/30);r++,c+=(4.6-l*.15+o(l+21)*.6)*s}for(let l=0;l<6;l++)a((122+l*23+o(l+40)*8)*s,.014-l*.001,.15+l*.12,!0),r++;return n}var jv=`
  ${$t}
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
  }`,Qv=`
  ${$t}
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
  }`;function Id(i,{R:e=2.3,y0:t=1.45,y1:n=5.9}={}){let s=Jv(e,t,n),r=s.length,a=56,o=new Yn,c=new Float32Array((a+1)*2*3),l=[];for(let ce=0;ce<=a;ce++)if(c.set([-.5,ce/a,0,.5,ce/a,0],ce*6),ce<a){let de=ce*2;l.push(de,de+1,de+2,de+1,de+3,de+2)}o.setAttribute("position",new Ct(c,3)),o.setIndex(l);let d=new Float32Array(r*4),h=new Float32Array(r*4),u=new Float32Array(r*4),m=new Float32Array(r*4);s.forEach((ce,de)=>{d.set([ce.x,ce.z,ce.thick*.5,ce.k>1?1:ce.k],de*4),h.set([ce.y0,ce.y1,de*.618%1*6.283,ce.back?1:0],de*4),u[de*4]=-99,m[de*4]=-99}),o.setAttribute("aBase",new tn(d,4)),o.setAttribute("aSpan",new tn(h,4));let v=new tn(u,4),_=new tn(m,4);v.setUsage(bi),_.setUsage(bi),o.setAttribute("aPl0",v),o.setAttribute("aPl1",_),o.instanceCount=r;let g={...i,uPxM:{value:.001},tEnv:{value:null},uHasEnv:{value:0},uHand:{value:new it(0,0,0,1.6)}},p=new Pt(o,new It({uniforms:g,vertexShader:jv,fragmentShader:Qv,transparent:!0,depthWrite:!1,side:hn,blending:as,blendSrc:fi,blendDst:Gi,blendSrcAlpha:fi,blendDstAlpha:Gi}));p.frustumCulled=!1,p.renderOrder=6,p.name="strings";let x=360,S=new sn,T=new Float32Array(x*3),R=new Float32Array(x*3),y=new Float32Array(x*2);for(let ce=0;ce<x;ce++)y[ce*2]=-99;S.setAttribute("position",new Ct(T,3)),S.setAttribute("aVel",new Ct(R,3)),S.setAttribute("aT",new Ct(y,2));for(let ce of["position","aVel","aT"])S.attributes[ce].setUsage(bi);let f=new Ms(S,new It({uniforms:g,transparent:!0,depthWrite:!1,blending:Bn,vertexShader:`${$t} attribute vec3 aVel; attribute vec2 aT; uniform float uPxM; varying float vK; varying vec3 vWp;
      void main(){ float age = uTime - aT.x, life = aT.y; vK = age < 0.0 || age > life ? 0.0 : 1.0 - age/life;
        vec3 p = position + aVel*age*exp(-age*1.1) + vec3(0.0, -4.5, 0.0)*age*age; if(p.y < 0.02){ p.y = 0.02; vK *= 0.4; } vWp = p;
        gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); gl_PointSize = max(0.05*vK/(uPxM*max(gl_Position.w, 0.5)), 1.5)*step(0.001, vK); }`,fragmentShader:`${$t} varying float vK; varying vec3 vWp;
      void main(){ if(vK <= 0.0 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; float r = length(gl_PointCoord - 0.5)*2.0; float a = smoothstep(1.0, 0.1, r);
        gl_FragColor = vec4(mix(uHotColM, vec3(1.0, 0.9, 0.7), vK*vK)*a*vK*5.0, 1.0); }`}));f.frustumCulled=!1,f.renderOrder=7;let b=0,E=12,A=new Yn;A.setAttribute("position",new Ct(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),A.setIndex([0,1,2,0,2,3]);let z=new Float32Array(E*4),L=new Float32Array(E*4);for(let ce=0;ce<E;ce++)L[ce*4]=-99;let N=new tn(z,4),k=new tn(L,4);N.setUsage(bi),k.setUsage(bi),A.setAttribute("aH0",N),A.setAttribute("aH1",k),A.instanceCount=E;let H=new Pt(A,new It({uniforms:g,side:hn,vertexShader:`${$t} attribute vec4 aH0, aH1; varying vec3 vN, vWp; varying float vOn;   // aH0: x, y, z, size   aH1: t0, time to fall, spin
      void main(){ float age = uTime - aH1.x; vOn = step(0.0, age)*step(age, aH1.y);
        float k = age/max(aH1.y, 0.01); vec3 c = aH0.xyz; c.y = mix(aH0.y, 0.0, k*k); c.xz += vec2(sin(age*2.3 + aH1.z), cos(age*1.9 + aH1.z))*0.1*k;
        float a1 = age*5.0 + aH1.z, a2 = age*3.1 + aH1.z*2.0; vec3 q = position*aH0.w*vec3(0.5 + 0.5*position.y, 1.25, 1.0);
        q.yz = mat2(cos(a1), -sin(a1), sin(a1), cos(a1))*q.yz; q.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*q.xz;
        vN = vec3(0.0, sin(a1), cos(a1)); vN.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*vN.xz;
        vWp = c + q; gl_Position = projectionMatrix*viewMatrix*vec4(vWp, 1.0); if(vOn < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`${$t} varying vec3 vN, vWp; varying float vOn;
      void main(){ if(vOn < 0.5 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; vec3 V = normalize(uCamPos - vWp), N = normalize(vN); float f = abs(dot(N, V));
        vec3 col = irid(f*1.3 + vWp.y*0.2)*(0.5 + 3.0*pow(f, 6.0)) + uCoreCol*0.4/(1.0 + dot(uCorePos - vWp, uCorePos - vWp)*0.2);
        gl_FragColor = vec4(applyFogW(col, vWp, 0.0), 1.0); }`}));H.frustumCulled=!1;let O=0,G=0,X=new yn;X.name="strings",X.add(p,f,H);let $=new U,ie=new U,Y=new U,se=s.map(()=>({x0:0,y0:0,x1:0,y1:0,ok:!1})),te=new Float32Array(64).fill(-9),D=null,me=0;function le(ce,de,he,Oe,Ee,We,$e){let Re=s[ce],He=ce*4,Te=u[He]<=m[He]?u:m,ht=Te===u?v:_;Te[He]=Ee,Te[He+1]=de,Te[He+2]=Math.min(Math.max(he,.12),.88),Te[He+3]=Oe,ht.needsUpdate=!0,me++;let Pe=Re.y0+(Re.y1-Re.y0)*he;if(We){let Ve=Math.round(7+9*de);for(let qe=0;qe<Ve;qe++){let dt=b++%x,lt=Math.random(),Tt=Math.random(),W=Math.random();T.set([Re.x,Pe+(lt-.5)*.3,Re.z],dt*3),R.set([Math.cos(Oe)*(1.5+3.5*Tt)*de+(W-.5)*2.2+Re.x*.5,.6+3.2*lt,Math.sin(Oe)*(1.5+3.5*Tt)*de+(Tt-.5)*2.2+Re.z*.5],dt*3),y.set([Ee+W*.05,.35+.6*Tt],dt*2)}S.attributes.position.needsUpdate=S.attributes.aVel.needsUpdate=S.attributes.aT.needsUpdate=!0}else if(Ee-te[Re.note]>.25){let Ve=O++%E,qe=Math.random(),dt=Re.x*(.62+.3*qe),lt=Re.z*(.62+.3*qe)+(Re.back?0:.5),Tt=Math.sqrt(2*Pe/3.4);z.set([dt,Pe,lt,.035+.025*qe],Ve*4),L.set([Ee,Tt,qe*6.28,0],Ve*4),N.needsUpdate=k.needsUpdate=!0,i.uRing.value[G++%i.uRing.value.length].set(dt,lt,Ee+Tt,.6+.5*de)}te[Re.note]=Ee,$e&&$e({metal:We,x:Re.x,y:Pe,z:Re.z,amp:de,ang:Oe,note:Re.note})}return{group:X,list:s,count:r,get plucks(){return me},project(ce,de){g.uPxM.value=2/Math.max(ce.projectionMatrix.elements[5]*de,1);for(let he=0;he<r;he++){let Oe=s[he],Ee=se[he];$.set(Oe.x,Oe.y0,Oe.z).project(ce),ie.set(Oe.x,Oe.y1,Oe.z).project(ce),Ee.ok=$.z<1&&ie.z<1,Ee.x0=$.x,Ee.y0=$.y,Ee.x1=ie.x,Ee.y1=ie.y}Y.set(1,0,0).applyQuaternion(ce.quaternion)},stroke(ce,de,he,Oe,Ee,We){if(!D||he-D.t>.25)return D={x:ce,y:de,t:he},0;let $e=[];for(let He=0;He<r;He++){let Te=se[He];if(!Te.ok)continue;let ht=Te.y1-Te.y0;if(Math.abs(ht)<1e-4)continue;let Pe=(D.y-Te.y0)/ht,Ve=(de-Te.y0)/ht,qe=Te.x0+(Te.x1-Te.x0)*Pe-D.x,dt=Te.x0+(Te.x1-Te.x0)*Ve-ce;if(qe>0==dt>0)continue;let lt=Math.abs(qe)/(Math.abs(qe)+Math.abs(dt)+1e-6),Tt=Pe+(Ve-Pe)*lt;Tt<.03||Tt>.97||$e.push({i:He,h:Tt,f:lt,dir:qe>0?1:-1})}$e.sort((He,Te)=>He.f-Te.f);let Re=he-D.t;for(let He of $e){let Te=s[He.i],ht=Math.min(.42+Oe*.55,1.25)*(Te.back?.7:1),Pe=Math.atan2(Y.z*He.dir,Y.x*He.dir),Ve=se[He.i].x0+(se[He.i].x1-se[He.i].x0)*He.h,qe=se[He.i].y0+(se[He.i].y1-se[He.i].y0)*He.h;le(He.i,ht,He.h,Pe,D.t+Re*He.f,Ee(Ve,qe)>.5,We)}return D.x=ce,D.y=de,D.t=he,$e.length},lift(){D=null},hand(ce,de,he,Oe,Ee){let We=g.uHand.value,$e=We.z<.01?1:1-Math.exp(-Ee/.09);return We.x+=(ce-We.x)*$e,We.y+=(de-We.y)*$e,We.z+=(he-We.z)*(1-Math.exp(-Ee/.2)),We.w=Oe,We},quiet(ce,de,he){let Oe=-1,Ee=-1;for(let He=0;He<r;He++){let Te=se[He],ht=s[He];if(!Te.ok||ht.back)continue;let Pe=(Te.x0+Te.x1)/2;if(Math.abs(Pe)>.86)continue;let Ve=(de(Pe,0)>.5?0:1)+Math.random()*.9;Ve>Ee&&(Ee=Ve,Oe=He)}if(Oe<0)return!1;let We=se[Oe],$e=(We.x0+We.x1)/2,Re=de($e,0)>.5;return le(Oe,Re?.3:.85,.6,Math.atan2(Y.z,Y.x),ce,Re,he),!0},setEnv(ce){ce&&(g.tEnv.value=ce,g.uHasEnv.value=1)},inside(ce,de){let he=9,Oe=-9,Ee=9,We=-9;for(let $e of se)$e.ok&&(he=Math.min(he,$e.x0,$e.x1),Oe=Math.max(Oe,$e.x0,$e.x1),Ee=Math.min(Ee,$e.y0),We=Math.max(We,$e.y1));return ce>he&&ce<Oe&&de>Ee&&de<We},pluck:le}}var Qc={top:{seam:[.5],fx:.5,zoom:1,light:"open",free:1},torqwars:{seam:[.1],fx:.32,zoom:1.32,light:"forge",fy:.46,free:0},road:{seam:[.1],fx:.3,zoom:1.55,light:"embers",free:0},turn:{seam:[.1,.9],fx:.5,zoom:1.12,light:"turn",free:0},notes:{seam:[.9],fx:.68,zoom:1.32,light:"night",fy:.46,free:0},contact:{seam:[.5],fx:.5,zoom:1,light:"low",free:1},skills:{seam:[.5],fx:.5,zoom:1.12,light:"open",free:0}},On=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),ex=i=>(i=On(i),i*i*i*(i*(i*6-15)+10)),eu=i=>(String(i||"").match(/-?\d*\.?\d+/g)||[]).map(Number).filter(e=>Number.isFinite(e));function Yi(i,e,t,n){if(!(n>0))return i.y;let s=i.T===void 0?e:i.T,r=(e-s)/n;i.T=e;let a=2*r/t,o=i.y-(s-a),c=i.v-r+t*o,l=Math.exp(-t*n);return i.y=e-a+(o+c*n)*l,i.v=r+(i.v-r-t*c*n)*l,i.y}var tu=(i,e)=>{i.y=e,i.v=0,i.T=e};function nu(i,e,t){if(!i||!i.closest)return!1;if(i.closest("a, button, input, textarea, select, label, summary, [contenteditable]"))return!0;let n=null;try{let a=document.caretRangeFromPoint?document.caretRangeFromPoint(e,t):document.caretPositionFromPoint?document.caretPositionFromPoint(e,t):null;n=a&&(a.startContainer||a.offsetNode)}catch{}if(!n||n.nodeType!==3||!n.textContent.trim()||!n.parentElement)return!1;let s=n.parentElement.closest(".line")||n.parentElement;if(parseFloat(getComputedStyle(s).opacity)<.1)return!1;let r=document.createRange();r.selectNodeContents(n);for(let a of r.getClientRects())if(e>=a.left-8&&e<=a.right+8&&t>=a.top-6&&t<=a.bottom+6)return!0;return!1}var Ld=24,Dd=.87,tx=.1,nx=.62;function Ts(i,e){if(e<=i[0].c)return i[0].v;for(let t=1;t<i.length;t++)if(e<=i[t].c){let n=i[t-1],s=i[t],r=(e-n.c)/Math.max(s.c-n.c,.001),a=ex(r);return n.v+(s.v-n.v)*(n.line?.35*a+.65*r:a)}return i[i.length-1].v}function Nd(i=document.documentElement){let e=[...document.querySelectorAll("[data-scene]")].map(Y=>{let se=Y.dataset.scene,te=Qc[se]||Qc.top,D=le=>{let ce=eu(Y.dataset[le]);return ce.length?ce[0]:te[le]},me=eu(Y.dataset.seam);return me.length===1&&me.push(...eu(Y.dataset.seamTo)),me.length||(me=te.seam),se==="turn"&&me.length<2&&(me=te.seam),{el:Y,name:se,seam:me.map(le=>On(le,0,1)),fx:D("fx"),fy:D("fy")??te.fy??.5,zoom:Math.max(D("zoom"),1),light:se==="contact"?te.light:Y.dataset.light||te.light,free:te.free,top:0,h:1}});e.length||e.push({el:null,name:"top",...Qc.top,fy:.5,top:0,h:1});let t=1,n=0,s=null,r={};for(let Y of["seam","fx","fy","zoom","free","pos","lean","turn","rest"])r[Y]={y:0,v:0,T:void 0};let a={seam:.5,fx:.5,fy:.5,zoom:1,free:1,turn:0,rest:0,low:Dd,pos:0,energy:0,light:e[0].light,scene:e[0].name,moving:!0,dragging:!1,target:null};function o(){t=Math.max(i.clientHeight,1);let Y=scrollY;n=Math.max(i.scrollHeight-t,0);for(let he of e)if(he.el){let Oe=he.el.getBoundingClientRect();he.top=Oe.top+Y,he.h=Math.max(Oe.height,1)}else he.h=t;f(),p=null,e.sort((he,Oe)=>he.top-Oe.top);let se=n+t*.5,te=t*.5,D=[],me={fx:[],fy:[],zoom:[],free:[]};e.forEach((he,Oe)=>{let Ee=Math.min(.42*t,.45*he.h),We=Math.min(.2*t,.3*he.h),$e=Oe===0,Re=Oe===e.length-1,He=$e?he.top:Math.min(he.top+We,Re?se:1/0),Te=Re?Math.max(he.top+he.h,He):Math.max(he.top+he.h-Ee,$e?te:He),ht=.016,Pe=he.zoom>1.05?.009:0;for(let Ve in me){let qe=Ve==="zoom"?ht*he.zoom:Ve==="fy"?-Pe:0;me[Ve].push({c:He,v:Ve==="zoom"?Math.max(he[Ve]-qe,1):he[Ve]-qe,line:!!qe},{c:Te,v:he[Ve]+qe})}he.seam.length>1?D.push({c:he.top+.02*he.h,v:he.seam[0],line:!0},{c:he.top+.98*he.h,v:he.seam[1]}):D.push({c:He,v:he.seam[0]},{c:Te,v:he.seam[0]})});let le=e.find(he=>he.name==="turn"&&he.el),ce=e.find(he=>he.name==="contact"&&he.el),de=[{c:0,v:0},{c:1,v:0}];s={...me,seam:D,turn:le?[{c:le.top-(le.h<t?.26:.1)*t,v:0,line:!0},{c:le.top+le.h+(le.h<t?.02:.1)*t,v:1}]:de,rest:ce?[{c:ce.top-.3*t,v:0},{c:Math.max(Math.min(ce.top+.3*t,se-1),ce.top),v:1}]:de}}function c(Y=scrollY){let se=On(Y,0,n),te=se+t*.5,D=0;for(;D<e.length-1&&te>=e[D+1].top;)D++;return{seam:Ts(s.seam,te),fx:Ts(s.fx,te),fy:Ts(s.fy,te),zoom:Ts(s.zoom,te),free:Ts(s.free,te),turn:Ts(s.turn,te),rest:Ts(s.rest,te),pos:se/t,scene:e[D]}}let l={x:.5,has:!1,at:-9,down:!1,id:-1,x0:0,y0:0,s0:.5,drag:!1,off:0,swallow:0},d=e.filter(Y=>Y.free&&Y.el).map(Y=>Y.el);for(let Y of e)Y.el&&(Y.el.style.touchAction="pan-y pinch-zoom");let h={down:!1,id:-1,x0:0,y0:0,x:0,drag:!1,push:0,y:0,v:0},u=()=>{h.drag&&(l.swallow=performance.now(),i.classList.remove("seam-drag")),h.down=h.drag=!1};function m(Y){h.down=!1,!(!Y.isPrimary||Y.clientX<Ld||Y.clientX>E()-Ld||nu(Y.target,Y.clientX,Y.clientY))&&Object.assign(h,{down:!0,id:Y.pointerId,x0:Y.clientX,y0:Y.clientY,x:Y.clientX,drag:!1})}function v(Y){if(!h.down||Y.pointerId!==h.id)return;h.x=Y.clientX;let se=Y.clientX-h.x0,te=Y.clientY-h.y0;!h.drag&&Math.abs(se)>10&&Math.abs(se)>Math.abs(te)*1.3&&(h.drag=!0,h.x0=Y.clientX-Math.sign(se)*4,i.classList.add("seam-drag"))}function _(Y){let se=h.drag?On((h.x-h.x0)/E()*.85,-.34,.34):0,te=se+h.push,D=h.drag?30:7.5,me=h.drag?1:.5;for(let le=Math.min(Y,.1);le>1e-5;){let ce=Math.min(le,.004);le-=ce,h.v+=(D*D*(te-h.y)-2*me*D*h.v)*ce,h.y+=h.v*ce}return h.y}let g=[],p=null,x=-9,S=0,T=0,R=null,y=matchMedia("(hover: none), (pointer: coarse)");function f(){let Y=scrollY;g=[...new Set(document.querySelectorAll('[data-pass], .note, #torqwars h2, [data-skill], [data-scene="skills"] li'))].map(se=>{let te=se.getBoundingClientRect(),D=se.closest("[data-scene]");return{el:se,c:te.top+Y+Math.min(te.height/2,40),side:D&&D.dataset.side||"",skill:!!(se.dataset.skill||D&&D.dataset.scene==="skills"),name:se.dataset.skill||se.dataset.pass||se.dataset.place||se.id||""}}).filter(se=>se.el.getClientRects().length)}function b(Y){T+=Y;let se=scrollY+nx*t,te=p;if(p=se,te===null||te===se||!R||z.on||!y.matches||Math.abs(se-te)>t*.5)return;let D=null;for(let ce of g)(ce.c-te)*(ce.c-se)<=0&&(!D||Math.abs(ce.c-se)<Math.abs(D.c-se))&&(D=ce);if(!D||T-x<.42)return;x=T;for(let ce of g)ce.el.classList.toggle("at-line",ce===D);let me=/build/.test(D.side)?"build":/think/.test(D.side)?"think":S++%2?"build":"think",le={el:D.el,side:me,name:D.name,skill:D.skill};R(le),document.dispatchEvent(new CustomEvent("room:pass",{detail:le}))}let E=()=>Math.max(i.clientWidth,1);function A(){addEventListener("pointermove",te=>{if(te.pointerType!=="mouse"&&h.down)return v(te);if((te.pointerType==="mouse"||l.down)&&(l.x=On(te.clientX/E()),l.has=te.pointerType==="mouse",l.at=performance.now()),!l.down||te.pointerId!==l.id)return;let D=te.clientX-l.x0,me=te.clientY-l.y0;if(!l.drag&&Math.abs(D)>8&&Math.abs(D)>Math.abs(me)*1.2){l.drag=!0,l.s0=a.seam,l.x0=te.clientX,i.classList.add("seam-drag");let le=getSelection&&getSelection();le&&le.removeAllRanges&&le.removeAllRanges()}},{passive:!0}),addEventListener("pointerdown",te=>{if(te.pointerType!=="mouse")return m(te);te.button||!te.isPrimary||a.free<.6||!(te.target.closest&&d.some(D=>D.contains(te.target)))||te.target.closest("button, input, textarea, select, p, li, dl")||Object.assign(l,{down:!0,id:te.pointerId,x0:te.clientX,y0:te.clientY,drag:!1,x:On(te.clientX/E())})},{passive:!0});let Y=()=>{u(),l.drag&&(l.swallow=performance.now(),i.classList.remove("seam-drag")),l.down=l.drag=!1};addEventListener("pointerup",Y,{passive:!0}),addEventListener("pointercancel",Y,{passive:!0}),addEventListener("blur",Y),document.addEventListener("pointerleave",()=>{l.has=!1}),addEventListener("click",te=>{performance.now()-l.swallow<350&&te.detail&&(l.swallow=0,te.preventDefault(),te.stopPropagation())},!0),addEventListener("dragstart",te=>{l.down&&te.preventDefault()});let se=document.createElement("style");if(se.textContent=".seam-drag,.seam-drag *{user-select:none!important;-webkit-user-select:none!important;cursor:ew-resize!important}",document.head.append(se),addEventListener("resize",o),addEventListener("load",o),addEventListener("pageshow",te=>{te.persisted&&(o(),O())}),window.ResizeObserver){let te=new ResizeObserver(o);te.observe(document.body);for(let D of e)D.el&&te.observe(D.el)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(o)}let z={on:!1,y:0,t0:0,hold:!1},L=()=>{z.hold&&(z.hold=!1,i.classList.remove("room-jump"))},N=()=>{z.on=!1,L()};function k(Y){if(!Y||matchMedia("(prefers-reduced-motion:reduce)").matches)return;let se=getComputedStyle(Y),te=On(Y.getBoundingClientRect().top+scrollY-(parseFloat(se.scrollMarginTop)||0)-(parseFloat(getComputedStyle(i).scrollPaddingTop)||0),0,n),D=c(te);Math.abs(te-scrollY)<t*.3||(Object.assign(z,{on:!0,y:te,t0:performance.now()}),Math.abs(D.fx-a.fx)+Math.abs(D.seam-a.seam)>.08&&(z.hold=!0,i.classList.add("room-jump"),setTimeout(L,500)))}addEventListener("click",Y=>{let se=!Y.defaultPrevented&&!Y.button&&!Y.metaKey&&!Y.ctrlKey&&!Y.shiftKey&&Y.target.closest&&Y.target.closest('a[href*="#"]');if(!se||se.pathname!==location.pathname||!se.hash)return;let te=se.hash.slice(1);try{te=decodeURIComponent(te)}catch{}k(document.getElementById(te))});for(let Y of["wheel","touchstart","keydown"])addEventListener(Y,()=>{z.on&&performance.now()-z.t0>60&&N()},{passive:!0});{let Y=document.createElement("style");Y.textContent="main .col,main .split,main .turn{transition:opacity .28s ease}.room-jump main .col,.room-jump main .split,.room-jump main .turn{opacity:0;transition-duration:.09s}",document.head.append(Y)}function H(Y){a.fx=r.fx.y,a.fy=r.fy.y,a.zoom=r.zoom.y,a.free=On(r.free.y),a.pos=r.pos.y,a.turn=On(r.turn.y),a.rest=On(r.rest.y),a.seam=On(r.seam.y+r.lean.y*a.free+h.y,a.free>.01||Math.abs(h.y)>.001?.04:0,a.free>.01||Math.abs(h.y)>.001?.96:1),a.scene!==Y.scene.name&&(a.scene=Y.scene.name,i.dataset.scene=Y.scene.name),a.light=Y.scene.name==="contact"&&i.dataset.ask?"calm":Y.scene.light}function O(){let Y=c();for(let se of["seam","fx","fy","zoom","free","pos","turn","rest"])tu(r[se],Y[se]);return tu(r.lean,0),l.off=0,h.y=h.v=0,p=null,a.energy=0,H(Y),i.dataset.scene=a.scene,a}let G={seam:.04,fx:.03,fy:.03,zoom:.035,free:.08,pos:.12,lean:.06,turn:.035,rest:.05},X=1/60;function $(Y){X+=(Math.min(Y,.12)-X)*.08;let se=On(X*60,1,5);if(z.on&&(Math.abs(scrollY-z.y)<3||performance.now()-z.t0>1600)){let he=Math.abs(scrollY-z.y)<3;z.on=!1,he&&ie.onArrive&&ie.onArrive(c(z.y).scene)}let te=Math.min(Y,Math.max(.05,X)),D=z.on?c(z.y):c(),me={},le=z.on||z.hold?2:1;z.on&&(D.pos=On(scrollY,0,n)/t),a.target=D;for(let he in G)me[he]=r[he].y;Yi(r.seam,D.seam,15*le,te),Yi(r.fx,D.fx,14*le,te),Yi(r.fy,D.fy,14*le,te),Yi(r.zoom,D.zoom,14*le,te),Yi(r.free,D.free,9*le,te),Yi(r.pos,D.pos,10,te),z.on&&(D.turn<.01||D.turn>.99)&&(r.turn.y<.02||r.turn.y>.98)&&(tu(r.turn,D.turn),me.turn=D.turn),Yi(r.turn,D.turn,12*le,te),Yi(r.rest,D.rest,10*le,te),r.free.y<.02&&!l.drag&&(l.off=0),l.drag&&(l.off=On(l.s0+(l.x*E()-l.x0)/E(),.05,.95)-r.seam.y);let ce=l.drag?l.off:l.off+(l.has&&!l.down?.16*(l.x-.5)*(1-Math.min(Math.abs(l.off)*2,.7)):0);Yi(r.lean,ce,l.drag?34:4.5,te);for(let he in G){let Oe=r[he],Ee=G[he]*se*(l.drag&&he==="lean"?3:1),We=Oe.y-me[he];Math.abs(We)>Ee&&(Oe.y=me[he]+Math.sign(We)*Ee,Oe.v=Math.sign(We)*Math.min(Math.abs(Oe.v),Ee*60))}let de=Math.min(Math.abs(r.pos.v)/2.2,1);a.energy+=(de-a.energy)*(1-Math.exp(-te*(de>a.energy?9:2.4))),z.hold&&Math.abs(r.fx.y-D.fx)<.035&&Math.abs(r.seam.y-D.seam)<.06&&L(),_(te),b(te);{let he=i.dataset.ask?tx:Dd;a.low+=(he-a.low)*(1-Math.exp(-te*(he<a.low?5.5:1.5)))}return H(D),a.dragging=l.drag||h.drag,a.moving=l.drag||h.drag||Math.abs(h.v)>4e-4||Math.abs(h.y-h.push)>6e-4||Math.abs(r.lean.v)>4e-4||["seam","fx","zoom","pos","turn","rest"].some(he=>Math.abs(r[he].v)>6e-4||Math.abs(r[he].y-D[he])>6e-4),a}i.classList.add("room-arriving");{let Y=()=>setTimeout(()=>{i.classList.remove("room-arriving")},500);document.readyState==="complete"?Y():addEventListener("load",Y,{once:!0})}let ie={out:a,step:$,snap:O,measure:o,scenes:e,hand:l,thumb:h,onArrive:null,set onPass(Y){R=Y},push(Y){h.push=On(Y,-.3,.3)}};return o(),A(),O(),ie}var ix=[[-5.72,5.5,1.8],[-4.89,4.99,1.8],[-4.33,4.74,1.8],[-3.86,4.57,1.8],[-3.39,4.5,1.8],[-3,4.53,1.8],[-2.67,4.67,1.8],[-2.44,4.84,1.8],[-2.22,5.06,1.8],[-2.05,5.23,1.8],[-1.82,5.31,1.8],[-1.45,5.35,1.8],[-1.02,5.39,1.8],[-.56,5.41,1.8],[.19,5.41,1.8],[.63,5.41,1.8],[1.2,5.36,1.8],[1.78,5.28,1.8],[2.18,5.18,1.8],[2.49,5.13,1.8],[2.92,5.1,1.8],[3.59,5.08,1.8],[4.77,5.07,1.8],[5.51,5.1,1.8],[5.96,5.13,1.8],[6.27,5.38,1.8],[6.62,5.66,1.8],[6.8,5.83,1.8]],Tn=96,ur=520,Fd=5.2,An=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),us=i=>(i=An(i),i*i*(3-2*i));function Ud(i,{camera:e,px:t,kick:n=()=>{},surface:s=()=>null,tall:r=!1,big:a=1,lamps:o=1}){let c=new yn;c.name="cross";let l=i.uWave.value,d=i.uRing.value,h=0,u=0,m=0,v=0,_=-9,g=-9,p=[],x={cold:0,hot:0},S=(P,C)=>{x[P]=Math.max(x[P],C)},T={t0:-99,p:new U,hot:!1},R={cold:0,hot:0},y={cold:0,hot:0,bloom:new it(.5,.5,0,0),heat:new it(.5,.5,0,0),seam:.5,arrivals:0},f=new U,b=new U;y.answer=new Qe,y.answerT=new Qe(9,9);let E={x:-9,y:-9},A={x:-9,y:-9},z={x:1,y:1},L=(P,C=1)=>{y.answer[P]<.3&&h-E[P]>.55&&(A[P]=h),z[P]=h-E[P]<.55?Math.max(z[P],C):C,E[P]=h},N=(P,C=1)=>p.push([h+.09,()=>L(P,C)]),k=P=>r?.52+(P-.8)*.75:P,H=(P,C)=>{f.set(P*2-1,1-C*2,.5).unproject(e),b.copy(f).sub(e.position).normalize()},O=(P,C)=>{H(P,k(Math.max(C,.8)));let J=b.y<-.02?-e.position.y/b.y:9;return new U().copy(e.position).addScaledVector(b,Math.min(J,13)).setY(0)},G=(P,C)=>{H(P,C);let J=(e.position.z-1.2)/Math.max(-b.z,.05);return new U().copy(e.position).addScaledVector(b,J)},X=P=>(f.copy(P).project(e),[f.x*.5+.5,.5-f.y*.5]),$=(P,C=Math.random())=>P?An(y.seam+.09+.2*C,.1,.95):An(y.seam-.09-.2*C,.05,.9),ie=(P,C,J=h)=>d[m++%d.length].set(P.x,P.z,J,C),Y=new Yn,se=new Float32Array(ur*4),te=new Float32Array(ur*4),D=new Float32Array(ur*4);for(let P=0;P<ur;P++)D[P*4]=-99;Y.setAttribute("position",new Ct(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3)),Y.setIndex([0,1,2,2,1,3]),Y.instanceCount=ur,Y.setAttribute("aFrom",new tn(se,4)),Y.setAttribute("aTo",new tn(te,4)),Y.setAttribute("aT",new tn(D,4));for(let P of["aFrom","aTo","aT"])Y.attributes[P].setUsage(bi);let me=new Pt(Y,new It({uniforms:i,transparent:!0,depthWrite:!1,blending:Bn,side:hn,vertexShader:`${$t} attribute vec4 aFrom, aTo, aT; varying vec3 vC; varying vec2 vQ; varying float vL;
      vec3 at(float f){ vec3 p = mix(aFrom.xyz, aTo.xyz, f); p.y += ${(Fd/2).toFixed(2)}*aT.y*aT.y*f*(1.0 - f); return p; }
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
        c.xy += off/vec2(asp, 1.0)*c.w; vL = landed; vQ = vec2(position.x*2.0 - 1.0, position.y); gl_Position = on <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : c; }`,fragmentShader:"varying vec3 vC; varying vec2 vQ; varying float vL; void main(){ if(vL > 0.5){ float q = dot(vQ, vQ); gl_FragColor = vec4(vC*0.7*exp(-q*5.0)*max(1.0 - q, 0.0), 1.0); return; } float r = 1.0 - abs(vQ.y), e = smoothstep(-1.0, 0.7, vQ.x)*smoothstep(1.0, 0.8, vQ.x); gl_FragColor = vec4(vC*(pow(r, 5.0) + 0.16*r*r)*e, 1.0); }"}));me.frustumCulled=!1,me.renderOrder=12,c.add(me);let le=(P,C)=>P+(C-P)*Math.random(),ce=(P,C)=>P+(C-P)*Math.random()*Math.random();function de(P,C,J,Z,K,ye,Ae,Q=h){let Me=v++%ur;se.set([P.x,P.y,P.z,Z],Me*4),te.set([C.x,C.y,C.z,K],Me*4),D.set([Q,J,ye,Ae?1:0],Me*4);for(let _e of["aFrom","aTo","aT"])Y.attributes[_e].needsUpdate=!0;return Ae&&ye>.45&&ie(C,.45+.75*ye,Q+J),Q+J}let he=(P,C,J)=>{let Z=Math.random()*6.283,K=C*(.3+.7*Math.random());return new U(P.x+Math.cos(Z)*K,J,P.z+Math.sin(Z)*K*.7)};function Oe(P,C,J,Z,K,ye,Ae){let Q=P,Me=le(.34,.6);for(let _e=0;_e<K;_e++){let be=_e===K-1,Le=he(Q,.2+1.1*Me,be&&ye?0:Q.y-.05),bt=Ae?Math.min(J+.28,1):Math.min(J+.1,.45);C=de(Q,Le,Me,J,bt,Z,be&&ye,C),Q=Le,J=bt,Z*=.72,Me*=.55}}let Ee=(P,C,J)=>{for(let Z=0;Z<C;Z++){let K=Math.sqrt(8*J*le(.15,1)/Fd),ye=he(P,.4+.5*K,0),Ae=ce(.25,1),Q=de(P,ye,K,.05,.38,Ae,!1,h+le(0,.16));Math.random()<.6&&Oe(ye,Q,.38,Ae*.7,2,!1,!1)}},We={r:2.36,y:2.95,tilt:1.25},$e={r:1.5,y:3.4},Re=P=>{let C=P?le(1.9,3.3):le(-.2,1.3);return new U(Math.cos(C)*We.r,We.y-Math.sin(C)*We.tilt,Math.sin(C)*We.r*.92)},He=P=>{H(An(P,.03,.97),k(le(.8,.9)));let C=b.y<-.02?(.28-e.position.y)/b.y:9;return new U().copy(e.position).addScaledVector(b,Math.min(C,13))};function Te(P,C,J){if(h-_<(J?.45:.8))return!1;_=h;let Z=O(P,C);l[u++%l.length].set(Z.x,Z.z,h,1),S("cold",.6),n(!1,J?.9:.5),N("y",J?1:.4),J&&I(!1,P);let K=$(!0),ye=O(K,.84),Ae=An(Z.distanceTo(ye)/14,.2,.34);return p.push([h+Ae,()=>{let[Q,Me]=X(ye);if(y.heat.set(Q,Me-.12,J?1:.5,0),S("hot",J?1:.5),Ee(ye,J?34:9,J?1.7:1.1),y.arrivals++,J)for(let _e=0;_e<16;_e++){let be=le(-.9,1),Le=new U(Math.cos(be)*$e.r,$e.y+Math.sin(be)*$e.r,.35),bt=le(.35,.95);de(Le,he(Le,.3+.9*bt,Math.max(Le.y-le(.5,2.4),.1)).setX(Le.x+le(.1,1.5)),bt,0,.42,ce(.2,.85),!1,h+.1*(be+.9)+le(0,.05))}}]),!0}function ht(P,C,J){if(h-g<(J?.45:.8))return!1;g=h;let Z=G(P,C),K=J?64:24;S("hot",.7),n(!0,J?.9:.6),N("x",J?1:.5),J&&I(!0,P);for(let Ae=0;Ae<K*.6;Ae++){let Q=le(.35,1.05),Me=he(Z,.5+1.5*Q,Math.max(Z.y-le(.4,2.6),.1));de(Z,Me,Q,0,.42,ce(.2,.9),!1,h+le(0,.05))}let ye=9;for(let Ae=0;Ae<K;Ae++){let Q=h+le(0,.09),Me=ce(.25,1),_e=Math.random();if(_e<.55){let be=le(.75,1.6),Le=de(Z,O($(!1),le(.8,.97)),be,.02,1,Me,!0,Q);ye=Math.min(ye,Le)}else if(_e<.8){let be=Re(Math.random()<.7),Le=de(Z,be,le(.45,1),.02,.45,Me,!1,Q);Oe(be,Le,.45,Me*.85,Math.random()<.5?1:2,!0,!0)}else{let be=He($(!1)),Le=de(Z,be,le(.9,1.5),.02,.62,Me,!1,Q);Oe(be,Le,.62,Me*.8,3,!1,!0)}}return p.push([Math.min(ye,h+.35),()=>{S("cold",.7),y.arrivals++}]),!0}let Pe=-9,Ve=-9,qe=-9;function dt(P,C,J){if(h-Pe<.45)return!1;Pe=h;let Z=P>y.seam;if(S(Z?"hot":"cold",.45),n(Z,.45),J){let K=G(P,C);for(let ye=0;ye<12;ye++){let Ae=le(.2,.46),Q=he(K,.5+1.6*Ae,K.y+(Z?le(-.9,.3):le(-.6,.35)));de(K,Q,Ae,Z?.03:.78,Z?.42:1,le(.6,1),!1,h+le(0,.025))}}if(H(P,C),b.y<-.05){let K=-e.position.y/b.y;K<14&&(f.copy(e.position).addScaledVector(b,K),l[u++%l.length].set(f.x,f.z,h,.55))}return!0}function lt(P,C=.6){if(h-Ve<.42)return!1;if(Ve=h,S(P?"hot":"cold",.75*C),L(P?"y":"x",.75*C),n(P,.5*C),P)Ee(O($(!0),.84),Math.round(9*C),1.1);else{let J=O($(!1),.86);l[u++%l.length].set(J.x,J.z,h,.7*C)}return!0}function Tt(P,C,J){let Z=P?"hot":"cold";if(x[Z]=Math.max(x[Z],.95*C),!!J&&(L(P?"y":"x",.35+.65*C),h-qe>(P?.34:1.25)))if(qe=h,n(P,.35+.4*C),P)Ee(Re(!1),3+Math.round(4*C),.9);else{let K=O($(!1),.85);ie(K,.5+.5*C)}}function W(){let P=Re(!1),C=O($(!1,.55),.85),J=2.1,Z=de(P,C,J,.04,1,1,!0);for(let K=1;K<5;K++)de(P,C,J,.04,1,1-.17*K,!1,h+.045*K);for(let K=0;K<2;K++)de(P,he(C,.7,0),J*le(.78,.94),.1,1,le(.3,.5),!0,h+le(.05,.3));S("hot",.35),p.push([Z,()=>{S("cold",.6),L("x",.5),n(!1,.5)}])}let Ht=new Pr(ix.map(P=>new U().fromArray(P)),!1,"centripetal"),pt=Array.from({length:121},(P,C)=>Ht.getPoint(C/120)),mt=[0,1].map(()=>{let P=new sn,C=new Float32Array(Tn*2*3),J=new Float32Array(Tn*2*2),Z=[];for(let Ae=0;Ae<Tn;Ae++)if(J.set([Ae/(Tn-1),-1,Ae/(Tn-1),1],Ae*4),Ae<Tn-1){let Q=Ae*2;Z.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)}P.setAttribute("position",new Ct(C,3)),P.setAttribute("aS",new Ct(J,2)),P.setIndex(Z),P.attributes.position.setUsage(bi);let K={...i,uHead:{value:0},uDir:{value:1},uK:{value:0},uLen:{value:1},uJoin:{value:.4}},ye=new Pt(P,new It({uniforms:K,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bn,side:hn,vertexShader:"attribute vec2 aS; varying vec2 vS; void main(){ vS = aS; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${$t} uniform float uHead, uDir, uK, uLen, uJoin; varying vec2 vS;
        void main(){ float place = mix(0.3, 1.0, smoothstep(uJoin - 0.12, uJoin + 0.03, vS.x)); float w = worldUv(gl_FragCoord.xy/uRes), b = (uHead - vS.x)*uDir*uLen;      // b: how far behind the head, in window widths
          float tail = b > 0.0 ? exp(-b*7.0) : exp(-b*b*9000.0), head = exp(-b*b*2600.0), x = vS.y;
          vec3 c = uPalA*(1.0 - w) + uHotColM*w + vec3(0.55, 0.08, 0.75)*4.0*w*(1.0 - w)*0.5;
          float line = exp(-x*x*260.0), glow = pow(max(1.0 - abs(x), 0.0), 3.0);
          float ends = smoothstep(0.0, 0.015, vS.x)*smoothstep(1.0, 0.985, vS.x);
          gl_FragColor = vec4((c*line*(4.0*tail + 0.14) + mix(c, vec3(1.0), 0.6)*line*head*7.0 + c*glow*(head*3.0 + tail*0.3))*uK*ends*place, 1.0); }`}));return ye.frustumCulled=!1,ye.renderOrder=13,ye.visible=!1,c.add(ye),{m:ye,u:K,pos:C,on:!1,t0:0,T:1,pts:null,key:"",back:!1,head:new U}}),Ue=P=>document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:P}));function Gt(P,C,J){(C>1.5||J>1.5)&&(C/=innerWidth,J/=innerHeight),C=An(Number(C)||0,.01,.99),J=An(Number(J)||0,.02,.98);let Z=/build|hot|right|metal/.test(P)?!0:/think|cold|left|piano/.test(P)?!1:C>y.seam,K=Z+":"+C.toFixed(2)+":"+J.toFixed(2);if(mt.some(_e=>_e.on&&_e.key===K&&h-_e.t0<_e.T*2))return!1;let ye=mt.find(_e=>!_e.on)||mt.reduce((_e,be)=>_e.t0<be.t0?_e:be),Ae=C*innerWidth,Q=J*innerHeight,Me=[...document.querySelectorAll(".pair__v")].find(_e=>{let be=_e.getBoundingClientRect();return Ae>=be.left-2&&Ae<=be.right+2&&Q>=be.top-2&&Q<=be.bottom+2})||null;return Object.assign(ye,{on:!0,wire:!1,t0:h,key:K,back:!1,fromHot:Z,x:C,y:J,el:Me,col:Me&&Me.closest(".col"),i0:-1}),ke(ye),ye.T=An(.35+ye.len*.85,.55,1.3),S(Z?"hot":"cold",.3),!0}let Ye=pt.map(()=>[0,0]);function ke(P){let C=[P.x,P.y],J=null,Z=innerWidth,K=innerHeight;if(P.el&&P.el.isConnected){let rt=P.el.getBoundingClientRect(),gt=(P.col||P.el).getBoundingClientRect(),Dt=rt.left-gt.left<=gt.right-rt.right,Ot=(rt.bottom-(P.el.closest(".pair--note")?5.5:8.5))/K,Sn=26,dn=rt.right;if(P.col)for(let Ci of P.col.querySelectorAll(".note__t, .sample, .pair__v")){let $n=Ci.getBoundingClientRect();$n.top<rt.bottom&&$n.bottom>0&&(dn=Math.max(dn,$n.right))}let gi=P.fromHot&&gt.left>Z*.3?!0:!P.fromHot&&gt.right<Z*.7?!1:Dt;C=[(gi?rt.right:rt.left)/Z,Ot],J=[gi?Math.max(gt.left-Sn,5)/Z:Math.min(dn+Sn,Z-5)/Z,Ot]}else J=[An(C[0]+(P.fromHot?-.04:.04),.01,.99),C[1]];pt.forEach((rt,gt)=>{let Dt=X(rt);Ye[gt][0]=Dt[0],Ye[gt][1]=Dt[1]});let ye=rt=>{let gt=0,Dt=9;for(let Ot=0;Ot<121;Ot++){let Sn=Math.abs(Ye[Ot][0]-rt);Sn<Dt&&(Dt=Sn,gt=Ot)}return gt};if(P.i0<0){let rt=P.fromHot?-1:1;P.i0=ye(An(J[0]+rt*.07,.05,.95)),P.i1=ye($(!P.fromHot,.7))}let Ae=12,Q=30,Me=Tn-Ae-Q,_e=P.pts||(P.pts=Array.from({length:Tn},()=>[0,0])),be=Ye[P.i0],Le=P.i1>P.i0?1:-1,bt=Ye[An(P.i0+4*Le,0,120)],yt=Math.hypot(bt[0]-be[0],bt[1]-be[1])||1,Jt=.45*Math.abs(J[1]-be[1]),Qt=Math.sign(J[0]-C[0])||(P.fromHot?-1:1),Hn=[J[0]+Qt*.03,J[1]],an=[be[0]-(bt[0]-be[0])/yt*.035,be[1]-(bt[1]-be[1])/yt*.035+Jt*.5];for(let rt=0;rt<Ae;rt++){let gt=rt/Ae;_e[rt][0]=C[0]+(J[0]-C[0])*gt,_e[rt][1]=C[1]+(J[1]-C[1])*gt}for(let rt=0;rt<Q;rt++){let gt=rt/Q,Dt=1-gt;for(let Ot=0;Ot<2;Ot++)_e[Ae+rt][Ot]=J[Ot]*Dt*Dt*Dt+Hn[Ot]*3*Dt*Dt*gt+an[Ot]*3*Dt*gt*gt+be[Ot]*gt*gt*gt}for(let rt=0;rt<Me;rt++){let gt=P.i0+(P.i1-P.i0)*rt/(Me-1),Dt=Math.min(Math.floor(gt),119),Ot=gt-Dt;_e[Ae+Q+rt][0]=Ye[Dt][0]+(Ye[Dt+1][0]-Ye[Dt][0])*Ot,_e[Ae+Q+rt][1]=Ye[Dt][1]+(Ye[Dt+1][1]-Ye[Dt][1])*Ot}let Rn=P.S||(P.S=new Float32Array(Tn));Rn[0]=0;for(let rt=1;rt<Tn;rt++)Rn[rt]=Rn[rt-1]+Math.hypot(_e[rt][0]-_e[rt-1][0],(_e[rt][1]-_e[rt-1][1])/e.aspect);P.len=Math.max(Rn[Tn-1],.05);for(let rt=0;rt<Tn;rt++)Rn[rt]/=P.len;P.join=Rn[Ae+Q],P.exit=Rn[Ae]}function I(P,C){let J=mt.find(Ae=>!Ae.on)||mt.find(Ae=>Ae.wire)||null;if(!J)return!1;let Z=0,K=9;for(let Ae=0;Ae<121;Ae+=2){let Q=X(pt[Ae]),Me=Math.abs(Q[0]-C);Me<K&&(K=Me,Z=Ae)}let ye=X(pt[Z]);return Object.assign(J,{on:!0,wire:!0,t0:h,key:"w"+h,back:!1,fromHot:P,x:An(ye[0],.01,.99),y:An(ye[1],.02,.98),el:null,col:null,i0:-1}),ke(J),J.T=An(.12+J.len*.4,.2,.3),!0}function M(P){let C=$(P,.5),J=O(C,.86);S(P?"hot":"cold",.75),l[u++%l.length].set(J.x,J.z,h,.7),ie(J,.8,h+.12);let Z=0,K=9;for(let Q=0;Q<121;Q+=2){let Me=Math.abs(X(pt[Q])[0]-C);Me<K&&(K=Me,Z=Q)}let[ye,Ae]=X(pt[Z]);return T.t0=h,T.hot=P,T.p.copy(pt[Z]),y.bloom.x=ye,y.bloom.y=Ae,N(P?"y":"x"),!0}let ee={play:[.405,.5,-1.9,3.5,1.5],risk:[.41,.33,-2.5,4.75,1.9],making:[.375,.66,-2.5,1.7,2],people:[.595,.5,1.9,3.5,1.5],selling:[.59,.33,2.4,5.1,1.9],hosting:[.625,.66,2.5,1.7,2]},ne=Object.keys(ee);Object.assign(ee,{arena:ee.play,slit:ee.risk,frame:ee.making,hall:ee.people,stair:ee.selling,steps:ee.hosting});let ae={on:!1,k:0,until:0,name:null,hot:!1,p:new U(0,3.4,1.6),to:new U(0,3.4,1.6),c:new U};function Ne(P,C,J=.7,Z=!1){if(P==null||P===!1||P==="")return ae.on=!1,ae.name=null,!1;let K=String(typeof P=="object"&&P.dataset?P.dataset.skill||P.dataset.place||P.id||P.textContent:P).trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)[0]||"";if(/^\d+$/.test(K)&&(K=ne[(Number(K)+ne.length*9)%ne.length]),!ee[K]){let _e=0;for(let be of K)_e=(_e*31+be.charCodeAt(0))%997;K=ne[_e%ne.length]}if(K===ae.name&&ae.on)return ae.until=Z?1/0:h+6,!1;let ye=ee[K],Ae=ye[0]>.5,Q=/build|hot|right|metal/.test(C||"")?!0:/think|cold|left|piano/.test(C||"")?!1:Ae,Me=Q===Ae?ye[0]:1-ye[0];return s(Me,ye[1],ae.to)||ae.to.set(Q===Ae?ye[2]:-ye[2],ye[3],ye[4]),ae.k<.03&&ae.p.copy(ae.to),Object.assign(ae,{on:!0,name:K,hot:Q,until:Z?1/0:h+6}),J>0&&lt(Q,J),!0}let Ie=-99,pe=()=>h-Ie<8?!1:(Ie=h,!0);function ve(P){n(P.fromHot,.8),N(P.fromHot?"x":"y");let[C,J]=P.pts[Tn-1];if(P.back=!0,y.arrivals++,T.t0=h,T.hot=!P.fromHot,T.p.lerpVectors(pt[Math.floor(P.i1)],pt[Math.floor(P.i1)],0),y.bloom.x=C,y.bloom.y=J,S(P.fromHot?"cold":"hot",1),P.fromHot){let Z=O(An(C,.04,.96),.84);l[u++%l.length].set(Z.x,Z.z,h,.8);for(let K=0;K<12;K++)de(T.p,O(An(C+le(-.07,.07),.02,.98),le(.8,.95)),le(.75,1.3),.7,1,ce(.2,.8),!0,h+le(0,.25))}else{y.heat.set(C,J+.06,1,0);for(let Z=0;Z<20;Z++){let K=le(.5,1.2);de(T.p,he(T.p,.3+.7*K,Math.max(T.p.y-le(1.2,3),0)),K,.05,.42,ce(.2,.9),!1,h+le(0,.25))}}Ue({from:P.fromHot?"build":"think",to:P.fromHot?"think":"build",x:C,y:J})}let we=null,Fe=null,F=new U,ge=(P,C)=>`rgba(${[P.x,P.y,P.z].map(J=>Math.round(255*Math.pow(An(J),.4545))).join(",")},${C.toFixed(3)})`;function Se(P){if(!P.length){we&&we.style.display!=="none"&&(Fe.clearRect(0,0,we.width,we.height),we.style.display="none");return}we||(we=document.createElement("canvas"),we.setAttribute("aria-hidden","true"),we.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;mix-blend-mode:screen",document.body.append(we),Fe=we.getContext("2d"));let C=innerWidth,J=innerHeight;(we.width!==C||we.height!==J)&&(we.width=C,we.height=J),we.style.display="block",Fe.clearRect(0,0,C,J),Fe.lineCap="round";for(let{r:Z,f:K,fade:ye,back:Ae}of P){let Q=Z.fromHot?i.uHotColM.value:F.copy(i.uPalA.value).multiplyScalar(.7).addScalar(.22),Me=Z.exit+(Z.join-Z.exit)*.7;for(let _e=0;_e<Tn-1&&Z.S[_e]<Me;_e++){let be=Z.S[_e],Le=(K-be)*(Ae?-1:1)*Z.len,bt=(Le>0?Math.exp(-Le*9):Math.exp(-Le*Le*9e3))*(1-us((be-Z.exit)/(Me-Z.exit)))*ye;if(bt<.02)continue;let yt=Z.pts[_e],Jt=Z.pts[_e+1],Qt=Math.exp(-Le*Le*1500);for(let[Hn,an]of[[8,.08],[2,.7]])Fe.strokeStyle=ge(Q,an*bt),Fe.lineWidth=Hn,Fe.beginPath(),Fe.moveTo(yt[0]*C,yt[1]*J),Fe.lineTo(Jt[0]*C,Jt[1]*J),Fe.stroke();Qt>.3&&(Fe.strokeStyle=`rgba(255,255,255,${(.6*Qt*bt).toFixed(3)})`,Fe.lineWidth=2,Fe.beginPath(),Fe.moveTo(yt[0]*C,yt[1]*J),Fe.lineTo(Jt[0]*C,Jt[1]*J),Fe.stroke())}}}let Ce=i.uLamp.value,B=i.uLampC.value;function j(P,C,J,Z,K){P<h-1&&(E.x=E.y=A.x=A.y=-9,p.length=0,_=g=-9),h=P,y.seam=J;for(let Q=p.length-1;Q>=0;Q--)p[Q][0]<=h&&p.splice(Q,1)[0][1]();let ye=h-Ie<5.2&&h>=Ie?.34*Math.pow(Math.sin(Math.PI*(h-Ie)/5.2),2):0;for(let Q of["cold","hot"])R[Q]+=(x[Q]-R[Q])*(1-Math.exp(-C*(x[Q]>R[Q]?7:3))),x[Q]*=Math.exp(-C*1.5),y[Q]=R[Q]+ye;y.heat.z*=Math.exp(-C*1.5),y.breath=ye,ae.on&&h>ae.until&&(ae.on=!1,ae.name=null),ae.on&&S(ae.hot?"hot":"cold",.22),ae.k+=((ae.on?1:0)-ae.k)*(1-Math.exp(-C/(ae.on?.16:.3))),ae.k<.002&&(ae.k=0),ae.p.lerp(ae.to,1-Math.exp(-C*7)),y.look=ae.k,y.lookX=ae.p.x;for(let Q of["x","y"]){let Me=h-E[Q]<.55?z[Q]:0;y.answer[Q]+=(Me-y.answer[Q])*(1-Math.exp(-C*(Me>y.answer[Q]?11:2.2))),y.answer[Q]<.002&&(y.answer[Q]=0),y.answerT[Q]=Math.min(h-A[Q],9)}let Ae=[];mt.forEach((Q,Me)=>{if(Q.m.visible=Q.on,Ce[Me+1].w=0,!Q.on)return;let _e=(h-Q.t0)/Q.T;_e>=1&&!Q.back&&(Q.wire?Q.back=!0:ve(Q));let be=Q.wire?_e<1?.04+.96*_e:1:_e<1?us(.06+.94*_e):1-us((_e-1)/1.15),Le=Q.wire?_e<1?.8:.8*(1-us((_e-1)/1.2)):_e<1?1:.7*(1-us((_e-1.8)/.4));if(_e>2.2){Q.on=!1,Q.wire=!1,Q.m.visible=!1;return}ke(Q),!Q.wire&&be<Q.join+.2&&Ae.push({r:Q,f:be,fade:Le,back:_e>=1}),Q.u.uHead.value=be,Q.u.uDir.value=_e<1||Q.wire?1:-1,Q.u.uK.value=Le,Q.u.uLen.value=Q.len,Q.u.uJoin.value=Q.join;let bt=20*t()/Z,yt=Q.pts,Jt=Q.m.geometry.attributes.aS;for(let an=0;an<Tn;an++){let Rn=yt[Math.max(an-1,0)],rt=yt[Math.min(an+1,Tn-1)],gt=(rt[0]-Rn[0])*e.aspect,Dt=Rn[1]-rt[1],Ot=Math.hypot(gt,Dt)||1,Sn=-Dt/Ot/e.aspect*bt*2,dn=gt/Ot*bt*2,gi=yt[an][0]*2-1,Ci=1-yt[an][1]*2;Q.pos.set([gi-Sn,Ci-dn,0,gi+Sn,Ci+dn,0],an*6),Jt.array[an*4]=Jt.array[an*4+2]=Q.S[an]}Q.m.geometry.attributes.position.needsUpdate=!0,Jt.needsUpdate=!0;let Qt=0;for(;Qt<Tn-2&&Q.S[Qt+1]<be;)Qt++;Q.head.copy(G(yt[Qt][0],yt[Qt][1]));let Hn=us((yt[Qt][0]-J)/.3+.5);Ce[Me+1].set(Q.head.x,Q.head.y,Q.head.z+.6,40*o*Le*us((be-Q.exit)/Math.max(Q.join-Q.exit,.01))),B[Me+1].copy(i.uPalA.value).lerp(i.uHotColM.value,Hn)});{let Q=h-T.t0,Me=Q>0&&Q<4?(1-Math.exp(-Q*5))*Math.exp(-Q*1.25)*1.5:0;y.bloom.z=Me,y.bloom.w=T.hot?1:0;let _e=55*o*Me,be=90*o*ae.k*(.9+.1*Math.sin(h*1.3)),Le=_e+be>1e-4?be/(_e+be):0,bt=us((X(ae.p)[0]-J)/.3+.5);ae.c.copy(i.uPalA.value).multiplyScalar(.6).addScalar(.3).lerp(F.copy(i.uHotColM.value).multiplyScalar(.5).add(f.set(.55,.26,.1)),bt),f.set(T.p.x,T.p.y-.3,T.p.z+.9).lerp(ae.p,Le),Ce[5].set(f.x,f.y,f.z,_e+be),B[5].copy(T.hot?i.uHotColM.value:i.uPalA.value).lerp(ae.c,Le)}Se(Ae)}return{group:c,state:y,touch:Te,strike:ht,link:Gt,echo:M,show:Ne,breathe:pe,feel:dt,cue:lt,hold:Tt,drift:W,update:j,get busy(){return p.length>0||ae.k>.01||y.answer.x+y.answer.y>.01||mt.some(P=>P.on)||y.cold>.02||y.hot>.02||y.heat.z>.02||y.bloom.z>.02}}}var Od="builderguy.lit",Bd=1600,zd=.3,sx=`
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
}`,rx="uniform vec4 uEn, uEnO; varying vec2 vQ; void main(){ vQ = position.xy*7.0; vec4 c = viewMatrix*vec4(uEnO.xyz, 1.0); c.xy += vQ; gl_Position = uEn.x < 0.0 || uEn.x > 0.9 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix*c; }",ax=`uniform vec4 uEn; uniform vec3 uTint; varying vec2 vQ;
void main(){ float r = length(vQ), t = uEn.x, R = 20.0*pow(t/0.95, 1.1765), w = 0.10 + 0.22*R, q = (r - R)/w;
  float gutter = 1.0 - 0.6*exp(-pow((t - 0.13)/0.035, 2.0)), flash = smoothstep(0.0, 0.016, t)*exp(-t*6.5)*gutter;
  vec3 c = uTint*(flash*(0.9*exp(-r*r*1.1) + 0.05/(0.02 + r*r)*exp(-r*0.9)) + 0.16*exp(-q*q)*exp(-t*5.5)) + vec3(1.0)*flash*2.2*exp(-r*r*55.0);
  gl_FragColor = vec4(c*(1.0 - smoothstep(5.0, 7.0, r)), 1.0); }`,ox={ring:[.035,.42,.5,.9,.3],room:[.055,.05,.2,1.6,0],strings:[.07,.2,.4,1.6,0],dust:[.45,0,1,.3,0]},Qr=i=>Number(i).toFixed(4);function kd(i,e={}){let t={uEn:{value:new it(-1,0,0,0)},uEnO:{value:new it(0,3.4,0,0)},uEnInv:{value:new Et},uEnRes:{value:new Qe(1,1)}},n={lit:!1,t:-1,s:0},s=null,r=null,a=null,o=0,c=0,l=()=>{i.dataset.lit="1";try{sessionStorage.setItem(Od,"1")}catch{}},d=()=>{t.uEn.value.z=1,a&&(a.removeFromParent(),a.geometry.dispose(),a.material.dispose(),a=null)},h=()=>scrollY>innerHeight*zd,u=!1;try{u=!!sessionStorage.getItem(Od)}catch{}e.lit===!0||e.lit!==!1&&(u||i.dataset.lit==="1"||h())?(n.lit=!0,i.dataset.lit="1",d()):i.dataset.lit="0";function m(L){let N=document.getElementById("light");if(!(!N||document.activeElement!==N)){if(L==="key"){let k=N.closest("section")?.querySelector("h1, h2");if(k){k.hasAttribute("tabindex")||(k.tabIndex=-1),k.style.outline="none",k.focus({preventScroll:!0});return}}N.blur()}}let v=new U,_=new U,g=new Fn,p=new Bi;function x(L,N,k){if(n.lit)return;if(n.lit=!0,l(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:Bd,by:k}})),m(k),!s){d();return}let{camera:H,core:O,sim:G,shared:X}=s,$=O.uniforms.uOrigin.value,ie=t.uEnO.value;ie.set($.x,$.y-1.2,$.z,0),L!==void 0&&(v.set(L/innerWidth*2-1,1-N/innerHeight*2,.5).unproject(H),p.origin.copy(H.position),p.direction.copy(v).sub(H.position).normalize(),p.intersectPlane(g.setFromNormalAndCoplanarPoint(H.getWorldDirection(_),$),v)&&(v.sub($),v.length()>5.5&&v.setLength(5.5),ie.set($.x+v.x,Math.max($.y+v.y,.2),$.z+v.z,0)));let Y=G.imp[G.impNext];G.impNext=(G.impNext+1)%G.imp.length,v.set($.x-ie.x,$.y-ie.y,$.z-ie.z),v.length()<.2&&v.set(0,1,0),Y.pos.copy($).addScaledVector(v.normalize(),-1.35),Y.vel.copy(v).multiplyScalar(.55),Y.t0=G.t+.1,Y.amp=1,G.rate=Math.max(G.rate,G.base+1.5);{let te=X.uCoreScr.value.x,D=Math.min(Math.max(((L===void 0?te*innerWidth:L)/innerWidth-s.seam())*5+.5,0),1),me=X.uPalA.value,le=X.uHotColM.value,ce=3.2*D*(1-D),de=r.value.set(me.x+(le.x-me.x)*D,me.y+(le.y-me.y)*D,me.z+(le.z-me.z)*D);de.lerp(v.set(.95,.8,.72).multiplyScalar(Math.max(de.x,de.y,de.z)),ce)}let se=X.uWave.value;se[se.length-1].set(ie.x,ie.z,X.uTime.value+.34,.9),c=s.post.comp.uBloom.value,n.t=0,o=performance.now(),s.wake(Bd+900)}let S=/^(Shift|Control|Alt|Meta|CapsLock|Escape|Fn|Dead)$/;function T(L){if(n.lit)return y();if(L.type==="keydown"){if(S.test(L.key)||L.metaKey||L.ctrlKey||L.altKey)return;let H=document.activeElement,O=H&&H!==document.body&&H.getBoundingClientRect(),G=O&&O.width&&O.bottom>0&&O.top<innerHeight;return x(G?O.left+O.width/2:void 0,G?O.top+O.height/2:void 0,"key"),y()}if(L.button||L.type==="pointerdown"!=(L.pointerType==="mouse")&&L.type!=="click")return;let N=L.clientX,k=L.clientY;if(L.type==="click"&&!L.detail&&L.target.getBoundingClientRect){let H=L.target.getBoundingClientRect();N=H.left+H.width/2,k=H.top+H.height/2}x(N,k,L.type==="click"&&!L.detail?"key":"press"),y()}let R=["pointerdown","pointerup","click","keydown"],y=()=>{for(let L of R)document.removeEventListener(L,T,!0);removeEventListener("scroll",f)};function f(){!n.lit&&!s&&h()&&(x(void 0,void 0,"scroll"),y())}if(!n.lit){for(let L of R)document.addEventListener(L,T,{capture:!0,passive:!0});addEventListener("scroll",f,{passive:!0})}let b=new Qe;function E(L,N){L.traverse(k=>{let H=k.material;if(!H||!H.isShaderMaterial||H.userData.entry||!/void\s+main\s*\(/.test(H.fragmentShader))return;let[O,G,X,$,ie]=ox[N],Y=/gl_FragDepth/.test(H.fragmentShader)?"gl_FragDepth":"gl_FragCoord.z";H.userData.entry=!0,H.uniforms={...H.uniforms,...t},H.fragmentShader=H.fragmentShader.replace(/void\s+main\s*\(/,"void enMain(")+sx.replace(/EN_LO/g,Qr(O)).replace(/EN_HI/g,Qr(G)).replace(/EN_CREST/g,Qr($)).replace(/EN_EMBER/g,Qr(ie)).replace(/EN_T/g,Qr(X)).replace(/EN_Z/g,Y),H.needsUpdate=!0;let se=k.onBeforeRender;k.onBeforeRender=function(te,D,me,...le){if(t.uEn.value.z<.5){let ce=te.getRenderTarget();ce?t.uEnRes.value.set(ce.width,ce.height):t.uEnRes.value.copy(te.getDrawingBufferSize(b)),t.uEnInv.value.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse).invert(),H.uniformsNeedUpdate=!0}se.call(this,te,D,me,...le)}})}function A(L){s=L;for(let[N,k]of L.kinds)E(N,k);if(!n.lit){r={value:new U(1,1,1)};let N=new Pt(new zi(2,2),new It({uniforms:{uEn:t.uEn,uEnO:t.uEnO,uTint:r},vertexShader:rx,fragmentShader:ax,transparent:!0,depthTest:!1,depthWrite:!1,blending:Bn}));N.frustumCulled=!1,N.renderOrder=50,L.scene.add(N),a=N}h()&&(n.lit=!0,l(),d(),y())}function z(L){let N=t.uEn.value;if(N.z>.5||!s)return;let k=performance.now(),H=L||Math.min((k-o)/1e3,.05);o=k,N.w=s.shared.uTime.value;let O=Math.min(Math.max(scrollY/(innerHeight*zd),0),1);O>n.s&&(n.s=L?Math.min(n.s+(O-n.s)*(1-Math.exp(-H*9))+.002,O):O),n.t>=0&&(n.t+=H,s.post.comp.uBloom.value=c*(1+1.3*Math.exp(-Math.pow((n.t-.3)/.16,2)))),N.x=n.t,N.y=n.s,n.s>=.999&&!n.lit&&(n.lit=!0,l(),y(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:0,by:"scroll"}})),m("scroll")),(n.t>2.3||n.s>=.999&&n.t<0)&&(n.t>=0&&(s.post.comp.uBloom.value=c),d())}return{enter:A,dress:E,frame:z,light:x,get lit(){return n.lit},state:()=>({lit:n.lit,t:+n.t.toFixed(3),s:+n.s.toFixed(3),settled:t.uEn.value.z>.5})}}async function Hd(i){let e=new Uint8Array(i),t=new DataView(i),n=8,s=0,r=0,a=0,o=0,c=[];for(;n<e.length;){let _=t.getUint32(n),g=String.fromCharCode(e[n+4],e[n+5],e[n+6],e[n+7]);if(g==="IHDR"){if(s=t.getUint32(n+8),r=t.getUint32(n+12),a=e[n+16],o=e[n+17],e[n+20])throw new Error("interlaced png")}else if(g==="IDAT")c.push(e.subarray(n+8,n+8+_));else if(g==="IEND")break;n+=12+_}if(o!==0||a!==16&&a!==8)throw new Error("png16: expected greyscale 8 or 16 bit, got type "+o+" depth "+a);let l=new Uint8Array(await new Response(new Blob(c).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),d=a/8,h=s*d,u=new Uint16Array(s*r),m=new Uint8Array(h),v=new Uint8Array(h);for(let _=0,g=0;_<r;_++){let p=l[g++];for(let x=0;x<h;x++){let S=x>=d?m[x-d]:0,T=v[x],R=x>=d?v[x-d]:0,y=l[g++],f=0;if(p===1)f=S;else if(p===2)f=T;else if(p===3)f=S+T>>1;else if(p===4){let b=Math.abs(T-R),E=Math.abs(S-R),A=Math.abs(S+T-2*R);f=b<=E&&b<=A?S:E<=A?T:R}m[x]=y+f&255}if(a===16)for(let x=0;x<s;x++)u[_*s+x]=m[2*x]<<8|m[2*x+1];else for(let x=0;x<s;x++)u[_*s+x]=m[x]*257;v.set(m)}return{width:s,height:r,data:u}}var lx=6,cx=new ws,ta=typeof createImageBitmap=="function",ux=ta?(async()=>{try{let i=Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAACCAAAAAC86un7AAAADElEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC"),r=>r.charCodeAt(0)),e=await createImageBitmap(new Blob([i],{type:"image/png"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=document.createElement("canvas");t.width=1,t.height=2;let n=t.getContext("2d");n.drawImage(e,0,0),e.close();let s=n.getImageData(0,0,1,2).data;return s[0]<90&&s[4]>160}catch{return!1}})():Promise.resolve(!1),Rs=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(e.status+" "+i);return e};async function As(i,{nearest:e=!1,mips:t=!1,crew:n=!1,most:s=!1}={}){let r=null;if(n){let a=await qd(i,{most:s}).catch(o=>{if(/^Error: \d/.test(String(o)))throw o;return null});a&&(r=new qn(a.data,a.w,a.h,pn,En),r.userData.most=a.most,r.needsUpdate=!0)}if(!r&&ta&&!await ux&&(ta=!1),!r&&ta){let a=await(await Rs(i)).blob();try{r=new bn(await createImageBitmap(a,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})),r.flipY=!1,r.needsUpdate=!0;let o=r.image;r.onUpdate=()=>{o.close(),r.onUpdate=null}}catch{ta=!1,r=null}}return r||(r=await cx.loadAsync(i),r.flipY=!0),r.colorSpace=mn,r.generateMipmaps=t,r.minFilter=t?zn:e?Ft:qt,r.magFilter=e?Ft:qt,r.wrapS=r.wrapT=jn,r}async function na(i,e){let t=(m,v)=>{if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(m,v);let _=document.createElement("canvas");return _.width=m,_.height=v,_},n=(m,v)=>t(m,v).getContext("2d",{willReadFrequently:!0});if(na.honest===void 0){let m=n(32,32),v=m.createImageData(32,32);for(let g=0;g<4096;g++)v.data[g]=g%4===3?255:g*37&255;m.putImageData(v,0,0);let _=m.getImageData(0,0,32,32).data;na.honest=_.every((g,p)=>g===v.data[p])}if(!na.honest)return null;let s=await createImageBitmap(i,{premultiplyAlpha:"none",colorSpaceConversion:"none"}),r=s.width,a=s.height,o=n(r,a);o.drawImage(s,0,0),s.close&&s.close();let c=o.getImageData(0,0,r,a).data,l=48,d=30;if(e.depth){let{near:m,far:v,recip:_}=e.depth,g=1/v,p=1/m-1/v,x=new Float32Array(65536),S=new Uint32Array(x.buffer),T=new Uint16Array(65536),R=new Uint16Array(r*a);for(let L=0;L<65536;L++){let N=L/65535;x[L]=_?1/(g+N*p):m+N*(v-m),T[L]=(S[L]>>>23)-112<<10|S[L]>>>13&1023}let y=new Float32Array(l*d),f=new Uint16Array(l*d),b=96,E=60,A=new Float32Array(b*E),z=new Uint16Array(b*E);for(let L=0;L<a;L++){let N=(a-1-L)*r,k=L*r,H=Math.floor(L*d/a)*l;for(let O=0;O<r;O++){let G=(N+O)*4,X=c[G]<<8|c[G+1];if(R[k+O]=T[X],!(O&3)&&!(L&3)){let $=H+Math.floor(O*l/r);y[$]+=x[X],f[$]++}}}for(let L=0;L<y.length;L++)y[L]/=Math.max(f[L],1);for(let L=0;L<a;L+=2)for(let N=0;N<r;N+=2){let k=(L*r+N)*4,H=Math.floor(L/a*E)*b+Math.floor(N/r*b);A[H]+=1/x[c[k]<<8|c[k+1]],z[H]++}for(let L=0;L<A.length;L++)A[L]=Math.max(A[L]/Math.max(z[L],1),1/19);return{data:R,w:r,h:a,soft:{w:l,h:d,z:y},grid:A}}let h=new Uint8Array(r*a*4);for(let m=0;m<a;m++)h.set(c.subarray((a-1-m)*r*4,(a-m)*r*4),m*r*4);let u=null;if(e.most){u=new Uint8Array(l*d);for(let m=0;m<a;m++){let v=Math.floor(m*d/a)*l;for(let _=0;_<r;_++){let g=v+Math.floor(_*l/r),p=h[(m*r+_)*4];p>u[g]&&(u[g]=p)}}}return{data:h,w:r,h:a,most:u}}var ia=[],hr=new Map,hx=0,Wd=typeof Worker>"u";function dx(i){if(ia[i])return ia[i];let e=URL.createObjectURL(new Blob([`const unfold=${na.toString()};onmessage=async(e)=>{const{id,blob,o}=e.data;try{const r=await unfold(blob,o);postMessage({id,r},r?[r.data.buffer]:[])}catch(x){postMessage({id,x:String(x)})}}`],{type:"text/javascript"})),t=new Worker(e),n=()=>{Wd=!0;for(let s of hr.values())s.bad(new Error("worker"));hr.clear()};return t.onmessage=s=>{let r=hr.get(s.data.id);hr.delete(s.data.id),r&&(s.data.x?r.bad(new Error(s.data.x)):r.good(s.data.r))},t.onerror=n,ia[i]=t}var fx=Math.min(4,Math.max((navigator.hardwareConcurrency||4)-1,1));async function qd(i,e){let t=await(await Rs(i)).blob();if(!Wd)try{let n=hx++;return await new Promise((s,r)=>{hr.set(n,{good:s,bad:r}),dx(n%fx).postMessage({id:n,blob:t,o:e})})}catch{}return na(t,e)}var px=()=>{if(!hr.size){for(let i of ia)i&&i.terminate();ia.length=0}},mx=()=>new Promise(i=>setTimeout(i,0));async function Vd(i,e,t,n){let s=new Uint16Array(i*e),r=n.near,a=n.far,o=/recip/i.test(n.encoding||""),c=1/a,l=1/r-1/a;for(let h=0;h<e;h++){let u=(e-1-h)*i,m=h*i;for(let v=0;v<i;v++){let _=t(u+v)/65535,g=o?1/(c+_*l):r+_*(a-r);s[m+v]=Fr.toHalfFloat(g)}h%60===59&&await mx()}let d=new qn(s,i,e,bs,vn);return d.generateMipmaps=!0,d.minFilter=zn,d.magFilter=qt,d.needsUpdate=!0,d.colorSpace=mn,d}var ea=null;function gx(i,e,t){let n=e.image.width,s=e.image.height,r=new un(n,s,{format:bs,type:vn,depthBuffer:!1,generateMipmaps:!0,minFilter:zn,magFilter:qt});if(r.texture.colorSpace=mn,!ea){let u=new sn;u.setAttribute("position",new Ct(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),ea=new Pt(u,new It({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uA:{value:0},uB:{value:1},uRecip:{value:1}},vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; uniform float uA, uB, uRecip; void main(){ vec2 c = floor(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rg*255.0 + 0.5); float v = uA + uB*(c.x*256.0 + c.y)/65535.0; gl_FragColor = vec4(uRecip > 0.5 ? 1.0/v : v, 0.0, 0.0, 1.0); }"})),ea.frustumCulled=!1}let a=ea.material.uniforms,o=/recip/i.test(t.encoding||""),c=i.getRenderTarget();a.t.value=e,a.uRecip.value=o?1:0,a.uA.value=o?1/t.far:t.near,a.uB.value=o?1/t.near-1/t.far:t.far-t.near,i.setRenderTarget(r);let l=i.getContext(),d=l.checkFramebufferStatus(l.FRAMEBUFFER)===l.FRAMEBUFFER_COMPLETE;if(d&&i.render(ea,new ki),i.setRenderTarget(c),a.t.value=null,e.dispose(),!d)return r.dispose(),null;let h=r.texture;return h.addEventListener("dispose",()=>r.dispose()),h}async function Xd(i,e,t,n=!1){if(n&&e.packing==="rg8"){let r=await qd(i,{depth:{near:e.near,far:e.far,recip:/recip/i.test(e.encoding||"")}}).catch(a=>{if(/^Error: \d/.test(String(a)))throw a;return null});if(r){let a=new qn(r.data,r.w,r.h,bs,vn);return a.userData.soft=r.soft,a.userData.grid=r.grid,a.generateMipmaps=!0,a.minFilter=zn,a.magFilter=qt,a.needsUpdate=!0,a.colorSpace=mn,a}}if(t&&e.packing==="rg8"){let r=await As(i,{nearest:!0}),a=r.image&&r.image.width>0?gx(t,r,e):null;if(a)return a}if(e.packing==="rg8"||/\.webp$/i.test(i)){let r=await createImageBitmap(await(await Rs(i)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),a=document.createElement("canvas");a.width=r.width,a.height=r.height;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(r,0,0);let c=o.getImageData(0,0,r.width,r.height).data;return Vd(r.width,r.height,l=>c[l*4]<<8|c[l*4+1],e)}let s=await Hd(await(await Rs(i)).arrayBuffer());return Vd(s.width,s.height,r=>s.data[r],e)}async function Gd(i,e,t,{small:n=!1,keepMirror:s=!1,lean:r=!1,large:a=!1,renderer:o=null,crew:c=!1,slow:l=!1}={}){let d=e.files||{},h=E=>!!d[E],u=E=>i+t+(n&&l&&d[E].tiny||(n||r&&/_(light\d|alpha|masks)$/.test(E))&&d[E].half||a&&d[E].large||d[E].file),m=e.lightGroups&&e.lightGroups.order||[],v=Math.min(Math.ceil(m.length/3),lx),_=(E,A)=>Promise.all(Array.from({length:v},(z,L)=>h(`${E}_light${L+1}`)?As(u(`${E}_light${L+1}`),{mips:A,crew:c}):null)),g=e.depth||{near:3,far:80},p=async E=>{let[A,z,L,N,k,H,O]=await Promise.all([_(E),h(E+"_depth")?Xd(u(E+"_depth"),g,o,c):null,h(E+"_normal")&&!(n&&d[E+"_normal"].late)?As(u(E+"_normal"),{crew:c}):null,h(E+"_tint")&&!(n&&d[E+"_tint"].late)?As(u(E+"_tint"),{crew:c}):null,h(E+"_masks")?As(u(E+"_masks"),{crew:c,most:!0}):null,h(E+"_alpha")?As(u(E+"_alpha"),{crew:c,most:!0}):null,null]),G=/^(switch|blade)_?(\d)$/.exec(E);return{name:E,light:A,depth:z,normal:L,tint:N,masks:k,alpha:H,wet:O,rect:G&&e.layers&&e.layers.blade&&e.layers.blade.rect_uv?e.layers.blade.rect_uv:null,wetInMasks:!!(e.masks&&e.masks.A&&/wet/i.test(e.masks.A)),position:G?Number(G[2]):-1}},x=Object.keys(d).filter(E=>/_light1$/.test(E)&&!(n&&d[E].late)).map(E=>E.replace(/_light1$/,"")).filter(E=>E!=="mirror"),S=e.layers&&Array.isArray(e.layers.order)?e.layers.order:null,T=E=>S&&S.includes(E)?S.indexOf(E):/^far/.test(E)?10:/^mid/.test(E)?20:E==="base"?30:/^(switch|blade)_?\d/.test(E)?40:/^(fg|fore)/.test(E)?60:50;x.sort((E,A)=>T(E)-T(A));let[R,y]=await Promise.all([Promise.all(x.map(p)),!s&&h("mirror_light1")?_("mirror",!0):null]),f=R[0]&&R[0].light[0]&&R[0].light[0].image,b=[...R.flatMap(E=>[...E.light,E.depth,E.normal,E.tint,E.masks,E.alpha,E.wet]),...y||[]].filter(Boolean);return{layers:R,mirror:y,textures:b,images:v,size:f?[f.width,f.height]:e.size}}async function vx(i,e,t,n,s,r){let a=e.files||{},o=[],c=e.depth||{near:3,far:80},l=new Map;for(let h of Object.keys(a)){let u=a[h],m=/^(.+)_(light(\d)|depth|normal|tint|masks|alpha)$/.exec(h);if(!m)continue;let v=m[1],_=m[3]?"light":m[2],g=m[3]?Number(m[3])-1:0,p=()=>_==="depth"?Xd(i+u.file,c,r,!0):As(i+u.file,{mips:v==="mirror",crew:!0});if(/^(switch|blade)/.test(v)){l.has(v)||l.set(v,[]),l.get(v).push([_,g,p]);continue}(v==="mirror"?!(s&&u.tiny):!(u.half||u.late))||o.push([v==="mirror"?5:_==="light"?v==="base"?1:3:v==="base"?2:4,async()=>t(v,_,g,await p())])}for(let[h,u]of l)o.push([0,async()=>{let m=Number(/(\d)$/.exec(h)[1]),v={name:h,light:[],rect:e.layers&&e.layers.blade&&e.layers.blade.rect_uv||null,position:m};return await Promise.all(u.map(async([_,g,p])=>{let x=await p();_==="light"?v.light[g]=x:v[_]=x})),n(v)}]);o.sort((h,u)=>h[0]-u[0]);let d=async()=>{for(;o.length;)await o.shift()[1]()};await Promise.all([d(),d()]),px()}function xx(){try{let i=new URLSearchParams(location.search).get("line");if(i)return i==="slow";let e=performance.getEntriesByType("resource").find(n=>/hero\.js/.test(n.name)),t=navigator.connection;return e&&e.encodedBodySize>5e4&&e.transferSize>0?e.encodedBodySize/Math.max(e.responseEnd-e.responseStart,1)<450:!!(t&&t.downlink&&t.downlink<2.5)}catch{return!1}}async function Yd(i,{phone:e=!1,lean:t=!1,large:n=!1,renderer:s=null,crew:r=!1,onJson:a=null}={}){let o=null;if(e){let p=i.replace(/\/$/,"_phone/");o=await Rs(p+"plates.json").then(x=>x.json()).catch(()=>null),o&&(i=p)}o||(o=await(await Rs(i+"plates.json")).json(),e&&o.phone&&(i+=typeof o.phone=="string"?o.phone:"phone/",o=await(await Rs(i+"plates.json")).json())),a&&a(o);let c=o.mixes||fetch(i+"mixes.json").then(p=>p.ok?p.json():null).catch(()=>null),l=o.lightGroups&&o.lightGroups.order||[],d=l.map(p=>(o.lightGroups.scale||{})[p]??1),h=typeof o.half=="string"?o.half:o.half&&o.half.dir,u=Object.values(o.files||{}).some(p=>p.half),m=r&&xx(),v=await Gd(i,o,h||"",{small:u,renderer:s,crew:r,slow:m}),_=await c,g=o.camera;return{json:o,mixes:_,groups:l,scale:d,...v,firstBytes:Object.values(o.files||{}).reduce((p,x)=>p+(u?x.halfBytes||x.bytes||0:x.bytes||0),0),full:h||u?(p,x)=>r?vx(i,o,p,x,m,s):Gd(i,o,"",{keepMirror:!(o.files.mirror_light1&&o.files.mirror_light1.half!==o.files.mirror_light1.file),lean:t,large:n,renderer:s}):null,camera:{position:g.position,target:g.target,up:g.up||[0,1,0],vfov:g.vfovDeg,vfovInner:g.vfovNoOverscanDeg||g.vfovDeg,aspect:g.aspect||o.size[0]/o.size[1]},depth:o.depth||{near:3,far:80},bytes:Object.values(o.files||{}).reduce((p,x)=>p+(x.bytes||0),0)}}var Cs=18,_x=`
  ${$t}
  uniform sampler2D tL0, tL1, tL2, tL3;
  #if NIMG > 4
  uniform sampler2D tL4, tL5;
  #endif
  uniform vec3 uColS[${Cs}], uColB[${Cs}], uColI[${Cs}];      // the three master frames: still, between, in play
  uniform float uScale[${Cs}], uExposure;      // uImages and uOld are fixed for a set: written in as constants
  uniform mat4 uPlateVP, uLiveVP, uLiveVPInv;
  uniform vec3 uPlatePos, uPlateFwd;
  float dither(vec2 p){ return (fract(52.9829189*fract(dot(p, vec2(0.06711056, 0.00583715)))) - 0.5)/255.0; }
  // square-root encoded light, three groups to an image; a little dither keeps the darks from banding
  float gLod = 0.0;
  // Three master frames of ONE room, not two halves. Where the page stands between them is a slow slope across the picture: the left leans
  // to the still frame, the right to the one in play, and every light keeps its own true place and falloff.
  vec3 gWt; float gRaw;
  uniform float uStand;      // where the page stands: 0 still .. 1 in play, a little beyond at either end
  varying vec2 vSlow;
  void frameWeights(vec2 fu, float thin){ float d = 0.5 - fu.x; if(d < 0.0) d *= mix(1.0, mix(0.34, 1.0, thin), smoothstep(0.55, 0.95, 1.0 - uStand));      // in the still frame the warm side is an edge on the cables, not a lit wall
    float e = clamp(1.0 - uStand + d*0.34 + 2.1*d*d*d + vSlow.x, 0.0, 1.0);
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
`,yx=`  float gW, gRough;
  // THE POOL, with the ripples of the master frames (render_masters.py water_mat): long across, short towards the lens, a finer set on
  // top. A ripple smaller than a pixel is not drawn, it is counted: gRough is the slope that is lost, and blurs what the water mirrors.
  vec2 gr(vec2 i){ float a = 6.2832*hash12(i); return vec2(cos(a), sin(a)); }
  // value and slope in one reading
  vec3 gnoise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*f*(f*(f*6.0 - 15.0) + 10.0), du = 30.0*f*f*(f*(f - 2.0) + 1.0);
    vec2 ga = gr(i), gb = gr(i + vec2(1, 0)), gc = gr(i + vec2(0, 1)), gd = gr(i + vec2(1, 1));
    float va = dot(ga, f), vb = dot(gb, f - vec2(1, 0)), vc = dot(gc, f - vec2(0, 1)), vd = dot(gd, f - vec2(1, 1)), k = va - vb - vc + vd;
    return vec3(va + u.x*(vb - va) + u.y*(vc - va) + u.x*u.y*k, ga + u.x*(gb - ga) + u.y*(gc - ga) + u.x*u.y*(ga - gb - gc + gd) + du*(u.yx*k + vec2(vb, vc) - va)); }
  // es: the patch the slope is taken over; what is finer than it is averaged away
  vec2 oct(vec2 p, vec2 q, float turn, float a, float fp, float es, float t){ float k = 1.0 - smoothstep(0.35, 1.1, q.y*fp); gRough += a*q.y*(1.0 - k); if(k <= 0.0) return vec2(0.0);
    float c = cos(turn), s = sin(turn); mat2 m = mat2(c, s, -s, c); vec2 g = gnoise(m*p*q + vec2(t*0.35, t)).yz*q*max(1.0 - 0.8*es*es*q*q, 0.2); return vec2(c*g.x + s*g.y, c*g.y - s*g.x)*a*k; }
  vec2 slopeAt(vec2 p0, float fp, float es){
    float t = uTime, m = mix(0.85, 1.1, gW)*uRipple; vec2 h = vec2(0.0), p = p0; gRough = 0.0;
    vec3 wv = gnoise(p*0.45 + 11.0); p.x += 0.35*wv.x;
    h += oct(p, vec2(1.3, 4.2), 0.22, 0.110*m, fp, es, t*0.42);
    h += oct(p, vec2(3.6, 7.6), -0.38, 0.060*m, fp, es, -t*0.6);
    h += oct(p, vec2(8.5, 14.0), 0.5, 0.036*m, fp, es, t*0.95);
    h += oct(p, vec2(19.0, 27.0), -0.6, 0.018*m, fp, es, -t*1.6);
    h += vec2(7.0*cos(p.x*7.0)*sin(p.y*9.0), 9.0*sin(p.x*7.0)*cos(p.y*9.0))*cos(t*17.0)*(0.0008 + 0.003*uWorld2.y)*gW;                     // the hot side makes it tremble
    { float r = length(p), f = r*5.5 - t*2.4; h += p/max(r, 1e-3)*(5.5*cos(f) - 0.16*sin(f))*0.004*exp(-r*0.16); }                           // rings walking out from under the core
    if(uPtr.w > 0.001){ vec2 d = p - uPtr.xz; float r = length(d), f = r*9.0 - t*5.0; h += d/max(r, 1e-3)*(9.0*cos(f) - 0.7*sin(f))*0.010*exp(-r*0.7)*uPtr.w; }      // the hand's wake
    if(uBusy > 0.5){
      for(int i = 0; i < 10; i++){ float age = t - uRing[i].z; if(age > 0.0 && age < 4.5){ vec2 d = p - uRing[i].xy; float r = length(d), q = r - age*1.15; h += d/max(r, 1e-3)*(15.0*cos(q*15.0) - 16.0*q*sin(q*15.0))*0.016*exp(-q*q*8.0)*exp(-age*0.75)*uRing[i].w; } }
      for(int i = 0; i < 4; i++){ float age = t - uWave[i].z; if(age > 0.0 && age < 4.0){ vec2 d = p - uWave[i].xy; float r = length(d), q = r - age*4.8; h += d/max(r, 1e-3)*(8.0*cos(q*8.0) - 5.2*q*sin(q*8.0))*0.034*exp(-q*q*2.6)*exp(-age*0.6)*uWave[i].w; } }
    }
    return vec2(h.x*(1.0 + 0.1575*wv.y), h.y + h.x*0.1575*wv.z); }      // the bend of the first octave, carried through
  vec3 mirrorAt(sampler2D img, vec2 uv, vec2 gx, vec2 gy, int k, float dz){ vec3 t = max(textureGrad(img, uv, gx, gy).rgb + dz, 0.0); if(uOld < 0.5) t = min(t, sqrt(vec3(uLampCap)/max(vec3(uScale[k], uScale[k + 1], uScale[k + 2]), 0.001))); return lit(t, k); }      // read over the whole patch a pixel sees
`,Mx=`
  ${$t}
  uniform mat4 uLiveVP; attribute vec2 aRim; varying vec2 vN, vSlow;
  void main(){ vec4 c = uLiveVP*vec4(position, 1.0); vec2 q = c.xy/c.w;
    q = mix(q, aRim*max(abs(q), vec2(1.02)), abs(aRim));      // the rim reaches past the window
    vN = q; float y = q.y*0.5 + 0.5; vSlow = vec2((vnoise2(vec2(y*1.8 + 3.0, uTime*0.05)) - 0.5)*0.08, seamEdge(y)); gl_Position = vec4(q, 0.0, 1.0); }`,wn=48,mi=30;function wx(i,e,t,n){let s=[],r=[],a=[],o=i.getWorldDirection(new U),c=new U,l=wn+1,d=(u,m)=>e.z[Math.min(Math.max(m,0),mi-1)*wn+Math.min(Math.max(u,0),wn-1)];for(let u=0;u<=mi;u++)for(let m=0;m<=wn;m++){let v=(d(m-1,u-1)+d(m,u-1)+d(m-1,u)+d(m,u))/4;c.set(m/wn*2-1,u/mi*2-1,.5).unproject(i).sub(i.position),c.multiplyScalar(v/c.dot(o)).add(i.position),s.push(c.x,c.y,c.z),r.push(m===0?-1:m===wn?1:0,u===0?-1:u===mi?1:0)}for(let u=0;u<mi;u++)for(let m=0;m<wn;m++){let v=!t;for(let _=-n;_<=n&&!v;_++)for(let g=-n;g<=n&&!v;g++){let p=m+g,x=u+_;p>=0&&x>=0&&p<wn&&x<mi&&t(p,x)&&(v=!0)}if(v){let _=u*l+m;a.push(_,_+1,_+l,_+l,_+1,_+l+1)}}let h=new sn;return h.setAttribute("position",new Ct(new Float32Array(s),3)),h.setAttribute("aRim",new Ct(new Float32Array(r),2)),h.setIndex(a),h}var Sx=`
  ${_x}
  uniform sampler2D tDepth, tNormal, tMasks, tAlpha, tReflL, tTint; uniform mat4 uReflVPL;
  uniform float uHasNormal, uFar, uOpacity, uFade; uniform vec4 uRect;      // uRect: a small layer (the switch blade) lives in this part of the frame
  uniform float uWarpLod, uMirrorTall, uRipple; uniform float uMirrorK, uMirrorD, uLampCap; uniform vec3 uPoolC[3], uPoolH[3]; uniform vec2 uTexel;
  uniform sampler2D tM0, tM1, tM2, tM3;
  #if NIMG > 4
  uniform sampler2D tM4, tM5;
  #endif
  #ifdef POOL
  ${yx}
  // The two low far lamps behind the machine, which the masters' water mirrors. The mirror plate holds them only as the mirrored lens saw
  // them, through one gap; a ripple looks from its own place and past other edges. So they are met here as the lamps they are (places
  // and size from render_masters.py), and the plate's own picture of them is held down in mirrorAt: each is counted once.
  float lampIn(vec3 o, vec3 r, vec3 c, float blur){
    float D = (c.z - o.z)/min(r.z, -0.05); vec3 X = o + r*D; float s = 0.35 + D*blur, sx = 0.3 + D*blur*0.12; vec2 q = abs(X.xy - c.xy) - 2.5;
    float a = (1.0 - smoothstep(-sx, sx, q.x))*(1.0 - smoothstep(-s, s, q.y)); if(a <= 0.0) return 0.0;
    // what stands in the way: the open rim of the platform, near and far, and its hub (the dark shape in the middle of the pool)
    for(int i = 0; i < 3; i++){ float z = 2.7 - 2.7*float(i); if(o.z < z + 0.1) continue; vec3 m = o + r*((z - o.z)/min(r.z, -0.05)); float e = 0.05 + (o.z - z)*blur*0.5; a *= 1.0 - (1.0 - smoothstep(-e, e, abs(m.y - 1.2) - (i == 1 ? 0.42 : 0.3)))*(1.0 - smoothstep(-0.1, 0.1, abs(m.x) - (i == 1 ? 0.75 : 2.9))); }
    vec3 b = o + r*((6.25 - o.z)/min(r.z, -0.05)); if(o.z > 6.25) a *= 1.0 - (1.0 - smoothstep(0.5, 0.6, abs(b.x)))*(1.0 - smoothstep(0.36, 0.46, abs(b.y - 1.35)));      // and the switch
    return a*0.16/(0.16 + blur*2.2); }
  #endif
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
    mk = texture2D(tMasks, uvD).rgb; if(mk.r < 0.094) mk.r = max(mk.r - 0.031, 0.0)*1.49;      // the packed mask carries a little noise on dry land
    #endif
    if(a < 0.01) discard;         // nothing of this layer here, or live water (only when a mirror plate exists; otherwise the water is in the plate)
    vec2 fu = gl_FragCoord.xy/uRes; float w = clamp(smoothstep(-0.15, 0.15, fu.x - vSlow.y)*uWorld.y + uWorld.z, 0.0, 1.0); frameWeights(fu, smoothstep(14.5, 12.5, dot(p - uPlatePos, uPlateFwd))*smoothstep(3.0, 3.6, p.y));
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
    #ifdef POOL
    // LIVE WATER, in the same pass and through the same mask as the ground round it. The ripple turns the eye's ray, the turned ray is
    // followed out into the room, and the path-traced mirror is read where it goes: ripples facing us read higher things, which is
    // what draws a light out into broken upright streaks.
    vec3 pw = ro + rd*(rd.y < -0.01 ? -ro.y/rd.y : 1.0); float fp = max(length(dFdx(pw.xz)), length(dFdy(pw.xz)));
    gW = w; vec2 sl = vec2(0.0), mu = vec2(0.5);
    bool wetPx = mk.r > 0.002 && rd.y < -0.01;
    if(wetPx){ float e = clamp(fp*0.6, 0.012, 0.12); sl = slopeAt(pw.xz + e*0.25, fp, e); }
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
  }`,Zd=i=>parseInt(String(i.version||"").replace(/\D+/g,""),10)>=6?"0.0":"1.0",$d=(i,e,t,n,s,r)=>new It({uniforms:i,defines:{NIMG:e>4?6:4,uOld:t,uImages:e.toFixed(1),...n?{ALPHA:1}:{},...s?{GROUND:1}:{},...r?{POOL:1}:{}},vertexShader:Mx,fragmentShader:Sx,transparent:!1,depthTest:!0,depthWrite:!0,depthFunc:Ys,blending:as,blendSrc:fi,blendDst:Gi,blendSrcAlpha:fi,blendDstAlpha:Gi});function Kd(i){let e=Math.min(Math.ceil((((i.lightGroups||{}).order||[]).length||12)/3),6),t=new yn,n=new sn;n.setAttribute("position",new Ct(new Float32Array(9),3));for(let[s,r,a]of[[0,1,0],[0,1,1],[1,0,0]])t.add(new Pt(n,$d({},e,Zd(i),s,r,a)));return t}function Jd(i,e,t){let n=e.camera,s=new gn(n.vfov,n.aspect,.3,200);s.position.fromArray(n.position),s.up.fromArray(n.up),s.lookAt(new U().fromArray(n.target)),s.updateMatrixWorld(!0),s.updateProjectionMatrix();let r=()=>({value:Array.from({length:Cs},()=>new U)}),a={...i,uStand:{value:.5},uBusy:{value:0},uFade:{value:n.aspect<.8?1:0},uPoolC:{value:[0,1,2].map(()=>new U)},uPoolH:{value:[0,1,2].map(()=>new U)},uMirrorK:{value:1},uLampCap:{value:Number(new URLSearchParams(location.search).get("cap")||.9)},uMirrorD:{value:9},uColS:r(),uColB:r(),uColI:r(),uScale:{value:Array.from({length:Cs},(p,x)=>e.scale[x]??0)},uExposure:{value:1},uPlateVP:{value:new Et().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)},uLiveVP:{value:new Et},uLiveVPInv:{value:new Et},uPlatePos:{value:s.position.clone()},uPlateFwd:{value:s.getWorldDirection(new U)}},o=new qn(new Uint8Array([0,0,0,255]),1,1);o.needsUpdate=!0;let c=new qn(new Uint8Array([255,255,255,255]),1,1);c.needsUpdate=!0;let l=(p,x)=>Object.fromEntries((e.images>4?[0,1,2,3,4,5]:[0,1,2,3]).map(S=>[p+S,{value:x&&x[S]||o}])),d=Zd(e.json),h={z:new Float32Array(wn*mi).fill(13)},u=p=>p&&p.userData.soft||h,m=new yn;m.name="plates";let v=(e.layers.find(p=>p.depth)||{}).depth,_=p=>{let x=p.rect?new it(p.rect[0],1-p.rect[3],p.rect[2],1-p.rect[1]):new it(0,0,0,0),S=L=>L&&L.image?L.image.height/L.image.width:1,T=!!p.masks,R=e.mirror,y={...a,...l("tL",p.light),tDepth:{value:p.depth||v},uRect:{value:x},uOpacity:{value:1},uFar:{value:e.depth.far},uWarpLod:{value:p.alpha&&!p.rect?2.5:5.5},uTexel:{value:new Qe(1/e.size[0],1/e.size[1])},uHasNormal:{value:p.normal?1:0},...p.alpha?{tAlpha:{value:p.alpha}}:{},...T?{...l("tM",R),tTint:{value:p.tint||c},tMasks:{value:p.masks},tNormal:{value:p.normal||o},tReflL:{value:t.target.texture},uReflVPL:t.uniforms.uReflVP,uRipple:{value:Number(new URLSearchParams(location.search).get("rip")||.8)},uMirrorTall:{value:R&&R[0]?S(R[0])/S(p.light[0]):1}}:{}},f=u(p.depth||v),b=(p.alpha||p.masks||{}).userData,E=b&&b.most,A=(L,N,k,H)=>{let O=wx(s,f,N,k);if(!O.index.count)return;let G=new Pt(O,$d(y,e.images,d,!!p.alpha,T,H));G.frustumCulled=!1,G.renderOrder=p.rect?-15:p.alpha?-10:-20,G.name=L,G.userData.position=p.position,m.add(G)},z="plate_"+p.name;if(p.rect)A(z,(L,N)=>(L+1)/wn>x.x&&L/wn<x.z&&(N+1)/mi>x.y&&N/mi<x.w,1,!1);else if(!E)A(z,null,0,T);else if(T){let L=(k,H)=>E[H*wn+k]>=110,N=new Set;for(let k=0;k<mi;k++)for(let H=0;H<wn;H++)for(let O=-1;O<2;O++)for(let G=-1;G<2;G++){let X=H+G,$=k+O;X>=0&&$>=0&&X<wn&&$<mi&&L(X,$)&&N.add(k*wn+H)}A(z,(k,H)=>!N.has(H*wn+k),0,!1),A(z+"_pool",(k,H)=>N.has(H*wn+k),0,!0)}else A(z,(L,N)=>E[N*wn+L]>1,2,!1)};e.layers.forEach(_);let g=new Et;return{group:m,camera:s,groups:e.groups,common:a,mixes:e.mixes,setSwitch(p){let x=Math.min(Math.max(p,0),1)*4;for(let S of m.children)if(S.userData.position>=0){let T=Math.max(0,1-Math.abs(x-S.userData.position));S.visible=T>.004,S.material.uniforms.uOpacity.value=Math.min(1,T*1.15)}},put(p,x,S,T){let R=m.getObjectByName("plate_"+p),y=m.children.find(A=>A.material.uniforms.tM0),f=p==="mirror"?y&&y.material.uniforms:R&&R.material.uniforms,b=p==="mirror"?"tM"+S:x==="light"?"tL"+S:"t"+x[0].toUpperCase()+x.slice(1);if(!f||!f[b]){T.dispose();return}let E=f[b].value;f[b].value=T,E&&E!==T&&E!==o&&E!==c&&E!==v&&E.dispose(),x==="normal"&&(f.uHasNormal.value=1),x==="depth"&&f.uTexel.value.set(.5/T.image.width,.5/T.image.height)},add:_,swap(p){for(let x of p.layers){if(!m.getObjectByName("plate_"+x.name)){_(x);continue}x.light.forEach((S,T)=>{S&&this.put(x.name,"light",T,S)});for(let S of["depth","normal","masks","alpha","tint"])x[S]&&this.put(x.name,S,0,x[S]);p.size&&!x.rect&&m.getObjectByName("plate_"+x.name).material.uniforms.uTexel.value.set(1/p.size[0],1/p.size[1])}p.mirror&&p.mirror.forEach((x,S)=>{x&&this.put("mirror","light",S,x)})},fov(p){let x=Math.tan(n.vfovInner*Math.PI/360);return Math.atan(Math.min(x,x*n.aspect/p))*360/Math.PI},update(p,x,S=1){a.uLiveVP.value.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),a.uLiveVPInv.value.copy(g.copy(a.uLiveVP.value).invert()),a.uExposure.value=S;for(let T=0;T<e.groups.length&&T<Cs;T++)x(e.groups[T],a.uColS.value[T],a.uColB.value[T],a.uColI.value[T])}}}var Ut=(i,e,t,n)=>({c:[i,e,t],k:n}),jd={ev:1.25,still:{sky:Ut(.14,.27,1,.26),strips:Ut(.42,.56,1,.34),core:Ut(.2,.36,1,.75),mouth:Ut(1,.25,.1,.006),lamps:Ut(1,.62,.32,.3),lowback:Ut(.22,.38,1,.05),accent:Ut(.25,.4,1,.3)},between:{sky:Ut(.14,.28,1,.24),strips:Ut(.55,.58,.95,.24),core:Ut(.2,.36,1,.5),burst:Ut(1,.3,.07,.9),mouth:Ut(1,.2,.2,.09),hot:Ut(1,.2,.04,.5),lowback:Ut(1,.24,.05,.14),lamps:Ut(1,.6,.3,.3),accent:Ut(1,.3,.06,.5)},inplay:{sky:Ut(.1,.16,.8,.08),strips:Ut(1,.62,.4,.14),burst:Ut(1,.26,.05,1.7),mouth:Ut(1,.14,.03,.45),hot:Ut(1,.12,.02,1),lowback:Ut(1,.17,.03,.26),blades:Ut(1,.3,.06,1),lamps:Ut(1,.4,.15,.3),accent:Ut(1,.22,.04,.6)}},bx={still:["still","piano"],between:["between","both","half"],inplay:["inplay","in_play","metal"]},Ex=i=>Array.isArray(i)?{c:i[0],k:i[1]}:{c:i.colour||i.color||i.c,k:i.strength??i.k??1};function Qd(i,e){if(!(e>=6)||!i)return jd;let t=i.frames||i,n={ev:i.ev??-.9};for(let[s,r]of Object.entries(bx)){let a=r.map(o=>t[o]).find(Boolean);a&&(n[s]=Object.fromEntries(Object.entries(a.groups||a).filter(([,o])=>o&&typeof o=="object").map(([o,c])=>[o,Ex(c)])))}if(!n.still||!n.inplay)return jd;if(!n.between){n.between={};for(let s of[n.still,n.inplay])for(let r in s){let a=n.between[r];n.between[r]=a?{c:a.c.map((o,c)=>(o*a.k+s[r].c[c]*s[r].k)/(a.k+s[r].k||1)),k:(a.k+s[r].k)*.6}:{c:s[r].c,k:s[r].k*.75}}}for(let s in n.inplay)n.inplay[s].k*=.78;return n.pool={c:[Ut(.25,.4,1,.98),Ut(.2,.35,1,1.3),Ut(.2,.35,1,.05)],h:[Ut(1,.3,.06,.01),Ut(1,.3,.06,.88),Ut(1,.2,.04,1.15)]},n}var kt=new URLSearchParams(location.search),Kt=document.documentElement,Ri=document.getElementById("hero-canvas"),ef=i=>document.getElementById(i),rn=(i,e)=>kt.has(i)?Number(kt.get(i)):e,ii=kt.has("t"),Ps=kt.has("perf");ii&&Kt.classList.add("hero-shot");kt.has("clean")&&Kt.classList.add("hero-clean");var Tx="builderguy.world",au="builderguy.still",Ax=i=>{try{return localStorage.getItem(i)}catch{return null}},ou=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},sf={high:{hiDpr:!0,samples:2,maxPx:41e5,shards:13e4,dust:420,refl:.5,reflShards:.4,bloomLevels:5},mid:{samples:4,dprCap:1.5,maxPx:26e5,shards:56e3,dust:300,refl:.5,reflShards:.4,bloomLevels:5},low:{samples:4,dprCap:2,maxPx:16e5,shards:42e3,dust:160,refl:.5,reflShards:.5,bloomLevels:5}};function Rx(){let i=kt.get("tier");return i&&sf[i]?i:innerWidth<700||matchMedia("(pointer: coarse)").matches?"low":(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"mid":"high"}if(!document.querySelector("style[data-room-arriving]")){let i=document.createElement("style");i.dataset.roomArriving="",i.textContent="html.room-arriving{scroll-behavior:auto!important}",document.head.append(i),document.documentElement.classList.add("room-arriving"),setTimeout(()=>document.documentElement.classList.remove("room-arriving"),2500)}var tf="builderguy.lost",su=i=>{try{let[e,t]=(sessionStorage.getItem(tf)||"0 0").split(" ").map(Number),n=Date.now()-t<6e5?e:0;return i&&sessionStorage.setItem(tf,n+1+" "+Date.now()),i?n+1:n}catch{return i?9:0}};function Cx(){let i=!0,e=0,t=[],n=s=>{e&&t.push(s-e),e=s,i&&requestAnimationFrame(n)};return requestAnimationFrame(n),()=>{i=!1;let s=t.filter(r=>r>4).sort((r,a)=>r-a);return s.length>4?s[s.length>>1]:16.7}}var iu=[[1,1,10],[.86,1,10],[.74,.85,10],[.9,1,29],[.76,.8,29],[.62,.6,29]],Px=()=>{try{let i=navigator.connection;return!!(i&&(i.saveData||/2g|3g/.test(i.effectiveType||"")))}catch{return!1}};try{Pd(ef("music-slot"),{base:"./",credit:ef("music-credit")})}catch{}var Xt=Nd(Kt),dr=kd(Kt,{lit:kt.has("lit")?kt.get("lit")!=="0":ii||Ps?!0:void 0}),vl=(i,e,t)=>(document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:{from:i,to:i==="build"?"think":"build",x:e,y:t}})),!1);window.room={link:vl,touch:()=>!1,strike:()=>!1,show:()=>!1};var hs={got:new Set,shown:null,at:i=>document.querySelector(".hero__poster."+i)};function lu(i){let e=i&&hs.at(i),t=()=>{for(let r of document.querySelectorAll(".hero__poster"))r.style.opacity="";hs.shown=i};if(!e)return;if(hs.got.has(i))return t();hs.shown&&(hs.at(hs.shown).style.opacity="1");let n=/url\("?([^")]+)/.exec(getComputedStyle(e).backgroundImage);if(!n)return;let s=new Image;s.onload=()=>{hs.got.add(i),e.style.backgroundImage=`url("${n[1]}")`,Kt.dataset.world===i&&t()},s.src=n[1]}lu(Kt.dataset.world);addEventListener("online",()=>lu(Kt.dataset.world));var nf=-9;function sa(i){let e=1-i,t=i<=.5?"metal":"piano",n=i<.3?"metal":i>.7?"piano":"both";Kt.dataset.world!==n&&(Kt.dataset.world=n,lu(n),n!=="both"&&ou(Tx,n)),!(Math.abs(i-nf)<.0015)&&(nf=i,Kt.style.setProperty("--w",e.toFixed(3)),Kt.style.setProperty("--seam",i.toFixed(4)),document.dispatchEvent(new CustomEvent("world",{detail:{w:e,seam:i,world:t,moving:!0,held:n==="both"}})))}var xl,iw=new Promise(i=>{xl=i}),si=!1;function ru(i,e){si=!!i,e&&ou(au,i?"1":"0"),i?Kt.dataset.still="1":delete Kt.dataset.still;for(let t of document.querySelectorAll(".still-btn"))t.textContent=i?"Resume motion":"Pause motion";window.dispatchEvent(new CustomEvent("still",{detail:{still:si}}))}var fr=!1;function Is(i){if(fr)return;fr=!0,Kt.classList.remove("hero-live"),Kt.classList.add("hero-still"),ru(!0,!1),window.room.link=vl,window.room.show=()=>!1;for(let r of document.querySelectorAll(".still-btn"))i!=="reduced-motion"?r.hidden=!0:r.addEventListener("click",()=>{ou(au,"0"),location.reload()});Kt.dataset.hero=i;let e={},t=hs.at("both"),n=(r,a)=>{let o=e[r];if(a&&!o&&t){let c="./poster-"+r+(matchMedia("(max-aspect-ratio: 4/5)").matches?"-m":"-d")+".webp",l=document.createElement("div"),d=new Image;l.className="hero__poster",l.style.backgroundImage=`url("${c}")`,o=e[r]={el:l,on:!1,got:!1},d.onload=()=>{o.got=!0,t.parentNode.append(l),l.getBoundingClientRect(),l.style.opacity=o.on?"1":"0"},d.src=c}o&&(o.on=a,o.got&&(o.el.style.opacity=a?"1":"0"))},s=()=>{let r=Xt.snap();sa(r.seam),n("turn",r.turn>.3&&r.turn<.7),n("rest",r.rest>.6)};addEventListener("scroll",s,{passive:!0}),addEventListener("resize",s),s(),window.builderguy={state:()=>({still:!0,reason:i,scene:Xt.out.scene}),stage:Xt},xl(null),window.__ready=!0}function Ix(){let i=Ax(au),e=matchMedia("(prefers-reduced-motion: reduce)").matches&&!kt.has("motion");if(sa(Xt.out.seam),e&&i!=="0"||kt.has("still"))return Is("reduced-motion");i==="1"&&!ii&&!Ps&&ru(!0,!1);let t;try{if(!Ri||kt.has("nogl")||!document.createElement("canvas").getContext("webgl2"))throw new Error("no webgl2");if(t=new sl({canvas:Ri,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!t.extensions.has("EXT_color_buffer_float")&&!t.extensions.has("EXT_color_buffer_half_float"))throw t.dispose(),new Error("no half floats")}catch{return Is("no-webgl")}if(su()>2)return t.dispose(),Is("lost");for(let n of document.querySelectorAll(".still-btn"))n.addEventListener("click",()=>{fr||ru(!si,!0)});Lx(t).catch(n=>{console.error("[hero]",n),Is("error")})}async function Lx(i){let e=Rx(),t={...sf[e]},n=e==="low",s=n&&su()>1;s&&Object.assign(t,{samples:2,maxPx:1e6});{let V=i.getContext(),ue=V.getInternalformatParameter(V.RENDERBUFFER,V.RGBA16F,V.SAMPLES);t.samples=Math.min(t.samples,ue&&ue.length?ue[0]:0)}let r=n?Cx():null;i.outputColorSpace=vs,i.toneMapping=ti,i.autoClear=!1,i.setClearColor(0,1),i.setPixelRatio(1);let a=0,o=!1,c=()=>{a&&cancelAnimationFrame(a),a=0};Ri.addEventListener("webglcontextlost",V=>{if(V.preventDefault(),o)return;if(o=!0,c(),Kt.classList.remove("hero-live"),su(!0)>2)return Is("lost");window.room.link=vl;let ue=()=>{fr||sa(Xt.snap().seam)};addEventListener("scroll",ue,{passive:!0}),ue()}),Ri.addEventListener("webglcontextrestored",()=>{fr||location.reload()}),i.debug.onShaderError=(V,ue,xe,De)=>{console.error("[hero] shader",V.getProgramInfoLog(ue),V.getShaderInfoLog(xe),V.getShaderInfoLog(De)),o=!0,c(),Is("shader")};let l="./plates/"+(kt.get("plates")||"room")+"/",d=innerWidth<innerHeight,h=Math.min(innerWidth,innerHeight)>=700,u=()=>Yd(l,{phone:n&&d,lean:n&&!d,large:h,renderer:i,crew:!n,onJson:V=>p(()=>{let ue=Kd(V);return dr.dress(ue,"room"),ue})}),m=[],v=V=>{i.setRenderTarget(_.sceneTarget),m.push(i.compileAsync(V,f).catch(()=>{})),i.setRenderTarget(null)},_=null,g=[],p=V=>{_?v(V()):g.push(V)},x=u().catch(()=>new Promise(V=>setTimeout(V,500)).then(u));x.catch(()=>{});let S=id(),T=0,R=V=>{T=Math.max(T,performance.now()+V)};addEventListener("still",()=>R(300));let y=new xs,f=new gn(32,1.6,.3,140),b=new U,E=ld(S,t.shards,7,!0),A=()=>{E.uniforms.uSizeK.value=Math.min(Math.pow(9e4/E.getCount(),.3),1.6)};A();let z=new Promise(V=>new ws().load("./env.webp",ue=>{ue.colorSpace=mn,ue.wrapS=$s,ue.minFilter=zn,ue.generateMipmaps=!0,E.uniforms.tEnv.value=ue,V(ue)},void 0,()=>V(null)));y.add(E.group);let L=Id(S,{R:2.62,y0:1.72,y1:5.3});y.add(L.group),z.then(V=>L.setEnv(V));let N=cd(S,4,4);N.mesh.visible=!1;let k=ud(S,t.dust);y.add(k.mesh),_=dd(i,S,t),_.ready.catch(()=>{});for(let[V,ue]of[[E.group,"ring"],[L.group,"strings"],[k.mesh,"dust"]])dr.dress(V,ue);v(y),m.push(_.warm().catch(()=>{}));for(let V of g)v(V());g=[];let H;try{H=await x}catch(V){return console.warn("[plates]",V&&V.message),i.dispose(),Is("plates")}if(o)return;let O=Jd(S,H,N);y.add(O.group),Kt.dataset.plates=(H.bytes/1e6).toFixed(2)+" MB";let G=H.camera,X=new U().fromArray(G.position),$=new U().fromArray(G.target),ie=[],Y=256,se=V=>new Promise(ue=>{let{data:xe,width:De,height:Ze}=V.image,st=()=>{i.initTexture(V),ue(V)};if(ii||Ps)return st();if(!xe||Ze<=Y){ie.push(st);return}let ct=new qn(null,De,Ze,V.format,V.type),Nt=V.generateMipmaps;for(let wt of["colorSpace","minFilter","magFilter","wrapS","wrapT","generateMipmaps"])ct[wt]=V[wt];ct.userData=V.userData,ct.source.dataReady=!1,ct.needsUpdate=!0,ie.push(()=>i.initTexture(ct));for(let wt=0;wt<Ze;wt+=Y)ie.push(()=>{let cn=Math.min(wt+Y,Ze);ct.generateMipmaps=Nt&&cn===Ze,i.copyTextureToTexture(V,ct,new Nr(new Qe(0,wt),new Qe(De,cn)),new Qe(0,wt)),cn===Ze&&(V.image.data=null,ue(ct))})}),te=async()=>{if(!H.full||Px()||s)return;if(!n){await H.full(async(ue,xe,De,Ze)=>{O.put(ue,xe,De,await se(Ze)),R(100)},async ue=>{ue.light=await Promise.all(ue.light.map(xe=>xe&&se(xe))),ue.alpha&&(ue.alpha=await se(ue.alpha)),O.add(ue),dr.dress(O.group,"room"),R(100)}),window.__sharp=!0;return}let V=await H.full();if(ii||Ps){V.textures.forEach(ue=>i.initTexture(ue)),O.swap(V);return}for(let ue of V.textures)ie.push(()=>i.initTexture(ue));ie.push(()=>{let ue=new Set(O.group.children);if(O.swap(V),window.__sharp=!0,V.mirror&&H.mirror)for(let Ze of H.mirror)Ze&&Ze.dispose();let xe=O.group.children.filter(Ze=>!ue.has(Ze));if(!xe.length)return;dr.dress(O.group,"room");for(let Ze of xe)Ze.layers.set(31);i.setRenderTarget(_.sceneTarget);let De=new yn;De.children=xe,i.compileAsync(De,f,y).catch(()=>{}).then(()=>{for(let Ze of xe)Ze.layers.set(0)})})};(ii||Ps)&&(await te().catch(()=>{}),await z);let D=parseInt(String(H.json.version||"").replace(/\D+/g,""),10)||0,me=Qd(H.mixes,D),le=["still","between","inplay"],ce=kt.get("pm")==="proof",de=Math.pow(2,rn("ev",me.ev)),he=rn("live",.8),Oe=new U,Ee={core:"cold",ringc:"cold",poolc:"cold",burst:"hot",heat:"hot",ringh:"hot",poolh:"hot"},We=/^(lamps|rim|switch|fill|strips)$/,$e=null,Re=0,He=0,Te=null,ht=(V,...ue)=>{let xe=1+.06*Math.sin(S.uTime.value*.5)+.2*Re;for(let De=0;De<3;De++){let Ze=me[le[De]][V],st=ue[De];if(!Ze){st.set(0,0,0);continue}st.fromArray(Ze.c);let ct=Ze.k;if(!ce){let Nt=Ze.c[0]>Ze.c[2],wt=Nt?$e.m:$e.p,cn=Ee[V];if(!We.test(V)){let Kn=Math.max(wt.a[0],wt.a[1],wt.a[2],.001),$i=Math.max(Ze.c[0],Ze.c[1],Ze.c[2]);st.lerp(Oe.fromArray(wt.a).multiplyScalar($i/Kn),cn&&Math.min(...Ze.c)>.9?0:.28),ct*=.45+.55*wt.k}cn==="cold"?ct*=xe*(1+.8*Te.state.cold):cn==="hot"?ct*=xe*(1+.3*He+.6*Te.state.hot):ct*=1+(Nt?.35*Te.state.hot:.3*Te.state.cold),cn&&Math.min(...Ze.c)>.9&&st.copy(E.light[cn])}st.multiplyScalar(ct)}};await Promise.all([_.ready,E.ready]);let Pe=pd(.6),Ve=0,qe=0,dt=1,lt=0;Te=Ud(S,{camera:f,kick:(V,ue)=>{let xe=Pe.imp[Pe.impNext],De=E.uniforms.uOrigin.value;Pe.impNext=(Pe.impNext+1)%6,xe.pos.set(De.x+(V?1.4:-1.4),De.y,De.z),xe.vel.set(V?-.2:.2,.05,0),xe.t0=Pe.t,xe.amp=ue},surface:(V,ue,xe)=>P(V,ue,xe,.5),lamps:n?.15:1,tall:G.aspect<.8,big:n?1.6:1,px:()=>_.height/Math.max(qe,1)}),y.add(Te.group),Kt.dataset.hero="live",Kt.dataset.tier=e;let W=(V,ue,xe)=>{let De=Math.min(Math.max((xe-V)/(ue-V),0),1);return De*De*(3-2*De)};n&&window.CSS&&CSS.supports("height","100lvh")&&(Ri.style.height="100lvh",Ri.style.minHeight="100%");function Ht(V){let ue=Ri.clientWidth||innerWidth,xe=Ri.clientHeight||innerHeight;if(V!==!0&&ue===Ve&&(xe===qe||n&&Math.abs(xe-qe)<140))return;Ve=ue,qe=xe,R(400);let De=devicePixelRatio||1,Ze=(t.hiDpr?Math.min(Math.max(De,1.5),2):Math.min(De,t.dprCap))*dt;Ve*qe*Ze*Ze>t.maxPx&&(Ze=Math.sqrt(t.maxPx/(Ve*qe)));let st=Math.max(2,Math.round(Ve*Ze)),ct=Math.max(2,Math.round(qe*Ze));i.setSize(st,ct,!1),_.setSize(st,ct),N.setSize(st*t.refl,ct*t.refl),S.uRes.value.set(st,ct),f.aspect=Ve/qe,lt=1-W(.62,1.2,f.aspect),f.fov=O.fov(f.aspect),k.uniforms.uViewH.value=ct,Kt.dataset.res=st+"x"+ct}let pt=0;addEventListener("resize",()=>{if(!n)return Ht();clearTimeout(pt),pt=setTimeout(Ht,120)});let mt=Math.tan(G.vfov*Math.PI/360),Ue=mt*G.aspect,Gt=.032,Ye=G.aspect<.8?new U(0,3.4,0).project(O.camera).y*mt:null,ke={z:1,x:0,y:0,need:1},I=new Et,M=(V,ue)=>.5*(V+ue+Math.sqrt((V-ue)*(V-ue)+.0016));function ee(V,ue,xe){let De=Math.tan(f.fov*Math.PI/360),Ze=Ue/(De*f.aspect)*(1-Gt),st=mt/De*(1-Gt);if(Ye!==null){let cn=1+(xe-1)*.2,Kn=Ye/De,$i=1-2*(.5-.2*lt);for(ke.z=cn,ke.need=0;ke.y=$i-Kn*ke.z,ke.need=Math.max(1/Ze,(1-ke.y)/st),!(ke.z>=ke.need-1e-4);)ke.z=ke.need+.001;ke.x=0,f.updateProjectionMatrix(),I.set(ke.z,0,0,0,0,ke.z,0,ke.y,0,0,1,0,0,0,0,1),f.projectionMatrix.premultiply(I),f.projectionMatrixInverse.copy(f.projectionMatrix).invert();return}let ct=2*(V+(.5-V)*lt)-1,Nt=1-2*ue,wt=Math.max((1+Math.abs(ct))/Ze,(1+Math.abs(Nt))/st);ke.need=wt,ke.z=Math.max(1+(xe-1)*(1-.6*lt),wt)<wt+.12?Math.max(M(1+(xe-1)*(1-.6*lt),wt),wt):1+(xe-1)*(1-.6*lt),ke.x=ct,ke.y=Nt,f.updateProjectionMatrix(),I.set(ke.z,0,0,ct,0,ke.z,0,Nt,0,0,1,0,0,0,0,1),f.projectionMatrix.premultiply(I),f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}let ne={x:0,y:0,sx:0,sy:0,has:!1,down:!1,w:new U,v:new U,pt:-9,fresh:!1,near:!1},ae=new Bi,Ne=new Fn,Ie=new U,pe=new U,ve=new U,we=new U(0,-99,0),Fe=new U,F=new U(0,-99,0),ge=96,Se=60,Ce=O.camera.getWorldDirection(new U),B=new U,j=null;{let V=H.layers.find(ue=>ue.name==="base");!n&&V&&V.depth&&(j=V.depth.userData.grid||null)}function P(V,ue,xe,De=0){if(!j)return null;let Ze=Math.min(Math.max(V*ge-.5,0),ge-1.001),st=Math.min(Math.max(ue*Se-.5,0),Se-1.001),ct=Math.floor(Ze),Nt=Math.floor(st),wt=Ze-ct,cn=st-Nt,Kn=Nt*ge+ct,$i=1/((j[Kn]*(1-wt)+j[Kn+1]*wt)*(1-cn)+(j[Kn+ge]*(1-wt)+j[Kn+ge+1]*wt)*cn);return B.set(V*2-1,1-ue*2,.5).unproject(O.camera).sub(X).normalize(),xe.copy(X).addScaledVector(B,$i/Math.max(B.dot(Ce),.2)-De)}let C={x:0,y:0,e:new ei,m4:new Et,m3:new ot};function J(V,ue,xe){return ve.set(V,ue,.5).unproject(f),ae.origin.copy(f.position),ae.direction.copy(ve).sub(f.position).normalize(),f.getWorldDirection(Ie),Ne.setFromNormalAndCoplanarPoint(Ie,E.uniforms.uOrigin.value),ae.intersectPlane(Ne,xe)}let Z=Xt.out.seam,K=0,ye=0,Ae=0,Q=0,Me=V=>V*.5+.5>Z?1:0,_e=V=>{if(!V.metal)return;let ue=Pe.imp[Pe.impNext];Pe.impNext=(Pe.impNext+1)%Pe.imp.length,ue.pos.set(V.x*.4,V.y,V.z*.4),ue.vel.set(Math.cos(V.ang),.2,Math.sin(V.ang)).multiplyScalar(.6),ue.t0=Pe.t,ue.amp=.4+.4*V.amp};function be(V,ue){if(si||!Ve)return;let xe=V.clientX/Ve,De=V.clientY/qe,Ze=xe*2-1,st=1-De*2,ct=performance.now()/1e3,Nt=Math.max(ct-ne.pt,1/240);K=Nt>.3?0:Math.hypot(V.clientX-ye,V.clientY-Ae)/Nt,ye=V.clientX,Ae=V.clientY,K>1400&&(Q=1);let wt=!Xt.out.dragging&&Xt.out.energy<.35;!(V.target.closest&&V.target.closest("a, button"))&&wt&&L.stroke(Ze,st,S.uTime.value,Math.min(K/Ve,3),Me,_e);let cn=!ue&&V.target.closest&&V.target.closest("a, button, p, li, h1, h2, h3, dl, .skill");(ue||wt&&!cn)&&(xe<Z?(ue||K>140)&&Te.touch(xe,De,ue):(ue||K>700)&&Te.strike(xe,De,ue)),ne.x=Ze,ne.y=st,J(Ze,st,pe)&&(ne.has&&Nt<.2?(ne.v.copy(pe).sub(ne.w).multiplyScalar(1/Nt),ne.fresh=!0):ne.v.set(0,0,0),ne.w.copy(pe),ne.pt=ct,ne.has=!0,ne.near=pe.distanceTo(E.uniforms.uOrigin.value)<3.2,ve.copy(ae.origin).addScaledVector(ae.direction,12).project(O.camera),P(ve.x*.5+.5,.5-ve.y*.5,Fe,.35)||Fe.copy(pe).setZ(pe.z+1.2))}let Le={down:!1,x0:0,y0:0,ux:.5,t:0,moved:!1,ok:!1,held:!1,hot:!1,level:0,glow:0},bt=0,yt=!1,Jt=!1,Qt=-1,Hn=()=>{bt=0,yt=!1,Jt=!1,Qt=-1};function an(V){if(si||!Ve||!V.isPrimary)return;let ue=V.clientX/Ve,xe=V.clientY/qe;if(Object.assign(Le,{down:!0,x0:V.clientX,y0:V.clientY,ux:ue,t:0,moved:!1,held:!1,ok:V.clientX>24&&V.clientX<Ve-24&&!nu(V.target,V.clientX,V.clientY)}),ne.x=ue*2-1,ne.y=1-xe*2,ye=V.clientX,Ae=V.clientY,J(ne.x,ne.y,pe)&&(ne.w.copy(pe),F.copy(pe),Fe.copy(pe).setZ(pe.z+1.2),we.copy(Fe),ne.v.set(0,0,0),ne.has=!0,ne.pt=performance.now()/1e3,ne.near=pe.distanceTo(E.uniforms.uOrigin.value)<3.2,ne.near)){let De=Pe.imp[Pe.impNext];Pe.impNext=(Pe.impNext+1)%Pe.imp.length,De.pos.copy(pe),De.vel.set(0,.12,0),De.t0=Pe.t,De.amp=.7}Te.feel(ue,xe,Le.ok)}function Rn(V,ue){ue&&Le.down&&!Le.held&&!Le.moved&&!Xt.out.dragging&&be(V,!0),Le.down=!1,ne.has&&(ne.pt=Math.min(ne.pt,performance.now()/1e3-1.7))}function rt(V,ue){Le.glow+=((Le.down?1:0)-Le.glow)*(1-Math.exp(-V/(Le.down?.03:.32))),Le.down&&Le.ok&&!Le.moved&&!ue.dragging&&!Le.held&&(Le.t+=V)>.45&&(Le.held=!0,Le.hot=Le.ux>Z);let xe=Le.held&&Le.down;Le.level+=((xe?1:0)-Le.level)*(1-Math.exp(-V*(xe?1.5:1.2))),Le.level>.004?(Te.hold(Le.hot,Le.level,xe),Xt.push((Le.hot?-.13:.13)*Le.level)):Le.level&&(Le.level=0,Xt.push(0)),V>0&&!ii&&!ue.moving&&!Le.down?(bt+=V,!yt&&bt>12&&(yt=!0,n?Te.drift():Te.breathe()&&(Qt=bt+2.1)),Qt>0&&bt>=Qt&&(Qt=-1,L.quiet(S.uTime.value,Me,_e),Te.drift()),n&&yt&&bt>18&&!Te.busy&&(Jt=!0)):(ue.moving||Le.down)&&Hn()}if(!ii){addEventListener("pointermove",xe=>{xe.pointerType!=="mouse"&&Le.down&&Math.hypot(xe.clientX-Le.x0,xe.clientY-Le.y0)>10&&(Le.moved=!0),be(xe,!1)},{passive:!0});for(let xe of["pointermove","touchstart"])addEventListener(xe,Hn,{passive:!0});let V=xe=>xe.target&&xe.target.closest?xe.target.closest(".skill"):null,ue=matchMedia("(hover: hover)");for(let xe of["pointerover","focusin"])document.addEventListener(xe,De=>{let Ze=V(De);Ze&&(xe==="focusin"||De.pointerType==="mouse"&&ue.matches)&&window.room.show(Ze,Ze.classList.contains("skill--hot")?"build":Ze.classList.contains("skill--cold")?"think":"",.4,!0)});for(let xe of["pointerout","focusout"])document.addEventListener(xe,De=>{let Ze=V(De);Ze&&!(De.relatedTarget&&Ze.contains(De.relatedTarget))&&(xe==="focusout"||De.pointerType==="mouse")&&window.room.show(null)});addEventListener("pointerdown",xe=>{xe.button||(Hn(),ne.down=!0,ne.has=!1,L.lift(),xe.pointerType==="mouse"?be(xe,!0):an(xe))},{passive:!0}),addEventListener("pointerup",xe=>{xe.pointerType!=="mouse"&&ne.down&&Rn(xe,!0),ne.down=!1},{passive:!0}),addEventListener("pointercancel",xe=>{xe.pointerType!=="mouse"&&Rn(xe,!1),ne.down=!1},{passive:!0});for(let xe of["scroll","keydown","wheel"])addEventListener(xe,Hn,{passive:!0});Xt.onPass=xe=>{si||document.hidden||(xe.skill?Te.show(xe.name,""):Te.cue(xe.side==="build",.6))}}let gt=(V,ue)=>V.value.fromArray(ue),Dt=0,Ot=0,Sn=0,dn=0,gi=0,Ci=Xt.out.pos,$n=-9,w=0;function q(V,ue,xe){S.uTime.value=V;{let nt=(xe.seam-.5)/.4;Z=xe.seam+.05*Math.min(nt*nt,1)}let De=1-Z;ue>0&&V-$n>1.05+.6*Math.abs(Math.sin(w*2.3))&&De>.05&&jr(V)&&($n=V,w++),V<$n&&($n=V-9),He=Math.exp(-(V-$n)*5),S.uWorld.value.set((1.22-Z)/1.44,1,0,0),S.uWorld2.value.set(0,.4*He,0,w),dn+=((performance.now()/1e3-ne.pt<2.5&&ne.has&&!ii?1:0)-dn)*(1-Math.exp(-ue/.25)),rt(ue,xe),Re+=(Math.min(Math.min(ne.v.length()*.06,1)*dn+.55*xe.energy,1)-Re)*(1-Math.exp(-ue*3)),wd(xe.light);let Ze=Sd(V,Re);$e=Ze;let st=Ze.p,ct=Ze.m,Nt=st.k,wt=ct.k;gt(S.uPalA,st.a),gt(S.uPalB,st.b),gt(S.uPalC,st.c),gt(S.uPalMA,ct.a),gt(S.uPalMB,ct.b),gt(S.uPalMC,ct.c);for(let nt of[S.uPalA,S.uPalB,S.uPalC])nt.value.multiplyScalar(.45+.55*Nt);S.uCoreCol.value.fromArray(st.c).multiplyScalar(Nt*(1+.08*Math.sin(V*.5))),S.uCoreCol2.value.fromArray(st.a).multiplyScalar(Nt),S.uCoreCol3.value.fromArray(st.b).multiplyScalar(Nt),S.uCoolCol.value.fromArray(st.b).lerp(Oe.fromArray(st.a),.6).multiplyScalar(1.5*(.4+.6*Nt)),S.uHotCol.value.fromArray(st.hot).lerp(Oe.fromArray(st.b),.5).multiplyScalar(.7*(.3+.7*Nt)),S.uCoreColM.value.fromArray(ct.c).multiplyScalar(1.25*wt),S.uCoolColM.value.fromArray(ct.b),S.uHotColM.value.fromArray(ct.a).multiplyScalar((.5+.5*wt)*(1+.45*He)),S.uFogCol.value.set(0,0,0),S.uFogColM.value.set(0,0,0),ii||Ed(Ze,De,V),gi+=ue*(.045+.14*De)+(xe.pos-Ci)*.42,Ci=xe.pos,E.uniforms.uSqueeze.value=0,Ot=rn("rest",xe.rest),E.pose(V,gi,Ot);{let nt=rn("turn",xe.turn),Lt=W(.06,.4,nt)*(1-W(.6,.94,nt)),Nn=E.uniforms;Dt=Lt,Nn.uTurn.value.set(Lt,Math.PI*2*W(.04,.96,nt),Ye===null?2.1:1.15,Ye===null?2.2:2.5),Nn.uStrand.value=W(0,.6,Lt),Nn.uSide.value=(Z-.5)*3.6,Nn.uRest.value=Ot}{let nt=1-Math.exp(-ue*2.6),Lt=Te.state.look||0;C.x+=((1-Lt)*ne.sx*.15+Lt*Math.max(Math.min((Te.state.lookX||0)*.07,.2),-.2)-C.x)*nt,C.y+=(-ne.sy*.07*(1-Lt)-C.y)*nt,E.uniforms.uRot.value.premultiply(C.m3.setFromMatrix4(C.m4.makeRotationFromEuler(C.e.set(C.y,C.x,0))))}E.uniforms.uOpen.value=dn*(ne.near?1:.3),E.uniforms.uScale.value=1.34-.22*De;{let nt=E.uniforms,Lt=W(0,1,Ot),Nn=Ye!==null;nt.uOrigin.value.set(0,3.4+Lt*(Nn?.1:rn("ry",-.85)),Lt*(Nn?0:rn("rz",3.6))),nt.uScale.value*=1+Lt*(Nn?.25:rn("rs",.15)),Lt>0&&nt.uRot.value.premultiply(C.m3.setFromMatrix4(C.m4.makeRotationFromEuler(C.e.set(-Lt*rn("rx",1.2),0,0))))}S.uLead.value=4.2,S.uLeadP.value=1.9,S.uFlow.value=Pe.flow,S.uRate.value=Pe.rate*(1+De),S.uCorePos.value.copy(E.uniforms.uOrigin.value),F.y<-50||dn<.03?(F.copy(ne.w),we.copy(Fe)):(F.lerp(ne.w,1-Math.exp(-ue/.045)),we.lerp(Fe,1-Math.exp(-ue/.07))),Q*=Math.exp(-ue*5);let cn=Math.max(dn,1.5*Le.glow)*(1+1.2*Q)*(1-.8*xe.energy),Kn=W(-.15,.15,ne.x*.5+.5-Z);S.uPtr.value.set(F.x,F.y,F.z,cn),S.uLamp.value[0].set(we.x,we.y,we.z,rn("lk",n?.9:70)*cn),L.hand(ne.x,ne.y,dn*(1-.8*xe.energy)*(ii?0:1),f.aspect,ue),S.uLampC.value[0].copy(S.uPalA.value).lerp(S.uHotColM.value,Kn);{let nt=E.light,Lt=S.uCoreScr.value.x,Nn=1-W(-.2,.12,Lt-.05-Z),ra=W(-.12,.2,Lt+.05-Z);S.uLamp.value[3].set(nt.pos.x-.6*nt.radius,nt.pos.y,nt.pos.z+.5,1.9*Nn*(.3+.7*Nt)),S.uLampC.value[3].copy(nt.cold).multiplyScalar(.55).addScalar(.32);let aa=Te.state.answer.y,pr=Math.min(Te.state.answerT.y/.3,1.25),cu=-1.15+1.9*Math.min(pr,1),rf=aa*(.35+.65*Math.exp(-Math.pow((pr-.8)/.5,2))),_l=Math.min(aa*1.2,1);S.uLamp.value[4].set(nt.pos.x+nt.radius*(.6+_l*(1.05*Math.cos(cu)-.6)),nt.pos.y+_l*1.05*nt.radius*Math.sin(cu),nt.pos.z+.5+.5*_l,1.1*ra*(.4+.6*wt)*(1+.5*He)+rn("ig",n?5.5:150)*rf*(.35+.65*ra)),S.uLampC.value[4].copy(nt.hot)}if(E.setTouch)for(let nt=0;nt<6;nt++){let Lt=Pe.imp[nt],Nn=Pe.t-Lt.t0;E.setTouch(nt,Lt.amp>0&&Nn<5?Nn:-1,Math.min(Lt.amp,1))}Pe.heal=1-.5*De;for(let nt=0;nt<6;nt++){let Lt=Pe.imp[nt];E.uniforms.uImp.value[nt].set(Lt.pos.x,Lt.pos.y,Lt.pos.z,Pe.impStrength(nt)),E.uniforms.uImpV.value[nt].copy(Lt.vel)}let $i=1-Math.exp(-ue*2.2);ne.sx+=(ne.x*dn-ne.sx)*$i,ne.sy+=(ne.y*dn-ne.sy)*$i,kt.has("nodrift")?f.position.copy(X):f.position.set(X.x+Math.sin(V*.11)*.05+ne.sx*.08,X.y+Math.sin(V*.083+1.2)*.02+ne.sy*.035,X.z+Math.sin(V*.07+.5)*.06),b.set($.x+(f.position.x-X.x)*.55,$.y+(f.position.y-X.y)*.4,$.z),f.up.set(0,1,0),f.lookAt(b),f.updateMatrixWorld(!0),ee(rn("fx",xe.fx),rn("fy",xe.fy),rn("zoom",xe.zoom+.42*Dt*(1-lt))),S.uCamPos.value.copy(f.position),Te.update(V,ue,Z,_.height,_.width),_.comp.uHeat.value.copy(Te.state.heat),_.comp.uBloomAt.value.copy(Te.state.bloom),_.comp.uAspect.value=f.aspect;{let nt=Te.state.answer,Lt=(n?1.4:1)*rn("ans",.6);_.comp.uAnswer.value.set(nt.x*Lt*(.6+.4*W(.2,.45,Z)),nt.y*Lt*(n?1:1.7)*(1-.6*W(.55,.8,Z)))}_.comp.uAnswerT.value.copy(Te.state.answerT);{let nt=E.light,Lt=Oe.copy(nt.pos).project(f);Ie.set(0,0,-1).applyQuaternion(f.quaternion),_.comp.uLensAt.value.set(Lt.x*.5+.5,Lt.y*.5+.5,1.5*nt.radius*f.projectionMatrix.elements[5]/(2*12.9),ve.copy(nt.pos).sub(f.position).dot(Ie))}if(O.common.uBusy.value=S.uRing.value.some(nt=>nt.z>-50&&V-nt.z<4.5)||S.uWave.value.some(nt=>nt.z>-50&&V-nt.z<4.5)?1:0,O.common.uStand.value=.5-(xe.seam-.5)*1.6,me.pool)for(let nt=0;nt<3;nt++)for(let[Lt,Nn,ra,aa]of[["c",O.common.uPoolC,$e.p,Te.state.cold],["h",O.common.uPoolH,$e.m,Te.state.hot]]){let pr=me.pool[Lt][nt];Nn.value[nt].fromArray(pr.c).multiplyScalar(pr.k*rn("pool",25)*(.5+.5*ra.k)*(1+.5*aa))}O.common.uMirrorK.value=rn("mk",1),O.common.uMirrorD.value=D>=6?rn("md",18):9,O.update(f,ht,de/he*(1-.5*Dt)*(1-rn("rl",xe.low)*Ot)),_.comp.uExposure.value=he*(1-.32*lt*(1-xe.free)),O.setSwitch((.9-Z)/.8),re(),L.project(f,qe),f.getWorldDirection(E.uniforms.uViewDir.value),k.uniforms.uFocus.value=f.position.distanceTo(E.uniforms.uOrigin.value),k.uniforms.uAperture.value=12,k.uniforms.uTanHalf.value=Math.tan(f.fov*Math.PI/360)/ke.z,k.uniforms.uBox0.value.set(f.position.x-9,Math.max(f.position.y-3,.1),f.position.z-16)}let fe=kt.has("clean")?[]:[...document.querySelectorAll(".scene--both .split__l, .scene--both .split__r, .turn__a, .turn__b")].filter(V=>!V.querySelector(".split__l, .split__r"));function re(){let V=_.comp.uWords.value,ue=0;for(let xe of fe){if(ue>5)break;let De=xe.getBoundingClientRect();De.width<4||De.bottom<-80||De.top>qe+80||V[ue++].set((De.left+De.width/2)/Ve,(De.top+De.height/2)/qe,De.width/2/Ve,De.height/2/qe)}for(;ue<6;ue++)V[ue].z=0}let oe=[E.group,L.group,k.mesh,Te.group];dr.enter({scene:y,seam:()=>Z,camera:f,core:E,sim:Pe,shared:S,post:_,wake:R,kinds:[[E.group,"ring"],[L.group,"strings"],[k.mesh,"dust"],[O.group,"room"]]});function Be(){let V=E.getCount(),ue=!kt.has("nolive");k.mesh.visible=Te.group.visible=!1,O.group.visible=!1,E.group.visible=L.group.visible=ue,E.setCount(V*t.reflShards),N.render(i,y,f,b),E.setCount(V),N.mesh.visible=!1,O.group.visible=!0;for(let xe of oe)xe.visible=ue;i.setRenderTarget(_.sceneTarget),i.clear(),i.render(y,f),_.render(f,Sn++)}Ht(!0);let Ke={stage:Xt,sim:Pe,core:E,comp:O,lens:ke,cross:Te,getWorld:()=>1-Z,probe:()=>[we.x,we.y,we.z,C.x,C.y,L.hand(ne.x,ne.y,dn,f.aspect,0).x,dn].map(V=>+V.toFixed(4)),state:()=>({t:+S.uTime.value.toFixed(3),still:si,scene:Xt.out.scene,light:Xt.out.light,seam:+Xt.out.seam.toFixed(4),fx:+Xt.out.fx.toFixed(4),zoom:+ke.z.toFixed(4),x:+ke.x.toFixed(4),need:+ke.need.toFixed(4),energy:+Xt.out.energy.toFixed(3),y:scrollY,res:Kt.dataset.res,tier:e,arrivals:Te.state.arrivals})};window.builderguy=Ke;let ze=V=>(...ue)=>si||document.hidden?V===Te.link?vl(...ue):!1:V(...ue);if(Object.assign(window.room,{link:ze(Te.link),touch:ze((V,ue)=>Te.touch(V,ue,!0)),strike:ze((V,ue)=>Te.strike(V,ue,!0)),show:ze((V,ue,xe,De)=>(R(600),Te.show(V,ue,xe,De)))}),Xt.onArrive=V=>{if(si||document.hidden||!V)return;let ue=V.el&&V.el.dataset.side;Te.echo(ue==="build"?!0:ue==="think"?!1:Z<.5)},ii){let V=rn("t",7)||7,ue=1/60,xe=()=>({...Xt.snap(),...kt.has("seam")?{seam:rn("seam")}:{},...kt.has("light")?{light:kt.get("light")}:{},energy:0}),De=xe();for(let st=0;st<V;st+=ue)Pe.step(ue),q(st,ue,De);sa(De.seam);let Ze=()=>{De=xe(),q(V,0,De),Be()};for(let st=0;st<3;st++)Ze();i.getContext().finish(),Kt.classList.add("hero-live"),xl(Ke),window.__draw=Ze,window.__grab=()=>(Ze(),new Promise(st=>Ri.toBlob(ct=>fetch("/__save?name="+encodeURIComponent(kt.get("grab")||"grab"),{method:"POST",body:ct}).then(()=>st(ct.size)),"image/png"))),requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__ready=!0}));return}let Ge=0,et=0,tt=16.7,ft=0,Je=0,vt=0,Yt=0,Bt=performance.now();if(!n)for(let V of["pointermove","pointerdown","wheel","scroll","keydown","touchstart"])addEventListener(V,()=>{Bt=performance.now(),Yt&&en()},{passive:!0});if(!n)for(let V of["resize","still"])addEventListener(V,()=>en());let Vt=V=>Wt||je||kt.has("step")||Xt.out.moving||V-Bt<1500?0:V-Bt>45e3||!document.hasFocus()?29:11,Wt=Ps?{dts:[],cpu:[],done:!1}:null,je=kt.has("trace")?window.__trace=[]:null,nn=0,At=n?iu[0][2]:0,ri=0,on=0,Zi=!1,ai=0,Pi=E.getCount(),Mt=n&&r()>28;function ln(V){nn=V;let[ue,xe,De]=iu[V];dt=ue,At=De,E.setCount(Pi*xe),A(),Ht(!0),tt=De>20?33.3:16.7,Je=60,ft=0,Kt.dataset.ease=V}function Dn(V){a=requestAnimationFrame(Dn);let ue=0;if(n&&!Wt){if(ri&&(on+=(Math.min(V-ri,100)-on)*.05),ri=V,Ge&&V-Ge<(Jt?Math.max(At,29):At))return}else if(!n&&(ue=Math.max(Jt?29:0,Vt(V)),Ge&&Sn>8&&V-Ge<ue))return;let xe=Ge?Math.min((V-Ge)/1e3,1):1/60;Ge=V;let De=Xt.step(xe);if(sa(De.seam),si&&Sn>3&&!De.moving&&V>T&&!Wt){if(n)return;++Yt>30&&!ie.length&&!kt.has("step")?c():ie.length&&ie.shift()();return}Yt=0;let Ze=si?0:Math.min(xe,.05);if(et+=Ze,ne.fresh&&(!si&&Pe.pointer(ne.w,ne.v,ne.down,ne.near,1)&&bd(Me(ne.x)?"metal":"piano",et),ne.fresh=!1),Pe.base=(.55+1.3*(1-De.seam)+.9*De.energy)*(1+(Le.hot?.9:-.5)*Le.level),Pe.step(Ze),dr.frame(Ze),ie.length&&De.energy<.15)for(let ct=performance.now(),Nt=ie.length;ie.length&&ie.length>Nt-6&&performance.now()-ct<1.5;)ie.shift()();let st=performance.now();if(q(et,Ze,De),Be(),je&&je.push([+V.toFixed(1),Math.round(scrollY),+Xt.out.seam.toFixed(5),+ke.x.toFixed(5),+ke.z.toFixed(5),De.scene,+(performance.now()-st).toFixed(2),+(ke.z-ke.need).toFixed(4)]),Sn===2&&(Kt.classList.add("hero-live"),window.__liveAt=Math.round(performance.now()),setTimeout(()=>te().catch(()=>{}),700)),Wt){++Je>60&&!Wt.done&&(Wt.dts.push(xe*1e3),Wt.cpu.push(performance.now()-st),Wt.dts.length>=rn("frames",300)&&Zt());return}if(!(n?Jt:ue>20)){if(tt+=(Math.min(xe*1e3,100)-tt)*.05,n){if(++Je>150&&!kt.has("fixed"))if(ft=tt>(At>20||Mt?41:21.5)?ft+xe:0,Mt&&on<22&&(Mt=!1),ft>2&&De.energy<.05&&nn<iu.length-1){let ct=nn>2?nn+1:Mt?3:tt>41?4:nn&&Math.abs(tt-ai)<2?3:nn+1;tt>41&&(Zi=!0),ai=tt,ln(ct)}else nn>2&&!Zi&&Je>300&&on>32&&tt<35&&(Zi=Mt=!0,ln(0));return}++Je>150&&vt<10&&!kt.has("fixed")&&(ft=tt>20.5&&xe<.1?ft+xe:0,ft>1&&De.energy<.05&&(ft=0,vt++,tt=16.7,Je=100,dt>.6?(dt*=.93,Ht(!0)):(E.setCount(E.getCount()*.75),A())))}}function Zt(){Wt.done=!0;let V=i.getContext(),ue=new Uint8Array(4),xe=40,De=()=>{for(let Nt=0;Nt<xe;Nt++)et+=1/60,Pe.step(1/60),q(et,1/60,Xt.out),Be();V.readPixels(0,0,1,1,V.RGBA,V.UNSIGNED_BYTE,ue)};De();let Ze=performance.now();De(),De();let st=(performance.now()-Ze)/(xe*2),ct=Nt=>{let wt=Nt.slice().sort((cn,Kn)=>cn-Kn);return{p50:+wt[wt.length>>1].toFixed(2),p95:+wt[Math.floor(wt.length*.95)].toFixed(2),max:+wt[wt.length-1].toFixed(2)}};window.__perf={fullFrameMs:+st.toFixed(2),frame:ct(Wt.dts),script:ct(Wt.cpu),res:Kt.dataset.res,tier:e,textures:i.info.memory.textures}}if(kt.has("step")){let V=1e3;window.__step=ue=>{V+=ue,Dn(V),c()}}function en(){kt.has("step")||(Yt=0,!a&&!document.hidden&&!o&&(Ge=0,a=requestAnimationFrame(Dn)))}if(document.addEventListener("visibilitychange",()=>document.hidden?c():en()),Xt.measure(),Xt.snap(),!kt.has("step")){v(y);let V=(async()=>{for(let ue of H.textures)(ue.onUpdate||ue.isDataTexture)&&(i.initTexture(ue),await new Promise(xe=>setTimeout(xe,0)))})();if(await Promise.race([Promise.all([...m,V]),new Promise(ue=>setTimeout(ue,4e3))]).catch(()=>{}),o||fr)return}if(!Ps&&!n&&!kt.has("step")){let V=i.getContext(),ue=async()=>{let De=performance.now();q(0,1/60,Xt.step(1/60)),Be(),Sn=0;let Ze=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);for(V.flush();V.clientWaitSync(Ze,0,0)===V.TIMEOUT_EXPIRED&&performance.now()-De<400;)await new Promise(st=>setTimeout(st,1));return V.deleteSync(Ze),performance.now()-De};await ue();let xe=await ue();xe>20&&(xe=Math.min(xe,await ue(),await ue())),xe=rn("first",xe),window.__first=+xe.toFixed(1),xe>20&&!kt.has("fixed")&&(dt=Math.min(Math.max(Math.sqrt(14/xe),.58,Ve/_.width),1),Ht(!0))}en(),xl(Ke),Ri.dispatchEvent(new CustomEvent("hero:ready",{bubbles:!0,detail:Ke})),window.__ready=!0}Ix();export{iw as hero};
