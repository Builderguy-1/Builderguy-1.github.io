var cu=0,bl=1,uu=2;var cr=1,hu=2,Rs=3,Di=0,hn=1,Ht=2,gi=0,Cs=1,mn=2,El=3,Tl=4,Ni=5;var vi=100,du=101,fu=102,pu=103,mu=104,gu=200,Hn=201,vu=202,xu=203,Al=204,xi=205,_u=206,yu=207,Mu=208,Su=209,wu=210,bu=211,Eu=212,Tu=213,Au=214,oa=0,vs=1,la=2,xs=3,ca=4,ua=5,ha=6,da=7,Rl=0,Ru=1,Cu=2,Pn=0,Cl=1,Pl=2,Il=3,Ll=4,Dl=5,Nl=6,Fl=7;var Ul=300,_i=301,Fi=302,ur=303,hr=304,_s=1e3,Rn=1001,fa=1002,St=1003,Ba=1004;var Ol=1005;var Pt=1006,Pu=1007;var bn=1008;var dn=1009,Bl=1010,zl=1011,Ps=1012,za=1013,En=1014,gn=1015,jt=1016,ka=1017,Ha=1018,$i=1020,kl=35902,Hl=35899,Vl=1021,Gl=1022,Qt=1023,Zn=1026,jn=1027,Is=1028,Va=1029,Ui=1030,Ga=1031;var Wa=1033,dr=33776,fr=33777,pr=33778,mr=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,Ka=36196,Ja=37492,$a=37496,ja=37488,Qa=37489,gr=37490,eo=37491,to=37808,no=37809,io=37810,so=37811,ro=37812,ao=37813,oo=37814,lo=37815,co=37816,uo=37817,ho=37818,fo=37819,po=37820,mo=37821,go=36492,vo=36494,xo=36495,_o=36283,yo=36284,vr=36285,Mo=36286;var Ys=2300,pa=2301,sa=2302,vl=2303,xl=2400,_l=2401,yl=2402;var Iu=3200;var Wl=0,Lu=1,qt="",Mn="srgb",Xi="srgb-linear",Zs="linear",Tt="srgb";var ra=7680;var Du=519,Nu=512,Fu=513,Uu=514,Xl=515,Ou=516,Bu=517,ql=518,Yl=519,zu=35044,Qn=35048;var Zl="300 es",Cn=2e3,Ks=2001;function Md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Sd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Sd.Float16Array=Float16Array);function wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ku(){let i=ys("canvas");return i.style.display="block",i}var Nc={},Ms=null;function Kl(...i){let e="THREE."+i.shift();Ms?Ms("log",e,...i):console.log(e,...i)}function Hu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qe(...i){i=Hu(i);let e="THREE."+i.shift();if(Ms)Ms("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=Hu(i);let e="THREE."+i.shift();if(Ms)Ms("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){let e=i.join(" ");e in Nc||(Nc[e]=!0,Qe(...i))}function Vu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Gu={[oa]:oa,[la]:ha,[ca]:ca,[xs]:ua,[vs]:vs,[ha]:la,[da]:da,[ua]:xs},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xo=Math.PI/180,ma=180/Math.PI;function xr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function qo(i,e,t){return(1-t)*i+t*e}function So(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Jl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Td(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nc=class nc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};nc.prototype.isVector2=!0;var We=nc,Jn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,l){let c=n[s+0],o=n[s+1],h=n[s+2],g=n[s+3],u=r[a+0],d=r[a+1],x=r[a+2],_=r[a+3];if(g!==_||c!==u||o!==d||h!==x){let p=c*u+o*d+h*x+g*_;p<0&&(u=-u,d=-d,x=-x,_=-_,p=-p);let m=1-l;if(p<.9995){let M=Math.acos(p),T=Math.sin(M);m=Math.sin(m*M)/T,l=Math.sin(l*M)/T,c=c*m+u*l,o=o*m+d*l,h=h*m+x*l,g=g*m+_*l}else{c=c*m+u*l,o=o*m+d*l,h=h*m+x*l,g=g*m+_*l;let M=1/Math.sqrt(c*c+o*o+h*h+g*g);c*=M,o*=M,h*=M,g*=M}}e[t]=c,e[t+1]=o,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let l=n[s],c=n[s+1],o=n[s+2],h=n[s+3],g=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return e[t]=l*x+h*g+c*d-o*u,e[t+1]=c*x+h*u+o*g-l*d,e[t+2]=o*x+h*d+l*u-c*g,e[t+3]=h*x-l*g-c*u-o*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,c=Math.sin,o=l(n/2),h=l(s/2),g=l(r/2),u=c(n/2),d=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=u*h*g+o*d*x,this._y=o*d*g-u*h*x,this._z=o*h*x+u*d*g,this._w=o*h*g-u*d*x;break;case"YXZ":this._x=u*h*g+o*d*x,this._y=o*d*g-u*h*x,this._z=o*h*x-u*d*g,this._w=o*h*g+u*d*x;break;case"ZXY":this._x=u*h*g-o*d*x,this._y=o*d*g+u*h*x,this._z=o*h*x+u*d*g,this._w=o*h*g-u*d*x;break;case"ZYX":this._x=u*h*g-o*d*x,this._y=o*d*g+u*h*x,this._z=o*h*x-u*d*g,this._w=o*h*g+u*d*x;break;case"YZX":this._x=u*h*g+o*d*x,this._y=o*d*g+u*h*x,this._z=o*h*x-u*d*g,this._w=o*h*g-u*d*x;break;case"XZY":this._x=u*h*g-o*d*x,this._y=o*d*g-u*h*x,this._z=o*h*x+u*d*g,this._w=o*h*g+u*d*x;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],l=t[5],c=t[9],o=t[2],h=t[6],g=t[10],u=n+l+g;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-o)*d,this._z=(a-s)*d}else if(n>l&&n>g){let d=2*Math.sqrt(1+n-l-g);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+o)/d}else if(l>g){let d=2*Math.sqrt(1+l-n-g);this._w=(r-o)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+g-n-l);this._w=(a-s)/d,this._x=(r+o)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=t._x,c=t._y,o=t._z,h=t._w;return this._x=n*h+a*l+s*o-r*c,this._y=s*h+a*c+r*l-n*o,this._z=r*h+a*o+n*c-s*l,this._w=a*h-n*l-s*c-r*o,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-t;if(l<.9995){let o=Math.acos(l),h=Math.sin(o);c=Math.sin(c*o)/h,t=Math.sin(t*o)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ic=class ic{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,l=e.z,c=e.w,o=2*(a*s-l*n),h=2*(l*t-r*s),g=2*(r*n-a*t);return this.x=t+c*o+a*g-l*h,this.y=n+c*h+l*o-r*g,this.z=s+c*g+r*h-a*o,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,l=t.y,c=t.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yo.copy(this).projectOnVector(e),this.sub(Yo)}reflect(e){return this.sub(Yo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ic.prototype.isVector3=!0;var k=ic,Yo=new k,Fc=new Jn,sc=class sc{constructor(e,t,n,s,r,a,l,c,o){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o)}set(e,t,n,s,r,a,l,c,o){let h=this.elements;return h[0]=e,h[1]=s,h[2]=l,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[3],c=n[6],o=n[1],h=n[4],g=n[7],u=n[2],d=n[5],x=n[8],_=s[0],p=s[3],m=s[6],M=s[1],T=s[4],R=s[7],A=s[2],w=s[5],f=s[8];return r[0]=a*_+l*M+c*A,r[3]=a*p+l*T+c*w,r[6]=a*m+l*R+c*f,r[1]=o*_+h*M+g*A,r[4]=o*p+h*T+g*w,r[7]=o*m+h*R+g*f,r[2]=u*_+d*M+x*A,r[5]=u*p+d*T+x*w,r[8]=u*m+d*R+x*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8];return t*a*h-t*l*o-n*r*h+n*l*c+s*r*o-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],g=h*a-l*o,u=l*c-h*r,d=o*r-a*c,x=t*g+n*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=g*_,e[1]=(s*o-h*n)*_,e[2]=(l*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-l*t)*_,e[6]=d*_,e[7]=(n*c-o*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,l){let c=Math.cos(r),o=Math.sin(r);return this.set(n*c,n*o,-n*(c*a+o*l)+a+e,-s*o,s*c,-s*(-o*a+c*l)+l+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zo.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zo.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};sc.prototype.isMatrix3=!0;var it=sc,Zo=new it,Uc=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ad(){let i={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=hi(s.r),s.g=hi(s.g),s.b=hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qt?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xi]:{primaries:e,whitePoint:n,transfer:Zs,toXYZ:Uc,fromXYZ:Oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mn},outputColorSpaceConfig:{drawingBufferColorSpace:Mn}},[Mn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Uc,fromXYZ:Oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mn}}}),i}var dt=Ad();function hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ns,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ns===void 0&&(ns=ys("canvas")),ns.width=e.width,ns.height=e.height;let s=ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hi(t[n]/255)*255):t[n]=hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Rd=0,Ss=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Ko(s[a].image)):r.push(Ko(s[a]))}else r=Ko(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ko(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}var Cd=0,Jo=new k,tn=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Rn,s=Rn,r=Pt,a=bn,l=Qt,c=dn,o=i.DEFAULT_ANISOTROPY,h=qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=xr(),this.name="",this.source=new Ss(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=o,this.format=l,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jo).x}get height(){return this.source.getSize(Jo).y}get depth(){return this.source.getSize(Jo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ul)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case _s:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case _s:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ul;tn.DEFAULT_ANISOTROPY=1;var rc=class rc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,o=c[0],h=c[4],g=c[8],u=c[1],d=c[5],x=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(g-_)<.01&&Math.abs(x-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(g+_)<.1&&Math.abs(x+p)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(o+1)/2,R=(d+1)/2,A=(m+1)/2,w=(h+u)/4,f=(g+_)/4,E=(x+p)/4;return T>R&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=f/n):R>A?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=w/s,r=E/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=f/r,s=E/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-x)*(p-x)+(g-_)*(g-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(g-_)/M,this.z=(u-h)/M,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rc.prototype.isVector4=!0;var Je=rc,va=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Je(0,0,e,t),this.scissorTest=!1,this.viewport=new Je(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=e,c.height=t,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ss(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kt=class extends va{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Js=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ws=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oa=class Oa{constructor(e,t,n,s,r,a,l,c,o,h,g,u,d,x,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,l,c,o,h,g,u,d,x,_,p)}set(e,t,n,s,r,a,l,c,o,h,g,u,d,x,_,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=c,m[2]=o,m[6]=h,m[10]=g,m[14]=u,m[3]=d,m[7]=x,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oa().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/is.setFromMatrixColumn(e,0).length(),r=1/is.setFromMatrixColumn(e,1).length(),a=1/is.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),o=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let u=a*h,d=a*g,x=l*h,_=l*g;t[0]=c*h,t[4]=-c*g,t[8]=o,t[1]=d+x*o,t[5]=u-_*o,t[9]=-l*c,t[2]=_-u*o,t[6]=x+d*o,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,d=c*g,x=o*h,_=o*g;t[0]=u+_*l,t[4]=x*l-d,t[8]=a*o,t[1]=a*g,t[5]=a*h,t[9]=-l,t[2]=d*l-x,t[6]=_+u*l,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,d=c*g,x=o*h,_=o*g;t[0]=u-_*l,t[4]=-a*g,t[8]=x+d*l,t[1]=d+x*l,t[5]=a*h,t[9]=_-u*l,t[2]=-a*o,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,d=a*g,x=l*h,_=l*g;t[0]=c*h,t[4]=x*o-d,t[8]=u*o+_,t[1]=c*g,t[5]=_*o+u,t[9]=d*o-x,t[2]=-o,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,d=a*o,x=l*c,_=l*o;t[0]=c*h,t[4]=_-u*g,t[8]=x*g+d,t[1]=g,t[5]=a*h,t[9]=-l*h,t[2]=-o*h,t[6]=d*g+x,t[10]=u-_*g}else if(e.order==="XZY"){let u=a*c,d=a*o,x=l*c,_=l*o;t[0]=c*h,t[4]=-g,t[8]=o*h,t[1]=u*g+_,t[5]=a*h,t[9]=d*g-x,t[2]=x*g-d,t[6]=l*h,t[10]=_*g+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Id)}lookAt(e,t,n){let s=this.elements;return _n.subVectors(e,t),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),bi.crossVectors(n,_n),bi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),bi.crossVectors(n,_n)),bi.normalize(),Ir.crossVectors(_n,bi),s[0]=bi.x,s[4]=Ir.x,s[8]=_n.x,s[1]=bi.y,s[5]=Ir.y,s[9]=_n.y,s[2]=bi.z,s[6]=Ir.z,s[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],l=n[4],c=n[8],o=n[12],h=n[1],g=n[5],u=n[9],d=n[13],x=n[2],_=n[6],p=n[10],m=n[14],M=n[3],T=n[7],R=n[11],A=n[15],w=s[0],f=s[4],E=s[8],F=s[12],S=s[1],O=s[5],$=s[9],I=s[13],q=s[2],G=s[6],ne=s[10],J=s[14],Q=s[3],N=s[7],X=s[11],j=s[15];return r[0]=a*w+l*S+c*q+o*Q,r[4]=a*f+l*O+c*G+o*N,r[8]=a*E+l*$+c*ne+o*X,r[12]=a*F+l*I+c*J+o*j,r[1]=h*w+g*S+u*q+d*Q,r[5]=h*f+g*O+u*G+d*N,r[9]=h*E+g*$+u*ne+d*X,r[13]=h*F+g*I+u*J+d*j,r[2]=x*w+_*S+p*q+m*Q,r[6]=x*f+_*O+p*G+m*N,r[10]=x*E+_*$+p*ne+m*X,r[14]=x*F+_*I+p*J+m*j,r[3]=M*w+T*S+R*q+A*Q,r[7]=M*f+T*O+R*G+A*N,r[11]=M*E+T*$+R*ne+A*X,r[15]=M*F+T*I+R*J+A*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],l=e[5],c=e[9],o=e[13],h=e[2],g=e[6],u=e[10],d=e[14],x=e[3],_=e[7],p=e[11],m=e[15],M=c*d-o*u,T=l*d-o*g,R=l*u-c*g,A=a*d-o*h,w=a*u-c*h,f=a*g-l*h;return t*(_*M-p*T+m*R)-n*(x*M-p*A+m*w)+s*(x*T-_*A+m*f)-r*(x*R-_*w+p*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],l=e[9],c=e[2],o=e[6],h=e[10];return t*(a*h-l*o)-n*(r*h-l*c)+s*(r*o-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],l=e[5],c=e[6],o=e[7],h=e[8],g=e[9],u=e[10],d=e[11],x=e[12],_=e[13],p=e[14],m=e[15],M=t*l-n*a,T=t*c-s*a,R=t*o-r*a,A=n*c-s*l,w=n*o-r*l,f=s*o-r*c,E=h*_-g*x,F=h*p-u*x,S=h*m-d*x,O=g*p-u*_,$=g*m-d*_,I=u*m-d*p,q=M*I-T*$+R*O+A*S-w*F+f*E;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/q;return e[0]=(l*I-c*$+o*O)*G,e[1]=(s*$-n*I-r*O)*G,e[2]=(_*f-p*w+m*A)*G,e[3]=(u*w-g*f-d*A)*G,e[4]=(c*S-a*I-o*F)*G,e[5]=(t*I-s*S+r*F)*G,e[6]=(p*R-x*f-m*T)*G,e[7]=(h*f-u*R+d*T)*G,e[8]=(a*$-l*S+o*E)*G,e[9]=(n*S-t*$-r*E)*G,e[10]=(x*w-_*R+m*M)*G,e[11]=(g*R-h*w-d*M)*G,e[12]=(l*F-a*O-c*E)*G,e[13]=(t*O-n*F+s*E)*G,e[14]=(_*T-x*A-p*M)*G,e[15]=(h*A-g*T+u*M)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,l=e.y,c=e.z,o=r*a,h=r*l;return this.set(o*a+n,o*l-s*c,o*c+s*l,0,o*l+s*c,h*l+n,h*c-s*a,0,o*c-s*l,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,l=t._z,c=t._w,o=r+r,h=a+a,g=l+l,u=r*o,d=r*h,x=r*g,_=a*h,p=a*g,m=l*g,M=c*o,T=c*h,R=c*g,A=n.x,w=n.y,f=n.z;return s[0]=(1-(_+m))*A,s[1]=(d+R)*A,s[2]=(x-T)*A,s[3]=0,s[4]=(d-R)*w,s[5]=(1-(u+m))*w,s[6]=(p+M)*w,s[7]=0,s[8]=(x+T)*f,s[9]=(p-M)*f,s[10]=(1-(u+_))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=is.set(s[0],s[1],s[2]).length(),l=is.set(s[4],s[5],s[6]).length(),c=is.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let o=1/a,h=1/l,g=1/c;return Fn.elements[0]*=o,Fn.elements[1]*=o,Fn.elements[2]*=o,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=g,Fn.elements[9]*=g,Fn.elements[10]*=g,t.setFromRotationMatrix(Fn),n.x=a,n.y=l,n.z=c,this}makePerspective(e,t,n,s,r,a,l=Cn,c=!1){let o=this.elements,h=2*r/(t-e),g=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),x,_;if(c)x=r/(a-r),_=a*r/(a-r);else if(l===Cn)x=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(l===Ks)x=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=u,o[12]=0,o[1]=0,o[5]=g,o[9]=d,o[13]=0,o[2]=0,o[6]=0,o[10]=x,o[14]=_,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,s,r,a,l=Cn,c=!1){let o=this.elements,h=2/(t-e),g=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),x,_;if(c)x=1/(a-r),_=a/(a-r);else if(l===Cn)x=-2/(a-r),_=-(a+r)/(a-r);else if(l===Ks)x=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return o[0]=h,o[4]=0,o[8]=0,o[12]=u,o[1]=0,o[5]=g,o[9]=0,o[13]=d,o[2]=0,o[6]=0,o[10]=x,o[14]=_,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Oa.prototype.isMatrix4=!0;var ht=Oa,is=new k,Fn=new ht,Pd=new k(0,0,0),Id=new k(1,1,1),bi=new k,Ir=new k,_n=new k,Bc=new ht,zc=new Jn,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],c=s[1],o=s[5],h=s[9],g=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,o),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,o)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,d),this._z=Math.atan2(-a,o)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,o));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,o),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,o),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zc.setFromEuler(this),this.setFromQuaternion(zc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ld=0,kc=new k,ss=new Jn,ri=new ht,Lr=new k,Gs=new k,Dd=new k,Nd=new Jn,Hc=new k(1,0,0),Vc=new k(0,1,0),Gc=new k(0,0,1),Wc={type:"added"},Fd={type:"removed"},rs={type:"childadded",child:null},$o={type:"childremoved",child:null},jo=!0,Qo=!0,zn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new k,t=new $n,n=new Jn,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new it}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=jo,this.matrixWorldAutoUpdate=Qo,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.multiply(ss),this}rotateOnWorldAxis(e,t){return ss.setFromAxisAngle(e,t),this.quaternion.premultiply(ss),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return kc.copy(e).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(Gs,Lr,this.up):ri.lookAt(Lr,Gs,this.up),this.quaternion.setFromRotationMatrix(ri),s&&(ri.extractRotation(s.matrixWorld),ss.setFromRotationMatrix(ri),this.quaternion.premultiply(ss.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),rs.child=e,this.dispatchEvent(rs),rs.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fd),$o.child=e,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,e,Dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let o=0,h=c.length;o<h;o++){let g=c[o];r(e.shapes,g)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,o=this.material.length;c<o;c++)l.push(r(e.materials,this.material[c]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(e.animations,c))}}if(t){let l=a(e.geometries),c=a(e.materials),o=a(e.textures),h=a(e.images),g=a(e.shapes),u=a(e.skeletons),d=a(e.animations),x=a(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),o.length>0&&(n.textures=o),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(l){let c=[];for(let o in l){let h=l[o];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qo=e}};zn.DEFAULT_UP=new k(0,1,0);var en=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,o=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(o&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),m=this._getHandJoint(o,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=o.joints["index-finger-tip"],g=o.joints["thumb-tip"],u=h.position.distanceTo(g.position),d=.02,x=.005;o.inputState.pinching&&u>d+x?(o.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!o.inputState.pinching&&u<=d-x&&(o.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),o!==null&&(o.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new en;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Wu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},ki={h:0,s:0,l:0};function el(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var rt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=bd(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=el(a,r,e+1/3),this.g=el(a,r,e),this.b=el(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Mn){function n(r){r!==void 0&&parseFloat(r)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mn){let n=Wu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mn){return dt.workingToColorSpace(on.copy(this),e),Math.round(ot(on.r*255,0,255))*65536+Math.round(ot(on.g*255,0,255))*256+Math.round(ot(on.b*255,0,255))}getHexString(e=Mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,o,h=(l+a)/2;if(l===a)c=0,o=0;else{let g=a-l;switch(o=h<=.5?g/(a+l):g/(2-a-l),a){case n:c=(s-r)/g+(s<r?6:0);break;case s:c=(r-n)/g+2;break;case r:c=(n-s)/g+4;break}c/=6}return e.h=c,e.s=o,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Mn){dt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Mn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Un),this.setHSL(Un.h+e,Un.s+t,Un.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Un),e.getHSL(ki),Un.s===0&&(Un.h=ki.h),ki.s===0&&(ki.h=Un.h);let n=qo(Un.h,ki.h,t),s=qo(Un.s,ki.s,t),r=qo(Un.l,ki.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new rt;rt.NAMES=Wu;var qi=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},On=new k,ai=new k,tl=new k,oi=new k,as=new k,os=new k,Xc=new k,nl=new k,il=new k,sl=new k,rl=new Je,al=new Je,ol=new Je,js=class i{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),On.subVectors(e,t),s.cross(On);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){On.subVectors(s,t),ai.subVectors(n,t),tl.subVectors(e,t);let a=On.dot(On),l=On.dot(ai),c=On.dot(tl),o=ai.dot(ai),h=ai.dot(tl),g=a*o-l*l;if(g===0)return r.set(0,0,0),null;let u=1/g,d=(o*c-l*h)*u,x=(a*h-l*c)*u;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(e,t,n,s,r,a,l,c){return this.getBarycoord(e,t,n,s,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(a,oi.y),c.addScaledVector(l,oi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return rl.setScalar(0),al.setScalar(0),ol.setScalar(0),rl.fromBufferAttribute(e,t),al.fromBufferAttribute(e,n),ol.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rl,r.x),a.addScaledVector(al,r.y),a.addScaledVector(ol,r.z),a}static isFrontFacing(e,t,n,s){return On.subVectors(n,t),ai.subVectors(e,t),On.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return On.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),On.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,l;as.subVectors(s,n),os.subVectors(r,n),nl.subVectors(e,n);let c=as.dot(nl),o=os.dot(nl);if(c<=0&&o<=0)return t.copy(n);il.subVectors(e,s);let h=as.dot(il),g=os.dot(il);if(h>=0&&g<=h)return t.copy(s);let u=c*g-h*o;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(as,a);sl.subVectors(e,r);let d=as.dot(sl),x=os.dot(sl);if(x>=0&&d<=x)return t.copy(r);let _=d*o-c*x;if(_<=0&&o>=0&&x<=0)return l=o/(o-x),t.copy(n).addScaledVector(os,l);let p=h*x-d*g;if(p<=0&&g-h>=0&&d-x>=0)return Xc.subVectors(r,s),l=(g-h)/(g-h+(d-x)),t.copy(s).addScaledVector(Xc,l);let m=1/(p+_+u);return a=_*m,l=u*m,t.copy(n).addScaledVector(as,a).addScaledVector(os,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ri=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ws),Nr.subVectors(this.max,Ws),ls.subVectors(e.a,Ws),cs.subVectors(e.b,Ws),us.subVectors(e.c,Ws),!ll(Od,ls,cs,us,Nr)))return!1;Ei.subVectors(cs,ls),Ti.subVectors(us,cs),Hi.subVectors(ls,us);let t=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Hi.z,Hi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Hi.z,0,-Hi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Hi.y,Hi.x,0];return ll(t,ls,cs,us,Nr)?(Fr.crossVectors(Ei,Ti),t=[Fr.x,Fr.y,Fr.z],ll(t,ls,cs,us,Nr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},li=[new k,new k,new k,new k,new k,new k,new k,new k],Bn=new k,Dr=new Ri,ls=new k,cs=new k,us=new k,Ei=new k,Ti=new k,Hi=new k,Ws=new k,Nr=new k,Fr=new k,Vi=new k,Od=[1,0,0,0,1,0,0,0,1];function ll(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);let l=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=e.dot(Vi),o=t.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,o,h),Math.min(c,o,h))>l)return!1}return!0}var Vt=new k,Ur=new We,Bd=0,_t=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zu,this.updateRanges=[],this.gpuType=gn,this.version=0,this._normalizationScale=e!==void 0?Jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Td(e,this.array)}};var Qs=class extends _t{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var er=class extends _t{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $t=class extends _t{constructor(e,t,n){super(new Float32Array(e),t,n)}},zd=new Ri,Xs=new k,cl=new k,Yi=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Xs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(cl)),this.expandByPoint(Xs.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},kd=0,An=new ht,ul=new zn,hs=new k,yn=new Ri,qs=new Ri,Xn=new k,Or=new k,Br=new k,Bt=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Md(e)?er:Qs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,yn.min),Br.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Or),this.boundingBox.expandByPoint(Br)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];qs.setFromBufferAttribute(l),this.morphTargetsRelative?(Or.addVectors(yn.min,qs.min),Br.addVectors(yn.max,qs.max),yn.expandByPoint(Or),yn.expandByPoint(Br)):(yn.expandByPoint(qs.min),yn.expandByPoint(qs.max))}yn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Xn));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],c=this.morphTargetsRelative;for(let o=0,h=l.count;o<h;o++)Xn.fromBufferAttribute(l,o),c&&(hs.fromBufferAttribute(e,o),Xn.add(hs)),s=Math.max(s,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _t(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],o=new Uint8Array(n.count);for(let F=0;F<n.count;F++)l[F]=new k,c[F]=new k;let h=new k,g=new k,u=new k,d=new We,x=new We,_=new We,p=new k,m=new k;function M(F,S,O){o[F]=o[S]=o[O]=1,h.fromBufferAttribute(n,F),g.fromBufferAttribute(n,S),u.fromBufferAttribute(n,O),d.fromBufferAttribute(r,F),x.fromBufferAttribute(r,S),_.fromBufferAttribute(r,O),g.sub(h),u.sub(h),x.sub(d),_.sub(d);let $=1/(x.x*_.y-_.x*x.y);isFinite($)&&(p.copy(g).multiplyScalar(_.y).addScaledVector(u,-x.y).multiplyScalar($),m.copy(u).multiplyScalar(x.x).addScaledVector(g,-_.x).multiplyScalar($),l[F].add(p),l[S].add(p),l[O].add(p),c[F].add(m),c[S].add(m),c[O].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let F=0,S=T.length;F<S;++F){let O=T[F],$=O.start,I=O.count;for(let q=$,G=Math.min(e.count,$+I);q<G;q+=3)M(e.getX(q+0),e.getX(q+1),e.getX(q+2))}let R=new k,A=new k,w=new k,f=new k;function E(F){w.fromBufferAttribute(s,F),f.copy(w);let S=l[F];R.copy(S),R.sub(w.multiplyScalar(w.dot(S))).normalize(),R.lengthSq()===0&&(Math.abs(f.x)<.9?R.set(1,0,0):R.set(0,1,0),R.crossVectors(f,R).normalize()),A.crossVectors(f,S);let $=A.dot(c[F])<0?-1:1;a.setXYZW(F,R.x,R.y,R.z,$)}for(let F=0,S=n.count;F<S;++F)o[F]&&E(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _t(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,l=new k,c=new k,o=new k,h=new k,g=new k;if(e)for(let u=0,d=e.count;u<d;u+=3){let x=e.getX(u+0),_=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,_),o.fromBufferAttribute(n,p),l.add(h),c.add(h),o.add(h),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,o.x,o.y,o.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(l,c){let o=l.array,h=l.itemSize,g=l.normalized,u=new o.constructor(c.length*h),d=0,x=0;for(let _=0,p=c.length;_<p;_++){l.isInterleavedBufferAttribute?d=c[_]*l.data.stride+l.offset:d=c[_]*h;for(let m=0;m<h;m++)u[x++]=o[d++]}return new _t(u,h,g)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],o=e(c,n);t.setAttribute(l,o)}let r=this.morphAttributes;for(let l in r){let c=[],o=r[l];for(let h=0,g=o.length;h<g;h++){let u=o[h],d=e(u,n);c.push(d)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let o=a[l];t.addGroup(o.start,o.count,o.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let o in c)c[o]!==void 0&&(e[o]=c[o]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let o=n[c];e.data.attributes[c]=o.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let o=this.morphAttributes[c],h=[];for(let g=0,u=o.length;g<u;g++){let d=o[g];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let o in s){let h=s[o];this.setAttribute(o,h.clone(t))}let r=e.morphAttributes;for(let o in r){let h=[],g=r[o];for(let u=0,d=g.length;u<d;u++)h.push(g[u].clone(t));this.morphAttributes[o]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let o=0,h=a.length;o<h;o++){let g=a[o];this.addGroup(g.start,g.count,g.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hl=new k,Hd=new k,Vd=new it,un=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=hl.subVectors(n,t).cross(Hd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(hl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vd.getNormalMatrix(e),s=this.coplanarPoint(hl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gd=0,Ci=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=xr(),this.name="",this.type="Material",this.blending=Cs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=xi,this.blendEquation=vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new un().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ci=new k,dl=new k,zr=new k,kr=new k,di=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(dl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zr),l=kr.dot(this.direction),c=-kr.dot(zr),o=kr.lengthSq(),h=Math.abs(1-a*a),g,u,d,x;if(h>0)if(g=a*c-l,u=a*l-c,x=r*h,g>=0)if(u>=-x)if(u<=x){let _=1/h;g*=_,u*=_,d=g*(g+a*u+2*l)+u*(a*g+u+2*c)+o}else u=r,g=Math.max(0,-(a*u+l)),d=-g*g+u*(u+2*c)+o;else u=-r,g=Math.max(0,-(a*u+l)),d=-g*g+u*(u+2*c)+o;else u<=-x?(g=Math.max(0,-(-a*r+l)),u=g>0?-r:Math.min(Math.max(-r,-c),r),d=-g*g+u*(u+2*c)+o):u<=x?(g=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+o):(g=Math.max(0,-(a*r+l)),u=g>0?r:Math.min(Math.max(-r,-c),r),d=-g*g+u*(u+2*c)+o);else u=a>0?-r:r,g=Math.max(0,-(a*u+l)),d=-g*g+u*(u+2*c)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(dl).addScaledVector(zr,u),d}intersectSphere(e,t){if(e.radius<0)return null;ci.subVectors(e.center,this.origin);let n=ci.dot(this.direction),s=ci.dot(ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,l,c,o=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,u=this.origin;return o>=0?(n=(e.min.x-u.x)*o,s=(e.max.x-u.x)*o):(n=(e.max.x-u.x)*o,s=(e.min.x-u.x)*o),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(l=(e.min.z-u.z)*g,c=(e.max.z-u.z)*g):(l=(e.max.z-u.z)*g,c=(e.min.z-u.z)*g),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,l=this.direction,c=l.x,o=l.y,h=l.z,g=e.x-a.x,u=e.y-a.y,d=e.z-a.z,x=t.x-a.x,_=t.y-a.y,p=t.z-a.z,m=n.x-a.x,M=n.y-a.y,T=n.z-a.z,R=Math.abs(c),A=Math.abs(o),w=Math.abs(h),f,E,F,S,O,$,I,q,G,ne,J,Q;if(R>=A&&R>=w?(F=c,$=g,G=x,Q=m,c>=0?(f=o,E=h,S=u,O=d,I=_,q=p,ne=M,J=T):(f=h,E=o,S=d,O=u,I=p,q=_,ne=T,J=M)):A>=w?(F=o,$=u,G=_,Q=M,o>=0?(f=h,E=c,S=d,O=g,I=p,q=x,ne=T,J=m):(f=c,E=h,S=g,O=d,I=x,q=p,ne=m,J=T)):(F=h,$=d,G=p,Q=T,h>=0?(f=c,E=o,S=g,O=u,I=x,q=_,ne=m,J=M):(f=o,E=c,S=u,O=g,I=_,q=x,ne=M,J=m)),F===0)return null;let N=f/F,X=E/F,j=1/F,ie=S-N*$,xe=O-X*$,W=I-N*G,le=q-X*G,ge=ne-N*Q,pe=J-X*Q,se=ge*le-pe*W,ye=ie*pe-xe*ge,Pe=W*xe-le*ie;if(s){if(se<0||ye<0||Pe<0)return null}else if((se<0||ye<0||Pe<0)&&(se>0||ye>0||Pe>0))return null;let ve=se+ye+Pe;if(ve===0)return null;let Ne=j*(se*$+ye*G+Pe*Q);return(ve>0?Ne<0:Ne>0)?null:this.at(Ne/ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xa=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},qc=new ht,Gi=new di,Hr=new Yi,Yc=new k,Vr=new k,Gr=new k,Wr=new k,Zc=new k,Kc=new k,Jc=new k,Xr=new We,qr=new We,Yr=new We,fl=new Je,Zr=new Je,$c=new k,Kr=new k,yt=class extends zn{constructor(e=new Bt,t=new xa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Zr.setScalar(0);for(let o=0,h=a.length;o<h;o++){let g=c[o];g!==0&&(fl.fromBufferAttribute(a[o],t),l?Zr.addScaledVector(fl,g):Zr.addScaledVector(fl.sub(n),g))}n.add(Zr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(Hr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Hr,Yc)===null||Gi.origin.distanceToSquared(Yc)>(e.far-e.near)**2))&&(qc.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,o=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let p=u[x],m=a[p.materialIndex],M=Math.max(p.start,d.start),T=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let R=M,A=T;R<A;R+=3){let w=l.getX(R),f=l.getX(R+1),E=l.getX(R+2);s=Jr(this,m,e,n,o,h,g,w,f,E),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=x,m=_;p<m;p+=3){let M=l.getX(p),T=l.getX(p+1),R=l.getX(p+2);s=Jr(this,a,e,n,o,h,g,M,T,R),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let p=u[x],m=a[p.materialIndex],M=Math.max(p.start,d.start),T=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let R=M,A=T;R<A;R+=3){let w=R,f=R+1,E=R+2;s=Jr(this,m,e,n,o,h,g,w,f,E),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=x,m=_;p<m;p+=3){let M=p,T=p+1,R=p+2;s=Jr(this,a,e,n,o,h,g,M,T,R),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Wd(i,e,t,n,s,r,a,l){let c;if(e.side===hn?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,e.side===Di,l),c===null)return null;Kr.copy(l),Kr.applyMatrix4(i.matrixWorld);let o=t.ray.origin.distanceTo(Kr);return o<t.near||o>t.far?null:{distance:o,point:Kr.clone(),object:i}}function Jr(i,e,t,n,s,r,a,l,c,o){i.getVertexAttribute("position",l,Vr),i.getVertexAttribute("position",c,Gr),i.getVertexAttribute("position",o,Wr);let h=Wd(i,e,t,n,Vr,Gr,Wr,$c);if(h){let g=new k;js.getBarycoord($c,Vr,Gr,Wr,g),s&&(i.getVertexAttribute("uv",l,Xr),i.getVertexAttribute("uv",c,qr),i.getVertexAttribute("uv",o,Yr),h.uv=new We().addScaledVector(Xr,g.x).addScaledVector(qr,g.y).addScaledVector(Yr,g.z)),r&&(i.getVertexAttribute("uv1",l,Xr),i.getVertexAttribute("uv1",c,qr),i.getVertexAttribute("uv1",o,Yr),h.uv1=new We().addScaledVector(Xr,g.x).addScaledVector(qr,g.y).addScaledVector(Yr,g.z)),a&&(i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Kc),i.getVertexAttribute("normal",o,Jc),h.normal=new k().addScaledVector(Zc,g.x).addScaledVector(Kc,g.y).addScaledVector(Jc,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:c,c:o,normal:new k,materialIndex:0};js.getNormal(Vr,Gr,Wr,u.normal),h.face=u,h.barycoord=g}return h}var fi=class extends tn{constructor(e=null,t=1,n=1,s,r,a,l,c,o=St,h=St,g,u){super(null,a,l,c,o,h,s,r,g,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ft=class extends _t{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Wi=new Yi,Xd=new We(.5,.5),$r=new k,Zi=class{constructor(e=new un,t=new un,n=new un,s=new un,r=new un,a=new un){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Cn,n=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],c=r[2],o=r[3],h=r[4],g=r[5],u=r[6],d=r[7],x=r[8],_=r[9],p=r[10],m=r[11],M=r[12],T=r[13],R=r[14],A=r[15];if(s[0].setComponents(o-a,d-h,m-x,A-M).normalize(),s[1].setComponents(o+a,d+h,m+x,A+M).normalize(),s[2].setComponents(o+l,d+g,m+_,A+T).normalize(),s[3].setComponents(o-l,d-g,m-_,A-T).normalize(),n)s[4].setComponents(c,u,p,R).normalize(),s[5].setComponents(o-c,d-u,m-p,A-R).normalize();else if(s[4].setComponents(o-c,d-u,m-p,A-R).normalize(),t===Cn)s[5].setComponents(o+c,d+u,m+p,A+R).normalize();else if(t===Ks)s[5].setComponents(c,u,p,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=Xd.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($r.x=s.normal.x>0?e.max.x:e.min.x,$r.y=s.normal.y>0?e.max.y:e.min.y,$r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jc=new ht,_a=class i{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(jc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ya=class extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qc=new ht,Ml=new di,jr=new Yi,Qr=new k,Ki=class extends zn{constructor(e=new Bt,t=new ya){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,e.ray.intersectsSphere(jr)===!1)return;Qc.copy(s).invert(),Ml.copy(e.ray).applyMatrix4(Qc);let l=r/s.getMaxScaleOnAxis(),c=l*l,o=n.index,g=n.attributes.position;if(o!==null){let u=Math.max(0,a.start),d=Math.min(o.count,a.start+a.count);for(let x=u,_=d;x<_;x++){let p=o.getX(x);Qr.fromBufferAttribute(g,p),eu(Qr,p,c,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(g.count,a.start+a.count);for(let x=u,_=d;x<_;x++)Qr.fromBufferAttribute(g,x),eu(Qr,x,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function eu(i,e,t,n,s,r,a){let l=Ml.distanceSqToPoint(i);if(l<t){let c=new k;Ml.closestPointToPoint(i,c),c.applyMatrix4(n);let o=s.ray.origin.distanceTo(c);if(o<s.near||o>s.far)return;r.push({distance:o,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var tr=class extends tn{constructor(e=[],t=_i,n,s,r,a,l,c,o,h){super(e,t,n,s,r,a,l,c,o,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var kn=class extends tn{constructor(e,t,n=En,s,r,a,l=St,c=St,o,h=Zn,g=1){if(h!==Zn&&h!==jn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:g};super(u,s,r,a,l,c,h,n,o),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ss(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},nr=class extends kn{constructor(e,t=En,n=_i,s,r,a=St,l=St,c,o=Zn){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,l,c,o),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ir=class extends tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Es=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],o=[],h=[],g=[],u=0,d=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(g,2));function x(_,p,m,M,T,R,A,w,f,E,F){let S=R/f,O=A/E,$=R/2,I=A/2,q=w/2,G=f+1,ne=E+1,J=0,Q=0,N=new k;for(let X=0;X<ne;X++){let j=X*O-I;for(let ie=0;ie<G;ie++){let xe=ie*S-$;N[_]=xe*M,N[p]=j*T,N[m]=q,o.push(N.x,N.y,N.z),N[_]=0,N[p]=0,N[m]=w>0?1:-1,h.push(N.x,N.y,N.z),g.push(ie/f),g.push(1-X/E),J+=1}}for(let X=0;X<E;X++)for(let j=0;j<f;j++){let ie=u+j+G*X,xe=u+j+G*(X+1),W=u+(j+1)+G*(X+1),le=u+(j+1)+G*X;c.push(ie,xe,le),c.push(xe,W,le),Q+=6}l.addGroup(d,Q,F),d+=Q,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ma=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let l=0,c=r-1,o;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else if(o>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=t||(a.isVector2?new We:new k);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new k,s=[],r=[],a=[],l=new k,c=new ht;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new k)}r[0]=new k,a[0]=new k;let o=Number.MAX_VALUE,h=Math.abs(s[0].x),g=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=o&&(o=h,n.set(1,0,0)),g<=o&&(o=g,n.set(0,1,0)),u<=o&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(l,x))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function $l(){let i=0,e=0,t=0,n=0;function s(r,a,l,c){i=r,e=l,t=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,o){s(a,l,o*(l-r),o*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,o,h,g){let u=(a-r)/o-(l-r)/(o+h)+(l-a)/h,d=(l-a)/h-(c-a)/(h+g)+(c-l)/g;u*=h,d*=h,s(a,l,u,d)},calc:function(r){let a=r*r,l=a*r;return i+e*r+t*a+n*l}}}var tu=new k,nu=new k,pl=new $l,ml=new $l,gl=new $l,sr=class extends Ma{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let o,h;this.closed||l>0?o=s[(l-1)%r]:(nu.subVectors(s[0],s[1]).add(s[0]),o=nu);let g=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(o.distanceToSquared(g),d),_=Math.pow(g.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);_<1e-4&&(_=1),x<1e-4&&(x=_),p<1e-4&&(p=_),pl.initNonuniformCatmullRom(o.x,g.x,u.x,h.x,x,_,p),ml.initNonuniformCatmullRom(o.y,g.y,u.y,h.y,x,_,p),gl.initNonuniformCatmullRom(o.z,g.z,u.z,h.z,x,_,p)}else this.curveType==="catmullrom"&&(pl.initCatmullRom(o.x,g.x,u.x,h.x,this.tension),ml.initCatmullRom(o.y,g.y,u.y,h.y,this.tension),gl.initCatmullRom(o.z,g.z,u.z,h.z,this.tension));return n.set(pl.calc(c),ml.calc(c),gl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var pi=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(n),c=Math.floor(s),o=l+1,h=c+1,g=e/l,u=t/c,d=[],x=[],_=[],p=[];for(let m=0;m<h;m++){let M=m*u-a;for(let T=0;T<o;T++){let R=T*g-r;x.push(R,-M,0),_.push(0,0,1),p.push(T/l),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<l;M++){let T=M+o*m,R=M+o*(m+1),A=M+1+o*(m+1),w=M+1+o*m;d.push(T,R,w),d.push(R,A,w)}this.setIndex(d),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},rr=class i extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let l=[],c=[],o=[],h=[],g=e,u=(t-e)/s,d=new k,x=new We;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;d.x=g*Math.cos(m),d.y=g*Math.sin(m),c.push(d.x,d.y,d.z),o.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,h.push(x.x,x.y)}g+=u}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let M=m+p,T=M,R=M+n+1,A=M+n+2,w=M+1;l.push(T,R,w),l.push(R,A,w)}}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ar=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],o=[],h=[],g=[],u=new k,d=new k,x=new k;for(let _=0;_<=n;_++){let p=a+_/n*l;for(let m=0;m<=s;m++){let M=m/s*r;d.x=(e+t*Math.cos(p))*Math.cos(M),d.y=(e+t*Math.cos(p))*Math.sin(M),d.z=t*Math.sin(p),o.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),x.subVectors(d,u).normalize(),h.push(x.x,x.y,x.z),g.push(m/s),g.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,M=(s+1)*(_-1)+p-1,T=(s+1)*(_-1)+p,R=(s+1)*_+p;c.push(m,M,R),c.push(M,T,R)}this.setIndex(c),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(iu(s))s.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(iu(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let s in n)e[s]=n[s]}return e}function iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Xu={clone:ji,merge:ln},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gt=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new rt().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ht().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sa=class extends gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wa=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ba=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ds(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Pi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let l=n+a>>>1;e<t[l]?a=l:n=l+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends Pi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xl,endingEnd:xl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case _l:r=e,l=2*t-n;break;case yl:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case _l:a=e,c=2*n-t;break;case yl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let o=(n-t)*.5,h=this.valueSize;this._weightPrev=o/(t-l),this._weightNext=o/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),_=x*x,p=_*x,m=-u*p+2*u*_-u*x,M=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*x+1,T=(-1-d)*p+(1.5+d)*_+.5*x,R=d*p-d*_;for(let A=0;A!==l;++A)r[A]=m*a[h+A]+M*a[o+A]+T*a[c+A]+R*a[g+A];return r}},Ta=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=(n-t)/(s-t),g=1-h;for(let u=0;u!==l;++u)r[u]=a[o+u]*g+a[c+u]*h;return r}},Aa=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ra=class extends Pi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=e*l,o=c-l,h=this.inTangents,g=this.outTangents;if(!h||!g){let x=(n-t)/(s-t),_=1-x;for(let p=0;p!==l;++p)r[p]=a[o+p]*_+a[c+p]*x;return r}let u=l*2,d=e-1;for(let x=0;x!==l;++x){let _=a[o+x],p=a[c+x],m=d*u+x*2,M=g[m],T=g[m+1],R=e*u+x*2,A=h[R],w=h[R+1],f=Jd(n,t,M,A,s);r[x]=qu(f,_,T,w,p)}return r}};function qu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let l=qu(r,e,t,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Kd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ds(t,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ds(e.times,Array),values:ds(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ea(e.settings)&&(n.settings={inTangents:ds(e.settings.inTangents,Array),outTangents:ds(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ra(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break;case vl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Qe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ea(this.settings)&&(su(this.settings.inTangents,e),su(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ea(this.settings)&&(ru(this.settings.inTangents,e),ru(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,l,c),e=!1;break}if(a!==null&&a>c){nt("KeyframeTrack: Out of order keys.",this,l,c,a),e=!1;break}a=c}if(s!==void 0&&wd(s))for(let l=0,c=s.length;l!==c;++l){let o=s[l];if(isNaN(o)){nt("KeyframeTrack: Value is not a valid number.",this,l,o),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=e.length-1,a=1;for(let l=1;l<r;++l){let c=!1,o=e[l],h=e[l+1];if(o!==h&&(l!==1||o!==e[0]))if(s)c=!0;else{let g=l*n,u=g-n,d=g+n;for(let x=0;x!==n;++x){let _=t[g+x];if(_!==t[u+x]||_!==t[d+x]){c=!0;break}}}if(c){if(l!==a){e[a]=e[l];let g=l*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[g+d]}++a}}if(r>0){e[a]=e[r];for(let l=r*n,c=a*n,o=0;o!==n;++o)t[c+o]=t[l+o];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function su(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ru(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=pa;var Ii=class extends Sn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Ys;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Ca.prototype.ValueTypeName="color";var Pa=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="number";var Ia=class extends Pi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-t)/(s-t),o=e*l;for(let h=o+l;o!==h;o+=4)Jn.slerpFlat(r,0,a,o-l,a,o,c);return r}},or=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};or.prototype.ValueTypeName="quaternion";or.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends Sn{constructor(e,t,n){super(e,t,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Ys;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Sn{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="vector";var aa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(au(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!au(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function au(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Da=class{constructor(e,t,n){let s=this,r=!1,a=0,l=0,c,o=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,g){return o.push(h,g),this},this.removeHandler=function(h){let g=o.indexOf(h);return g!==-1&&o.splice(g,2),this},this.getHandler=function(h){for(let g=0,u=o.length;g<u;g+=2){let d=o[g],x=o[g+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yu=new Da,Ts=class{constructor(e){this.manager=e!==void 0?e:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ts.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=new WeakMap,Na=class extends Ts{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=aa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let g=fs.get(a);g===void 0&&(g=[],fs.set(a,g)),g.push({onLoad:t,onError:s})}return a}let l=ys("img");function c(){h(),t&&t(this);let g=fs.get(this)||[];for(let u=0;u<g.length;u++){let d=g[u];d.onLoad&&d.onLoad(this)}fs.delete(this),r.manager.itemEnd(e)}function o(g){h(),s&&s(g),aa.remove(`image:${e}`);let u=fs.get(this)||[];for(let d=0;d<u.length;d++){let x=u[d];x.onError&&x.onError(g)}fs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",o,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",o,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),aa.add(`image:${e}`,l),r.manager.itemStart(e),l.fetchPriority=this.priority,l.src=e,l}};var Ji=class extends Ts{constructor(e){super(e)}load(e,t,n,s){let r=new tn,a=new Na(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){r.image=l,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var ta=new k,na=new Jn,qn=new k,mi=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ta,na,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,qn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ai=new k,ou=new We,lu=new We,Xt=class extends mi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,ou,lu),t.subVectors(lu,ou)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,o=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/o,s*=a.width/c,n*=a.height/o}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fa=class extends mi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,l=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let o=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=o*this.view.offsetX,a=r+o*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var wn=class extends Bt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ps=-90,ms=1,As=class extends zn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new Xt(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new Xt(ps,ms,e,t);a.layers=this.layers,this.add(a);let l=new Xt(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Xt(ps,ms,e,t);c.layers=this.layers,this.add(c);let o=new Xt(ps,ms,e,t);o.layers=this.layers,this.add(o)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,l,c]=t;for(let o of t)this.remove(o);if(e===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let o of t)this.add(o),o.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,o,h]=this.children,g=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,u,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ua=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ql="\\[\\]\\.:\\/",$d=new RegExp("["+Ql+"]","g"),ec="[^"+Ql+"]",jd="[^"+Ql.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",ec),ef=/(WCOD+)?/.source.replace("WCOD",jd),tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ec),nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ec),sf=new RegExp("^"+Qd+ef+tf+nf+"$"),rf=["material","materials","bones","map"],ia=["__proto__","constructor","prototype"],Sl=class{constructor(e,t,n){let s=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($d,"")}static parseTrackName(e){let t=sf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let c=n(l.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ia.includes(n)||ia.includes(t.objectIndex)||ia.includes(s)||ia.includes(r)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let o=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===o){o=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(o!==void 0){if(e[o]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[o]}}let a=e[s];if(a===void 0){let o=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+o+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Sl;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hv=new Float32Array(1);var ac=class ac{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};ac.prototype.isMatrix2=!0;var wl=ac;var ui=af();function af(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let o=c-127;o<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):o<-14?(n[c]=1024>>-o-14,n[c|256]=1024>>-o-14|32768,s[c]=-o-1,s[c|256]=-o-1):o<=15?(n[c]=o+15<<10,n[c|256]=o+15<<10|32768,s[c]=13,s[c|256]=13):o<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let c=1;c<1024;++c){let o=c<<13,h=0;for(;(o&8388608)===0;)o<<=1,h-=8388608;o&=-8388609,h+=947912704,r[c]=o|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(l[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function of(i){Math.abs(i)>65504&&Qe("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),ui.floatView[0]=i;let e=ui.uint32View[0],t=e>>23&511;return ui.baseTable[t]+((e&8388607)>>ui.shiftTable[t])}function lf(i){let e=i>>10;return ui.uint32View[0]=ui.mantissaTable[ui.offsetTable[e]+(i&1023)]+ui.exponentTable[e],ui.floatView[0]}var lr=class{static toHalfFloat(e){return of(e)}static fromHalfFloat(e){return lf(e)}};function tc(i,e,t,n){let s=cf(n);switch(t){case Vl:return i*e;case Is:return i*e/s.components*s.byteLength;case Va:return i*e/s.components*s.byteLength;case Ui:return i*e*2/s.components*s.byteLength;case Ga:return i*e*2/s.components*s.byteLength;case Gl:return i*e*3/s.components*s.byteLength;case Qt:return i*e*4/s.components*s.byteLength;case Wa:return i*e*4/s.components*s.byteLength;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qa:case Za:return Math.max(i,16)*Math.max(e,8)/4;case Xa:case Ya:return Math.max(i,8)*Math.max(e,8)/2;case Ka:case Ja:case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case gr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case so:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case po:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case go:case vo:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _o:case yo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vr:case Mo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cf(i){switch(i){case dn:case Bl:return{byteLength:1,components:1};case Ps:case zl:case jt:return{byteLength:2,components:1};case ka:case Ha:return{byteLength:2,components:4};case En:case za:case gn:return{byteLength:4,components:1};case kl:case Hl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hf(i){let e=new WeakMap;function t(c,o){let h=c.array,g=c.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(o,d),i.bufferData(o,h,g),c.onUploadCallback();let x;if(h instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=i.HALF_FLOAT;else if(h instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=i.SHORT;else if(h instanceof Uint32Array)x=i.UNSIGNED_INT;else if(h instanceof Int32Array)x=i.INT;else if(h instanceof Int8Array)x=i.BYTE;else if(h instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,o,h){let g=o.array,u=o.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,g);else{u.sort(s);let d=0;for(let x=1;x<u.length;x++){let _=u[d],p=u[x];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++d,u[d]=p)}u.length=d+1;for(let x=0,_=u.length;x<_;x++){let p=u[x];i.bufferSubData(h,p.start*g.BYTES_PER_ELEMENT,g,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()}function s(c,o){return c.start-o.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let o=e.get(c);o&&(i.deleteBuffer(o.buffer),e.delete(c))}function l(c,o){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=e.get(c);(!g||g.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,o));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,o),h.version=c.version}}return{get:r,remove:a,update:l}}var df=`#ifdef USE_ALPHAHASH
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
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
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
#endif`,Jp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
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
}`,at={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:vf,aomap_fragment:xf,aomap_pars_fragment:_f,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:wf,bsdfs:bf,iridescence_fragment:Ef,bumpmap_pars_fragment:Tf,clipping_planes_fragment:Af,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:If,color_pars_fragment:Lf,color_pars_vertex:Df,color_vertex:Nf,common:Ff,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Of,displacementmap_vertex:Bf,emissivemap_fragment:zf,emissivemap_pars_fragment:kf,colorspace_fragment:Hf,colorspace_pars_fragment:Vf,envmap_fragment:Gf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:Yf,fog_vertex:Zf,fog_pars_vertex:Kf,fog_fragment:Jf,fog_pars_fragment:$f,gradientmap_pars_fragment:jf,lightmap_pars_fragment:Qf,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:up,lights_fragment_maps:hp,lights_fragment_end:dp,lightprobes_pars_fragment:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:vp,map_fragment:xp,map_pars_fragment:_p,map_particle_fragment:yp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:wp,morphinstance_vertex:bp,morphcolor_vertex:Ep,morphnormal_vertex:Tp,morphtarget_pars_vertex:Ap,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Pp,normal_pars_fragment:Ip,normal_pars_vertex:Lp,normal_vertex:Dp,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Op,iridescence_pars_fragment:Bp,opaque_fragment:zp,packing:kp,premultiplied_alpha_fragment:Hp,project_vertex:Vp,dithering_fragment:Gp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:Yp,shadowmap_pars_vertex:Zp,shadowmap_vertex:Kp,shadowmask_pars_fragment:Jp,skinbase_vertex:$p,skinning_pars_vertex:jp,skinning_vertex:Qp,skinnormal_vertex:em,specularmap_fragment:tm,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:um,background_vert:hm,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:vm,depth_frag:xm,distance_vert:_m,distance_frag:ym,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:wm,linedashed_frag:bm,meshbasic_vert:Em,meshbasic_frag:Tm,meshlambert_vert:Am,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Im,meshnormal_frag:Lm,meshphong_vert:Dm,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Um,meshtoon_vert:Om,meshtoon_frag:Bm,points_vert:zm,points_frag:km,shadow_vert:Hm,shadow_frag:Vm,sprite_vert:Gm,sprite_frag:Wm},Mr=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new tr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:gi});r.uniforms.tEquirect.value=t;let a=new yt(s,r),l=t.minFilter;return t.minFilter===bn&&(t.minFilter=Pt),new As(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Eo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new As(1,10,null),this._boxMesh=new yt(new Es(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_i||e.mapping===Fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ku(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function To(i,e,t){return new Mr(i,{minFilter:bn,generateMipmaps:e,type:jt,colorSpace:Xi,depthBuffer:t})}function Ds(i,e,t){return new gt({name:i,uniforms:e,vertexShader:at.cube_vert,fragmentShader:t,side:hn,blending:gi,depthTest:!1,depthWrite:!1})}function Zu(i){return Ds(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ku(i){return Ds(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xm=256,Ju=256,qm=512,cc=class{constructor(e){this._cubeMapGenerator=new Eo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(So(6/r),16),Xm),l=Math.min(2*a,Ju),c=2/l,o=2/a,h=Math.max(Math.sqrt(Math.max(r*r-o*o/3-c*c/6,0)),.25*o);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=To(a,!1,!1),n.texture.minFilter=Pt);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ym());let u=this._blurMaterial.uniforms;return u.envMap.value=g.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(g.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===_i||e.mapping===Fi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(So(s),Ju),qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=To(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ym(){return Ds("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ue={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ti={basic:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:ln([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:ln([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:ln([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new rt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:ln([Ue.points,Ue.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:ln([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:ln([Ue.common,Ue.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:ln([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:ln([Ue.sprite,Ue.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distance:{uniforms:ln([Ue.common,Ue.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distance_vert,fragmentShader:at.distance_frag},shadow:{uniforms:ln([Ue.lights,Ue.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ti.physical={uniforms:ln([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var wo={r:0,b:0,g:0},Zm=new ht,gh=new it;gh.set(-1,0,0,0,1,0,0,0,1);function Km(i,e,t,n,s,r){let a=new rt(0),l=s===!0?0:1,c,o,h=null,g=0,u=null,d=new WeakMap,x=null;function _(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let f=w.mapping;(f===_i||f===Fi||f===ur||f===hr)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(A):w=e.get(w)}return w}function p(A){let w=A.background,f=d.get(A);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},d.set(A,f));let E=A.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==E){let F=w.image;if(!(F&&(w.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;x===null&&(x=new cc(i)),f.renderTarget=x.fromTexture(w,E,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=E}return f.renderTarget.texture}function m(A){let w=!1,f=_(A);f===null?T(a,l):f&&f.isColor&&(T(f,1),w=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(A,w){let f=_(w);f&&f.isCubeTexture?(o===void 0&&(o=new yt(new Es(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:ji(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),o.geometry.deleteAttribute("uv"),o.onBeforeRender=function(E,F,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(o.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(o)),o.material.uniforms.envMap.value=f,o.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&o.material.uniforms.backgroundRotation.value.premultiply(gh),o.material.toneMapped=dt.getTransfer(f.colorSpace)!==Tt,(h!==f||g!==f.version||u!==i.toneMapping)&&(o.material.needsUpdate=!0,h=f,g=f.version,u=i.toneMapping),o.layers.enableAll(),A.unshift(o,o.geometry,o.material,0,0,null)):f&&f.isTexture&&(c===void 0&&(c=new yt(new pi(2,2),new gt({name:"BackgroundMaterial",uniforms:ji(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=f,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=dt.getTransfer(f.colorSpace)!==Tt,f.matrixAutoUpdate===!0&&f.updateMatrix(),c.material.uniforms.uvTransform.value.copy(f.matrix),(h!==f||g!==f.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=f,g=f.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,w){A.getRGB(wo,jl(i)),t.buffers.color.setClear(wo.r,wo.g,wo.b,w,r)}function R(){o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),l=w,T(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,T(a,l)},render:m,addToRenderList:M,dispose:R}}function Jm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function l(O,$,I,q,G){let ne=!1,J=g(O,q,I,$);r!==J&&(r=J,o(r.object)),ne=d(O,q,I,G),ne&&x(O,q,I,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,R(O,$,I,q),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function o(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function g(O,$,I,q){let G=q.wireframe===!0,ne=n[$.id];ne===void 0&&(ne={},n[$.id]=ne);let J=O.isInstancedMesh===!0?O.id:0,Q=ne[J];Q===void 0&&(Q={},ne[J]=Q);let N=Q[I.id];N===void 0&&(N={},Q[I.id]=N);let X=N[G];return X===void 0&&(X=u(c()),N[G]=X),X}function u(O){let $=[],I=[],q=[];for(let G=0;G<t;G++)$[G]=0,I[G]=0,q[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:I,attributeDivisors:q,object:O,attributes:{},index:null}}function d(O,$,I,q){let G=r.attributes,ne=$.attributes,J=0,Q=I.getAttributes();for(let N in Q)if(Q[N].location>=0){let j=G[N],ie=ne[N];if(ie===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&(ie=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&(ie=O.instanceColor)),j===void 0||j.attribute!==ie||ie&&j.data!==ie.data)return!0;J++}return r.attributesNum!==J||r.index!==q}function x(O,$,I,q){let G={},ne=$.attributes,J=0,Q=I.getAttributes();for(let N in Q)if(Q[N].location>=0){let j=ne[N];j===void 0&&(N==="instanceMatrix"&&O.instanceMatrix&&(j=O.instanceMatrix),N==="instanceColor"&&O.instanceColor&&(j=O.instanceColor));let ie={};ie.attribute=j,j&&j.data&&(ie.data=j.data),G[N]=ie,J++}r.attributes=G,r.attributesNum=J,r.index=q}function _(){let O=r.newAttributes;for(let $=0,I=O.length;$<I;$++)O[$]=0}function p(O){m(O,0)}function m(O,$){let I=r.newAttributes,q=r.enabledAttributes,G=r.attributeDivisors;I[O]=1,q[O]===0&&(i.enableVertexAttribArray(O),q[O]=1),G[O]!==$&&(i.vertexAttribDivisor(O,$),G[O]=$)}function M(){let O=r.newAttributes,$=r.enabledAttributes;for(let I=0,q=$.length;I<q;I++)$[I]!==O[I]&&(i.disableVertexAttribArray(I),$[I]=0)}function T(O,$,I,q,G,ne,J){J===!0?i.vertexAttribIPointer(O,$,I,G,ne):i.vertexAttribPointer(O,$,I,q,G,ne)}function R(O,$,I,q){_();let G=q.attributes,ne=I.getAttributes(),J=$.defaultAttributeValues;for(let Q in ne){let N=ne[Q];if(N.location>=0){let X=G[Q];if(X===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(X=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(X=O.instanceColor)),X!==void 0){let j=X.normalized,ie=X.itemSize,xe=e.get(X);if(xe===void 0)continue;let W=xe.buffer,le=xe.type,ge=xe.bytesPerElement,pe=le===i.INT||le===i.UNSIGNED_INT||X.gpuType===za;if(X.isInterleavedBufferAttribute){let se=X.data,ye=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Pe=X.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ve=0;ve<N.locationSize;ve++)m(N.location+ve,se.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ve=0;ve<N.locationSize;ve++)p(N.location+ve);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ve=0;ve<N.locationSize;ve++)T(N.location+ve,ie/N.locationSize,le,j,ye*ge,(Pe+ie/N.locationSize*ve)*ge,pe)}else{if(X.isInstancedBufferAttribute){for(let se=0;se<N.locationSize;se++)m(N.location+se,X.meshPerAttribute);O.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let se=0;se<N.locationSize;se++)p(N.location+se);i.bindBuffer(i.ARRAY_BUFFER,W);for(let se=0;se<N.locationSize;se++)T(N.location+se,ie/N.locationSize,le,j,ie*ge,ie/N.locationSize*se*ge,pe)}}else if(J!==void 0){let j=J[Q];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(N.location,j);break;case 3:i.vertexAttrib3fv(N.location,j);break;case 4:i.vertexAttrib4fv(N.location,j);break;default:i.vertexAttrib1fv(N.location,j)}}}}M()}function A(){F();for(let O in n){let $=n[O];for(let I in $){let q=$[I];for(let G in q){let ne=q[G];for(let J in ne)h(ne[J].object),delete ne[J];delete q[G]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let $=n[O.id];for(let I in $){let q=$[I];for(let G in q){let ne=q[G];for(let J in ne)h(ne[J].object),delete ne[J];delete q[G]}}delete n[O.id]}function f(O){for(let $ in n){let I=n[$];for(let q in I){let G=I[q];if(G[O.id]===void 0)continue;let ne=G[O.id];for(let J in ne)h(ne[J].object),delete ne[J];delete G[O.id]}}}function E(O){for(let $ in n){let I=n[$],q=O.isInstancedMesh===!0?O.id:0,G=I[q];if(G!==void 0){for(let ne in G){let J=G[ne];for(let Q in J)h(J[Q].object),delete J[Q];delete G[ne]}delete I[q],Object.keys(I).length===0&&delete n[$]}}}function F(){S(),a=!0,r!==s&&(r=s,o(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:F,resetDefaultState:S,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function $m(i,e,t){let n;function s(c){n=c}function r(c,o){i.drawArrays(n,c,o),t.update(o,n,1)}function a(c,o,h){h!==0&&(i.drawArraysInstanced(n,c,o,h),t.update(o,n,h))}function l(c,o,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,o,0,h);let u=0;for(let d=0;d<h;d++)u+=o[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function jm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Qt&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(f){let E=f===jt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==dn&&f!==gn&&!E&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",h=c(o);h!==o&&(Qe("WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:o,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:R,maxSamples:A,samples:w}}function Qm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new un,l=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let d=g.length!==0||u||n!==0||s;return s=u,n=g.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){t=h(g,u,0)},this.setState=function(g,u,d){let x=g.clippingPlanes,_=g.clipIntersection,p=g.clipShadows,m=i.get(g);if(!s||x===null||x.length===0||r&&!p)r?h(null):o();else{let M=r?0:n,T=M*4,R=m.clippingState||null;c.value=R,R=h(x,u,T,d);for(let A=0;A!==T;++A)R[A]=t[A];m.clippingState=R,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function o(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(g,u,d,x){let _=g!==null?g.length:0,p=null;if(_!==0){if(p=c.value,x!==!0||p===null){let m=d+_*4,M=u.matrixWorldInverse;l.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,R=d;T!==_;++T,R+=4)a.copy(g[T]).applyMatrix4(M,l),a.normal.toArray(p,R),p[R+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var $u=256,e0=3,t0=20,vh=256,xh=16,n0=3,i0=new k,s0=new rt,Ao=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:l=i0}=r,c=this._renderer;this._setSize(a);let o=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=c.autoClear,u=c.autoClearColor,d=c.autoClearDepth,x=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(s0));let p=new As(n,s,h);return p.position.copy(l),p.update(c,e),c.autoClear=g,c.autoClearColor=u,c.autoClearDepth=d,c.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(o,t)),this._applyPMREM(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($u,So(e))}_fromTexture(e,t){e.mapping===_i||e.mapping===Fi?this._setSize(e.image.length===0?$u:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=To(e,!1,!1),n=Math.log2(e)-e0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=To(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=r0(),this._integrationMaterial=a0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xh);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-n0)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=l>0?Math.log2(t)+.5*Math.log2(6/(vh*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=o0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function r0(){return Ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function a0(){return Ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xh}},`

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
	`)}function o0(){return Ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function l0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===ur||d===hr)if(e.has(u)){let x=e.get(u).texture;return l(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let _=new Mr(x.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",o),l(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===ur||d===hr,_=d===_i||d===Fi;if(x||_){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Ao(i)),p=x?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return x&&M&&M.height>0||_&&M&&c(M)?(n===null&&(n=new Ao(i)),p=x?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function l(u,d){return d===ur?u.mapping=_i:d===hr&&(u.mapping=Fi),u}function c(u){let d=0,x=6;for(let _=0;_<x;_++)u[_]!==void 0&&d++;return d===x}function o(u){let d=u.target;d.removeEventListener("dispose",o);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function c0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Yn("WebGLRenderer: "+n+" extension not supported."),s}}}function u0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function l(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",l),delete s[x.id],a.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function o(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(x){let _=x.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function g(x){let _=x.index,p=x.attributes.position,m=0;if(p===void 0)return;let M=_!==null?_.count:p.count-1,T=p.count>=65535?er:Qs,R=new T(Math.ceil(M/3)*6,1),A=R.array;if(_!==null){let f=_.array;m=_.version;for(let E=0,F=0;E<M;E+=3){let S=f[E+0],O=f[E+1],$=f[E+2];A[F++]=S,A[F++]=O,A[F++]=O,A[F++]=$,A[F++]=$,A[F++]=S}}else{m=p.version;for(let f=0,E=0;f<M;f+=3){let F=f+0,S=f+1,O=f+2;A[E++]=F,A[E++]=S,A[E++]=S,A[E++]=O,A[E++]=O,A[E++]=F}}R.version=m;let w=r.get(x);w&&e.remove(w),r.set(x,R)}function u(x){let _=r.get(x);if(_){let p=x.index;p!==null&&_.version<p.version&&g(x)}else g(x);return r.get(x)}function d(){for(let x in s){let _=s[x].deref();_!==void 0&&c(_)}}return{get:o,update:h,getWireframeAttribute:u,dispose:d}}function h0(i,e,t){let n;function s(g){n=g}let r,a;function l(g){r=g.type,a=g.bytesPerElement}function c(g,u){i.drawElements(n,u,r,g*a),t.update(u,n,1)}function o(g,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,g*a,d),t.update(u,n,d))}function h(g,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];t.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=o,this.renderMultiDraw=h}function d0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=l*(r/3);break;case i.LINES:t.lines+=l*(r/2);break;case i.LINE_STRIP:t.lines+=l*(r-1);break;case i.LINE_LOOP:t.lines+=l*r;break;case i.POINTS:t.points+=l*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function f0(i,e,t){let n=new WeakMap,s=new Je;function r(a,l,c){let o=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=h!==void 0?h.length:0,u=n.get(l);if(u===void 0||u.count!==g){let F=function(){f.dispose(),n.delete(l),l.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),_===!0&&(T=3);let R=l.attributes.position.count*T,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);let w=new Float32Array(R*A*4*g),f=new Js(w,R,A,g);f.type=gn,f.needsUpdate=!0;let E=T*4;for(let S=0;S<g;S++){let O=p[S],$=m[S],I=M[S],q=R*A*4*S;for(let G=0;G<O.count;G++){let ne=G*E;d===!0&&(s.fromBufferAttribute(O,G),w[q+ne+0]=s.x,w[q+ne+1]=s.y,w[q+ne+2]=s.z,w[q+ne+3]=0),x===!0&&(s.fromBufferAttribute($,G),w[q+ne+4]=s.x,w[q+ne+5]=s.y,w[q+ne+6]=s.z,w[q+ne+7]=0),_===!0&&(s.fromBufferAttribute(I,G),w[q+ne+8]=s.x,w[q+ne+9]=s.y,w[q+ne+10]=s.z,w[q+ne+11]=I.itemSize===4?s.w:1)}}u={count:g,texture:f,size:new We(R,A)},n.set(l,u),l.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<o.length;_++)d+=o[_];let x=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",o)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function p0(i,e,t,n,s){let r=new WeakMap;function a(o){let h=s.render.frame,g=o.geometry,u=e.get(o,g);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),o.isInstancedMesh&&(o.hasEventListener("dispose",c)===!1&&o.addEventListener("dispose",c),r.get(o)!==h&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,h))),o.isSkinnedMesh){let d=o.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function c(o){let h=o.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:l}}var m0={[Cl]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Il]:"CINEON_TONE_MAPPING",[Ll]:"ACES_FILMIC_TONE_MAPPING",[Nl]:"AGX_TONE_MAPPING",[Fl]:"NEUTRAL_TONE_MAPPING",[Dl]:"CUSTOM_TONE_MAPPING"};function g0(i,e,t,n,s,r){let a=new kt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,o=null,h=new Bt;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let g=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new yt(h,g),d=new Fa(-1,1,1,-1,0,1),x=null,_=null,p=!1,m,M=null,T=[],R=!1,A=performance.now();this.setSize=function(w,f){a.setSize(w,f),l!==null&&l.setSize(w,f),c!==null&&c.setSize(w,f);for(let E=0;E<T.length;E++){let F=T[E];F.setSize&&F.setSize(w,f)}},this.setEffects=function(w){T=w,R=T.length>0&&T[0].isRenderPass===!0;let f=a.width,E=a.height;T.length>0&&l===null&&(l=new kt(f,E,{type:jt,depthBuffer:!1,stencilBuffer:!1}),c=new kt(f,E,{type:jt,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&T.some(S=>S.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&o===null&&(o=new kn(f,E),r===!0&&(o.format=jn,o.type=$i)),a.dispose(),a.depthTexture=F?o:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let S=0;S<T.length;S++){let O=T[S];O.setSize&&O.setSize(f,E),F&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(o)}},this.begin=function(w,f){if(p||w.toneMapping===Pn&&T.length===0)return!1;if(M=f,f!==null){let E=f.width,F=f.height;(a.width!==E||a.height!==F)&&this.setSize(E,F)}return R===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Pn,!0},this.hasRenderPass=function(){return R},this.end=function(w){w.toneMapping=m,p=!0;let f=performance.now(),E=(f-A)/1e3;A=f;let F=a,S=l;for(let O=0;O<T.length;O++){let $=T[O];$.enabled!==!1&&($.render(w,S,F,E),$.needsSwap!==!1&&(F=S,S=S===l?c:l))}if(x!==w.outputColorSpace||_!==w.toneMapping){x=w.outputColorSpace,_=w.toneMapping,g.defines={},dt.getTransfer(x)===Tt&&(g.defines.SRGB_TRANSFER="");let O=m0[_];O&&(g.defines[O]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=F.texture,w.setRenderTarget(M),w.render(u,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),h.dispose(),g.dispose()}}var _h=new tn,yh=new kn(1,1),Mh=new nr(1),Sh=new Js,wh=new ws,bh=new tr,ju=[],Qu=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function Ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ju[s];if(r===void 0&&(r=new Float32Array(s),ju[s]=r),e!==0){n.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,i[a].toArray(r,l)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Co(i,e){let t=Qu[e];t===void 0&&(t=new Int32Array(e),Qu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function v0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function x0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function M0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;nh.set(n),i.uniformMatrix2fv(this.addr,!1,nh),Zt(t,n)}}function S0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;th.set(n),i.uniformMatrix3fv(this.addr,!1,th),Zt(t,n)}}function w0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;eh.set(n),i.uniformMatrix4fv(this.addr,!1,eh),Zt(t,n)}}function b0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function R0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function I0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Po(i){return i.version===0&&(i.compareFunction=Yl,i.needsUpdate=!0),i}function L0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Po(yh):r=_h,t.setTexture2D(e||r,s)}function D0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wh,s)}function N0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Po(Mh):r=bh,t.setTextureCube(e||r,s)}function F0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sh,s)}function U0(i){switch(i){case 5126:return v0;case 35664:return x0;case 35665:return _0;case 35666:return y0;case 35674:return M0;case 35675:return S0;case 35676:return w0;case 5124:case 35670:return b0;case 35667:case 35671:return E0;case 35668:case 35672:return T0;case 35669:case 35673:return A0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return L0;case 35679:case 36299:case 36307:return D0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}function O0(i,e){i.uniform1fv(this.addr,e)}function B0(i,e){let t=Ns(e,this.size,2);i.uniform2fv(this.addr,t)}function z0(i,e){let t=Ns(e,this.size,3);i.uniform3fv(this.addr,t)}function k0(i,e){let t=Ns(e,this.size,4);i.uniform4fv(this.addr,t)}function H0(i,e){let t=Ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function V0(i,e){let t=Ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function G0(i,e){let t=Ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function W0(i,e){i.uniform1iv(this.addr,e)}function X0(i,e){i.uniform2iv(this.addr,e)}function q0(i,e){i.uniform3iv(this.addr,e)}function Y0(i,e){i.uniform4iv(this.addr,e)}function Z0(i,e){i.uniform1uiv(this.addr,e)}function K0(i,e){i.uniform2uiv(this.addr,e)}function J0(i,e){i.uniform3uiv(this.addr,e)}function $0(i,e){i.uniform4uiv(this.addr,e)}function j0(i,e,t){let n=this.cache,s=e.length,r=Co(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Po(yh):a=_h;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Q0(i,e,t){let n=this.cache,s=e.length,r=Co(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wh,r[a])}function eg(i,e,t){let n=this.cache,s=e.length,r=Co(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Po(Mh):a=bh;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function tg(i,e,t){let n=this.cache,s=e.length,r=Co(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Sh,r[a])}function ng(i){switch(i){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return k0;case 35674:return H0;case 35675:return V0;case 35676:return G0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return K0;case 36295:return J0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return tg}}var uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U0(t.type)}},hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ng(t.type)}},dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],n)}}},oc=/(\w+)(\])?(\[|\.)?/g;function ih(i,e){i.seq.push(e),i.map[e.id]=e}function ig(i,e,t){let n=i.name,s=n.length;for(oc.lastIndex=0;;){let r=oc.exec(n),a=oc.lastIndex,l=r[1],c=r[2]==="]",o=r[3];if(c&&(l=l|0),o===void 0||o==="["&&a+2===s){ih(t,o===void 0?new uc(l,i,e):new hc(l,i,e));break}else{let g=t.map[l];g===void 0&&(g=new dc(l),ih(t,g)),t=g}}}var Ls=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);ig(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function sh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var sg=37297,rg=0;function ag(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return n.join(`
`)}var rh=new it;function og(i){dt._getMatrix(rh,dt.workingColorSpace,i);let e=`mat3( ${rh.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Zs:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ah(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ag(i.getShaderSource(e),l)}else return r}function lg(i,e){let t=og(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cg={[Cl]:"Linear",[Pl]:"Reinhard",[Il]:"Cineon",[Ll]:"ACESFilmic",[Nl]:"AgX",[Fl]:"Neutral",[Dl]:"Custom"};function ug(i,e){let t=cg[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bo=new k;function hg(){dt.getLuminanceCoefficients(bo);let i=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function fg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function pg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:l}}return t}function yr(i){return i!==""}function oh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(mg,gg)}function gg(i,e){let t=at[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fc(t)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(i){return i.replace(vg,xg)}function xg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _g={[cr]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function yg(i){return _g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mg={[Fi]:"ENVMAP_MODE_REFRACTION"};function Sg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wg={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[Ru]:"ENVMAP_BLENDING_MIX",[Cu]:"ENVMAP_BLENDING_ADD"};function bg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wg[i.combine]||"ENVMAP_BLENDING_NONE"}function Eg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,c=yg(t),o=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sg(t),g=bg(t),u=dg(t),d=fg(r),x=s.createProgram(),_,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(yr).join(`
`),p.length>0&&(p+=`
`)):(_=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),p=[uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+o:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?at.tonemapping_pars_fragment:"",t.toneMapping!==Pn?ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,lg("linearToOutputTexel",t.outputColorSpace),hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yr).join(`
`)),a=fc(a),a=oh(a,t),a=lh(a,t),l=fc(l),l=oh(l,t),l=lh(l,t),a=ch(a),l=ch(l),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+_+a,T=m+p+l,R=sh(s,s.VERTEX_SHADER,M),A=sh(s,s.FRAGMENT_SHADER,T);s.attachShader(x,R),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(S){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(R)||"",I=s.getShaderInfoLog(A)||"",q=O.trim(),G=$.trim(),ne=I.trim(),J=!0,Q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,A);else{let N=ah(s,R,"vertex"),X=ah(s,A,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+q+`
`+N+`
`+X)}else q!==""?Qe("WebGLProgram: Program Info Log:",q):(G===""||ne==="")&&(Q=!1);Q&&(S.diagnostics={runnable:J,programLog:q,vertexShader:{log:G,prefix:_},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(R),s.deleteShader(A),f=new Ls(s,x),E=pg(s,x)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(x,sg)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=A,this}var Tg=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mc(e),t.set(e,n)),n}},mc=class{constructor(e){this.id=Tg++,this.code=e,this.usedTimes=0}};function Ag(i){return i===Ui||i===gr||i===vr}function Rg(i,e,t,n,s,r){let a=new $s,l=new pc,c=new Set,o=[],h=new Map,g=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(f){return c.add(f),f===0?"uv":`uv${f}`}function x(f,E,F,S,O,$){let I=S.fog,q=O.geometry,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?S.environment:null,ne=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,J=e.get(f.envMap||G,ne),Q=u[f.type],N=n.precision;f.precision!==null&&(N=n.getMaxPrecision(f.precision),N!==f.precision&&Qe("WebGLProgram.getParameters:",f.precision,"not supported, using",N,"instead."));let X=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,j=X!==void 0?X.length:0,ie=0;q.morphAttributes.position!==void 0&&(ie=1),q.morphAttributes.normal!==void 0&&(ie=2),q.morphAttributes.color!==void 0&&(ie=3);let xe,W,le,ge;if(Q){let ae=ti[Q];xe=ae.vertexShader,W=ae.fragmentShader}else{xe=f.vertexShader,W=f.fragmentShader;let ae=l.getVertexShaderStage(f),Te=l.getFragmentShaderStage(f);l.update(f,ae,Te),le=ae.id,ge=Te.id}let pe=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ye=O.isInstancedMesh===!0,Pe=O.isBatchedMesh===!0,ve=!!f.map,Ne=!!f.matcap,Ce=!!J,De=Ce&&J.isPMREMTexture===!0,Oe=!!f.aoMap,Ve=!!f.lightMap,et=!!f.bumpMap&&f.wireframe===!1,$e=!!f.normalMap,je=!!f.displacementMap,Ke=!!f.emissiveMap,ct=!!f.metalnessMap,ft=!!f.roughnessMap,pt=f.anisotropy>0,B=f.clearcoat>0,Lt=f.diffuseRoughness>0,bt=f.dispersion>0,mt=f.retroreflectivity>0,ce=f.iridescence>0,Ct=f.sheen>0,Ye=f.transmission>0,ze=pt&&!!f.anisotropyMap,P=B&&!!f.clearcoatMap,y=B&&!!f.clearcoatNormalMap,K=B&&!!f.clearcoatRoughnessMap,me=Lt&&!!f.diffuseRoughnessMap,ue=ce&&!!f.iridescenceMap,Ee=ce&&!!f.iridescenceThicknessMap,Ae=Ct&&!!f.sheenColorMap,he=Ct&&!!f.sheenRoughnessMap,de=!!f.specularMap,Re=!!f.specularColorMap,z=!!f.specularIntensityMap,b=Ye&&!!f.transmissionMap,U=Ye&&!!f.thicknessMap,ee=!!f.gradientMap,oe=!!f.alphaMap,D=f.alphaTest>0,L=!!f.alphaHash,te=!!f.extensions,Y=Pn;f.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(Y=i.toneMapping);let fe=De?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,re={shaderID:Q,shaderType:f.type,shaderName:f.name,vertexShader:xe,fragmentShader:W,defines:f.defines,customVertexShaderID:le,customFragmentShaderID:ge,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:N,batching:Pe,batchingColor:Pe&&O._colorsTexture!==null,instancing:ye,instancingColor:ye&&O.instanceColor!==null,instancingMorph:ye&&O.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ve,matcap:Ne,envMap:Ce,envMapMode:Ce&&J.mapping,envMapPMREM:De,envMapMaxLod:De?fe.length-1:null,envMapSize:De?fe[0].width:null,aoMap:Oe,lightMap:Ve,bumpMap:et,normalMap:$e,displacementMap:je,emissiveMap:Ke,normalMapObjectSpace:$e&&f.normalMapType===Lu,normalMapTangentSpace:$e&&f.normalMapType===Wl,packedNormalMap:$e&&f.normalMapType===Wl&&Ag(f.normalMap.format),metalnessMap:ct,roughnessMap:ft,anisotropy:pt,anisotropyMap:ze,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:y,clearcoatRoughnessMap:K,diffuseRoughness:Lt,diffuseRoughnessMap:me,dispersion:bt,retroreflection:mt,iridescence:ce,iridescenceMap:ue,iridescenceThicknessMap:Ee,sheen:Ct,sheenColorMap:Ae,sheenRoughnessMap:he,specularMap:de,specularColorMap:Re,specularIntensityMap:z,transmission:Ye,transmissionMap:b,thicknessMap:U,gradientMap:ee,opaque:f.transparent===!1&&f.blending===Cs&&f.alphaToCoverage===!1,alphaMap:oe,alphaTest:D,alphaHash:L,combine:f.combine,mapUv:ve&&d(f.map.channel),aoMapUv:Oe&&d(f.aoMap.channel),lightMapUv:Ve&&d(f.lightMap.channel),bumpMapUv:et&&d(f.bumpMap.channel),normalMapUv:$e&&d(f.normalMap.channel),displacementMapUv:je&&d(f.displacementMap.channel),emissiveMapUv:Ke&&d(f.emissiveMap.channel),metalnessMapUv:ct&&d(f.metalnessMap.channel),roughnessMapUv:ft&&d(f.roughnessMap.channel),anisotropyMapUv:ze&&d(f.anisotropyMap.channel),clearcoatMapUv:P&&d(f.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&d(f.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&d(f.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&d(f.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&d(f.sheenColorMap.channel),sheenRoughnessMapUv:he&&d(f.sheenRoughnessMap.channel),specularMapUv:de&&d(f.specularMap.channel),specularColorMapUv:Re&&d(f.specularColorMap.channel),specularIntensityMapUv:z&&d(f.specularIntensityMap.channel),transmissionMapUv:b&&d(f.transmissionMap.channel),thicknessMapUv:U&&d(f.thicknessMap.channel),alphaMapUv:oe&&d(f.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&($e||pt),vertexNormals:!!q.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!q.attributes.uv&&(ve||oe),fog:!!I,useFog:f.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||q.attributes.normal===void 0&&$e===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ie,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(ae=>ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Y,decodeVideoTexture:ve&&f.map.isVideoTexture===!0&&dt.getTransfer(f.map.colorSpace)===Tt,decodeVideoTextureEmissive:Ke&&f.emissiveMap.isVideoTexture===!0&&dt.getTransfer(f.emissiveMap.colorSpace)===Tt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ht,flipSided:f.side===hn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:te&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&f.extensions.multiDraw===!0||Pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function _(f){let E=[];if(f.shaderID?E.push(f.shaderID):(E.push(f.customVertexShaderID),E.push(f.customFragmentShaderID)),f.defines!==void 0)for(let F in f.defines)E.push(F),E.push(f.defines[F]);return f.isRawShaderMaterial===!1&&(p(E,f),m(E,f)),E.push(f.customProgramCacheKey),E.join()}function p(f,E){f.push(E.precision),f.push(E.outputColorSpace),f.push(E.envMapMode),f.push(E.envMapPMREM),f.push(E.envMapMaxLod),f.push(E.envMapSize),f.push(E.mapUv),f.push(E.alphaMapUv),f.push(E.lightMapUv),f.push(E.aoMapUv),f.push(E.bumpMapUv),f.push(E.normalMapUv),f.push(E.displacementMapUv),f.push(E.emissiveMapUv),f.push(E.metalnessMapUv),f.push(E.roughnessMapUv),f.push(E.anisotropyMapUv),f.push(E.clearcoatMapUv),f.push(E.clearcoatNormalMapUv),f.push(E.clearcoatRoughnessMapUv),f.push(E.diffuseRoughnessMapUv),f.push(E.iridescenceMapUv),f.push(E.iridescenceThicknessMapUv),f.push(E.sheenColorMapUv),f.push(E.sheenRoughnessMapUv),f.push(E.specularMapUv),f.push(E.specularColorMapUv),f.push(E.specularIntensityMapUv),f.push(E.transmissionMapUv),f.push(E.thicknessMapUv),f.push(E.combine),f.push(E.fogExp2),f.push(E.sizeAttenuation),f.push(E.morphTargetsCount),f.push(E.numSunLights),f.push(E.numDirLights),f.push(E.numPointLights),f.push(E.numSpotLights),f.push(E.numSpotLightMaps),f.push(E.numHemiLights),f.push(E.numRectAreaLights),f.push(E.numSunLightShadows),f.push(E.numDirLightShadows),f.push(E.numPointLightShadows),f.push(E.numSpotLightShadows),f.push(E.numSpotLightShadowsWithMaps),f.push(E.numLightProbeGrids),f.push(E.shadowMapType),f.push(E.toneMapping),f.push(E.numClippingPlanes),f.push(E.numClipIntersection),f.push(E.depthPacking)}function m(f,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function M(f){let E=u[f.type],F;if(E){let S=ti[E];F=Xu.clone(S.uniforms)}else F=f.uniforms;return F}function T(f,E){let F=h.get(E);return F!==void 0?++F.usedTimes:(F=new Eg(i,E,f,s),o.push(F),h.set(E,F)),F}function R(f){if(--f.usedTimes===0){let E=o.indexOf(f);o[E]=o[o.length-1],o.pop(),h.delete(f.cacheKey),f.destroy()}}function A(f){l.remove(f)}function w(){l.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:R,releaseShaderCache:A,programs:o,dispose:w}}function Cg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Pg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,x,_,p,m){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:x,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},i[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=x,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=p,M.group=m),e++,M}function c(u,d,x,_,p,m,M){M.reversedDepth===!0&&(p=-p);let T=l(u,d,x,_,p,m);x.transmission>0?n.push(T):x.transparent===!0?s.push(T):t.push(T)}function o(u,d,x,_,p,m){let M=l(u,d,x,_,p,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,d){t.length>1&&t.sort(u||Pg),n.length>1&&n.sort(d||hh),s.length>1&&s.sort(d||hh)}function g(){for(let u=e,d=i.length;u<d;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:o,finish:g,sort:h}}function Ig(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new dh,i.set(n,[a])):s>=r.length?(a=new dh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Lg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new k,color:new rt};break;case"SpotLight":t={position:new k,direction:new k,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function Dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ng=0;function Fg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ug(i){let e=new Lg,t=Dg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new ht,a=new ht;function l(o){let h=0,g=0,u=0,d=0,x=0,_=0,p=0,m=0,M=0,T=0,R=0,A=0,w=0,f=0,E=0,F=0;o.sort(Fg);for(let O=0,$=o.length;O<$;O++){let I=o[O],q=I.color,G=I.intensity,ne=I.distance,J=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ui?J=I.shadow.map.texture:J=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=q.r*G,g+=q.g*G,u+=q.b*G;else if(I.isSunLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let N=I.shadow,X=t.get(I);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[x]=X,n.sunShadowMap[x]=J;let j=N.getViewportCount();for(let ie=0;ie<j;ie++)n.sunShadowMatrix[_+ie]=N.getMatrix(ie),n.sunShadowCascade[_+ie]=N._cascadeData[ie];_+=j,x++}n.sun[d]=Q,d++}else if(I.isDirectionalLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let N=I.shadow,X=t.get(I);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=I.shadow.matrix,A++}n.directional[p]=Q,p++}else if(I.isSpotLight){let Q=e.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(q).multiplyScalar(G),Q.distance=ne,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,n.spot[M]=Q;let N=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,N.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[M]=N.matrix,I.castShadow){let X=t.get(I);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,n.spotShadow[M]=X,n.spotShadowMap[M]=J,f++}M++}else if(I.isRectAreaLight){let Q=e.get(I);Q.color.copy(q).multiplyScalar(G),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),n.rectArea[T]=Q,T++}else if(I.isPointLight){let Q=e.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let N=I.shadow,X=t.get(I);X.shadowIntensity=N.intensity,X.shadowBias=N.bias,X.shadowNormalBias=N.normalBias,X.shadowRadius=N.radius,X.shadowMapSize=N.mapSize,X.shadowCameraNear=N.camera.near,X.shadowCameraFar=N.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=J,n.pointShadowMatrix[m]=I.shadow.matrix,w++}n.point[m]=Q,m++}else if(I.isHemisphereLight){let Q=e.get(I);Q.skyColor.copy(I.color).multiplyScalar(G),Q.groundColor.copy(I.groundColor).multiplyScalar(G),n.hemi[R]=Q,R++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=u;let S=n.hash;(S.sunLength!==d||S.directionalLength!==p||S.pointLength!==m||S.spotLength!==M||S.rectAreaLength!==T||S.hemiLength!==R||S.numSunShadows!==x||S.numDirectionalShadows!==A||S.numPointShadows!==w||S.numSpotShadows!==f||S.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=p,n.spot.length=M,n.rectArea.length=T,n.point.length=m,n.hemi.length=R,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+E-F,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=F,S.sunLength=d,S.directionalLength=p,S.pointLength=m,S.spotLength=M,S.rectAreaLength=T,S.hemiLength=R,S.numSunShadows=x,S.numDirectionalShadows=A,S.numPointShadows=w,S.numSpotShadows=f,S.numSpotMaps=E,n.version=Ng++)}function c(o,h){let g=0,u=0,d=0,x=0,_=0,p=0,m=h.matrixWorldInverse;for(let M=0,T=o.length;M<T;M++){let R=o[M];if(R.isSunLight){let A=n.sun[g];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(m),g++}else if(R.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(R.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),x++}else if(R.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(R.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(R.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(m),d++}else if(R.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:l,setupView:c,state:n}}function fh(i){let e=new Ug(i),t=[],n=[],s=[];function r(g){h.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function l(g){n.push(g)}function c(){e.setup(t),s.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function o(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:o,pushLight:a,pushShadow:l}}function Og(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new fh(i),e.set(s,[l])):r>=a.length?(l=new fh(i),a.push(l)):l=a[r],l}function n(){e=new WeakMap}return{get:t,dispose:n}}var Bg=`void main() {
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
}`,kg=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Hg=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],ph=new ht,_r=new k,lc=new k;function Vg(i,e,t){let n=new Zi,s=new We,r=new We,a=new Je,l=new wa,c=new ba,o={},h=t.maxTextureSize,g={[Di]:hn,[hn]:Di,[Ht]:Ht},u=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Bg,fragmentShader:zg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Bt;x.setAttribute("position",new _t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new yt(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let m=this.type;this.render=function(w,f,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===hu&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let F=i.getRenderTarget(),S=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),$=i.state;$.setBlending(gi),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let I=m!==this.type;I&&f.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(G=>G.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,G=w.length;q<G;q++){let ne=w[q],J=ne.shadow;if(J===void 0){Qe("WebGLShadowMap:",ne,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;s.copy(J.mapSize);let Q=J.getFrameExtents();s.multiply(Q),r.copy(J.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,J.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,J.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=N,J.map===null||I===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Rs){if(ne.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new kt(s.x,s.y,{format:Ui,type:jt,minFilter:Pt,magFilter:Pt,generateMipmaps:!1}),J.map.texture.name=ne.name+".shadowMap",J.map.depthTexture=new kn(s.x,s.y,gn),J.map.depthTexture.name=ne.name+".shadowMapDepth",J.map.depthTexture.format=Zn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=St,J.map.depthTexture.magFilter=St}else ne.isPointLight?(J.map=new Mr(s.x),J.map.depthTexture=new nr(s.x,En)):(J.map=new kt(s.x,s.y),J.map.depthTexture=new kn(s.x,s.y,En)),J.map.depthTexture.name=ne.name+".shadowMap",J.map.depthTexture.format=Zn,this.type===cr?(J.map.depthTexture.compareFunction=N?ql:Xl,J.map.depthTexture.minFilter=Pt,J.map.depthTexture.magFilter=Pt):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=St,J.map.depthTexture.magFilter=St);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==s.x||J.map.height!==s.y)&&J.map.setSize(s.x,s.y);let X=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();ne.isPointLight!==!0&&J.updateMatrices(ne,E);let j=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:E.layers;for(let ie=0;ie<X;ie++){let xe=J.getCamera(ie);if(ne.isPointLight){let W=J.camera,le=J.matrix,ge=ne.distance||W.far;ge!==W.far&&(W.far=ge,W.updateProjectionMatrix()),_r.setFromMatrixPosition(ne.matrixWorld),W.position.copy(_r),lc.copy(W.position),lc.add(kg[ie]),W.up.copy(Hg[ie]),W.lookAt(lc),W.updateMatrixWorld(),le.makeTranslation(-_r.x,-_r.y,-_r.z),ph.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),J._frustum.setFromProjectionMatrix(ph,W.coordinateSystem,W.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,ie),i.clear();else{ie===0&&(i.setRenderTarget(J.map),i.clear());let W=J.getViewport(ie);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),$.viewport(a)}n=J.getFrustum(ie),R(f,E,xe,ne,j,this.type)}J.isPointLightShadow!==!0&&this.type===Rs&&M(J,E),J.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(F,S,O)};function M(w,f){let E=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null?w.mapPass=new kt(s.x,s.y,{format:Ui,type:jt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(f,null,E,u,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(f,null,E,d,_,null)}function T(w,f,E,F){let S=null,O=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)S=O;else if(S=E.isPointLight===!0?c:l,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let $=S.uuid,I=f.uuid,q=o[$];q===void 0&&(q={},o[$]=q);let G=q[I];G===void 0&&(G=S.clone(),q[I]=G,f.addEventListener("dispose",A)),S=G}if(S.visible=f.visible,S.wireframe=f.wireframe,F===Rs?S.side=f.shadowSide!==null?f.shadowSide:f.side:S.side=f.shadowSide!==null?f.shadowSide:g[f.side],S.alphaMap=f.alphaMap,S.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,S.map=f.map,S.clipShadows=f.clipShadows,S.clippingPlanes=f.clippingPlanes,S.clipIntersection=f.clipIntersection,S.displacementMap=f.displacementMap,S.displacementScale=f.displacementScale,S.displacementBias=f.displacementBias,S.wireframeLinewidth=f.wireframeLinewidth,S.linewidth=f.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let $=i.properties.get(S);$.light=E}return S}function R(w,f,E,F,S,O){if(w.visible===!1)return;if(w.layers.test(S)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===Rs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let q=e.update(w),G=w.material;if(Array.isArray(G)){let ne=q.groups;for(let J=0,Q=ne.length;J<Q;J++){let N=ne[J],X=G[N.materialIndex];if(X&&X.visible){let j=T(w,X,F,O);w.onBeforeShadow(i,w,f,E,q,j,N),i.renderBufferDirect(E,null,q,j,w,N),w.onAfterShadow(i,w,f,E,q,j,N)}}}else if(G.visible){let ne=T(w,G,F,O);w.onBeforeShadow(i,w,f,E,q,ne,null),i.renderBufferDirect(E,null,q,ne,w,null),w.onAfterShadow(i,w,f,E,q,ne,null)}}let I=w.children;for(let q=0,G=I.length;q<G;q++)R(I[q],f,E,F,S,O)}function A(w){w.target.removeEventListener("dispose",A);for(let E in o){let F=o[E],S=w.target.uuid;S in F&&(F[S].dispose(),delete F[S])}}}function Gg(i,e){function t(){let b=!1,U=new Je,ee=null,oe=new Je(0,0,0,0);return{setMask:function(D){ee!==D&&!b&&(i.colorMask(D,D,D,D),ee=D)},setLocked:function(D){b=D},setClear:function(D,L,te,Y,fe){fe===!0&&(D*=Y,L*=Y,te*=Y),U.set(D,L,te,Y),oe.equals(U)===!1&&(i.clearColor(D,L,te,Y),oe.copy(U))},reset:function(){b=!1,ee=null,oe.set(-1,0,0,0)}}}function n(){let b=!1,U=!1,ee=null,oe=null,D=null;return{setReversed:function(L){if(U!==L){let te=e.get("EXT_clip_control");L?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),U=L;let Y=D;D=null,this.setClear(Y)}},getReversed:function(){return U},setTest:function(L){L?se(i.DEPTH_TEST):ye(i.DEPTH_TEST)},setMask:function(L){ee!==L&&!b&&(i.depthMask(L),ee=L)},setFunc:function(L){if(U&&(L=Gu[L]),oe!==L){switch(L){case oa:i.depthFunc(i.NEVER);break;case vs:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case xs:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}oe=L}},setLocked:function(L){b=L},setClear:function(L){D!==L&&(D=L,U&&(L=1-L),i.clearDepth(L))},reset:function(){b=!1,ee=null,oe=null,D=null,U=!1}}}function s(){let b=!1,U=null,ee=null,oe=null,D=null,L=null,te=null,Y=null,fe=null;return{setTest:function(re){b||(re?se(i.STENCIL_TEST):ye(i.STENCIL_TEST))},setMask:function(re){U!==re&&!b&&(i.stencilMask(re),U=re)},setFunc:function(re,ae,Te){(ee!==re||oe!==ae||D!==Te)&&(i.stencilFunc(re,ae,Te),ee=re,oe=ae,D=Te)},setOp:function(re,ae,Te){(L!==re||te!==ae||Y!==Te)&&(i.stencilOp(re,ae,Te),L=re,te=ae,Y=Te)},setLocked:function(re){b=re},setClear:function(re){fe!==re&&(i.clearStencil(re),fe=re)},reset:function(){b=!1,U=null,ee=null,oe=null,D=null,L=null,te=null,Y=null,fe=null}}}let r=new t,a=new n,l=new s,c={},o=new WeakMap,h={},g={},u={},d=new WeakMap,x=[],_=null,p=!1,m=null,M=null,T=null,R=null,A=null,w=null,f=null,E=new rt(0,0,0),F=0,S=!1,O=null,$=null,I=null,q=null,G=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,Q=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(N)[1]),J=Q>=1):N.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),J=Q>=2);let X=null,j={},ie=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),W=new Je().fromArray(ie),le=new Je().fromArray(xe);function ge(b,U,ee,oe){let D=new Uint8Array(4),L=i.createTexture();i.bindTexture(b,L),i.texParameteri(b,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(b,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<ee;te++)b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?i.texImage3D(U,0,i.RGBA,1,1,oe,0,i.RGBA,i.UNSIGNED_BYTE,D):i.texImage2D(U+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,D);return L}let pe={};pe[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),se(i.DEPTH_TEST),a.setFunc(xs),$e(!1),je(bl),se(i.CULL_FACE),Ve(gi);function se(b){h[b]!==!0&&(i.enable(b),h[b]=!0)}function ye(b){h[b]!==!1&&(i.disable(b),h[b]=!1)}function Pe(b,U){return b===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===U&&u[i.READ_FRAMEBUFFER]===U?!1:(i.bindFramebuffer(i.FRAMEBUFFER,U),u[i.DRAW_FRAMEBUFFER]=U,u[i.READ_FRAMEBUFFER]=U,!0):u[b]===U?!1:(i.bindFramebuffer(b,U),u[b]=U,!0)}function ve(b){return b===i.FRAMEBUFFER&&(b=i.DRAW_FRAMEBUFFER),u[b]||null}function Ne(b,U){let ee=x,oe=!1;if(b){ee=d.get(U),ee===void 0&&(ee=[],d.set(U,ee));let D=b.textures;if(ee.length!==D.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let L=0,te=D.length;L<te;L++)ee[L]=i.COLOR_ATTACHMENT0+L;ee.length=D.length,oe=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,oe=!0);oe&&i.drawBuffers(ee)}function Ce(b){return _!==b?(i.useProgram(b),_=b,!0):!1}let De={[vi]:i.FUNC_ADD,[du]:i.FUNC_SUBTRACT,[fu]:i.FUNC_REVERSE_SUBTRACT};De[pu]=i.MIN,De[mu]=i.MAX;let Oe={[gu]:i.ZERO,[Hn]:i.ONE,[vu]:i.SRC_COLOR,[Al]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[Mu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[xu]:i.ONE_MINUS_SRC_COLOR,[xi]:i.ONE_MINUS_SRC_ALPHA,[Su]:i.ONE_MINUS_DST_COLOR,[yu]:i.ONE_MINUS_DST_ALPHA,[bu]:i.CONSTANT_COLOR,[Eu]:i.ONE_MINUS_CONSTANT_COLOR,[Tu]:i.CONSTANT_ALPHA,[Au]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(b,U,ee,oe,D,L,te,Y,fe,re){if(b===gi){p===!0&&(ye(i.BLEND),p=!1);return}if(p===!1&&(se(i.BLEND),p=!0),b!==Ni){if(b!==m||re!==S){if((M!==vi||A!==vi)&&(i.blendEquation(i.FUNC_ADD),M=vi,A=vi),re)switch(b){case Cs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFunc(i.ONE,i.ONE);break;case El:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",b);break}else switch(b){case Cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case El:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",b);break}T=null,R=null,w=null,f=null,E.set(0,0,0),F=0,m=b,S=re}return}D=D||U,L=L||ee,te=te||oe,(U!==M||D!==A)&&(i.blendEquationSeparate(De[U],De[D]),M=U,A=D),(ee!==T||oe!==R||L!==w||te!==f)&&(i.blendFuncSeparate(Oe[ee],Oe[oe],Oe[L],Oe[te]),T=ee,R=oe,w=L,f=te),(Y.equals(E)===!1||fe!==F)&&(i.blendColor(Y.r,Y.g,Y.b,fe),E.copy(Y),F=fe),m=b,S=!1}function et(b,U){b.side===Ht?ye(i.CULL_FACE):se(i.CULL_FACE);let ee=b.side===hn;U&&(ee=!ee),$e(ee),b.blending===Cs&&b.transparent===!1?Ve(gi):Ve(b.blending,b.blendEquation,b.blendSrc,b.blendDst,b.blendEquationAlpha,b.blendSrcAlpha,b.blendDstAlpha,b.blendColor,b.blendAlpha,b.premultipliedAlpha),a.setFunc(b.depthFunc),a.setTest(b.depthTest),a.setMask(b.depthWrite),r.setMask(b.colorWrite);let oe=b.stencilWrite;l.setTest(oe),oe&&(l.setMask(b.stencilWriteMask),l.setFunc(b.stencilFunc,b.stencilRef,b.stencilFuncMask),l.setOp(b.stencilFail,b.stencilZFail,b.stencilZPass)),ct(b.polygonOffset,b.polygonOffsetFactor,b.polygonOffsetUnits),b.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(b){O!==b&&(b?i.frontFace(i.CW):i.frontFace(i.CCW),O=b)}function je(b){b!==cu?(se(i.CULL_FACE),b!==$&&(b===bl?i.cullFace(i.BACK):b===uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ye(i.CULL_FACE),$=b}function Ke(b){b!==I&&(J&&i.lineWidth(b),I=b)}function ct(b,U,ee){b?(se(i.POLYGON_OFFSET_FILL),(q!==U||G!==ee)&&(q=U,G=ee,a.getReversed()&&(U=-U,ee=-ee),i.polygonOffset(U,ee))):ye(i.POLYGON_OFFSET_FILL)}function ft(b){b?se(i.SCISSOR_TEST):ye(i.SCISSOR_TEST)}function pt(b){b===void 0&&(b=i.TEXTURE0+ne-1),X!==b&&(i.activeTexture(b),X=b)}function B(b,U,ee){ee===void 0&&(X===null?ee=i.TEXTURE0+ne-1:ee=X);let oe=j[ee];oe===void 0&&(oe={type:void 0,texture:void 0},j[ee]=oe),(oe.type!==b||oe.texture!==U)&&(X!==ee&&(i.activeTexture(ee),X=ee),i.bindTexture(b,U||pe[b]),oe.type=b,oe.texture=U)}function Lt(){let b=j[X];b!==void 0&&b.type!==void 0&&(i.bindTexture(b.type,null),b.type=void 0,b.texture=void 0)}function bt(){try{i.compressedTexImage2D(...arguments)}catch(b){nt("WebGLState:",b)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(b){nt("WebGLState:",b)}}function ce(){try{i.texSubImage2D(...arguments)}catch(b){nt("WebGLState:",b)}}function Ct(){try{i.texSubImage3D(...arguments)}catch(b){nt("WebGLState:",b)}}function Ye(){try{i.compressedTexSubImage2D(...arguments)}catch(b){nt("WebGLState:",b)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(b){nt("WebGLState:",b)}}function P(){try{i.texStorage2D(...arguments)}catch(b){nt("WebGLState:",b)}}function y(){try{i.texStorage3D(...arguments)}catch(b){nt("WebGLState:",b)}}function K(){try{i.texImage2D(...arguments)}catch(b){nt("WebGLState:",b)}}function me(){try{i.texImage3D(...arguments)}catch(b){nt("WebGLState:",b)}}function ue(b){return g[b]!==void 0?g[b]:i.getParameter(b)}function Ee(b,U){g[b]!==U&&(i.pixelStorei(b,U),g[b]=U)}function Ae(b){W.equals(b)===!1&&(i.scissor(b.x,b.y,b.z,b.w),W.copy(b))}function he(b){le.equals(b)===!1&&(i.viewport(b.x,b.y,b.z,b.w),le.copy(b))}function de(b,U){let ee=o.get(U);ee===void 0&&(ee=new WeakMap,o.set(U,ee));let oe=ee.get(b);oe===void 0&&(oe=i.getUniformBlockIndex(U,b.name),i.uniformBlockBinding(U,oe,oe),ee.set(b,oe))}function Re(b,U,ee){let D=o.get(U).get(b);c[D]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,D,ee),c[D]=ee)}function z(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},X=null,j={},u={},c={},d=new WeakMap,x=[],_=null,p=!1,m=null,M=null,T=null,R=null,A=null,w=null,f=null,E=new rt(0,0,0),F=0,S=!1,O=null,$=null,I=null,q=null,G=null,W.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:se,disable:ye,bindFramebuffer:Pe,getBoundFramebuffer:ve,drawBuffers:Ne,useProgram:Ce,setBlending:Ve,setMaterial:et,setFlipSided:$e,setCullFace:je,setLineWidth:Ke,setPolygonOffset:ct,setScissorTest:ft,activeTexture:pt,bindTexture:B,unbindTexture:Lt,compressedTexImage2D:bt,compressedTexImage3D:mt,texImage2D:K,texImage3D:me,pixelStorei:Ee,getParameter:ue,updateUBOMapping:de,uniformBlockBinding:Re,texStorage2D:P,texStorage3D:y,texSubImage2D:ce,texSubImage3D:Ct,compressedTexSubImage2D:Ye,compressedTexSubImage3D:ze,scissor:Ae,viewport:he,reset:z}}function Wg(i,e,t,n,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),o=new We,h=new WeakMap,g=new Set,u,d=new WeakMap,x=new Set,_=new FinalizationRegistry(P=>x.delete(P)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,y){return p?new OffscreenCanvas(P,y):ys("canvas")}function M(P,y,K){let me=1,ue=ze(P);if((ue.width>K||ue.height>K)&&(me=K/Math.max(ue.width,ue.height)),me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Ee=Math.floor(me*ue.width),Ae=Math.floor(me*ue.height);u===void 0&&(u=m(Ee,Ae));let he=y?m(Ee,Ae):u;return he.width=Ee,he.height=Ae,he.getContext("2d").drawImage(P,0,0,Ee,Ae),Qe("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ee+"x"+Ae+")."),he}else return"data"in P&&Qe("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function T(P){return P.type===gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function R(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(P,y,K,me,ue,Ee=!1){if(P!==null){if(i[P]!==void 0)return i[P];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ae;me&&(Ae=e.get("EXT_texture_norm16"),Ae||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=y;if(y===i.RED&&(K===i.FLOAT&&(he=i.R32F),K===i.HALF_FLOAT&&(he=i.R16F),K===i.UNSIGNED_BYTE&&(he=i.R8),K===i.UNSIGNED_SHORT&&Ae&&(he=Ae.R16_EXT),K===i.SHORT&&Ae&&(he=Ae.R16_SNORM_EXT)),y===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.R8UI),K===i.UNSIGNED_SHORT&&(he=i.R16UI),K===i.UNSIGNED_INT&&(he=i.R32UI),K===i.BYTE&&(he=i.R8I),K===i.SHORT&&(he=i.R16I),K===i.INT&&(he=i.R32I)),y===i.RG&&(K===i.FLOAT&&(he=i.RG32F),K===i.HALF_FLOAT&&(he=i.RG16F),K===i.UNSIGNED_BYTE&&(he=i.RG8),K===i.UNSIGNED_SHORT&&Ae&&(he=Ae.RG16_EXT),K===i.SHORT&&Ae&&(he=Ae.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RG8UI),K===i.UNSIGNED_SHORT&&(he=i.RG16UI),K===i.UNSIGNED_INT&&(he=i.RG32UI),K===i.BYTE&&(he=i.RG8I),K===i.SHORT&&(he=i.RG16I),K===i.INT&&(he=i.RG32I)),y===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGB8UI),K===i.UNSIGNED_SHORT&&(he=i.RGB16UI),K===i.UNSIGNED_INT&&(he=i.RGB32UI),K===i.BYTE&&(he=i.RGB8I),K===i.SHORT&&(he=i.RGB16I),K===i.INT&&(he=i.RGB32I)),y===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),K===i.UNSIGNED_INT&&(he=i.RGBA32UI),K===i.BYTE&&(he=i.RGBA8I),K===i.SHORT&&(he=i.RGBA16I),K===i.INT&&(he=i.RGBA32I)),y===i.RGB&&(K===i.UNSIGNED_SHORT&&Ae&&(he=Ae.RGB16_EXT),K===i.SHORT&&Ae&&(he=Ae.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),y===i.RGBA){let de=Ee?Zs:dt.getTransfer(ue);K===i.FLOAT&&(he=i.RGBA32F),K===i.HALF_FLOAT&&(he=i.RGBA16F),K===i.UNSIGNED_BYTE&&(he=de===Tt?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&Ae&&(he=Ae.RGBA16_EXT),K===i.SHORT&&Ae&&(he=Ae.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function f(P,y){let K;return P?y===null||y===En||y===$i?K=i.DEPTH24_STENCIL8:y===gn?K=i.DEPTH32F_STENCIL8:y===Ps&&(K=i.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===En||y===$i?K=i.DEPTH_COMPONENT24:y===gn?K=i.DEPTH_COMPONENT32F:y===Ps&&(K=i.DEPTH_COMPONENT16),K}function E(P,y){return T(P)===!0||P.isFramebufferTexture&&P.minFilter!==St&&P.minFilter!==Pt?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function F(P){let y=new WeakRef(P);n.get(P).__ref=y,x.add(y),_.register(P,y,y)}function S(P){let y=n.get(P).__ref;y!==void 0&&(x.delete(y),_.unregister(y))}function O(P){I(P.target)}function $(P){q(P.target)}function I(P){P.removeEventListener("dispose",O),S(P),ne(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&g.delete(P)}function q(P){P.removeEventListener("dispose",$),S(P),Q(P)}function G(){for(let P of x){let y=P.deref();y!==void 0&&(y.isRenderTarget===!0?q(y):I(y))}x.clear(),g.clear()}function ne(P){let y=n.get(P);if(y.__webglInit===void 0)return;let K=P.source,me=d.get(K);if(me){let ue=me[y.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&J(P),Object.keys(me).length===0&&d.delete(K)}n.remove(P)}function J(P){let y=n.get(P);i.deleteTexture(y.__webglTexture);let K=P.source,me=d.get(K);delete me[y.__cacheKey],a.memory.textures--}function Q(P){let y=n.get(P);y.__depthDisposeCallback&&y.__depthDisposeCallback();let K=P.depthTexture;if(K&&K.renderTarget===P&&I(K),P.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(y.__webglFramebuffer[ue]))for(let Ee=0;Ee<y.__webglFramebuffer[ue].length;Ee++)i.deleteFramebuffer(y.__webglFramebuffer[ue][Ee]);else i.deleteFramebuffer(y.__webglFramebuffer[ue]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ue])}else{if(Array.isArray(y.__webglFramebuffer))for(let ue=0;ue<y.__webglFramebuffer.length;ue++)i.deleteFramebuffer(y.__webglFramebuffer[ue]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ue=0;ue<y.__webglColorRenderbuffer.length;ue++)y.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ue]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let me=P.textures;for(let ue=0,Ee=me.length;ue<Ee;ue++){let Ae=n.get(me[ue]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),a.memory.textures--),n.remove(me[ue])}n.remove(P)}let N=0;function X(){N=0}function j(){return N}function ie(P){N=P}function xe(){let P=N;return P>=s.maxTextures&&Qe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,P}function W(P){let y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.mipmapsAutoUpdate),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function le(P,y){let K=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&K.__version!==P.version){let me=P.image;if(me===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(K,P,y);return}}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+y)}function ge(P,y){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Ve(K,P,y);return}else P.isExternalTexture&&(K.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+y)}function pe(P,y){let K=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&K.__version!==P.version){Ve(K,P,y);return}t.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+y)}function se(P,y){let K=n.get(P);if(P.version>0&&K.__version!==P.version){et(K,P,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+y)}let ye={[_s]:i.REPEAT,[Rn]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},Pe={[St]:i.NEAREST,[Ba]:i.NEAREST_MIPMAP_NEAREST,[Ol]:i.NEAREST_MIPMAP_LINEAR,[Pt]:i.LINEAR,[Pu]:i.LINEAR_MIPMAP_NEAREST,[bn]:i.LINEAR_MIPMAP_LINEAR},ve={[Nu]:i.NEVER,[Yl]:i.ALWAYS,[Fu]:i.LESS,[Xl]:i.LEQUAL,[Uu]:i.EQUAL,[ql]:i.GEQUAL,[Ou]:i.GREATER,[Bu]:i.NOTEQUAL};function Ne(P,y){let K=y.magFilter,me=y.minFilter;if(y.type===gn&&y.format!==Zn&&y.format!==jn&&e.has("OES_texture_float_linear")===!1&&((K!==St||me!==St&&me!==Ba)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),K=St,me=me!==St&&me!==Pt&&y.mipmaps.length>0?Ba:St),i.texParameteri(P,i.TEXTURE_WRAP_S,ye[y.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ye[y.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ye[y.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Pe[K]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Pe[me]),y.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ve[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===St||y.minFilter!==Ol&&y.minFilter!==bn||y.type===gn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ce(P,y){let K=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",O),F(y));let me=y.source,ue=d.get(me);ue===void 0&&(ue={},d.set(me,ue));let Ee=W(y);if(Ee!==P.__cacheKey){ue[Ee]===void 0&&(ue[Ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ue[Ee].usedTimes++;let Ae=ue[P.__cacheKey];Ae!==void 0&&(ue[P.__cacheKey].usedTimes--,Ae.usedTimes===0&&J(y)),P.__cacheKey=Ee,P.__webglTexture=ue[Ee].texture}return K}function De(P,y,K){return Math.floor(Math.floor(P/K)/y)}function Oe(P,y,K,me){let Ee=P.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,K,me,y.data);else{Ee.sort((z,b)=>z.start-b.start);let Ae=0;for(let z=1;z<Ee.length;z++){let b=Ee[Ae],U=Ee[z],ee=b.start+b.count,oe=De(U.start,y.width,4),D=De(b.start,y.width,4);U.start<=ee+1&&oe===D&&De(U.start+U.count-1,y.width,4)===oe?b.count=Math.max(b.count,U.start+U.count-b.start):(++Ae,Ee[Ae]=U)}Ee.length=Ae+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Re=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let z=0,b=Ee.length;z<b;z++){let U=Ee[z],ee=Math.floor(U.start/4),oe=Math.ceil(U.count/4),D=ee%y.width,L=Math.floor(ee/y.width),te=oe,Y=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,D),t.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,D,L,te,Y,K,me,y.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re)}}function Ve(P,y,K){let me=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(me=i.TEXTURE_3D);let ue=Ce(P,y),Ee=y.source;t.bindTexture(me,P.__webglTexture,i.TEXTURE0+K);let Ae=n.get(Ee);if(Ee.version!==Ae.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Y=dt.getPrimaries(dt.workingColorSpace),fe=y.colorSpace===qt?null:dt.getPrimaries(y.colorSpace),re=y.colorSpace===qt||Y===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let de=M(y.image,!1,s.maxTextureSize);de=Ye(y,de);let Re=r.convert(y.format,y.colorSpace),z=r.convert(y.type),b=w(y.internalFormat,Re,z,y.normalized,y.colorSpace,y.isVideoTexture);Ne(me,y);let U,ee=y.mipmaps,oe=y.isVideoTexture!==!0,D=Ae.__version===void 0||ue===!0,L=Ee.dataReady,te=E(y,de);if(y.isDepthTexture)b=f(y.format===jn,y.type),D&&(oe?t.texStorage2D(i.TEXTURE_2D,1,b,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,b,de.width,de.height,0,Re,z,null));else if(y.isDataTexture)if(ee.length>0){oe&&D&&t.texStorage2D(i.TEXTURE_2D,te,b,ee[0].width,ee[0].height);for(let Y=0,fe=ee.length;Y<fe;Y++)U=ee[Y],oe?L&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,U.width,U.height,Re,z,U.data):t.texImage2D(i.TEXTURE_2D,Y,b,U.width,U.height,0,Re,z,U.data);y.generateMipmaps=!1}else oe?(D&&t.texStorage2D(i.TEXTURE_2D,te,b,de.width,de.height),L&&Oe(y,de,Re,z)):t.texImage2D(i.TEXTURE_2D,0,b,de.width,de.height,0,Re,z,de.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){oe&&D&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,b,ee[0].width,ee[0].height,de.depth);for(let Y=0,fe=ee.length;Y<fe;Y++)if(U=ee[Y],y.format!==Qt)if(Re!==null)if(oe){if(L)if(y.layerUpdates.size>0){let re=tc(U.width,U.height,y.format,y.type);for(let ae of y.layerUpdates){let Te=U.data.subarray(ae*re/U.data.BYTES_PER_ELEMENT,(ae+1)*re/U.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ae,U.width,U.height,1,Re,Te)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,U.width,U.height,de.depth,Re,U.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,b,U.width,U.height,de.depth,0,U.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,U.width,U.height,de.depth,Re,z,U.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Y,b,U.width,U.height,de.depth,0,Re,z,U.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{oe&&D&&t.texStorage2D(i.TEXTURE_2D,te,b,ee[0].width,ee[0].height);for(let Y=0,fe=ee.length;Y<fe;Y++)U=ee[Y],y.format!==Qt?Re!==null?oe?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,U.width,U.height,Re,U.data):t.compressedTexImage2D(i.TEXTURE_2D,Y,b,U.width,U.height,0,U.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?L&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,U.width,U.height,Re,z,U.data):t.texImage2D(i.TEXTURE_2D,Y,b,U.width,U.height,0,Re,z,U.data)}else if(y.isDataArrayTexture)if(oe){if(D&&t.texStorage3D(i.TEXTURE_2D_ARRAY,te,b,de.width,de.height,de.depth),L)if(y.layerUpdates.size>0){let Y=tc(de.width,de.height,y.format,y.type);for(let fe of y.layerUpdates){let re=de.data.subarray(fe*Y/de.data.BYTES_PER_ELEMENT,(fe+1)*Y/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,de.width,de.height,1,Re,z,re)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Re,z,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,b,de.width,de.height,de.depth,0,Re,z,de.data);else if(y.isData3DTexture)oe?(D&&t.texStorage3D(i.TEXTURE_3D,te,b,de.width,de.height,de.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Re,z,de.data)):t.texImage3D(i.TEXTURE_3D,0,b,de.width,de.height,de.depth,0,Re,z,de.data);else if(y.isFramebufferTexture){if(D)if(oe)t.texStorage2D(i.TEXTURE_2D,te,b,de.width,de.height);else{let Y=de.width,fe=de.height;for(let re=0;re<te;re++)t.texImage2D(i.TEXTURE_2D,re,b,Y,fe,0,Re,z,null),Y>>=1,fe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Y=i.canvas;if(Y.getAttribute("content")!=="drawable"&&Y.setAttribute("content","drawable"),de.hasAttribute("drawable")||de.setAttribute("drawable",""),de.parentNode!==Y){Y.appendChild(de),g.add(y),Y.onpaint=Te=>{let Xe=Te.changedElements;for(let Fe of g)Xe.includes(Fe.image)&&(Fe.needsUpdate=!0)},Y.requestPaint();return}let fe;try{fe=Y.getElementImageDefaultSize(de)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;Y.requestPaint();return}let re=Math.ceil(fe.width),ae=Math.ceil(fe.height);if(re===0||ae===0)return;(D||P.__width!==re||P.__height!==ae)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,re,ae,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=re,P.__height=ae),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,de,{width:re,height:ae}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ee.length>0){if(oe&&D){let Y=ze(ee[0]);t.texStorage2D(i.TEXTURE_2D,te,b,Y.width,Y.height)}for(let Y=0,fe=ee.length;Y<fe;Y++)U=ee[Y],oe?L&&t.texSubImage2D(i.TEXTURE_2D,Y,0,0,Re,z,U):t.texImage2D(i.TEXTURE_2D,Y,b,Re,z,U);y.generateMipmaps=!1}else if(oe){if(D){let Y=ze(de);t.texStorage2D(i.TEXTURE_2D,te,b,Y.width,Y.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re,z,de)}else t.texImage2D(i.TEXTURE_2D,0,b,Re,z,de);T(y)&&y.mipmapsAutoUpdate===!0&&R(me),Ae.__version=Ee.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function et(P,y,K){if(y.image.length!==6)return;let me=Ce(P,y),ue=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+K);let Ee=n.get(ue);if(ue.version!==Ee.__version||me===!0){t.activeTexture(i.TEXTURE0+K);let Ae=dt.getPrimaries(dt.workingColorSpace),he=y.colorSpace===qt?null:dt.getPrimaries(y.colorSpace),de=y.colorSpace===qt||Ae===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Re=y.isCompressedTexture||y.image[0].isCompressedTexture,z=y.image[0]&&y.image[0].isDataTexture,b=[];for(let ae=0;ae<6;ae++)!Re&&!z?b[ae]=M(y.image[ae],!0,s.maxCubemapSize):b[ae]=z?y.image[ae].image:y.image[ae],b[ae]=Ye(y,b[ae]);let U=b[0],ee=r.convert(y.format,y.colorSpace),oe=r.convert(y.type),D=w(y.internalFormat,ee,oe,y.normalized,y.colorSpace),L=y.isVideoTexture!==!0,te=Ee.__version===void 0||me===!0,Y=ue.dataReady,fe=E(y,U);Ne(i.TEXTURE_CUBE_MAP,y);let re;if(y.isDepthTexture){if(D=f(y.format===jn,y.type),te)if(L)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,D,U.width,U.height);else for(let ae=0;ae<6;ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,D,U.width,U.height,0,ee,oe,null)}else if(Re){L&&te&&t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,D,U.width,U.height);for(let ae=0;ae<6;ae++){re=b[ae].mipmaps;for(let Te=0;Te<re.length;Te++){let Xe=re[Te];y.format!==Qt?ee!==null?L?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,0,0,Xe.width,Xe.height,ee,Xe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,D,Xe.width,Xe.height,0,Xe.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,0,0,Xe.width,Xe.height,ee,oe,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te,D,Xe.width,Xe.height,0,ee,oe,Xe.data)}}}else{if(re=y.mipmaps,L&&te){re.length>0&&fe++;let ae=ze(b[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,fe,D,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(z){L?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,b[ae].width,b[ae].height,ee,oe,b[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,D,b[ae].width,b[ae].height,0,ee,oe,b[ae].data);for(let Te=0;Te<re.length;Te++){let Fe=re[Te].image[ae].image;L?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,0,0,Fe.width,Fe.height,ee,oe,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,D,Fe.width,Fe.height,0,ee,oe,Fe.data)}}else{L?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,ee,oe,b[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,D,ee,oe,b[ae]);for(let Te=0;Te<re.length;Te++){let Xe=re[Te];L?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,0,0,ee,oe,Xe.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,Te+1,D,ee,oe,Xe.image[ae])}}}T(y)&&y.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Ee.__version=ue.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function $e(P,y,K,me,ue,Ee){let Ae=r.convert(K.format,K.colorSpace),he=r.convert(K.type),de=w(K.internalFormat,Ae,he,K.normalized,K.colorSpace),Re=n.get(y),z=n.get(K);if(z.__renderTarget=y,!Re.__hasExternalTextures){let b=Math.max(1,y.width>>Ee),U=Math.max(1,y.height>>Ee);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ee,de,b,U,y.depth,0,Ae,he,null):t.texImage2D(ue,Ee,de,b,U,0,Ae,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),ce(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ue,z.__webglTexture,0,mt(y)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,ue,z.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function je(P,y,K){if(i.bindRenderbuffer(i.RENDERBUFFER,P),y.depthBuffer){let me=y.depthTexture,ue=me&&me.isDepthTexture?me.type:null,Ee=f(y.stencilBuffer,ue),Ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ce(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(y),Ee,y.width,y.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(y),Ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,P)}else{let me=y.textures;for(let ue=0;ue<me.length;ue++){let Ee=me[ue],Ae=r.convert(Ee.format,Ee.colorSpace),he=r.convert(Ee.type),de=w(Ee.internalFormat,Ae,he,Ee.normalized,Ee.colorSpace);ce(y)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(y),de,y.width,y.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(y),de,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,de,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(P,y,K){let me=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(y.depthTexture);ue.__renderTarget=y;let Ee=me?y.depthTexture.image[0]:y.depthTexture.image;(!ue.__webglTexture||Ee.width!==y.width||Ee.height!==y.height)&&(Ee.width=y.width,Ee.height=y.height,y.depthTexture.needsUpdate=!0),me?se(y.depthTexture,0):le(y.depthTexture,0);let Ae=ue.__webglTexture,he=mt(y),de=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Re=y.depthTexture.format===jn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Zn)ce(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,de,Ae,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Re,de,Ae,0);else if(y.depthTexture.format===jn)ce(y)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Re,de,Ae,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Re,de,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(P){let y=n.get(P),K=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){let me=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),me){let ue=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,me.removeEventListener("dispose",ue)};me.addEventListener("dispose",ue),y.__depthDisposeCallback=ue}y.__boundDepthTexture=me}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(K)for(let me=0;me<6;me++)Ke(y.__webglFramebuffer[me],P,me);else P.texture.mipmaps.length>0?Ke(y.__webglFramebuffer[0],P,0):Ke(y.__webglFramebuffer,P,0);else if(K){y.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[me]),y.__webglDepthbuffer[me]===void 0)y.__webglDepthbuffer[me]=i.createRenderbuffer(),je(y.__webglDepthbuffer[me],P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=y.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Ee)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),je(y.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(P,y,K){let me=n.get(P);y!==void 0&&$e(me.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&ct(P)}function pt(P){let y=P.texture,K=n.get(P),me=n.get(y);P.addEventListener("dispose",$),F(P);let ue=P.textures,Ee=P.isWebGLCubeRenderTarget===!0,Ae=ue.length>1;if(Ae||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=y.version,a.memory.textures++),Ee){K.__webglFramebuffer=[];for(let he=0;he<6;he++)if(y.mipmaps.length>0){K.__webglFramebuffer[he]=[];for(let de=0;de<y.mipmaps.length;de++)K.__webglFramebuffer[he][de]=i.createFramebuffer()}else K.__webglFramebuffer[he]=i.createFramebuffer()}else{if(y.mipmaps.length>0){K.__webglFramebuffer=[];for(let he=0;he<y.mipmaps.length;he++)K.__webglFramebuffer[he]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let he=0,de=ue.length;he<de;he++){let Re=n.get(ue[he]);Re.__webglTexture===void 0&&(Re.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&ce(P)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let he=0;he<ue.length;he++){let de=ue[he];K.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[he]);let Re=r.convert(de.format,de.colorSpace),z=r.convert(de.type),b=w(de.internalFormat,Re,z,de.normalized,de.colorSpace,P.isXRRenderTarget===!0),U=mt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,U,b,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,K.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),je(K.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,y);for(let he=0;he<6;he++)if(y.mipmaps.length>0)for(let de=0;de<y.mipmaps.length;de++)$e(K.__webglFramebuffer[he][de],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else $e(K.__webglFramebuffer[he],P,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);T(y)?R(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let he=0,de=ue.length;he<de;he++){let Re=ue[he],z=n.get(Re),b=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(b=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(b,z.__webglTexture),Ne(b,Re),$e(K.__webglFramebuffer,P,Re,i.COLOR_ATTACHMENT0+he,b,0),T(Re)&&R(b)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(he=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,me.__webglTexture),Ne(he,y),y.mipmaps.length>0)for(let de=0;de<y.mipmaps.length;de++)$e(K.__webglFramebuffer[de],P,y,i.COLOR_ATTACHMENT0,he,de);else $e(K.__webglFramebuffer,P,y,i.COLOR_ATTACHMENT0,he,0);T(y)?R(he):y.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&ct(P)}function B(P){let y=P.textures;for(let K=0,me=y.length;K<me;K++){let ue=y[K];if(T(ue)&&ue.mipmapsAutoUpdate===!0){let Ee=A(P),Ae=n.get(ue).__webglTexture;t.bindTexture(Ee,Ae),R(Ee),t.unbindTexture()}}}let Lt=[];function bt(P){if(P.samples>0){if(ce(P)===!1){let y=P.textures,K=P.width,me=P.height,ue=i.COLOR_BUFFER_BIT,Ee=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(P),he=y.length>1;if(he)for(let Re=0;Re<y.length;Re++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Re=0;Re<y.length;Re++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);let z=n.get(y[Re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,z,0)}i.blitFramebuffer(0,0,K,me,0,0,K,me,ue,i.NEAREST),c===!0&&(Lt.length=0,Lt.push(i.COLOR_ATTACHMENT0+Re),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Lt.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Re=0;Re<y.length;Re++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Re]);let z=n.get(y[Re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Re,i.TEXTURE_2D,z,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function mt(P){return Math.min(s.maxSamples,P.samples)}function ce(P){let y=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(P){let y=a.render.frame;h.get(P)!==y&&(h.set(P,y),P.update())}function Ye(P,y){let K=P.colorSpace,me=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||K!==Xi&&K!==qt&&(dt.getTransfer(K)===Tt?(me!==Qt||ue!==dn)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",K)),y}function ze(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(o.width=P.naturalWidth||P.width,o.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(o.width=P.displayWidth,o.height=P.displayHeight):(o.width=P.width,o.height=P.height),o}this.allocateTextureUnit=xe,this.resetTextureUnits=X,this.getTextureUnits=j,this.setTextureUnits=ie,this.setTexture2D=le,this.setTexture2DArray=ge,this.setTexture3D=pe,this.setTextureCube=se,this.rebindTextures=ft,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=$e,this.useMultisampledRTT=ce,this.dispose=G}function Xg(i,e){function t(n,s=qt){let r,a=dt.getTransfer(s);if(n===dn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===zl)return i.SHORT;if(n===Ps)return i.UNSIGNED_SHORT;if(n===za)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===gn)return i.FLOAT;if(n===jt)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Gl)return i.RGB;if(n===Qt)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===jn)return i.DEPTH_STENCIL;if(n===Is)return i.RED;if(n===Va)return i.RED_INTEGER;if(n===Ui)return i.RG;if(n===Ga)return i.RG_INTEGER;if(n===Wa)return i.RGBA_INTEGER;if(n===dr||n===fr||n===pr||n===mr)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ka||n===Ja||n===$a||n===ja||n===Qa||n===gr||n===eo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ka||n===Ja)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$a)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ja)return r.COMPRESSED_R11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gr)return r.COMPRESSED_RG11_EAC;if(n===eo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===to||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===uo||n===ho||n===fo||n===po||n===mo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===to)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===no)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===io)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===so)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ro)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===co)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===fo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===po)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===vo||n===xo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_o||n===yo||n===vr||n===Mo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===_o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var qg=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ir(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gt({vertexShader:qg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new pi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vc=class extends Kn{constructor(e,t){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,o=null,h=null,g=null,u=null,d=null,x=null,_=typeof XRWebGLBinding<"u",p=new gc,m={},M=t.getContextAttributes(),T=null,R=null,A=[],w=[],f=new We,E=null,F=null,S=new Xt;S.viewport=new Je;let O=new Xt;O.viewport=new Je;let $=[S,O],I=new Ua,q=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let le=A[W];return le===void 0&&(le=new bs,A[W]=le),le.getTargetRaySpace()},this.getControllerGrip=function(W){let le=A[W];return le===void 0&&(le=new bs,A[W]=le),le.getGripSpace()},this.getHand=function(W){let le=A[W];return le===void 0&&(le=new bs,A[W]=le),le.getHandSpace()};function ne(W){let le=w.indexOf(W.inputSource);if(le===-1)return;let ge=A[le];ge!==void 0&&(ge.update(W.inputSource,W.frame,o||a),ge.dispatchEvent({type:W.type,data:W.inputSource}))}function J(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",Q);for(let W=0;W<A.length;W++){let le=w[W];le!==null&&(w[W]=null,A[W].disconnect(le))}q=null,G=null,p.reset();for(let W in m)delete m[W];if(e.setRenderTarget(T),d=null,u=null,g=null,s=null,R=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(f.width,f.height,!1),F!==null){let W=F.camera;W.fov=F.fov,W.zoom=F.zoom,W.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return o||a},this.setReferenceSpace=function(W){o=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",J),s.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,pe=null,se=null;M.depth&&(se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=M.stencil?jn:Zn,pe=M.stencil?$i:En);let ye={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};g=this.getBinding(),u=g.createProjectionLayer(ye),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),R=new kt(u.textureWidth,u.textureHeight,{format:Qt,type:dn,depthTexture:new kn(u.textureWidth,u.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ge={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),R=new kt(d.framebufferWidth,d.framebufferHeight,{format:Qt,type:dn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),o=null,a=await s.requestReferenceSpace(l),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(W){for(let le=0;le<W.removed.length;le++){let ge=W.removed[le],pe=w.indexOf(ge);pe>=0&&(w[pe]=null,A[pe].disconnect(ge))}for(let le=0;le<W.added.length;le++){let ge=W.added[le],pe=w.indexOf(ge);if(pe===-1){for(let ye=0;ye<A.length;ye++)if(ye>=w.length){w.push(ge),pe=ye;break}else if(w[ye]===null){w[ye]=ge,pe=ye;break}if(pe===-1)break}let se=A[pe];se&&se.connect(ge)}}function N(W,le){le===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(le.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let le=W.near,ge=W.far;p.texture!==null&&(p.depthNear>0&&(le=p.depthNear),p.depthFar>0&&(ge=p.depthFar)),I.near=O.near=S.near=le,I.far=O.far=S.far=ge,(q!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),q=I.near,G=I.far),I.layers.mask=W.layers.mask|6,S.layers.mask=I.layers.mask&-5,O.layers.mask=I.layers.mask&-3;let pe=W.parent,se=I.cameras;N(I,pe);for(let ye=0;ye<se.length;ye++)N(se[ye],pe);I.projectionMatrix.copy(S.projectionMatrix),I.projectionMatrixInverse.copy(S.projectionMatrixInverse),F===null&&W.isPerspectiveCamera&&(F={camera:W,fov:W.fov,zoom:W.zoom}),X(W,I,pe)};function X(W,le,ge){ge===null?W.matrix.copy(le.matrixWorld):(W.matrix.copy(ge.matrixWorld),W.matrix.invert(),W.matrix.multiply(le.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(le.projectionMatrix),W.projectionMatrixInverse.copy(le.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ma*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(W){c=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(W){return m[W]};let j=null;function ie(W,le){if(h=le.getViewerPose(o||a),x=le,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(R,d.framebuffer),e.setRenderTarget(R));let pe=!1;ge.length!==I.cameras.length&&(I.cameras.length=0,pe=!0);for(let ve=0;ve<ge.length;ve++){let Ne=ge[ve],Ce=null;if(d!==null)Ce=d.getViewport(Ne);else{let Oe=g.getViewSubImage(u,Ne);Ce=Oe.viewport,ve===0&&(e.setRenderTargetTextures(R,Oe.colorTexture,Oe.depthStencilTexture),e.setRenderTarget(R))}let De=$[ve];De===void 0&&(De=new Xt,De.layers.enable(ve),De.viewport=new Je,$[ve]=De),De.matrix.fromArray(Ne.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(Ne.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),ve===0&&(I.matrix.copy(De.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),pe===!0&&I.cameras.push(De)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let ve=g.getDepthInformation(ge[0]);ve&&ve.isValid&&ve.texture&&p.init(ve,s.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),g=n.getBinding();for(let ve=0;ve<ge.length;ve++){let Ne=ge[ve].camera;if(Ne){let Ce=m[Ne];Ce||(Ce=new ir,m[Ne]=Ce);let De=g.getCameraImage(Ne);Ce.sourceTexture=De}}}}for(let ge=0;ge<A.length;ge++){let pe=w[ge],se=A[ge];pe!==null&&se!==void 0&&se.update(pe,le,o||a)}j&&j(W,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),x=null}let xe=new mh;xe.setAnimationLoop(ie),this.setAnimationLoop=function(W){j=W},this.dispose=function(){}}},Zg=new ht,Eh=new it;Eh.set(-1,0,0,0,1,0,0,0,1);function Kg(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,jl(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,T,R){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),g(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,R)):m.isMeshMatcapMaterial?(r(p,m),x(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&l(p,m)):m.isPointsMaterial?c(p,m,M,T):m.isSpriteMaterial?o(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===hn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===hn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=e.get(m),T=M.envMap,R=M.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(R)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Eh),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function l(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function g(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===hn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jg(i,e,t,n){let s={},r={};function a(M,T){let R=T.program;n.uniformBlockBinding(M,R,s[M.id])}function l(M,T){let R=s[M.id];R===void 0&&(x(M),R=c(M),s[M.id]=R,M.addEventListener("dispose",p));let A=T.program;n.updateUBOMapping(M,A);let w=e.render.frame;r[M.id]!==w&&(o(M),r[M.id]=w)}function c(M){let T=i.createBuffer(),R=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,R,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function o(M){let T=s[M.id],R=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,f=R.length;w<f;w++){let E=R[w];if(Array.isArray(E))for(let F=0,S=E.length;F<S;F++)h(E[F],w,F,A);else h(E,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,T,R,A){if(u(M,T,R,A)===!0){let w=M.__offset,f=M.value;if(Array.isArray(f)){let E=0;for(let F=0;F<f.length;F++){let S=f[F],O=_(S,!0);g(S,M.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function g(M,T,R){typeof M=="number"||typeof M=="boolean"?T[R]=M:M.isMatrix3?(T[R]=M.elements[0],T[R+1]=M.elements[1],T[R+2]=M.elements[2],T[R+3]=0,T[R+4]=M.elements[3],T[R+5]=M.elements[4],T[R+6]=M.elements[5],T[R+7]=0,T[R+8]=M.elements[6],T[R+9]=M.elements[7],T[R+10]=M.elements[8],T[R+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-R),R):M.toArray(T,R)}function u(M,T,R,A){let w=M.value,f=T+"_"+R;if(Array.isArray(w)){A[f]===void 0&&(A[f]=[]);let E=A[f],F=!1;for(let S=0;S<w.length;S++)d(w[S],E,S)===!0&&(F=!0);return F}return d(w,A,f)}function d(M,T,R){if(T[R]===void 0)return typeof M=="number"||typeof M=="boolean"?T[R]=M:ArrayBuffer.isView(M)?T[R]=M.slice():T[R]=M.clone(),!0;{let A=T[R];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return T[R]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function x(M){let T=M.uniforms,R=0,A=16;for(let f=0,E=T.length;f<E;f++){let F=Array.isArray(T[f])?T[f]:[T[f]];for(let S=0,O=F.length;S<O;S++){let $=F[S],I=Array.isArray($.value)?$.value:[$.value],q=Array.isArray(T[f])||Array.isArray($.value),G=R;for(let J=0,Q=I.length;J<Q;J++){let N=I[J],X=_(N,q),j=R%A,ie=j%X.boundary,xe=j+ie;R+=ie,xe!==0&&A-xe<X.storage&&(R+=A-xe),J===0&&(G=R),R+=X.storage}let ne=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new ne((R-G)/Float32Array.BYTES_PER_ELEMENT),$.__offset=G}}let w=R%A;return w>0&&(R+=A-w),M.__size=R,M.__cache={},this}function _(M,T){let R={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(R.boundary=4,R.storage=4):M.isVector2?(R.boundary=8,R.storage=8):M.isVector3||M.isColor?(R.boundary=16,R.storage=12):M.isVector4?(R.boundary=16,R.storage=16):M.isMatrix3?(R.boundary=16,R.storage=48):M.isMatrix4?(R.boundary=16,R.storage=64):M.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(R.boundary=16,R.storage=M.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function p(M){let T=M.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:m}}var $g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function jg(){return ei===null&&(ei=new fi($g,16,16,Ui,jt),ei.name="DFG_LUT",ei.minFilter=Pt,ei.magFilter=Pt,ei.wrapS=Rn,ei.wrapT=Rn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var Ro=class{constructor(e={}){let{canvas:t=ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:o=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:d=dn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let _=d,p=new Set([Wa,Ga,Va]),m=new Set([dn,En,Ps,$i,ka,Ha]),M=new Uint32Array(4),T=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,f=[],E=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,O=!1,$=null,I=null,q=null,G=null;this._outputColorSpace=Mn;let ne=0,J=0,Q=null,N=-1,X=null,j=new Je,ie=new Je,xe=null,W=new rt(0),le=0,ge=t.width,pe=t.height,se=1,ye=null,Pe=null,ve=new Je(0,0,ge,pe),Ne=new Je(0,0,ge,pe),Ce=!1,De=new Zi,Oe=new _a,Ve=!1,et=!1,$e=new ht,je=new k,Ke=new Je,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function pt(){return Q===null?se:1}let B=n;function Lt(v,C){return t.getContext(v,C)}let bt,mt,ce,Ct,Ye,ze,P,y,K,me,ue,Ee,Ae,he,de,Re,z,b,U,ee,oe,D,L;try{let v={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",re,!1),t.addEventListener("webglcontextcreationerror",ae,!1),B===null){let C="webgl2";if(B=Lt(C,v),B===null)throw Lt(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(v){throw t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),nt("WebGLRenderer: "+v.message),v}function te(){bt=new c0(B),bt.init(),oe=new Xg(B,bt),mt=new jm(B,bt,e,oe),ce=new Gg(B,bt),mt.reversedDepthBuffer&&u&&ce.buffers.depth.setReversed(!0),I=B.createFramebuffer(),q=B.createFramebuffer(),G=B.createFramebuffer(),Ct=new d0(B),Ye=new Cg,ze=new Wg(B,bt,ce,Ye,mt,oe,Ct),P=new l0(S),y=new hf(B),D=new Jm(B,y),K=new u0(B,y,Ct,D),me=new p0(B,K,y,D,Ct),b=new f0(B,mt,ze),de=new Qm(Ye),ue=new Rg(S,P,bt,mt,D,de),Ee=new Kg(S,Ye),Ae=new Ig,he=new Og(bt),z=new Km(S,P,ce,me,x,c),Re=new Vg(S,me,mt),L=new Jg(B,Ct,mt,ce),U=new $m(B,bt,Ct),ee=new h0(B,bt,Ct),Ct.programs=ue.programs,S.capabilities=mt,S.extensions=bt,S.properties=Ye,S.renderLists=Ae,S.shadowMap=Re,S.state=ce,S.info=Ct}_!==dn&&(F=new g0(_,t.width,t.height,l,s,r));let Y=new vc(S,B);this.xr=Y,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let v=bt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=bt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(v){v===void 0||v===se||(se=v,this.setSize(ge,pe,!1))},this.getSize=function(v){return v.set(ge,pe)},this.setSize=function(v,C,V=!0){if(Y.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=v,pe=C,t.width=Math.floor(v*se),t.height=Math.floor(C*se),V===!0&&(t.style.width=v+"px",t.style.height=C+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,v,C)},this.getDrawingBufferSize=function(v){return v.set(ge*se,pe*se).floor()},this.setDrawingBufferSize=function(v,C,V){ge=v,pe=C,se=V,t.width=Math.floor(v*V),t.height=Math.floor(C*V),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,v,C)},this.setEffects=function(v){if(_===dn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let C=0;C<v.length;C++)if(v[C].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(j)},this.getViewport=function(v){return v.copy(ve)},this.setViewport=function(v,C,V,H){v.isVector4?ve.set(v.x,v.y,v.z,v.w):ve.set(v,C,V,H),ce.viewport(j.copy(ve).multiplyScalar(pt()).round())},this.getScissor=function(v){return v.copy(Ne)},this.setScissor=function(v,C,V,H){v.isVector4?Ne.set(v.x,v.y,v.z,v.w):Ne.set(v,C,V,H),ce.scissor(ie.copy(Ne).multiplyScalar(pt()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(v){ce.setScissorTest(Ce=v)},this.setOpaqueSort=function(v){ye=v},this.setTransparentSort=function(v){Pe=v},this.getClearColor=function(v){return v.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(v=!0,C=!0,V=!0){let H=0;if(v){let Z=!1;if(Q!==null){let _e=Q.texture.format;Z=p.has(_e)}if(Z){let _e=Q.texture.type,be=m.has(_e),Me=z.getClearColor(),we=z.getClearAlpha(),ke=Me.r,Ze=Me.g,st=Me.b;be?(M[0]=ke,M[1]=Ze,M[2]=st,M[3]=we,B.clearBufferuiv(B.COLOR,0,M)):(T[0]=ke,T[1]=Ze,T[2]=st,T[3]=we,B.clearBufferiv(B.COLOR,0,T))}else H|=B.COLOR_BUFFER_BIT}C&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),$=v},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",re,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),F!==null&&F.dispose(),z.dispose(),Ae.dispose(),he.dispose(),ze.dispose(),Ye.dispose(),P.dispose(),me.dispose(),K.dispose(),D.dispose(),L.dispose(),ue.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ut),Y.removeEventListener("sessionend",Ge),tt.stop()};function fe(v){v.preventDefault(),Kl("WebGLRenderer: Context Lost."),O=!0}function re(){Kl("WebGLRenderer: Context Restored."),O=!1;let v=Ct.autoReset,C=Re.enabled,V=Re.autoUpdate,H=Re.needsUpdate,Z=Re.type;te(),Ct.autoReset=v,Re.enabled=C,Re.autoUpdate=V,Re.needsUpdate=H,Re.type=Z}function ae(v){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function Te(v){let C=v.target;C.removeEventListener("dispose",Te),Xe(C)}function Xe(v){Fe(v),Ye.remove(v)}function Fe(v){let C=Ye.get(v).programs;C!==void 0&&(C.forEach(function(V){ue.releaseProgram(V)}),(v.isShaderMaterial||v.isNodeMaterial)&&ue.releaseShaderCache(v))}this.renderBufferDirect=function(v,C,V,H,Z,_e){C===null&&(C=ct);let be=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Me=Cr(v,C,V,H,Z);ce.setMaterial(H,be);let we=V.index,ke=1;if(H.wireframe===!0){if(we=K.getWireframeAttribute(V),we===void 0)return;ke=2}let Ze=V.drawRange,st=V.attributes.position,Se=Ze.start*ke,qe=(Ze.start+Ze.count)*ke;_e!==null&&(Se=Math.max(Se,_e.start*ke),qe=Math.min(qe,(_e.start+_e.count)*ke)),we!==null?(Se=Math.max(Se,0),qe=Math.min(qe,we.count)):st!=null&&(Se=Math.max(Se,0),qe=Math.min(qe,st.count));let At=qe-Se;if(At<0||At===1/0)return;D.setup(Z,H,Me,V,we);let Et,Rt=U;if(we!==null&&(Et=y.get(we),Rt=ee,Rt.setIndex(Et)),Z.isMesh)H.wireframe===!0?(ce.setLineWidth(H.wireframeLinewidth*pt()),Rt.setMode(B.LINES)):Rt.setMode(B.TRIANGLES);else if(Z.isLine){let Gt=H.linewidth;Gt===void 0&&(Gt=1),ce.setLineWidth(Gt*pt()),Z.isLineSegments?Rt.setMode(B.LINES):Z.isLineLoop?Rt.setMode(B.LINE_LOOP):Rt.setMode(B.LINE_STRIP)}else Z.isPoints?Rt.setMode(B.POINTS):Z.isSprite&&Rt.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Gt=Z._multiDrawStarts,He=Z._multiDrawCounts,cn=Z._multiDrawCount,Mt=we?y.get(we).bytesPerElement:1,Bi=Ye.get(H).currentProgram.getUniforms();for(let rn=0;rn<cn;rn++)Bi.setValue(B,"_gl_DrawID",rn),Rt.render(Gt[rn]/Mt,He[rn])}else if(Z.isInstancedMesh)Rt.renderInstances(Se,At,Z.count);else if(V.isInstancedBufferGeometry){let Gt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,He=Math.min(V.instanceCount,Gt);Rt.renderInstances(Se,At,He)}else Rt.render(Se,At)};function Ie(v,C,V,H){$!==null&&v.isNodeMaterial&&$.setObject(H,v),Ve===!0&&de.setState(v,V,!1),v.transparent===!0&&v.side===Ht&&v.forceSinglePass===!1?(v.side=hn,v.needsUpdate=!0,pn(v,C,H),v.side=Di,v.needsUpdate=!0,pn(v,C,H),v.side=Ht):pn(v,C,H)}this.compile=function(v,C,V=null){V===null&&(V=v),$!==null&&$.renderStart(v,C,V),w=he.get(V),w.init(C),E.push(w),V.traverseVisible(function(Z){Z.isLight&&Z.layers.test(C.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),v!==V&&v.traverseVisible(function(Z){Z.isLight&&Z.layers.test(C.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),$!==null&&$.updateLights(w.state.lightsArray),et=this.localClippingEnabled,Ve=de.init(this.clippingPlanes,et),Ve===!0&&de.setGlobalState(this.clippingPlanes,C),$!==null&&Re.render(w.state.shadowsArray,V,C);let H=new Set;return v.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let _e=Z.material;if(_e)if(Array.isArray(_e))for(let be=0;be<_e.length;be++){let Me=_e[be];Ie(Me,V,C,Z),H.add(Me)}else Ie(_e,V,C,Z),H.add(_e)}),w=E.pop(),$!==null&&$.renderEnd(),H},this.compileAsync=function(v,C,V=null){let H=this.compile(v,C,V);return new Promise(Z=>{function _e(){if(H.forEach(function(be){let we=Ye.get(be).currentProgram;(we===void 0||we.isReady())&&H.delete(be)}),H.size===0){Z(v);return}setTimeout(_e,10)}bt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Le=null;function Be(v){Le&&Le(v)}function ut(){tt.stop()}function Ge(){tt.start()}let tt=new mh;tt.setAnimationLoop(Be),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(v){Le=v,Y.setAnimationLoop(v),v===null?tt.stop():tt.start()},Y.addEventListener("sessionstart",ut),Y.addEventListener("sessionend",Ge),this.render=function(v,C){if(C!==void 0&&C.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;$!==null&&$.renderStart(v,C);let V=Y.enabled===!0&&Y.isPresenting===!0,H=F!==null&&(Q===null||V)&&F.begin(S,Q);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(C),C=Y.getCamera()),v.isScene===!0&&v.onBeforeRender(S,v,C,Q),w=he.get(v,E.length),w.init(C),w.state.textureUnits=ze.getTextureUnits(),E.push(w),$e.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?Oe.setFromArrayCamera(C):De.setFromProjectionMatrix($e,Cn,C.reversedDepth),et=this.localClippingEnabled,Ve=de.init(this.clippingPlanes,et),A=Ae.get(v,f.length),A.init(),f.push(A),this.info.render.frame++,Y.enabled===!0&&Y.isPresenting===!0){let be=S.xr.getDepthSensingMesh();be!==null&&lt(be,C,-1/0,S.sortObjects)}lt(v,C,0,S.sortObjects),A.finish(),$!==null&&$.updateLights(w.state.lightsArray),S.sortObjects===!0&&A.sort(ye,Pe),ft=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,ft&&z.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&de.beginShadows();let Z=w.state.shadowsArray;if(Re.render(Z,v,C),Ve===!0&&de.endShadows(),(H&&F.hasRenderPass())===!1){let be=A.opaque,Me=A.transmissive;if(w.setupLights(),C.isArrayCamera){let we=C.cameras;if(Me.length>0)for(let ke=0,Ze=we.length;ke<Ze;ke++){let st=we[ke];sn(be,Me,v,st)}ft&&z.render(v);for(let ke=0,Ze=we.length;ke<Ze;ke++){let st=we[ke];vt(A,v,st,st.viewport)}}else Me.length>0&&sn(be,Me,v,C),ft&&z.render(v),vt(A,v,C)}Q!==null&&J===0&&(ze.updateMultisampleRenderTarget(Q),ze.updateRenderTargetMipmap(Q)),H&&F.end(S),v.isScene===!0&&v.onAfterRender(S,v,C),D.resetDefaultState(),N=-1,X=null,E.pop(),E.length>0?(w=E[E.length-1],ze.setTextureUnits(w.state.textureUnits),Ve===!0&&de.setGlobalState(S.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?A=f[f.length-1]:A=null,$!==null&&$.renderEnd()};function lt(v,C,V,H){if(v.visible===!1)return;if(v.layers.test(C.layers)){if(v.isGroup)V=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(C);else if(v.isLight)w.pushLight(v),v.castShadow&&w.pushShadow(v);else if(v.isSprite){let be=C.isArrayCamera?Oe:De;if(!v.frustumCulled||v.intersectsFrustum(be)){H&&Ke.setFromMatrixPosition(v.matrixWorld).applyMatrix4($e);let Me=me.update(v),we=v.material;we.visible&&A.push(v,Me,we,V,Ke.z,null,C)}}else if(v.isMesh||v.isLine||v.isPoints){let be=C.isArrayCamera?Oe:De;if(!v.frustumCulled||v.intersectsFrustum(be)){let Me=me.update(v),we=v.material;if(H&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ke.copy(v.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Ke.copy(Me.boundingSphere.center)),Ke.applyMatrix4(v.matrixWorld).applyMatrix4($e)),Array.isArray(we)){let ke=Me.groups;for(let Ze=0,st=ke.length;Ze<st;Ze++){let Se=ke[Ze],qe=we[Se.materialIndex];qe&&qe.visible&&A.push(v,Me,qe,V,Ke.z,Se,C)}}else we.visible&&A.push(v,Me,we,V,Ke.z,null,C)}}}let _e=v.children;for(let be=0,Me=_e.length;be<Me;be++)lt(_e[be],C,V,H)}function vt(v,C,V,H){let{opaque:Z,transmissive:_e,transparent:be}=v;w.setupLightsView(V),Ve===!0&&de.setGlobalState(S.clippingPlanes,V),H&&ce.viewport(j.copy(H)),Z.length>0&&Kt(Z,C,V),_e.length>0&&Kt(_e,C,V),be.length>0&&Kt(be,C,V),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function sn(v,C,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[H.id]===void 0){let Se=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[H.id]=new kt(1,1,{generateMipmaps:!0,type:Se?jt:dn,minFilter:bn,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let _e=w.state.transmissionRenderTarget[H.id],be=H.viewport||j;_e.setSize(be.z*S.transmissionResolutionScale,be.w*S.transmissionResolutionScale);let Me=S.getRenderTarget(),we=S.getActiveCubeFace(),ke=S.getActiveMipmapLevel();S.setRenderTarget(_e),S.getClearColor(W),le=S.getClearAlpha(),le<1&&S.setClearColor(16777215,.5),S.clear(),ft&&z.render(V);let Ze=S.toneMapping;S.toneMapping=Pn;let st=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),w.setupLightsView(H),Ve===!0&&de.setGlobalState(S.clippingPlanes,H),Kt(v,V,H),ze.updateMultisampleRenderTarget(_e),ze.updateRenderTargetMipmap(_e),bt.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let qe=0,At=C.length;qe<At;qe++){let Et=C[qe],{object:Rt,geometry:Gt,material:He,group:cn}=Et;if(He.side===Ht&&Rt.layers.test(H.layers)){let Mt=He.side;He.side=hn,He.needsUpdate=!0,fn(Rt,V,H,Gt,He,cn),He.side=Mt,He.needsUpdate=!0,Se=!0}}Se===!0&&(ze.updateMultisampleRenderTarget(_e),ze.updateRenderTargetMipmap(_e))}S.setRenderTarget(Me,we,ke),S.setClearColor(W,le),st!==void 0&&(H.viewport=st),S.toneMapping=Ze}function Kt(v,C,V){let H=C.isScene===!0?C.overrideMaterial:null;for(let Z=0,_e=v.length;Z<_e;Z++){let be=v[Z],{object:Me,geometry:we,group:ke}=be,Ze=be.material;Ze.allowOverride===!0&&H!==null&&(Ze=H),Me.layers.test(V.layers)&&fn(Me,C,V,we,Ze,ke)}}function fn(v,C,V,H,Z,_e){$!==null&&Z.isNodeMaterial&&$.setObject(v,Z),v.onBeforeRender(S,C,V,H,Z,_e),v.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),Z.onBeforeRender(S,C,V,H,v,_e),Z.transparent===!0&&Z.side===Ht&&Z.forceSinglePass===!1?(Z.side=hn,Z.needsUpdate=!0,S.renderBufferDirect(V,C,H,Z,v,_e),Z.side=Di,Z.needsUpdate=!0,S.renderBufferDirect(V,C,H,Z,v,_e),Z.side=Ht):S.renderBufferDirect(V,C,H,Z,v,_e),v.onAfterRender(S,C,V,H,Z,_e)}function si(v){let C=0;for(let V of v)V.texture!==null&&C++;return C}function pn(v,C,V){C.isScene!==!0&&(C=ct);let H=Ye.get(v),Z=w.state.lights,_e=w.state.shadowsArray,be=Z.state.version,Me=ue.getParameters(v,Z.state,_e,C,V,w.state.lightProbeGridArray),we=ue.getProgramCacheKey(Me),ke=H.programs;H.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,H.fog=C.fog;let Ze=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;H.envMap=P.get(v.envMap||H.environment,Ze),H.envMapRotation=H.environment!==null&&v.envMap===null?C.environmentRotation:v.envMapRotation,ke===void 0&&(v.addEventListener("dispose",Te),ke=new Map,H.programs=ke,H.programVariants=new Map);let st=ke.get(we);if(st!==void 0){if(H.currentProgram===st&&H.lightsStateVersion===be)return Tn(v,Me),st}else Me.uniforms=ue.getUniforms(v),$!==null&&v.isNodeMaterial&&$.build(v,V,Me),v.onBeforeCompile(Me,S),st=ue.acquireProgram(Me,we),ke.set(we,st),H.uniforms=Me.uniforms;let Se=H.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Se.clippingPlanes=de.uniform),Tn(v,Me),H.needsLights=Wo(v),H.lightsStateVersion=be,H.needsLights&&(Se.ambientLightColor.value=Z.state.ambient,Se.sunLights.value=Z.state.sun,Se.sunLightShadows.value=Z.state.sunShadow,Se.directionalLights.value=Z.state.directional,Se.directionalLightShadows.value=Z.state.directionalShadow,Se.spotLights.value=Z.state.spot,Se.spotLightShadows.value=Z.state.spotShadow,Se.rectAreaLights.value=Z.state.rectArea,Se.ltc_1.value=Z.state.rectAreaLTC1,Se.ltc_2.value=Z.state.rectAreaLTC2,Se.pointLights.value=Z.state.point,Se.pointLightShadows.value=Z.state.pointShadow,Se.hemisphereLights.value=Z.state.hemi,Se.sunShadowMatrix.value=Z.state.sunShadowMatrix,Se.sunShadowCascade.value=Z.state.sunShadowCascade,Se.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Se.spotLightMatrix.value=Z.state.spotLightMatrix,Se.spotLightMap.value=Z.state.spotLightMap,Se.pointShadowMatrix.value=Z.state.pointShadowMatrix),H.numLightProbeGrids=si(w.state.lightProbeGridArray),H.currentProgram=st,H.uniformsList=null,st}function zs(v,C,V,H,Z){let _e=Ye.get(v),be=_e.currentProgram.id+","+H+","+Z,Me=_e.programVariants.get(be);return Me===void 0?(Me=pn(v,C,V),_e.programVariants.set(be,Me)):(_e.currentProgram=Me,_e.uniformsList=null,_e.outputColorSpace=H,_e.toneMapping=Z),Me}function ks(v){if(v.uniformsList===null){let C=v.currentProgram.getUniforms();v.uniformsList=Ls.seqWithValue(C.seq,v.uniforms)}return v.uniformsList}function Tn(v,C){let V=Ye.get(v);V.outputColorSpace=C.outputColorSpace,V.batching=C.batching,V.batchingColor=C.batchingColor,V.instancing=C.instancing,V.instancingColor=C.instancingColor,V.instancingMorph=C.instancingMorph,V.skinning=C.skinning,V.morphTargets=C.morphTargets,V.morphNormals=C.morphNormals,V.morphColors=C.morphColors,V.morphTargetsCount=C.morphTargetsCount,V.numClippingPlanes=C.numClippingPlanes,V.numIntersection=C.numClipIntersection,V.vertexAlphas=C.vertexAlphas,V.vertexTangents=C.vertexTangents,V.toneMapping=C.toneMapping}function Cr(v,C,V,H,Z){C.isScene!==!0&&(C=ct),ze.resetTextureUnits();let _e=C.fog,be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?C.environment:null,Me=Q===null?S.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:dt.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,ke=P.get(H.envMap||be,we),Ze=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,st=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Se=!!V.morphAttributes.position,qe=!!V.morphAttributes.normal,At=!!V.morphAttributes.color,Et=Pn;H.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Et=S.toneMapping);let Rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Gt=Rt!==void 0?Rt.length:0,He=Ye.get(H),cn=w.state.lights;if(Ve===!0&&(et===!0||v!==X)){let Dt=v===X&&H.id===N;de.setState(H,v,Dt)}let Mt=!1,Bi=!1;H.version===He.__version?He.needsLights&&He.lightsStateVersion!==cn.state.version||Z.isBatchedMesh&&He.batching===!1||!Z.isBatchedMesh&&He.batching===!0||Z.isBatchedMesh&&He.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&He.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&He.instancing===!1||!Z.isInstancedMesh&&He.instancing===!0||Z.isSkinnedMesh&&He.skinning===!1||!Z.isSkinnedMesh&&He.skinning===!0||Z.isInstancedMesh&&He.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&He.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&He.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&He.instancingMorph===!1&&Z.morphTexture!==null||He.envMap!==ke||H.fog===!0&&He.fog!==_e||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==de.numPlanes||He.numIntersection!==de.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==st||He.morphTargets!==Se||He.morphNormals!==qe||He.morphColors!==At||He.morphTargetsCount!==Gt||He.numLightProbeGrids!==si(w.state.lightProbeGridArray)?Mt=!0:(He.outputColorSpace!==Me||He.toneMapping!==Et)&&(Bi=!0):(Mt=!0,He.__version=H.version);let rn=He.currentProgram;(Mt===!0||Bi===!0)&&(rn=Bi===!0?zs(H,C,Z,Me,Et):pn(H,C,Z),$&&H.isNodeMaterial&&$.onUpdateProgram(H,rn,He));let Pr=!1,wi=!1,zi=!1,xt=rn.getUniforms(),Jt=He.uniforms;if(ce.useProgram(rn.program)&&(Pr=!0,wi=!0,zi=!0),H.id!==N&&(N=H.id,wi=!0),Pr||X!==v){ce.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),xt.setValue(B,"projectionMatrix",v.projectionMatrix),xt.setValue(B,"viewMatrix",v.matrixWorldInverse);let Wt=xt.map.cameraPosition;Wt!==void 0&&Wt.setValue(B,je.setFromMatrixPosition(v.matrixWorld)),mt.logarithmicDepthBuffer&&xt.setValue(B,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xt.setValue(B,"isOrthographic",v.isOrthographicCamera===!0),X!==v&&(X=v,wi=!0,zi=!0)}if(He.needsLights&&(cn.state.sunShadowMap.length>0&&xt.setValue(B,"sunShadowMap",cn.state.sunShadowMap,ze),cn.state.directionalShadowMap.length>0&&xt.setValue(B,"directionalShadowMap",cn.state.directionalShadowMap,ze),cn.state.spotShadowMap.length>0&&xt.setValue(B,"spotShadowMap",cn.state.spotShadowMap,ze),cn.state.pointShadowMap.length>0&&xt.setValue(B,"pointShadowMap",cn.state.pointShadowMap,ze)),Z.isSkinnedMesh){xt.setOptional(B,Z,"bindMatrix"),xt.setOptional(B,Z,"bindMatrixInverse");let Dt=Z.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),xt.setValue(B,"boneTexture",Dt.boneTexture,ze))}Z.isBatchedMesh&&(xt.setOptional(B,Z,"batchingTexture"),xt.setValue(B,"batchingTexture",Z._matricesTexture,ze),xt.setOptional(B,Z,"batchingIdTexture"),xt.setValue(B,"batchingIdTexture",Z._indirectTexture,ze),xt.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xt.setValue(B,"batchingColorTexture",Z._colorsTexture,ze));let Nn=V.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&b.update(Z,V,rn),(wi||He.receiveShadow!==Z.receiveShadow)&&(He.receiveShadow=Z.receiveShadow,xt.setValue(B,"receiveShadow",Z.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&C.environment!==null&&(Jt.envMapIntensity.value=C.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=jg()),wi){if(xt.setValue(B,"toneMappingExposure",S.toneMappingExposure),He.needsLights&&Hs(Jt,zi),_e&&H.fog===!0&&Ee.refreshFogUniforms(Jt,_e),Ee.refreshMaterialUniforms(Jt,H,se,pe,w.state.transmissionRenderTarget[v.id]),He.needsLights&&He.numLightProbeGrids>0){let Dt=R,Wt=0;for(let Wn of w.state.lightProbeGridArray)Wn.texture!==null&&(Dt.textures[Wt]=Wn.texture,Dt.min[Wt]=Wn.boundingBox.min,Dt.max[Wt]=Wn.boundingBox.max,Dt.resolution[Wt]=Wn.resolution,Dt.intensity[Wt]=Wn.intensity,Wt++);for(let Wn in Dt)Dt[Wn].length=Wt;Jt.probesSH.value=Dt.textures,Jt.probesMin.value=Dt.min,Jt.probesMax.value=Dt.max,Jt.probesResolution.value=Dt.resolution,Jt.probesIntensity.value=Dt.intensity}Ls.upload(B,ks(He),Jt,ze)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ls.upload(B,ks(He),Jt,ze),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xt.setValue(B,"center",Z.center),xt.setValue(B,"modelViewMatrix",Z.modelViewMatrix),xt.setValue(B,"normalMatrix",Z.normalMatrix),xt.setValue(B,"modelMatrix",Z.matrixWorld),H.uniformsGroups!==void 0){let Dt=H.uniformsGroups;for(let Wt=0,Wn=Dt.length;Wt<Wn;Wt++){let Dc=Dt[Wt];L.update(Dc,rn),L.bind(Dc,rn)}}return rn}function Hs(v,C){v.ambientLightColor.needsUpdate=C,v.sunLights.needsUpdate=C,v.sunLightShadows.needsUpdate=C,v.directionalLights.needsUpdate=C,v.directionalLightShadows.needsUpdate=C,v.pointLights.needsUpdate=C,v.pointLightShadows.needsUpdate=C,v.spotLights.needsUpdate=C,v.spotLightShadows.needsUpdate=C,v.rectAreaLights.needsUpdate=C,v.hemisphereLights.needsUpdate=C}function Wo(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(v,C,V){let H=Ye.get(v);H.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ye.get(v.texture).__webglTexture=C,Ye.get(v.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,C){let V=Ye.get(v);V.__webglFramebuffer=C,V.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(v,C=0,V=0){Q=v,ne=C,J=V;let H=null,Z=!1,_e=!1;if(v){let Me=Ye.get(v);if(Me.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(B.FRAMEBUFFER,Me.__webglFramebuffer),j.copy(v.viewport),ie.copy(v.scissor),xe=v.scissorTest,ce.viewport(j),ce.scissor(ie),ce.setScissorTest(xe),N=-1;return}else if(Me.__webglFramebuffer===void 0)ze.setupRenderTarget(v);else if(Me.__hasExternalTextures)ze.rebindTextures(v,Ye.get(v.texture).__webglTexture,Ye.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let Ze=v.depthTexture;if(Me.__boundDepthTexture!==Ze){if(Ze!==null&&Ye.has(Ze)&&(v.width!==Ze.image.width||v.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(v)}}let we=v.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(_e=!0);let ke=Ye.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(ke[C])?H=ke[C][V]:H=ke[C],Z=!0):v.samples>0&&ze.useMultisampledRTT(v)===!1?H=Ye.get(v).__webglMultisampledFramebuffer:Array.isArray(ke)?H=ke[V]:H=ke,j.copy(v.viewport),ie.copy(v.scissor),xe=v.scissorTest}else j.copy(ve).multiplyScalar(se).round(),ie.copy(Ne).multiplyScalar(se).round(),xe=Ce;if(V!==0&&(H=I),ce.bindFramebuffer(B.FRAMEBUFFER,H)&&ce.drawBuffers(v,H),ce.viewport(j),ce.scissor(ie),ce.setScissorTest(xe),Z){let Me=Ye.get(v.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+C,Me.__webglTexture,V)}else if(_e){let Me=C;for(let we=0;we<v.textures.length;we++){let ke=Ye.get(v.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,ke.__webglTexture,V,Me)}}else if(v!==null&&V!==0){let Me=Ye.get(v.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Me.__webglTexture,V)}N=-1};function Vs(v){let C=Ye.get(v);return(C.__readFormat!==v.format||C.__readType!==v.type)&&(C.__readFormat=v.format,C.__readType=v.type,C.__formatReadable=mt.textureFormatReadable(v.format),C.__typeReadable=mt.textureTypeReadable(v.type)),C}this.readRenderTargetPixels=function(v,C,V,H,Z,_e,be,Me=0){if(!(v&&v.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),Array.isArray(we)&&(we=we[0]),we){let ke=ce.getBoundFramebuffer(B.READ_FRAMEBUFFER);ce.bindFramebuffer(B.READ_FRAMEBUFFER,we);try{let Ze=v.textures[Me],st=Ze.format,Se=Ze.type;v.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Me);let qe=Vs(Ze);if(qe.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=v.width-H&&V>=0&&V<=v.height-Z&&B.readPixels(C,V,H,Z,oe.convert(st),oe.convert(Se),_e)}finally{ce.bindFramebuffer(B.READ_FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(v,C,V,H,Z,_e,be,Me=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ye.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&be!==void 0&&(we=we[be]),Array.isArray(we)&&(we=we[0]),we)if(C>=0&&C<=v.width-H&&V>=0&&V<=v.height-Z){let ke=ce.getBoundFramebuffer(B.READ_FRAMEBUFFER);ce.bindFramebuffer(B.READ_FRAMEBUFFER,we);let Ze=v.textures[Me],st=Ze.format,Se=Ze.type;v.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Me);let qe=Vs(Ze);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.bufferData(B.PIXEL_PACK_BUFFER,_e.byteLength,B.STREAM_READ),B.readPixels(C,V,H,Z,oe.convert(st),oe.convert(Se),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ce.bindFramebuffer(B.READ_FRAMEBUFFER,ke);let Et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Vu(B,Et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,_e),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(At),B.deleteSync(Et),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,C=null,V=0){let H=Math.pow(2,-V),Z=Math.floor(v.image.width*H),_e=Math.floor(v.image.height*H),be=C!==null?C.x:0,Me=C!==null?C.y:0;ze.setTexture2D(v,0),ce.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,V,0,0,be,Me,Z,_e),ce.unbindTexture()},this.copyTextureToTexture=function(v,C,V=null,H=null,Z=0,_e=0){let be,Me,we,ke,Ze,st,Se,qe,At,Et=v.isCompressedTexture?v.mipmaps[_e]:v.image;if(V!==null)be=V.max.x-V.min.x,Me=V.max.y-V.min.y,we=V.isBox3?V.max.z-V.min.z:1,ke=V.min.x,Ze=V.min.y,st=V.isBox3?V.min.z:0;else{let xt=Math.pow(2,-Z);be=Math.floor(v.width*xt),Me=Math.floor(v.height*xt),v.isDataArrayTexture?we=Et.depth:v.isData3DTexture?we=Math.floor(Et.depth*xt):we=1,ke=0,Ze=0,st=0}H!==null?(Se=H.x,qe=H.y,At=H.z):(Se=0,qe=0,At=0);let Rt=oe.convert(C.format),Gt=oe.convert(C.type),He;C.isData3DTexture?(ze.setTexture3D(C,0),He=B.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(ze.setTexture2DArray(C,0),He=B.TEXTURE_2D_ARRAY):(ze.setTexture2D(C,0),He=B.TEXTURE_2D),ce.activeTexture(B.TEXTURE0),ce.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,C.flipY),ce.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),ce.pixelStorei(B.UNPACK_ALIGNMENT,C.unpackAlignment);let cn=ce.getParameter(B.UNPACK_ROW_LENGTH),Mt=ce.getParameter(B.UNPACK_IMAGE_HEIGHT),Bi=ce.getParameter(B.UNPACK_SKIP_PIXELS),rn=ce.getParameter(B.UNPACK_SKIP_ROWS),Pr=ce.getParameter(B.UNPACK_SKIP_IMAGES);ce.pixelStorei(B.UNPACK_ROW_LENGTH,Et.width),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Et.height),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,ke),ce.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,st);let wi=v.isDataArrayTexture||v.isData3DTexture,zi=C.isDataArrayTexture||C.isData3DTexture;if(v.isDepthTexture){let xt=Ye.get(v),Jt=Ye.get(C),Nn=Ye.get(xt.__renderTarget),Dt=Ye.get(Jt.__renderTarget);ce.bindFramebuffer(B.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Wt=0;Wt<we;Wt++)wi&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(v).__webglTexture,Z,st+Wt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.get(C).__webglTexture,_e,At+Wt)),B.blitFramebuffer(ke,Ze,ke+be,Ze+Me,Se,qe,Se+be,qe+Me,B.DEPTH_BUFFER_BIT,B.NEAREST);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||v.isRenderTargetTexture||Ye.has(v)){let xt=Ye.get(v),Jt=Ye.get(C);ce.bindFramebuffer(B.READ_FRAMEBUFFER,q),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let Nn=0;Nn<we;Nn++)wi?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,xt.__webglTexture,Z,st+Nn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xt.__webglTexture,Z),zi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Jt.__webglTexture,_e,At+Nn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Jt.__webglTexture,_e),Z!==0?B.blitFramebuffer(ke,Ze,ke+be,Ze+Me,Se,qe,Se+be,qe+Me,B.COLOR_BUFFER_BIT,B.NEAREST):zi?B.copyTexSubImage3D(He,_e,Se,qe,At+Nn,ke,Ze,be,Me):B.copyTexSubImage2D(He,_e,Se,qe,ke,Ze,be,Me);ce.bindFramebuffer(B.READ_FRAMEBUFFER,null),ce.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else zi?v.isDataTexture||v.isData3DTexture?B.texSubImage3D(He,_e,Se,qe,At,be,Me,we,Rt,Gt,Et.data):C.isCompressedArrayTexture?B.compressedTexSubImage3D(He,_e,Se,qe,At,Et.width,Et.height,we,Rt,Et.data):B.texSubImage3D(He,_e,Se,qe,At,be,Me,we,Rt,Gt,Et):v.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,_e,Se,qe,be,Me,Rt,Gt,Et.data):v.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,_e,Se,qe,Et.width,Et.height,Rt,Et.data):B.texSubImage2D(B.TEXTURE_2D,_e,Se,qe,be,Me,Rt,Gt,Et);ce.pixelStorei(B.UNPACK_ROW_LENGTH,cn),ce.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Mt),ce.pixelStorei(B.UNPACK_SKIP_PIXELS,Bi),ce.pixelStorei(B.UNPACK_SKIP_ROWS,rn),ce.pixelStorei(B.UNPACK_SKIP_IMAGES,Pr),_e===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&B.generateMipmap(He),ce.unbindTexture()},this.initRenderTarget=function(v){Ye.get(v).__webglFramebuffer===void 0&&ze.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?ze.setTextureCube(v,0):v.isData3DTexture?ze.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?ze.setTexture2DArray(v,0):ze.setTexture2D(v,0),ce.unbindTexture()},this.resetState=function(){ne=0,J=0,Q=null,ce.reset(),D.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var It=`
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
`;var Sr={ground:new rt(395023),cool:new rt(8164351),hot:new rt(16738893),ice:new rt(13625087),lilac:new rt(11637759),teal:new rt(4186319)},Io=new k(0,3.62,0);function Th(){let i=(e,t=1)=>new k(e.r,e.g,e.b).multiplyScalar(t);return{uTime:{value:0},uCamPos:{value:new k},uCorePos:{value:Io.clone()},uHotPos:{value:new k(-5.4,.55,-1.6)},uCoolCol:{value:i(Sr.cool,1)},uCoreCol:{value:i(Sr.ice,1)},uCoreCol2:{value:i(Sr.teal,1)},uCoreCol3:{value:i(Sr.lilac,1)},uHotCol:{value:i(Sr.hot,1)},uFogCol:{value:new k(.0045,.006,.017)},uFogDen:{value:.02},uClip:{value:0},uPtr:{value:new Je(0,-99,0,0)},uSwitch:{value:new Je(0,-99,0,1)},uBeamA:{value:new Je(0,0,0,0)},uBeamB:{value:new Je(0,-1,0,0)},uTitleL:{value:[0,1,2,3,4].map(()=>new Je(0,-99,0,0))},uTitleC:{value:[0,1,2,3,4].map(()=>new k(1,1,1))},uTitleOn:{value:0},uPalA:{value:new k(.8,.93,1)},uPalB:{value:new k(.66,.5,1)},uPalC:{value:new k(.16,.86,.8)},uPalMA:{value:new k(1,.1,.1)},uPalMB:{value:new k(.6,1,.1)},uPalMC:{value:new k(1,1,1)},uCoolColM:{value:new k(.5,.1,.12)},uCoreColM:{value:new k(1,.9,.85)},uHotColM:{value:new k(1,.2,.1)},uFogColM:{value:new k(.012,.002,.003)},uWorld:{value:new Je(0,1,0,0)},uWorld2:{value:new Je(0,0,0,0)},uRes:{value:new We(1440,900)},uSil:{value:0},uInk:{value:1},uLead:{value:1},uLeadP:{value:1},uRing:{value:Array.from({length:10}).map(()=>new Je(0,0,-99,0))},uWave:{value:[0,1,2,3].map(()=>new Je(0,0,-99,0))},uLamp:{value:[0,1,2,3,4,5].map(()=>new Je(0,-99,0,0))},uLampC:{value:[0,1,2,3,4,5].map(()=>new k)},uReflCore:{value:new Je(.5,.5,1,.1)},uCoreScr:{value:new We(.5,.5)},uFlow:{value:0},uRate:{value:1}}}function Ah(i){let e=i>>>0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var Oi=(i,e,t)=>{let n=Math.imul(i,374761393)^Math.imul(e,668265263)^Math.imul(t,2147483647);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296};function yi(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=Math.floor(t),a=i-n,l=e-s,c=t-r;a=a*a*(3-2*a),l=l*l*(3-2*l),c=c*c*(3-2*c);let o=(h,g,u)=>h+(g-h)*u;return o(o(o(Oi(n,s,r),Oi(n+1,s,r),a),o(Oi(n,s+1,r),Oi(n+1,s+1,r),a),l),o(o(Oi(n,s,r+1),Oi(n+1,s,r+1),a),o(Oi(n,s+1,r+1),Oi(n+1,s+1,r+1),a),l),c)}var Lo=(i,e,t)=>.6*yi(i,e,t)+.4*yi(i*2.3+7.1,e*2.3+3.3,t*2.3+1.7),vn=.8,Do=.29,xc=1.55,Rh=i=>vn*(1+.05*Math.sin(2*i+1.1)+.035*Math.sin(3*i+.4)),Ch=i=>Do*(.66+.34*Math.sin(i-1.9)+.2*Math.sin(2*i+.6)+.14*Math.sin(5*i+2.2)+.08*Math.sin(9*i+.7)),_c=`
  uniform float uZone;
  float zoneAt(vec4 clip){
    vec2 uv = clip.xy/max(clip.w, 1e-4)*0.5 + 0.5;
    float tear = 0.11*(vnoise2(vec2(uv.y*6.0, uTime*0.5)) - 0.5) + 0.06*(uv.y - 0.5);      // the tear's slow shape only: its fast tremble is not followed
    return (uv.x - mix(1.22, -0.22, uWorld.x) - tear)/max(uZone, 0.02);
  }
`,Ph=`
  ${It}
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
  ${It}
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
  ${It}
  ${_c}
  uniform mat3 uRot; uniform vec3 uOrigin; uniform float uScale, uSqueeze, uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec3 vN; varying float vWv;
  void main(){
    float th = atan(position.y, position.x);
    float a = th - uSpin;
    float rr = ${vn.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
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
  ${It}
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
  ${It}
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
  ${It}
  uniform float uSpin; uniform vec4 uAnswer;
  varying vec3 vW; varying vec2 vP; varying float vWv;
  void main(){
    if(uSil > 0.5 || (uClip > 0.5 && vW.y < 0.0)) discard;
    float a = atan(vP.y, vP.x) - uSpin, r = length(vP);
    float rr = ${vn.toFixed(3)}*(1.0 + 0.05*sin(2.0*a + 1.1) + 0.035*sin(3.0*a + 0.4));
    float thick = clamp(0.66 + 0.34*sin(a - 1.9) + 0.2*sin(2.0*a + 0.6), 0.2, 1.2);
    float dr = (r - rr)/(${Do.toFixed(3)}*thick);
    float low = smoothstep(0.1, -0.85, vP.y/max(r, 1e-3));
    float body = exp(-dr*dr*1.3)*(dr < 0.0 ? exp(-dr*dr*1.6) : 1.0), heart = exp(-dr*dr*mix(14.0, 11.0, low));      // it does not fill the hole
    float mx = max(max(uPalA.r, uPalA.g), max(uPalA.b, 1e-3));
    vec3 D = pow(uPalA/mx, vec3(1.3));
    float kP = dot(uCoreCol, vec3(0.3333)), kM = clamp(dot(uCoreColM, vec3(0.3333))/1.25, 0.25, 1.6)*(1.0 + 0.5*uWorld2.y);
    vec3 cold = D*kP*(0.2*body + 0.1*heart);
    vec3 hot = (vec3(1.0, 0.16, 0.012)*(1.5 + 0.5*low)*body + mix(vec3(1.0, 0.3, 0.035), vec3(1.0, 0.93, 0.82), 0.4)*(3.0 + 1.2*low)*heart)*kM;
    vec3 col = mix(cold, hot*(1.0 + 1.1*uAnswer.x), vWv)*(1.0 - 0.6*smoothstep(0.0, 0.6, uWorld2.x));
    gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b))*2.0, 0.0, 1.0));
  }`,rv=i=>i>=1e5?34e3:i>=5e4?22e3:Math.min(i,14e3);function Ih(i,e,t=7){let n=Ah(t),s=new en;s.name="core";let r=rv(e),a=Ah(t*977+131),l=new Float32Array(r*4),c=new Float32Array(r*4),o=new Float32Array(r*4),h=new Float32Array(r*4),g=new Float32Array(r*4),u=new Float32Array(r*4),d=Math.PI*2,x=vn*.35;for(let I=0;I<r;I++){let q=n(),G=q<.58?0:q<.93?1:2,ne=n(),J=ne<.62?.0095+n()*.005:ne<.955?.0145+n()*.0075:.03+n()*.012,Q=0,N=0,X=0,j=0,ie=0,xe=1,W=1,le=0,ge=0,pe=1;if(G===0)for(let ye=0;ye<30;ye++){let Pe=n()*d,ve=n()*d,Ne=Math.max(Ch(Pe),Do*.5),Ce=Math.pow(n(),.42);n()<.15&&(Ce=1+Math.min(-Math.log(1-n()*.999)*.3,1.5)),le=Ne*Ce;let De=Rh(Pe),Oe=Math.cos(ve),Ve=Math.sin(ve);Q=Math.cos(Pe)*(De+le*Oe),N=Math.sin(Pe)*(De+le*Oe),X=le*Ve*.9,j=Math.cos(Pe)*Oe,ie=Math.sin(Pe)*Oe,xe=Ve,W=Math.min(Ce,1);let et=Lo(Q*3.3+11,N*3.3+5,X*3.3+2),$e=yi(Q*9+2,N*9+7,X*9+4);if(et>.43&&$e>.25+.3*(Ce>.8?1:0)||Ce<.35)break}else if(G===1){for(let ye=0;ye<60;ye++){ge=Math.pow(n(),1.55);let Pe=.8+.25*ge,ve=-.08+.1*Math.sin(ge*3.1+.6);Q=ve+(n()*2-1)*Pe,N=x+ge*(xc+vn-x);let Ne=Q*3.4+N*1.1+.8;X=.2*Math.sin(Ne)+(n()-.5)*.1*(1+ge);let Ce=-.2*3.4*Math.cos(Ne),De=1/Math.hypot(Ce,.15,1);j=Ce*De,ie=.15*De,xe=De;let Oe=Math.abs(Q-ve)/Pe,Ve=Lo(Q*2.2+3,N*1.6+9,.5)-.3*Oe*Oe*Oe,et=Q+.05*Math.sin(N*2.1+Q*3),$e=.6*yi(et*5.5+1,.3,4.2)+.4*yi(et*15+8,.7,1.1),je=ge<.22?Ve>.33:$e>.4+.32*(ge-.22)/.78+.15*Oe,Ke=ge>.3&&n()<.05;if((je||Ke)&&(Math.hypot(Q,N)>vn-.05||ye>50))break}ge>.6&&(J*=.85),W=.95,le=0}else{let ye=n()*d,Pe=n()*d;le=Math.max(Ch(ye),.1)*(1.25+2*n()*n());let Ne=Rh(ye),Ce=Math.cos(Pe)*.5+.45,De=Math.sqrt(Math.max(1-Ce*Ce,0))*(n()<.5?-1:1);Q=Math.cos(ye)*(Ne+le*Ce),N=Math.sin(ye)*(Ne+le*Ce),X=le*De*.9,j=Math.cos(ye)*Ce,ie=Math.sin(ye)*Ce,xe=De,W=1,J*=.85}l[I*4]=Q,l[I*4+1]=N,l[I*4+2]=X,l[I*4+3]=J;let se=(ne>=.955&&ne<.985?.016+(J-.03)*.4:J)*(G===0?.9:.86);if(G===1){let ye=0;for(let Pe=0;Pe<80;Pe++){let ve=a()*2-1;ye=Math.pow(a(),1.25),Q=ve*(.98-.12*ye)-.03;let Ne=Math.sqrt(Math.max(vn*vn-Q*Q*.62,.04))-.2+.22*(yi(Q*2.4+5,.4,2.2)-.5);N=Ne+ye*(vn+xc-Ne);let Ce=Q*3.1+N*.9+.8;X=.17*Math.sin(Ce)+.08*Math.sin(Q*7.3+1.2)+(a()-.5)*.08*(1+ye);let De=Lo(Q*1.15+3,N*.95+9,.5),Oe=yi(Q*6+2,N*6+4,1.5),Ve=!1;for(let[ct,ft,pt,B]of[[-.42,.16,.12,.2],[.2,-.1,.3,.16],[.62,.12,.05,.12]]){let Lt=ct+ft*ye+.05*Math.sin(ye*7+ct*9);ye>pt&&Math.abs(Q-Lt)<B*(ye-pt)*(.7+.6*Oe)&&(Ve=!0)}let et=Math.abs(ve),$e=Math.pow(1-ye,1.9)*(1-.6*et*et*et*et),je=!Ve&&De>.2+.5*ye*ye&&a()<.04+.96*$e,Ke=a()<.035*(1-.5*ye);if((je||Ke)&&(Math.hypot(Q,N)>vn-.02||Pe>70))break}pe=ye,ye>.6&&(se*=.9)}else pe=W;c[I*4]=Q,c[I*4+1]=N,c[I*4+2]=X,c[I*4+3]=se,o[I*4]=j,o[I*4+1]=ie,o[I*4+2]=xe,o[I*4+3]=pe,h[I*4]=n(),h[I*4+1]=n(),h[I*4+2]=n(),h[I*4+3]=n(),g[I*4]=Math.min(Math.max(.5+(.7*yi(Q*.95+4,N*.95+8,X*.95+1)+.3*yi(Q*2.3+1,N*2.3+6,X*2.3+3)-.5)*2.3+(n()-.5)*.05,0),1),g[I*4+1]=n(),g[I*4+2]=G,g[I*4+3]=n(),u[I*4]=le,u[I*4+1]=ge,u[I*4+2]=Lo(Q*1.1+20,N*1.1+3,X*1.1+6)+(n()-.5)*.1,u[I*4+3]=n()}let _=new wn;_.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),_.setIndex([0,1,2,2,1,3]),_.setAttribute("aP",new Ft(c,4)),_.setAttribute("aT",new Ft(o,4)),_.setAttribute("aR",new Ft(h,4)),_.setAttribute("aC",new Ft(g,4)),_.setAttribute("aH",new Ft(l,4)),_.setAttribute("aE",new Ft(u,4)),_.instanceCount=r;let p={...i,uRot:{value:new it},uOrigin:{value:Io.clone()},uSpin:{value:0},uAnswer:{value:new Je(0,0,9,0)},uZone:{value:.26},uImp:{value:[0,1,2,3,4,5].map(()=>new Je(0,3.6,0,0))},uImpV:{value:[0,1,2,3,4,5].map(()=>new k)},uImpT:{value:[0,1,2,3,4,5].map(()=>new We(-1,0))},uViewDir:{value:new k(0,0,-1)},uSizeK:{value:1},uScale:{value:1},uSqueeze:{value:0},uOpen:{value:0},tEnv:{value:null}},m=new gt({uniforms:p,side:Ht,vertexShader:Ph,fragmentShader:ev,alphaToCoverage:!0}),M=new gt({uniforms:p,vertexShader:tv,fragmentShader:nv}),T=new yt(_,m);T.frustumCulled=!1;let R=new ar(vn,1,10,120);{let I=R.attributes.position,q=R.attributes.normal;for(let G=0;G<I.count;G++)I.setXYZ(G,I.getX(G)-q.getX(G),I.getY(G)-q.getY(G),I.getZ(G)-q.getZ(G))}let A=new yt(R,M);A.frustumCulled=!1;let w=new gt({uniforms:p,vertexShader:iv,fragmentShader:sv,transparent:!0,depthWrite:!1,blending:Ni,blendEquation:vi,blendSrc:Hn,blendDst:Hn,side:Ht}),f=new rr(.3,1.45,96,6),E=new yt(f,w);E.frustumCulled=!1,E.renderOrder=2,s.add(T,A,E);let F=new ht,S=new $n,O={cold:new k(.3,.5,1),coldK:1,hot:new k(1,.5,.2),hotK:1,pos:Io.clone(),radius:vn},$=()=>{let I=p.uPalA.value,q=Math.max(I.x,I.y,I.z,.001),G=p.uCoreCol.value,ne=p.uCoreColM.value,J=p.uHotColM.value;O.cold.set(Math.pow(I.x/q,1.3),Math.pow(I.y/q,1.3),Math.pow(I.z/q,1.3)),O.coldK=(G.x+G.y+G.z)/3,O.hot.set(1+.16*(J.x-1),.36+.16*(J.y-.36),.05+.16*(J.z-.05)),O.hot.set(O.hot.x*.7+.3,O.hot.y*.7+.28,O.hot.z*.7+.25),O.hotK=Math.min(Math.max((ne.x+ne.y+ne.z)/3/1.25,.25),1.6)*(1+.5*p.uWorld2.value.y),O.pos.copy(p.uOrigin.value),O.radius=vn*p.uScale.value};return{group:s,shards:T,body:A,glow:E,uniforms:p,maxCount:r,light:O,ring:{radius:vn,tube:Do,curtain:xc},setCount(I){_.instanceCount=Math.max(Math.min(1e3,r),Math.min(r,Math.floor(I)))},getCount(){return _.instanceCount},setZone(I){p.uZone.value=I},setTouch(I,q,G=1){p.uImpT.value[I].set(q,G)},pose(I,q){p.uSpin.value=q;{let G=0,ne=0,J=9,Q=p.uOrigin.value.x;for(let N=0;N<6;N++){let X=p.uImpT.value[N].x,j=p.uImpT.value[N].y;if(!(X<0||X>3||j<=0))if(p.uImp.value[N].x<Q){let ie=Math.min(Math.max((X-.1)/.28,0),1),xe=ie*ie*(3-2*ie)*Math.exp(-Math.max(X-.38,0)*2.6);G=Math.max(G,xe*j)}else X<J&&X<1.2&&(J=X,ne=j)}p.uAnswer.value.set(Math.min(G,1),Math.min(ne,1),J,0)}S.set(-.1+.04*Math.sin(I*.21),.3*Math.sin(I*.13+.6),.03*Math.sin(I*.17+1)),F.makeRotationFromEuler(S),p.uRot.value.setFromMatrix4(F),$()},exportState(I,q){let ne=Math.ceil(r/256),J=new Float32Array(r);for(let ge=0;ge<r;ge++)J[ge]=ge;let Q=new kt(256,ne,{type:gn,format:Qt,depthBuffer:!1,minFilter:St,magFilter:St}),N=new wn;N.setAttribute("position",new _t(new Float32Array(3),3));for(let ge of["aP","aT","aR","aC","aH","aE"])N.setAttribute(ge,_.getAttribute(ge));N.setAttribute("aI",new Ft(J,1)),N.instanceCount=r;let X={...p,uExpCorner:{value:new We},uExpSel:{value:0},uExpDim:{value:new We(256,ne)}},j=new gt({uniforms:X,vertexShader:Qg,fragmentShader:"varying vec4 vOut; void main(){ gl_FragColor = vOut; }",blending:gi,depthTest:!1,depthWrite:!1}),ie=new Ki(N,j);ie.frustumCulled=!1;let xe=new qi;xe.add(ie);let W=I.getRenderTarget(),le=[];for(let[ge,pe,se]of[[0,0,0],[1,1,0],[2,0,1],[3,0,0],[4,0,0],[5,0,0]]){X.uExpSel.value=ge,X.uExpCorner.value.set(pe,se),I.setRenderTarget(Q),I.setClearColor(0,0),I.clear(),I.render(xe,q);let ye=new Float32Array(256*ne*4);I.readRenderTargetPixels(Q,0,0,256,ne,ye),le.push(ye)}return I.setRenderTarget(W),Q.dispose(),N.dispose(),j.dispose(),{count:r,width:256,height:ne,passes:le,rot:p.uRot.value.elements.slice(),origin:p.uOrigin.value.toArray(),scale:p.uScale.value,spin:p.uSpin.value,time:p.uTime.value,zone:p.uZone.value,seam:p.uWorld.value.x}},dispose(){_.dispose(),R.dispose(),f.dispose(),m.dispose(),M.dispose(),w.dispose()}}}function Lh(i,e,t){let n=new kt(e,t,{type:jt,format:Qt,depthBuffer:!0,stencilBuffer:!1,minFilter:Pt,magFilter:Pt,generateMipmaps:!1});n.texture.colorSpace=qt;let s=new Xt,r={...i,uRefl:{value:n.texture},uReflVP:{value:new ht},uWaves:{value:1},uSqueeze:{value:.5}},a=new pi(280,170,1,1);a.rotateX(-Math.PI/2),a.translate(22,0,-5);let l=new gt({uniforms:r,side:Ht,vertexShader:`
      varying vec3 vW;
      void main(){ vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,fragmentShader:`
      ${It}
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
      }`}),c=new yt(a,l);c.name="water",c.frustumCulled=!1,c.renderOrder=5;let o=new k;return{mesh:c,target:n,uniforms:r,setSize(h,g){n.setSize(Math.max(2,Math.floor(h)),Math.max(2,Math.floor(g)))},render(h,g,u,d){s.fov=Math.min(u.fov*2.3,96),s.aspect=u.aspect,s.near=u.near,s.far=u.far,s.updateProjectionMatrix(),s.position.set(u.position.x,-u.position.y,u.position.z),o.set(d.x,-d.y,d.z),s.up.set(0,1,0),s.lookAt(o),s.updateMatrixWorld(!0),r.uReflVP.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse);let x=i.uCamPos.value,_=x.y;c.visible=!1,i.uClip.value=1,x.y=-_;{let w=i.uCorePos.value,f=s.projectionMatrix.elements,E=u.projectionMatrix.elements;o.copy(w).project(s);let F=o.x,S=o.y;o.set(w.x,w.y+1.5,w.z).project(s),i.uReflCore.value.set(F*.5+.5,S*.5+.5,f[0]/E[0],Math.abs(o.y-S)*.5),o.copy(w).project(u),i.uCoreScr.value.set(o.x*.5+.5,o.y*.5+.5)}let p=i.uWorld.value.x,m=i.uRes.value.x,M=i.uRes.value.y,T=u.projectionMatrix.elements,A=((1.22-1.44*p)*2-1+T[8])/T[0]*s.projectionMatrix.elements[0];i.uWorld.value.x=(1.22-(A*.5+.5))/1.44,i.uRes.value.set(n.width,n.height),h.setRenderTarget(n),h.clear(),h.render(g,s),i.uWorld.value.x=p,i.uRes.value.set(m,M),x.y=_,i.uClip.value=0,c.visible=!0},dispose(){n.dispose(),a.dispose(),l.dispose()}}}function Dh(i,e){let t=99173,n=()=>(t=t*1664525+1013904223>>>0,t/4294967296),s=new Float32Array(e*4);for(let o=0;o<e;o++)s[o*4]=n(),s[o*4+1]=n(),s[o*4+2]=n(),s[o*4+3]=n();let r=new wn;r.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),3)),r.setIndex([0,1,2,2,1,3]),r.setAttribute("aR",new Ft(s,4)),r.instanceCount=e;let a={...i,uFocus:{value:13},uAperture:{value:60},uViewH:{value:900},uTanHalf:{value:.2867},uBox0:{value:new k(-8,.1,-7)},uBox1:{value:new k(18,9,20)}},l=new gt({uniforms:a,transparent:!0,depthWrite:!1,depthTest:!0,blending:mn,vertexShader:`
      ${It}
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
      }`}),c=new yt(r,l);return c.frustumCulled=!1,c.renderOrder=10,c.name="dust",{mesh:c,uniforms:a,dispose(){r.dispose(),l.dispose()}}}var av="varying vec2 vUv; void main(){ vUv = position.xy*0.5+0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }";function yc(i,e,t,n=!1,s=0){let r=new kt(Math.max(2,i|0),Math.max(2,e|0),{type:t,format:Qt,depthBuffer:n,stencilBuffer:!1,samples:s,minFilter:Pt,magFilter:Pt,generateMipmaps:!1});return r.texture.colorSpace=qt,r}function Nh(i,e,t){let n=new Bt;n.setAttribute("position",new _t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let s=new yt(n,null);s.frustumCulled=!1;let r=new mi,a=jt,l=t.bloomLevels||5,c=2,o=2,h=yc(2,2,a,!0,t.samples||0);h.depthTexture=new kn(2,2,En),h.depthTexture.minFilter=h.depthTexture.magFilter=St;let g=yc(2,2,dn),u=[];for(let f=0;f<l;f++)u.push(yc(2,2,a));let d=(f,E,F={})=>new gt({vertexShader:av,fragmentShader:f,uniforms:E,depthTest:!1,depthWrite:!1,...F}),x=d(`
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
    }`,{tScene:{value:h.texture},uTexel:{value:new We},uThresh:{value:1.7}}),_=d(`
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
    }`,{tSrc:{value:null},uTexel:{value:new We}}),p=d(`
    varying vec2 vUv; uniform sampler2D tSrc; uniform vec2 uTexel; uniform float uGain;
    void main(){
      vec2 t = uTexel;
      vec3 o = texture2D(tSrc, vUv).rgb*4.0;
      o += (texture2D(tSrc, vUv+vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv-vec2(t.x,0.0)).rgb + texture2D(tSrc, vUv+vec2(0.0,t.y)).rgb + texture2D(tSrc, vUv-vec2(0.0,t.y)).rgb)*2.0;
      o += texture2D(tSrc, vUv+t).rgb + texture2D(tSrc, vUv-t).rgb + texture2D(tSrc, vUv+vec2(t.x,-t.y)).rgb + texture2D(tSrc, vUv+vec2(-t.x,t.y)).rgb;
      gl_FragColor = vec4(o/16.0*uGain, 1.0);
    }`,{tSrc:{value:null},uTexel:{value:new We},uGain:{value:1}},{blending:mn,transparent:!0}),m=40,M=new ws(new Uint8Array(m*m*m*4),m,m,m);M.format=Qt,M.minFilter=M.magFilter=Pt,M.unpackAlignment=1,M.needsUpdate=!0;let T=new Promise((f,E)=>{let F=new Image;F.onload=()=>{let S=document.createElement("canvas");S.width=m,S.height=m*m;let O=S.getContext("2d",{willReadFrequently:!0,colorSpace:"srgb"});O.drawImage(F,0,0),M.image.data.set(O.getImageData(0,0,m,m*m).data),M.needsUpdate=!0,f()},F.onerror=()=>E(new Error("agx.webp")),F.src="./agx.webp"}),R=d(`
    ${It}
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
    }`,{tScene:{value:h.texture},tBloom:{value:u[0].texture},tCube:{value:M},uAnswer:{value:new We},uAnswerT:{value:new We(9,9)},uHeat:{value:new Je(.5,.5,0,0)},uBloomAt:{value:new Je(.5,.5,0,0)},uWords:{value:Array.from({length:6},()=>new Je)},uAspect:{value:1.6},tDepth:{value:h.depthTexture},uLensAt:{value:new Je(.5,.5,.3,12.9)},uTexel:{value:new We(1/2160,1/1350)},...e,uBloom:{value:Number(new URLSearchParams(location.search).get("pbloom")??.06)},uExposure:{value:1}}),A=d(`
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
    }`,{tSrc:{value:g.texture},uTexel:{value:new We},uGrain:{value:.012},uSeed:{value:0},uFxaa:{value:1}}),w=(f,E)=>{s.material=f,i.setRenderTarget(E),i.render(s,r)};return{ready:T,sceneTarget:h,comp:R.uniforms,final:A.uniforms,bright:x.uniforms,get width(){return c},get height(){return o},setSize(f,E){c=f|0,o=E|0,h.setSize(c,o),g.setSize(c,o);let F=c>>1,S=o>>1;for(let O=0;O<l;O++)u[O].setSize(Math.max(2,F),Math.max(2,S)),F>>=1,S>>=1;x.uniforms.uTexel.value.set(1/c,1/o),A.uniforms.uTexel.value.set(1/c,1/o),R.uniforms.uTexel.value.set(1/c,1/o),R.uniforms.uAspect.value=c/o},render(f,E){w(x,u[0]);for(let F=1;F<l;F++)_.uniforms.tSrc.value=u[F-1].texture,_.uniforms.uTexel.value.set(1/u[F-1].width,1/u[F-1].height),w(_,u[F]);for(let F=l-1;F>0;F--)p.uniforms.tSrc.value=u[F].texture,p.uniforms.uTexel.value.set(1/u[F].width,1/u[F].height),p.uniforms.uGain.value=1,w(p,u[F-1]);w(R,g),A.uniforms.uSeed.value=E%1024/1024*7+.37,w(A,null)},dispose(){[h,g,...u].forEach(f=>f.dispose()),n.dispose()}}}var Fh=1,ov=3.6;function Uh(i=.25){let e={t:0,flow:0,rate:Fh,base:Fh,shed:.1,bulge:0,lastFlick:-10,glow:1,imp:[0,1,2,3,4,5].map(()=>({pos:new k(0,3.6,0),vel:new k,t0:-100,amp:0})),impNext:0,impLastT:-10,impLast:new k(99,99,99)};return e.step=t=>{e.t+=t;let n=e.base*(1+.12*Math.sin(e.t*.37));e.rate+=(n-e.rate)*t/(e.rate>n?2.4:1.2),e.flow+=e.rate*t*4.6;let s=Math.min(Math.max((e.rate-e.base-.2)/2,0),1),r=.1+.5*s;e.shed+=(r-e.shed)*t*(r>e.shed?4:.7),e.bulge+=(s-e.bulge)*t*5,e.glow=1+.3*s},e.impStrength=t=>{let n=e.imp[t],s=e.t-n.t0,r=s/(e.heal||1);if(s<0||r>5)return 0;let a=r<2.5?.7*(1-Math.pow(1-r/2.5,2)):.7+.3*((r-2.5)/2.5);return n.amp*Math.min(s/.15,1)*(1-a)},e.pointer=(t,n,s,r=!0,a=1)=>{let l=n.length();if(!r)return!1;if(e.t-e.impLastT>.07&&(t.distanceTo(e.impLast)>.22||e.t-e.impLastT>.3)&&l>.15){let c=e.imp[e.impNext];e.impNext=(e.impNext+1)%e.imp.length,c.pos.copy(t),c.vel.copy(n).multiplyScalar(1/Math.max(l,.001)).multiplyScalar(Math.min(l*.09,.9)),c.t0=e.t,c.amp=Math.min(.35+l*.07,1.25)*(s?1.4:1)*a,e.impLastT=e.t,e.impLast.copy(t)}return l>8.5&&e.t-e.lastFlick>.35?(e.flick(l),!0):!1},e.flick=t=>{e.rate=Math.min(Math.max(e.rate,e.base)+Math.min(Math.max(t*.07,.7),1.7),ov),e.lastFlick=e.t},e}function No(i,e,t,n){i=(i%360+360)%360;let s=(1-Math.abs(2*t-1))*e,r=s*(1-Math.abs(i/60%2-1)),a=t-s/2,l=i<60?s:i<120?r:i<240?0:i<300?r:s,c=i<60?r:i<180?s:i<240?r:0,o=i<120?0:i<180?r:i<300?s:r;return n[0]=Math.pow(l+a,2.2),n[1]=Math.pow(c+a,2.2),n[2]=Math.pow(o+a,2.2),n}var Bo={open:{cold:[[218,.9,.6,200,1,6.5],[208,.85,.63,262,1,6],[222,.6,.5,210,.5,4],[213,.95,.61,38,1,7],[226,.8,.6,200,.92,5.5]],hot:[[20,1,.56,214,1,6],[30,.8,.66,12,1,5],[14,1,.55,40,1,6.6],[16,.9,.42,30,.45,4],[24,1,.57,356,1,6]]},forge:{cold:[[216,.9,.6,205,.95,7],[210,.85,.62,226,.9,7]],hot:[[18,1,.56,210,1,6.4],[32,.75,.68,14,1,4.8],[12,1,.54,34,1,6.6],[16,.9,.42,28,.5,4],[24,1,.57,4,1,6]]},embers:{cold:[[218,.8,.56,205,.85,7],[212,.8,.58,226,.8,7]],hot:[[28,1,.55,8,.86,6.6],[18,1,.5,36,.62,5.2],[33,.95,.59,14,.92,6],[12,.95,.42,30,.45,4.4]]},turn:{cold:[[214,.92,.61,200,1,8],[222,.9,.6,206,1,8]],hot:[[20,1,.56,36,1,8],[13,1,.55,30,1,8]]},night:{cold:[[220,.85,.6,205,1,8],[208,.8,.64,226,1,8],[218,.5,.5,210,.5,4.6],[214,.92,.61,262,.95,7.4],[202,.85,.62,222,1,7.6]],hot:[[24,1,.55,8,.9,8],[16,1,.53,34,.85,8]]},calm:{cold:[[216,.85,.6,205,.78,8],[210,.8,.62,226,.74,8],[220,.6,.5,210,.48,5]],hot:[[22,1,.55,8,.78,8],[15,1,.53,32,.74,8],[20,.95,.43,30,.46,5]]}},P1=Object.keys(Bo),bc="open",Hh=(i,e,t)=>({key:i,soft:e,cross:t,i:0,at:-99,from:null,now:null,name:"open"}),Vh=Hh("cold",!0,1.8),Gh=Hh("hot",!1,.18),Oo=(i,e,t)=>{i.from=i.now?i.now.slice():null,i.i=e,i.at=t},lv={bench:"embers",road:"embers",tide:"night",notes:"night",rest:"calm",contact:"calm",torqwars:"forge",top:"open"},Wh=i=>{bc=Bo[i]?i:lv[i]||"open"},Oh=()=>({a:[0,0,0],b:[0,0,0],c:[0,0,0],hot:[0,0,0],k:1,h:0,s:1,state:0,lift:0}),Mc={p:Oh(),m:Oh()},Bh=(i,e,t)=>{let n=e-i;return n>180&&(n-=360),n<-180&&(n+=360),i+n*t};function zh(i,e,t,n){e<i.at-1&&(i.at=e,i.from=null,i.now=null),i.name!==bc&&e-i.at>(i.soft?.5:.52)&&(i.soft||wr(e))&&(i.name=bc,Oo(i,0,e));let s=Bo[i.name][i.key];i.at<-50&&Oo(i,0,e),e-i.at>s[i.i%s.length][5]&&(i.soft||wr(e))&&Oo(i,(i.i+1)%s.length,e);let r=s[i.i%s.length],a=Math.min((e-i.at)/i.cross,1),l=i.from?i.soft?a*a*(3-2*a):1-Math.pow(1-a,3):1,c=i.from||r,o=[Bh(c[0],r[0],l),c[1]+(r[1]-c[1])*l,c[2]+(r[2]-c[2])*l,Bh(c[3],r[3],l),c[4]+(r[4]-c[4])*l];i.now=o;let h=o[0]+(i.soft?n*14:-n*8);return No(h,o[1],o[2],t.a),No(o[3],i.soft?.92:1,i.soft?.56:.54,t.b),No(h,i.soft?o[1]*.92:o[1]*.35,i.soft?Math.min(o[2]+.12,.76):Math.min(o[2]+.2,.94),t.c),No(i.soft?24:o[0],i.soft?.9:1,i.soft?.6:.58,t.hot),t.k=o[4],t.h=h,t.s=o[1],t.state=i.i,t.lift=0,t}var kh=.52,Fo=-9;function wr(i,e){return i<Fo&&(Fo=i-kh),!e&&i-Fo<kh?!1:(Fo=i,!0)}function Xh(i,e=0){return zh(Vh,i,Mc.p,e),zh(Gh,i,Mc.m,e),Mc}var Sc=-9;function qh(i,e){if(e-Sc<.7&&e>=Sc)return;Sc=e;let t=i==="metal"?Gh:Vh;e-t.at<1.2||!t.soft&&!wr(e)||Oo(t,(t.i+1)%Bo[t.name][t.key].length,e)}var wc=-1,ni=i=>`rgb(${Math.round(Math.pow(Math.min(Math.max(i[0],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[1],0),1),1/2.2)*255)} ${Math.round(Math.pow(Math.min(Math.max(i[2],0),1),1/2.2)*255)})`,Uo=(i,e,t)=>[i[0]+(e[0]-i[0])*t,i[1]+(e[1]-i[1])*t,i[2]+(e[2]-i[2])*t];function Yh(i,e,t){if(t-wc<.15&&t>=wc)return null;wc=t;let n=document.documentElement.style,s={p1:ni(i.p.a),p2:ni(i.p.b),p3:ni(i.p.c),m1:ni(i.m.a),m2:ni(i.m.b),m3:ni(i.m.c),c1:ni(Uo(i.p.a,i.m.a,e)),c2:ni(Uo(i.p.b,i.m.b,e)),c3:ni(Uo(i.p.c,i.m.c,e)),hot:ni(Uo(i.p.hot,i.m.hot,e))};for(let r in s)n.setProperty("--"+r,s[r]);return n.setProperty("--w",e.toFixed(3)),s}var zo="bg.music";var ko=["piano","metal"],Mi=(i,e=0,t=1)=>Math.min(t,Math.max(e,+i||0));function Zh(i={}){let e={piano:i.piano||"",metal:i.metal||""},t=i.target??-20,n=i.map||null,s={piano:i.lufs?.piano??n?.piano.lufs??-20,metal:i.lufs?.metal??n?.metal.lufs??-10},r=i.metalTrim??-1.5,a=i.offset||0,l=i.veil??!!n,c=i.follow??.7,o=i.storage===null?null:i.storage||Oe(),h=new Set,g={piano:!1,metal:!1},u={state:"checking",world:Mi(i.world??0),off:!1,auto:!1},d=Mi(i.volume??.3,0,.3),x=!1,_=0,p=!1,m=!1,M=!1,T=!1,R={},A,w,f,E,F,S={},O=0,$=0,I=null,q=0,G=u.world,ne=!1,J=0,Q=0,N=0,X=!1,j=0,ie="piano",xe=Ve();u.off=!!xe?.off,xe&&Date.now()-xe.at<6*36e5&&Number.isFinite(xe.t)&&(I=xe.t);let W=n?n.p.length-1:0,le=n?n.metal.end-n.metal.start:0,ge=n?n.piano.end-n.piano.start:0;function pe(D){if(!n)return D-a;let L=(D-n.metal.start)/n.beat,te=Math.floor(L/W),Y=L-te*W,fe=Math.min(W-1,Math.floor(Y));return n.p[fe]+(n.p[fe+1]-n.p[fe])*(Y-fe)+te*ge}function se(D){if(!n)return D+a;let L=Math.floor((D-n.p[0])/ge),te=D-L*ge,Y=0,fe=W;for(;fe-Y>1;){let re=Y+fe>>1;n.p[re]<=te?Y=re:fe=re}return n.metal.start+(Y+(te-n.p[Y])/(n.p[Y+1]-n.p[Y]))*n.beat+L*le}function ye(D){if(!n)return 1;let L=(D-n.metal.start)/n.beat,te=(Math.floor(L)%W+W)%W;return(n.p[te+1]-n.p[te])/n.beat}let Pe=()=>{let D=De();h.forEach(L=>{try{L(D)}catch{}})},ve=D=>{u.state!==D&&(u.state=D,navigator.mediaSession&&(navigator.mediaSession.playbackState=D==="on"?"playing":D==="paused"?"paused":"none"),Pe())},Ne=D=>S[D].els[S[D].act].currentTime;function Ce(){return p?S.metal&&(ie==="metal"||!S.piano)?Ne("metal"):se(Ne("piano")):I??(n?n.metal.start:0)}function De(){let D=Ce(),L=n?((D-n.metal.start)/n.beat%W+W)%W:0;return{state:u.state,off:u.off,auto:u.auto,world:u.world,time:D,bar:n?Math.floor(L/12)+1:0,lead:q,has:{...g}}}function Oe(){try{let D=window.localStorage;return D.getItem(zo),D}catch{return null}}function Ve(){try{return JSON.parse(o.getItem(zo))}catch{return null}}function et(D){N=performance.now();let L=u.off;u.off=D??Ve()?.off??u.off;try{o.setItem(zo,JSON.stringify({off:u.off,t:+Ce().toFixed(2),at:Date.now()}))}catch{}u.off!==L&&Pe()}let $e=(async()=>{let D=ko.filter(L=>e[L]);return await Promise.all(D.map(async L=>{if(i.probe===!1){g[L]=!0;return}try{let te=await fetch(e[L],{method:"HEAD"});g[L]=te.ok||te.status===405}catch{g[L]=!1}})),ve(g.piano||g.metal?"off":"none"),u.state!=="none"})(),je=()=>ko.filter(D=>S[D]),Ke=()=>!!(S.piano&&S.metal),ct=D=>({piano:Ke()?Math.cos(D*Math.PI/2):1,metal:Ke()?Math.sin(D*Math.PI/2):1}),ft=D=>!l||!Ke()||D>=.97?2e4:200*100**D;function pt(){A||(A=new(window.AudioContext||window.webkitAudioContext))}function B(){pt();try{navigator.audioSession&&(navigator.audioSession.type="ambient")}catch{}w=A.createGain(),w.gain.value=0,f=A.createGain();let D=A.createWaveShaper(),L=4097,te=.45,Y=.7,fe=new Float32Array(L);for(let Fe=0;Fe<L;Fe++){let Ie=Fe/(L-1)*2-1,Le=Math.abs(Ie);fe[Fe]=Math.sign(Ie)*(Le<=te?Le:te+(Y-te)*Math.tanh((Le-te)/(Y-te)))}D.curve=fe,D.oversample="4x",f.connect(D).connect(w),(i._tap&&i._tap(w,A)||w).connect(A.destination);let ae=u.world>.5&&g.metal||!g.piano?"metal":"piano";for(let Fe of ko){if(!g[Fe])continue;let Ie={name:Fe,els:[],eg:[],act:0,armed:0,start:n?n[Fe].start:0,end:n?n[Fe].end:0,pads:!!(n&&n.post>0)};Ie.trim=A.createGain(),Ie.base=Math.min(4,10**((t-s[Fe]+(Fe==="metal"?r:0))/20)),Ie.trim.gain.value=Ie.base,Ie.wg=A.createGain();for(let Le=0;Le<(Ie.pads?2:1);Le++){let Be=new Audio;new URL(e[Fe],location.href).origin!==location.origin&&(Be.crossOrigin="anonymous"),Be.preload=Le?"none":"auto",Fe===ae&&(Be.src=e[Fe]);let ut=A.createGain();ut.gain.value=Le?0:1,A.createMediaElementSource(Be).connect(ut).connect(Ie.trim),Be.addEventListener("error",()=>{S[Fe]!==Ie&&R[Fe]!==Ie||(Ie===S[Fe]&&Be===Ie.els[Ie.act]&&(Ie.tries=(Ie.tries||0)+1)<=3?setTimeout(()=>ce(Ie,Be),700*Ie.tries):mt(Fe))}),Be.addEventListener("ended",()=>Ct(Ie,Be)),Ie.els.push(Be),Ie.eg.push(ut)}if(Fe==="metal"?(E=A.createBiquadFilter(),E.type="lowpass",E.Q.value=.5,Ie.trim.connect(E).connect(Ie.wg)):Ie.trim.connect(Ie.wg),Ie.wg.connect(f),Fe!==ae){Ie.wg.gain.value=0,R[Fe]=Ie;continue}F=A.createAnalyser(),F.fftSize=2048,Ie.trim.connect(F),S[Fe]=Ie}let Te=ct(u.world);for(let Fe of je())S[Fe].wg.gain.value=Te[Fe];E&&(E.frequency.value=ft(u.world));let Xe=navigator.mediaSession;if(Xe)try{Xe.setActionHandler("play",()=>K()),Xe.setActionHandler("pause",()=>me()),Lt()}catch{}}function Lt(){let D=navigator.mediaSession,L=i.meta?.[u.world>=.5?"metal":"piano"];D&&window.MediaMetadata&&(D.metadata=new MediaMetadata({title:L?.title||document.title,artist:L?.artist||""}))}function bt(){for(let D of ko){let L=R[D];if(!L||L.els[0].src)continue;let te=L.els[0];te.addEventListener("canplay",()=>{if(R[D]!==L)return;if(delete R[D],p){let fe=D==="metal"?Ce():pe(Ce());fe>=0&&(te.currentTime=fe)}if(S[D]=L,u.state==="on"){te.play().catch(()=>{});let fe=L.els[1];L.pads&&fe.play().then(()=>{L.els[L.act]!==fe&&!L.armed&&fe.pause()},()=>{})}let Y=ct(u.world);for(let fe of je())S[fe].wg.gain.setTargetAtTime(Y[fe],A.currentTime,.4);E&&E.frequency.setTargetAtTime(ft(u.world),A.currentTime,.4),Pe()},{once:!0});for(let Y of L.els)Y.src=e[D];te.load()}}function mt(D){if(g[D]=!1,delete R[D],S[D])for(let te of S[D].els)try{te.pause()}catch{}if(delete S[D],!S.piano&&!S.metal){O++,clearInterval($),A&&A.suspend(),ve("none");return}let L=ct(u.world);for(let te of je())S[te].wg.gain.setTargetAtTime(L[te],A.currentTime,.05);E&&E.frequency.setTargetAtTime(ft(u.world),A.currentTime,.05),Pe()}function ce(D,L){if(S[D.name]!==D)return;let te=L.currentTime||D.at||0,Y=u.state;D.at=te,Y==="on"&&me("line"),L.load(),te&&(L.currentTime=te),(Y==="on"||x)&&K("auto")}function Ct(D,L){if(!(u.state!=="on"||L!==D.els[D.act])){if(X){L.currentTime=0,L.play().catch(()=>{});return}if(D.pads){L.currentTime=D.start,L.play().catch(()=>{});return}if(!(D.name!==ie&&Ke()))for(let te of je()){let Y=S[te].els[0];Y.currentTime=te==="metal"&&S.piano?Math.max(0,a):0,Y.play().catch(()=>{})}}}function Ye(D,L,te){let Y=new Float32Array(F.fftSize),fe=performance.now(),re=()=>{if(D!==O||performance.now()-fe>4e3)return;F.getFloatTimeDomainData(Y);let ae=0;for(;ae<Y.length&&Math.abs(Y[ae])<1e-5;)ae++;if(ae===Y.length){requestAnimationFrame(re);return}let Te=(L.currentTime-te)/(L.playbackRate||1)-(Y.length-ae)/A.sampleRate;ae>0&&Te>-.05&&Te<.8&&(q=Math.max(0,Te))};re()}let ze=(D,L)=>{L=Mi(L,.5,2),(L===1?D.playbackRate!==1:Math.abs(D.playbackRate-L)>.0015)&&(D.playbackRate=L)};function P(){if(u.state!=="on")return;let D=performance.now(),L=Math.min(.3,(D-(J||D))/1e3);if(J=D,D-N>2e3&&et(),X)return;if(ne){let Ie=u.world-G,Le=L/2.5;G=Math.abs(Ie)<=Le?u.world:G+Math.sign(Ie)*Le,G===u.world&&(ne=!1)}else j||(G=u.world);let te=Mi((G-.15)/.7),Y=te*te*(3-2*te);Ke()?ie=ie==="piano"?G>.55?"metal":"piano":G<.45?"piano":"metal":ie=S.piano?"piano":"metal";let fe=S[ie],re=Ke()?S[ie==="piano"?"metal":"piano"]:null,ae=fe.els[fe.act];if(A.state!=="running"||ae.paused&&!ae.ended){Q=Q||D,D-Q>700&&(Q=0,me("outside"));return}if(Q=0,ae.paused||ae.seeking)return;let Te=Ce(),Xe=ye(Te),Fe={piano:Y===0?1:Xe**Y,metal:Y===1?1:Xe**(Y-1)};if(ze(ae,Fe[ie]),re){let Ie=re.els[re.act];if(!Ie.seeking&&Ie.readyState>=3){let Le=ie==="metal"?pe(ae.currentTime):se(ae.currentTime),Be=re.end-re.start,ut=Ie.currentTime-Le;Be>0&&(ut-=Math.round(ut/Be)*Be);let Ge=re.wg.gain.value>.06;if(Ie.paused&&Ie.play().catch(()=>{}),Math.abs(ut)>(Ge?.4:.15)){let tt=Ie.currentTime-ut+.03;if(Be>0){for(;tt>=re.end+(n?n.post:0)-.4;)tt-=Be;for(;tt<re.start-(n?n.pre:0);)tt+=Be}tt>=0&&tt<(Ie.duration||1e9)&&(Ie.currentTime=tt),re.armed=0,ze(Ie,Fe[re.name])}else ze(Ie,Fe[re.name]*(1-Mi(ut*1.3,-.12,.12)))}}if(n&&n.d&&S.metal&&c){let Ie=(((Te-n.metal.start)/n.beat/12-.5)%n.bars+n.bars)%n.bars,Le=Math.floor(Ie),Be=Ie-Le,ut=Mi(c*(n.d[Le]*(1-Be)+n.d[(Le+1)%n.bars]*Be),-5,4);S.metal.trim.gain.setTargetAtTime(S.metal.base*10**(ut/20),A.currentTime,.5)}for(let Ie of je())S[Ie].pads&&y(S[Ie])}function y(D){let L=D.els[D.act],te=D.els[1-D.act],Y=D.end-D.start,fe=L.currentTime;if(fe<D.end-1)return;let re=A.currentTime;if(!D.armed){te.playbackRate=L.playbackRate;try{te.currentTime=fe-Y+.02}catch{return}te.play().catch(()=>{}),D.armed=performance.now();return}if(te.seeking||te.paused)return;let ae=te.currentTime-(fe-Y),Te=fe>D.end+n.post-.45;if(ze(te,L.playbackRate*(1-Mi(ae*1.5,-.12,.12))),!(Te||fe>=D.end-.55&&performance.now()-D.armed>350&&Math.abs(ae)<.012))return;let Xe=D.eg[D.act].gain,Fe=D.eg[1-D.act].gain;Xe.setValueAtTime(1,re),Xe.linearRampToValueAtTime(0,re+.04),Fe.setValueAtTime(0,re),Fe.linearRampToValueAtTime(1,re+.04),ze(te,L.playbackRate),D.act=1-D.act,D.armed=0,setTimeout(()=>{D.els[D.act]!==L&&L.pause()},200)}function K(D,L){let te=D==="auto";if(!te)et(!1);else if((Ve()?.off??u.off)||document.visibilityState==="hidden")return!1;if(u.state==="none"||u.state==="checking")return!1;if(u.state==="on")return!0;try{w||B()}catch{return ve("none"),!1}(!te||L)&&(x=!0);let Y=++O,fe=!p;u.auto=te,u.state==="loading"?Pe():ve("loading"),A.resume().catch(()=>{});for(let Le in R)for(let Be of R[Le].els)Be.src||Be.load();w.gain.cancelScheduledValues(A.currentTime),w.gain.setValueAtTime(0,A.currentTime);let re=je();if(fe){let Le=I??(n?n.metal.start:0);n&&!(Le>=n.metal.start&&Le<n.metal.end)&&(Le=n.metal.start);for(let Be of re){let ut=Be==="metal"?Le:pe(Le);if(ut>.01&&Math.abs(S[Be].els[0].currentTime-ut)>.05)try{S[Be].els[0].currentTime=ut}catch{}}}if(fe){for(let Le of re)if(S[Le].pads){let Be=S[Le].els[1];Be.play().then(()=>{(!S[Le]||S[Le].els[S[Le].act]!==Be&&!S[Le].armed)&&Be.pause()},()=>{})}}let ae=re.map(Le=>S[Le].els[S[Le].act]),Te=setTimeout(()=>{if(Y!==O||u.state!=="loading"||A.state!=="running")return;let Le=je().filter(Be=>S[Be].els[S[Be].act].readyState<3);Le.length!==je().length&&(Le.forEach(mt),u.state==="loading"&&Xe())},9e3),Xe=()=>{if(clearTimeout(Te),Y!==O||!je().length)return;let Le=S.piano?.els[0],Be=S.metal?.els[0];if(X=!n&&!!(Le&&Be)&&!(i.sync??Math.abs((Le.duration||0)-(Be.duration||0))<3),X)for(let lt of je())S[lt].els[0].loop=!0;else if(Ke()){let lt=S.metal.els[S.metal.act],vt=se(Ne("piano"));Math.abs(lt.currentTime-vt)>.05&&vt>=0&&(lt.currentTime=vt)}let ut=A.currentTime;w.gain.setValueAtTime(0,ut);let Ge=(_-performance.now())/1e3,tt=Ge>-2&&_?Math.min(1.6,Math.max(.5,Ge)):1.6;w.gain.linearRampToValueAtTime(d*.35,ut+tt*.5),w.gain.linearRampToValueAtTime(d,ut+tt),p=!0,G=u.world,ie=Ke()?G>.5?"metal":"piano":je()[0],J=0,clearInterval($),$=setInterval(P,80),ve("on"),et(),bt()},Fe=ae[0].currentTime,Ie=()=>Promise.all(ae.map(Le=>Le.play().then(()=>!0,Be=>Be&&Be.name==="NotAllowedError"?"no":!1))).then(async Le=>{if(Y!==O)return;let Be=!Le.includes("no");if(Be&&Le.includes(!1)){setTimeout(()=>{Y===O&&u.state==="loading"&&Ie()},250);return}let ut=performance.now();for(;Be&&A.state!=="running";){if(await Promise.race([A.resume().catch(()=>{}),new Promise(Ge=>setTimeout(Ge,120))]),Y!==O)return;!x&&performance.now()-ut>500&&(Be=!1)}if(Y===O){if(!Be){clearTimeout(Te);for(let Ge of ae)Ge.pause();x||A.suspend(),ve("off");return}u.state==="loading"&&Xe()}});return Ie(),Ye(Y,ae[0],Fe),!0}function me(D){if(D||(et(!0),x=!1),u.state!=="on"&&u.state!=="loading")return;let L=++O;clearInterval($),D!=="other"&&et();let te=A.currentTime;w.gain.cancelScheduledValues(te),w.gain.setValueAtTime(w.gain.value,te),w.gain.linearRampToValueAtTime(0,te+.6),ve("paused"),setTimeout(()=>{if(L===O){for(let Y of je()){let fe=S[Y];for(let re of fe.els)re.pause();fe.armed=0,fe.eg.forEach((re,ae)=>{re.gain.cancelScheduledValues(0),re.gain.value=ae===fe.act?1:0})}A.suspend()}},.6*1e3+30)}let ue=()=>u.state==="on"||u.state==="loading"&&!u.auto?(me(),!1):K(),Ee=()=>[f.gain,...je().map(D=>S[D].wg.gain),...E?[E.frequency]:[]];function Ae(){if(clearTimeout(j),j=0,!w)return;let D=A.currentTime;for(let L of Ee())L.cancelScheduledValues(D),L.setValueAtTime(L.value,D);f.gain.setTargetAtTime(1,D,.01)}function he(D){if(u.world=Mi(D),ne=!1,!w)return;Ae();let L=ct(u.world);for(let te of je())S[te].wg.gain.setTargetAtTime(L[te],A.currentTime,.05);E&&E.frequency.setTargetAtTime(ft(u.world),A.currentTime,.05)}function de(D=0){if(u.state!=="on"||!je().length)return-1;if(n){let ae=S.metal?S.metal.els[S.metal.act]:null,Te=Ce()-q,Xe=ae?ae.playbackRate:1/ye(Te),Fe=(Te-n.metal.start)/n.beat;for(let Ie of[1,.5]){let Le=Math.ceil(Fe/Ie-1e-6)*Ie,Be=(Le-Fe)*n.beat/Xe*1e3;if(Be<D&&(Be+=Ie*n.beat/Xe*1e3),Be<=300)return Be}return-1}let L=i.crossings,te=S.piano?.els[0]||S.metal?.els[0];if(!L)return-1;let Y=te.currentTime-q,fe=Y+D/1e3,re=-1;if(Array.isArray(L))re=L.find(ae=>ae>=fe)??-1;else if(L.bpm>0){let ae=60/L.bpm,Te=L.first||0;re=Te+Math.ceil((fe-Te)/ae-1e-6)*ae}return re<0?-1:(re-Y)*1e3}function Re(D){let L=D==="metal"||D===1||D===!0,te=L?1:0;if(!w||u.state!=="on")return he(te),G=te,Lt(),Pe(),L?.08*1e3:0;Ae(),u.world=te,Lt();let Y=A.currentTime,fe=ct(te),re=de(L?.08*1e3:0);(re<0||re>300)&&(re=L?.08*1e3:0);let ae=Y+re/1e3;if(L){let Te=Math.max(Y,ae-.08);f.gain.cancelScheduledValues(Y),f.gain.setValueAtTime(1,Te),f.gain.linearRampToValueAtTime(.03,Te+.02),f.gain.setValueAtTime(.03,ae),f.gain.linearRampToValueAtTime(1,ae+.006);for(let Xe of je()){let Fe=S[Xe].wg.gain;Fe.cancelScheduledValues(Y),Fe.setValueAtTime(Fe.value,Y),Fe.setValueAtTime(fe[Xe],ae)}E&&(E.frequency.cancelScheduledValues(Y),E.frequency.setValueAtTime(E.frequency.value,Y),E.frequency.setValueAtTime(2e4,ae)),ne=!1,j=setTimeout(()=>{j=0,G=1},Math.max(0,re-40))}else{let Xe=Ke()?Math.acos(Mi(S.piano.wg.gain.value))/(Math.PI/2):0;for(let Fe of je()){let Ie=new Float32Array(64),Le=S[Fe].wg.gain;for(let Be=0;Be<64;Be++)Ie[Be]=ct(Xe+(te-Xe)*(Be/63))[Fe];Le.cancelScheduledValues(Y),Le.setValueAtTime(Le.value,Y);try{Le.setValueCurveAtTime(Ie,ae+.001,2.5)}catch{Le.setTargetAtTime(fe[Fe],ae,.6)}}E&&(E.frequency.cancelScheduledValues(Y),E.frequency.setValueAtTime(Math.min(2e4,E.frequency.value),ae),E.frequency.exponentialRampToValueAtTime(ft(0),ae+2.5)),G=Xe,ne=!0}return Pe(),re}let z=()=>$e.then(()=>{u.state!=="on"&&u.state!=="loading"&&K("auto")}),b=()=>!!navigator.userActivation?.hasBeenActive,U=["pointerdown","pointerup","touchend","click","keydown"];function ee(D){D.target?.closest?.("[data-sound]")||D.type==="keydown"&&(D.key==="Escape"||D.metaKey||D.ctrlKey||D.altKey)||D.button>0||D.type==="pointerdown"&&D.pointerType!=="mouse"||D.type!=="click"&&navigator.userActivation&&!b()||u.state==="on"||u.off||u.state==="loading"&&x&&A?.state==="running"||K("auto",!navigator.userActivation||b())}function oe(D){if(!(m||navigator.connection?.saveData)){m=!0;for(let L of U)document.addEventListener(L,ee,{capture:!0,passive:!0});u.off||setTimeout(()=>{if(!u.off)try{pt()}catch{}},i.early===!1?400:0),Promise.resolve(D).then(()=>{T=!0,z()})}}return document.addEventListener("visibilitychange",()=>{document.visibilityState==="hidden"?(u.state==="on"||u.state==="loading")&&(M=!0,me("hidden")):(M||T)&&(M=!1,z())}),window.addEventListener("pagehide",()=>{u.state==="on"&&et()}),window.addEventListener("storage",D=>{if(D.key!==zo)return;let L=!!Ve()?.off;L!==u.off&&(u.off=L,L&&me("other"),Pe())}),{ready:$e,arrive:oe,play:()=>K(),pause:()=>me(),toggle:ue,lands:D=>{_=performance.now()+D},setWorld:he,flip:Re,nextCrossing:de,get:De,subscribe(D){return h.add(D),()=>h.delete(D)},_peek:()=>({volume:w?.gain.value??0,ctx:A?.state,at:Ce(),lead:ie,tw:G,tracks:Object.fromEntries(je().map(D=>[D,{t:Ne(D),rate:S[D].els[S[D].act].playbackRate,act:S[D].act,armed:!!S[D].armed}])),err:Ke()?Ne("piano")-pe(Ne("metal"))-Math.round((Ne("piano")-pe(Ne("metal")))/(ge||1e9))*(ge||0):0})}}var cv=`#bg-sound{position:fixed;right:calc(8px + env(safe-area-inset-right,0px));bottom:calc(8px + env(safe-area-inset-bottom,0px));z-index:2147483000;box-sizing:border-box;width:44px;height:44px;min-width:44px;min-height:44px;margin:0;padding:0;display:grid;place-items:center;border:0;border-radius:50%;background:rgba(6,7,15,.72);color:#eef0ff;cursor:pointer;pointer-events:auto;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
#bg-sound[hidden]{display:none}
#bg-sound svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
#bg-sound .bg-on,#bg-sound[aria-pressed="true"] .bg-off{display:none}
#bg-sound[aria-pressed="true"] .bg-on{display:inline}
#bg-sound:focus-visible{outline:3px solid currentColor;outline-offset:2px}
@media print{#bg-sound{display:none}}
@media (forced-colors:active){#bg-sound{background:Canvas;color:CanvasText;border:1px solid CanvasText}}`,uv='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 9.5h3.5L12.5 5v14l-5-4.5H4z"/><path class="bg-on" d="M16 9a4.2 4.2 0 0 1 0 6M18.6 6.4a8 8 0 0 1 0 11.2"/><path class="bg-off" d="M16 9.5l5 5M21 9.5l-5 5"/></svg>';function Kh(i,e={}){if(!document.getElementById("bg-sound-css")){let r=document.createElement("style");r.id="bg-sound-css",r.textContent=cv,document.head.append(r)}let t=document.createElement("button");t.type="button",t.id="bg-sound",t.className="music-btn",t.dataset.sound="",t.setAttribute("aria-label",e.label||"Sound"),t.innerHTML=uv;let n=r=>{t.hidden=r.state==="none"||r.state==="checking",t.setAttribute("aria-pressed",String(r.state==="on"||r.state==="loading"&&!r.auto)),t.dataset.state=r.state};t.addEventListener("click",()=>i.toggle());let s=i.subscribe(n);return n(i.get()),{el:t,destroy(){s(),t.remove()}}}var Jh={loop:159.99709750566893,beat:.47618183781449086,bars:28,pre:1,post:1.6,metal:{start:1,end:160.99709750566893,lufs:-20.05},piano:{start:1,end:132.1872,lufs:-20.01},p:[1.012,1.558,1.94,2.29,2.628,2.992,3.344,3.691,4.038,4.363,4.723,5.108,5.579,6.064,6.39,6.722,7.072,7.434,7.775,8.137,8.499,8.856,9.199,9.533,9.975,10.406,10.802,11.161,11.529,11.883,12.234,12.729,13.072,13.439,13.756,14.111,14.573,14.989,15.367,15.692,16.075,16.416,16.809,17.199,17.579,18.009,18.438,18.857,19.379,19.776,20.269,20.719,21.101,21.453,21.849,22.205,22.52,22.942,23.478,23.945,24.359,24.75,25.121,25.488,25.841,26.195,26.552,26.902,27.249,27.653,28.059,28.606,28.989,29.503,29.845,30.219,30.596,30.922,31.399,31.842,32.189,32.593,32.936,33.279,33.639,34.23,34.558,34.932,35.276,35.609,36.078,36.455,36.808,37.208,37.626,38.079,38.489,38.973,39.345,39.686,40.055,40.372,40.714,41.085,41.398,41.771,42.128,42.477,42.959,43.415,43.746,44.113,44.511,44.855,45.234,45.603,46.043,46.444,46.856,47.3,47.719,48.107,48.487,48.787,49.126,49.466,49.808,50.159,50.507,50.935,51.413,51.833,52.259,52.615,52.959,53.325,53.705,54.032,54.415,54.735,55.077,55.451,55.836,56.219,56.709,57.149,57.485,57.868,58.227,58.617,58.98,59.437,59.766,60.149,60.492,60.836,61.322,61.659,62.157,62.529,62.895,63.243,63.681,64.05,64.51,64.867,65.249,65.624,66.131,66.67,67.028,67.382,67.736,68.085,68.491,68.833,69.173,69.559,69.969,70.428,70.896,71.184,71.546,71.893,72.254,72.613,72.962,73.362,73.665,74.091,74.477,74.813,75.279,75.769,76.139,76.5,76.835,77.196,77.587,77.933,78.304,78.7,79.095,79.457,79.909,80.391,80.753,81.073,81.466,81.818,82.16,82.522,82.884,83.3,83.686,84.153,84.609,85.037,85.385,85.784,86.139,86.503,86.962,87.346,87.811,88.166,88.547,88.994,89.399,89.83,90.189,90.621,90.939,91.272,91.694,92.104,92.475,92.843,93.182,93.567,94.047,94.526,94.866,95.198,95.548,95.949,96.348,96.735,97.249,97.649,98.004,98.462,98.908,99.432,99.804,100.146,100.511,100.891,101.307,101.728,102.102,102.613,103.036,103.454,103.979,104.499,104.836,105.215,105.591,106.107,106.595,107.076,107.514,107.956,108.289,108.656,109.039,109.46,109.805,110.165,110.512,111,111.494,111.964,112.383,112.788,113.108,113.474,113.819,114.248,114.617,115.018,115.329,115.66,116.035,116.428,116.771,117.154,117.519,117.885,118.369,118.775,119.099,119.47,119.81,120.165,120.539,120.875,121.22,121.649,122.013,122.488,122.849,123.249,123.615,123.983,124.35,124.703,125.163,125.599,125.902,126.298,126.743,127.066,127.546,128.023,128.38,128.805,129.194,129.542,129.933,130.349,130.642,131.056,131.45,131.801,132.187],d:[-4.4,-1.7,.1,-.9,-2,-2,-1.9,1.4,-3.6,-.9,.1,1.1,.4,-1.8,.7,4.4,.2,4.6,-.5,-1.5,-1.2,-1.3,-4.2,-.9,-.2,2.8,.5,-2.8]},Vn={text:"Beethoven, Moonlight Sonata, first movement. Recordings by Paul Pitman (Musopen) and DavidKBD.",href:"https://davidkbd.itch.io/concerto-vol2-classical-music-turned-to-metal-assets-pack",linkText:"DavidKBD"},$h={piano:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: Paul Pitman (Musopen)"},metal:{title:"Moonlight Sonata, first movement",artist:"Beethoven. Recording: DavidKBD"}};function hv(i){let e=Vn.linkText?Vn.text.lastIndexOf(Vn.linkText):-1;if(e>=0&&Vn.href){let t=document.createElement("a");t.href=Vn.href,t.rel="noopener",t.textContent=Vn.linkText,i.replaceChildren(Vn.text.slice(0,e),t,Vn.text.slice(e+Vn.linkText.length))}else i.textContent=Vn.text;i.hidden=!1}function dv(){let i=!!document.querySelector('script[src*="hero.js"]'),e=document.documentElement.classList;return new Promise(t=>{let n=r=>document.readyState==="complete"?setTimeout(t,r):addEventListener("load",()=>setTimeout(t,r),{once:!0});if(!i)return n(400);let s=setInterval(()=>{(document.documentElement.dataset.plates||e.contains("hero-live")||e.contains("hero-still"))&&(clearInterval(s),t())},50);n(3e4)})}function jh(i,e={}){let t=e.base===void 0?"./":e.base,n=window.builderguyMusic||null;try{if(!n){let r=0;try{r=localStorage.getItem("builderguy.world")==="metal"?1:0}catch{}n=Zh({piano:t+"audio/piano.mp4",metal:t+"audio/metal.mp4",map:Jh,meta:$h,world:r,probe:!1}),window.builderguyMusic=n,window.__music=n,r&&n.setWorld(1)}i&&!document.getElementById("bg-sound")&&document.body.append(Kh(n).el);let s=new Set(document.querySelectorAll("[data-music-credit]"));e.credit&&s.add(e.credit),s.forEach(hv),e.follow!==!1&&document.addEventListener("world",r=>{let a=r.detail||{};try{a.moving?n.setWorld(a.w):n.flip(a.world==="metal"?"metal":"piano")}catch{}}),document.addEventListener("room:light",r=>n.lands(r.detail.ms)),n.arrive(dv())}catch{return null}return n}function fv(i,e,t){let n=[],s=Math.PI/180,r=0,a=(o,h,g,u)=>n.push({ang:o,thick:h,k:g,note:r,back:!!u,x:Math.sin(o)*i,z:Math.cos(o)*i,y0:e,y1:t}),l=o=>Math.sin(o*12.9898)*43758.5453%1*.5,c=-74*s;for(let o=0;o<5;o++)a(c,.02-o*.0012,o/30),r++,c+=(8.4-o*.7+l(o)*1.2)*s;for(let o=0;o<3;o++){for(let h=0;h<2;h++)a(c+h*1.1*s,.012-o*8e-4,(5+o*2)/30);r++,c+=(5.6+l(o+9)*.9)*s}c=22*s;for(let o=0;o<3;o++){for(let h=0;h<2;h++)a(c+h*1.05*s,.0105-o*7e-4,(12+o*2)/30);r++,c+=(5.8+l(o+14)*.8)*s}for(let o=0;o<5;o++){for(let h=0;h<3;h++)a(c+h*.85*s,.0075-o*5e-4,(18+o*3)/30);r++,c+=(4.6-o*.15+l(o+21)*.6)*s}for(let o=0;o<6;o++)a((122+o*23+l(o+40)*8)*s,.014-o*.001,.15+o*.12,!0),r++;return n}var pv=`
  ${It}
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
  }`,mv=`
  ${It}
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
  }`;function Qh(i,{R:e=2.3,y0:t=1.45,y1:n=5.9}={}){let s=fv(e,t,n),r=s.length,a=56,l=new wn,c=new Float32Array((a+1)*2*3),o=[];for(let pe=0;pe<=a;pe++)if(c.set([-.5,pe/a,0,.5,pe/a,0],pe*6),pe<a){let se=pe*2;o.push(se,se+1,se+2,se+1,se+3,se+2)}l.setAttribute("position",new _t(c,3)),l.setIndex(o);let h=new Float32Array(r*4),g=new Float32Array(r*4),u=new Float32Array(r*4),d=new Float32Array(r*4);s.forEach((pe,se)=>{h.set([pe.x,pe.z,pe.thick*.5,pe.k>1?1:pe.k],se*4),g.set([pe.y0,pe.y1,se*.618%1*6.283,pe.back?1:0],se*4),u[se*4]=-99,d[se*4]=-99}),l.setAttribute("aBase",new Ft(h,4)),l.setAttribute("aSpan",new Ft(g,4));let x=new Ft(u,4),_=new Ft(d,4);x.setUsage(Qn),_.setUsage(Qn),l.setAttribute("aPl0",x),l.setAttribute("aPl1",_),l.instanceCount=r;let p={...i,uPxM:{value:.001},tEnv:{value:null},uHasEnv:{value:0}},m=new yt(l,new gt({uniforms:p,vertexShader:pv,fragmentShader:mv,transparent:!0,depthWrite:!1,side:Ht,blending:Ni,blendSrc:Hn,blendDst:xi,blendSrcAlpha:Hn,blendDstAlpha:xi}));m.frustumCulled=!1,m.renderOrder=6,m.name="strings";let M=360,T=new Bt,R=new Float32Array(M*3),A=new Float32Array(M*3),w=new Float32Array(M*2);for(let pe=0;pe<M;pe++)w[pe*2]=-99;T.setAttribute("position",new _t(R,3)),T.setAttribute("aVel",new _t(A,3)),T.setAttribute("aT",new _t(w,2));for(let pe of["position","aVel","aT"])T.attributes[pe].setUsage(Qn);let f=new Ki(T,new gt({uniforms:p,transparent:!0,depthWrite:!1,blending:mn,vertexShader:`${It} attribute vec3 aVel; attribute vec2 aT; uniform float uPxM; varying float vK; varying vec3 vWp;
      void main(){ float age = uTime - aT.x, life = aT.y; vK = age < 0.0 || age > life ? 0.0 : 1.0 - age/life;
        vec3 p = position + aVel*age*exp(-age*1.1) + vec3(0.0, -4.5, 0.0)*age*age; if(p.y < 0.02){ p.y = 0.02; vK *= 0.4; } vWp = p;
        gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.0); gl_PointSize = max(0.05*vK/(uPxM*max(gl_Position.w, 0.5)), 1.5)*step(0.001, vK); }`,fragmentShader:`${It} varying float vK; varying vec3 vWp;
      void main(){ if(vK <= 0.0 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; float r = length(gl_PointCoord - 0.5)*2.0; float a = smoothstep(1.0, 0.1, r);
        gl_FragColor = vec4(mix(uHotColM, vec3(1.0, 0.9, 0.7), vK*vK)*a*vK*5.0, 1.0); }`}));f.frustumCulled=!1,f.renderOrder=7;let E=0,F=12,S=new wn;S.setAttribute("position",new _t(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),S.setIndex([0,1,2,0,2,3]);let O=new Float32Array(F*4),$=new Float32Array(F*4);for(let pe=0;pe<F;pe++)$[pe*4]=-99;let I=new Ft(O,4),q=new Ft($,4);I.setUsage(Qn),q.setUsage(Qn),S.setAttribute("aH0",I),S.setAttribute("aH1",q),S.instanceCount=F;let G=new yt(S,new gt({uniforms:p,side:Ht,vertexShader:`${It} attribute vec4 aH0, aH1; varying vec3 vN, vWp; varying float vOn;   // aH0: x, y, z, size   aH1: t0, time to fall, spin
      void main(){ float age = uTime - aH1.x; vOn = step(0.0, age)*step(age, aH1.y);
        float k = age/max(aH1.y, 0.01); vec3 c = aH0.xyz; c.y = mix(aH0.y, 0.0, k*k); c.xz += vec2(sin(age*2.3 + aH1.z), cos(age*1.9 + aH1.z))*0.1*k;
        float a1 = age*5.0 + aH1.z, a2 = age*3.1 + aH1.z*2.0; vec3 q = position*aH0.w*vec3(0.5 + 0.5*position.y, 1.25, 1.0);
        q.yz = mat2(cos(a1), -sin(a1), sin(a1), cos(a1))*q.yz; q.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*q.xz;
        vN = vec3(0.0, sin(a1), cos(a1)); vN.xz = mat2(cos(a2), -sin(a2), sin(a2), cos(a2))*vN.xz;
        vWp = c + q; gl_Position = projectionMatrix*viewMatrix*vec4(vWp, 1.0); if(vOn < 0.5) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`${It} varying vec3 vN, vWp; varying float vOn;
      void main(){ if(vOn < 0.5 || uSil > 0.5 || (uClip > 0.5 && vWp.y < 0.0)) discard; vec3 V = normalize(uCamPos - vWp), N = normalize(vN); float f = abs(dot(N, V));
        vec3 col = irid(f*1.3 + vWp.y*0.2)*(0.5 + 3.0*pow(f, 6.0)) + uCoreCol*0.4/(1.0 + dot(uCorePos - vWp, uCorePos - vWp)*0.2);
        gl_FragColor = vec4(applyFogW(col, vWp, 0.0), 1.0); }`}));G.frustumCulled=!1;let ne=0,J=0,Q=new en;Q.name="strings",Q.add(m,f,G);let N=new k,X=new k,j=new k,ie=s.map(()=>({x0:0,y0:0,x1:0,y1:0,ok:!1})),xe=new Float32Array(64).fill(-9),W=null,le=0;function ge(pe,se,ye,Pe,ve,Ne,Ce){let De=s[pe],Oe=pe*4,Ve=u[Oe]<=d[Oe]?u:d,et=Ve===u?x:_;Ve[Oe]=ve,Ve[Oe+1]=se,Ve[Oe+2]=Math.min(Math.max(ye,.12),.88),Ve[Oe+3]=Pe,et.needsUpdate=!0,le++;let $e=De.y0+(De.y1-De.y0)*ye;if(Ne){let je=Math.round(7+9*se);for(let Ke=0;Ke<je;Ke++){let ct=E++%M,ft=Math.random(),pt=Math.random(),B=Math.random();R.set([De.x,$e+(ft-.5)*.3,De.z],ct*3),A.set([Math.cos(Pe)*(1.5+3.5*pt)*se+(B-.5)*2.2+De.x*.5,.6+3.2*ft,Math.sin(Pe)*(1.5+3.5*pt)*se+(pt-.5)*2.2+De.z*.5],ct*3),w.set([ve+B*.05,.35+.6*pt],ct*2)}T.attributes.position.needsUpdate=T.attributes.aVel.needsUpdate=T.attributes.aT.needsUpdate=!0}else if(ve-xe[De.note]>.25){let je=ne++%F,Ke=Math.random(),ct=De.x*(.62+.3*Ke),ft=De.z*(.62+.3*Ke)+(De.back?0:.5),pt=Math.sqrt(2*$e/3.4);O.set([ct,$e,ft,.035+.025*Ke],je*4),$.set([ve,pt,Ke*6.28,0],je*4),I.needsUpdate=q.needsUpdate=!0,i.uRing.value[J++%i.uRing.value.length].set(ct,ft,ve+pt,.6+.5*se)}xe[De.note]=ve,Ce&&Ce({metal:Ne,x:De.x,y:$e,z:De.z,amp:se,ang:Pe,note:De.note})}return{group:Q,list:s,count:r,get plucks(){return le},project(pe,se){p.uPxM.value=2/Math.max(pe.projectionMatrix.elements[5]*se,1);for(let ye=0;ye<r;ye++){let Pe=s[ye],ve=ie[ye];N.set(Pe.x,Pe.y0,Pe.z).project(pe),X.set(Pe.x,Pe.y1,Pe.z).project(pe),ve.ok=N.z<1&&X.z<1,ve.x0=N.x,ve.y0=N.y,ve.x1=X.x,ve.y1=X.y}j.set(1,0,0).applyQuaternion(pe.quaternion)},stroke(pe,se,ye,Pe,ve,Ne){if(!W||ye-W.t>.25)return W={x:pe,y:se,t:ye},0;let Ce=[];for(let Oe=0;Oe<r;Oe++){let Ve=ie[Oe];if(!Ve.ok)continue;let et=Ve.y1-Ve.y0;if(Math.abs(et)<1e-4)continue;let $e=(W.y-Ve.y0)/et,je=(se-Ve.y0)/et,Ke=Ve.x0+(Ve.x1-Ve.x0)*$e-W.x,ct=Ve.x0+(Ve.x1-Ve.x0)*je-pe;if(Ke>0==ct>0)continue;let ft=Math.abs(Ke)/(Math.abs(Ke)+Math.abs(ct)+1e-6),pt=$e+(je-$e)*ft;pt<.03||pt>.97||Ce.push({i:Oe,h:pt,f:ft,dir:Ke>0?1:-1})}Ce.sort((Oe,Ve)=>Oe.f-Ve.f);let De=ye-W.t;for(let Oe of Ce){let Ve=s[Oe.i],et=Math.min(.42+Pe*.55,1.25)*(Ve.back?.7:1),$e=Math.atan2(j.z*Oe.dir,j.x*Oe.dir),je=ie[Oe.i].x0+(ie[Oe.i].x1-ie[Oe.i].x0)*Oe.h,Ke=ie[Oe.i].y0+(ie[Oe.i].y1-ie[Oe.i].y0)*Oe.h;ge(Oe.i,et,Oe.h,$e,W.t+De*Oe.f,ve(je,Ke)>.5,Ne)}return W.x=pe,W.y=se,W.t=ye,Ce.length},lift(){W=null},setEnv(pe){pe&&(p.tEnv.value=pe,p.uHasEnv.value=1)},inside(pe,se){let ye=9,Pe=-9,ve=9,Ne=-9;for(let Ce of ie)Ce.ok&&(ye=Math.min(ye,Ce.x0,Ce.x1),Pe=Math.max(Pe,Ce.x0,Ce.x1),ve=Math.min(ve,Ce.y0),Ne=Math.max(Ne,Ce.y1));return pe>ye&&pe<Pe&&se>ve&&se<Ne},pluck:ge}}var Ec={top:{seam:[.5],fx:.5,zoom:1,light:"open",free:1},torqwars:{seam:[.1],fx:.32,zoom:1.32,light:"forge",fy:.46,free:0},road:{seam:[.1],fx:.3,zoom:1.55,light:"embers",free:0},turn:{seam:[.1,.9],fx:.5,zoom:1.12,light:"turn",free:0},notes:{seam:[.9],fx:.68,zoom:1.32,light:"night",fy:.46,free:0},contact:{seam:[.5],fx:.5,zoom:1,light:"calm",free:1},skills:{seam:[.5],fx:.5,zoom:1.12,light:"open",free:0}},Ln=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),gv=i=>(i=Ln(i),i*i*i*(i*(i*6-15)+10)),Tc=i=>(String(i||"").match(/-?\d*\.?\d+/g)||[]).map(Number).filter(e=>Number.isFinite(e));function Qi(i,e,t,n){if(!(n>0))return i.y;let s=i.T===void 0?e:i.T,r=(e-s)/n;i.T=e;let a=2*r/t,l=i.y-(s-a),c=i.v-r+t*l,o=Math.exp(-t*n);return i.y=e-a+(l+c*n)*o,i.v=r+(i.v-r-t*c*n)*o,i.y}var ed=(i,e)=>{i.y=e,i.v=0,i.T=e};function Ac(i,e,t){if(!i||!i.closest)return!1;if(i.closest("a, button, input, textarea, select, label, summary, [contenteditable]"))return!0;let n=null;try{let a=document.caretRangeFromPoint?document.caretRangeFromPoint(e,t):document.caretPositionFromPoint?document.caretPositionFromPoint(e,t):null;n=a&&(a.startContainer||a.offsetNode)}catch{}if(!n||n.nodeType!==3||!n.textContent.trim()||!n.parentElement)return!1;let s=n.parentElement.closest(".line")||n.parentElement;if(parseFloat(getComputedStyle(s).opacity)<.1)return!1;let r=document.createRange();r.selectNodeContents(n);for(let a of r.getClientRects())if(e>=a.left-8&&e<=a.right+8&&t>=a.top-6&&t<=a.bottom+6)return!0;return!1}var td=24,vv=.62;function br(i,e){if(e<=i[0].c)return i[0].v;for(let t=1;t<i.length;t++)if(e<=i[t].c){let n=i[t-1],s=i[t],r=(e-n.c)/Math.max(s.c-n.c,.001),a=gv(r);return n.v+(s.v-n.v)*(n.line?.35*a+.65*r:a)}return i[i.length-1].v}function nd(i=document.documentElement){let e=[...document.querySelectorAll("[data-scene]")].map(N=>{let X=N.dataset.scene,j=Ec[X]||Ec.top,ie=W=>{let le=Tc(N.dataset[W]);return le.length?le[0]:j[W]},xe=Tc(N.dataset.seam);return xe.length===1&&xe.push(...Tc(N.dataset.seamTo)),xe.length||(xe=j.seam),X==="turn"&&xe.length<2&&(xe=j.seam),{el:N,name:X,seam:xe.map(W=>Ln(W,0,1)),fx:ie("fx"),fy:ie("fy")??j.fy??.5,zoom:Math.max(ie("zoom"),1),light:N.dataset.light||j.light,free:j.free,top:0,h:1}});e.length||e.push({el:null,name:"top",...Ec.top,fy:.5,top:0,h:1});let t=1,n=0,s=null,r={};for(let N of["seam","fx","fy","zoom","free","pos","lean"])r[N]={y:0,v:0,T:void 0};let a={seam:.5,fx:.5,fy:.5,zoom:1,free:1,pos:0,energy:0,light:e[0].light,scene:e[0].name,moving:!0,dragging:!1,target:null};function l(){t=Math.max(i.clientHeight,1);let N=scrollY;n=Math.max(i.scrollHeight-t,0);for(let W of e)if(W.el){let le=W.el.getBoundingClientRect();W.top=le.top+N,W.h=Math.max(le.height,1)}else W.h=t;f(),m=null,e.sort((W,le)=>W.top-le.top);let X=n+t*.5,j=t*.5,ie=[],xe={fx:[],fy:[],zoom:[],free:[]};e.forEach((W,le)=>{let ge=Math.min(.35*t,.4*W.h),pe=le===0,se=le===e.length-1,ye=pe?W.top:Math.min(W.top+ge,se?X:1/0),Pe=se?Math.max(W.top+W.h,ye):Math.max(W.top+W.h-ge,pe?j:ye);for(let ve in xe)xe[ve].push({c:ye,v:W[ve]},{c:Pe,v:W[ve]});W.seam.length>1?ie.push({c:W.top+.02*W.h,v:W.seam[0],line:!0},{c:W.top+.98*W.h,v:W.seam[1]}):ie.push({c:ye,v:W.seam[0]},{c:Pe,v:W.seam[0]})}),s={...xe,seam:ie}}function c(N=scrollY){let X=Ln(N,0,n),j=X+t*.5,ie=0;for(;ie<e.length-1&&j>=e[ie+1].top;)ie++;return{seam:br(s.seam,j),fx:br(s.fx,j),fy:br(s.fy,j),zoom:br(s.zoom,j),free:br(s.free,j),pos:X/t,scene:e[ie]}}let o={x:.5,has:!1,at:-9,down:!1,id:-1,x0:0,y0:0,s0:.5,drag:!1,off:0,swallow:0},h=e.filter(N=>N.free&&N.el).map(N=>N.el);for(let N of e)N.el&&(N.el.style.touchAction="pan-y pinch-zoom");let g={down:!1,id:-1,x0:0,y0:0,x:0,drag:!1,push:0,y:0,v:0},u=()=>{g.drag&&(o.swallow=performance.now(),i.classList.remove("seam-drag")),g.down=g.drag=!1};function d(N){g.down=!1,!(!N.isPrimary||N.clientX<td||N.clientX>F()-td||Ac(N.target,N.clientX,N.clientY))&&Object.assign(g,{down:!0,id:N.pointerId,x0:N.clientX,y0:N.clientY,x:N.clientX,drag:!1})}function x(N){if(!g.down||N.pointerId!==g.id)return;g.x=N.clientX;let X=N.clientX-g.x0,j=N.clientY-g.y0;!g.drag&&Math.abs(X)>10&&Math.abs(X)>Math.abs(j)*1.3&&(g.drag=!0,g.x0=N.clientX-Math.sign(X)*4,i.classList.add("seam-drag"))}function _(N){let X=g.drag?Ln((g.x-g.x0)/F()*.85,-.34,.34):0,j=X+g.push,ie=g.drag?30:7.5,xe=g.drag?1:.5;for(let W=Math.min(N,.1);W>1e-5;){let le=Math.min(W,.004);W-=le,g.v+=(ie*ie*(j-g.y)-2*xe*ie*g.v)*le,g.y+=g.v*le}return g.y}let p=[],m=null,M=-9,T=0,R=0,A=null,w=matchMedia("(hover: none), (pointer: coarse)");function f(){let N=scrollY;p=[...new Set(document.querySelectorAll('[data-pass], .note, #torqwars h2, [data-skill], [data-scene="skills"] li'))].map(X=>{let j=X.getBoundingClientRect(),ie=X.closest("[data-scene]");return{el:X,c:j.top+N+Math.min(j.height/2,40),side:ie&&ie.dataset.side||"",skill:!!(X.dataset.skill||ie&&ie.dataset.scene==="skills"),name:X.dataset.skill||X.dataset.pass||X.dataset.place||X.id||""}}).filter(X=>X.el.getClientRects().length)}function E(N){R+=N;let X=scrollY+vv*t,j=m;if(m=X,j===null||j===X||!A||O.on||!w.matches||Math.abs(X-j)>t*.5)return;let ie=null;for(let le of p)(le.c-j)*(le.c-X)<=0&&(!ie||Math.abs(le.c-X)<Math.abs(ie.c-X))&&(ie=le);if(!ie||R-M<.42)return;M=R;for(let le of p)le.el.classList.toggle("at-line",le===ie);let xe=/build/.test(ie.side)?"build":/think/.test(ie.side)?"think":T++%2?"build":"think",W={el:ie.el,side:xe,name:ie.name,skill:ie.skill};A(W),document.dispatchEvent(new CustomEvent("room:pass",{detail:W}))}let F=()=>Math.max(i.clientWidth,1);function S(){addEventListener("pointermove",j=>{if(j.pointerType!=="mouse"&&g.down)return x(j);if((j.pointerType==="mouse"||o.down)&&(o.x=Ln(j.clientX/F()),o.has=j.pointerType==="mouse",o.at=performance.now()),!o.down||j.pointerId!==o.id)return;let ie=j.clientX-o.x0,xe=j.clientY-o.y0;if(!o.drag&&Math.abs(ie)>8&&Math.abs(ie)>Math.abs(xe)*1.2){o.drag=!0,o.s0=a.seam,o.x0=j.clientX,i.classList.add("seam-drag");let W=getSelection&&getSelection();W&&W.removeAllRanges&&W.removeAllRanges()}},{passive:!0}),addEventListener("pointerdown",j=>{if(j.pointerType!=="mouse")return d(j);j.button||!j.isPrimary||a.free<.6||!(j.target.closest&&h.some(ie=>ie.contains(j.target)))||j.target.closest("button, input, textarea, select, p, li, dl")||Object.assign(o,{down:!0,id:j.pointerId,x0:j.clientX,y0:j.clientY,drag:!1,x:Ln(j.clientX/F())})},{passive:!0});let N=()=>{u(),o.drag&&(o.swallow=performance.now(),i.classList.remove("seam-drag")),o.down=o.drag=!1};addEventListener("pointerup",N,{passive:!0}),addEventListener("pointercancel",N,{passive:!0}),addEventListener("blur",N),document.addEventListener("pointerleave",()=>{o.has=!1}),addEventListener("click",j=>{performance.now()-o.swallow<350&&j.detail&&(o.swallow=0,j.preventDefault(),j.stopPropagation())},!0),addEventListener("dragstart",j=>{o.down&&j.preventDefault()});let X=document.createElement("style");if(X.textContent=".seam-drag,.seam-drag *{user-select:none!important;-webkit-user-select:none!important;cursor:ew-resize!important}",document.head.append(X),addEventListener("resize",l),addEventListener("load",l),addEventListener("pageshow",j=>{j.persisted&&(l(),ne())}),window.ResizeObserver){let j=new ResizeObserver(l);j.observe(document.body);for(let ie of e)ie.el&&j.observe(ie.el)}document.fonts&&document.fonts.ready&&document.fonts.ready.then(l)}let O={on:!1,y:0,t0:0,hold:!1},$=()=>{O.hold&&(O.hold=!1,i.classList.remove("room-jump"))},I=()=>{O.on=!1,$()};function q(N){if(!N||matchMedia("(prefers-reduced-motion:reduce)").matches)return;let X=getComputedStyle(N),j=Ln(N.getBoundingClientRect().top+scrollY-(parseFloat(X.scrollMarginTop)||0)-(parseFloat(getComputedStyle(i).scrollPaddingTop)||0),0,n),ie=c(j);Math.abs(j-scrollY)<t*.3||(Object.assign(O,{on:!0,y:j,t0:performance.now()}),Math.abs(ie.fx-a.fx)+Math.abs(ie.seam-a.seam)>.08&&(O.hold=!0,i.classList.add("room-jump"),setTimeout($,500)))}addEventListener("click",N=>{let X=!N.defaultPrevented&&!N.button&&!N.metaKey&&!N.ctrlKey&&!N.shiftKey&&N.target.closest&&N.target.closest('a[href*="#"]');if(!X||X.pathname!==location.pathname||!X.hash)return;let j=X.hash.slice(1);try{j=decodeURIComponent(j)}catch{}q(document.getElementById(j))});for(let N of["wheel","touchstart","keydown"])addEventListener(N,()=>{O.on&&performance.now()-O.t0>60&&I()},{passive:!0});{let N=document.createElement("style");N.textContent="main .col,main .split,main .turn{transition:opacity .28s ease}.room-jump main .col,.room-jump main .split,.room-jump main .turn{opacity:0;transition-duration:.09s}",document.head.append(N)}function G(N){a.fx=r.fx.y,a.fy=r.fy.y,a.zoom=r.zoom.y,a.free=Ln(r.free.y),a.pos=r.pos.y,a.seam=Ln(r.seam.y+r.lean.y*a.free+g.y,a.free>.01||Math.abs(g.y)>.001?.04:0,a.free>.01||Math.abs(g.y)>.001?.96:1),a.scene!==N.scene.name&&(a.scene=N.scene.name,i.dataset.scene=N.scene.name),a.light=N.scene.light}function ne(){let N=c();for(let X of["seam","fx","fy","zoom","free","pos"])ed(r[X],N[X]);return ed(r.lean,0),o.off=0,g.y=g.v=0,m=null,a.energy=0,G(N),i.dataset.scene=a.scene,a}let J={seam:.04,fx:.03,fy:.03,zoom:.035,free:.08,pos:.12,lean:.06};function Q(N){O.on&&(Math.abs(scrollY-O.y)<3||performance.now()-O.t0>1600)&&(O.on=!1);let X=Math.min(N,.05),j=O.on?c(O.y):c(),ie={},xe=O.on||O.hold?2:1;O.on&&(j.pos=Ln(scrollY,0,n)/t),a.target=j;for(let ge in J)ie[ge]=r[ge].y;Qi(r.seam,j.seam,13*xe,X),Qi(r.fx,j.fx,12*xe,X),Qi(r.fy,j.fy,12*xe,X),Qi(r.zoom,j.zoom,12*xe,X),Qi(r.free,j.free,9*xe,X),Qi(r.pos,j.pos,10,X),r.free.y<.02&&!o.drag&&(o.off=0),o.drag&&(o.off=Ln(o.s0+(o.x*F()-o.x0)/F(),.05,.95)-r.seam.y);let W=o.drag?o.off:o.off+(o.has&&!o.down?.16*(o.x-.5)*(1-Math.min(Math.abs(o.off)*2,.7)):0);Qi(r.lean,W,o.drag?34:4.5,X);for(let ge in J){let pe=r[ge],se=J[ge]*(o.drag&&ge==="lean"?3:1),ye=pe.y-ie[ge];Math.abs(ye)>se&&(pe.y=ie[ge]+Math.sign(ye)*se,pe.v=Math.sign(ye)*Math.min(Math.abs(pe.v),se/Math.max(X,1/240)))}let le=Math.min(Math.abs(r.pos.v)/2.2,1);return a.energy+=(le-a.energy)*(1-Math.exp(-X*(le>a.energy?9:2.4))),O.hold&&Math.abs(r.fx.y-j.fx)<.035&&Math.abs(r.seam.y-j.seam)<.06&&$(),_(X),E(X),G(j),a.dragging=o.drag||g.drag,a.moving=o.drag||g.drag||Math.abs(g.v)>4e-4||Math.abs(g.y-g.push)>6e-4||Math.abs(r.lean.v)>4e-4||["seam","fx","zoom","pos"].some(ge=>Math.abs(r[ge].v)>6e-4||Math.abs(r[ge].y-j[ge])>6e-4),a}i.classList.add("room-arriving");{let N=()=>setTimeout(()=>{i.classList.remove("room-arriving")},500);document.readyState==="complete"?N():addEventListener("load",N,{once:!0})}return l(),S(),ne(),{out:a,step:Q,snap:ne,measure:l,scenes:e,hand:o,thumb:g,set onPass(N){A=N},push(N){g.push=Ln(N,-.3,.3)}}}var xv=[[-5.72,5.5,1.8],[-4.89,4.99,1.8],[-4.33,4.74,1.8],[-3.86,4.57,1.8],[-3.39,4.5,1.8],[-3,4.53,1.8],[-2.67,4.67,1.8],[-2.44,4.84,1.8],[-2.22,5.06,1.8],[-2.05,5.23,1.8],[-1.82,5.31,1.8],[-1.45,5.35,1.8],[-1.02,5.39,1.8],[-.56,5.41,1.8],[.19,5.41,1.8],[.63,5.41,1.8],[1.2,5.36,1.8],[1.78,5.28,1.8],[2.18,5.18,1.8],[2.49,5.13,1.8],[2.92,5.1,1.8],[3.59,5.08,1.8],[4.77,5.07,1.8],[5.51,5.1,1.8],[5.96,5.13,1.8],[6.27,5.38,1.8],[6.62,5.66,1.8],[6.8,5.83,1.8]],nn=96,Fs=520,id=5.2,xn=(i,e=0,t=1)=>Math.min(Math.max(i,e),t),Us=i=>(i=xn(i),i*i*(3-2*i));function sd(i,{camera:e,px:t,kick:n=()=>{},tall:s=!1,big:r=1}){let a=new en;a.name="cross";let l=i.uWave.value,c=i.uRing.value,o=0,h=0,g=0,u=0,d=-9,x=-9,_=[],p={cold:0,hot:0},m=(z,b)=>{p[z]=Math.max(p[z],b)},M={t0:-99,p:new k,hot:!1},T={cold:0,hot:0,bloom:new Je(.5,.5,0,0),heat:new Je(.5,.5,0,0),seam:.5,arrivals:0},R=new k,A=new k;T.answer=new We,T.answerT=new We(9,9);let w={x:-9,y:-9},f={x:-9,y:-9},E={x:1,y:1},F=(z,b=1)=>{T.answer[z]<.3&&o-w[z]>.55&&(f[z]=o),E[z]=o-w[z]<.55?Math.max(E[z],b):b,w[z]=o},S=z=>_.push([o+.09,()=>F(z)]),O=z=>s?.52+(z-.8)*.75:z,$=(z,b)=>{R.set(z*2-1,1-b*2,.5).unproject(e),A.copy(R).sub(e.position).normalize()},I=(z,b)=>{$(z,O(Math.max(b,.8)));let U=A.y<-.02?-e.position.y/A.y:9;return new k().copy(e.position).addScaledVector(A,Math.min(U,13)).setY(0)},q=(z,b)=>{$(z,b);let U=(e.position.z-1.2)/Math.max(-A.z,.05);return new k().copy(e.position).addScaledVector(A,U)},G=z=>(R.copy(z).project(e),[R.x*.5+.5,.5-R.y*.5]),ne=(z,b=Math.random())=>z?xn(T.seam+.09+.2*b,.1,.95):xn(T.seam-.09-.2*b,.05,.9),J=(z,b,U=o)=>c[g++%c.length].set(z.x,z.z,U,b),Q=new wn,N=new Float32Array(Fs*4),X=new Float32Array(Fs*4),j=new Float32Array(Fs*4);for(let z=0;z<Fs;z++)j[z*4]=-99;Q.setAttribute("position",new _t(new Float32Array([0,-1,0,1,-1,0,0,1,0,1,1,0]),3)),Q.setIndex([0,1,2,2,1,3]),Q.instanceCount=Fs,Q.setAttribute("aFrom",new Ft(N,4)),Q.setAttribute("aTo",new Ft(X,4)),Q.setAttribute("aT",new Ft(j,4));for(let z of["aFrom","aTo","aT"])Q.attributes[z].setUsage(Qn);let ie=new yt(Q,new gt({uniforms:i,transparent:!0,depthWrite:!1,blending:mn,side:Ht,vertexShader:`${It} attribute vec4 aFrom, aTo, aT; varying vec3 vC; varying vec2 vQ; varying float vL;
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
        float wd = max(projectionMatrix[1][1]*mix(0.02 + 0.03*aT.z*aT.z, 0.11, landed)*${r.toFixed(1)}/max(b.w, 0.5), ${(2.6*r).toFixed(1)}/uRes.y);
        vec4 c = mix(a, b, position.x); vec2 off = vec2(-d.y, d.x)*position.y*wd + d*(position.x*2.0 - 1.0)*wd; off.y *= mix(1.0, 0.35, landed);
        c.xy += off/vec2(asp, 1.0)*c.w; vL = landed; vQ = vec2(position.x*2.0 - 1.0, position.y); gl_Position = on <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : c; }`,fragmentShader:"varying vec3 vC; varying vec2 vQ; varying float vL; void main(){ if(vL > 0.5){ float q = dot(vQ, vQ); gl_FragColor = vec4(vC*0.7*exp(-q*5.0)*max(1.0 - q, 0.0), 1.0); return; } float r = 1.0 - abs(vQ.y), e = smoothstep(-1.0, 0.7, vQ.x)*smoothstep(1.0, 0.8, vQ.x); gl_FragColor = vec4(vC*(pow(r, 5.0) + 0.16*r*r)*e, 1.0); }"}));ie.frustumCulled=!1,ie.renderOrder=12,a.add(ie);let xe=(z,b)=>z+(b-z)*Math.random(),W=(z,b)=>z+(b-z)*Math.random()*Math.random();function le(z,b,U,ee,oe,D,L,te=o){let Y=u++%Fs;N.set([z.x,z.y,z.z,ee],Y*4),X.set([b.x,b.y,b.z,oe],Y*4),j.set([te,U,D,L?1:0],Y*4);for(let fe of["aFrom","aTo","aT"])Q.attributes[fe].needsUpdate=!0;return L&&D>.45&&J(b,.45+.75*D,te+U),te+U}let ge=(z,b,U)=>{let ee=Math.random()*6.283,oe=b*(.3+.7*Math.random());return new k(z.x+Math.cos(ee)*oe,U,z.z+Math.sin(ee)*oe*.7)};function pe(z,b,U,ee,oe,D,L){let te=z,Y=xe(.34,.6);for(let fe=0;fe<oe;fe++){let re=fe===oe-1,ae=ge(te,.2+1.1*Y,re&&D?0:te.y-.05),Te=L?Math.min(U+.28,1):Math.min(U+.1,.45);b=le(te,ae,Y,U,Te,ee,re&&D,b),te=ae,U=Te,ee*=.72,Y*=.55}}let se=(z,b,U)=>{for(let ee=0;ee<b;ee++){let oe=Math.sqrt(8*U*xe(.15,1)/id),D=ge(z,.4+.5*oe,0),L=W(.25,1),te=le(z,D,oe,.05,.38,L,!1,o+xe(0,.16));Math.random()<.6&&pe(D,te,.38,L*.7,2,!1,!1)}},ye={r:2.36,y:2.95,tilt:1.25},Pe=z=>{let b=z?xe(1.9,3.3):xe(-.2,1.3);return new k(Math.cos(b)*ye.r,ye.y-Math.sin(b)*ye.tilt,Math.sin(b)*ye.r*.92)},ve=z=>{$(xn(z,.03,.97),O(xe(.8,.9)));let b=A.y<-.02?(.28-e.position.y)/A.y:9;return new k().copy(e.position).addScaledVector(A,Math.min(b,13))};function Ne(z,b,U){if(o-d<(U?.45:.8))return!1;d=o;let ee=I(z,b);l[h++%l.length].set(ee.x,ee.z,o,1),m("cold",.6),n(!1,.9),S("y");let oe=ne(!0),D=I(oe,.84),L=xn(ee.distanceTo(D)/11,.2,.55);return _.push([o+L,()=>{let[te,Y]=G(D);T.heat.set(te,Y-.12,1,0),m("hot",.8),se(D,34,1.7),T.arrivals++}]),!0}function Ce(z,b,U){if(o-x<(U?.45:.8))return!1;x=o;let ee=q(z,b),oe=U?64:24;m("hot",.7),n(!0,.9),S("x");for(let L=0;L<oe*.6;L++){let te=xe(.35,1.05),Y=ge(ee,.5+1.5*te,Math.max(ee.y-xe(.4,2.6),.1));le(ee,Y,te,0,.42,W(.2,.9),!1,o+xe(0,.05))}let D=9;for(let L=0;L<oe;L++){let te=o+xe(0,.09),Y=W(.25,1),fe=Math.random();if(fe<.55){let re=xe(.75,1.6),ae=le(ee,I(ne(!1),xe(.8,.97)),re,.02,1,Y,!0,te);D=Math.min(D,ae)}else if(fe<.8){let re=Pe(Math.random()<.7),ae=le(ee,re,xe(.45,1),.02,.45,Y,!1,te);pe(re,ae,.45,Y*.85,Math.random()<.5?1:2,!0,!0)}else{let re=ve(ne(!1)),ae=le(ee,re,xe(.9,1.5),.02,.62,Y,!1,te);pe(re,ae,.62,Y*.8,3,!1,!0)}}return _.push([Math.min(D,o+.35),()=>{m("cold",.7),T.arrivals++}]),!0}let De=-9,Oe=-9,Ve=-9,et=null,$e=0,je=-9,Ke=!1;function ct(z,b,U){if(o-De<.45)return!1;De=o;let ee=z>T.seam;if(m(ee?"hot":"cold",.45),n(ee,.45),U){let oe=q(z,b);for(let D=0;D<12;D++){let L=xe(.2,.46),te=ge(oe,.5+1.6*L,oe.y+(ee?xe(-.9,.3):xe(-.6,.35)));le(oe,te,L,ee?.03:.78,ee?.42:1,xe(.6,1),!1,o+xe(0,.025))}}if($(z,b),A.y<-.05){let oe=-e.position.y/A.y;oe<14&&(R.copy(e.position).addScaledVector(A,oe),l[h++%l.length].set(R.x,R.z,o,.55))}return!0}function ft(z,b=.6){if(o-Oe<.42)return!1;if(Oe=o,m(z?"hot":"cold",.75*b),F(z?"y":"x",.75*b),n(z,.5*b),z)se(I(ne(!0),.84),Math.round(9*b),1.1);else{let U=I(ne(!1),.86);l[h++%l.length].set(U.x,U.z,o,.7*b)}return!0}function pt(z,b){return z==null||z===""?(et=null,!1):(z=String(z),z===et?!1:(et=z,je=o,Ke=/build|hot|right|metal/.test(b||"")?!0:/think|cold|left|piano/.test(b||"")?!1:$e++%2===1,ft(Ke,.7)))}function B(z,b,U){let ee=z?"hot":"cold";if(p[ee]=Math.max(p[ee],.95*b),!!U&&(F(z?"y":"x",.35+.65*b),o-Ve>(z?.34:1.25)))if(Ve=o,n(z,.35+.4*b),z)se(Pe(!1),3+Math.round(4*b),.9);else{let oe=I(ne(!1),.85);J(oe,.5+.5*b)}}function Lt(){let z=Pe(!1),b=I(ne(!1,.55),.85),U=2.1,ee=le(z,b,U,.04,1,1,!0);for(let oe=1;oe<5;oe++)le(z,b,U,.04,1,1-.17*oe,!1,o+.045*oe);for(let oe=0;oe<2;oe++)le(z,ge(b,.7,0),U*xe(.78,.94),.1,1,xe(.3,.5),!0,o+xe(.05,.3));m("hot",.35),_.push([ee,()=>{m("cold",.6),F("x",.5),n(!1,.5)}])}let bt=new sr(xv.map(z=>new k().fromArray(z)),!1,"centripetal"),mt=Array.from({length:121},(z,b)=>bt.getPoint(b/120)),ce=[0,1].map(()=>{let z=new Bt,b=new Float32Array(nn*2*3),U=new Float32Array(nn*2*2),ee=[];for(let L=0;L<nn;L++)if(U.set([L/(nn-1),-1,L/(nn-1),1],L*4),L<nn-1){let te=L*2;ee.push(te,te+1,te+2,te+1,te+3,te+2)}z.setAttribute("position",new _t(b,3)),z.setAttribute("aS",new _t(U,2)),z.setIndex(ee),z.attributes.position.setUsage(Qn);let oe={...i,uHead:{value:0},uDir:{value:1},uK:{value:0},uLen:{value:1},uJoin:{value:.4}},D=new yt(z,new gt({uniforms:oe,transparent:!0,depthTest:!1,depthWrite:!1,blending:mn,side:Ht,vertexShader:"attribute vec2 aS; varying vec2 vS; void main(){ vS = aS; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`${It} uniform float uHead, uDir, uK, uLen, uJoin; varying vec2 vS;
        void main(){ float place = mix(0.3, 1.0, smoothstep(uJoin - 0.12, uJoin + 0.03, vS.x)); float w = worldUv(gl_FragCoord.xy/uRes), b = (uHead - vS.x)*uDir*uLen;      // b: how far behind the head, in window widths
          float tail = b > 0.0 ? exp(-b*7.0) : exp(-b*b*9000.0), head = exp(-b*b*2600.0), x = vS.y;
          vec3 c = uPalA*(1.0 - w) + uHotColM*w + vec3(0.55, 0.08, 0.75)*4.0*w*(1.0 - w)*0.5;
          float line = exp(-x*x*260.0), glow = pow(max(1.0 - abs(x), 0.0), 3.0);
          float ends = smoothstep(0.0, 0.015, vS.x)*smoothstep(1.0, 0.985, vS.x);
          gl_FragColor = vec4((c*line*(4.0*tail + 0.14) + mix(c, vec3(1.0), 0.6)*line*head*7.0 + c*glow*(head*3.0 + tail*0.3))*uK*ends*place, 1.0); }`}));return D.frustumCulled=!1,D.renderOrder=13,D.visible=!1,a.add(D),{m:D,u:oe,pos:b,on:!1,t0:0,T:1,pts:null,key:"",back:!1,head:new k}}),Ct=z=>document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:z}));function Ye(z,b,U){(b>1.5||U>1.5)&&(b/=innerWidth,U/=innerHeight),b=xn(Number(b)||0,.01,.99),U=xn(Number(U)||0,.02,.98);let ee=/build|hot|right|metal/.test(z)?!0:/think|cold|left|piano/.test(z)?!1:b>T.seam,oe=ee+":"+b.toFixed(2)+":"+U.toFixed(2);if(ce.some(fe=>fe.on&&fe.key===oe&&o-fe.t0<fe.T*2))return!1;let D=ce.find(fe=>!fe.on)||ce.reduce((fe,re)=>fe.t0<re.t0?fe:re),L=b*innerWidth,te=U*innerHeight,Y=[...document.querySelectorAll(".pair__v")].find(fe=>{let re=fe.getBoundingClientRect();return L>=re.left-2&&L<=re.right+2&&te>=re.top-2&&te<=re.bottom+2})||null;return Object.assign(D,{on:!0,t0:o,key:oe,back:!1,fromHot:ee,x:b,y:U,el:Y,col:Y&&Y.closest(".col"),i0:-1}),P(D),D.T=xn(.35+D.len*.85,.55,1.3),m(ee?"hot":"cold",.3),!0}let ze=mt.map(()=>[0,0]);function P(z){let b=[z.x,z.y],U=null,ee=innerWidth,oe=innerHeight;if(z.el&&z.el.isConnected){let Ge=z.el.getBoundingClientRect(),tt=(z.col||z.el).getBoundingClientRect(),lt=Ge.left-tt.left<=tt.right-Ge.right,vt=(Ge.bottom-(z.el.closest(".pair--note")?5.5:8.5))/oe,sn=26,Kt=Ge.right;if(z.col)for(let si of z.col.querySelectorAll(".note__t, .sample, .pair__v")){let pn=si.getBoundingClientRect();pn.top<Ge.bottom&&pn.bottom>0&&(Kt=Math.max(Kt,pn.right))}let fn=z.fromHot&&tt.left>ee*.3?!0:!z.fromHot&&tt.right<ee*.7?!1:lt;b=[(fn?Ge.right:Ge.left)/ee,vt],U=[fn?Math.max(tt.left-sn,5)/ee:Math.min(Kt+sn,ee-5)/ee,vt]}else U=[xn(b[0]+(z.fromHot?-.04:.04),.01,.99),b[1]];mt.forEach((Ge,tt)=>{let lt=G(Ge);ze[tt][0]=lt[0],ze[tt][1]=lt[1]});let D=Ge=>{let tt=0,lt=9;for(let vt=0;vt<121;vt++){let sn=Math.abs(ze[vt][0]-Ge);sn<lt&&(lt=sn,tt=vt)}return tt};if(z.i0<0){let Ge=z.fromHot?-1:1;z.i0=D(xn(U[0]+Ge*.07,.05,.95)),z.i1=D(ne(!z.fromHot,.7))}let L=12,te=30,Y=nn-L-te,fe=z.pts||(z.pts=Array.from({length:nn},()=>[0,0])),re=ze[z.i0],ae=z.i1>z.i0?1:-1,Te=ze[xn(z.i0+4*ae,0,120)],Xe=Math.hypot(Te[0]-re[0],Te[1]-re[1])||1,Fe=.45*Math.abs(U[1]-re[1]),Ie=Math.sign(U[0]-b[0])||(z.fromHot?-1:1),Le=[U[0]+Ie*.03,U[1]],Be=[re[0]-(Te[0]-re[0])/Xe*.035,re[1]-(Te[1]-re[1])/Xe*.035+Fe*.5];for(let Ge=0;Ge<L;Ge++){let tt=Ge/L;fe[Ge][0]=b[0]+(U[0]-b[0])*tt,fe[Ge][1]=b[1]+(U[1]-b[1])*tt}for(let Ge=0;Ge<te;Ge++){let tt=Ge/te,lt=1-tt;for(let vt=0;vt<2;vt++)fe[L+Ge][vt]=U[vt]*lt*lt*lt+Le[vt]*3*lt*lt*tt+Be[vt]*3*lt*tt*tt+re[vt]*tt*tt*tt}for(let Ge=0;Ge<Y;Ge++){let tt=z.i0+(z.i1-z.i0)*Ge/(Y-1),lt=Math.min(Math.floor(tt),119),vt=tt-lt;fe[L+te+Ge][0]=ze[lt][0]+(ze[lt+1][0]-ze[lt][0])*vt,fe[L+te+Ge][1]=ze[lt][1]+(ze[lt+1][1]-ze[lt][1])*vt}let ut=z.S||(z.S=new Float32Array(nn));ut[0]=0;for(let Ge=1;Ge<nn;Ge++)ut[Ge]=ut[Ge-1]+Math.hypot(fe[Ge][0]-fe[Ge-1][0],(fe[Ge][1]-fe[Ge-1][1])/e.aspect);z.len=Math.max(ut[nn-1],.05);for(let Ge=0;Ge<nn;Ge++)ut[Ge]/=z.len;z.join=ut[L+te],z.exit=ut[L]}function y(z){n(z.fromHot,.8),S(z.fromHot?"x":"y");let[b,U]=z.pts[nn-1];if(z.back=!0,T.arrivals++,M.t0=o,M.hot=!z.fromHot,M.p.lerpVectors(mt[Math.floor(z.i1)],mt[Math.floor(z.i1)],0),T.bloom.x=b,T.bloom.y=U,m(z.fromHot?"cold":"hot",1),z.fromHot){let ee=I(xn(b,.04,.96),.84);l[h++%l.length].set(ee.x,ee.z,o,.8);for(let oe=0;oe<12;oe++)le(M.p,I(xn(b+xe(-.07,.07),.02,.98),xe(.8,.95)),xe(.75,1.3),.7,1,W(.2,.8),!0,o+xe(0,.25))}else{T.heat.set(b,U+.06,1,0);for(let ee=0;ee<20;ee++){let oe=xe(.5,1.2);le(M.p,ge(M.p,.3+.7*oe,Math.max(M.p.y-xe(1.2,3),0)),oe,.05,.42,W(.2,.9),!1,o+xe(0,.25))}}Ct({from:z.fromHot?"build":"think",to:z.fromHot?"think":"build",x:b,y:U})}let K=null,me=null,ue=new k,Ee=(z,b)=>`rgba(${[z.x,z.y,z.z].map(U=>Math.round(255*Math.pow(xn(U),.4545))).join(",")},${b.toFixed(3)})`;function Ae(z){if(!z.length){K&&K.style.display!=="none"&&(me.clearRect(0,0,K.width,K.height),K.style.display="none");return}K||(K=document.createElement("canvas"),K.setAttribute("aria-hidden","true"),K.style.cssText="position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;mix-blend-mode:screen",document.body.append(K),me=K.getContext("2d"));let b=innerWidth,U=innerHeight;(K.width!==b||K.height!==U)&&(K.width=b,K.height=U),K.style.display="block",me.clearRect(0,0,b,U),me.lineCap="round";for(let{r:ee,f:oe,fade:D,back:L}of z){let te=ee.fromHot?i.uHotColM.value:ue.copy(i.uPalA.value).multiplyScalar(.7).addScalar(.22),Y=ee.exit+(ee.join-ee.exit)*.7;for(let fe=0;fe<nn-1&&ee.S[fe]<Y;fe++){let re=ee.S[fe],ae=(oe-re)*(L?-1:1)*ee.len,Te=(ae>0?Math.exp(-ae*9):Math.exp(-ae*ae*9e3))*(1-Us((re-ee.exit)/(Y-ee.exit)))*D;if(Te<.02)continue;let Xe=ee.pts[fe],Fe=ee.pts[fe+1],Ie=Math.exp(-ae*ae*1500);for(let[Le,Be]of[[8,.08],[2,.7]])me.strokeStyle=Ee(te,Be*Te),me.lineWidth=Le,me.beginPath(),me.moveTo(Xe[0]*b,Xe[1]*U),me.lineTo(Fe[0]*b,Fe[1]*U),me.stroke();Ie>.3&&(me.strokeStyle=`rgba(255,255,255,${(.6*Ie*Te).toFixed(3)})`,me.lineWidth=2,me.beginPath(),me.moveTo(Xe[0]*b,Xe[1]*U),me.lineTo(Fe[0]*b,Fe[1]*U),me.stroke())}}}let he=i.uLamp.value,de=i.uLampC.value;function Re(z,b,U,ee,oe){z<o-1&&(w.x=w.y=f.x=f.y=-9,_.length=0,d=x=-9),o=z,T.seam=U;for(let L=_.length-1;L>=0;L--)_[L][0]<=o&&_.splice(L,1)[0][1]();et!==null&&o-je<6&&m(Ke?"hot":"cold",.22);for(let L of["cold","hot"])T[L]+=(p[L]-T[L])*(1-Math.exp(-b*(p[L]>T[L]?7:3))),p[L]*=Math.exp(-b*1.5);T.heat.z*=Math.exp(-b*1.5);for(let L of["x","y"]){let te=o-w[L]<.55?E[L]:0;T.answer[L]+=(te-T.answer[L])*(1-Math.exp(-b*(te>T.answer[L]?11:2.2))),T.answer[L]<.002&&(T.answer[L]=0),T.answerT[L]=Math.min(o-f[L],9)}let D=[];ce.forEach((L,te)=>{if(L.m.visible=L.on,he[te+1].w=0,!L.on)return;let Y=(o-L.t0)/L.T;Y>=1&&!L.back&&y(L);let fe=Y<1?Us(.06+.94*Y):1-Us((Y-1)/1.15),re=Y<1?1:.7*(1-Us((Y-1.8)/.4));if(Y>2.2){L.on=!1,L.m.visible=!1;return}P(L),fe<L.join+.2&&D.push({r:L,f:fe,fade:re,back:Y>=1}),L.u.uHead.value=fe,L.u.uDir.value=Y<1?1:-1,L.u.uK.value=re,L.u.uLen.value=L.len,L.u.uJoin.value=L.join;let ae=20*t()/ee,Te=L.pts,Xe=L.m.geometry.attributes.aS;for(let Le=0;Le<nn;Le++){let Be=Te[Math.max(Le-1,0)],ut=Te[Math.min(Le+1,nn-1)],Ge=(ut[0]-Be[0])*e.aspect,tt=Be[1]-ut[1],lt=Math.hypot(Ge,tt)||1,vt=-tt/lt/e.aspect*ae*2,sn=Ge/lt*ae*2,Kt=Te[Le][0]*2-1,fn=1-Te[Le][1]*2;L.pos.set([Kt-vt,fn-sn,0,Kt+vt,fn+sn,0],Le*6),Xe.array[Le*4]=Xe.array[Le*4+2]=L.S[Le]}L.m.geometry.attributes.position.needsUpdate=!0,Xe.needsUpdate=!0;let Fe=0;for(;Fe<nn-2&&L.S[Fe+1]<fe;)Fe++;L.head.copy(q(Te[Fe][0],Te[Fe][1]));let Ie=Us((Te[Fe][0]-U)/.3+.5);he[te+1].set(L.head.x,L.head.y,L.head.z+.6,4.2*re*Us((fe-L.exit)/Math.max(L.join-L.exit,.01))),de[te+1].copy(i.uPalA.value).lerp(i.uHotColM.value,Ie)});{let L=o-M.t0,te=L>0&&L<4?(1-Math.exp(-L*5))*Math.exp(-L*1.25)*1.5:0;T.bloom.z=te,T.bloom.w=M.hot?1:0,he[5].set(M.p.x,M.p.y-.3,M.p.z+.9,7*te),de[5].copy(M.hot?i.uHotColM.value:i.uPalA.value)}Ae(D)}return{group:a,state:T,touch:Ne,strike:Ce,link:Ye,update:Re,feel:ct,cue:ft,show:pt,hold:B,drift:Lt,get busy(){return _.length>0||T.answer.x+T.answer.y>.01||ce.some(z=>z.on)||T.cold>.02||T.hot>.02||T.heat.z>.02||T.bloom.z>.02}}}var rd="builderguy.lit",ad=1600,od=.3,_v=`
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
  gl_FragColor = vec4(c*(1.0 - smoothstep(5.0, 7.0, r)), 1.0); }`,Sv={ring:[.035,.42,.5,.9,.3],room:[.055,.05,.2,1.6,0],strings:[.07,.2,.4,1.6,0],dust:[.45,0,1,.3,0]},Er=i=>Number(i).toFixed(4);function ld(i,e={}){let t={uEn:{value:new Je(-1,0,0,0)},uEnO:{value:new Je(0,3.4,0,0)},uEnInv:{value:new ht},uEnRes:{value:new We(1,1)}},n={lit:!1,t:-1,s:0},s=null,r=null,a=null,l=0,c=0,o=()=>{i.dataset.lit="1";try{sessionStorage.setItem(rd,"1")}catch{}},h=()=>{t.uEn.value.z=1,a&&(a.removeFromParent(),a.geometry.dispose(),a.material.dispose(),a=null)},g=()=>scrollY>innerHeight*od,u=!1;try{u=!!sessionStorage.getItem(rd)}catch{}e.lit===!0||e.lit!==!1&&(u||i.dataset.lit==="1"||g())?(n.lit=!0,i.dataset.lit="1",h()):i.dataset.lit="0";function d(S){let O=document.getElementById("light");if(!(!O||document.activeElement!==O)){if(S==="key"){let $=O.closest("section")?.querySelector("h1, h2");if($){$.hasAttribute("tabindex")||($.tabIndex=-1),$.style.outline="none",$.focus({preventScroll:!0});return}}O.blur()}}let x=new k,_=new k,p=new un,m=new di;function M(S,O,$){if(n.lit)return;if(n.lit=!0,o(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:ad,by:$}})),d($),!s){h();return}let{camera:I,core:q,sim:G,shared:ne}=s,J=q.uniforms.uOrigin.value,Q=t.uEnO.value;Q.set(J.x,J.y-1.2,J.z,0),S!==void 0&&(x.set(S/innerWidth*2-1,1-O/innerHeight*2,.5).unproject(I),m.origin.copy(I.position),m.direction.copy(x).sub(I.position).normalize(),m.intersectPlane(p.setFromNormalAndCoplanarPoint(I.getWorldDirection(_),J),x)&&(x.sub(J),x.length()>5.5&&x.setLength(5.5),Q.set(J.x+x.x,Math.max(J.y+x.y,.2),J.z+x.z,0)));let N=G.imp[G.impNext];G.impNext=(G.impNext+1)%G.imp.length,x.set(J.x-Q.x,J.y-Q.y,J.z-Q.z),x.length()<.2&&x.set(0,1,0),N.pos.copy(J).addScaledVector(x.normalize(),-1.35),N.vel.copy(x).multiplyScalar(.55),N.t0=G.t+.1,N.amp=1,G.rate=Math.max(G.rate,G.base+1.5);{let j=ne.uCoreScr.value.x,ie=Math.min(Math.max(((S===void 0?j*innerWidth:S)/innerWidth-s.seam())*5+.5,0),1),xe=ne.uPalA.value,W=ne.uHotColM.value,le=3.2*ie*(1-ie),ge=r.value.set(xe.x+(W.x-xe.x)*ie,xe.y+(W.y-xe.y)*ie,xe.z+(W.z-xe.z)*ie);ge.lerp(x.set(.95,.8,.72).multiplyScalar(Math.max(ge.x,ge.y,ge.z)),le)}let X=ne.uWave.value;X[X.length-1].set(Q.x,Q.z,ne.uTime.value+.34,.9),c=s.post.comp.uBloom.value,n.t=0,l=performance.now(),s.wake(ad+900)}let T=/^(Shift|Control|Alt|Meta|CapsLock|Escape|Fn|Dead)$/;function R(S){if(n.lit)return w();if(S.type==="keydown"){if(T.test(S.key)||S.metaKey||S.ctrlKey||S.altKey)return;let I=document.activeElement,q=I&&I!==document.body&&I.getBoundingClientRect(),G=q&&q.width&&q.bottom>0&&q.top<innerHeight;return M(G?q.left+q.width/2:void 0,G?q.top+q.height/2:void 0,"key"),w()}if(S.button||S.type==="pointerdown"!=(S.pointerType==="mouse")&&S.type!=="click")return;let O=S.clientX,$=S.clientY;if(S.type==="click"&&!S.detail&&S.target.getBoundingClientRect){let I=S.target.getBoundingClientRect();O=I.left+I.width/2,$=I.top+I.height/2}M(O,$,S.type==="click"&&!S.detail?"key":"press"),w()}let A=["pointerdown","pointerup","click","keydown"],w=()=>{for(let S of A)document.removeEventListener(S,R,!0);removeEventListener("scroll",f)};function f(){!n.lit&&!s&&g()&&(M(void 0,void 0,"scroll"),w())}if(!n.lit){for(let S of A)document.addEventListener(S,R,{capture:!0,passive:!0});addEventListener("scroll",f,{passive:!0})}function E(S){s=S;let O=new We;for(let[$,I]of S.kinds)$.traverse(q=>{let G=q.material;if(!G||!G.isShaderMaterial||G.userData.entry||!/void\s+main\s*\(/.test(G.fragmentShader))return;let[ne,J,Q,N,X]=Sv[I],j=/gl_FragDepth/.test(G.fragmentShader)?"gl_FragDepth":"gl_FragCoord.z";G.userData.entry=!0,G.uniforms={...G.uniforms,...t},G.fragmentShader=G.fragmentShader.replace(/void\s+main\s*\(/,"void enMain(")+_v.replace(/EN_LO/g,Er(ne)).replace(/EN_HI/g,Er(J)).replace(/EN_CREST/g,Er(N)).replace(/EN_EMBER/g,Er(X)).replace(/EN_T/g,Er(Q)).replace(/EN_Z/g,j),G.needsUpdate=!0;let ie=q.onBeforeRender;q.onBeforeRender=function(xe,W,le,...ge){if(t.uEn.value.z<.5){let pe=xe.getRenderTarget();pe?t.uEnRes.value.set(pe.width,pe.height):t.uEnRes.value.copy(xe.getDrawingBufferSize(O)),t.uEnInv.value.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse).invert(),G.uniformsNeedUpdate=!0}ie.call(this,xe,W,le,...ge)}});if(!n.lit){r={value:new k(1,1,1)};let $=new yt(new pi(2,2),new gt({uniforms:{uEn:t.uEn,uEnO:t.uEnO,uTint:r},vertexShader:yv,fragmentShader:Mv,transparent:!0,depthTest:!1,depthWrite:!1,blending:mn}));$.frustumCulled=!1,$.renderOrder=50,S.scene.add($),a=$}g()&&(n.lit=!0,o(),h(),w())}function F(S){let O=t.uEn.value;if(O.z>.5||!s)return;let $=performance.now(),I=S||Math.min(($-l)/1e3,.05);l=$,O.w=s.shared.uTime.value;let q=Math.min(Math.max(scrollY/(innerHeight*od),0),1);q>n.s&&(n.s=S?Math.min(n.s+(q-n.s)*(1-Math.exp(-I*9))+.002,q):q),n.t>=0&&(n.t+=I,s.post.comp.uBloom.value=c*(1+1.3*Math.exp(-Math.pow((n.t-.3)/.16,2)))),O.x=n.t,O.y=n.s,n.s>=.999&&!n.lit&&(n.lit=!0,o(),w(),document.dispatchEvent(new CustomEvent("room:light",{detail:{ms:0,by:"scroll"}})),d("scroll")),(n.t>2.3||n.s>=.999&&n.t<0)&&(n.t>=0&&(s.post.comp.uBloom.value=c),h())}return{enter:E,frame:F,light:M,get lit(){return n.lit},state:()=>({lit:n.lit,t:+n.t.toFixed(3),s:+n.s.toFixed(3),settled:t.uEn.value.z>.5})}}async function cd(i){let e=new Uint8Array(i),t=new DataView(i),n=8,s=0,r=0,a=0,l=0,c=[];for(;n<e.length;){let _=t.getUint32(n),p=String.fromCharCode(e[n+4],e[n+5],e[n+6],e[n+7]);if(p==="IHDR"){if(s=t.getUint32(n+8),r=t.getUint32(n+12),a=e[n+16],l=e[n+17],e[n+20])throw new Error("interlaced png")}else if(p==="IDAT")c.push(e.subarray(n+8,n+8+_));else if(p==="IEND")break;n+=12+_}if(l!==0||a!==16&&a!==8)throw new Error("png16: expected greyscale 8 or 16 bit, got type "+l+" depth "+a);let o=new Uint8Array(await new Response(new Blob(c).stream().pipeThrough(new DecompressionStream("deflate"))).arrayBuffer()),h=a/8,g=s*h,u=new Uint16Array(s*r),d=new Uint8Array(g),x=new Uint8Array(g);for(let _=0,p=0;_<r;_++){let m=o[p++];for(let M=0;M<g;M++){let T=M>=h?d[M-h]:0,R=x[M],A=M>=h?x[M-h]:0,w=o[p++],f=0;if(m===1)f=T;else if(m===2)f=R;else if(m===3)f=T+R>>1;else if(m===4){let E=Math.abs(R-A),F=Math.abs(T-A),S=Math.abs(T+R-2*A);f=E<=F&&E<=S?T:F<=S?R:A}d[M]=w+f&255}if(a===16)for(let M=0;M<s;M++)u[_*s+M]=d[2*M]<<8|d[2*M+1];else for(let M=0;M<s;M++)u[_*s+M]=d[M]*257;x.set(d)}return{width:s,height:r,data:u}}var wv=6,bv=new Ji,Ar=typeof createImageBitmap=="function",Ev=Ar?(async()=>{try{let i=Uint8Array.from(atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAACCAAAAAC86un7AAAADElEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC"),r=>r.charCodeAt(0)),e=await createImageBitmap(new Blob([i],{type:"image/png"}),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),t=document.createElement("canvas");t.width=1,t.height=2;let n=t.getContext("2d");n.drawImage(e,0,0),e.close();let s=n.getImageData(0,0,1,2).data;return s[0]<90&&s[4]>160}catch{return!1}})():Promise.resolve(!1),Bs=async i=>{let e=await fetch(i);if(!e.ok)throw new Error(e.status+" "+i);return e};async function Os(i,{nearest:e=!1,mips:t=!1}={}){let n=null;if(Ar&&!await Ev&&(Ar=!1),Ar){let s=await(await Bs(i)).blob();try{n=new tn(await createImageBitmap(s,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})),n.flipY=!1,n.needsUpdate=!0;let r=n.image;n.onUpdate=()=>{r.close(),n.onUpdate=null}}catch{Ar=!1,n=null}}return n||(n=await bv.loadAsync(i),n.flipY=!0),n.colorSpace=qt,n.generateMipmaps=t,n.minFilter=t?bn:e?St:Pt,n.magFilter=e?St:Pt,n.wrapS=n.wrapT=Rn,n}var Tv=()=>new Promise(i=>setTimeout(i,0));async function ud(i,e,t,n){let s=new Uint16Array(i*e),r=n.near,a=n.far,l=/recip/i.test(n.encoding||""),c=1/a,o=1/r-1/a;for(let g=0;g<e;g++){let u=(e-1-g)*i,d=g*i;for(let x=0;x<i;x++){let _=t(u+x)/65535,p=l?1/(c+_*o):r+_*(a-r);s[d+x]=lr.toHalfFloat(p)}g%60===59&&await Tv()}let h=new fi(s,i,e,Is,jt);return h.generateMipmaps=!0,h.minFilter=bn,h.magFilter=Pt,h.needsUpdate=!0,h.colorSpace=qt,h}var Tr=null;function Av(i,e,t){let n=e.image.width,s=e.image.height,r=new kt(n,s,{format:Is,type:jt,depthBuffer:!1,generateMipmaps:!0,minFilter:bn,magFilter:Pt});if(r.texture.colorSpace=qt,!Tr){let u=new Bt;u.setAttribute("position",new _t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),Tr=new yt(u,new gt({depthTest:!1,depthWrite:!1,uniforms:{t:{value:null},uA:{value:0},uB:{value:1},uRecip:{value:1}},vertexShader:"void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D t; uniform float uA, uB, uRecip; void main(){ vec2 c = floor(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rg*255.0 + 0.5); float v = uA + uB*(c.x*256.0 + c.y)/65535.0; gl_FragColor = vec4(uRecip > 0.5 ? 1.0/v : v, 0.0, 0.0, 1.0); }"})),Tr.frustumCulled=!1}let a=Tr.material.uniforms,l=/recip/i.test(t.encoding||""),c=i.getRenderTarget();a.t.value=e,a.uRecip.value=l?1:0,a.uA.value=l?1/t.far:t.near,a.uB.value=l?1/t.near-1/t.far:t.far-t.near,i.setRenderTarget(r);let o=i.getContext(),h=o.checkFramebufferStatus(o.FRAMEBUFFER)===o.FRAMEBUFFER_COMPLETE;if(h&&i.render(Tr,new mi),i.setRenderTarget(c),a.t.value=null,e.dispose(),!h)return r.dispose(),null;let g=r.texture;return g.addEventListener("dispose",()=>r.dispose()),g}async function Rv(i,e,t){if(t&&e.packing==="rg8"){let s=await Os(i,{nearest:!0}),r=s.image&&s.image.width>0?Av(t,s,e):null;if(r)return r}if(e.packing==="rg8"||/\.webp$/i.test(i)){let s=await createImageBitmap(await(await Bs(i)).blob(),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),r=document.createElement("canvas");r.width=s.width,r.height=s.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0);let l=a.getImageData(0,0,s.width,s.height).data;return ud(s.width,s.height,c=>l[c*4]<<8|l[c*4+1],e)}let n=await cd(await(await Bs(i)).arrayBuffer());return ud(n.width,n.height,s=>n.data[s],e)}async function hd(i,e,t,{small:n=!1,keepMirror:s=!1,lean:r=!1,large:a=!1,renderer:l=null}={}){let c=e.files||{},o=f=>!!c[f],h=f=>i+t+((n||r&&/_(light\d|alpha|masks)$/.test(f))&&c[f].half||a&&c[f].large||c[f].file),g=e.lightGroups&&e.lightGroups.order||[],u=Math.min(Math.ceil(g.length/3),wv),d=(f,E)=>Promise.all(Array.from({length:u},(F,S)=>o(`${f}_light${S+1}`)?Os(h(`${f}_light${S+1}`),{mips:E}):null)),x=e.depth||{near:3,far:80},_=async f=>{let[E,F,S,O,$,I,q]=await Promise.all([d(f),o(f+"_depth")?Rv(h(f+"_depth"),x,l):null,o(f+"_normal")&&!(n&&c[f+"_normal"].late)?Os(h(f+"_normal")):null,o(f+"_tint")&&!(n&&c[f+"_tint"].late)?Os(h(f+"_tint")):null,o(f+"_masks")?Os(h(f+"_masks")):null,o(f+"_alpha")?Os(h(f+"_alpha")):null,null]),G=/^(switch|blade)_?(\d)$/.exec(f);return{name:f,light:E,depth:F,normal:S,tint:O,masks:$,alpha:I,wet:q,rect:G&&e.layers&&e.layers.blade&&e.layers.blade.rect_uv?e.layers.blade.rect_uv:null,wetInMasks:!!(e.masks&&e.masks.A&&/wet/i.test(e.masks.A)),position:G?Number(G[2]):-1}},p=Object.keys(c).filter(f=>/_light1$/.test(f)&&!(n&&c[f].late)).map(f=>f.replace(/_light1$/,"")).filter(f=>f!=="mirror"),m=e.layers&&Array.isArray(e.layers.order)?e.layers.order:null,M=f=>m&&m.includes(f)?m.indexOf(f):/^far/.test(f)?10:/^mid/.test(f)?20:f==="base"?30:/^(switch|blade)_?\d/.test(f)?40:/^(fg|fore)/.test(f)?60:50;p.sort((f,E)=>M(f)-M(E));let[T,R]=await Promise.all([Promise.all(p.map(_)),!s&&o("mirror_light1")?d("mirror",!0):null]),A=T[0]&&T[0].light[0]&&T[0].light[0].image,w=[...T.flatMap(f=>[...f.light,f.depth,f.normal,f.tint,f.masks,f.alpha,f.wet]),...R||[]].filter(Boolean);return{layers:T,mirror:R,textures:w,images:u,size:A?[A.width,A.height]:e.size}}async function dd(i,{phone:e=!1,lean:t=!1,large:n=!1,renderer:s=null}={}){let r=null;if(e){let d=i.replace(/\/$/,"_phone/");r=await Bs(d+"plates.json").then(x=>x.json()).catch(()=>null),r&&(i=d)}r||(r=await(await Bs(i+"plates.json")).json(),e&&r.phone&&(i+=typeof r.phone=="string"?r.phone:"phone/",r=await(await Bs(i+"plates.json")).json()));let a=r.mixes||await fetch(i+"mixes.json").then(d=>d.ok?d.json():null).catch(()=>null),l=r.lightGroups&&r.lightGroups.order||[],c=l.map(d=>(r.lightGroups.scale||{})[d]??1),o=typeof r.half=="string"?r.half:r.half&&r.half.dir,h=Object.values(r.files||{}).some(d=>d.half),g=await hd(i,r,o||"",{small:h,renderer:s}),u=r.camera;return{json:r,mixes:a,groups:l,scale:c,...g,firstBytes:Object.values(r.files||{}).reduce((d,x)=>d+(h?x.halfBytes||x.bytes||0:x.bytes||0),0),full:o||h?()=>hd(i,r,"",{keepMirror:!0,lean:t,large:n,renderer:s}):null,camera:{position:u.position,target:u.target,up:u.up||[0,1,0],vfov:u.vfovDeg,vfovInner:u.vfovNoOverscanDeg||u.vfovDeg,aspect:u.aspect||r.size[0]/r.size[1]},depth:r.depth||{near:3,far:80},bytes:Object.values(r.files||{}).reduce((d,x)=>d+(x.bytes||0),0)}}var es=18,Cv=`
  ${It}
  uniform sampler2D tL0, tL1, tL2, tL3;
  #if NIMG > 4
  uniform sampler2D tL4, tL5;
  #endif
  uniform vec3 uColS[${es}], uColB[${es}], uColI[${es}];      // the three master frames: still, between, in play
  uniform float uScale[${es}], uImages, uExposure, uOld;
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
  }`;function fd(i,e,t){let n=e.camera,s=new Xt(n.vfov,n.aspect,.3,200);s.position.fromArray(n.position),s.up.fromArray(n.up),s.lookAt(new k().fromArray(n.target)),s.updateMatrixWorld(!0),s.updateProjectionMatrix();let r=()=>({value:Array.from({length:es},()=>new k)}),a={...i,uStand:{value:.5},uBusy:{value:0},uFade:{value:n.aspect<.8?1:0},uPoolC:{value:[0,1,2].map(()=>new k)},uPoolH:{value:[0,1,2].map(()=>new k)},uMirrorK:{value:1},uLampCap:{value:Number(new URLSearchParams(location.search).get("cap")||.9)},uMirrorD:{value:9},uColS:r(),uColB:r(),uColI:r(),uOld:{value:parseInt(String(e.json.version||"").replace(/\D+/g,""),10)>=6?0:1},uScale:{value:Array.from({length:es},(_,p)=>e.scale[p]??0)},uImages:{value:e.images},uExposure:{value:1},uPlateVP:{value:new ht().multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse)},uLiveVP:{value:new ht},uLiveVPInv:{value:new ht},uPlatePos:{value:s.position.clone()},uPlateFwd:{value:s.getWorldDirection(new k)}},l=new fi(new Uint8Array([0,0,0,255]),1,1);l.needsUpdate=!0;let c=new fi(new Uint8Array([255,255,255,255]),1,1);c.needsUpdate=!0;let o=(_,p)=>Object.fromEntries((e.images>4?[0,1,2,3,4,5]:[0,1,2,3]).map(m=>[_+m,{value:p&&p[m]||l}])),h=new Bt;h.setAttribute("position",new _t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let g=new en;g.name="plates";let u=(e.layers.find(_=>_.depth)||{}).depth,d=_=>{let p=_.rect?new Je(_.rect[0],1-_.rect[3],_.rect[2],1-_.rect[1]):new Je(0,0,0,0),m=f=>f&&f.image?f.image.height/f.image.width:1,M=!!_.masks,T=e.mirror,R=e.images>4,A={...a,...o("tL",_.light),tDepth:{value:_.depth||u},uRect:{value:p},uOpacity:{value:1},uFar:{value:e.depth.far},uWarpLod:{value:_.alpha&&!_.rect?2.5:5.5},uTexel:{value:new We(1/e.size[0],1/e.size[1])},uHasNormal:{value:_.normal?1:0},..._.alpha?{tAlpha:{value:_.alpha}}:{},...M?{...o("tM",T),tTint:{value:_.tint||c},tMasks:{value:_.masks},tNormal:{value:_.normal||l},tReflL:{value:t.target.texture},uReflVPL:t.uniforms.uReflVP,uRipple:{value:Number(new URLSearchParams(location.search).get("rip")||.8)},uMirrorTall:{value:T&&T[0]?m(T[0])/m(_.light[0]):1}}:{}},w=new yt(h,new gt({uniforms:A,defines:{NIMG:R?6:4,..._.alpha?{ALPHA:1}:{},...M?{GROUND:1}:{}},vertexShader:Iv,fragmentShader:Lv,transparent:!1,depthTest:!0,depthWrite:!0,depthFunc:vs,blending:Ni,blendSrc:Hn,blendDst:xi,blendSrcAlpha:Hn,blendDstAlpha:xi}));w.frustumCulled=!1,w.renderOrder=_.rect?-15:_.alpha?-10:-20,w.name="plate_"+_.name,w.userData.position=_.position,g.add(w)};e.layers.forEach(d);let x=new ht;return{group:g,camera:s,groups:e.groups,common:a,mixes:e.mixes,setSwitch(_){let p=Math.min(Math.max(_,0),1)*4;for(let m of g.children)if(m.userData.position>=0){let M=Math.max(0,1-Math.abs(p-m.userData.position));m.visible=M>.004,m.material.uniforms.uOpacity.value=Math.min(1,M*1.15)}},swap(_){for(let p of _.layers){let m=g.getObjectByName("plate_"+p.name);if(!m){d(p);continue}let M=m.material.uniforms,T=(R,A)=>{let w=M[R].value;M[R].value=A,w&&w!==A&&w!==l&&w!==c&&w!==u&&w.dispose()};p.light.forEach((R,A)=>{R&&T("tL"+A,R)});for(let[R,A]of[["depth","tDepth"],["normal","tNormal"],["masks","tMasks"],["alpha","tAlpha"],["tint","tTint"]])p[R]&&M[A]&&T(A,p[R]);p.normal&&(M.uHasNormal.value=1),_.size&&!p.rect&&M.uTexel.value.set(1/_.size[0],1/_.size[1]),_.mirror&&M.tM0&&_.mirror.forEach((R,A)=>{R&&(M["tM"+A].value=R)})}},fov(_){let p=Math.tan(n.vfovInner*Math.PI/360);return Math.atan(Math.min(p,p*n.aspect/_))*360/Math.PI},update(_,p,m=1){a.uLiveVP.value.multiplyMatrices(_.projectionMatrix,_.matrixWorldInverse),a.uLiveVPInv.value.copy(x.copy(a.uLiveVP.value).invert()),a.uExposure.value=m;for(let M=0;M<e.groups.length&&M<es;M++)p(e.groups[M],a.uColS.value[M],a.uColB.value[M],a.uColI.value[M])}}}var wt=(i,e,t,n)=>({c:[i,e,t],k:n}),pd={ev:1.25,still:{sky:wt(.14,.27,1,.26),strips:wt(.42,.56,1,.34),core:wt(.2,.36,1,.75),mouth:wt(1,.25,.1,.006),lamps:wt(1,.62,.32,.3),lowback:wt(.22,.38,1,.05),accent:wt(.25,.4,1,.3)},between:{sky:wt(.14,.28,1,.24),strips:wt(.55,.58,.95,.24),core:wt(.2,.36,1,.5),burst:wt(1,.3,.07,.9),mouth:wt(1,.2,.2,.09),hot:wt(1,.2,.04,.5),lowback:wt(1,.24,.05,.14),lamps:wt(1,.6,.3,.3),accent:wt(1,.3,.06,.5)},inplay:{sky:wt(.1,.16,.8,.08),strips:wt(1,.62,.4,.14),burst:wt(1,.26,.05,1.7),mouth:wt(1,.14,.03,.45),hot:wt(1,.12,.02,1),lowback:wt(1,.17,.03,.26),blades:wt(1,.3,.06,1),lamps:wt(1,.4,.15,.3),accent:wt(1,.22,.04,.6)}},Dv={still:["still","piano"],between:["between","both","half"],inplay:["inplay","in_play","metal"]},Nv=i=>Array.isArray(i)?{c:i[0],k:i[1]}:{c:i.colour||i.color||i.c,k:i.strength??i.k??1};function md(i,e){if(!(e>=6)||!i)return pd;let t=i.frames||i,n={ev:i.ev??-.9};for(let[s,r]of Object.entries(Dv)){let a=r.map(l=>t[l]).find(Boolean);a&&(n[s]=Object.fromEntries(Object.entries(a.groups||a).filter(([,l])=>l&&typeof l=="object").map(([l,c])=>[l,Nv(c)])))}if(!n.still||!n.inplay)return pd;if(!n.between){n.between={};for(let s of[n.still,n.inplay])for(let r in s){let a=n.between[r];n.between[r]=a?{c:a.c.map((l,c)=>(l*a.k+s[r].c[c]*s[r].k)/(a.k+s[r].k||1)),k:(a.k+s[r].k)*.6}:{c:s[r].c,k:s[r].k*.75}}}for(let s in n.inplay)n.inplay[s].k*=.78;return n.pool={c:[wt(.25,.4,1,.98),wt(.2,.35,1,1.3),wt(.2,.35,1,.05)],h:[wt(1,.3,.06,.01),wt(1,.3,.06,.88),wt(1,.2,.04,1.15)]},n}var Ot=new URLSearchParams(location.search),zt=document.documentElement,ii=document.getElementById("hero-canvas"),gd=i=>document.getElementById(i),Dn=(i,e)=>Ot.has(i)?Number(Ot.get(i)):e,Si=Ot.has("t"),Rr=Ot.has("perf");Si&&zt.classList.add("hero-shot");Ot.has("clean")&&zt.classList.add("hero-clean");var Fv="builderguy.world",Pc="builderguy.still",Uv=i=>{try{return localStorage.getItem(i)}catch{return null}},Ic=(i,e)=>{try{localStorage.setItem(i,e)}catch{}},yd={high:{hiDpr:!0,samples:2,maxPx:41e5,shards:13e4,dust:420,refl:.5,reflShards:.4,bloomLevels:5},mid:{samples:4,dprCap:1.5,maxPx:26e5,shards:56e3,dust:300,refl:.5,reflShards:.4,bloomLevels:5},low:{samples:4,dprCap:2,maxPx:16e5,shards:42e3,dust:160,refl:.5,reflShards:.5,bloomLevels:5}};function Ov(){let i=Ot.get("tier");return i&&yd[i]?i:Math.min(innerWidth,innerHeight)<700||matchMedia("(pointer: coarse)").matches?"low":(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?"mid":"high"}if(!document.querySelector("style[data-room-arriving]")){let i=document.createElement("style");i.dataset.roomArriving="",i.textContent="html.room-arriving{scroll-behavior:auto!important}",document.head.append(i),document.documentElement.classList.add("room-arriving"),setTimeout(()=>document.documentElement.classList.remove("room-arriving"),2500)}var vd="builderguy.lost",Rc=i=>{try{let[e,t]=(sessionStorage.getItem(vd)||"0 0").split(" ").map(Number),n=Date.now()-t<6e5?e:0;return i&&sessionStorage.setItem(vd,n+1+" "+Date.now()),i?n+1:n}catch{return i?9:0}},Bv=()=>{try{let i=navigator.connection;return!!(i&&(i.saveData||/2g|3g/.test(i.effectiveType||"")))}catch{return!1}};try{jh(gd("music-slot"),{base:"./",credit:gd("music-credit")})}catch{}var Ut=nd(zt),xd=ld(zt,{lit:Ot.has("lit")?Ot.get("lit")!=="0":Si||Rr?!0:void 0}),Lc=(i,e,t)=>(document.dispatchEvent(new CustomEvent("room:arrive",{bubbles:!0,detail:{from:i,to:i==="build"?"think":"build",x:e,y:t}})),!1);window.room={link:Lc,touch:()=>!1,strike:()=>!1,show:()=>!1};var _d=-9;function Ho(i){let e=1-i,t=i<=.5?"metal":"piano",n=i<.3?"metal":i>.7?"piano":"both";zt.dataset.world!==n&&(zt.dataset.world=n,n!=="both"&&Ic(Fv,n)),!(Math.abs(i-_d)<.0015)&&(_d=i,zt.style.setProperty("--w",e.toFixed(3)),zt.style.setProperty("--seam",i.toFixed(4)),document.dispatchEvent(new CustomEvent("world",{detail:{w:e,seam:i,world:t,moving:!0,held:n==="both"}})))}var Vo,dM=new Promise(i=>{Vo=i}),Gn=!1;function Cc(i,e){Gn=!!i,e&&Ic(Pc,i?"1":"0"),i?zt.dataset.still="1":delete zt.dataset.still;for(let t of document.querySelectorAll(".still-btn"))t.textContent=i?"Resume motion":"Pause motion";window.dispatchEvent(new CustomEvent("still",{detail:{still:Gn}}))}var Go=!1;function ts(i){if(Go)return;Go=!0,zt.classList.remove("hero-live"),zt.classList.add("hero-still"),Cc(!0,!1),window.room.link=Lc;for(let t of document.querySelectorAll(".still-btn"))i!=="reduced-motion"?t.hidden=!0:t.addEventListener("click",()=>{Ic(Pc,"0"),location.reload()});zt.dataset.hero=i;let e=()=>Ho(Ut.snap().seam);addEventListener("scroll",e,{passive:!0}),addEventListener("resize",e),e(),window.builderguy={state:()=>({still:!0,reason:i,scene:Ut.out.scene}),stage:Ut},Vo(null),window.__ready=!0}function zv(){let i=Uv(Pc),e=matchMedia("(prefers-reduced-motion: reduce)").matches&&!Ot.has("motion");if(Ho(Ut.out.seam),e&&i!=="0"||Ot.has("still"))return ts("reduced-motion");i==="1"&&!Si&&!Rr&&Cc(!0,!1);let t;try{if(!ii||Ot.has("nogl")||!document.createElement("canvas").getContext("webgl2"))throw new Error("no webgl2");if(t=new Ro({canvas:ii,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),!t.extensions.has("EXT_color_buffer_float")&&!t.extensions.has("EXT_color_buffer_half_float"))throw t.dispose(),new Error("no half floats")}catch{return ts("no-webgl")}if(Rc()>2)return t.dispose(),ts("lost");for(let n of document.querySelectorAll(".still-btn"))n.addEventListener("click",()=>{Go||Cc(!Gn,!0)});kv(t).catch(n=>{console.error("[hero]",n),ts("error")})}async function kv(i){let e=Ov(),t={...yd[e]},n=e==="low",s=n&&Rc()>1;s&&Object.assign(t,{samples:2,maxPx:1e6});{let v=i.getContext(),C=v.getInternalformatParameter(v.RENDERBUFFER,v.RGBA16F,v.SAMPLES);t.samples=Math.min(t.samples,C&&C.length?C[0]:0)}i.outputColorSpace=Xi,i.toneMapping=Pn,i.autoClear=!1,i.setClearColor(0,1),i.setPixelRatio(1);let r=0,a=!1,l=()=>{r&&cancelAnimationFrame(r),r=0};ii.addEventListener("webglcontextlost",v=>{v.preventDefault(),!a&&(a=!0,l(),zt.classList.remove("hero-live"),Rc(!0)>2&&ts("lost"))}),ii.addEventListener("webglcontextrestored",()=>{Go||location.reload()}),i.debug.onShaderError=(v,C,V,H)=>{console.error("[hero] shader",v.getProgramInfoLog(C),v.getShaderInfoLog(V),v.getShaderInfoLog(H)),a=!0,l(),ts("shader")};let c="./plates/"+(Ot.get("plates")||"room")+"/",o=innerWidth<innerHeight,h=Math.min(innerWidth,innerHeight)>=700,g=()=>dd(c,{phone:n&&o,lean:n&&!o,large:h,renderer:i}),u=g().catch(()=>new Promise(v=>setTimeout(v,500)).then(g));u.catch(()=>{});let d=Th(),x=0,_=v=>{x=Math.max(x,performance.now()+v)};addEventListener("still",()=>_(300));let p=new qi,m=new Xt(32,1.6,.3,140),M=new k,T=Ih(d,t.shards,7),R=()=>{T.uniforms.uSizeK.value=Math.min(Math.pow(9e4/T.getCount(),.3),1.6)};R();let A=new Promise(v=>new Ji().load("./env.webp",C=>{C.colorSpace=qt,C.wrapS=_s,C.minFilter=bn,C.generateMipmaps=!0,T.uniforms.tEnv.value=C,v(C)},void 0,()=>v(null)));p.add(T.group);let w=Qh(d,{R:2.62,y0:1.72,y1:5.3});p.add(w.group),A.then(v=>w.setEnv(v));let f=Lh(d,4,4);p.add(f.mesh),f.mesh.visible=!1;let E,F=Nh(i,d,t);F.ready.catch(()=>{});try{E=await u}catch(v){return console.warn("[plates]",v&&v.message),i.dispose(),ts("plates")}if(a)return;let S=fd(d,E,f);p.add(S.group),zt.dataset.plates=(E.bytes/1e6).toFixed(2)+" MB";let O=E.camera,$=new k().fromArray(O.position),I=new k().fromArray(O.target),q=[],G=async()=>{if(!E.full||Bv()||s)return;let v=await E.full();if(Si||Rr){v.textures.forEach(C=>i.initTexture(C)),S.swap(v);return}for(let C of v.textures)q.push(()=>i.initTexture(C));q.push(()=>{let C=new Set(S.group.children);S.swap(v),window.__sharp=!0;let V=S.group.children.filter(Z=>!C.has(Z));if(!V.length)return;for(let Z of V)Z.layers.set(31);i.setRenderTarget(F.sceneTarget);let H=new en;H.children=V,i.compileAsync(H,m,p).catch(()=>{}).then(()=>{for(let Z of V)Z.layers.set(0)})})};(Si||Rr)&&(await G().catch(()=>{}),await A);let ne=parseInt(String(E.json.version||"").replace(/\D+/g,""),10)||0,J=md(E.mixes,ne),Q=["still","between","inplay"],N=Ot.get("pm")==="proof",X=Math.pow(2,Dn("ev",J.ev)),j=Dn("live",.8),ie=new k,xe={core:"cold",ringc:"cold",poolc:"cold",burst:"hot",heat:"hot",ringh:"hot",poolh:"hot"},W=/^(lamps|rim|switch|fill|strips)$/,le=null,ge=0,pe=0,se=null,ye=(v,...C)=>{let V=1+.06*Math.sin(d.uTime.value*.5)+.2*ge;for(let H=0;H<3;H++){let Z=J[Q[H]][v],_e=C[H];if(!Z){_e.set(0,0,0);continue}_e.fromArray(Z.c);let be=Z.k;if(!N){let Me=Z.c[0]>Z.c[2],we=Me?le.m:le.p,ke=xe[v];if(!W.test(v)){let Ze=Math.max(we.a[0],we.a[1],we.a[2],.001),st=Math.max(Z.c[0],Z.c[1],Z.c[2]);_e.lerp(ie.fromArray(we.a).multiplyScalar(st/Ze),ke&&Math.min(...Z.c)>.9?0:.28),be*=.45+.55*we.k}ke==="cold"?be*=V*(1+.8*se.state.cold):ke==="hot"?be*=V*(1+.3*pe+.6*se.state.hot):be*=1+(Me?.35*se.state.hot:.3*se.state.cold),ke&&Math.min(...Z.c)>.9&&_e.copy(T.light[ke])}_e.multiplyScalar(be)}},Pe=Dh(d,t.dust);p.add(Pe.mesh),await F.ready;let ve=Uh(.6),Ne=0,Ce=0,De=1,Oe=0;se=sd(d,{camera:m,kick:(v,C)=>{let V=ve.imp[ve.impNext],H=T.uniforms.uOrigin.value;ve.impNext=(ve.impNext+1)%6,V.pos.set(H.x+(v?1.4:-1.4),H.y,H.z),V.vel.set(v?-.2:.2,.05,0),V.t0=ve.t,V.amp=C},tall:O.aspect<.8,big:n?1.6:1,px:()=>F.height/Math.max(Ce,1)}),p.add(se.group),zt.dataset.hero="live",zt.dataset.tier=e;let et=(v,C,V)=>{let H=Math.min(Math.max((V-v)/(C-v),0),1);return H*H*(3-2*H)};n&&window.CSS&&CSS.supports("height","100lvh")&&(ii.style.height="100lvh",ii.style.minHeight="100%");function $e(v){let C=ii.clientWidth||innerWidth,V=ii.clientHeight||innerHeight;if(v!==!0&&C===Ne&&(V===Ce||n&&Math.abs(V-Ce)<140))return;Ne=C,Ce=V,_(400);let H=devicePixelRatio||1,Z=(t.hiDpr?Math.min(Math.max(H,1.5),2):Math.min(H,t.dprCap))*De;Ne*Ce*Z*Z>t.maxPx&&(Z=Math.sqrt(t.maxPx/(Ne*Ce)));let _e=Math.max(2,Math.round(Ne*Z)),be=Math.max(2,Math.round(Ce*Z));i.setSize(_e,be,!1),F.setSize(_e,be),f.setSize(_e*t.refl,be*t.refl),d.uRes.value.set(_e,be),m.aspect=Ne/Ce,Oe=1-et(.62,1.2,m.aspect),m.fov=S.fov(m.aspect),Pe.uniforms.uViewH.value=be,zt.dataset.res=_e+"x"+be}let je=0;addEventListener("resize",()=>{if(!n)return $e();clearTimeout(je),je=setTimeout($e,120)});let Ke=Math.tan(O.vfov*Math.PI/360),ct=Ke*O.aspect,ft=.032,pt=O.aspect<.8?new k(0,3.4,0).project(S.camera).y*Ke:null,B={z:1,x:0,y:0,need:1},Lt=new ht,bt=(v,C)=>.5*(v+C+Math.sqrt((v-C)*(v-C)+.0016));function mt(v,C,V){let H=Math.tan(m.fov*Math.PI/360),Z=ct/(H*m.aspect)*(1-ft),_e=Ke/H*(1-ft);if(pt!==null){let ke=1+(V-1)*.2,Ze=pt/H,st=1-2*(.5-.2*Oe);for(B.z=ke,B.need=0;B.y=st-Ze*B.z,B.need=Math.max(1/Z,(1-B.y)/_e),!(B.z>=B.need-1e-4);)B.z=B.need+.001;B.x=0,m.updateProjectionMatrix(),Lt.set(B.z,0,0,0,0,B.z,0,B.y,0,0,1,0,0,0,0,1),m.projectionMatrix.premultiply(Lt),m.projectionMatrixInverse.copy(m.projectionMatrix).invert();return}let be=2*(v+(.5-v)*Oe)-1,Me=1-2*C,we=Math.max((1+Math.abs(be))/Z,(1+Math.abs(Me))/_e);B.need=we,B.z=Math.max(1+(V-1)*(1-.6*Oe),we)<we+.12?Math.max(bt(1+(V-1)*(1-.6*Oe),we),we):1+(V-1)*(1-.6*Oe),B.x=be,B.y=Me,m.updateProjectionMatrix(),Lt.set(B.z,0,0,be,0,B.z,0,Me,0,0,1,0,0,0,0,1),m.projectionMatrix.premultiply(Lt),m.projectionMatrixInverse.copy(m.projectionMatrix).invert()}let ce={x:0,y:0,sx:0,sy:0,has:!1,down:!1,w:new k,v:new k,pt:-9,fresh:!1,near:!1},Ct=new di,Ye=new un,ze=new k,P=new k,y=new k,K=new k(0,-99,0);function me(v,C,V){return y.set(v,C,.5).unproject(m),Ct.origin.copy(m.position),Ct.direction.copy(y).sub(m.position).normalize(),m.getWorldDirection(ze),Ye.setFromNormalAndCoplanarPoint(ze,T.uniforms.uOrigin.value),Ct.intersectPlane(Ye,V)}let ue=Ut.out.seam,Ee=0,Ae=0,he=0,de=0,Re=v=>v*.5+.5>ue?1:0,z=v=>{if(!v.metal)return;let C=ve.imp[ve.impNext];ve.impNext=(ve.impNext+1)%ve.imp.length,C.pos.set(v.x*.4,v.y,v.z*.4),C.vel.set(Math.cos(v.ang),.2,Math.sin(v.ang)).multiplyScalar(.6),C.t0=ve.t,C.amp=.4+.4*v.amp};function b(v,C){if(Gn||!Ne)return;let V=v.clientX/Ne,H=v.clientY/Ce,Z=V*2-1,_e=1-H*2,be=performance.now()/1e3,Me=Math.max(be-ce.pt,1/240);Ee=Me>.3?0:Math.hypot(v.clientX-Ae,v.clientY-he)/Me,Ae=v.clientX,he=v.clientY,Ee>1400&&(de=1);let we=!Ut.out.dragging&&Ut.out.energy<.35;!(v.target.closest&&v.target.closest("a, button"))&&we&&w.stroke(Z,_e,d.uTime.value,Math.min(Ee/Ne,3),Re,z),(C||we)&&(V<ue?(C||Ee>140)&&se.touch(V,H,C):(C||Ee>700)&&se.strike(V,H,C)),ce.x=Z,ce.y=_e,me(Z,_e,P)&&(ce.has&&Me<.2?(ce.v.copy(P).sub(ce.w).multiplyScalar(1/Me),ce.fresh=!0):ce.v.set(0,0,0),ce.w.copy(P),ce.pt=be,ce.has=!0,ce.near=P.distanceTo(T.uniforms.uOrigin.value)<3.2)}let U={down:!1,x0:0,y0:0,ux:.5,t:0,moved:!1,ok:!1,held:!1,hot:!1,level:0,glow:0},ee=0,oe=!1,D=!1,L=()=>{ee=0,oe=!1,D=!1};function te(v){if(Gn||!Ne||!v.isPrimary)return;let C=v.clientX/Ne,V=v.clientY/Ce;if(Object.assign(U,{down:!0,x0:v.clientX,y0:v.clientY,ux:C,t:0,moved:!1,held:!1,ok:v.clientX>24&&v.clientX<Ne-24&&!Ac(v.target,v.clientX,v.clientY)}),ce.x=C*2-1,ce.y=1-V*2,Ae=v.clientX,he=v.clientY,me(ce.x,ce.y,P)&&(ce.w.copy(P),K.copy(P),ce.v.set(0,0,0),ce.has=!0,ce.pt=performance.now()/1e3,ce.near=P.distanceTo(T.uniforms.uOrigin.value)<3.2,ce.near)){let H=ve.imp[ve.impNext];ve.impNext=(ve.impNext+1)%ve.imp.length,H.pos.copy(P),H.vel.set(0,.12,0),H.t0=ve.t,H.amp=.7}se.feel(C,V,U.ok)}function Y(v,C){C&&U.down&&!U.held&&!U.moved&&!Ut.out.dragging&&b(v,!0),U.down=!1,ce.has&&(ce.pt=Math.min(ce.pt,performance.now()/1e3-1.7))}function fe(v,C){U.glow+=((U.down?1:0)-U.glow)*(1-Math.exp(-v/(U.down?.03:.32))),U.down&&U.ok&&!U.moved&&!C.dragging&&!U.held&&(U.t+=v)>.45&&(U.held=!0,U.hot=U.ux>ue);let V=U.held&&U.down;U.level+=((V?1:0)-U.level)*(1-Math.exp(-v*(V?1.5:1.2))),U.level>.004?(se.hold(U.hot,U.level,V),Ut.push((U.hot?-.13:.13)*U.level)):U.level&&(U.level=0,Ut.push(0)),n&&v>0&&!C.moving&&!U.down?(ee+=v,!oe&&ee>12&&(oe=!0,se.drift()),oe&&ee>18&&!se.busy&&(D=!0)):(C.moving||U.down)&&L()}if(!Si){addEventListener("pointermove",v=>{v.pointerType!=="mouse"&&U.down&&Math.hypot(v.clientX-U.x0,v.clientY-U.y0)>10&&(U.moved=!0),b(v,!1)},{passive:!0}),addEventListener("pointerdown",v=>{v.button||(L(),ce.down=!0,ce.has=!1,w.lift(),v.pointerType==="mouse"?b(v,!0):te(v))},{passive:!0}),addEventListener("pointerup",v=>{v.pointerType!=="mouse"&&ce.down&&Y(v,!0),ce.down=!1},{passive:!0}),addEventListener("pointercancel",v=>{v.pointerType!=="mouse"&&Y(v,!1),ce.down=!1},{passive:!0});for(let v of["scroll","keydown","wheel"])addEventListener(v,L,{passive:!0});Ut.onPass=v=>{Gn||document.hidden||(v.skill?se.show(v.name,""):se.cue(v.side==="build",.6))}}let re=(v,C)=>v.value.fromArray(C),ae=0,Te=0,Xe=0,Fe=Ut.out.pos,Ie=-9,Le=0;function Be(v,C,V){d.uTime.value=v;{let Se=(V.seam-.5)/.4;ue=V.seam+.05*Math.min(Se*Se,1)}let H=1-ue;C>0&&v-Ie>1.05+.6*Math.abs(Math.sin(Le*2.3))&&H>.05&&wr(v)&&(Ie=v,Le++),v<Ie&&(Ie=v-9),pe=Math.exp(-(v-Ie)*5),d.uWorld.value.set((1.22-ue)/1.44,1,0,0),d.uWorld2.value.set(0,.4*pe,0,Le),Te+=((performance.now()/1e3-ce.pt<2.5&&ce.has&&!Si?1:0)-Te)*(1-Math.exp(-C/.25)),fe(C,V),ge+=(Math.min(Math.min(ce.v.length()*.06,1)*Te+.55*V.energy,1)-ge)*(1-Math.exp(-C*3)),Wh(V.light);let Z=Xh(v,ge);le=Z;let _e=Z.p,be=Z.m,Me=_e.k,we=be.k;re(d.uPalA,_e.a),re(d.uPalB,_e.b),re(d.uPalC,_e.c),re(d.uPalMA,be.a),re(d.uPalMB,be.b),re(d.uPalMC,be.c);for(let Se of[d.uPalA,d.uPalB,d.uPalC])Se.value.multiplyScalar(.45+.55*Me);d.uCoreCol.value.fromArray(_e.c).multiplyScalar(Me*(1+.08*Math.sin(v*.5))),d.uCoreCol2.value.fromArray(_e.a).multiplyScalar(Me),d.uCoreCol3.value.fromArray(_e.b).multiplyScalar(Me),d.uCoolCol.value.fromArray(_e.b).lerp(ie.fromArray(_e.a),.6).multiplyScalar(1.5*(.4+.6*Me)),d.uHotCol.value.fromArray(_e.hot).lerp(ie.fromArray(_e.b),.5).multiplyScalar(.7*(.3+.7*Me)),d.uCoreColM.value.fromArray(be.c).multiplyScalar(1.25*we),d.uCoolColM.value.fromArray(be.b),d.uHotColM.value.fromArray(be.a).multiplyScalar((.5+.5*we)*(1+.45*pe)),d.uFogCol.value.set(0,0,0),d.uFogColM.value.set(0,0,0),Si||Yh(Z,H,v),Xe+=C*(.045+.14*H)+(V.pos-Fe)*.42,Fe=V.pos,T.uniforms.uSqueeze.value=0,T.pose(v,Xe),T.uniforms.uOpen.value=Te*(ce.near?1:.3),T.uniforms.uScale.value=1.34-.22*H,T.uniforms.uOrigin.value.y=3.4,d.uLead.value=4.2,d.uLeadP.value=1.9,d.uFlow.value=ve.flow,d.uRate.value=ve.rate*(1+H),d.uCorePos.value.copy(T.uniforms.uOrigin.value),K.y<-50?K.copy(ce.w):K.lerp(ce.w,1-Math.exp(-C/.045)),de*=Math.exp(-C*5);let ke=Math.max(Te,1.5*U.glow)*(1+1.2*de)*(1-.8*V.energy),Ze=et(-.15,.15,ce.x*.5+.5-ue);d.uPtr.value.set(K.x,K.y,K.z,ke),d.uLamp.value[0].set(K.x,K.y,K.z+1.2,.9*ke),d.uLampC.value[0].copy(d.uPalA.value).lerp(d.uHotColM.value,Ze);{let Se=T.light,qe=d.uCoreScr.value.x,At=1-et(-.2,.12,qe-.05-ue),Et=et(-.12,.2,qe+.05-ue);d.uLamp.value[3].set(Se.pos.x-.6*Se.radius,Se.pos.y,Se.pos.z+.5,1.9*At*(.3+.7*Me)),d.uLampC.value[3].copy(Se.cold).multiplyScalar(.55).addScalar(.32),d.uLamp.value[4].set(Se.pos.x+.6*Se.radius,Se.pos.y,Se.pos.z+.5,1.1*Et*(.4+.6*we)*(1+.5*pe)),d.uLampC.value[4].copy(Se.hot)}if(T.setTouch)for(let Se=0;Se<6;Se++){let qe=ve.imp[Se],At=ve.t-qe.t0;T.setTouch(Se,qe.amp>0&&At<5?At:-1,Math.min(qe.amp,1))}ve.heal=1-.5*H;for(let Se=0;Se<6;Se++){let qe=ve.imp[Se];T.uniforms.uImp.value[Se].set(qe.pos.x,qe.pos.y,qe.pos.z,ve.impStrength(Se)),T.uniforms.uImpV.value[Se].copy(qe.vel)}let st=1-Math.exp(-C*2.2);ce.sx+=(ce.x*Te-ce.sx)*st,ce.sy+=(ce.y*Te-ce.sy)*st,Ot.has("nodrift")?m.position.copy($):m.position.set($.x+Math.sin(v*.11)*.05+ce.sx*.08,$.y+Math.sin(v*.083+1.2)*.02+ce.sy*.035,$.z+Math.sin(v*.07+.5)*.06),M.set(I.x+(m.position.x-$.x)*.55,I.y+(m.position.y-$.y)*.4,I.z),m.up.set(0,1,0),m.lookAt(M),m.updateMatrixWorld(!0),mt(Dn("fx",V.fx),Dn("fy",V.fy),Dn("zoom",V.zoom)),d.uCamPos.value.copy(m.position),se.update(v,C,ue,F.height,F.width),F.comp.uHeat.value.copy(se.state.heat),F.comp.uBloomAt.value.copy(se.state.bloom),F.comp.uAspect.value=m.aspect;{let Se=se.state.answer,qe=(n?1.4:1)*Dn("ans",.6);F.comp.uAnswer.value.set(Se.x*qe*(.6+.4*et(.2,.45,ue)),Se.y*qe*(1-.6*et(.55,.8,ue)))}F.comp.uAnswerT.value.copy(se.state.answerT);{let Se=T.light,qe=ie.copy(Se.pos).project(m);ze.set(0,0,-1).applyQuaternion(m.quaternion),F.comp.uLensAt.value.set(qe.x*.5+.5,qe.y*.5+.5,1.5*Se.radius*m.projectionMatrix.elements[5]/(2*12.9),y.copy(Se.pos).sub(m.position).dot(ze))}if(S.common.uBusy.value=d.uRing.value.some(Se=>Se.z>-50&&v-Se.z<4.5)||d.uWave.value.some(Se=>Se.z>-50&&v-Se.z<4.5)?1:0,S.common.uStand.value=.5-(V.seam-.5)*1.6,J.pool)for(let Se=0;Se<3;Se++)for(let[qe,At,Et,Rt]of[["c",S.common.uPoolC,le.p,se.state.cold],["h",S.common.uPoolH,le.m,se.state.hot]]){let Gt=J.pool[qe][Se];At.value[Se].fromArray(Gt.c).multiplyScalar(Gt.k*Dn("pool",25)*(.5+.5*Et.k)*(1+.5*Rt))}S.common.uMirrorK.value=Dn("mk",1),S.common.uMirrorD.value=ne>=6?Dn("md",18):9,S.update(m,ye,X/j),F.comp.uExposure.value=j*(1-.32*Oe*(1-V.free)),S.setSwitch((.9-ue)/.8),Ge(),w.project(m,Ce),m.getWorldDirection(T.uniforms.uViewDir.value),Pe.uniforms.uFocus.value=m.position.distanceTo(T.uniforms.uOrigin.value),Pe.uniforms.uAperture.value=12,Pe.uniforms.uTanHalf.value=Math.tan(m.fov*Math.PI/360)/B.z,Pe.uniforms.uBox0.value.set(m.position.x-9,Math.max(m.position.y-3,.1),m.position.z-16)}let ut=Ot.has("clean")?[]:[...document.querySelectorAll(".scene--both .split__l, .scene--both .split__r, .turn__a, .turn__b")].filter(v=>!v.querySelector(".split__l, .split__r"));function Ge(){let v=F.comp.uWords.value,C=0;for(let V of ut){if(C>5)break;let H=V.getBoundingClientRect();H.width<4||H.bottom<-80||H.top>Ce+80||v[C++].set((H.left+H.width/2)/Ne,(H.top+H.height/2)/Ce,H.width/2/Ne,H.height/2/Ce)}for(;C<6;C++)v[C].z=0}let tt=[T.group,w.group,Pe.mesh,se.group];xd.enter({scene:p,seam:()=>ue,camera:m,core:T,sim:ve,shared:d,post:F,wake:_,kinds:[[T.group,"ring"],[w.group,"strings"],[Pe.mesh,"dust"],[S.group,"room"]]});function lt(){let v=T.getCount(),C=!Ot.has("nolive");Pe.mesh.visible=se.group.visible=!1,S.group.visible=!1,T.group.visible=w.group.visible=C,T.setCount(v*t.reflShards),f.render(i,p,m,M),T.setCount(v),f.mesh.visible=!1,S.group.visible=!0;for(let V of tt)V.visible=C;i.setRenderTarget(F.sceneTarget),i.clear(),i.render(p,m),F.render(m,ae++)}$e(!0);let vt={stage:Ut,sim:ve,core:T,comp:S,lens:B,cross:se,getWorld:()=>1-ue,state:()=>({t:+d.uTime.value.toFixed(3),still:Gn,scene:Ut.out.scene,light:Ut.out.light,seam:+Ut.out.seam.toFixed(4),fx:+Ut.out.fx.toFixed(4),zoom:+B.z.toFixed(4),x:+B.x.toFixed(4),need:+B.need.toFixed(4),energy:+Ut.out.energy.toFixed(3),y:scrollY,res:zt.dataset.res,tier:e,arrivals:se.state.arrivals})};window.builderguy=vt;let sn=v=>(...C)=>Gn||document.hidden?v===se.link?Lc(...C):!1:v(...C);if(Object.assign(window.room,{link:sn(se.link),touch:sn((v,C)=>se.touch(v,C,!0)),strike:sn((v,C)=>se.strike(v,C,!0)),show:sn((v,C)=>se.show(v,C))}),Si){let v=Dn("t",7)||7,C=1/60,V=()=>({...Ut.snap(),...Ot.has("seam")?{seam:Dn("seam")}:{},...Ot.has("light")?{light:Ot.get("light")}:{},energy:0}),H=V();for(let _e=0;_e<v;_e+=C)ve.step(C),Be(_e,C,H);Ho(H.seam);let Z=()=>{H=V(),Be(v,0,H),lt()};for(let _e=0;_e<3;_e++)Z();i.getContext().finish(),zt.classList.add("hero-live"),Vo(vt),window.__draw=Z,window.__grab=()=>(Z(),new Promise(_e=>ii.toBlob(be=>fetch("/__save?name="+encodeURIComponent(Ot.get("grab")||"grab"),{method:"POST",body:be}).then(()=>_e(be.size)),"image/png"))),requestAnimationFrame(()=>requestAnimationFrame(()=>{window.__ready=!0}));return}let Kt=0,fn=0,si=16.7,pn=0,zs=0,ks=0,Tn=Rr?{dts:[],cpu:[],done:!1}:null,Cr=Ot.has("trace")?window.__trace=[]:null;function Hs(v){if(r=requestAnimationFrame(Hs),D&&Kt&&v-Kt<29)return;let C=Kt?Math.min((v-Kt)/1e3,1):1/60;Kt=v;let V=Ut.step(C);if(Ho(V.seam),Gn&&ae>3&&!V.moving&&v>x&&!Tn)return;let H=Gn?0:Math.min(C,.05);fn+=H,ce.fresh&&(!Gn&&ve.pointer(ce.w,ce.v,ce.down,ce.near,1)&&qh(Re(ce.x)?"metal":"piano",fn),ce.fresh=!1),ve.base=(.55+1.3*(1-V.seam)+.9*V.energy)*(1+(U.hot?.9:-.5)*U.level),ve.step(H),xd.frame(H),q.length&&V.energy<.15&&q.shift()();let Z=performance.now();if(Be(fn,H,V),lt(),Cr&&Cr.push([+v.toFixed(1),Math.round(scrollY),+Ut.out.seam.toFixed(5),+B.x.toFixed(5),+B.z.toFixed(5),V.scene,+(performance.now()-Z).toFixed(2),+(B.z-B.need).toFixed(4)]),ae===2&&(zt.classList.add("hero-live"),window.__liveAt=Math.round(performance.now()),setTimeout(()=>G().catch(()=>{}),700)),Tn){++zs>60&&!Tn.done&&(Tn.dts.push(C*1e3),Tn.cpu.push(performance.now()-Z),Tn.dts.length>=Dn("frames",300)&&Wo());return}D||(si+=(Math.min(C*1e3,100)-si)*.05,++zs>150&&ks<4&&!Ot.has("fixed")&&(pn=si>24?pn+C:0,pn>2&&V.energy<.05&&(pn=0,ks++,si=16.7,zs=60,De>.62?(De*=.84,$e(!0)):(T.setCount(T.getCount()*.75),R()))))}function Wo(){Tn.done=!0;let v=i.getContext(),C=new Uint8Array(4),V=40,H=()=>{for(let Me=0;Me<V;Me++)fn+=1/60,ve.step(1/60),Be(fn,1/60,Ut.out),lt();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,C)};H();let Z=performance.now();H(),H();let _e=(performance.now()-Z)/(V*2),be=Me=>{let we=Me.slice().sort((ke,Ze)=>ke-Ze);return{p50:+we[we.length>>1].toFixed(2),p95:+we[Math.floor(we.length*.95)].toFixed(2),max:+we[we.length-1].toFixed(2)}};window.__perf={fullFrameMs:+_e.toFixed(2),frame:be(Tn.dts),script:be(Tn.cpu),res:zt.dataset.res,tier:e,textures:i.info.memory.textures}}if(Ot.has("step")){let v=1e3;window.__step=C=>{v+=C,Hs(v),l()}}let Vs=()=>{Ot.has("step")||!r&&!document.hidden&&!a&&(Kt=0,r=requestAnimationFrame(Hs))};document.addEventListener("visibilitychange",()=>document.hidden?l():Vs()),Ut.measure(),Ut.snap(),Vs(),Vo(vt),ii.dispatchEvent(new CustomEvent("hero:ready",{bubbles:!0,detail:vt})),window.__ready=!0}zv();export{dM as hero};
