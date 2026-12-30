globalThis.PUP_PARTS=new URLSearchParams(self.location.search).get("parts")??"/denparts/";{let t=new URLSearchParams(self.location.search).get("sizes");t&&(globalThis.PUP_SIZES=JSON.parse(t))}globalThis.document??={createElement:()=>new OffscreenCanvas(1,1)};var ji=0,is=1,Fi=2,rs=1,ns=100,ss=204,os=205,ls=0,cs=1,hs=2,Bi=3,ds=4,us=5,fs=6,ps=7,yl=0,oi="attached",_l="detached",ms=300,Ma=1e3,li=1001,Pr=1002,Vi=1003,Ml=1004,wl=1005,Gi=1006,Sl=1007,Ur=1008,bs=1009,Dr=1015,gs=1023,Al=1028,Il=2200,Tl=2201,El=2202,ci=2300,hi=2301,Lr=2302,wa=2400,Sa=2401,Wi=2402,Or=2500,kl=2501,Nl=0,vs=1,Hr=2,Cl=0,qi="",Je="srgb",_t="srgb-linear",xs="linear",jr="srgb",Aa=7680,ys=519,Fr=35044,sa=2e3,Br=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let a=this._listeners;a[t]===void 0&&(a[t]=[]),a[t].indexOf(e)===-1&&a[t].push(e)}hasEventListener(t,e){let a=this._listeners;return a===void 0?!1:a[t]!==void 0&&a[t].indexOf(e)!==-1}removeEventListener(t,e){let a=this._listeners;if(a===void 0)return;let i=a[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let a=e[t.type];if(a!==void 0){t.target=this;let i=a.slice(0);for(let r=0,n=i.length;r<n;r++)i[r].call(this,t);t.target=null}}},et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_s=1234567,ui=Math.PI/180,fi=180/Math.PI;function Mt(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(et[t&255]+et[t>>8&255]+et[t>>16&255]+et[t>>24&255]+"-"+et[e&255]+et[e>>8&255]+"-"+et[e>>16&15|64]+et[e>>24&255]+"-"+et[a&63|128]+et[a>>8&255]+"-"+et[a>>16&255]+et[a>>24&255]+et[i&255]+et[i>>8&255]+et[i>>16&255]+et[i>>24&255]).toLowerCase()}function Re(t,e,a){return Math.max(e,Math.min(a,t))}function Vr(t,e){return(t%e+e)%e}function Rl(t,e,a,i,r){return i+(t-e)*(r-i)/(a-e)}function zl(t,e,a){return t!==e?(a-t)/(e-t):0}function pi(t,e,a){return(1-a)*t+a*e}function Pl(t,e,a,i){return pi(t,e,1-Math.exp(-a*i))}function Ul(t,e=1){return e-Math.abs(Vr(t,e*2)-e)}function Dl(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*(3-2*t))}function Ll(t,e,a){return t<=e?0:t>=a?1:(t=(t-e)/(a-e),t*t*t*(t*(t*6-15)+10))}function Ol(t,e){return t+Math.floor(Math.random()*(e-t+1))}function Hl(t,e){return t+Math.random()*(e-t)}function jl(t){return t*(.5-Math.random())}function Fl(t){t!==void 0&&(_s=t);let e=_s+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bl(t){return t*ui}function Vl(t){return t*fi}function Gl(t){return(t&t-1)===0&&t!==0}function Wl(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function ql(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Xl(t,e,a,i,r){let n=Math.cos,s=Math.sin,o=n(a/2),l=s(a/2),c=n((e+i)/2),h=s((e+i)/2),d=n((e-i)/2),u=s((e-i)/2),f=n((i-e)/2),b=s((i-e)/2);switch(r){case"XYX":t.set(o*h,l*d,l*u,o*c);break;case"YZY":t.set(l*u,o*h,l*d,o*c);break;case"ZXZ":t.set(l*d,l*u,o*h,o*c);break;case"XZX":t.set(o*h,l*b,l*f,o*c);break;case"YXY":t.set(l*f,o*h,l*b,o*c);break;case"ZYZ":t.set(l*b,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function je(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Ia={DEG2RAD:ui,RAD2DEG:fi,generateUUID:Mt,clamp:Re,euclideanModulo:Vr,mapLinear:Rl,inverseLerp:zl,lerp:pi,damp:Pl,pingpong:Ul,smoothstep:Dl,smootherstep:Ll,randInt:Ol,randFloat:Hl,randFloatSpread:jl,seededRandom:Fl,degToRad:Bl,radToDeg:Vl,isPowerOfTwo:Gl,ceilPowerOfTwo:Wl,floorPowerOfTwo:ql,setQuaternionFromProperEuler:Xl,normalize:je,denormalize:wt},Be=class cl{constructor(e=0,a=0){cl.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,i=this.y,r=e.elements;return this.x=r[0]*a+r[3]*i+r[6],this.y=r[1]*a+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=Re(this.x,e.x,a.x),this.y=Re(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=Re(this.x,e,a),this.y=Re(this.y,e,a),this}clampLength(e,a){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let i=this.dot(e)/a;return Math.acos(Re(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,i=this.y-e.y;return a*a+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,i){return this.x=e.x+(a.x-e.x)*i,this.y=e.y+(a.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let i=Math.cos(a),r=Math.sin(a),n=this.x-e.x,s=this.y-e.y;return this.x=n*i-s*r+e.x,this.y=n*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class{constructor(t=0,e=0,a=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=a,this._w=i}static slerpFlat(t,e,a,i,r,n,s){let o=a[i+0],l=a[i+1],c=a[i+2],h=a[i+3],d=r[n+0],u=r[n+1],f=r[n+2],b=r[n+3];if(s===0){t[e+0]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h;return}if(s===1){t[e+0]=d,t[e+1]=u,t[e+2]=f,t[e+3]=b;return}if(h!==b||o!==d||l!==u||c!==f){let p=1-s,_=o*d+l*u+c*f+h*b,x=_>=0?1:-1,m=1-_*_;if(m>Number.EPSILON){let v=Math.sqrt(m),A=Math.atan2(v,_*x);p=Math.sin(p*A)/v,s=Math.sin(s*A)/v}let y=s*x;if(o=o*p+d*y,l=l*p+u*y,c=c*p+f*y,h=h*p+b*y,p===1-s){let v=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=v,l*=v,c*=v,h*=v}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,a,i,r,n){let s=a[i],o=a[i+1],l=a[i+2],c=a[i+3],h=r[n],d=r[n+1],u=r[n+2],f=r[n+3];return t[e]=s*f+c*h+o*u-l*d,t[e+1]=o*f+c*d+l*h-s*u,t[e+2]=l*f+c*u+s*d-o*h,t[e+3]=c*f-s*h-o*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,a,i){return this._x=t,this._y=e,this._z=a,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let a=t._x,i=t._y,r=t._z,n=t._order,s=Math.cos,o=Math.sin,l=s(a/2),c=s(i/2),h=s(r/2),d=o(a/2),u=o(i/2),f=o(r/2);switch(n){case"XYZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"YXZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"ZXY":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"ZYX":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"YZX":this._x=d*c*h+l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h-d*u*f;break;case"XZY":this._x=d*c*h-l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h+d*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let a=e/2,i=Math.sin(a);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,a=e[0],i=e[4],r=e[8],n=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10],d=a+s+h;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(c-o)*u,this._y=(r-l)*u,this._z=(n-i)*u}else if(a>s&&a>h){let u=2*Math.sqrt(1+a-s-h);this._w=(c-o)/u,this._x=.25*u,this._y=(i+n)/u,this._z=(r+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-a-h);this._w=(r-l)/u,this._x=(i+n)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-a-s);this._w=(n-i)/u,this._x=(r+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let a=t.dot(e)+1;return a<1e-8?(a=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=a):(this._x=0,this._y=-t.z,this._z=t.y,this._w=a)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=a),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let a=this.angleTo(t);if(a===0)return this;let i=Math.min(1,e/a);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let a=t._x,i=t._y,r=t._z,n=t._w,s=e._x,o=e._y,l=e._z,c=e._w;return this._x=a*c+n*s+i*l-r*o,this._y=i*c+n*o+r*s-a*l,this._z=r*c+n*l+a*o-i*s,this._w=n*c-a*s-i*o-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let a=this._x,i=this._y,r=this._z,n=this._w,s=n*t._w+a*t._x+i*t._y+r*t._z;if(s<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,s=-s):this.copy(t),s>=1)return this._w=n,this._x=a,this._y=i,this._z=r,this;let o=1-s*s;if(o<=Number.EPSILON){let u=1-e;return this._w=u*n+e*this._w,this._x=u*a+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-e)*c)/l,d=Math.sin(e*c)/l;return this._w=n*h+this._w*d,this._x=a*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,a){return this.copy(t).slerp(e,a)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),a=Math.random(),i=Math.sqrt(1-a),r=Math.sqrt(a);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class hl{constructor(e=0,a=0,i=0){hl.prototype.isVector3=!0,this.x=e,this.y=a,this.z=i}set(e,a,i){return i===void 0&&(i=this.z),this.x=e,this.y=a,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(Ms.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(Ms.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*a+n[3]*i+n[6]*r,this.y=n[1]*a+n[4]*i+n[7]*r,this.z=n[2]*a+n[5]*i+n[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,i=this.y,r=this.z,n=e.elements,s=1/(n[3]*a+n[7]*i+n[11]*r+n[15]);return this.x=(n[0]*a+n[4]*i+n[8]*r+n[12])*s,this.y=(n[1]*a+n[5]*i+n[9]*r+n[13])*s,this.z=(n[2]*a+n[6]*i+n[10]*r+n[14])*s,this}applyQuaternion(e){let a=this.x,i=this.y,r=this.z,n=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),h=2*(o*a-n*r),d=2*(n*i-s*a);return this.x=a+l*c+s*d-o*h,this.y=i+l*h+o*c-n*d,this.z=r+l*d+n*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,i=this.y,r=this.z,n=e.elements;return this.x=n[0]*a+n[4]*i+n[8]*r,this.y=n[1]*a+n[5]*i+n[9]*r,this.z=n[2]*a+n[6]*i+n[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=Re(this.x,e.x,a.x),this.y=Re(this.y,e.y,a.y),this.z=Re(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=Re(this.x,e,a),this.y=Re(this.y,e,a),this.z=Re(this.z,e,a),this}clampLength(e,a){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,i){return this.x=e.x+(a.x-e.x)*i,this.y=e.y+(a.y-e.y)*i,this.z=e.z+(a.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let i=e.x,r=e.y,n=e.z,s=a.x,o=a.y,l=a.z;return this.x=r*l-n*o,this.y=n*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let i=e.dot(this)/a;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gr.copy(this).projectOnVector(e),this.sub(Gr)}reflect(e){return this.sub(Gr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let i=this.dot(e)/a;return Math.acos(Re(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return a*a+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,i){let r=Math.sin(a)*e;return this.x=r*Math.sin(i),this.y=Math.cos(a)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,i){return this.x=e*Math.sin(a),this.y=i,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=i,this.z=r,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,i=Math.sqrt(1-a*a);return this.x=i*Math.cos(e),this.y=a,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gr=new W,Ms=new tt,Ce=class dl{constructor(e,a,i,r,n,s,o,l,c){dl.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,i,r,n,s,o,l,c)}set(e,a,i,r,n,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=a,h[4]=n,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,i=e.elements;return a[0]=i[0],a[1]=i[1],a[2]=i[2],a[3]=i[3],a[4]=i[4],a[5]=i[5],a[6]=i[6],a[7]=i[7],a[8]=i[8],this}extractBasis(e,a,i){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let i=e.elements,r=a.elements,n=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],b=i[8],p=r[0],_=r[3],x=r[6],m=r[1],y=r[4],v=r[7],A=r[2],w=r[5],g=r[8];return n[0]=s*p+o*m+l*A,n[3]=s*_+o*y+l*w,n[6]=s*x+o*v+l*g,n[1]=c*p+h*m+d*A,n[4]=c*_+h*y+d*w,n[7]=c*x+h*v+d*g,n[2]=u*p+f*m+b*A,n[5]=u*_+f*y+b*w,n[8]=u*x+f*v+b*g,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],i=e[1],r=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return a*s*h-a*o*c-i*n*h+i*o*l+r*n*c-r*s*l}invert(){let e=this.elements,a=e[0],i=e[1],r=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*s-o*c,u=o*l-h*n,f=c*n-s*l,b=a*d+i*u+r*f;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/b;return e[0]=d*p,e[1]=(r*c-h*i)*p,e[2]=(o*i-r*s)*p,e[3]=u*p,e[4]=(h*a-r*l)*p,e[5]=(r*n-o*a)*p,e[6]=f*p,e[7]=(i*l-c*a)*p,e[8]=(s*a-i*n)*p,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,i,r,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+a,0,0,1),this}scale(e,a){return this.premultiply(Wr.makeScale(e,a)),this}rotate(e){return this.premultiply(Wr.makeRotation(-e)),this}translate(e,a){return this.premultiply(Wr.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),i=Math.sin(e);return this.set(a,-i,0,i,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,i=e.elements;for(let r=0;r<9;r++)if(a[r]!==i[r])return!1;return!0}fromArray(e,a=0){for(let i=0;i<9;i++)this.elements[i]=e[i+a];return this}toArray(e=[],a=0){let i=this.elements;return e[a]=i[0],e[a+1]=i[1],e[a+2]=i[2],e[a+3]=i[3],e[a+4]=i[4],e[a+5]=i[5],e[a+6]=i[6],e[a+7]=i[7],e[a+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wr=new Ce;function Kl(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function qr(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}var ws={};function Ss(t){t in ws||(ws[t]=!0,console.warn(t))}var As=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Is=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jl(){let t={enabled:!0,workingColorSpace:_t,spaces:{},convert:function(r,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===jr&&(r.r=jt(r.r),r.g=jt(r.g),r.b=jt(r.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[n].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===jr&&(r.r=Ta(r.r),r.g=Ta(r.g),r.b=Ta(r.b))),r},workingToColorSpace:function(r,n){return this.convert(r,this.workingColorSpace,n)},colorSpaceToWorking:function(r,n){return this.convert(r,n,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qi?xs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,n=this.workingColorSpace){return r.fromArray(this.spaces[n].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,n,s){return r.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,n){return Ss("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,n)},toWorkingColorSpace:function(r,n){return Ss("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,n)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[_t]:{primaries:e,whitePoint:i,transfer:xs,toXYZ:As,fromXYZ:Is,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:e,whitePoint:i,transfer:jr,toXYZ:As,fromXYZ:Is,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),t}var ft=Jl();function jt(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Ta(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ea,Yl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let a;if(t instanceof HTMLCanvasElement)a=t;else{Ea===void 0&&(Ea=qr("canvas")),Ea.width=t.width,Ea.height=t.height;let i=Ea.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),a=Ea}return a.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qr("canvas");e.width=t.width,e.height=t.height;let a=e.getContext("2d");a.drawImage(t,0,0,t.width,t.height);let i=a.getImageData(0,0,t.width,t.height),r=i.data;for(let n=0;n<r.length;n++)r[n]=jt(r[n]/255)*255;return a.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let a=0;a<e.length;a++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[a]=Math.floor(jt(e[a]/255)*255):e[a]=jt(e[a]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zl=0,Ql=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zl++}),this.uuid=Mt(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let a={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let n=0,s=i.length;n<s;n++)i[n].isDataTexture?r.push(Xr(i[n].image)):r.push(Xr(i[n]))}else r=Xr(i);a.url=r}return e||(t.images[this.uuid]=a),a}};function Xr(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Yl.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $l=0,Kr=new W,zt=class Rr extends di{constructor(e=Rr.DEFAULT_IMAGE,a=Rr.DEFAULT_MAPPING,i=li,r=li,n=Gi,s=Ur,o=gs,l=bs,c=Rr.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$l++}),this.uuid=Mt(),this.name="",this.source=new Ql(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Kr).x}get height(){return this.source.getSize(Kr).y}get depth(){return this.source.getSize(Kr).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let i=e[a];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let r=this[a];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[a]=i}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),a||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ms)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ma:e.x=e.x-Math.floor(e.x);break;case li:e.x=e.x<0?0:1;break;case Pr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ma:e.y=e.y-Math.floor(e.y);break;case li:e.y=e.y<0?0:1;break;case Pr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};zt.DEFAULT_IMAGE=null,zt.DEFAULT_MAPPING=ms,zt.DEFAULT_ANISOTROPY=1;var ct=class ul{constructor(e=0,a=0,i=0,r=1){ul.prototype.isVector4=!0,this.x=e,this.y=a,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,i,r){return this.x=e,this.y=a,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,i=this.y,r=this.z,n=this.w,s=e.elements;return this.x=s[0]*a+s[4]*i+s[8]*r+s[12]*n,this.y=s[1]*a+s[5]*i+s[9]*r+s[13]*n,this.z=s[2]*a+s[6]*i+s[10]*r+s[14]*n,this.w=s[3]*a+s[7]*i+s[11]*r+s[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,i,r,n,s=e.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],u=s[9],f=s[2],b=s[6],p=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-f)<.01&&Math.abs(u-b)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+f)<.1&&Math.abs(u+b)<.1&&Math.abs(o+d+p-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let x=(o+1)/2,m=(d+1)/2,y=(p+1)/2,v=(l+h)/4,A=(c+f)/4,w=(u+b)/4;return x>m&&x>y?x<.01?(i=0,r=.707106781,n=.707106781):(i=Math.sqrt(x),r=v/i,n=A/i):m>y?m<.01?(i=.707106781,r=0,n=.707106781):(r=Math.sqrt(m),i=v/r,n=w/r):y<.01?(i=.707106781,r=.707106781,n=0):(n=Math.sqrt(y),i=A/n,r=w/n),this.set(i,r,n,a),this}let _=Math.sqrt((b-u)*(b-u)+(c-f)*(c-f)+(h-l)*(h-l));return Math.abs(_)<.001&&(_=1),this.x=(b-u)/_,this.y=(c-f)/_,this.z=(h-l)/_,this.w=Math.acos((o+d+p-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=Re(this.x,e.x,a.x),this.y=Re(this.y,e.y,a.y),this.z=Re(this.z,e.z,a.z),this.w=Re(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=Re(this.x,e,a),this.y=Re(this.y,e,a),this.z=Re(this.z,e,a),this.w=Re(this.w,e,a),this}clampLength(e,a){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Re(i,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,i){return this.x=e.x+(a.x-e.x)*i,this.y=e.y+(a.y-e.y)*i,this.z=e.z+(a.z-e.z)*i,this.w=e.w+(a.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ht=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e+=3)this.expandByPoint(St.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,a=t.count;e<a;e++)this.expandByPoint(St.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,a=t.length;e<a;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let a=St.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(a),this.max.copy(t).add(a),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let a=t.geometry;if(a!==void 0){let r=a.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let n=0,s=r.count;n<s;n++)t.isMesh===!0?t.getVertexPosition(n,St):St.fromBufferAttribute(r,n),St.applyMatrix4(t.matrixWorld),this.expandByPoint(St);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xi.copy(t.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),Xi.copy(a.boundingBox)),Xi.applyMatrix4(t.matrixWorld),this.union(Xi)}let i=t.children;for(let r=0,n=i.length;r<n;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,St),St.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,a;return t.normal.x>0?(e=t.normal.x*this.min.x,a=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,a=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,a+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,a+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,a+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,a+=t.normal.z*this.min.z),e<=-t.constant&&a>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mi),Ki.subVectors(this.max,mi),ka.subVectors(t.a,mi),Na.subVectors(t.b,mi),Ca.subVectors(t.c,mi),Jt.subVectors(Na,ka),Yt.subVectors(Ca,Na),oa.subVectors(ka,Ca);let e=[0,-Jt.z,Jt.y,0,-Yt.z,Yt.y,0,-oa.z,oa.y,Jt.z,0,-Jt.x,Yt.z,0,-Yt.x,oa.z,0,-oa.x,-Jt.y,Jt.x,0,-Yt.y,Yt.x,0,-oa.y,oa.x,0];return!Jr(e,ka,Na,Ca,Ki)||(e=[1,0,0,0,1,0,0,0,1],!Jr(e,ka,Na,Ca,Ki))?!1:(Ji.crossVectors(Jt,Yt),e=[Ji.x,Ji.y,Ji.z],Jr(e,ka,Na,Ca,Ki))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,St).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(St).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ft[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ft[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ft[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ft[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ft[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ft[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ft[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ft[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ft),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ft=[new W,new W,new W,new W,new W,new W,new W,new W],St=new W,Xi=new ht,ka=new W,Na=new W,Ca=new W,Jt=new W,Yt=new W,oa=new W,mi=new W,Ki=new W,Ji=new W,la=new W;function Jr(t,e,a,i,r){for(let n=0,s=t.length-3;n<=s;n+=3){la.fromArray(t,n);let o=r.x*Math.abs(la.x)+r.y*Math.abs(la.y)+r.z*Math.abs(la.z),l=e.dot(la),c=a.dot(la),h=i.dot(la);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ec=new ht,bi=new W,Yr=new W,Pt=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let a=this.center;e!==void 0?a.copy(e):ec.setFromPoints(t).getCenter(a);let i=0;for(let r=0,n=t.length;r<n;r++)i=Math.max(i,a.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let a=this.center.distanceToSquared(t);return e.copy(t),a>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bi.subVectors(t,this.center);let e=bi.lengthSq();if(e>this.radius*this.radius){let a=Math.sqrt(e),i=(a-this.radius)*.5;this.center.addScaledVector(bi,i/a),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bi.copy(t.center).add(Yr)),this.expandByPoint(bi.copy(t.center).sub(Yr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bt=new W,Zr=new W,Yi=new W,Zt=new W,Qr=new W,Zi=new W,$r=new W,Qi=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let a=e.dot(this.direction);return a<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bt.copy(this.origin).addScaledVector(this.direction,e),Bt.distanceToSquared(t))}distanceSqToSegment(t,e,a,i){Zr.copy(t).add(e).multiplyScalar(.5),Yi.copy(e).sub(t).normalize(),Zt.copy(this.origin).sub(Zr);let r=t.distanceTo(e)*.5,n=-this.direction.dot(Yi),s=Zt.dot(this.direction),o=-Zt.dot(Yi),l=Zt.lengthSq(),c=Math.abs(1-n*n),h,d,u,f;if(c>0)if(h=n*o-s,d=n*s-o,f=r*c,h>=0)if(d>=-f)if(d<=f){let b=1/c;h*=b,d*=b,u=h*(h+n*d+2*s)+d*(n*h+d+2*o)+l}else d=r,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d=-r,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;else d<=-f?(h=Math.max(0,-(-n*r+s)),d=h>0?-r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+l):d<=f?(h=0,d=Math.min(Math.max(-r,-o),r),u=d*(d+2*o)+l):(h=Math.max(0,-(n*r+s)),d=h>0?r:Math.min(Math.max(-r,-o),r),u=-h*h+d*(d+2*o)+l);else d=n>0?-r:r,h=Math.max(0,-(n*d+s)),u=-h*h+d*(d+2*o)+l;return a&&a.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Zr).addScaledVector(Yi,d),u}intersectSphere(t,e){Bt.subVectors(t.center,this.origin);let a=Bt.dot(this.direction),i=Bt.dot(Bt)-a*a,r=t.radius*t.radius;if(i>r)return null;let n=Math.sqrt(r-i),s=a-n,o=a+n;return o<0?null:s<0?this.at(o,e):this.at(s,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let a=-(this.origin.dot(t.normal)+t.constant)/e;return a>=0?a:null}intersectPlane(t,e){let a=this.distanceToPlane(t);return a===null?null:this.at(a,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let a,i,r,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(a=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(a=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),c>=0?(r=(t.min.y-d.y)*c,n=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,n=(t.min.y-d.y)*c),a>n||r>i||((r>a||isNaN(a))&&(a=r),(n<i||isNaN(i))&&(i=n),h>=0?(s=(t.min.z-d.z)*h,o=(t.max.z-d.z)*h):(s=(t.max.z-d.z)*h,o=(t.min.z-d.z)*h),a>o||s>i)||((s>a||a!==a)&&(a=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(a>=0?a:i,e)}intersectsBox(t){return this.intersectBox(t,Bt)!==null}intersectTriangle(t,e,a,i,r){Qr.subVectors(e,t),Zi.subVectors(a,t),$r.crossVectors(Qr,Zi);let n=this.direction.dot($r),s;if(n>0){if(i)return null;s=1}else if(n<0)s=-1,n=-n;else return null;Zt.subVectors(this.origin,t);let o=s*this.direction.dot(Zi.crossVectors(Zt,Zi));if(o<0)return null;let l=s*this.direction.dot(Qr.cross(Zt));if(l<0||o+l>n)return null;let c=-s*Zt.dot($r);return c<0?null:this.at(c/n,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class $n{constructor(e,a,i,r,n,s,o,l,c,h,d,u,f,b,p,_){$n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,i,r,n,s,o,l,c,h,d,u,f,b,p,_)}set(e,a,i,r,n,s,o,l,c,h,d,u,f,b,p,_){let x=this.elements;return x[0]=e,x[4]=a,x[8]=i,x[12]=r,x[1]=n,x[5]=s,x[9]=o,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=f,x[7]=b,x[11]=p,x[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $n().fromArray(this.elements)}copy(e){let a=this.elements,i=e.elements;return a[0]=i[0],a[1]=i[1],a[2]=i[2],a[3]=i[3],a[4]=i[4],a[5]=i[5],a[6]=i[6],a[7]=i[7],a[8]=i[8],a[9]=i[9],a[10]=i[10],a[11]=i[11],a[12]=i[12],a[13]=i[13],a[14]=i[14],a[15]=i[15],this}copyPosition(e){let a=this.elements,i=e.elements;return a[12]=i[12],a[13]=i[13],a[14]=i[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,i){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,a,i){return this.set(e.x,a.x,i.x,0,e.y,a.y,i.y,0,e.z,a.z,i.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,i=e.elements,r=1/Ra.setFromMatrixColumn(e,0).length(),n=1/Ra.setFromMatrixColumn(e,1).length(),s=1/Ra.setFromMatrixColumn(e,2).length();return a[0]=i[0]*r,a[1]=i[1]*r,a[2]=i[2]*r,a[3]=0,a[4]=i[4]*n,a[5]=i[5]*n,a[6]=i[6]*n,a[7]=0,a[8]=i[8]*s,a[9]=i[9]*s,a[10]=i[10]*s,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,i=e.x,r=e.y,n=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(n),d=Math.sin(n);if(e.order==="XYZ"){let u=s*h,f=s*d,b=o*h,p=o*d;a[0]=l*h,a[4]=-l*d,a[8]=c,a[1]=f+b*c,a[5]=u-p*c,a[9]=-o*l,a[2]=p-u*c,a[6]=b+f*c,a[10]=s*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,b=c*h,p=c*d;a[0]=u+p*o,a[4]=b*o-f,a[8]=s*c,a[1]=s*d,a[5]=s*h,a[9]=-o,a[2]=f*o-b,a[6]=p+u*o,a[10]=s*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,b=c*h,p=c*d;a[0]=u-p*o,a[4]=-s*d,a[8]=b+f*o,a[1]=f+b*o,a[5]=s*h,a[9]=p-u*o,a[2]=-s*c,a[6]=o,a[10]=s*l}else if(e.order==="ZYX"){let u=s*h,f=s*d,b=o*h,p=o*d;a[0]=l*h,a[4]=b*c-f,a[8]=u*c+p,a[1]=l*d,a[5]=p*c+u,a[9]=f*c-b,a[2]=-c,a[6]=o*l,a[10]=s*l}else if(e.order==="YZX"){let u=s*l,f=s*c,b=o*l,p=o*c;a[0]=l*h,a[4]=p-u*d,a[8]=b*d+f,a[1]=d,a[5]=s*h,a[9]=-o*h,a[2]=-c*h,a[6]=f*d+b,a[10]=u-p*d}else if(e.order==="XZY"){let u=s*l,f=s*c,b=o*l,p=o*c;a[0]=l*h,a[4]=-d,a[8]=c*h,a[1]=u*d+p,a[5]=s*h,a[9]=f*d-b,a[2]=b*d-f,a[6]=o*h,a[10]=p*d+u}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tc,e,ac)}lookAt(e,a,i){let r=this.elements;return pt.subVectors(e,a),pt.lengthSq()===0&&(pt.z=1),pt.normalize(),Qt.crossVectors(i,pt),Qt.lengthSq()===0&&(Math.abs(i.z)===1?pt.x+=1e-4:pt.z+=1e-4,pt.normalize(),Qt.crossVectors(i,pt)),Qt.normalize(),$i.crossVectors(pt,Qt),r[0]=Qt.x,r[4]=$i.x,r[8]=pt.x,r[1]=Qt.y,r[5]=$i.y,r[9]=pt.y,r[2]=Qt.z,r[6]=$i.z,r[10]=pt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let i=e.elements,r=a.elements,n=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],b=i[2],p=i[6],_=i[10],x=i[14],m=i[3],y=i[7],v=i[11],A=i[15],w=r[0],g=r[4],S=r[8],M=r[12],I=r[1],T=r[5],z=r[9],j=r[13],k=r[2],C=r[6],E=r[10],L=r[14],G=r[3],N=r[7],R=r[11],D=r[15];return n[0]=s*w+o*I+l*k+c*G,n[4]=s*g+o*T+l*C+c*N,n[8]=s*S+o*z+l*E+c*R,n[12]=s*M+o*j+l*L+c*D,n[1]=h*w+d*I+u*k+f*G,n[5]=h*g+d*T+u*C+f*N,n[9]=h*S+d*z+u*E+f*R,n[13]=h*M+d*j+u*L+f*D,n[2]=b*w+p*I+_*k+x*G,n[6]=b*g+p*T+_*C+x*N,n[10]=b*S+p*z+_*E+x*R,n[14]=b*M+p*j+_*L+x*D,n[3]=m*w+y*I+v*k+A*G,n[7]=m*g+y*T+v*C+A*N,n[11]=m*S+y*z+v*E+A*R,n[15]=m*M+y*j+v*L+A*D,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],i=e[4],r=e[8],n=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],b=e[3],p=e[7],_=e[11],x=e[15];return b*(+n*l*d-r*c*d-n*o*u+i*c*u+r*o*f-i*l*f)+p*(+a*l*f-a*c*u+n*s*u-r*s*f+r*c*h-n*l*h)+_*(+a*c*d-a*o*f-n*s*d+i*s*f+n*o*h-i*c*h)+x*(-r*o*h-a*l*d+a*o*u+r*s*d-i*s*u+i*l*h)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=a,r[14]=i),this}invert(){let e=this.elements,a=e[0],i=e[1],r=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],b=e[12],p=e[13],_=e[14],x=e[15],m=d*_*c-p*u*c+p*l*f-o*_*f-d*l*x+o*u*x,y=b*u*c-h*_*c-b*l*f+s*_*f+h*l*x-s*u*x,v=h*p*c-b*d*c+b*o*f-s*p*f-h*o*x+s*d*x,A=b*d*l-h*p*l-b*o*u+s*p*u+h*o*_-s*d*_,w=a*m+i*y+r*v+n*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let g=1/w;return e[0]=m*g,e[1]=(p*u*n-d*_*n-p*r*f+i*_*f+d*r*x-i*u*x)*g,e[2]=(o*_*n-p*l*n+p*r*c-i*_*c-o*r*x+i*l*x)*g,e[3]=(d*l*n-o*u*n-d*r*c+i*u*c+o*r*f-i*l*f)*g,e[4]=y*g,e[5]=(h*_*n-b*u*n+b*r*f-a*_*f-h*r*x+a*u*x)*g,e[6]=(b*l*n-s*_*n-b*r*c+a*_*c+s*r*x-a*l*x)*g,e[7]=(s*u*n-h*l*n+h*r*c-a*u*c-s*r*f+a*l*f)*g,e[8]=v*g,e[9]=(b*d*n-h*p*n-b*i*f+a*p*f+h*i*x-a*d*x)*g,e[10]=(s*p*n-b*o*n+b*i*c-a*p*c-s*i*x+a*o*x)*g,e[11]=(h*o*n-s*d*n-h*i*c+a*d*c+s*i*f-a*o*f)*g,e[12]=A*g,e[13]=(h*p*r-b*d*r+b*i*u-a*p*u-h*i*_+a*d*_)*g,e[14]=(b*o*r-s*p*r-b*i*l+a*p*l+s*i*_-a*o*_)*g,e[15]=(s*d*r-h*o*r+h*i*l-a*d*l-s*i*u+a*o*u)*g,this}scale(e){let a=this.elements,i=e.x,r=e.y,n=e.z;return a[0]*=i,a[4]*=r,a[8]*=n,a[1]*=i,a[5]*=r,a[9]*=n,a[2]*=i,a[6]*=r,a[10]*=n,a[3]*=i,a[7]*=r,a[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,i,r))}makeTranslation(e,a,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,i,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,a,-i,0,0,i,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),i=Math.sin(e);return this.set(a,0,i,0,0,1,0,0,-i,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),i=Math.sin(e);return this.set(a,-i,0,0,i,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let i=Math.cos(a),r=Math.sin(a),n=1-i,s=e.x,o=e.y,l=e.z,c=n*s,h=n*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*s,0,c*l-r*o,h*l+r*s,n*l*l+i,0,0,0,0,1),this}makeScale(e,a,i){return this.set(e,0,0,0,0,a,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,a,i,r,n,s){return this.set(1,i,n,0,e,1,s,0,a,r,1,0,0,0,0,1),this}compose(e,a,i){let r=this.elements,n=a._x,s=a._y,o=a._z,l=a._w,c=n+n,h=s+s,d=o+o,u=n*c,f=n*h,b=n*d,p=s*h,_=s*d,x=o*d,m=l*c,y=l*h,v=l*d,A=i.x,w=i.y,g=i.z;return r[0]=(1-(p+x))*A,r[1]=(f+v)*A,r[2]=(b-y)*A,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(u+x))*w,r[6]=(_+m)*w,r[7]=0,r[8]=(b+y)*g,r[9]=(_-m)*g,r[10]=(1-(u+p))*g,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,a,i){let r=this.elements,n=Ra.set(r[0],r[1],r[2]).length(),s=Ra.set(r[4],r[5],r[6]).length(),o=Ra.set(r[8],r[9],r[10]).length();this.determinant()<0&&(n=-n),e.x=r[12],e.y=r[13],e.z=r[14],At.copy(this);let l=1/n,c=1/s,h=1/o;return At.elements[0]*=l,At.elements[1]*=l,At.elements[2]*=l,At.elements[4]*=c,At.elements[5]*=c,At.elements[6]*=c,At.elements[8]*=h,At.elements[9]*=h,At.elements[10]*=h,a.setFromRotationMatrix(At),i.x=n,i.y=s,i.z=o,this}makePerspective(e,a,i,r,n,s,o=sa,l=!1){let c=this.elements,h=2*n/(a-e),d=2*n/(i-r),u=(a+e)/(a-e),f=(i+r)/(i-r),b,p;if(l)b=n/(s-n),p=s*n/(s-n);else if(o===sa)b=-(s+n)/(s-n),p=-2*s*n/(s-n);else if(o===Br)b=-s/(s-n),p=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=b,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,a,i,r,n,s,o=sa,l=!1){let c=this.elements,h=2/(a-e),d=2/(i-r),u=-(a+e)/(a-e),f=-(i+r)/(i-r),b,p;if(l)b=1/(s-n),p=s/(s-n);else if(o===sa)b=-2/(s-n),p=-(s+n)/(s-n);else if(o===Br)b=-1/(s-n),p=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=b,c[14]=p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let a=this.elements,i=e.elements;for(let r=0;r<16;r++)if(a[r]!==i[r])return!1;return!0}fromArray(e,a=0){for(let i=0;i<16;i++)this.elements[i]=e[i+a];return this}toArray(e=[],a=0){let i=this.elements;return e[a]=i[0],e[a+1]=i[1],e[a+2]=i[2],e[a+3]=i[3],e[a+4]=i[4],e[a+5]=i[5],e[a+6]=i[6],e[a+7]=i[7],e[a+8]=i[8],e[a+9]=i[9],e[a+10]=i[10],e[a+11]=i[11],e[a+12]=i[12],e[a+13]=i[13],e[a+14]=i[14],e[a+15]=i[15],e}},Ra=new W,At=new Ue,tc=new W(0,0,0),ac=new W(1,1,1),Qt=new W,$i=new W,pt=new W,Ts=new Ue,Es=new tt,gi=class fl{constructor(e=0,a=0,i=0,r=fl.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,i,r=this._order){return this._x=e,this._y=a,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,i=!0){let r=e.elements,n=r[0],s=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(a){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Re(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,i){return Ts.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ts,a,i)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return Es.setFromEuler(this),this.setFromQuaternion(Es,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var ic=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rc=0,ks=new W,za=new tt,Vt=new Ue,er=new W,vi=new W,nc=new W,sc=new tt,Ns=new W(1,0,0),Cs=new W(0,1,0),Rs=new W(0,0,1),zs={type:"added"},oc={type:"removed"},Pa={type:"childadded",child:null},en={type:"childremoved",child:null},$e=class zr extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rc++}),this.uuid=Mt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zr.DEFAULT_UP.clone();let e=new W,a=new gi,i=new tt,r=new W(1,1,1);function n(){i.setFromEuler(a,!1)}function s(){a.setFromQuaternion(i,void 0,!1)}a._onChange(n),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Ce}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=zr.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return za.setFromAxisAngle(e,a),this.quaternion.multiply(za),this}rotateOnWorldAxis(e,a){return za.setFromAxisAngle(e,a),this.quaternion.premultiply(za),this}rotateX(e){return this.rotateOnAxis(Ns,e)}rotateY(e){return this.rotateOnAxis(Cs,e)}rotateZ(e){return this.rotateOnAxis(Rs,e)}translateOnAxis(e,a){return ks.copy(e).applyQuaternion(this.quaternion),this.position.add(ks.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(Ns,e)}translateY(e){return this.translateOnAxis(Cs,e)}translateZ(e){return this.translateOnAxis(Rs,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vt.copy(this.matrixWorld).invert())}lookAt(e,a,i){e.isVector3?er.copy(e):er.set(e,a,i);let r=this.parent;this.updateWorldMatrix(!0,!1),vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vt.lookAt(vi,er,this.up):Vt.lookAt(er,vi,this.up),this.quaternion.setFromRotationMatrix(Vt),r&&(Vt.extractRotation(r.matrixWorld),za.setFromRotationMatrix(Vt),this.quaternion.premultiply(za.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zs),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(oc),en.child=e,this.dispatchEvent(en),en.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vt.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vt.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vt),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zs),Pa.child=e,this.dispatchEvent(Pa),Pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let i=0,r=this.children.length;i<r;i++){let n=this.children[i].getObjectByProperty(e,a);if(n!==void 0)return n}}getObjectsByProperty(e,a,i=[]){this[e]===a&&i.push(this);let r=this.children;for(let n=0,s=r.length;n<s;n++)r[n].getObjectsByProperty(e,a,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vi,e,nc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vi,sc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let i=0,r=a.length;i<r;i++)a[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let i=0,r=a.length;i<r;i++)a[i].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let i=0,r=a.length;i<r;i++)a[i].updateMatrixWorld(e)}updateWorldMatrix(e,a){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let r=this.children;for(let n=0,s=r.length;n<s;n++)r[n].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",i={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];n(e.shapes,d)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(e.materials,this.material[l]));r.material=o}else r.material=n(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(n(e.animations,l))}}if(a){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),d=s(e.shapes),u=s(e.skeletons),f=s(e.animations),b=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),b.length>0&&(i.nodes=b)}return i.object=r,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};$e.DEFAULT_UP=new W(0,1,0),$e.DEFAULT_MATRIX_AUTO_UPDATE=!0,$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var It=new W,Gt=new W,tn=new W,Wt=new W,Ua=new W,Da=new W,Ps=new W,an=new W,rn=new W,nn=new W,sn=new ct,on=new ct,ln=new ct,xi=class ni{constructor(e=new W,a=new W,i=new W){this.a=e,this.b=a,this.c=i}static getNormal(e,a,i,r){r.subVectors(i,a),It.subVectors(e,a),r.cross(It);let n=r.lengthSq();return n>0?r.multiplyScalar(1/Math.sqrt(n)):r.set(0,0,0)}static getBarycoord(e,a,i,r,n){It.subVectors(r,a),Gt.subVectors(i,a),tn.subVectors(e,a);let s=It.dot(It),o=It.dot(Gt),l=It.dot(tn),c=Gt.dot(Gt),h=Gt.dot(tn),d=s*c-o*o;if(d===0)return n.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,b=(s*h-o*l)*u;return n.set(1-f-b,b,f)}static containsPoint(e,a,i,r){return this.getBarycoord(e,a,i,r,Wt)===null?!1:Wt.x>=0&&Wt.y>=0&&Wt.x+Wt.y<=1}static getInterpolation(e,a,i,r,n,s,o,l){return this.getBarycoord(e,a,i,r,Wt)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Wt.x),l.addScaledVector(s,Wt.y),l.addScaledVector(o,Wt.z),l)}static getInterpolatedAttribute(e,a,i,r,n,s){return sn.setScalar(0),on.setScalar(0),ln.setScalar(0),sn.fromBufferAttribute(e,a),on.fromBufferAttribute(e,i),ln.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(sn,n.x),s.addScaledVector(on,n.y),s.addScaledVector(ln,n.z),s}static isFrontFacing(e,a,i,r){return It.subVectors(i,a),Gt.subVectors(e,a),It.cross(Gt).dot(r)<0}set(e,a,i){return this.a.copy(e),this.b.copy(a),this.c.copy(i),this}setFromPointsAndIndices(e,a,i,r){return this.a.copy(e[a]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,a,i,r){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return It.subVectors(this.c,this.b),Gt.subVectors(this.a,this.b),It.cross(Gt).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return ni.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,i,r,n){return ni.getInterpolation(e,this.a,this.b,this.c,a,i,r,n)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let i=this.a,r=this.b,n=this.c,s,o;Ua.subVectors(r,i),Da.subVectors(n,i),an.subVectors(e,i);let l=Ua.dot(an),c=Da.dot(an);if(l<=0&&c<=0)return a.copy(i);rn.subVectors(e,r);let h=Ua.dot(rn),d=Da.dot(rn);if(h>=0&&d<=h)return a.copy(r);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return s=l/(l-h),a.copy(i).addScaledVector(Ua,s);nn.subVectors(e,n);let f=Ua.dot(nn),b=Da.dot(nn);if(b>=0&&f<=b)return a.copy(n);let p=f*c-l*b;if(p<=0&&c>=0&&b<=0)return o=c/(c-b),a.copy(i).addScaledVector(Da,o);let _=h*b-f*d;if(_<=0&&d-h>=0&&f-b>=0)return Ps.subVectors(n,r),o=(d-h)/(d-h+(f-b)),a.copy(r).addScaledVector(Ps,o);let x=1/(_+p+u);return s=p*x,o=u*x,a.copy(i).addScaledVector(Ua,s).addScaledVector(Da,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Us={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$t={h:0,s:0,l:0},tr={h:0,s:0,l:0};function cn(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var ze=class{constructor(t,e,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,a)}set(t,e,a){if(e===void 0&&a===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,a);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ft.colorSpaceToWorking(this,e),this}setRGB(t,e,a,i=ft.workingColorSpace){return this.r=t,this.g=e,this.b=a,ft.colorSpaceToWorking(this,i),this}setHSL(t,e,a,i=ft.workingColorSpace){if(t=Vr(t,1),e=Re(e,0,1),a=Re(a,0,1),e===0)this.r=this.g=this.b=a;else{let r=a<=.5?a*(1+e):a+e-a*e,n=2*a-r;this.r=cn(n,r,t+1/3),this.g=cn(n,r,t),this.b=cn(n,r,t-1/3)}return ft.colorSpaceToWorking(this,i),this}setStyle(t,e=Je){function a(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,n=i[1],s=i[2];switch(n){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return a(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return a(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return a(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],n=r.length;if(n===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let a=Us[t.toLowerCase()];return a!==void 0?this.setHex(a,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jt(t.r),this.g=jt(t.g),this.b=jt(t.b),this}copyLinearToSRGB(t){return this.r=Ta(t.r),this.g=Ta(t.g),this.b=Ta(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return ft.workingToColorSpace(at.copy(this),t),Math.round(Re(at.r*255,0,255))*65536+Math.round(Re(at.g*255,0,255))*256+Math.round(Re(at.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ft.workingColorSpace){ft.workingToColorSpace(at.copy(this),e);let a=at.r,i=at.g,r=at.b,n=Math.max(a,i,r),s=Math.min(a,i,r),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case a:o=(i-r)/h+(i<r?6:0);break;case i:o=(r-a)/h+2;break;case r:o=(a-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=ft.workingColorSpace){return ft.workingToColorSpace(at.copy(this),e),t.r=at.r,t.g=at.g,t.b=at.b,t}getStyle(t=Je){ft.workingToColorSpace(at.copy(this),t);let e=at.r,a=at.g,i=at.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${a.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(a*255)},${Math.round(i*255)})`}offsetHSL(t,e,a){return this.getHSL($t),this.setHSL($t.h+t,$t.s+e,$t.l+a)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,a){return this.r=t.r+(e.r-t.r)*a,this.g=t.g+(e.g-t.g)*a,this.b=t.b+(e.b-t.b)*a,this}lerpHSL(t,e){this.getHSL($t),t.getHSL(tr);let a=pi($t.h,tr.h,e),i=pi($t.s,tr.s,e),r=pi($t.l,tr.l,e);return this.setHSL(a,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,a=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*a+r[6]*i,this.g=r[1]*e+r[4]*a+r[7]*i,this.b=r[2]*e+r[5]*a+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},at=new ze;ze.NAMES=Us;var lc=0,ca=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lc++}),this.uuid=Mt(),this.name="",this.type="Material",this.blending=rs,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ss,this.blendDst=os,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ys,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let a=t[e];if(a===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(a):i&&i.isVector3&&a&&a.isVector3?i.copy(a):this[e]=a}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(t).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(t).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(t).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(t).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(t).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==rs&&(a.blending=this.blending),this.side!==ji&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==ss&&(a.blendSrc=this.blendSrc),this.blendDst!==os&&(a.blendDst=this.blendDst),this.blendEquation!==ns&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ys&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Aa&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Aa&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Aa&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function i(r){let n=[];for(let s in r){let o=r[s];delete o.metadata,n.push(o)}return n}if(e){let r=i(t.textures),n=i(t.images);r.length>0&&(a.textures=r),n.length>0&&(a.images=n)}return a}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,a=null;if(e!==null){let i=e.length;a=new Array(i);for(let r=0;r!==i;++r)a[r]=e[r].clone()}return this.clippingPlanes=a,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},La=class extends ca{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qe=new W,ar=new Be,cc=0,Xe=class{constructor(t,e,a=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cc++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=a,this.usage=Fr,this.updateRanges=[],this.gpuType=Dr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,a){t*=this.itemSize,a*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[a+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,a=this.count;e<a;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,a=this.count;e<a;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,a=this.count;e<a;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,a=this.count;e<a;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,a=this.count;e<a;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let a=this.array[t*this.itemSize+e];return this.normalized&&(a=wt(a,this.array)),a}setComponent(t,e,a){return this.normalized&&(a=je(a,this.array)),this.array[t*this.itemSize+e]=a,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wt(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wt(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wt(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wt(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,a){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),a=je(a,this.array)),this.array[t+0]=e,this.array[t+1]=a,this}setXYZ(t,e,a,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),a=je(a,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=i,this}setXYZW(t,e,a,i,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),a=je(a,this.array),i=je(i,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=a,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Fr&&(t.usage=this.usage),t}},hn=class extends Xe{constructor(t,e,a){super(new Uint16Array(t),e,a)}},hc=class extends Xe{constructor(t,e,a){super(new Uint32Array(t),e,a)}},it=class extends Xe{constructor(t,e,a){super(new Float32Array(t),e,a)}},dc=0,vt=new Ue,dn=new $e,Oa=new W,mt=new ht,yi=new ht,Ze=new W,Ut=class pl extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dc++}),this.uuid=Mt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kl(e)?hc:hn)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,i=0){this.groups.push({start:e,count:a,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new Ce().getNormalMatrix(e);i.applyNormalMatrix(n),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vt.makeRotationFromQuaternion(e),this.applyMatrix4(vt),this}rotateX(e){return vt.makeRotationX(e),this.applyMatrix4(vt),this}rotateY(e){return vt.makeRotationY(e),this.applyMatrix4(vt),this}rotateZ(e){return vt.makeRotationZ(e),this.applyMatrix4(vt),this}translate(e,a,i){return vt.makeTranslation(e,a,i),this.applyMatrix4(vt),this}scale(e,a,i){return vt.makeScale(e,a,i),this.applyMatrix4(vt),this}lookAt(e){return dn.lookAt(e),dn.updateMatrix(),this.applyMatrix4(dn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let i=[];for(let r=0,n=e.length;r<n;r++){let s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new it(i,3))}else{let i=Math.min(e.length,a.count);for(let r=0;r<i;r++){let n=e[r];a.setXYZ(r,n.x,n.y,n.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ht);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let i=0,r=a.length;i<r;i++){let n=a[i];mt.setFromBufferAttribute(n),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,mt.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,mt.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(mt.min),this.boundingBox.expandByPoint(mt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pt);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(mt.setFromBufferAttribute(e),a)for(let n=0,s=a.length;n<s;n++){let o=a[n];yi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ze.addVectors(mt.min,yi.min),mt.expandByPoint(Ze),Ze.addVectors(mt.max,yi.max),mt.expandByPoint(Ze)):(mt.expandByPoint(yi.min),mt.expandByPoint(yi.max))}mt.getCenter(i);let r=0;for(let n=0,s=e.count;n<s;n++)Ze.fromBufferAttribute(e,n),r=Math.max(r,i.distanceToSquared(Ze));if(a)for(let n=0,s=a.length;n<s;n++){let o=a[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ze.fromBufferAttribute(o,c),l&&(Oa.fromBufferAttribute(e,c),Ze.add(Oa)),r=Math.max(r,i.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=a.position,r=a.normal,n=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xe(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<i.count;S++)o[S]=new W,l[S]=new W;let c=new W,h=new W,d=new W,u=new Be,f=new Be,b=new Be,p=new W,_=new W;function x(S,M,I){c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,M),d.fromBufferAttribute(i,I),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),b.fromBufferAttribute(n,I),h.sub(c),d.sub(c),f.sub(u),b.sub(u);let T=1/(f.x*b.y-b.x*f.y);isFinite(T)&&(p.copy(h).multiplyScalar(b.y).addScaledVector(d,-f.y).multiplyScalar(T),_.copy(d).multiplyScalar(f.x).addScaledVector(h,-b.x).multiplyScalar(T),o[S].add(p),o[M].add(p),o[I].add(p),l[S].add(_),l[M].add(_),l[I].add(_))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let S=0,M=m.length;S<M;++S){let I=m[S],T=I.start,z=I.count;for(let j=T,k=T+z;j<k;j+=3)x(e.getX(j+0),e.getX(j+1),e.getX(j+2))}let y=new W,v=new W,A=new W,w=new W;function g(S){A.fromBufferAttribute(r,S),w.copy(A);let M=o[S];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(w,M);let I=v.dot(l[S])<0?-1:1;s.setXYZW(S,y.x,y.y,y.z,I)}for(let S=0,M=m.length;S<M;++S){let I=m[S],T=I.start,z=I.count;for(let j=T,k=T+z;j<k;j+=3)g(e.getX(j+0)),g(e.getX(j+1)),g(e.getX(j+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xe(new Float32Array(a.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let r=new W,n=new W,s=new W,o=new W,l=new W,c=new W,h=new W,d=new W;if(e)for(let u=0,f=e.count;u<f;u+=3){let b=e.getX(u+0),p=e.getX(u+1),_=e.getX(u+2);r.fromBufferAttribute(a,b),n.fromBufferAttribute(a,p),s.fromBufferAttribute(a,_),h.subVectors(s,n),d.subVectors(r,n),h.cross(d),o.fromBufferAttribute(i,b),l.fromBufferAttribute(i,p),c.fromBufferAttribute(i,_),o.add(h),l.add(h),c.add(h),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,f=a.count;u<f;u+=3)r.fromBufferAttribute(a,u+0),n.fromBufferAttribute(a,u+1),s.fromBufferAttribute(a,u+2),h.subVectors(s,n),d.subVectors(r,n),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,i=e.count;a<i;a++)Ze.fromBufferAttribute(e,a),Ze.normalize(),e.setXYZ(a,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,b=0;for(let p=0,_=l.length;p<_;p++){o.isInterleavedBufferAttribute?f=l[p]*o.data.stride+o.offset:f=l[p]*h;for(let x=0;x<h;x++)u[b++]=c[f++]}return new Xe(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new pl,i=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,i);a.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];a.addGroup(c.start,c.count,c.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,n=!0)}n&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(a))}let n=e.morphAttributes;for(let c in n){let h=[],d=n[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(a));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ds=new Ue,ha=new Qi,ir=new Pt,Ls=new W,rr=new W,nr=new W,sr=new W,un=new W,or=new W,Os=new W,lr=new W,_i=class extends $e{constructor(t=new Ut,e=new La){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let a=t[e[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++){let n=a[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}getVertexPosition(t,e){let a=this.geometry,i=a.attributes.position,r=a.morphAttributes.position,n=a.morphTargetsRelative;e.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(r&&s){or.set(0,0,0);for(let o=0,l=r.length;o<l;o++){let c=s[o],h=r[o];c!==0&&(un.fromBufferAttribute(h,t),n?or.addScaledVector(un,c):or.addScaledVector(un.sub(e),c))}e.add(or)}return e}raycast(t,e){let a=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),ir.copy(a.boundingSphere),ir.applyMatrix4(r),ha.copy(t.ray).recast(t.near),!(ir.containsPoint(ha.origin)===!1&&(ha.intersectSphere(ir,Ls)===null||ha.origin.distanceToSquared(Ls)>(t.far-t.near)**2))&&(Ds.copy(r).invert(),ha.copy(t.ray).applyMatrix4(Ds),!(a.boundingBox!==null&&ha.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(t,e,ha)))}_computeIntersections(t,e,a){let i,r=this.geometry,n=this.material,s=r.index,o=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,h=r.attributes.normal,d=r.groups,u=r.drawRange;if(s!==null)if(Array.isArray(n))for(let f=0,b=d.length;f<b;f++){let p=d[f],_=n[p.materialIndex],x=Math.max(p.start,u.start),m=Math.min(s.count,Math.min(p.start+p.count,u.start+u.count));for(let y=x,v=m;y<v;y+=3){let A=s.getX(y),w=s.getX(y+1),g=s.getX(y+2);i=cr(this,_,t,a,l,c,h,A,w,g),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),b=Math.min(s.count,u.start+u.count);for(let p=f,_=b;p<_;p+=3){let x=s.getX(p),m=s.getX(p+1),y=s.getX(p+2);i=cr(this,n,t,a,l,c,h,x,m,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(o!==void 0)if(Array.isArray(n))for(let f=0,b=d.length;f<b;f++){let p=d[f],_=n[p.materialIndex],x=Math.max(p.start,u.start),m=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=x,v=m;y<v;y+=3){let A=y,w=y+1,g=y+2;i=cr(this,_,t,a,l,c,h,A,w,g),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),b=Math.min(o.count,u.start+u.count);for(let p=f,_=b;p<_;p+=3){let x=p,m=p+1,y=p+2;i=cr(this,n,t,a,l,c,h,x,m,y),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function uc(t,e,a,i,r,n,s,o){let l;if(e.side===is?l=i.intersectTriangle(s,n,r,!0,o):l=i.intersectTriangle(r,n,s,e.side===ji,o),l===null)return null;lr.copy(o),lr.applyMatrix4(t.matrixWorld);let c=a.ray.origin.distanceTo(lr);return c<a.near||c>a.far?null:{distance:c,point:lr.clone(),object:t}}function cr(t,e,a,i,r,n,s,o,l,c){t.getVertexPosition(o,rr),t.getVertexPosition(l,nr),t.getVertexPosition(c,sr);let h=uc(t,e,a,i,rr,nr,sr,Os);if(h){let d=new W;xi.getBarycoord(Os,rr,nr,sr,d),r&&(h.uv=xi.getInterpolatedAttribute(r,o,l,c,d,new Be)),n&&(h.uv1=xi.getInterpolatedAttribute(n,o,l,c,d,new Be)),s&&(h.normal=xi.getInterpolatedAttribute(s,o,l,c,d,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};xi.getNormal(rr,nr,sr,u.normal),h.face=u,h.barycoord=d}return h}var Hs=class ml extends Ut{constructor(e=1,a=1,i=1,r=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:i,widthSegments:r,heightSegments:n,depthSegments:s};let o=this;r=Math.floor(r),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=0,f=0;b("z","y","x",-1,-1,i,a,e,s,n,0),b("z","y","x",1,-1,i,a,-e,s,n,1),b("x","z","y",1,1,e,i,a,r,s,2),b("x","z","y",1,-1,e,i,-a,r,s,3),b("x","y","z",1,-1,e,a,i,r,n,4),b("x","y","z",-1,-1,e,a,-i,r,n,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(d,2));function b(p,_,x,m,y,v,A,w,g,S,M){let I=v/g,T=A/S,z=v/2,j=A/2,k=w/2,C=g+1,E=S+1,L=0,G=0,N=new W;for(let R=0;R<E;R++){let D=R*T-j;for(let P=0;P<C;P++){let B=P*I-z;N[p]=B*m,N[_]=D*y,N[x]=k,c.push(N.x,N.y,N.z),N[p]=0,N[_]=0,N[x]=w>0?1:-1,h.push(N.x,N.y,N.z),d.push(P/g),d.push(1-R/S),L+=1}}for(let R=0;R<S;R++)for(let D=0;D<g;D++){let P=u+D+C*R,B=u+D+C*(R+1),F=u+(D+1)+C*(R+1),$=u+(D+1)+C*R;l.push(P,B,$),l.push(B,F,$),G+=6}o.addGroup(f,G,M),f+=G,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ml(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fc(t){let e={};for(let a in t){e[a]={};for(let i in t[a]){let r=t[a][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][i]=null):e[a][i]=r.clone():Array.isArray(r)?e[a][i]=r.slice():e[a][i]=r}}return e}function dt(t){let e={};for(let a=0;a<t.length;a++){let i=fc(t[a]);for(let r in i)e[r]=i[r]}return e}var js=class extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=sa,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ea=new W,Fs=new Be,Bs=new Be,fn=class extends js{constructor(t=50,e=1,a=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=a,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ui*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fi*2*Math.atan(Math.tan(ui*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,a){ea.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ea.x,ea.y).multiplyScalar(-t/ea.z),ea.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ea.x,ea.y).multiplyScalar(-t/ea.z)}getViewSize(t,e){return this.getViewBounds(t,Fs,Bs),e.subVectors(Bs,Fs)}setViewOffset(t,e,a,i,r,n){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=i,this.view.width=r,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ui*.5*this.fov)/this.zoom,a=2*e,i=this.aspect*a,r=-.5*i,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;r+=n.offsetX*i/o,e-=n.offsetY*a/l,i*=n.width/o,a*=n.height/l}let s=this.filmOffset;s!==0&&(r+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-a,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Mi=class extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}},pc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fr,this.updateRanges=[],this.version=0,this.uuid=Mt()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,a){t*=this.stride,a*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[a+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mt()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(e,this.stride);return a.setUsage(this.usage),a}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mt()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},rt=new W,mc=class bl{constructor(e,a,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=a,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let a=0,i=this.data.count;a<i;a++)rt.fromBufferAttribute(this,a),rt.applyMatrix4(e),this.setXYZ(a,rt.x,rt.y,rt.z);return this}applyNormalMatrix(e){for(let a=0,i=this.count;a<i;a++)rt.fromBufferAttribute(this,a),rt.applyNormalMatrix(e),this.setXYZ(a,rt.x,rt.y,rt.z);return this}transformDirection(e){for(let a=0,i=this.count;a<i;a++)rt.fromBufferAttribute(this,a),rt.transformDirection(e),this.setXYZ(a,rt.x,rt.y,rt.z);return this}getComponent(e,a){let i=this.array[e*this.data.stride+this.offset+a];return this.normalized&&(i=wt(i,this.array)),i}setComponent(e,a,i){return this.normalized&&(i=je(i,this.array)),this.data.array[e*this.data.stride+this.offset+a]=i,this}setX(e,a){return this.normalized&&(a=je(a,this.array)),this.data.array[e*this.data.stride+this.offset]=a,this}setY(e,a){return this.normalized&&(a=je(a,this.array)),this.data.array[e*this.data.stride+this.offset+1]=a,this}setZ(e,a){return this.normalized&&(a=je(a,this.array)),this.data.array[e*this.data.stride+this.offset+2]=a,this}setW(e,a){return this.normalized&&(a=je(a,this.array)),this.data.array[e*this.data.stride+this.offset+3]=a,this}getX(e){let a=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(a=wt(a,this.array)),a}getY(e){let a=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(a=wt(a,this.array)),a}getZ(e){let a=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(a=wt(a,this.array)),a}getW(e){let a=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(a=wt(a,this.array)),a}setXY(e,a,i){return e=e*this.data.stride+this.offset,this.normalized&&(a=je(a,this.array),i=je(i,this.array)),this.data.array[e+0]=a,this.data.array[e+1]=i,this}setXYZ(e,a,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(a=je(a,this.array),i=je(i,this.array),r=je(r,this.array)),this.data.array[e+0]=a,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,a,i,r,n){return e=e*this.data.stride+this.offset,this.normalized&&(a=je(a,this.array),i=je(i,this.array),r=je(r,this.array),n=je(n,this.array)),this.data.array[e+0]=a,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=n,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)a.push(this.data.array[r+n])}return new Xe(new this.array.constructor(a),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new bl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let a=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let n=0;n<this.itemSize;n++)a.push(this.data.array[r+n])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:a,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Vs=new W,Gs=new ct,Ws=new ct,bc=new W,qs=new Ue,hr=new W,pn=new Pt,Xs=new Ue,mn=new Qi,dr=class extends _i{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=oi,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ht),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let a=0;a<e.count;a++)this.getVertexPosition(a,hr),this.boundingBox.expandByPoint(hr)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pt),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let a=0;a<e.count;a++)this.getVertexPosition(a,hr),this.boundingSphere.expandByPoint(hr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let a=this.material,i=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pn.copy(this.boundingSphere),pn.applyMatrix4(i),t.ray.intersectsSphere(pn)!==!1&&(Xs.copy(i).invert(),mn.copy(t.ray).applyMatrix4(Xs),!(this.boundingBox!==null&&mn.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mn)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ct,e=this.geometry.attributes.skinWeight;for(let a=0,i=e.count;a<i;a++){t.fromBufferAttribute(e,a);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(a,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===oi?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===_l?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let a=this.skeleton,i=this.geometry;Gs.fromBufferAttribute(i.attributes.skinIndex,t),Ws.fromBufferAttribute(i.attributes.skinWeight,t),Vs.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let n=Ws.getComponent(r);if(n!==0){let s=Gs.getComponent(r);qs.multiplyMatrices(a.bones[s].matrixWorld,a.boneInverses[s]),e.addScaledVector(bc.copy(Vs).applyMatrix4(qs),n)}}return e.applyMatrix4(this.bindMatrixInverse)}},bn=class extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ks=class extends zt{constructor(t=null,e=1,a=1,i,r,n,s,o,l=Vi,c=Vi,h,d){super(null,n,s,o,l,c,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Js=new Ue,gc=new Ue,Ys=class gl{constructor(e=[],a=[]){this.uuid=Mt(),this.bones=e.slice(0),this.boneInverses=a,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,a=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),a.length===0)this.calculateInverses();else if(e.length!==a.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,a=this.bones.length;e<a;e++){let i=new Ue;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,a=this.bones.length;e<a;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,a=this.bones.length;e<a;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,a=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let n=0,s=e.length;n<s;n++){let o=e[n]?e[n].matrixWorld:gc;Js.multiplyMatrices(o,a[n]),Js.toArray(i,n*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new gl(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let a=new Float32Array(e*e*4);a.set(this.boneMatrices);let i=new Ks(a,e,e,gs,Dr);return i.needsUpdate=!0,this.boneMatrices=a,this.boneTexture=i,this}getBoneByName(e){for(let a=0,i=this.bones.length;a<i;a++){let r=this.bones[a];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,a){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let n=e.bones[i],s=a[n];s===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",n),s=new bn),this.bones.push(s),this.boneInverses.push(new Ue().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let a=this.bones,i=this.boneInverses;for(let r=0,n=a.length;r<n;r++){let s=a[r];e.bones.push(s.uuid);let o=i[r];e.boneInverses.push(o.toArray())}return e}},gn=class extends Xe{constructor(t,e,a,i=1){super(t,e,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ha=new Ue,Zs=new Ue,ur=[],Qs=new ht,vc=new Ue,wi=new _i,Si=new Pt,xc=class extends _i{constructor(t,e,a){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gn(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<a;i++)this.setMatrixAt(i,vc)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ht),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<e;a++)this.getMatrixAt(a,Ha),Qs.copy(t.boundingBox).applyMatrix4(Ha),this.boundingBox.union(Qs)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pt),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<e;a++)this.getMatrixAt(a,Ha),Si.copy(t.boundingSphere).applyMatrix4(Ha),this.boundingSphere.union(Si)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let a=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=a.length+1,n=t*r+1;for(let s=0;s<a.length;s++)a[s]=i[n+s]}raycast(t,e){let a=this.matrixWorld,i=this.count;if(wi.geometry=this.geometry,wi.material=this.material,wi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Si.copy(this.boundingSphere),Si.applyMatrix4(a),t.ray.intersectsSphere(Si)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ha),Zs.multiplyMatrices(a,Ha),wi.matrixWorld=Zs,wi.raycast(t,ur);for(let n=0,s=ur.length;n<s;n++){let o=ur[n];o.instanceId=r,o.object=this,e.push(o)}ur.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new gn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let a=e.morphTargetInfluences,i=a.length+1;this.morphTexture===null&&(this.morphTexture=new Ks(new Float32Array(i*this.count),i,this.count,Al,Dr));let r=this.morphTexture.source.data.data,n=0;for(let l=0;l<a.length;l++)n+=a[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=i*t;r[o]=s,r.set(a,o+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vn=new W,yc=new W,_c=new Ce,ja=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,a,i){return this.normal.set(t,e,a),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,a){let i=vn.subVectors(a,e).cross(yc.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let a=t.delta(vn),i=this.normal.dot(a);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(a,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),a=this.distanceToPoint(t.end);return e<0&&a>0||a<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let a=e||_c.getNormalMatrix(t),i=this.coplanarPoint(vn).applyMatrix4(t),r=this.normal.applyMatrix3(a).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},da=new Pt,Mc=new Be(.5,.5),fr=new W,wc=class{constructor(t=new ja,e=new ja,a=new ja,i=new ja,r=new ja,n=new ja){this.planes=[t,e,a,i,r,n]}set(t,e,a,i,r,n){let s=this.planes;return s[0].copy(t),s[1].copy(e),s[2].copy(a),s[3].copy(i),s[4].copy(r),s[5].copy(n),this}copy(t){let e=this.planes;for(let a=0;a<6;a++)e[a].copy(t.planes[a]);return this}setFromProjectionMatrix(t,e=sa,a=!1){let i=this.planes,r=t.elements,n=r[0],s=r[1],o=r[2],l=r[3],c=r[4],h=r[5],d=r[6],u=r[7],f=r[8],b=r[9],p=r[10],_=r[11],x=r[12],m=r[13],y=r[14],v=r[15];if(i[0].setComponents(l-n,u-c,_-f,v-x).normalize(),i[1].setComponents(l+n,u+c,_+f,v+x).normalize(),i[2].setComponents(l+s,u+h,_+b,v+m).normalize(),i[3].setComponents(l-s,u-h,_-b,v-m).normalize(),a)i[4].setComponents(o,d,p,y).normalize(),i[5].setComponents(l-o,u-d,_-p,v-y).normalize();else if(i[4].setComponents(l-o,u-d,_-p,v-y).normalize(),e===sa)i[5].setComponents(l+o,u+d,_+p,v+y).normalize();else if(e===Br)i[5].setComponents(o,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),da.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),da.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(da)}intersectsSprite(t){da.center.set(0,0,0);let e=Mc.distanceTo(t.center);return da.radius=.7071067811865476+e,da.applyMatrix4(t.matrixWorld),this.intersectsSphere(da)}intersectsSphere(t){let e=this.planes,a=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(a)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let a=0;a<6;a++){let i=e[a];if(fr.x=i.normal.x>0?t.max.x:t.min.x,fr.y=i.normal.y>0?t.max.y:t.min.y,fr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let a=0;a<6;a++)if(e[a].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$s=class extends ca{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pr=new W,mr=new W,eo=new Ue,Ai=new Qi,br=new Pt,xn=new W,to=new W,yn=class extends $e{constructor(t=new Ut,e=new $s){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,a=[0];for(let i=1,r=e.count;i<r;i++)pr.fromBufferAttribute(e,i-1),mr.fromBufferAttribute(e,i),a[i]=a[i-1],a[i]+=pr.distanceTo(mr);t.setAttribute("lineDistance",new it(a,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let a=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,n=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),br.copy(a.boundingSphere),br.applyMatrix4(i),br.radius+=r,t.ray.intersectsSphere(br)===!1)return;eo.copy(i).invert(),Ai.copy(t.ray).applyMatrix4(eo);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=a.index,h=a.attributes.position;if(c!==null){let d=Math.max(0,n.start),u=Math.min(c.count,n.start+n.count);for(let f=d,b=u-1;f<b;f+=l){let p=c.getX(f),_=c.getX(f+1),x=gr(this,t,Ai,o,p,_,f);x&&e.push(x)}if(this.isLineLoop){let f=c.getX(u-1),b=c.getX(d),p=gr(this,t,Ai,o,f,b,u-1);p&&e.push(p)}}else{let d=Math.max(0,n.start),u=Math.min(h.count,n.start+n.count);for(let f=d,b=u-1;f<b;f+=l){let p=gr(this,t,Ai,o,f,f+1,f);p&&e.push(p)}if(this.isLineLoop){let f=gr(this,t,Ai,o,u-1,d,u-1);f&&e.push(f)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let a=t[e[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++){let n=a[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}};function gr(t,e,a,i,r,n,s){let o=t.geometry.attributes.position;if(pr.fromBufferAttribute(o,r),mr.fromBufferAttribute(o,n),a.distanceSqToSegment(pr,mr,xn,to)>i)return;xn.applyMatrix4(t.matrixWorld);let l=e.ray.origin.distanceTo(xn);if(!(l<e.near||l>e.far))return{distance:l,point:to.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}var ao=new W,io=new W,Sc=class extends yn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,a=[];for(let i=0,r=e.count;i<r;i+=2)ao.fromBufferAttribute(e,i),io.fromBufferAttribute(e,i+1),a[i]=i===0?0:a[i-1],a[i+1]=a[i]+ao.distanceTo(io);t.setAttribute("lineDistance",new it(a,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ac=class extends yn{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},ro=class extends ca{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},no=new Ue,_n=new Qi,vr=new Pt,xr=new W,Ic=class extends $e{constructor(t=new Ut,e=new ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let a=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,n=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),vr.copy(a.boundingSphere),vr.applyMatrix4(i),vr.radius+=r,t.ray.intersectsSphere(vr)===!1)return;no.copy(i).invert(),_n.copy(t.ray).applyMatrix4(no);let s=r/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=a.index,c=a.attributes.position;if(l!==null){let h=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let u=h,f=d;u<f;u++){let b=l.getX(u);xr.fromBufferAttribute(c,b),so(xr,b,o,i,t,e,this)}}else{let h=Math.max(0,n.start),d=Math.min(c.count,n.start+n.count);for(let u=h,f=d;u<f;u++)xr.fromBufferAttribute(c,u),so(xr,u,o,i,t,e,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let a=t[e[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++){let n=a[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=i}}}}};function so(t,e,a,i,r,n,s){let o=_n.distanceSqToPoint(t);if(o<a){let l=new W;_n.closestPointToPoint(t,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;n.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:s})}}var Tc=class extends zt{constructor(t,e,a,i,r,n,s,o,l){super(t,e,a,i,r,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ua=class extends ca{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cl,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dt=class extends ua{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function yr(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Ec(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function kc(t){function e(r,n){return t[r]-t[n]}let a=t.length,i=new Array(a);for(let r=0;r!==a;++r)i[r]=r;return i.sort(e),i}function oo(t,e,a){let i=t.length,r=new t.constructor(i);for(let n=0,s=0;s!==i;++n){let o=a[n]*e;for(let l=0;l!==e;++l)r[s++]=t[o+l]}return r}function lo(t,e,a,i){let r=1,n=t[0];for(;n!==void 0&&n[i]===void 0;)n=t[r++];if(n===void 0)return;let s=n[i];if(s!==void 0)if(Array.isArray(s))do s=n[i],s!==void 0&&(e.push(n.time),a.push(...s)),n=t[r++];while(n!==void 0);else if(s.toArray!==void 0)do s=n[i],s!==void 0&&(e.push(n.time),s.toArray(a,a.length)),n=t[r++];while(n!==void 0);else do s=n[i],s!==void 0&&(e.push(n.time),a.push(s)),n=t[r++];while(n!==void 0)}var Ii=class{constructor(t,e,a,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(a),this.sampleValues=e,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,a=this._cachedIndex,i=e[a],r=e[a-1];e:{t:{let n;a:{i:if(!(t<i)){for(let s=a+2;;){if(i===void 0){if(t<r)break i;return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===s)break;if(r=i,i=e[++a],t<i)break t}n=e.length;break a}if(!(t>=r)){let s=e[1];t<s&&(a=2,r=s);for(let o=a-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===o)break;if(i=r,r=e[--a-1],t>=r)break t}n=a,a=0;break a}break e}for(;a<n;){let s=a+n>>>1;t<e[s]?n=s:a=s+1}if(i=e[a],r=e[a-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return a=e.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,r,i)}return this.interpolate_(a,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,a=this.sampleValues,i=this.valueSize,r=t*i;for(let n=0;n!==i;++n)e[n]=a[r+n];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Nc=class extends Ii{constructor(t,e,a,i){super(t,e,a,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wa,endingEnd:wa}}intervalChanged_(t,e,a){let i=this.parameterPositions,r=t-2,n=t+1,s=i[r],o=i[n];if(s===void 0)switch(this.getSettings_().endingStart){case Sa:r=t,s=2*e-a;break;case Wi:r=i.length-2,s=e+i[r]-i[r+1];break;default:r=t,s=a}if(o===void 0)switch(this.getSettings_().endingEnd){case Sa:n=t,o=2*a-e;break;case Wi:n=1,o=a+i[1]-i[0];break;default:n=t-1,o=e}let l=(a-e)*.5,c=this.valueSize;this._weightPrev=l/(e-s),this._weightNext=l/(o-a),this._offsetPrev=r*c,this._offsetNext=n*c}interpolate_(t,e,a,i){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(a-e)/(i-e),b=f*f,p=b*f,_=-d*p+2*d*b-d*f,x=(1+d)*p+(-1.5-2*d)*b+(-.5+d)*f+1,m=(-1-u)*p+(1.5+u)*b+.5*f,y=u*p-u*b;for(let v=0;v!==s;++v)r[v]=_*n[c+v]+x*n[l+v]+m*n[o+v]+y*n[h+v];return r}},co=class extends Ii{constructor(t,e,a,i){super(t,e,a,i)}interpolate_(t,e,a,i){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=(a-e)/(i-e),h=1-c;for(let d=0;d!==s;++d)r[d]=n[l+d]*h+n[o+d]*c;return r}},Cc=class extends Ii{constructor(t,e,a,i){super(t,e,a,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Tt=class{constructor(t,e,a,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=yr(e,this.TimeBufferType),this.values=yr(a,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,a;if(e.toJSON!==this.toJSON)a=e.toJSON(t);else{a={name:t.name,times:yr(t.times,Array),values:yr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(a.interpolation=i)}return a.type=t.ValueTypeName,a}InterpolantFactoryMethodDiscrete(t){return new Cc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Nc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ci:e=this.InterpolantFactoryMethodDiscrete;break;case hi:e=this.InterpolantFactoryMethodLinear;break;case Lr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return console.warn("THREE.KeyframeTrack:",a),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ci;case this.InterpolantFactoryMethodLinear:return hi;case this.InterpolantFactoryMethodSmooth:return Lr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let a=0,i=e.length;a!==i;++a)e[a]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let a=0,i=e.length;a!==i;++a)e[a]*=t}return this}trim(t,e){let a=this.times,i=a.length,r=0,n=i-1;for(;r!==i&&a[r]<t;)++r;for(;n!==-1&&a[n]>e;)--n;if(++n,r!==0||n!==i){r>=n&&(n=Math.max(n,1),r=n-1);let s=this.getValueSize();this.times=a.slice(r,n),this.values=this.values.slice(r*s,n*s)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let a=this.times,i=this.values,r=a.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let n=null;for(let s=0;s!==r;s++){let o=a[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),t=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),t=!1;break}n=o}if(i!==void 0&&Ec(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),a=this.getValueSize(),i=this.getInterpolation()===Lr,r=t.length-1,n=1;for(let s=1;s<r;++s){let o=!1,l=t[s],c=t[s+1];if(l!==c&&(s!==1||l!==t[0]))if(i)o=!0;else{let h=s*a,d=h-a,u=h+a;for(let f=0;f!==a;++f){let b=e[h+f];if(b!==e[d+f]||b!==e[u+f]){o=!0;break}}}if(o){if(s!==n){t[n]=t[s];let h=s*a,d=n*a;for(let u=0;u!==a;++u)e[d+u]=e[h+u]}++n}}if(r>0){t[n]=t[r];for(let s=r*a,o=n*a,l=0;l!==a;++l)e[o+l]=e[s+l];++n}return n!==t.length?(this.times=t.slice(0,n),this.values=e.slice(0,n*a)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),a=this.constructor,i=new a(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Tt.prototype.ValueTypeName="",Tt.prototype.TimeBufferType=Float32Array,Tt.prototype.ValueBufferType=Float32Array,Tt.prototype.DefaultInterpolation=hi;var Fa=class extends Tt{constructor(t,e,a){super(t,e,a)}};Fa.prototype.ValueTypeName="bool",Fa.prototype.ValueBufferType=Array,Fa.prototype.DefaultInterpolation=ci,Fa.prototype.InterpolantFactoryMethodLinear=void 0,Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends Tt{constructor(t,e,a,i){super(t,e,a,i)}};ho.prototype.ValueTypeName="color";var Ba=class extends Tt{constructor(t,e,a,i){super(t,e,a,i)}};Ba.prototype.ValueTypeName="number";var Rc=class extends Ii{constructor(t,e,a,i){super(t,e,a,i)}interpolate_(t,e,a,i){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(a-e)/(i-e),l=t*s;for(let c=l+s;l!==c;l+=4)tt.slerpFlat(r,0,n,l-s,n,l,o);return r}},Va=class extends Tt{constructor(t,e,a,i){super(t,e,a,i)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};Va.prototype.ValueTypeName="quaternion",Va.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Tt{constructor(t,e,a){super(t,e,a)}};Ga.prototype.ValueTypeName="string",Ga.prototype.ValueBufferType=Array,Ga.prototype.DefaultInterpolation=ci,Ga.prototype.InterpolantFactoryMethodLinear=void 0,Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Tt{constructor(t,e,a,i){super(t,e,a,i)}};Wa.prototype.ValueTypeName="vector";var Mn=class{constructor(t="",e=-1,a=[],i=Or){this.name=t,this.tracks=a,this.duration=e,this.blendMode=i,this.uuid=Mt(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],a=t.tracks,i=1/(t.fps||1);for(let n=0,s=a.length;n!==s;++n)e.push(Pc(a[n]).scale(i));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],a=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,n=a.length;r!==n;++r)e.push(Tt.toJSON(a[r]));return i}static CreateFromMorphTargetSequence(t,e,a,i){let r=e.length,n=[];for(let s=0;s<r;s++){let o=[],l=[];o.push((s+r-1)%r,s,(s+1)%r),l.push(0,1,0);let c=kc(o);o=oo(o,1,c),l=oo(l,1,c),!i&&o[0]===0&&(o.push(r),l.push(l[0])),n.push(new Ba(".morphTargetInfluences["+e[s].name+"]",o,l).scale(1/a))}return new this(t,-1,n)}static findByName(t,e){let a=t;if(!Array.isArray(t)){let i=t;a=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<a.length;i++)if(a[i].name===e)return a[i];return null}static CreateClipsFromMorphTargetSequences(t,e,a){let i={},r=/^([\w-]*?)([\d]+)$/;for(let s=0,o=t.length;s<o;s++){let l=t[s],c=l.name.match(r);if(c&&c.length>1){let h=c[1],d=i[h];d||(i[h]=d=[]),d.push(l)}}let n=[];for(let s in i)n.push(this.CreateFromMorphTargetSequence(s,i[s],e,a));return n}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let a=function(c,h,d,u,f){if(d.length!==0){let b=[],p=[];lo(d,b,p,u),b.length!==0&&f.push(new c(h,b,p))}},i=[],r=t.name||"default",n=t.fps||30,s=t.blendMode,o=t.length||-1,l=t.hierarchy||[];for(let c=0;c<l.length;c++){let h=l[c].keys;if(!(!h||h.length===0))if(h[0].morphTargets){let d={},u;for(u=0;u<h.length;u++)if(h[u].morphTargets)for(let f=0;f<h[u].morphTargets.length;f++)d[h[u].morphTargets[f]]=-1;for(let f in d){let b=[],p=[];for(let _=0;_!==h[u].morphTargets.length;++_){let x=h[u];b.push(x.time),p.push(x.morphTarget===f?1:0)}i.push(new Ba(".morphTargetInfluence["+f+"]",b,p))}o=d.length*n}else{let d=".bones["+e[c].name+"]";a(Wa,d+".position",h,"pos",i),a(Va,d+".quaternion",h,"rot",i),a(Wa,d+".scale",h,"scl",i)}}return i.length===0?null:new this(r,o,i,s)}resetDuration(){let t=this.tracks,e=0;for(let a=0,i=t.length;a!==i;++a){let r=this.tracks[a];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let a=0;a<this.tracks.length;a++)t.push(this.tracks[a].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function zc(t){switch(t.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ba;case"vector":case"vector2":case"vector3":case"vector4":return Wa;case"color":return ho;case"quaternion":return Va;case"bool":case"boolean":return Fa;case"string":return Ga}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+t)}function Pc(t){if(t.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zc(t.type);if(t.times===void 0){let a=[],i=[];lo(t.keys,a,i,"value"),t.times=a,t.values=i}return e.parse!==void 0?e.parse(t):new e(t.name,t.times,t.values,t.interpolation)}var qt={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(this.files[t]=e)},get:function(t){if(this.enabled!==!1)return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}},Uc=class{constructor(t,e,a){let i=this,r=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=a,this.abortController=new AbortController,this.itemStart=function(c){s++,r===!1&&i.onStart!==void 0&&i.onStart(c,n,s),r=!0},this.itemEnd=function(c){n++,i.onProgress!==void 0&&i.onProgress(c,n,s),n===s&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],f=l[h+1];if(u.global&&(u.lastIndex=0),u.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Dc=new Uc,qa=class{constructor(t){this.manager=t!==void 0?t:Dc,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let a=this;return new Promise(function(i,r){a.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xt={},Lc=class extends Error{constructor(t,e){super(t),this.response=e}},uo=class extends qa{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,a,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=qt.get(`file:${t}`);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Xt[t]!==void 0){Xt[t].push({onLoad:e,onProgress:a,onError:i});return}Xt[t]=[],Xt[t].push({onLoad:e,onProgress:a,onError:i});let n=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),s=this.mimeType,o=this.responseType;fetch(n).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let c=Xt[t],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,f=u!==0,b=0,p=new ReadableStream({start(_){x();function x(){h.read().then(({done:m,value:y})=>{if(m)_.close();else{b+=y.byteLength;let v=new ProgressEvent("progress",{lengthComputable:f,loaded:b,total:u});for(let A=0,w=c.length;A<w;A++){let g=c[A];g.onProgress&&g.onProgress(v)}_.enqueue(y),x()}},m=>{_.error(m)})}}});return new Response(p)}else throw new Lc(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(o){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(c=>new DOMParser().parseFromString(c,s));case"json":return l.json();default:if(s==="")return l.text();{let c=/charset="?([^;"\s]*)"?/i.exec(s),h=c&&c[1]?c[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(u=>d.decode(u))}}}).then(l=>{qt.add(`file:${t}`,l);let c=Xt[t];delete Xt[t];for(let h=0,d=c.length;h<d;h++){let u=c[h];u.onLoad&&u.onLoad(l)}}).catch(l=>{let c=Xt[t];if(c===void 0)throw this.manager.itemError(t),l;delete Xt[t];for(let h=0,d=c.length;h<d;h++){let u=c[h];u.onError&&u.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Xa=new WeakMap,Oc=class extends qa{constructor(t){super(t)}load(t,e,a,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,n=qt.get(`image:${t}`);if(n!==void 0){if(n.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(n),r.manager.itemEnd(t)},0);else{let h=Xa.get(n);h===void 0&&(h=[],Xa.set(n,h)),h.push({onLoad:e,onError:i})}return n}let s=qr("img");function o(){c(),e&&e(this);let h=Xa.get(this)||[];for(let d=0;d<h.length;d++){let u=h[d];u.onLoad&&u.onLoad(this)}Xa.delete(this),r.manager.itemEnd(t)}function l(h){c(),i&&i(h),qt.remove(`image:${t}`);let d=Xa.get(this)||[];for(let u=0;u<d.length;u++){let f=d[u];f.onError&&f.onError(h)}Xa.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){s.removeEventListener("load",o,!1),s.removeEventListener("error",l,!1)}return s.addEventListener("load",o,!1),s.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(s.crossOrigin=this.crossOrigin),qt.add(`image:${t}`,s),r.manager.itemStart(t),s.src=t,s}},fo=class extends qa{constructor(t){super(t)}load(t,e,a,i){let r=new zt,n=new Oc(this.manager);return n.setCrossOrigin(this.crossOrigin),n.setPath(this.path),n.load(t,function(s){r.image=s,r.needsUpdate=!0,e!==void 0&&e(r)},a,i),r}},wn=class extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Sn=new Ue,po=new W,mo=new W,An=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=bs,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,a=this.matrix;po.setFromMatrixPosition(t.matrixWorld),e.position.copy(po),mo.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(mo),e.updateMatrixWorld(),Sn.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sn,e.coordinateSystem,e.reversedDepth),e.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Sn)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hc=class extends An{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,a=fi*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(a!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=a,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},jc=class extends wn{constructor(t,e,a=0,i=Math.PI/3,r=0,n=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.distance=a,this.angle=i,this.penumbra=r,this.decay=n,this.map=null,this.shadow=new Hc}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},bo=new Ue,Ti=new W,In=new W,Fc=class extends An{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(t,e=0){let a=this.camera,i=this.matrix,r=t.distance||a.far;r!==a.far&&(a.far=r,a.updateProjectionMatrix()),Ti.setFromMatrixPosition(t.matrixWorld),a.position.copy(Ti),In.copy(a.position),In.add(this._cubeDirections[e]),a.up.copy(this._cubeUps[e]),a.lookAt(In),a.updateMatrixWorld(),i.makeTranslation(-Ti.x,-Ti.y,-Ti.z),bo.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bo,a.coordinateSystem,a.reversedDepth)}},Bc=class extends wn{constructor(t,e,a=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=i,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},go=class extends js{constructor(t=-1,e=1,a=1,i=-1,r=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=a,this.bottom=i,this.near=r,this.far=n,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,a,i,r,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=a,this.view.offsetY=i,this.view.width=r,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=a-t,n=a+t,s=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,n=r+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(r,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends An{constructor(){super(new go(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gc=class extends wn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Vc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ei=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Tn=new WeakMap,vo=class extends qa{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,a,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,n=qt.get(`image-bitmap:${t}`);if(n!==void 0){if(r.manager.itemStart(t),n.then){n.then(l=>{if(Tn.has(n)===!0)i&&i(Tn.get(n)),r.manager.itemError(t),r.manager.itemEnd(t);else return e&&e(l),r.manager.itemEnd(t),l});return}return setTimeout(function(){e&&e(n),r.manager.itemEnd(t)},0),n}let s={};s.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",s.headers=this.requestHeader,s.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let o=fetch(t,s).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return qt.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Tn.set(o,l),qt.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});qt.add(`image-bitmap:${t}`,o),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Wc=class{constructor(t,e,a){this.binding=t,this.valueSize=a;let i,r,n;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,n=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(a*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,n=this._setAdditiveIdentityOther,this.buffer=new Array(a*5);break;default:i=this._lerp,r=this._lerpAdditive,n=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(a*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=n,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let a=this.buffer,i=this.valueSize,r=t*i+i,n=this.cumulativeWeight;if(n===0){for(let s=0;s!==i;++s)a[r+s]=a[s];n=e}else{n+=e;let s=e/n;this._mixBufferRegion(a,r,0,s,i)}this.cumulativeWeight=n}accumulateAdditive(t){let e=this.buffer,a=this.valueSize,i=a*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,a),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,a=this.buffer,i=t*e+e,r=this.cumulativeWeight,n=this.cumulativeWeightAdditive,s=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let o=e*this._origIndex;this._mixBufferRegion(a,i,o,1-r,e)}n>0&&this._mixBufferRegionAdditive(a,i,this._addIndex*e,1,e);for(let o=e,l=e+e;o!==l;++o)if(a[o]!==a[o+e]){s.setValue(a,i);break}}saveOriginalState(){let t=this.binding,e=this.buffer,a=this.valueSize,i=a*this._origIndex;t.getValue(e,i);for(let r=a,n=i;r!==n;++r)e[r]=e[i+r%a];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let a=t;a<e;a++)this.buffer[a]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let a=0;a<this.valueSize;a++)this.buffer[e+a]=this.buffer[t+a]}_select(t,e,a,i,r){if(i>=.5)for(let n=0;n!==r;++n)t[e+n]=t[a+n]}_slerp(t,e,a,i){tt.slerpFlat(t,e,t,e,t,a,i)}_slerpAdditive(t,e,a,i,r){let n=this._workIndex*r;tt.multiplyQuaternionsFlat(t,n,t,e,t,a),tt.slerpFlat(t,e,t,e,t,n,i)}_lerp(t,e,a,i,r){let n=1-i;for(let s=0;s!==r;++s){let o=e+s;t[o]=t[o]*n+t[a+s]*i}}_lerpAdditive(t,e,a,i,r){for(let n=0;n!==r;++n){let s=e+n;t[s]=t[s]+t[a+n]*i}}},En="\\[\\]\\.:\\/",qc=new RegExp("["+En+"]","g"),kn="[^"+En+"]",Xc="[^"+En.replace("\\.","")+"]",Kc=/((?:WC+[\/:])*)/.source.replace("WC",kn),Jc=/(WCOD+)?/.source.replace("WCOD",Xc),Yc=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kn),Zc=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kn),Qc=new RegExp("^"+Kc+Jc+Yc+Zc+"$"),$c=["material","materials","bones","map"],eh=class{constructor(t,e,a){let i=a||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let a=this._targetGroup.nCachedObjects_,i=this._bindings[a];i!==void 0&&i.getValue(t,e)}setValue(t,e){let a=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=a.length;i!==r;++i)a[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,a=t.length;e!==a;++e)t[e].unbind()}},Ve=class si{constructor(e,a,i){this.path=a,this.parsedPath=i||si.parseTrackName(a),this.node=si.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,i){return e&&e.isAnimationObjectGroup?new si.Composite(e,a,i):new si(e,a,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qc,"")}static parseTrackName(e){let a=Qc.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let n=i.nodeName.substring(r+1);$c.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(a);if(i!==void 0)return i}if(e.children){let i=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===a||o.uuid===a)return o;let l=i(o.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)e[a++]=i[r]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)i[r]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)i[r]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let i=this.resolvedProperty;for(let r=0,n=i.length;r!==n;++r)i[r]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,i=a.objectName,r=a.propertyName,n=a.propertyIndex;if(e||(e=si.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=a.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[r];if(s===void 0){let c=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=eh,Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray],Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var th=class{constructor(t,e,a=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=a,this.blendMode=i;let r=e.tracks,n=r.length,s=new Array(n),o={endingStart:wa,endingEnd:wa};for(let l=0;l!==n;++l){let c=r[l].createInterpolant(null);s[l]=c,c.settings=o}this._interpolantSettings=o,this._interpolants=s,this._propertyBindings=new Array(n),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Tl,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,a=!1){if(t.fadeOut(e),this.fadeIn(e),a===!0){let i=this._clip.duration,r=t._clip.duration,n=r/i,s=i/r;t.warp(1,n,e),this.warp(s,1,e)}return this}crossFadeTo(t,e,a=!1){return t.crossFadeFrom(this,e,a)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,a){let i=this._mixer,r=i.time,n=this.timeScale,s=this._timeScaleInterpolant;s===null&&(s=i._lendControlInterpolant(),this._timeScaleInterpolant=s);let o=s.parameterPositions,l=s.sampleValues;return o[0]=r,o[1]=r+a,l[0]=t/n,l[1]=e/n,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,a,i){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let o=(t-r)*a;o<0||a===0?e=0:(this._startTime=null,e=a*o)}e*=this._updateTimeScale(t);let n=this._updateTime(e),s=this._updateWeight(t);if(s>0){let o=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case kl:for(let c=0,h=o.length;c!==h;++c)o[c].evaluate(n),l[c].accumulateAdditive(s);break;case Or:default:for(let c=0,h=o.length;c!==h;++c)o[c].evaluate(n),l[c].accumulate(i,s)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let a=this._weightInterpolant;if(a!==null){let i=a.evaluate(t)[0];e*=i,t>a.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let a=this._timeScaleInterpolant;if(a!==null){let i=a.evaluate(t)[0];e*=i,t>a.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,a=this.loop,i=this.time+t,r=this._loopCount,n=a===El;if(t===0)return r===-1?i:n&&(r&1)===1?e-i:i;if(a===Il){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,n)):this._setEndings(this.repetitions===0,!0,n)),i>=e||i<0){let s=Math.floor(i/e);i-=e*s,r+=Math.abs(s);let o=this.repetitions-r;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(o===1){let l=t<0;this._setEndings(l,!l,n)}else this._setEndings(!1,!1,n);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:s})}}else this.time=i;if(n&&(r&1)===1)return e-i}return i}_setEndings(t,e,a){let i=this._interpolantSettings;a?(i.endingStart=Sa,i.endingEnd=Sa):(t?i.endingStart=this.zeroSlopeAtStart?Sa:wa:i.endingStart=Wi,e?i.endingEnd=this.zeroSlopeAtEnd?Sa:wa:i.endingEnd=Wi)}_scheduleFading(t,e,a){let i=this._mixer,r=i.time,n=this._weightInterpolant;n===null&&(n=i._lendControlInterpolant(),this._weightInterpolant=n);let s=n.parameterPositions,o=n.sampleValues;return s[0]=r,o[0]=e,s[1]=r+t,o[1]=a,this}},ah=new Float32Array(1),ih=class extends di{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){let a=t._localRoot||this._root,i=t._clip.tracks,r=i.length,n=t._propertyBindings,s=t._interpolants,o=a.uuid,l=this._bindingsByRootAndName,c=l[o];c===void 0&&(c={},l[o]=c);for(let h=0;h!==r;++h){let d=i[h],u=d.name,f=c[u];if(f!==void 0)++f.referenceCount,n[h]=f;else{if(f=n[h],f!==void 0){f._cacheIndex===null&&(++f.referenceCount,this._addInactiveBinding(f,o,u));continue}let b=e&&e._propertyBindings[h].binding.parsedPath;f=new Wc(Ve.create(a,u,b),d.ValueTypeName,d.getValueSize()),++f.referenceCount,this._addInactiveBinding(f,o,u),n[h]=f}s[h].resultBuffer=f.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let a=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,a)}let e=t._propertyBindings;for(let a=0,i=e.length;a!==i;++a){let r=e[a];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let a=0,i=e.length;a!==i;++a){let r=e[a];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,a){let i=this._actions,r=this._actionsByClip,n=r[e];if(n===void 0)n={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=n;else{let s=n.knownActions;t._byClipCacheIndex=s.length,s.push(t)}t._cacheIndex=i.length,i.push(t),n.actionByRoot[a]=t}_removeInactiveAction(t){let e=this._actions,a=e[e.length-1],i=t._cacheIndex;a._cacheIndex=i,e[i]=a,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,n=this._actionsByClip,s=n[r],o=s.knownActions,l=o[o.length-1],c=t._byClipCacheIndex;l._byClipCacheIndex=c,o[c]=l,o.pop(),t._byClipCacheIndex=null;let h=s.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],o.length===0&&delete n[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let a=0,i=e.length;a!==i;++a){let r=e[a];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,a=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=a,e[a]=r}_takeBackAction(t){let e=this._actions,a=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=a,e[a]=r}_addInactiveBinding(t,e,a){let i=this._bindingsByRootAndName,r=this._bindings,n=i[e];n===void 0&&(n={},i[e]=n),n[a]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,a=t.binding,i=a.rootNode.uuid,r=a.path,n=this._bindingsByRootAndName,s=n[i],o=e[e.length-1],l=t._cacheIndex;o._cacheIndex=l,e[l]=o,e.pop(),delete s[r],Object.keys(s).length===0&&delete n[i]}_lendBinding(t){let e=this._bindings,a=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=a,e[a]=r}_takeBackBinding(t){let e=this._bindings,a=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=a,e[a]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,a=t[e];return a===void 0&&(a=new co(new Float32Array(2),new Float32Array(2),1,ah),a.__cacheIndex=e,t[e]=a),a}_takeBackControlInterpolant(t){let e=this._controlInterpolants,a=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=a,e[a]=r}clipAction(t,e,a){let i=e||this._root,r=i.uuid,n=typeof t=="string"?Mn.findByName(i,t):t,s=n!==null?n.uuid:t,o=this._actionsByClip[s],l=null;if(a===void 0&&(n!==null?a=n.blendMode:a=Or),o!==void 0){let h=o.actionByRoot[r];if(h!==void 0&&h.blendMode===a)return h;l=o.knownActions[0],n===null&&(n=l._clip)}if(n===null)return null;let c=new th(this,n,e,a);return this._bindAction(c,l),this._addInactiveAction(c,s,r),c}existingAction(t,e){let a=e||this._root,i=a.uuid,r=typeof t=="string"?Mn.findByName(a,t):t,n=r?r.uuid:t,s=this._actionsByClip[n];return s!==void 0&&s.actionByRoot[i]||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let a=e-1;a>=0;--a)t[a].stop();return this}update(t){t*=this.timeScale;let e=this._actions,a=this._nActiveActions,i=this.time+=t,r=Math.sign(t),n=this._accuIndex^=1;for(let l=0;l!==a;++l)e[l]._update(i,t,r,n);let s=this._bindings,o=this._nActiveBindings;for(let l=0;l!==o;++l)s[l].apply(n);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,a=t.uuid,i=this._actionsByClip,r=i[a];if(r!==void 0){let n=r.knownActions;for(let s=0,o=n.length;s!==o;++s){let l=n[s];this._deactivateAction(l);let c=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=c,e[c]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[a]}}uncacheRoot(t){let e=t.uuid,a=this._actionsByClip;for(let n in a){let s=a[n].actionByRoot,o=s[e];o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(let n in r){let s=r[n];s.restoreOriginalState(),this._removeInactiveBinding(s)}}uncacheAction(t,e){let a=this.existingAction(t,e);a!==null&&(this._deactivateAction(a),this._removeInactiveAction(a))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var rh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nh=`#ifdef USE_ALPHAHASH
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
#endif`,sh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ch=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,dh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,uh=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ph=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gh=`#ifdef USE_IRIDESCENCE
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
#endif`,vh=`#ifdef USE_BUMPMAP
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
#endif`,xh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_h=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ah=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Th=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Eh=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,kh=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Nh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ch=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ph="gl_FragColor = linearToOutputTexel( gl_FragColor );",Uh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Lh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Oh=`#ifdef USE_ENVMAP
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
#endif`,Hh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jh=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Fh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wh=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jh=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Yh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Zh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$h=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,td=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ad=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,id=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,rd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sd=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,od=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cd=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fd=`#if defined( USE_POINTS_UV )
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
#endif`,pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,md=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xd=`#ifdef USE_MORPHTARGETS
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
#endif`,yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_d=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Md=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ad=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Id=`#ifdef USE_NORMALMAP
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
#endif`,Td=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ed=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,zd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ud=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ld=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Od=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Fd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Bd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Vd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gd=`#ifdef USE_SKINNING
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
#endif`,Wd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qd=`#ifdef USE_SKINNING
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
#endif`,Xd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zd=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,$d=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,au=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iu=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ru=`uniform sampler2D t2D;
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
}`,nu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,su=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ou=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lu=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cu=`#include <common>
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
}`,hu=`#if DEPTH_PACKING == 3200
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
}`,du=`#define DISTANCE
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
}`,uu=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fu=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pu=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mu=`uniform float scale;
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
}`,bu=`uniform vec3 diffuse;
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
}`,gu=`#include <common>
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
}`,vu=`uniform vec3 diffuse;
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
}`,xu=`#define LAMBERT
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
}`,yu=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_u=`#define MATCAP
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
}`,Mu=`#define MATCAP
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
}`,wu=`#define NORMAL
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
}`,Su=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Au=`#define PHONG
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
}`,Iu=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tu=`#define STANDARD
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
}`,Eu=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,ku=`#define TOON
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
}`,Nu=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cu=`uniform float size;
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
}`,Ru=`uniform vec3 diffuse;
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
}`,zu=`#include <common>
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
}`,Pu=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Uu=`uniform float rotation;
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
}`,Du=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:rh,alphahash_pars_fragment:nh,alphamap_fragment:sh,alphamap_pars_fragment:oh,alphatest_fragment:lh,alphatest_pars_fragment:ch,aomap_fragment:hh,aomap_pars_fragment:dh,batching_pars_vertex:uh,batching_vertex:fh,begin_vertex:ph,beginnormal_vertex:mh,bsdfs:bh,iridescence_fragment:gh,bumpmap_pars_fragment:vh,clipping_planes_fragment:xh,clipping_planes_pars_fragment:yh,clipping_planes_pars_vertex:_h,clipping_planes_vertex:Mh,color_fragment:wh,color_pars_fragment:Sh,color_pars_vertex:Ah,color_vertex:Ih,common:Th,cube_uv_reflection_fragment:Eh,defaultnormal_vertex:kh,displacementmap_pars_vertex:Nh,displacementmap_vertex:Ch,emissivemap_fragment:Rh,emissivemap_pars_fragment:zh,colorspace_fragment:Ph,colorspace_pars_fragment:Uh,envmap_fragment:Dh,envmap_common_pars_fragment:Lh,envmap_pars_fragment:Oh,envmap_pars_vertex:Hh,envmap_physical_pars_fragment:Yh,envmap_vertex:jh,fog_vertex:Fh,fog_pars_vertex:Bh,fog_fragment:Vh,fog_pars_fragment:Gh,gradientmap_pars_fragment:Wh,lightmap_pars_fragment:qh,lights_lambert_fragment:Xh,lights_lambert_pars_fragment:Kh,lights_pars_begin:Jh,lights_toon_fragment:Zh,lights_toon_pars_fragment:Qh,lights_phong_fragment:$h,lights_phong_pars_fragment:ed,lights_physical_fragment:td,lights_physical_pars_fragment:ad,lights_fragment_begin:id,lights_fragment_maps:rd,lights_fragment_end:nd,logdepthbuf_fragment:sd,logdepthbuf_pars_fragment:od,logdepthbuf_pars_vertex:ld,logdepthbuf_vertex:cd,map_fragment:hd,map_pars_fragment:dd,map_particle_fragment:ud,map_particle_pars_fragment:fd,metalnessmap_fragment:pd,metalnessmap_pars_fragment:md,morphinstance_vertex:bd,morphcolor_vertex:gd,morphnormal_vertex:vd,morphtarget_pars_vertex:xd,morphtarget_vertex:yd,normal_fragment_begin:_d,normal_fragment_maps:Md,normal_pars_fragment:wd,normal_pars_vertex:Sd,normal_vertex:Ad,normalmap_pars_fragment:Id,clearcoat_normal_fragment_begin:Td,clearcoat_normal_fragment_maps:Ed,clearcoat_pars_fragment:kd,iridescence_pars_fragment:Nd,opaque_fragment:Cd,packing:Rd,premultiplied_alpha_fragment:zd,project_vertex:Pd,dithering_fragment:Ud,dithering_pars_fragment:Dd,roughnessmap_fragment:Ld,roughnessmap_pars_fragment:Od,shadowmap_pars_fragment:Hd,shadowmap_pars_vertex:jd,shadowmap_vertex:Fd,shadowmask_pars_fragment:Bd,skinbase_vertex:Vd,skinning_pars_vertex:Gd,skinning_vertex:Wd,skinnormal_vertex:qd,specularmap_fragment:Xd,specularmap_pars_fragment:Kd,tonemapping_fragment:Jd,tonemapping_pars_fragment:Yd,transmission_fragment:Zd,transmission_pars_fragment:Qd,uv_pars_fragment:$d,uv_pars_vertex:eu,uv_vertex:tu,worldpos_vertex:au,background_vert:iu,background_frag:ru,backgroundCube_vert:nu,backgroundCube_frag:su,cube_vert:ou,cube_frag:lu,depth_vert:cu,depth_frag:hu,distanceRGBA_vert:du,distanceRGBA_frag:uu,equirect_vert:fu,equirect_frag:pu,linedashed_vert:mu,linedashed_frag:bu,meshbasic_vert:gu,meshbasic_frag:vu,meshlambert_vert:xu,meshlambert_frag:yu,meshmatcap_vert:_u,meshmatcap_frag:Mu,meshnormal_vert:wu,meshnormal_frag:Su,meshphong_vert:Au,meshphong_frag:Iu,meshphysical_vert:Tu,meshphysical_frag:Eu,meshtoon_vert:ku,meshtoon_frag:Nu,points_vert:Cu,points_frag:Ru,shadow_vert:zu,shadow_frag:Pu,sprite_vert:Uu,sprite_frag:Du},_e={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},xo={basic:{uniforms:dt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:dt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:dt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:dt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:dt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new ze(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:dt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:dt([_e.points,_e.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:dt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:dt([_e.common,_e.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:dt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:dt([_e.sprite,_e.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distanceRGBA:{uniforms:dt([_e.common,_e.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distanceRGBA_vert,fragmentShader:De.distanceRGBA_frag},shadow:{uniforms:dt([_e.lights,_e.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};xo.physical={uniforms:dt([xo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var fa=(1+Math.sqrt(5))/2,Ka=1/fa,Kp=[new W(-fa,Ka,0),new W(fa,Ka,0),new W(-Ka,0,fa),new W(Ka,0,fa),new W(0,fa,-Ka),new W(0,fa,Ka),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Jp=new Float32Array(16),Yp=new Float32Array(9),Zp=new Float32Array(4),Qp={[ls]:cs,[hs]:fs,[ds]:ps,[Bi]:us,[cs]:ls,[fs]:hs,[ps]:ds,[us]:Bi};function Lu(t,e=!1){let a=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),n={},s={},o=t[0].morphTargetsRelative,l=new Ut,c=0;for(let h=0;h<t.length;++h){let d=t[h],u=0;if(a!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;n[f]===void 0&&(n[f]=[]),n[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[f]===void 0&&(s[f]=[]),s[f].push(d.morphAttributes[f])}if(e){let f;if(a)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(a){let h=0,d=[];for(let u=0;u<t.length;++u){let f=t[u].index;for(let b=0;b<f.count;++b)d.push(f.getX(b)+h);h+=t[u].attributes.position.count}l.setIndex(d)}for(let h in n){let d=yo(n[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in s){let d=s[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let p=0;p<s[h].length;++p)f.push(s[h][p][u]);let b=yo(f);if(!b)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(b)}}return l}function yo(t){let e,a,i,r=-1,n=0;for(let c=0;c<t.length;++c){let h=t[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(a===void 0&&(a=h.itemSize),a!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;n+=h.count*a}let s=new e(n),o=new Xe(s,a,i),l=0;for(let c=0;c<t.length;++c){let h=t[c];if(h.isInterleavedBufferAttribute){let d=l/a;for(let u=0,f=h.count;u<f;u++)for(let b=0;b<a;b++){let p=h.getComponent(u,b);o.setComponent(u+d,b,p)}}else s.set(h.array,l);l+=h.count*a}return r!==void 0&&(o.gpuType=r),o}function _o(t,e){if(e===Nl)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),t;if(e===Hr||e===vs){let a=t.getIndex();if(a===null){let s=[],o=t.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)s.push(l);t.setIndex(s),a=t.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),t}let i=a.count-2,r=[];if(e===Hr)for(let s=1;s<=i;s++)r.push(a.getX(0)),r.push(a.getX(s)),r.push(a.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(a.getX(s)),r.push(a.getX(s+1)),r.push(a.getX(s+2))):(r.push(a.getX(s+2)),r.push(a.getX(s+1)),r.push(a.getX(s)));r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let n=t.clone();return n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),t}var Mo=class extends qa{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Bu(e)}),this.register(function(e){return new Vu(e)}),this.register(function(e){return new Qu(e)}),this.register(function(e){return new $u(e)}),this.register(function(e){return new ef(e)}),this.register(function(e){return new Wu(e)}),this.register(function(e){return new qu(e)}),this.register(function(e){return new Xu(e)}),this.register(function(e){return new Ku(e)}),this.register(function(e){return new Fu(e)}),this.register(function(e){return new Ju(e)}),this.register(function(e){return new Gu(e)}),this.register(function(e){return new Zu(e)}),this.register(function(e){return new Yu(e)}),this.register(function(e){return new Hu(e)}),this.register(function(e){return new tf(e)}),this.register(function(e){return new af(e)})}load(t,e,a,i){let r=this,n;if(this.resourcePath!=="")n=this.resourcePath;else if(this.path!==""){let l=Ei.extractUrlBase(t);n=Ei.resolveURL(l,this.path)}else n=Ei.extractUrlBase(t);this.manager.itemStart(t);let s=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},o=new uo(this.manager);o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{r.parse(l,n,function(c){e(c),r.manager.itemEnd(t)},s)}catch(c){s(c)}},a,s)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,a,i){let r,n={},s={},o=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(o.decode(new Uint8Array(t,0,4))===wo){try{n[Pe.KHR_BINARY_GLTF]=new rf(t)}catch(c){i&&i(c);return}r=JSON.parse(n[Pe.KHR_BINARY_GLTF].content)}else r=JSON.parse(o.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new gf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let c=0;c<this.pluginCallbacks.length;c++){let h=this.pluginCallbacks[c](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),s[h.name]=h,n[h.name]=!0}if(r.extensionsUsed)for(let c=0;c<r.extensionsUsed.length;++c){let h=r.extensionsUsed[c],d=r.extensionsRequired||[];switch(h){case Pe.KHR_MATERIALS_UNLIT:n[h]=new ju;break;case Pe.KHR_DRACO_MESH_COMPRESSION:n[h]=new nf(r,this.dracoLoader);break;case Pe.KHR_TEXTURE_TRANSFORM:n[h]=new sf;break;case Pe.KHR_MESH_QUANTIZATION:n[h]=new of;break;default:d.indexOf(h)>=0&&s[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(n),l.setPlugins(s),l.parse(a,i)}parseAsync(t,e){let a=this;return new Promise(function(i,r){a.parse(t,e,i,r)})}};function Ou(){let t={};return{get:function(e){return t[e]},add:function(e,a){t[e]=a},remove:function(e){delete t[e]},removeAll:function(){t={}}}}var Pe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Hu=class{constructor(t){this.parser=t,this.name=Pe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let a=0,i=e.length;a<i;a++){let r=e[a];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,a="light:"+t,i=e.cache.get(a);if(i)return i;let r=e.json,n=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],s,o=new ze(16777215);n.color!==void 0&&o.setRGB(n.color[0],n.color[1],n.color[2],_t);let l=n.range!==void 0?n.range:0;switch(n.type){case"directional":s=new Gc(o),s.target.position.set(0,0,-1),s.add(s.target);break;case"point":s=new Bc(o),s.distance=l;break;case"spot":s=new jc(o),s.distance=l,n.spot=n.spot||{},n.spot.innerConeAngle=n.spot.innerConeAngle!==void 0?n.spot.innerConeAngle:0,n.spot.outerConeAngle=n.spot.outerConeAngle!==void 0?n.spot.outerConeAngle:Math.PI/4,s.angle=n.spot.outerConeAngle,s.penumbra=1-n.spot.innerConeAngle/n.spot.outerConeAngle,s.target.position.set(0,0,-1),s.add(s.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+n.type)}return s.position.set(0,0,0),Lt(s,n),n.intensity!==void 0&&(s.intensity=n.intensity),s.name=e.createUniqueName(n.name||"light_"+t),i=Promise.resolve(s),e.cache.add(a,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,a=this.parser,i=a.json.nodes[t],r=(i.extensions&&i.extensions[this.name]||{}).light;return r===void 0?null:this._loadLight(r).then(function(n){return a._getNodeRef(e.cache,r,n)})}},ju=class{constructor(){this.name=Pe.KHR_MATERIALS_UNLIT}getMaterialType(){return La}extendParams(t,e,a){let i=[];t.color=new ze(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let n=r.baseColorFactor;t.color.setRGB(n[0],n[1],n[2],_t),t.opacity=n[3]}r.baseColorTexture!==void 0&&i.push(a.assignTexture(t,"map",r.baseColorTexture,Je))}return Promise.all(i)}},Fu=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let i=a.extensions[this.name].emissiveStrength;return i!==void 0&&(e.emissiveIntensity=i),Promise.resolve()}},Bu=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser,i=a.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],n=i.extensions[this.name];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(a.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(a.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(a.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let s=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Be(s,s)}return Promise.all(r)}},Vu=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_DISPERSION}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let i=a.extensions[this.name];return e.dispersion=i.dispersion!==void 0?i.dispersion:0,Promise.resolve()}},Gu=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser,i=a.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],n=i.extensions[this.name];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(a.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(a.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(r)}},Wu=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_SHEEN}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser,i=a.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];e.sheenColor=new ze(0,0,0),e.sheenRoughness=0,e.sheen=1;let n=i.extensions[this.name];if(n.sheenColorFactor!==void 0){let s=n.sheenColorFactor;e.sheenColor.setRGB(s[0],s[1],s[2],_t)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(a.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Je)),n.sheenRoughnessTexture!==void 0&&r.push(a.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(r)}},qu=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser,i=a.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],n=i.extensions[this.name];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(a.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(r)}},Xu=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_VOLUME}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser,i=a.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],n=i.extensions[this.name];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&r.push(a.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let s=n.attenuationColor||[1,1,1];return e.attenuationColor=new ze().setRGB(s[0],s[1],s[2],_t),Promise.all(r)}},Ku=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_IOR}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser.json.materials[t];if(!a.extensions||!a.extensions[this.name])return Promise.resolve();let i=a.extensions[this.name];return e.ior=i.ior!==void 0?i.ior:1.5,Promise.resolve()}},Ju=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_SPECULAR}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser,i=a.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],n=i.extensions[this.name];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&r.push(a.assignTexture(e,"specularIntensityMap",n.specularTexture));let s=n.specularColorFactor||[1,1,1];return e.specularColor=new ze().setRGB(s[0],s[1],s[2],_t),n.specularColorTexture!==void 0&&r.push(a.assignTexture(e,"specularColorMap",n.specularColorTexture,Je)),Promise.all(r)}},Yu=class{constructor(t){this.parser=t,this.name=Pe.EXT_MATERIALS_BUMP}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser,i=a.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],n=i.extensions[this.name];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&r.push(a.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(r)}},Zu=class{constructor(t){this.parser=t,this.name=Pe.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let e=this.parser.json.materials[t];return!e.extensions||!e.extensions[this.name]?null:Dt}extendMaterialParams(t,e){let a=this.parser,i=a.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],n=i.extensions[this.name];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(a.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(r)}},Qu=class{constructor(t){this.parser=t,this.name=Pe.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,a=e.json,i=a.textures[t];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],n=e.options.ktx2Loader;if(!n){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,n)}},$u=class{constructor(t){this.parser=t,this.name=Pe.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,a=this.parser,i=a.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let n=r.extensions[e],s=i.images[n.source],o=a.textureLoader;if(s.uri){let l=a.options.manager.getHandler(s.uri);l!==null&&(o=l)}return a.loadTextureImage(t,n.source,o)}},ef=class{constructor(t){this.parser=t,this.name=Pe.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,a=this.parser,i=a.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;let n=r.extensions[e],s=i.images[n.source],o=a.textureLoader;if(s.uri){let l=a.options.manager.getHandler(s.uri);l!==null&&(o=l)}return a.loadTextureImage(t,n.source,o)}},tf=class{constructor(t){this.name=Pe.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let e=this.parser.json,a=e.bufferViews[t];if(a.extensions&&a.extensions[this.name]){let i=a.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),n=this.parser.options.meshoptDecoder;if(!n||!n.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(s){let o=i.byteOffset||0,l=i.byteLength||0,c=i.count,h=i.byteStride,d=new Uint8Array(s,o,l);return n.decodeGltfBufferAsync?n.decodeGltfBufferAsync(c,h,d,i.mode,i.filter).then(function(u){return u.buffer}):n.ready.then(function(){let u=new ArrayBuffer(c*h);return n.decodeGltfBuffer(new Uint8Array(u),c,h,d,i.mode,i.filter),u})})}else return null}},af=class{constructor(t){this.name=Pe.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,a=e.nodes[t];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;let i=e.meshes[a.mesh];for(let o of i.primitives)if(o.mode!==xt.TRIANGLES&&o.mode!==xt.TRIANGLE_STRIP&&o.mode!==xt.TRIANGLE_FAN&&o.mode!==void 0)return null;let r=a.extensions[this.name].attributes,n=[],s={};for(let o in r)n.push(this.parser.getDependency("accessor",r[o]).then(l=>(s[o]=l,s[o])));return n.length<1?null:(n.push(this.parser.createNodeMesh(t)),Promise.all(n).then(o=>{let l=o.pop(),c=l.isGroup?l.children:[l],h=o[0].count,d=[];for(let u of c){let f=new Ue,b=new W,p=new tt,_=new W(1,1,1),x=new xc(u.geometry,u.material,h);for(let m=0;m<h;m++)s.TRANSLATION&&b.fromBufferAttribute(s.TRANSLATION,m),s.ROTATION&&p.fromBufferAttribute(s.ROTATION,m),s.SCALE&&_.fromBufferAttribute(s.SCALE,m),x.setMatrixAt(m,f.compose(b,p,_));for(let m in s)if(m==="_COLOR_0"){let y=s[m];x.instanceColor=new gn(y.array,y.itemSize,y.normalized)}else m!=="TRANSLATION"&&m!=="ROTATION"&&m!=="SCALE"&&u.geometry.setAttribute(m,s[m]);$e.prototype.copy.call(x,u),this.parser.assignFinalMaterial(x),d.push(x)}return l.isGroup?(l.clear(),l.add(...d),l):d[0]}))}},wo="glTF",ki=12,So={JSON:1313821514,BIN:5130562},rf=class{constructor(t){this.name=Pe.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,ki),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==wo)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-ki,r=new DataView(t,ki),n=0;for(;n<i;){let s=r.getUint32(n,!0);n+=4;let o=r.getUint32(n,!0);if(n+=4,o===So.JSON){let l=new Uint8Array(t,ki+n,s);this.content=a.decode(l)}else if(o===So.BIN){let l=ki+n;this.body=t.slice(l,l+s)}n+=s}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Pe.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let a=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,n=t.extensions[this.name].attributes,s={},o={},l={};for(let c in n){let h=Cn[c]||c.toLowerCase();s[h]=n[c]}for(let c in t.attributes){let h=Cn[c]||c.toLowerCase();if(n[c]!==void 0){let d=a.accessors[t.attributes[c]],u=Ja[d.componentType];l[h]=u.name,o[h]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(c){return new Promise(function(h,d){i.decodeDracoFile(c,function(u){for(let f in u.attributes){let b=u.attributes[f],p=o[f];p!==void 0&&(b.normalized=p)}h(u)},s,l,_t,d)})})}},sf=class{constructor(){this.name=Pe.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}},of=class{constructor(){this.name=Pe.KHR_MESH_QUANTIZATION}},Ao=class extends Ii{constructor(t,e,a,i){super(t,e,a,i)}copySampleValue_(t){let e=this.resultBuffer,a=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let n=0;n!==i;n++)e[n]=a[r+n];return e}interpolate_(t,e,a,i){let r=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=s*2,l=s*3,c=i-e,h=(a-e)/c,d=h*h,u=d*h,f=t*l,b=f-l,p=-2*u+3*d,_=u-d,x=1-p,m=_-d+h;for(let y=0;y!==s;y++){let v=n[b+y+s],A=n[b+y+o]*c,w=n[f+y+s],g=n[f+y]*c;r[y]=x*v+m*A+p*w+_*g}return r}},lf=new tt,cf=class extends Ao{interpolate_(t,e,a,i){let r=super.interpolate_(t,e,a,i);return lf.fromArray(r).normalize().toArray(r),r}},xt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ja={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Io={9728:Vi,9729:Gi,9984:Ml,9985:Sl,9986:wl,9987:Ur},To={33071:li,33648:Pr,10497:Ma},Nn={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cn={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ta={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},hf={CUBICSPLINE:void 0,LINEAR:hi,STEP:ci},Rn={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function df(t){return t.DefaultMaterial===void 0&&(t.DefaultMaterial=new ua({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ji})),t.DefaultMaterial}function pa(t,e,a){for(let i in a.extensions)t[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=a.extensions[i])}function Lt(t,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(t.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function uf(t,e,a){let i=!1,r=!1,n=!1;for(let c=0,h=e.length;c<h;c++){let d=e[c];if(d.POSITION!==void 0&&(i=!0),d.NORMAL!==void 0&&(r=!0),d.COLOR_0!==void 0&&(n=!0),i&&r&&n)break}if(!i&&!r&&!n)return Promise.resolve(t);let s=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let d=e[c];if(i){let u=d.POSITION!==void 0?a.getDependency("accessor",d.POSITION):t.attributes.position;s.push(u)}if(r){let u=d.NORMAL!==void 0?a.getDependency("accessor",d.NORMAL):t.attributes.normal;o.push(u)}if(n){let u=d.COLOR_0!==void 0?a.getDependency("accessor",d.COLOR_0):t.attributes.color;l.push(u)}}return Promise.all([Promise.all(s),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],d=c[1],u=c[2];return i&&(t.morphAttributes.position=h),r&&(t.morphAttributes.normal=d),n&&(t.morphAttributes.color=u),t.morphTargetsRelative=!0,t})}function ff(t,e){if(t.updateMorphTargets(),e.weights!==void 0)for(let a=0,i=e.weights.length;a<i;a++)t.morphTargetInfluences[a]=e.weights[a];if(e.extras&&Array.isArray(e.extras.targetNames)){let a=e.extras.targetNames;if(t.morphTargetInfluences.length===a.length){t.morphTargetDictionary={};for(let i=0,r=a.length;i<r;i++)t.morphTargetDictionary[a[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function pf(t){let e,a=t.extensions&&t.extensions[Pe.KHR_DRACO_MESH_COMPRESSION];if(a?e="draco:"+a.bufferView+":"+a.indices+":"+zn(a.attributes):e=t.indices+":"+zn(t.attributes)+":"+t.mode,t.targets!==void 0)for(let i=0,r=t.targets.length;i<r;i++)e+=":"+zn(t.targets[i]);return e}function zn(t){let e="",a=Object.keys(t).sort();for(let i=0,r=a.length;i<r;i++)e+=a[i]+":"+t[a[i]]+";";return e}function Pn(t){switch(t){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mf(t){return t.search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?"image/jpeg":t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?"image/webp":t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var bf=new Ue,gf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Ou,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,i=-1,r=!1,n=-1;if(typeof navigator<"u"){let s=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(s)===!0;let o=s.match(/Version\/(\d+)/);i=a&&o?parseInt(o[1],10):-1,r=s.indexOf("Firefox")>-1,n=r?s.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&i<17||r&&n<98?this.textureLoader=new fo(this.options.manager):this.textureLoader=new vo(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new uo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let a=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(n){return n._markDefs&&n._markDefs()}),Promise.all(this._invokeAll(function(n){return n.beforeRoot&&n.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(n){let s={scene:n[0][i.scene||0],scenes:n[0],animations:n[1],cameras:n[2],asset:i.asset,parser:a,userData:{}};return pa(r,s,i),Lt(s,i),Promise.all(a._invokeAll(function(o){return o.afterRoot&&o.afterRoot(s)})).then(function(){for(let o of s.scenes)o.updateMatrixWorld();t(s)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],a=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){let n=e[i].joints;for(let s=0,o=n.length;s<o;s++)t[n[s]].isBone=!0}for(let i=0,r=t.length;i<r;i++){let n=t[i];n.mesh!==void 0&&(this._addNodeRef(this.meshCache,n.mesh),n.skin!==void 0&&(a[n.mesh].isSkinnedMesh=!0)),n.camera!==void 0&&this._addNodeRef(this.cameraCache,n.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,a){if(t.refs[e]<=1)return a;let i=a.clone(),r=(n,s)=>{let o=this.associations.get(n);o!=null&&this.associations.set(s,o);for(let[l,c]of n.children.entries())r(c,s.children[l])};return r(a,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let a=0;a<e.length;a++){let i=t(e[a]);if(i)return i}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let a=[];for(let i=0;i<e.length;i++){let r=t(e[i]);r&&a.push(r)}return a}getDependency(t,e){let a=t+":"+e,i=this.cache.get(a);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(a,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){let a=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,n){return a.getDependency(t,n)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],a=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Pe.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,n){a.load(Ei.resolveURL(e.uri,i.path),r,void 0,function(){n(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(a){let i=e.byteLength||0,r=e.byteOffset||0;return a.slice(r,r+i)})}loadAccessor(t){let e=this,a=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){let n=Nn[i.type],s=Ja[i.componentType],o=i.normalized===!0,l=new s(i.count*n);return Promise.resolve(new Xe(l,n,o))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(n){let s=n[0],o=Nn[i.type],l=Ja[i.componentType],c=l.BYTES_PER_ELEMENT,h=c*o,d=i.byteOffset||0,u=i.bufferView!==void 0?a.bufferViews[i.bufferView].byteStride:void 0,f=i.normalized===!0,b,p;if(u&&u!==h){let _=Math.floor(d/u),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+_+":"+i.count,m=e.cache.get(x);m||(b=new l(s,_*u,i.count*u/c),m=new pc(b,u/c),e.cache.add(x,m)),p=new mc(m,o,d%u/c,f)}else s===null?b=new l(i.count*o):b=new l(s,d,i.count*o),p=new Xe(b,o,f);if(i.sparse!==void 0){let _=Nn.SCALAR,x=Ja[i.sparse.indices.componentType],m=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,v=new x(n[1],m,i.sparse.count*_),A=new l(n[2],y,i.sparse.count*o);s!==null&&(p=new Xe(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let w=0,g=v.length;w<g;w++){let S=v[w];if(p.setX(S,A[w*o]),o>=2&&p.setY(S,A[w*o+1]),o>=3&&p.setZ(S,A[w*o+2]),o>=4&&p.setW(S,A[w*o+3]),o>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=f}return p})}loadTexture(t){let e=this.json,a=this.options,i=e.textures[t].source,r=e.images[i],n=this.textureLoader;if(r.uri){let s=a.manager.getHandler(r.uri);s!==null&&(n=s)}return this.loadTextureImage(t,i,n)}loadTextureImage(t,e,a){let i=this,r=this.json,n=r.textures[t],s=r.images[e],o=(s.uri||s.bufferView)+":"+n.sampler;if(this.textureCache[o])return this.textureCache[o];let l=this.loadImageSource(e,a).then(function(c){c.flipY=!1,c.name=n.name||s.name||"",c.name===""&&typeof s.uri=="string"&&s.uri.startsWith("data:image/")===!1&&(c.name=s.uri);let h=(r.samplers||{})[n.sampler]||{};return c.magFilter=Io[h.magFilter]||Gi,c.minFilter=Io[h.minFilter]||Ur,c.wrapS=To[h.wrapS]||Ma,c.wrapT=To[h.wrapT]||Ma,c.generateMipmaps=!c.isCompressedTexture&&c.minFilter!==Vi&&c.minFilter!==Gi,i.associations.set(c,{textures:t}),c}).catch(function(){return null});return this.textureCache[o]=l,l}loadImageSource(t,e){let a=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());let n=i.images[t],s=self.URL||self.webkitURL,o=n.uri||"",l=!1;if(n.bufferView!==void 0)o=a.getDependency("bufferView",n.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:n.mimeType});return o=s.createObjectURL(d),o});else if(n.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let c=Promise.resolve(o).then(function(h){return new Promise(function(d,u){let f=d;e.isImageBitmapLoader===!0&&(f=function(b){let p=new zt(b);p.needsUpdate=!0,d(p)}),e.load(Ei.resolveURL(h,r.path),f,void 0,u)})}).then(function(h){return l===!0&&s.revokeObjectURL(o),Lt(h,n),h.userData.mimeType=n.mimeType||mf(n.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",o),h});return this.sourceCache[t]=c,c}assignTexture(t,e,a,i){let r=this;return this.getDependency("texture",a.index).then(function(n){if(!n)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(n=n.clone(),n.channel=a.texCoord),r.extensions[Pe.KHR_TEXTURE_TRANSFORM]){let s=a.extensions!==void 0?a.extensions[Pe.KHR_TEXTURE_TRANSFORM]:void 0;if(s){let o=r.associations.get(n);n=r.extensions[Pe.KHR_TEXTURE_TRANSFORM].extendTexture(n,s),r.associations.set(n,o)}}return i!==void 0&&(n.colorSpace=i),t[e]=n,n})}assignFinalMaterial(t){let e=t.geometry,a=t.material,i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,n=e.attributes.normal===void 0;if(t.isPoints){let s="PointsMaterial:"+a.uuid,o=this.cache.get(s);o||(o=new ro,ca.prototype.copy.call(o,a),o.color.copy(a.color),o.map=a.map,o.sizeAttenuation=!1,this.cache.add(s,o)),a=o}else if(t.isLine){let s="LineBasicMaterial:"+a.uuid,o=this.cache.get(s);o||(o=new $s,ca.prototype.copy.call(o,a),o.color.copy(a.color),o.map=a.map,this.cache.add(s,o)),a=o}if(i||r||n){let s="ClonedMaterial:"+a.uuid+":";i&&(s+="derivative-tangents:"),r&&(s+="vertex-colors:"),n&&(s+="flat-shading:");let o=this.cache.get(s);o||(o=a.clone(),r&&(o.vertexColors=!0),n&&(o.flatShading=!0),i&&(o.normalScale&&(o.normalScale.y*=-1),o.clearcoatNormalScale&&(o.clearcoatNormalScale.y*=-1)),this.cache.add(s,o),this.associations.set(o,this.associations.get(a))),a=o}t.material=a}getMaterialType(){return ua}loadMaterial(t){let e=this,a=this.json,i=this.extensions,r=a.materials[t],n,s={},o=r.extensions||{},l=[];if(o[Pe.KHR_MATERIALS_UNLIT]){let h=i[Pe.KHR_MATERIALS_UNLIT];n=h.getMaterialType(),l.push(h.extendParams(s,r,e))}else{let h=r.pbrMetallicRoughness||{};if(s.color=new ze(1,1,1),s.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;s.color.setRGB(d[0],d[1],d[2],_t),s.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(e.assignTexture(s,"map",h.baseColorTexture,Je)),s.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,s.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(s,"metalnessMap",h.metallicRoughnessTexture)),l.push(e.assignTexture(s,"roughnessMap",h.metallicRoughnessTexture))),n=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,s)})))}r.doubleSided===!0&&(s.side=Fi);let c=r.alphaMode||Rn.OPAQUE;if(c===Rn.BLEND?(s.transparent=!0,s.depthWrite=!1):(s.transparent=!1,c===Rn.MASK&&(s.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&n!==La&&(l.push(e.assignTexture(s,"normalMap",r.normalTexture)),s.normalScale=new Be(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;s.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&n!==La&&(l.push(e.assignTexture(s,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(s.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&n!==La){let h=r.emissiveFactor;s.emissive=new ze().setRGB(h[0],h[1],h[2],_t)}return r.emissiveTexture!==void 0&&n!==La&&l.push(e.assignTexture(s,"emissiveMap",r.emissiveTexture,Je)),Promise.all(l).then(function(){let h=new n(s);return r.name&&(h.name=r.name),Lt(h,r),e.associations.set(h,{materials:t}),r.extensions&&pa(i,h,r),h})}createUniqueName(t){let e=Ve.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,a=this.extensions,i=this.primitiveCache;function r(s){return a[Pe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(s,e).then(function(o){return Eo(o,s,e)})}let n=[];for(let s=0,o=t.length;s<o;s++){let l=t[s],c=pf(l),h=i[c];if(h)n.push(h.promise);else{let d;l.extensions&&l.extensions[Pe.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Eo(new Ut,l,e),i[c]={primitive:l,promise:d},n.push(d)}}return Promise.all(n)}loadMesh(t){let e=this,a=this.json,i=this.extensions,r=a.meshes[t],n=r.primitives,s=[];for(let o=0,l=n.length;o<l;o++){let c=n[o].material===void 0?df(this.cache):this.getDependency("material",n[o].material);s.push(c)}return s.push(e.loadGeometries(n)),Promise.all(s).then(function(o){let l=o.slice(0,o.length-1),c=o[o.length-1],h=[];for(let u=0,f=c.length;u<f;u++){let b=c[u],p=n[u],_,x=l[u];if(p.mode===xt.TRIANGLES||p.mode===xt.TRIANGLE_STRIP||p.mode===xt.TRIANGLE_FAN||p.mode===void 0)_=r.isSkinnedMesh===!0?new dr(b,x):new _i(b,x),_.isSkinnedMesh===!0&&_.normalizeSkinWeights(),p.mode===xt.TRIANGLE_STRIP?_.geometry=_o(_.geometry,vs):p.mode===xt.TRIANGLE_FAN&&(_.geometry=_o(_.geometry,Hr));else if(p.mode===xt.LINES)_=new Sc(b,x);else if(p.mode===xt.LINE_STRIP)_=new yn(b,x);else if(p.mode===xt.LINE_LOOP)_=new Ac(b,x);else if(p.mode===xt.POINTS)_=new Ic(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(_.geometry.morphAttributes).length>0&&ff(_,r),_.name=e.createUniqueName(r.name||"mesh_"+t),Lt(_,r),p.extensions&&pa(i,_,p),e.assignFinalMaterial(_),h.push(_)}for(let u=0,f=h.length;u<f;u++)e.associations.set(h[u],{meshes:t,primitives:u});if(h.length===1)return r.extensions&&pa(i,h[0],r),h[0];let d=new Mi;r.extensions&&pa(i,d,r),e.associations.set(d,{meshes:t});for(let u=0,f=h.length;u<f;u++)d.add(h[u]);return d})}loadCamera(t){let e,a=this.json.cameras[t],i=a[a.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?e=new fn(Ia.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):a.type==="orthographic"&&(e=new go(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),a.name&&(e.name=this.createUniqueName(a.name)),Lt(e,a),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],a=[];for(let i=0,r=e.joints.length;i<r;i++)a.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",e.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(i){let r=i.pop(),n=i,s=[],o=[];for(let l=0,c=n.length;l<c;l++){let h=n[l];if(h){s.push(h);let d=new Ue;r!==null&&d.fromArray(r.array,l*16),o.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ys(s,o)})}loadAnimation(t){let e=this.json,a=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,n=[],s=[],o=[],l=[],c=[];for(let h=0,d=i.channels.length;h<d;h++){let u=i.channels[h],f=i.samplers[u.sampler],b=u.target,p=b.node,_=i.parameters!==void 0?i.parameters[f.input]:f.input,x=i.parameters!==void 0?i.parameters[f.output]:f.output;b.node!==void 0&&(n.push(this.getDependency("node",p)),s.push(this.getDependency("accessor",_)),o.push(this.getDependency("accessor",x)),l.push(f),c.push(b))}return Promise.all([Promise.all(n),Promise.all(s),Promise.all(o),Promise.all(l),Promise.all(c)]).then(function(h){let d=h[0],u=h[1],f=h[2],b=h[3],p=h[4],_=[];for(let m=0,y=d.length;m<y;m++){let v=d[m],A=u[m],w=f[m],g=b[m],S=p[m];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();let M=a._createAnimationTracks(v,A,w,g,S);if(M)for(let I=0;I<M.length;I++)_.push(M[I])}let x=new Mn(r,void 0,_);return Lt(x,i),x})}createNodeMesh(t){let e=this.json,a=this,i=e.nodes[t];return i.mesh===void 0?null:a.getDependency("mesh",i.mesh).then(function(r){let n=a._getNodeRef(a.meshCache,i.mesh,r);return i.weights!==void 0&&n.traverse(function(s){if(s.isMesh)for(let o=0,l=i.weights.length;o<l;o++)s.morphTargetInfluences[o]=i.weights[o]}),n})}loadNode(t){let e=this.json,a=this,i=e.nodes[t],r=a._loadNodeShallow(t),n=[],s=i.children||[];for(let l=0,c=s.length;l<c;l++)n.push(a.getDependency("node",s[l]));let o=i.skin===void 0?Promise.resolve(null):a.getDependency("skin",i.skin);return Promise.all([r,Promise.all(n),o]).then(function(l){let c=l[0],h=l[1],d=l[2];d!==null&&c.traverse(function(u){u.isSkinnedMesh&&u.bind(d,bf)});for(let u=0,f=h.length;u<f;u++)c.add(h[u]);return c})}_loadNodeShallow(t){let e=this.json,a=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],n=r.name?i.createUniqueName(r.name):"",s=[],o=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return o&&s.push(o),r.camera!==void 0&&s.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){s.push(l)}),this.nodeCache[t]=Promise.all(s).then(function(l){let c;if(r.isBone===!0?c=new bn:l.length>1?c=new Mi:l.length===1?c=l[0]:c=new $e,c!==l[0])for(let h=0,d=l.length;h<d;h++)c.add(l[h]);if(r.name&&(c.userData.name=r.name,c.name=n),Lt(c,r),r.extensions&&pa(a,c,r),r.matrix!==void 0){let h=new Ue;h.fromArray(r.matrix),c.applyMatrix4(h)}else r.translation!==void 0&&c.position.fromArray(r.translation),r.rotation!==void 0&&c.quaternion.fromArray(r.rotation),r.scale!==void 0&&c.scale.fromArray(r.scale);if(!i.associations.has(c))i.associations.set(c,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let h=i.associations.get(c);i.associations.set(c,{...h})}return i.associations.get(c).nodes=t,c}),this.nodeCache[t]}loadScene(t){let e=this.extensions,a=this.json.scenes[t],i=this,r=new Mi;a.name&&(r.name=i.createUniqueName(a.name)),Lt(r,a),a.extensions&&pa(e,r,a);let n=a.nodes||[],s=[];for(let o=0,l=n.length;o<l;o++)s.push(i.getDependency("node",n[o]));return Promise.all(s).then(function(o){for(let c=0,h=o.length;c<h;c++)r.add(o[c]);let l=c=>{let h=new Map;for(let[d,u]of i.associations)(d instanceof ca||d instanceof zt)&&h.set(d,u);return c.traverse(d=>{let u=i.associations.get(d);u!=null&&h.set(d,u)}),h};return i.associations=l(r),r})}_createAnimationTracks(t,e,a,i,r){let n=[],s=t.name?t.name:t.uuid,o=[];ta[r.path]===ta.weights?t.traverse(function(d){d.morphTargetInfluences&&o.push(d.name?d.name:d.uuid)}):o.push(s);let l;switch(ta[r.path]){case ta.weights:l=Ba;break;case ta.rotation:l=Va;break;case ta.translation:case ta.scale:l=Wa;break;default:a.itemSize===1?l=Ba:l=Wa;break}let c=i.interpolation!==void 0?hf[i.interpolation]:hi,h=this._getArrayFromAccessor(a);for(let d=0,u=o.length;d<u;d++){let f=new l(o[d]+"."+ta[r.path],e.array,h,c);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(f),n.push(f)}return n}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let a=Pn(e.constructor),i=new Float32Array(e.length);for(let r=0,n=e.length;r<n;r++)i[r]=e[r]*a;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(e){let a=this instanceof Va?cf:Ao;return new a(this.times,this.values,this.getValueSize()/3,e)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function vf(t,e,a){let i=e.attributes,r=new ht;if(i.POSITION!==void 0){let o=a.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(r.set(new W(l[0],l[1],l[2]),new W(c[0],c[1],c[2])),o.normalized){let h=Pn(Ja[o.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let n=e.targets;if(n!==void 0){let o=new W,l=new W;for(let c=0,h=n.length;c<h;c++){let d=n[c];if(d.POSITION!==void 0){let u=a.json.accessors[d.POSITION],f=u.min,b=u.max;if(f!==void 0&&b!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(b[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(b[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(b[2]))),u.normalized){let p=Pn(Ja[u.componentType]);l.multiplyScalar(p)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(o)}t.boundingBox=r;let s=new Pt;r.getCenter(s.center),s.radius=r.min.distanceTo(r.max)/2,t.boundingSphere=s}function Eo(t,e,a){let i=e.attributes,r=[];function n(s,o){return a.getDependency("accessor",s).then(function(l){t.setAttribute(o,l)})}for(let s in i){let o=Cn[s]||s.toLowerCase();o in t.attributes||r.push(n(i[s],o))}if(e.indices!==void 0&&!t.index){let s=a.getDependency("accessor",e.indices).then(function(o){t.setIndex(o)});r.push(s)}return ft.workingColorSpace!==_t&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),Lt(t,e),vf(t,e,a),Promise.all(r).then(function(){return e.targets!==void 0?uf(t,e.targets,a):t})}var ko=(function(){var t="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuikqbeeedddillviebeoweuec:q:Odkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbol79IV9Rbrq;w8Wqdbk;esezu8Jjjjjbcj;eb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Radz1jjjbhwcj;abad9Uc;WFbGgocjdaocjd6EhDaicefhocbhqdnindndndnaeaq9nmbaDaeaq9RaqaDfae6Egkcsfglcl4cifcd4hxalc9WGgmTmecbhPawcjdfhsaohzinaraz9Rax6mvarazaxfgo9RcK6mvczhlcbhHinalgic9WfgOawcj;cbffhldndndndndnazaOco4fRbbaHcoG4ciGPlbedibkal9cb83ibalcwf9cb83ibxikalaoRblaoRbbgOco4gAaAciSgAE86bbawcj;cbfaifglcGfaoclfaAfgARbbaOcl4ciGgCaCciSgCE86bbalcVfaAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc7faAaCfgARbbaOciGgOaOciSgOE86bbalctfaAaOfgARbbaoRbegOco4gCaCciSgCE86bbalc91faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc4faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc93faAaCfgARbbaOciGgOaOciSgOE86bbalc94faAaOfgARbbaoRbdgOco4gCaCciSgCE86bbalc95faAaCfgARbbaOcl4ciGgCaCciSgCE86bbalc96faAaCfgARbbaOcd4ciGgCaCciSgCE86bbalc97faAaCfgARbbaOciGgOaOciSgOE86bbalc98faAaOfgORbbaoRbigoco4gAaAciSgAE86bbalc99faOaAfgORbbaocl4ciGgAaAciSgAE86bbalc9:faOaAfgORbbaocd4ciGgAaAciSgAE86bbalcufaOaAfglRbbaociGgoaociSgoE86bbalaofhoxdkalaoRbwaoRbbgOcl4gAaAcsSgAE86bbawcj;cbfaifglcGfaocwfaAfgARbbaOcsGgOaOcsSgOE86bbalcVfaAaOfgORbbaoRbegAcl4gCaCcsSgCE86bbalc7faOaCfgORbbaAcsGgAaAcsSgAE86bbalctfaOaAfgORbbaoRbdgAcl4gCaCcsSgCE86bbalc91faOaCfgORbbaAcsGgAaAcsSgAE86bbalc4faOaAfgORbbaoRbigAcl4gCaCcsSgCE86bbalc93faOaCfgORbbaAcsGgAaAcsSgAE86bbalc94faOaAfgORbbaoRblgAcl4gCaCcsSgCE86bbalc95faOaCfgORbbaAcsGgAaAcsSgAE86bbalc96faOaAfgORbbaoRbvgAcl4gCaCcsSgCE86bbalc97faOaCfgORbbaAcsGgAaAcsSgAE86bbalc98faOaAfgORbbaoRbogAcl4gCaCcsSgCE86bbalc99faOaCfgORbbaAcsGgAaAcsSgAE86bbalc9:faOaAfgORbbaoRbrgocl4gAaAcsSgAE86bbalcufaOaAfglRbbaocsGgoaocsSgoE86bbalaofhoxekalao8Pbb83bbalcwfaocwf8Pbb83bbaoczfhokdnaiam9pmbaHcdfhHaiczfhlarao9RcL0mekkaiam6mvaoTmvdnakTmbawaPfRbbhHawcj;cbfhlashiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkkascefhsaohzaPcefgPad9hmbxikkcbc99arao9Radcaadca0ESEhoxlkaoaxad2fhCdnakmbadhlinaoTmlarao9Rax6mlaoaxfhoalcufglmbkaChoxekcbhmawcjdfhAinarao9Rax6miawamfRbbhHawcj;cbfhlaAhiakhOinaialRbbgzce4cbazceG9R7aHfgH86bbaiadfhialcefhlaOcufgOmbkaAcefhAaoaxfhoamcefgmad9hmbkaChokabaqad2fawcjdfakad2z1jjjb8Aawawcjdfakcufad2fadz1jjjb8Aakaqfhqaombkc9:hoxekc9:hokavcj;ebf8Kjjjjbaok;cseHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:jjjjb8AavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk;oiliui99iue99dnaeTmbcbhiabhlindndnJ;Zl81Zalcof8UebgvciV:Y:vgoal8Ueb:YNgrJb;:FSNJbbbZJbbb:;arJbbbb9GEMgw:lJbbb9p9DTmbaw:OhDxekcjjjj94hDkalclf8Uebhqalcdf8UebhkabaiavcefciGfcetfaD87ebdndnaoak:YNgwJb;:FSNJbbbZJbbb:;awJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavciGfgkcd7cetfaD87ebdndnaoaq:YNgoJb;:FSNJbbbZJbbb:;aoJbbbb9GEMgx:lJbbb9p9DTmbax:OhDxekcjjjj94hDkabaiavcufciGfcetfaD87ebdndnJbbjZararN:tawawN:taoaoN:tgrJbbbbarJbbbb9GE:rJb;:FSNJbbbZMgr:lJbbb9p9DTmbar:Ohvxekcjjjj94hvkabakcetfav87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkkkebcjwklzNbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuikqbbebeedddilve9Weeeviebeoweuec:q:6dkr;leDo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949Wbwl79IV9RbDq:p9sqlbzik9:evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaec:q:yjjbfai86bbaecitc:q1jjbfab8Piw83ibaecefgecjd9hmbkk:N8JlHud97euo978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnadcefal0mbcuhoaiRbbc:Ge9hmbavaialfgrad9Rad;8qbbcj;abad9UhlaicefhodnaeTmbadTmbalc;WFbGglcjdalcjd6EhwcbhDinawaeaD9RaDawfae6Egqcsfglc9WGgkci2hxakcethmalcl4cifcd4hPabaDad2fhsakc;ab6hzcbhHincbhOaohAdndninaraA9RaP6meavcj;cbfaOak2fhCaAaPfhocbhidnazmbarao9Rc;Gb6mbcbhlinaCalfhidndndndndnaAalco4fRbbgXciGPlbedibkaipxbbbbbbbbbbbbbbbbpklbxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklbaoczfhokdndndndndnaXcd4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklzxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklzaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklzaoczfhokdndndndndnaXcl4ciGPlbedibkaipxbbbbbbbbbbbbbbbbpklaxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spklaaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaiaopbbbpklaaoczfhokdndndndndnaXco4Plbedibkaipxbbbbbbbbbbbbbbbbpkl8WxikaiaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaoclfaYpQbfaXc:q:yjjbfRbbfhoxdkaiaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibaXc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgXcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkl8WaocwfaYpQbfaXc:q:yjjbfRbbfhoxekaiaopbbbpkl8Waoczfhokalc;abfhialcjefak0meaihlarao9Rc;Fb0mbkkdnaiak9pmbaici4hlinarao9RcK6miaCaifhXdndndndndnaAaico4fRbbalcoG4ciGPlbedibkaXpxbbbbbbbbbbbbbbbbpkbbxikaXaopbblaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLgQcdp:meaQpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogLpxiiiiiiiiiiiiiiiip8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaoclfaYpQbfaKc:q:yjjbfRbbfhoxdkaXaopbbwaopbbbgQclp:meaQpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogLpxssssssssssssssssp8JgQp5b9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibaKc:q:yjjbfpbbbgYaYpmbbbbbbbbbbbbbbbbaQp5e9cjF;8;4;W;G;ab9:9cU1:NgKcitc:q1jjbfpbibp9UpmbedilvorzHOACXQLpPaLaQp9spkbbaocwfaYpQbfaKc:q:yjjbfRbbfhoxekaXaopbbbpkbbaoczfhokalcdfhlaiczfgiak6mbkkaoTmeaohAaOcefgOclSmdxbkkc9:hoxlkdnakTmbavcjdfaHfhiavaHfpbdbhYcbhXinaiavcj;cbfaXfglpblbgLcep9TaLpxeeeeeeeeeeeeeeeegQp9op9Hp9rgLalakfpblbg8Acep9Ta8AaQp9op9Hp9rg8ApmbzeHdOiAlCvXoQrLgEalamfpblbg3cep9Ta3aQp9op9Hp9rg3alaxfpblbg5cep9Ta5aQp9op9Hp9rg5pmbzeHdOiAlCvXoQrLg8EpmbezHdiOAlvCXorQLgQaQpmbedibedibedibediaYp9UgYp9AdbbaiadfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaEa8EpmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwKDYq8AkEx3m5P8Es8FgLa3a5pmwKDYq8AkEx3m5P8Es8Fg8ApmbezHdiOAlvCXorQLgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfglaYaLa8ApmwDKYqk8AExm35Ps8E8FgQaQpmbedibedibedibedip9UgYp9AdbbaladfglaYaQaQpmlvorlvorlvorlvorp9UgYp9AdbbaladfglaYaQaQpmwDqkwDqkwDqkwDqkp9UgYp9AdbbaladfglaYaQaQpmxmPsxmPsxmPsxmPsp9UgYp9AdbbaladfhiaXczfgXak6mbkkaHclfgHad6mbkasavcjdfaqad2;8qbbavavcjdfaqcufad2fad;8qbbaqaDfgDae6mbkkcbc99arao9Radcaadca0ESEhokavcj;kbf8Kjjjjbaokwbz:bjjjbk::seHu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnaeci9UgrcHfal0mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbavcUf9cu83ibavc8Wf9cu83ibavcyf9cu83ibavcaf9cu83ibavcKf9cu83ibavczf9cu83ibav9cu83iwav9cu83ibaialfc9WfhDaicefgqarfhidnaeTmbcmcsawceSEhkcbhxcbhmcbhPcbhwcbhlindnaiaD9nmbc9:hoxikdndnaqRbbgoc;Ve0mbavc;abfalaocu7gscl4fcsGcitfgzydlhrazydbhzdnaocsGgHak9pmbavawasfcsGcdtfydbaxaHEhoaHThsdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkaxasfhxcdhHavawcdtfaoBdbawasfhwcehsalhOxdkdndnaHcsSmbaHc987aHamffcefhoxekaicefhoai8SbbgHcFeGhsdndnaHcu9mmbaohixekaicvfhiascFbGhscrhHdninao8SbbgOcFbGaHtasVhsaOcu9kmeaocefhoaHcrfgHc8J9hmbxdkkaocefhikasce4cbasceG9R7amfhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhHavawcdtfaoBdbcehsawcefhwalhOaohmxekdnaocpe0mbaxcefgHavawaDaocsGfRbbgocl49RcsGcdtfydbaocz6gzEhravawao9RcsGcdtfydbaHazfgAaocsGgHEhoaHThCdndnadcd9hmbabaPcetfgHax87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHaxBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfaxBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgOaxBdlaOarBdbavawazfgwcsGcdtfaoBdbalcefcsGhOawaCfhwaxhzaAaCfhxxekaxcbaiRbbgOEgzaoc;:eSgHfhraOcsGhCaOcl4hAdndnaOcs0mbarcefhoxekarhoavawaA9RcsGcdtfydbhrkdndnaCmbaocefhxxekaohxavawaO9RcsGcdtfydbhokdndnaHTmbaicefhHxekaicdfhHai8SbegscFeGhzdnascu9kmbaicofhXazcFbGhzcrhidninaH8SbbgscFbGaitazVhzascu9kmeaHcefhHaicrfgic8J9hmbkaXhHxekaHcefhHkazce4cbazceG9R7amfgmhzkdndnaAcsSmbaHhsxekaHcefhsaH8SbbgicFeGhrdnaicu9kmbaHcvfhXarcFbGhrcrhidninas8SbbgHcFbGaitarVhraHcu9kmeascefhsaicrfgic8J9hmbkaXhsxekascefhskarce4cbarceG9R7amfgmhrkdndnaCcsSmbashixekascefhias8SbbgocFeGhHdnaocu9kmbascvfhXaHcFbGhHcrhodninai8SbbgscFbGaotaHVhHascu9kmeaicefhiaocrfgoc8J9hmbkaXhixekaicefhikaHce4cbaHceG9R7amfgmhokdndnadcd9hmbabaPcetfgHaz87ebaHclfao87ebaHcdfar87ebxekabaPcdtfgHazBdbaHcwfaoBdbaHclfarBdbkcdhsavawcdtfazBdbavawcefgwcsGcdtfarBdbcihHavc;abfalcitfgXazBdlaXarBdbavawaOcz6aAcsSVfgwcsGcdtfaoBdbawaCTaCcsSVfhwalcefcsGhOkaqcefhqavc;abfaOcitfgOarBdlaOaoBdbavc;abfalasfcsGcitfgraoBdlarazBdbawcsGhwalaHfcsGhlaPcifgPae6mbkkcbc99aiaDSEhokavc;aef8Kjjjjbaok:flevu8Jjjjjbcz9Rhvc9:hodnaecvfal0mbcuhoaiRbbc;:eGc;qe9hmbav9cb83iwaicefhraialfc98fhwdnaeTmbdnadcdSmbcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcdtfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfglBdbaoalBdbaDcefgDae9hmbxdkkcbhDindnaraw6mbc9:skarcefhoar8SbbglcFeGhidndnalcu9mmbaohrxekarcvfhraicFbGhicrhldninao8SbbgdcFbGaltaiVhiadcu9kmeaocefhoalcrfglc8J9hmbxdkkaocefhrkabaDcetfaic8Etc8F91aicd47avcwfaiceGcdtVgoydbfgl87ebaoalBdbaDcefgDae9hmbkkcbc99arawSEhokaok:wPliuo97eue978Jjjjjbca9Rhiaec98Ghldndnadcl9hmbdnalTmbcbhvabhdinadadpbbbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDpxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbadczfhdavclfgval6mbkkalaeSmeaipxbbbbbbbbbbbbbbbbgqpklbaiabalcdtfgdaeciGglcdtgv;8qbbdnalTmbaiaipblbgocKp:RecKp:Sep;6egraocwp:RecKp:Sep;6earp;Geaoczp:RecKp:Sep;6egwp;Gep;Kep;LegDaqp:2egqarpxbbbjbbbjbbbjbbbjgkp9op9rp;Kegrpxbb;:9cbb;:9cbb;:9cbb;:9cararp;MeaDaDp;Meawaqawakp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFbbbFbbbFbbbFbbbp9oaopxbbbFbbbFbbbFbbbFp9op9qarawp;Meaqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaDawp;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpklbkadaiav;8qbbskdnalTmbcbhvabhdinadczfgxaxpbbbgopxbbbbbbFFbbbbbbFFgkp9oadpbbbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpkbbadaDakp9oaoarpmbezHdiOAlvCXorQLp9qpkbbadcafhdavclfgval6mbkkalaeSmbaiaeciGgvcitgdfcbcaad9R;8kbaiabalcitfglad;8qbbdnavTmbaiaipblzgopxbbbbbbFFbbbbbbFFgkp9oaipblbgDaopmbediwDqkzHOAKY8AEgwczp:Reczp:Sep;6egraDaopmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eawczp:Sep;6egwp;Gearp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egqarpxbbbjbbbjbbbjbbbjgmp9op9rp;Kegrpxb;:FSb;:FSb;:FSb;:FSararp;Meaoaop;Meawaqawamp9op9rp;Kegrarp;Mep;Kep;Kep;Jep;Negwp;Mepxbbn0bbn0bbn0bbn0gqp;KepxFFbbFFbbFFbbFFbbp9oaoawp;Meaqp;Keczp:Rep9qgoarawp;Meaqp;KepxFFbbFFbbFFbbFFbbp9ogrpmwDKYqk8AExm35Ps8E8Fp9qpklzaiaDakp9oaoarpmbezHdiOAlvCXorQLp9qpklbkalaiad;8qbbkk;4wllue97euv978Jjjjjbc8W9Rhidnaec98GglTmbcbhvabhoinaiaopbbbgraoczfgwpbbbgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklbaopxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblbpEb:T:j83ibaocwfarp5eaipblbpEe:T:j83ibawaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblbpEd:T:j83ibaocKfakp5eaipblbpEi:T:j83ibaocafhoavclfgval6mbkkdnalaeSmbaiaeciGgvcitgofcbcaao9R;8kbaiabalcitfgwao;8qbbdnavTmbaiaipblbgraipblzgDpmlvorxmPsCXQL358E8Fgqczp:Segkclp:RepklaaipxbbjZbbjZbbjZbbjZpx;Zl81Z;Zl81Z;Zl81Z;Zl81Zakpxibbbibbbibbbibbbp9qp;6ep;NegkaraDpmbediwDqkzHOAKY8AEgrczp:Reczp:Sep;6ep;MegDaDp;Meakarczp:Sep;6ep;Megxaxp;Meakaqczp:Reczp:Sep;6ep;Megqaqp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jepxb;:FSb;:FSb;:FSb;:FSgkp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbgmp9oaxakp;Mearp;Keczp:Rep9qgxaDakp;Mearp;Keamp9oaqakp;Mearp;Keczp:Rep9qgkpmbezHdiOAlvCXorQLgrp5baipblapEb:T:j83ibaiarp5eaipblapEe:T:j83iwaiaxakpmwDKYqk8AExm35Ps8E8Fgkp5baipblapEd:T:j83izaiakp5eaipblapEi:T:j83iKkawaiao;8qbbkk:Pddiue978Jjjjjbc;ab9Rhidnadcd4ae2glc98GgvTmbcbheabhdinadadpbbbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbadczfhdaeclfgeav6mbkkdnavalSmbaialciGgecdtgdVcbc;abad9R;8kbaiabavcdtfgvad;8qbbdnaeTmbaiaipblbgocwp:Recwp:Sep;6eaocep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepklbkavaiad;8qbbkk9teiucbcbydj1jjbgeabcifc98GfgbBdj1jjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkkebcjwklz:Dbb",a=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),i=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var r=WebAssembly.validate(a)?o(e):o(t),n,s=WebAssembly.instantiate(r,{}).then(function(x){n=x.instance,n.exports.__wasm_call_ctors()});function o(x){for(var m=new Uint8Array(x.length),y=0;y<x.length;++y){var v=x.charCodeAt(y);m[y]=v>96?v-97:v>64?v-39:v+4}for(var A=0,y=0;y<x.length;++y)m[A++]=m[y]<60?i[m[y]]:(m[y]-60)*64+m[++y];return m.buffer.slice(0,A)}function l(x,m,y,v,A,w,g){var S=x.exports.sbrk,M=v+3&-4,I=S(M*A),T=S(w.length),z=new Uint8Array(x.exports.memory.buffer);z.set(w,T);var j=m(I,v,A,T,w.length);if(j==0&&g&&g(I,M,A),y.set(z.subarray(I,I+v*A)),S(I-S(0)),j!=0)throw new Error("Malformed buffer data: "+j)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],u=0;function f(x){var m={object:new Worker(x),pending:0,requests:{}};return m.object.onmessage=function(y){var v=y.data;m.pending-=v.count,m.requests[v.id][v.action](v.value),delete m.requests[v.id]},m}function b(x){for(var m="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(r)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+_.name+";"+l.toString()+_.toString(),y=new Blob([m],{type:"text/javascript"}),v=URL.createObjectURL(y),A=d.length;A<x;++A)d[A]=f(v);for(var A=x;A<d.length;++A)d[A].object.postMessage({});d.length=x,URL.revokeObjectURL(v)}function p(x,m,y,v,A){for(var w=d[0],g=1;g<d.length;++g)d[g].pending<w.pending&&(w=d[g]);return new Promise(function(S,M){var I=new Uint8Array(y),T=++u;w.pending+=x,w.requests[T]={resolve:S,reject:M},w.object.postMessage({id:T,count:x,size:m,source:I,mode:v,filter:A},[I.buffer])})}function _(x){var m=x.data;if(!m.id)return self.close();self.ready.then(function(y){try{var v=new Uint8Array(m.count*m.size);l(y,y.exports[m.mode],v,m.count,m.size,m.source,y.exports[m.filter]),self.postMessage({id:m.id,count:m.count,action:"resolve",value:v},[v.buffer])}catch(A){self.postMessage({id:m.id,count:m.count,action:"reject",value:A})}})}return{ready:s,supported:!0,useWorkers:function(x){b(x)},decodeVertexBuffer:function(x,m,y,v,A){l(n,n.exports.meshopt_decodeVertexBuffer,x,m,y,v,n.exports[c[A]])},decodeIndexBuffer:function(x,m,y,v){l(n,n.exports.meshopt_decodeIndexBuffer,x,m,y,v)},decodeIndexSequence:function(x,m,y,v){l(n,n.exports.meshopt_decodeIndexSequence,x,m,y,v)},decodeGltfBuffer:function(x,m,y,v,A,w){l(n,n.exports[h[A]],x,m,y,v,n.exports[c[w]])},decodeGltfBufferAsync:function(x,m,y,v,A){return d.length>0?p(x,m,y,h[v],c[A]):s.then(function(){var w=new Uint8Array(x*m);return l(n,n.exports[h[v]],w,x,m,y,n.exports[c[A]]),w})}}})(),No=new Mo;await ko.ready,No.setMeshoptDecoder(ko);var Un=globalThis.PUP_PARTS??"/denparts/",bt=await(await fetch(`${Un}chart.json`)).json(),_r=t=>{let e=bt.files.indexOf(t);if(e<0)throw new Error(`no file ${t}`);return e},xf=[{body:"9703c861",other:"7a3f7978",face:"531cb9b9",ears:"80bb84da",tail:"df42ebb0"},{body:"20f9d689",ears:"0d80ec9b"},{body:"18c2d6bb",other:"4c5d7510",face:"7deb9f09",ears:"c73be957"},{body:"a40accaf",other:"ec30c3f6",ears:"1c16f834",tail:"7c8a3cf4"},{body:"0db5c2fc",face:"8940e53a",ears:"4ccf7346",tail:"543a0a17"},{body:"f5d39aef",other:"7b4894cb",face:"dfd87a69",ears:"46778344"}];function yf(t,e=!1){let a=xf[t];return{cls:t,id:`base${t}${e?"b":""}`,body:_r(e&&a.other?a.other:a.body),parts:["face","ears","tail"].filter(i=>a[i]).map(i=>({slot:i,file:_r(a[i])}))}}var Ni=null;function _f(t){let e=bt.pups[t-bt.first];if(!e||e.slice(1,1+bt.slots.length).some(a=>a>=0))return!1;if(!Ni){Ni=new Map;for(let a of bt.pups)a&&Ni.set(a[0],(Ni.get(a[0])??0)+1)}return Ni.get(e[0])===1}function Mf(t){let e=bt.pups[t-bt.first];return e?{cls:e[1+bt.slots.length],id:`pup${t}`,body:e[0],parts:bt.slots.map((a,i)=>({slot:a,file:e[i+1]})).filter(a=>a.file>=0)}:null}function wf(t){let e=/^pup(\d+)$/.exec(t.id);return{cls:t.cls,id:t.id,pup:e?+e[1]:null,body:_r(t.body),parts:t.parts.map(([a,i])=>({slot:a,file:_r(i)}))}}var Sf=Ue,Ya=W;function Af(t,e,a){t.updateWorldMatrix(!0,!1);let i=t.geometry,r=i.attributes.position.count,n=i.attributes.skinIndex,s=i.attributes.skinWeight,o=new Float32Array(r*3),l=new Float32Array(r*3),c=new Ya,h=new Ya,d=new Ya,u=new Ya,f=t.skeleton.bones.map(e),b=f.map((x,m)=>new Sf().multiplyMatrices(a.get(x)??x.matrixWorld,t.skeleton.boneInverses[m]).multiply(t.bindMatrix)),p=b.map(x=>new Ce().setFromMatrix4(x));for(let x=0;x<r;x+=1){c.fromBufferAttribute(i.attributes.position,x),h.set(0,0,0),d.set(0,0,0);let m=0;for(let y=0;y<4;y+=1){let v=s.getComponent(x,y);if(!v)continue;let A=n.getComponent(x,y);m+=v,h.addScaledVector(u.copy(c).applyMatrix4(b[A]),v),i.attributes.normal&&d.addScaledVector(u.fromBufferAttribute(i.attributes.normal,x).applyMatrix3(p[A]),v)}h.multiplyScalar(1/(m||1)).toArray(o,x*3),d.normalize().toArray(l,x*3)}let _=new Ut;for(let[x,m]of Object.entries(i.attributes))/^(position|normal|tangent)$/.test(x)||_.setAttribute(x,m);return _.setAttribute("position",new Xe(o,3)),_.setAttribute("normal",new Xe(l,3)),i.index&&_.setIndex(i.index),_.computeBoundingSphere(),{geometry:_,bones:f}}async function If(t,e=.4,a=1.2,i=1.1){let r=performance.now(),n=await Promise.all([t.body,...t.parts.map(w=>w.file)].map(w=>No.loadAsync(`${Un}${bt.files[w]}.glb`))),s=performance.now()-r;[t.body,...t.parts.map(w=>w.file)].forEach((w,g)=>{let{json:S,associations:M}=n[g].parser;for(let[I,T]of M)if(I.isTexture&&T.textures!==void 0){let z=S.textures[T.textures];I.userData.from=[`${bt.files[w]}.glb`,z.extensions?.EXT_texture_webp?.source??z.source]}});let o=n[0].scene,l=new Mi,c=new Mi;l.name=t.id,c.add(o),l.add(c),o.updateMatrixWorld(!0);let h={},d=new Map;o.traverse(w=>{if(w.isSkinnedMesh)for(let g of w.skeleton.bones)h[g.name]??=g});for(let w of Object.values(h))d.set(w,w.matrixWorld.clone());let u=[];o.traverse(w=>{w.isSkinnedMesh&&u.push([w,"body",o])});let f=t.parts.some(w=>w.slot==="face");t.parts.forEach((w,g)=>{let S=n[g+1].scene;S.updateMatrixWorld(!0),S.traverse(M=>{M.isSkinnedMesh&&u.push([M,w.slot,S])})});let b=[],p=new Map;for(let[w,g,S]of u){if(w.userData.baseFace&&f){w.visible=!1;continue}let M=C=>{if(h[C.name])return h[C.name];if(p.has(C))return p.get(C);let E=C.parent;for(;E&&E!==S&&!h[E.name];)E=E.parent;let L=E&&h[E.name]?h[E.name]:o,G=new bn;return G.name=`${C.name} (part)`,G.matrix.copy((h[E?.name]?E:S).matrixWorld).invert().multiply(C.matrixWorld),G.matrix.decompose(G.position,G.quaternion,G.scale),L.add(G),G.updateMatrixWorld(!0),d.set(G,G.matrixWorld.clone()),p.set(C,G),G},{geometry:I,bones:T}=Af(w,M,d);I.userData.of=`${bt.files[g==="body"?t.body:t.parts.find(C=>C.slot===g).file]}`;let z=new dr(I,w.material),j=g==="body"?/^(Ear|Tail|Head|Face)_?1/.exec(w.name.replace(/\s/g,""))?.[1].toLowerCase():g,k=j==="face"||!!w.userData.baseFace;z.name=k?"face":{tail:"Tail",ears:"Ears",ear:"Ears",head:"head"}[j]??(g==="body"?/outfit/i.test(w.material.name)?"outfit":"body":g),z.userData={slot:g,face:k},z.frustumCulled=!1,z.castShadow=z.receiveShadow=!z.userData.face,z.renderOrder=z.userData.face?1:0,z.skeleton=new Ys(T,T.map(C=>d.get(C).clone().invert())),b.push(z)}o.traverse(w=>{w.isSkinnedMesh&&(w.visible=!1)});let _=[];o.traverse(w=>{w.isSkinnedMesh&&_.push(w)}),_.forEach(w=>w.removeFromParent());for(let w of b)o.add(w),w.updateMatrixWorld(!0),w.bindMatrix.copy(w.matrixWorld).identity(),w.bindMatrixInverse.identity(),w.bindMode=oi;let x=new ht,m=new Ya;for(let w of b)if(w.name==="body"){let g=w.geometry.attributes.position;for(let S=0;S<g.count;S+=1)x.expandByPoint(m.fromBufferAttribute(g,S))}let y=e?e/new Ya().setFromMatrixPosition(d.get(h.head)).distanceTo(m.setFromMatrixPosition(d.get(h.pelvis))):i/(x.max.y-x.min.y);c.scale.setScalar(y),c.position.y=-x.min.y*y;let v=new ih(o),A={};for(let w of n[0].animations){let g=w.clone();g.tracks=g.tracks.filter(S=>S.name.endsWith(".quaternion")||S.name==="pelvis.position"),A[/run/i.test(w.name)?"run":"idle"]=v.clipAction(g)}return A.idle?.play(),l.updateMatrixWorld(!0),{root:l,height:a,meshes:b,bones:h,scale:y,loadMs:s,files:[t.body,...t.parts.map(w=>w.file)].map(w=>bt.files[w]),update(w){v.update(w),l.updateMatrixWorld(!0)},setOutline(){},setSpeed(){},lookAt(){},dispose(){for(let w of b)w.geometry.dispose(),w.skeleton.dispose();l.removeFromParent()}}}var Co=new Map;function ma(t,e,{color:a="#ffffff",map:i=null,camo:r=null,dark:n=!1,side:s=Fi}={},o=Co){if(o.has(e))return o.get(e);let l=t.material.clone();if(l.color=Array.isArray(a)?new ze(...a):new ze(a),i&&(l.map=i),l.side=s,l.envMapIntensity=.7,l.metalness=0,o.set(e,l),l.userData={cloth:{key:e,color:a,camo:r,dark:n,side:s,own:!!i}},n&&(l.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
if (!gl_FrontFacing) diffuseColor.rgb = min(diffuseColor.rgb * 0.05, vec3(0.012));`)},l.customProgramCacheKey=()=>"fit dark inside"),r){let[c,h]=r.map(d=>new ze(d));l.onBeforeCompile=d=>{d.uniforms.camoA={value:c},d.uniforms.camoB={value:h},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRest = position;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRest; uniform vec3 camoA, camoB; float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));} float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}`).replace("#include <map_fragment>",`#include <map_fragment>
{ vec3 q = vRest * vec3(8., 12., 8.); float a = n3(q + 3.1) * .7 + n3(q * 2.4) * .3, b = n3(q * 1.2 + 11.7) * .7 + n3(q * 2.7 + 5.) * .3; vec3 t = mix(diffuse, camoA, smoothstep(.5, .58, a) * .8); t = mix(t, camoB, smoothstep(.58, .66, b) * .6); diffuseColor.rgb *= t / max(diffuse, vec3(.01)); }`)},l.customProgramCacheKey=()=>"fit camo"}if(n||e.startsWith("uniform")){let c=l.onBeforeCompile,h=l.customProgramCacheKey();l.onBeforeCompile=(d,u)=>{c.call(l,d,u),d.fragmentShader=d.fragmentShader.replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.specularF90 = 0.1;`)},l.customProgramCacheKey=()=>`${n||r?h:"fit"} matt`}if(e.startsWith("uniform")){let c=l.onBeforeCompile,h=l.customProgramCacheKey();l.onBeforeCompile=(d,u)=>{c.call(l,d,u),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute float lift;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 e = projectionMatrix * vec4(mvPosition.xyz * (1. - lift / max(length(mvPosition.xyz), .1)), 1.); gl_Position.z = e.z / e.w * gl_Position.w; }`)},l.customProgramCacheKey=()=>`${h} lift`}return l}var Tf=(t=Co)=>{t.has("visor")||t.set("visor",Object.assign(new ua({color:"#ffffff",vertexColors:!0,transparent:!0,opacity:1,roughness:.16,metalness:0,envMapIntensity:.9,side:Fi,depthWrite:!1}),{forceSinglePass:!0}));let e=t.get("visor");return e.userData.glass=!0,e},nt=(t,...e)=>{let a=Math.max(...e);for(let i of t)a=Math.max(a,i);return a},Za=(t,...e)=>{let a=Math.min(...e);for(let i of t)a=Math.min(a,i);return a},Ef=W,ge=(t=0,e=0,a=0)=>new Ef(t,e,a),Te=Math.PI*2,Le=Math.PI/2,te=Math.PI/180,{clamp:Ie,lerp:be,smoothstep:we}=Ia,ba=t=>Math.atan2(Math.sin(t),Math.cos(t)),kf=new Mo,Qa=new Map,Mr={},Nf=t=>{let e=Ci[t];return Promise.all([...[e.head,e.body,"uniform","boots","glove"].map(ga),Dn()])},ga=t=>(Qa.has(t)||Qa.set(t,kf.loadAsync(new URL(`./light/${t}.glb`,import.meta.url).href).then(e=>{let a;return e.scene.traverse(i=>{i.isMesh&&(a=i)}),Mr.piece?.(t,e),a})),Qa.get(t)),Dn=()=>(Qa.has("tint")||Qa.set("tint",(typeof Image>"u"?new vo().setOptions({premultiplyAlpha:"none",colorSpaceConversion:"none"}).loadAsync(new URL("./light/boots_tint.webp",import.meta.url).href).then(t=>{let e=new zt(t);return e.needsUpdate=!0,e}):new fo().loadAsync(new URL("./light/boots_tint.webp",import.meta.url).href)).then(t=>(t.flipY=!1,t.colorSpace=Je,t.wrapS=t.wrapT=Ma,Mr.picture?.("boots_tint.webp",t.image),t))),Qa.get("tint")),Ci={infantry:{head:"infantry_helmet",body:"infantry_vest",cloth:{color:"#a3aa76",camo:["#666d47","#b5aa7e"]},boots:{grey:!0,color:"#54402f"},gloves:"#8d8d88"},swat:{head:"swat_helmet",body:"swat_vest",tint:"#dfe8fa",vest:[2.6,2.95,3.65],cloth:{color:"#8093b0"},boots:{grey:!0,color:"#3b3c3f"},gloves:"#77777a"},recon:{head:"recon_hat",body:"recon_rig",cloth:{color:"#cdb287",camo:["#a58a60","#ddc79f"]},short:!0,boots:{grey:!0,color:"#b08a5c"}}},wr={infantry_helmet:{mid:[0,.42,-.02],half:[.395,.48,.47],goggles:1.13,strap:([t,e,a])=>e<.275||e<(a>.2?.44:.29+Math.max(0,a-.08)*1.25)||e<.47&&Math.hypot(t/.36,(a+.02)/.43)<.9},swat_helmet:{mid:[0,.4,-.1],half:[.345,.4,.4],shell:1.13,tone:58,visor:!0,strap:([t,e,a])=>e<.245||e<(a>.12?.42:.25)||e<.44&&Math.hypot(t/.325,(a+.1)/.37)<.88},recon_hat:{base:.12,round:.31,top:.42},infantry_vest:{cz:0,turn:.5,up:60,wide:.42,show:.27,strap:[44,62,124,136,.7]},swat_vest:{cz:-.03,turn:.5,up:66,wide:.42,show:.45,keep:.68,roll:.75,patch:[.797,.398,.892,.446]},recon_rig:{open:!0,harness:{tip:.47,side:.84,wide:32,top:.415,end:-.03},cz:-.02,turn:.5,up:66,wide:.4,show:.2,roll:0}},Ot=/^(head|eye|jaw)/i,Sr=/^(pelvis|spine|neck|clav)/i,Cf=/^(spine|neck|clav)/i,Ar=/^(upperarm|lowerarm)/i,Ir=/^(hand|middle|index|ring|pinky|thumb|cup_[lr])/i,Ln=/^(thigh|calf)/i,$a=/^(foot|ball)/i,Ri=t=>t.name.replace("cravicre","clavicle").replace("rowerarm","lowerarm").replace("middre","middle");function Ro(t){let e=t.scale,a=t.meshes,i=(()=>{let d=1/0;for(let u of a)if(u.userData.slot==="body"&&!u.userData.face){let f=u.geometry.attributes.position;for(let b=0;b<f.count;b+=1)d=Math.min(d,f.getY(b))}return d})(),r=a.filter(d=>!d.userData.gear).map(d=>{let{position:u,skinIndex:f,skinWeight:b}=d.geometry.attributes,p=d.skeleton.bones.map(Ri),_=[],x=[];for(let m=0;m<u.count;m+=1){let y=0;for(let v=1;v<4;v+=1)b.getComponent(m,v)>b.getComponent(m,y)&&(y=v);x.push(p[f.getComponent(m,y)]),_.push(ge(u.getX(m)*e,(u.getY(m)-i)*e,u.getZ(m)*e))}return{o:d,pts:_,bone:x,ix:d.geometry.index.array,slot:d.userData.slot,face:d.userData.face}}),n=r.filter(d=>d.slot==="body"&&!d.face),s=d=>{let u=n[0].o.skeleton,f=u.bones.findIndex(p=>Ri(p)===d),b=ge().setFromMatrixPosition(u.boneInverses[f].clone().invert());return ge(b.x*e,(b.y-i)*e,b.z*e)},o=!n.some(d=>d.bone.some(u=>$a.test(u))),l=d=>{let u=[];for(let f of n)for(let b=0;b<f.ix.length;b+=3){let p=[f.ix[b],f.ix[b+1],f.ix[b+2]];!(o&&f.cup[p[0]])&&d(p.map(_=>f.bone[_]),p.map(_=>f.pts[_]))&&u.push(p.map(_=>f.pts[_]))}return u};for(let d of n){let u=d.pts.map((m,y)=>y),f=m=>{for(;u[m]!==m;)m=u[m]=u[u[m]];return m},b=new Map;d.pts.forEach((m,y)=>{let v=[m.x,m.y,m.z].map(A=>Math.round(A*5e3)).join();b.has(v)?u[f(y)]=f(b.get(v)):b.set(v,y)});for(let m=0;m<d.ix.length;m+=3)u[f(d.ix[m])]=f(d.ix[m+1]),u[f(d.ix[m+1])]=f(d.ix[m+2]);let p=new Set,_=new Map;d.pts.forEach((m,y)=>{/^pelvis/i.test(d.bone[y])||p.add(f(y)),_.set(f(y),(_.get(f(y))??0)+1)}),d.cup=d.pts.map((m,y)=>!p.has(f(y)));let x=Math.max(0,...[..._].filter(([m])=>!p.has(m)).map(m=>m[1]));d.bowl=d.pts.map((m,y)=>d.cup[y]&&_.get(f(y))===x)}let c=Rf(n,s,l),h=0;for(let d of n)for(let u of d.bone)($a.test(u)||/^calf/i.test(u))&&(h+=1);return{k:e,low:i,skins:r,body:n,J:s,tris:l,ruff:c,cup:h<40,rest:d=>[d.x/e,d.y/e+i,d.z/e]}}function Rf(t,e,a){let i=e("upperarm_l").y,r=(e("spine_01").z+e("spine_03").z)/2,n=48,s=i-.16,o=46,l=new st(n,o),c=(o-1)*.01;Qe(a(f=>f.every(b=>Sr.test(b)||Ot.test(b))),.008,f=>l.put(Math.atan2(f.x,f.z-r),(f.y-s)/c,Math.hypot(f.x,f.z-r)));let h=0,d=Ht(n,f=>{for(let b=0;b<n;b+=1){let p=Array.from({length:o},(_,x)=>l.m[x*n+b]);for(let _=6;_<30&&Number.isNaN(f[b]);_+=1){if(!p[_]||nt(p.slice(_-6,_))<p[_]+.003)continue;let x=(v,A,w)=>{let g=v;for(let S=v+1;S<Math.min(o,v+w);S+=1)if(p[S]&&(A?p[S]>p[g]:p[S]<p[g]))g=S;else if(p[S]&&Math.abs(p[S]-p[g])>.012)break;return g},m=x(_,!0,11),y=x(m,!1,12);p[m]>p[_]+.004&&p[y]<p[m]-.02&&(f[b]=s+y*.01)}Number.isNaN(f[b])||(h+=1)}});if(h<n*.6)return null;let u=kt(Et(d,2,2));for(let f of t)f.pts.forEach((b,p)=>{let _=u(Math.atan2(b.x,b.z-r));/^head/i.test(f.bone[p])&&b.y<_+.004&&b.y>_-.2&&(f.bone[p]="neck ruff")});return u}var st=class{constructor(t,e,a=!0){this.na=t,this.nv=e,this.loop=a,this.m=new Float32Array(t*e)}put(t,e,a,i){let{na:r,nv:n,m:s}=this,o=(Math.round(t/Te*r)%r+r)%r,l=Math.round(e*(n-1));if(l<0||l>=n)return;let c=l*r+o;s[c]=s[c]?i?Math.min(s[c],a):Math.max(s[c],a):a}fill(){let{na:t,nv:e}=this;for(let a=0;a<200;a+=1){let i=0,r=this.m.slice();for(let n=0;n<e;n+=1)for(let s=0;s<t;s+=1)if(!this.m[n*t+s]){let o=0,l=0;for(let[c,h]of[[1,0],[-1,0],[0,1],[0,-1]]){let d=this.m[Ie(n+h,0,e-1)*t+(s+c+t)%t];d&&(o+=d,l+=1)}l?r[n*t+s]=o/l:i+=1}if(this.m=r,!i)break}return this}pass(t,e,a=e){let{na:i,nv:r,m:n}=this,s=new Float32Array(n.length);for(let o=0;o<r;o+=1)for(let l=0;l<i;l+=1){let c=t==="avg"?0:n[o*i+l],h=0;for(let d=-a;d<=a;d+=1)for(let u=-e;u<=e;u+=1){let f=n[Ie(o+d,0,r-1)*i+(l+u+i*2)%i];t==="avg"?(c+=f,h+=1):c=t==="min"?Math.min(c,f):Math.max(c,f)}s[o*i+l]=t==="avg"?c/h:c}return this.m=s,this}at(t,e){let{na:a,nv:i,m:r}=this,n=(t/Te%1+1)%1*a,s=Ie(e,0,1)*(i-1),o=Math.floor(n)%a,l=Math.min(i-2,Math.floor(s)),c=n-Math.floor(n),h=s-l,d=(u,f)=>r[f*a+u%a];return(d(o,l)*(1-c)+d(o+1,l)*c)*(1-h)+(d(o,l+1)*(1-c)+d(o+1,l+1)*c)*h}};function Qe(t,e,a){let i=ge();for(let[r,n,s]of t){let o=Ie(Math.ceil(Math.max(r.distanceTo(n),n.distanceTo(s),s.distanceTo(r))/e),1,40);for(let l=0;l<=o;l+=1)for(let c=0;c<=o-l;c+=1)a(i.copy(r).multiplyScalar(1-(l+c)/o).addScaledVector(n,l/o).addScaledVector(s,c/o))}}var Ht=(t,e)=>{let a=new Float32Array(t).fill(NaN);e(a);for(let i=0;i<t&&a.some(Number.isNaN);i+=1){let r=a.slice();for(let n=0;n<t;n+=1)if(Number.isNaN(r[n])){let s=[r[(n+1)%t],r[(n+t-1)%t]].filter(o=>!Number.isNaN(o));s.length&&(a[n]=s.reduce((o,l)=>o+l)/s.length)}}return a},Et=(t,e,a=1)=>{let i=t.length;for(let r=0;r<a;r+=1)t=t.map((n,s,o)=>{let l=0;for(let c=-e;c<=e;c+=1)l+=o[(s+c+i)%i];return l/(2*e+1)});return t},kt=t=>e=>{let a=t.length,i=(e/Te%1+1)%1*a,r=Math.floor(i)%a,n=i-Math.floor(i);return t[r]*(1-n)+t[(r+1)%a]*n};function zi(t){let{position:e,normal:a,uv:i}=t.geometry.attributes,r=t.geometry.index.array,n=e.count,s=[],o=[],l=[],c=new Int32Array(n),h=new Map,d=0;for(let f=0;f<n;f+=1){o.push(ge().fromBufferAttribute(e,f)),l.push([i.getX(f),i.getY(f)]);let b=[0,1,2].map(m=>Math.round(e.getComponent(f,m)*4e3)).join(),p=h.get(b)??h.set(b,[]).get(b),_=ge().fromBufferAttribute(a,f);s.push(_);let x=p.find(m=>m[0].dot(_)>.55);x?c[f]=x[1]:(p.push([_,d]),c[f]=d,d+=1)}let u=[];for(let f=0;f<r.length;f+=3)u.push([r[f],r[f+1],r[f+2]]);return{p:o,u:l,nor:s,weld:Array.from(c),t:u,next:d}}var zo=(t,e)=>{let a=t.p.map(e);return t.t=t.t.filter(i=>!(a[i[0]]&&a[i[1]]&&a[i[2]])),t},Po=(t,e,a,i)=>(t.p.push(t.p[e].clone().lerp(t.p[a],i)),t.u.push([be(t.u[e][0],t.u[a][0],i),be(t.u[e][1],t.u[a][1],i)]),t.w&&t.w.push(be(t.w[e],t.w[a],i)),t.p.length-1);function va(t,e,a,i=2){for(let r=0;r<i;r+=1){let n=t.p.map((d,u)=>e(d,u)),s=new Map,o=new Map,l=(d,u)=>{let f=t.p[d].distanceTo(t.p[u]);return f>a&&(n[d]>0!=n[u]>0||Math.min(Math.abs(n[d]),Math.abs(n[u]))<f*.25)},c=(d,u)=>{let f=d<u?`${d}_${u}`:`${u}_${d}`;if(!s.has(f)){let b=Po(t,d,u,.5),p=t.weld[d]<t.weld[u]?`${t.weld[d]}_${t.weld[u]}`:`${t.weld[u]}_${t.weld[d]}`;o.has(p)||o.set(p,t.next++),t.weld[b]=o.get(p),s.set(f,b)}return s.get(f)},h=[];for(let[d,u,f]of t.t){let b=[l(d,u),l(u,f),l(f,d)],p=b.filter(Boolean).length;if(!p){h.push([d,u,f]);continue}if(p===3){let x=c(d,u),m=c(u,f),y=c(f,d);h.push([d,x,y],[x,u,m],[y,m,f],[x,m,y]);continue}let _=[d,u,f];if(p===1){for(;!l(_[0],_[1]);)_=[_[1],_[2],_[0]];let x=c(_[0],_[1]);h.push([_[0],x,_[2]],[x,_[1],_[2]])}else{for(;l(_[2],_[0]);)_=[_[1],_[2],_[0]];let x=c(_[0],_[1]),m=c(_[1],_[2]);h.push([x,_[1],m],[_[0],x,m],[_[0],m,_[2]])}}t.t=h}return t}function Kt(t,e){let a=t.p.map((o,l)=>e(o,l)),i=new Map,r=new Map,n=[],s=(o,l)=>{o>l&&([o,l]=[l,o]);let c=`${o}_${l}`;if(!i.has(c)){let h=Po(t,o,l,a[o]/(a[o]-a[l])),d=t.weld[o],u=t.weld[l],f=d<u?`${d}_${u}`:`${u}_${d}`;r.has(f)||r.set(f,t.next++),t.weld[h]=r.get(f),i.set(c,h)}return i.get(c)};for(let o of t.t){let l=o.map(_=>a[_]>0),c=l.filter(Boolean).length;if(!c)continue;if(c===3){n.push(o);continue}let h=c===1?l.indexOf(!0):l.indexOf(!1),d=o[h],u=o[(h+1)%3],f=o[(h+2)%3],b=s(d,u),p=s(d,f);(t.cut??=[]).push([b,p]),c===1?n.push([d,b,p]):n.push([b,u,f],[b,f,p])}return t.t=n,t}function aa(t,e,a,i=!1){let r=e[0].length,n=t.p.length;for(let s of e)for(let o of s)t.p.push(o),t.u.push([...a]),t.w&&t.w.push(0),t.weld.push(t.next++);for(let s=0;s<e.length-(i?0:1);s+=1)for(let o=0;o<r;o+=1){let l=n+s*r+o,c=n+s*r+(o+1)%r,h=n+(s+1)%e.length*r+o,d=n+(s+1)%e.length*r+(o+1)%r;t.t.push([l,c,h],[c,d,h])}if(!i)for(let s of[0,e.length-1])for(let o=1;o<r-1;o+=1){let l=[n+s*r,n+s*r+o,n+s*r+o+1];t.t.push(s?[l[0],l[1],l[2]]:[l[0],l[2],l[1]])}return t}var Uo=new Map;function ei(t,e,a){let i=Uo.get(e);if(!i){let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d",{willReadFrequently:!0});s.drawImage(t.material.map.image,0,0,128,128);let o=s.getImageData(0,0,128,128).data,l=t.geometry.attributes.uv;i=[];for(let c=0;c<l.count;c+=1){let h=Ie(Math.floor(l.getX(c)*128),1,126),d=Ie(Math.floor(l.getY(c)*128),1,126),u=(b,p)=>{let _=((d+p)*128+h+b)*4;return o[_]+o[_+1]+o[_+2]},f=[u(0,0),u(1,0),u(-1,0),u(0,1),u(0,-1)];nt(f)-Za(f)>40||i.push([f[0],l.getX(c),l.getY(c)])}i.sort((c,h)=>c[0]-h[0]),Uo.set(e,i)}let r=i[Math.floor((i.length-1)*a)]??[0,.5,.5];return[r[1],r[2]]}var On=new Map;function zf(t,e){if(!On.has(e)){let a=document.createElement("canvas");a.width=a.height=256;let i=a.getContext("2d",{willReadFrequently:!0});i.drawImage(t.material.map.image,0,0,256,256);let r=i.getImageData(0,0,256,256).data;On.set(e,([n,s])=>{let o=(Ie(Math.floor(s*256),0,255)*256+Ie(Math.floor(n*256),0,255))*4;return[r[o],r[o+1],r[o+2]]})}return On.get(e)}function Pf(t,e,a,i){let r=zf(e,a),n=i.harness,s=[],o=[],l=ei(e,a,.62),c=ei(e,a,.1),h=ge(),d=ge(),u=y=>{let v=Math.abs(Math.atan2(y.x,y.z-i.cz))/te;return y.y-be(n.tip,n.side,Math.min(1,v/n.wide))},f=[];for(let y of t.t){let[v,A,w]=y.map(g=>t.p[g]);if(h.copy(A).sub(v).cross(d.copy(w).sub(v)).normalize(),h.z<-.6&&[v,A,w].every(g=>Math.abs(g.x)<.22&&g.y>.12&&g.y<.38&&g.z>.05))for(let g of y)f.push([t.p[g].x,t.p[g].y,t.u[g][0],t.u[g][1]])}let b=y=>{let v=new Ce,A=ge(),w=[0,0,0,0,0,0];for(let[g,S,M,I]of f){let T=y?I:M;w[0]+=g*g,w[1]+=g*S,w[2]+=g,w[3]+=S*S,w[4]+=S,w[5]+=1,A.x+=g*T,A.y+=S*T,A.z+=T}return v.set(w[0],w[1],w[2],w[1],w[3],w[4],w[2],w[4],w[5]).invert(),A.applyMatrix3(v)},p=f.length>9?[b(0),b(1)]:null,_=(p?nt(f.map(([y,v,A,w])=>Math.hypot(p[0].x*y+p[0].y*v+p[0].z-A,p[1].x*y+p[1].y*v+p[1].z-w))):9)<.03?(y,v)=>{let A=Math.abs((y/.6%1+1)%1*2-1),w=be(-.18,.18,A),g=.25+v;return[p[0].x*w+p[0].y*g+p[0].z,p[1].x*w+p[1].y*g+p[1].z]}:()=>l;for(let y of t.t){let v=y.map(g=>r(t.u[g])).reduce((g,S)=>g.map((M,I)=>M+S[I]/3),[0,0,0]),A=(t.p[y[0]].y+t.p[y[1]].y+t.p[y[2]].y)/3,w=v[0]+v[1]+v[2];A>.4&&v[1]>v[0]*.95?s.push(y):A<n.top+.03&&o.push(w<75&&A>.05?y.map(g=>(t.p.push(t.p[g].clone()),t.u.push([...c]),t.weld.push(t.weld[g]),t.p.length-1)):y)}t.t=s,t.cut=[],va(t,u,.05,1),Kt(t,u),Pi(t,.004);let x=t.t,m=t.cut;return t.t=o,t.cut=[],Kt(t,y=>Math.min(y.z-n.end,n.top-y.y)),Pi(t,.004),t.t=t.t.concat(x),t.cut=[],{weave:_,hem:m}}function Uf(t,e,a,i,r,n=0){let s=n,o=t.p.length,l=[[-a,-.01],[-a,i*.5],[-a*.86,i],[a*.86,i],[a,i*.5],[a,-.01]],c=[];aa(t,e.map(([h,d],u)=>{let f=e[Math.max(0,u-1)][0],b=e[Math.min(e.length-1,u+1)][0],p=b.clone().sub(f).normalize(),_=ge().crossVectors(p,d).normalize();u&&(s+=h.distanceTo(e[u-1][0]));for(let[x]of l)c.push(r(s,x));return l.map(([x,m])=>h.clone().addScaledVector(_,x).addScaledVector(d,m))}),[0,0]),c.forEach((h,d)=>{t.u[o+d]=h})}function Pi(t,e){let a=new Map,i=o=>{for(;a.has(o)&&a.get(o)!==o;)o=a.get(o);return o};for(let o of t.t){let[l,c,h]=o.map(d=>i(t.weld[d]));for(let d of[l,c,h])a.set(d,l)}let r=new Map,n=ge(),s=ge();for(let o of t.t){n.copy(t.p[o[1]]).sub(t.p[o[0]]),s.copy(t.p[o[2]]).sub(t.p[o[0]]);let l=i(t.weld[o[0]]);r.set(l,(r.get(l)??0)+n.cross(s).length()/2)}return t.t=t.t.filter(o=>r.get(i(t.weld[o[0]]))>e),t}function Hn(t,e,a,i=.016){let r=new Map,n=new Map;for(let[h,d]of t.cut){let u=t.weld[h],f=t.weld[d];u!==f&&(n.set(u,t.p[h]),n.set(f,t.p[d]),(r.get(u)??r.set(u,new Set).get(u)).add(f),(r.get(f)??r.set(f,new Set).get(f)).add(u))}let s=new Set,o=[],l=h=>{let d=[h];s.add(h);for(let u=h;;){let f=[...r.get(u)].find(b=>!s.has(b));if(f===void 0)break;s.add(f),d.push(f),u=f}return d},c=[...r.keys()].sort((h,d)=>r.get(h).size-r.get(d).size);for(let h of c){if(s.has(h))continue;let d=l(h),u=d.length>6&&r.get(d[0]).has(d[d.length-1]),f=d.map(y=>n.get(y)),b=0,p=[0];for(let y=1;y<f.length;y+=1)p.push(b+=f[y].distanceTo(f[y-1]));if(b<.05)continue;let _=f.reduce((y,v)=>y.add(v),ge()).divideScalar(f.length);if(o.some(y=>y.filter(v=>f.some(A=>A.distanceTo(v)<.012)).length>y.length*.7))continue;o.push(f);let x=Math.max(5,Math.round(b/i)),m=[];for(let y=0,v=0;y<(u?x:x+1);y+=1){let A=b*y/x;for(;v<p.length-2&&p[v+1]<A;)v+=1;m.push(f[v].clone().lerp(f[v+1],Ie((A-p[v])/(p[v+1]-p[v]||1),0,1)))}for(let y=0;y<3;y+=1){let v=m.map(A=>A.clone());m.forEach((A,w)=>{!u&&(w===0||w===m.length-1)||A.copy(v[(w+m.length-1)%m.length]).add(v[(w+1)%m.length]).addScaledVector(v[w],2).multiplyScalar(.25)})}aa(t,m.map((y,v)=>{let A=m[u?(v+1)%m.length:Math.min(v+1,m.length-1)].clone().sub(m[u?(v+m.length-1)%m.length:Math.max(v-1,0)]).normalize(),w=ge(0,1,.3).cross(A).normalize(),g=ge().crossVectors(A,w);return[0,1,2,3,4].map(S=>y.clone().addScaledVector(w,Math.cos(S/5*Te)*e).addScaledVector(g,Math.sin(S/5*Te)*e))}),a,u)}}function Tr(t,e,a){let i=new Map,r=(k,C,E)=>`${k},${C},${E}`,n=[];for(let k of t.body){let C=k.o.geometry.attributes;for(let E=0;E<k.ix.length;E+=3){let L=[k.ix[E],k.ix[E+1],k.ix[E+2]];if(!L.every(P=>e(k.bone[P],k.pts[P])))continue;let[G,N,R]=L.map(P=>k.pts[P]),D=Ie(Math.ceil(Math.max(G.distanceTo(N),N.distanceTo(R),R.distanceTo(G))/.014),1,12);for(let P=0;P<=D;P+=1)for(let B=0;B<=D-P;B+=1){let F=[1-(P+B)/D,P/D,B/D],$=ge().addScaledVector(G,F[0]).addScaledVector(N,F[1]).addScaledVector(R,F[2]),U=[];if(L.forEach((Q,X)=>{for(let Z=0;Z<4;Z+=1){let ne=C.skinWeight.getComponent(Q,Z)*F[X],le=C.skinIndex.getComponent(Q,Z);ne&&a.test(Ri(k.o.skeleton.bones[le]))&&U.push([le,ne])}}),!U.length)continue;let H={p:$,w:U};n.push(H);let Y=r(Math.floor($.x/.03),Math.floor($.y/.03),Math.floor($.z/.03));(i.get(Y)??i.set(Y,[]).get(Y)).push(H)}}}let s=n.length,o=new Float64Array(s),l=new Float64Array(s),c=new Float64Array(s),h=new Int32Array(s+1),d=[],u=[];n.forEach((k,C)=>{o[C]=k.p.x,l[C]=k.p.y,c[C]=k.p.z;for(let[E,L]of k.w)d.push(E),u.push(L);h[C+1]=d.length});let f=1/0,b=1/0,p=1/0,_=-1/0,x=-1/0,m=-1/0,y=k=>Math.floor(k/.03);for(let k=0;k<s;k+=1){let C=y(o[k]),E=y(l[k]),L=y(c[k]);f=Math.min(f,C),b=Math.min(b,E),p=Math.min(p,L),_=Math.max(_,C),x=Math.max(x,E),m=Math.max(m,L)}let v=Math.max(0,_-f+1),A=Math.max(0,x-b+1),w=Math.max(0,m-p+1),g=new Int32Array(v*A*w+1),S=new Int32Array(s),M=k=>((y(o[k])-f)*A+y(l[k])-b)*w+y(c[k])-p;for(let k=0;k<s;k+=1)g[M(k)+1]+=1;for(let k=1;k<g.length;k+=1)g[k]+=g[k-1];{let k=g.slice();for(let C=0;C<s;C+=1)S[k[M(C)]++]=C}let I=new Int32Array(s),T=new Float64Array(s),z=new Float64Array(512),j=[];return(k,C=.02)=>{let E=Math.floor(k.x/.03),L=Math.floor(k.y/.03),G=Math.floor(k.z/.03),N=Math.max(1,Math.ceil(C*1.6/.03)),R=0,D=99;for(let U=0;U<12&&U<=D+N;U+=1)for(let H=Math.max(-U,f-E);H<=U&&E+H<=_;H+=1)for(let Y=Math.max(-U,b-L);Y<=U&&L+Y<=x;Y+=1){let Q=Math.abs(H)===U||Math.abs(Y)===U;for(let X=-U;X<=U;X+=Q||!U?1:2*U){let Z=G+X;if(Z<p||Z>m)continue;let ne=((E+H-f)*A+L+Y-b)*w+Z-p,le=g[ne+1];le>g[ne]&&(D=Math.min(D,U));for(let ye=g[ne];ye<le;ye+=1)I[R++]=S[ye]}}if(!R)for(;R<s;R+=1)I[R]=R;let P=9;for(let U=0;U<R;U+=1){let H=I[U],Y=o[H]-k.x,Q=l[H]-k.y,X=c[H]-k.z,Z=Math.sqrt(Y*Y+Q*Q+X*X);T[U]=Z,Z<P&&(P=Z)}j.length=0;let B=C*1.98;for(let U=0;U<R;U+=1){let H=T[U]-P;if(H>B)continue;let Y=Math.exp(-((H/C)**2));if(Y>.02)for(let Q=h[I[U]],X=h[I[U]+1];Q<X;Q+=1){let Z=d[Q];z[Z]||j.push(Z),z[Z]+=u[Q]*Y}}let F=j.map(U=>[U,z[U]]).sort((U,H)=>H[1]-U[1]).slice(0,4),$=F.reduce((U,H)=>U+H[1],0);for(let U of j)z[U]=0;return F.map(([U,H])=>[U,H/$])}}function Df(t,e){let a=new Map,i=(r,n)=>{let s=n*48+r;return a.has(s)||a.set(s,e(t.at(r/48*Te,n/31,0),.05)),a.get(s)};return r=>{let[n,s]=t.to(r);if(s<0)return e(r,.05);let o=(n/Te%1+1)%1*48,l=Ie(s,0,1)*31,c=Math.floor(o)%48,h=Math.min(30,Math.floor(l)),d=o-Math.floor(o),u=l-h,f=new Map;for(let[_,x,m]of[[c,h,(1-d)*(1-u)],[(c+1)%48,h,d*(1-u)],[c,h+1,(1-d)*u],[(c+1)%48,h+1,d*u]])if(m>0)for(let[y,v]of i(_,x))f.set(y,(f.get(y)??0)+v*m);let b=[...f].sort((_,x)=>x[1]-_[1]).slice(0,4),p=b.reduce((_,x)=>_+x[1],0);return b.map(([_,x])=>[_,x/p])}}function xa(t,e,a,i,r,n,s=null){if(s){let w=new Map,g=new Map;for(let z of a.t)for(let j=0;j<3;j+=1){let k=z[j],C=a.weld[k],E=a.weld[z[(j+1)%3]];w.has(C)||w.set(C,k),(g.get(C)??g.set(C,new Set).get(C)).add(E),(g.get(E)??g.set(E,new Set).get(E)).add(C)}let S=new Map;for(let[z,j]of w)S.set(z,new Map(n(a.p[j],j)));let M=S,I=new Map([...w].map(([z,j])=>[z,s(a.p[j],j)]));for(let z=0;z<10;z+=1){let j=new Map;for(let[k,C]of S){let E=I.get(k),L=g.get(k);if(E<.02||!L.size){j.set(k,C);continue}let G=new Map;for(let[N,R]of C)G.set(N,R*(1-E));for(let N of L)for(let[R,D]of S.get(N))G.set(R,(G.get(R)??0)+D*E/L.size);j.set(k,G)}S=j}let T=new Map;for(let[z,j]of S){let k=[...j].sort((E,L)=>L[1]-E[1]).slice(0,4),C=k.reduce((E,L)=>E+L[1],0);T.set(z,k.map(([E,L])=>[E,L/C]))}n=(z,j)=>T.get(a.weld[j])??[...M.get(a.weld[j])]}let o=new Map,l=[],c=[],h=[],d=[],u=[],f=e.body[0].o,b=[];for(let w of a.t)for(let g of w){if(!o.has(g)){o.set(g,l.length/3),l.push(...e.rest(a.p[g])),c.push(...a.u[g]),b.push(a.weld[g]);let S=n(a.p[g],g).slice();for(;S.length<4;)S.push([0,0]);for(let[M,I]of S)h.push(M),d.push(I)}u.push(o.get(g))}let p=new Map,_=ge(),x=ge(),m=ge();for(let w=0;w<u.length;w+=3){let g=[u[w],u[w+1],u[w+2]];_.fromArray(l,g[0]*3),x.fromArray(l,g[1]*3).sub(_),m.fromArray(l,g[2]*3).sub(_),x.cross(m);for(let S of g){let M=p.get(b[S]);M?M.add(x):p.set(b[S],x.clone())}}let y=new Float32Array(l.length);for(let w=0;w<b.length;w+=1)p.get(b[w]).clone().normalize().toArray(y,w*3);if(a.normal)for(let[w,g]of o)a.normal(w)?.toArray(y,g*3);let v=new Ut;if(v.setAttribute("position",new it(l,3)),v.setAttribute("normal",new Xe(y,3)),v.setAttribute("uv",new it(c,2)),v.setAttribute("skinIndex",new hn(h,4)),v.setAttribute("skinWeight",new it(d,4)),v.setIndex(u),v.computeBoundingSphere(),a.shade){let w=new Float32Array(l.length).fill(1);for(let[g,S]of o)a.shade.has(g)&&w.fill(a.shade.get(g),S*3,S*3+3);v.setAttribute("color",new Xe(w,3))}let A=new dr(v,r);return A.name=`Gear ${i}`,A.userData={slot:"gear",gear:i},A.frustumCulled=!1,A.castShadow=A.receiveShadow=!0,f.parent.add(A),A.bindMode=oi,A.bind(f.skeleton,new Ue),A.bindMatrixInverse.identity(),t.meshes.push(A),A}function Do(t){let e=t.tris(g=>g.every(S=>Ot.test(S))),a=e.flat(),i=(g,S)=>{let M=a.map(g).sort((I,T)=>I-T);return M[Math.floor((M.length-1)*S)]},r=i(g=>g.y,.995),n=i(g=>g.y,.02),s=i(g=>Math.abs(g.x),.97),o=i(g=>g.z,.01),l=i(g=>g.z,.97),c=ge(0,(r+n)/2,(o+l)/2),h=g=>{let S=g.x-c.x,M=g.y-c.y,I=g.z-c.z,T=Math.hypot(S,M,I)||1e-6;return[Math.atan2(S,I),Math.asin(Ie(M/T,-1,1)),T]},d=g=>g/Math.PI+.5,u=new st(96,56);Qe(e,.008,g=>{let[S,M,I]=h(g);u.put(S,d(M),I)}),u.fill();let f=u.m.slice();u.pass("min",3).pass("max",3);let b=u.m.slice();for(let g=0;g<3;g+=1)u.pass("avg",2),u.m=u.m.map((S,M)=>Math.max(S,b[M]-.003));{let g=C=>(C/55-.5)*Math.PI,S=ge(),M=ge(),I=ge(),T=ge(),z=Array.from({length:24},(C,E)=>[Math.cos(E/12*Te),Math.sin(E/12*Te),E<12?7*te:14*te]),j=C=>{let E={m:u.m.slice()},L=u.m.slice();for(let G=0;G<56;G+=1)if(!(g(G)<30*te))for(let N=0;N<96;N+=1){let R=N/96*Te,D=g(G);S.set(Math.sin(R)*Math.cos(D),Math.sin(D),Math.cos(R)*Math.cos(D)),M.set(Math.cos(R),0,-Math.sin(R)),I.crossVectors(S,M);let P=E.m[G*96+N];for(let[B,F,$]of z)T.copy(S).addScaledVector(M,B*Math.tan($)).addScaledVector(I,F*Math.tan($)).normalize(),P=C(P,u.at(Math.atan2(T.x,T.z),d(Math.asin(Ie(T.y,-1,1)))));L[G*96+N]=P}u.m=L},k=u.m.slice();j(Math.min),j(Math.max),u.pass("avg",1),u.m=u.m.map((C,E)=>be(k[E],Math.min(k[E],C),we(g(Math.floor(E/96)),34*te,48*te)))}let p=c.y+u.at(0,1),_=(g,S)=>u.at(g,d(S)),x=(g,S,M)=>ge(Math.sin(g)*Math.cos(S)*M,Math.sin(S)*M,Math.cos(g)*Math.cos(S)*M).add(c),m=new Float32Array(96).fill(-9);for(let g of t.skins){if(!g.face||!g.o.visible)continue;let S=g.o.material.map?.image,M=g.o.geometry.attributes.uv;if(!S)continue;let I=256,T=document.createElement("canvas");T.width=T.height=I;let z=T.getContext("2d",{willReadFrequently:!0});z.drawImage(S,0,0,I,I);let j=z.getImageData(0,0,I,I).data,k=g.o.material.map.flipY;for(let C=0;C<g.ix.length;C+=3){let E=[g.ix[C],g.ix[C+1],g.ix[C+2]];for(let L=0;L<=14;L+=1)for(let G=0;G<=14-L;G+=1){let N=[1-(L+G)/14,L/14,G/14],R=E.reduce((Y,Q,X)=>Y+M.getX(Q)*N[X],0),D=E.reduce((Y,Q,X)=>Y+M.getY(Q)*N[X],0),P=Ie(Math.floor((R-Math.floor(R))*I),0,I-1),B=Ie(Math.floor((k?1-D:D-Math.floor(D))*I),0,I-1);if(j[(B*I+P)*4+3]<110)continue;let F=ge();E.forEach((Y,Q)=>F.addScaledVector(g.pts[Y],N[Q]));let[$,U]=h(F),H=(Math.round($/Te*96)%96+96)%96;for(let Y=-2;Y<=2;Y+=1)m[(H+Y+96)%96]=Math.max(m[(H+Y+96)%96],U)}}}let y=nt(m),v=t.skins.filter(g=>g.slot==="ears").flatMap(g=>{let S=[],M=[];for(let T=0;T<g.ix.length;T+=3)M.push([g.pts[g.ix[T]],g.pts[g.ix[T+1]],g.pts[g.ix[T+2]]]);let I=new Set;return Qe(M,.014,T=>{let z=`${Math.round(T.x/.015)},${Math.round(T.y/.015)},${Math.round(T.z/.015)}`;I.has(z)||(I.add(z),S.push(T.clone()))}),S}),A=Array.from({length:96},(g,S)=>{let M=9,I=-9;for(let T=0;T<56;T+=1){let z=(T/55-.5)*Math.PI;Math.abs(z)<45*te&&f[T*96+S]>u.m[T*96+S]+.012&&(M=Math.min(M,z),I=Math.max(I,z))}return[M,I]}),w=t.body.flatMap(g=>g.pts.filter((S,M)=>Ot.test(g.bone[M])));return{C:c,R:_,at:x,polar:h,fur:w,tuft:A,top:Math.min(r,p),low:n,wide:s,paint:m,brow:y,ears:v}}var Lo=(t,e,a)=>Math.min(t,e)-Math.max(a-Math.abs(t-e),0)**2/a/4;function jn(t,e,a,i=.01,r=!1,n=null,s=null){let o=Array.from({length:40},(d,u)=>[Math.cos(u/40*Te),Math.sin(u/40*Te)]),l=[];for(let d of[-1,1]){let u=[],f=ge(),b=s?.[d]?t.ears.filter(M=>{let[I,T,z]=t.polar(M);return M.x*d>0&&z<t.R(I,T)+.002}).map(M=>M.clone().sub(t.C).normalize()):null;for(let M of t.ears){if(M.x*d<=0)continue;if(b?.length){let[k,C,E]=t.polar(M);if(E>t.R(k,C)+t.wide*.075)continue;let L=M.clone().sub(t.C).normalize();if(!b.some(G=>G.dot(L)>.995))continue}let[I,T,z]=t.polar(M);if(T<e(I)||z<t.R(I,T)-.012||(n?Math.abs(z-n(I,T))>.018:z>t.R(I,T)+a))continue;let j=M.clone().sub(t.C).normalize();u.push(j),f.add(j)}if(u.length<4)continue;f.normalize();let p=ge(f.z,0,-f.x).normalize(),_=ge().crossVectors(f,p),x=M=>{let I=Ie(M.dot(f),-1,1),T=M.dot(p),z=M.dot(_),j=Math.hypot(T,z)||1e-6,k=Math.acos(I)/j;return[T*k,z*k]},m=u.map(x),y=()=>o.map(([M,I])=>nt(m.map(T=>T[0]*M+T[1]*I)));if(r){let M=y();for(let I of t.fur){if(I.x*d<=0)continue;let[T,z,j]=t.polar(I);if(z<e(T)||j<t.R(T,z)+.014)continue;let k=x(I.clone().sub(t.C).normalize()),C=-9;for(let E=0;E<40;E+=1)C=Math.max(C,k[0]*o[E][0]+k[1]*o[E][1]-M[E]);C<.075&&m.push(k)}}let v=y(),A=Et(v,1,2),w=nt(v.map((M,I)=>M-A[I]),0),g=nt(v.map((M,I)=>(M+v[(I+40/2)%40])/2)),S=A.map(M=>M+w*.8+g*.04+i/t.wide);l.push({side:d,f:M=>{let I=x(M),T=-9;for(let z=0;z<40;z+=1)T=Math.max(T,I[0]*o[z][0]+I[1]*o[z][1]-S[z]);return T}})}let c=ge(),h=(d,u)=>{c.copy(d).sub(t.C);let f=c.length();c.divideScalar(f);let b=9;for(let p of l)(!u||p.side===u)&&(b=Math.min(b,p.f(c)*f));return b};return h.sides=l.map(d=>d.side),h}function Lf(t,e){let a=new st(96,56),i=s=>(s/55-.5)*Math.PI,r=new Float32Array(5376);for(let s=0;s<56;s+=1)for(let o=0;o<96;o+=1)r[s*96+o]=t.R(o/96*Te,i(s));a.m=r.slice();for(let s=0;s<3;s+=1)a.pass("avg",6,4);let n=()=>{for(let s=0;s<56;s+=1){let o=we(i(s),62*te,84*te);if(!o)continue;let l=0;for(let c=0;c<96;c+=1)l+=a.m[s*96+c]/96;for(let c=0;c<96;c+=1)a.m[s*96+c]=be(a.m[s*96+c],l,o)}};n();for(let s=0;s<6;s+=1){let o=new st(96,56);for(let l=0;l<56;l+=1)for(let c=0;c<96;c+=1){let h=l*96+c;o.m[h]=i(l)>e(c/96*Te)-5*te?Math.max(0,r[h]-a.m[h]):0}o.pass("max",3).pass("avg",3).pass("avg",2),a.m=a.m.map((l,c)=>l+o.m[c]),n()}return(s,o)=>a.at(s,o/Math.PI+.5)}var Nt=new Map;function Oo(t,e,a,i,r){let n=Math.sqrt(r.length),s=1024,o=(l,c)=>{let h=(Le-c)/e*.5;return[.5+Math.sin(l)*h,.5+Math.cos(l)*h]};return{name:t,reach:e,small:r,spot:o,tone:l=>[(Math.round(l*7)*32+16)/s,16/s],map:a,normalMap:i,rise:(l,c)=>{let[h,d]=o(l,c);return r[Ie(Math.floor(d*n),0,n-1)*n+Ie(Math.floor(h*n),0,n-1)]}}}function Of(t,e,a,i,r){if(Nt.has(e))return Nt.get(e);let n=wr[e],s=1024,[o,l,c]=n.half,h=P=>{let B=P.image,F=document.createElement("canvas");F.width=B.width,F.height=B.height;let $=F.getContext("2d",{willReadFrequently:!0});return $.drawImage(B,0,0),$.getImageData(0,0,F.width,F.height)},d=h(t.material.map),u=h(t.material.normalMap),f=(P,B)=>{let F=(Le-B)/r*.5;return[.5+Math.sin(P)*F,.5+Math.cos(P)*F]},b=new Float64Array(6),p=(P,B,F,$)=>{let U=P.width,H=P.data,Y=(B%1+1)%1*U-.5,Q=(F%1+1)%1*P.height-.5,X=Math.floor(Y),Z=Math.floor(Q),ne=Y-X,le=Q-Z,ye=X<0?0:X,Se=X+1>U-1?U-1:X+1,ve=(Z<0?0:Z)*U,Ae=(Z+1>P.height-1?P.height-1:Z+1)*U,K=(ve+ye)*4,ee=(ve+Se)*4,ae=(Ae+ye)*4,ce=(Ae+Se)*4;for(let q=0;q<3;q+=1)b[$+q]=(H[K+q]*(1-ne)+H[ee+q]*ne)*(1-le)+(H[ae+q]*(1-ne)+H[ce+q]*ne)*le},_=7,x=new Float32Array(s*s*_),m=new Float32Array(s*s).fill(-1),y=a.p.map(i),v=y.map(([P,B])=>f(P,B).map(F=>F*s)),A=ge(),w=ge(),g=ge(),S=ge(),M=ge(),I=ge(),T=ge();for(let P of a.t){let[B,F,$]=P,U=P.map(K=>y[K][2]/y[K][3]);if(nt(U)>(n.shell??9)||Za(U)<.86)continue;let H=v[B],Y=v[F],Q=v[$],X=(Y[0]-H[0])*(Q[1]-H[1])-(Q[0]-H[0])*(Y[1]-H[1]);if(Math.abs(X)<.001)continue;let Z=a.p[F].clone().sub(a.p[B]),ne=a.p[$].clone().sub(a.p[B]);if(A.crossVectors(Z,ne).dot(T.copy(a.p[B]).sub(ge(...n.mid)))<=0)continue;let le=a.u[F][0]-a.u[B][0],ye=a.u[F][1]-a.u[B][1],Se=a.u[$][0]-a.u[B][0],ve=a.u[$][1]-a.u[B][1],Ae=Math.sign(le*ve-Se*ye)||1;w.copy(Z).multiplyScalar(ve*Ae).addScaledVector(ne,-ye*Ae).normalize(),g.copy(ne).multiplyScalar(le*Ae).addScaledVector(Z,-Se*Ae).normalize();for(let K=Math.max(0,Math.floor(Math.min(H[1],Y[1],Q[1])));K<=Math.min(s-1,Math.ceil(Math.max(H[1],Y[1],Q[1])));K+=1)for(let ee=Math.max(0,Math.floor(Math.min(H[0],Y[0],Q[0])));ee<=Math.min(s-1,Math.ceil(Math.max(H[0],Y[0],Q[0])));ee+=1){let ae=ee+.5-H[0],ce=K+.5-H[1],q=(ae*(Q[1]-H[1])-(Q[0]-H[0])*ce)/X,se=((Y[0]-H[0])*ce-ae*(Y[1]-H[1]))/X,O=1-q-se;if(O<-.01||q<-.01||se<-.01)continue;let V=U[0]*O+U[1]*q+U[2]*se,oe=K*s+ee;if(V<=m[oe])continue;m[oe]=V;let J=a.u[B][0]*O+a.u[F][0]*q+a.u[$][0]*se,re=a.u[B][1]*O+a.u[F][1]*q+a.u[$][1]*se,me=(p(d,J,re,0),p(u,J,re,3)),pe=b[3]/127.5-1,ie=b[4]/127.5-1,de=b[5]/127.5-1;A.set(0,0,0).addScaledVector(a.nor[B],O).addScaledVector(a.nor[F],q).addScaledVector(a.nor[$],se).normalize().multiplyScalar(de).addScaledVector(w,pe).addScaledVector(g,-ie).normalize();let he=ee+.5-s/2,ue=K+.5-s/2,xe=Math.atan2(he,ue),fe=Le-Math.hypot(he,ue)/s*2*r,Me=Math.sin(xe),Ee=Math.cos(xe),Oe=Math.sin(fe),ke=Math.cos(fe);M.set(Me*ke/o**2,Oe/l**2,Ee*ke/c**2).normalize(),S.set(Me*Oe,-ke,Ee*Oe).addScaledVector(M,-S.dot(M)),S.addScaledVector(M,-S.dot(M)).normalize(),I.set(Ee,0,-Me),I.addScaledVector(M,-I.dot(M)).normalize();let Ne=A.dot(S),He=A.dot(I);{let Fe=oe*_;x[Fe]=b[0],x[Fe+1]=b[1],x[Fe+2]=b[2],x[Fe+3]=Me*Ne+Ee*He,x[Fe+4]=Ee*Ne-Me*He,x[Fe+5]=Math.max(.2,A.dot(M)),x[Fe+6]=V-1}}}let z=[{n:s,d:x,k:Float32Array.from(m,P=>P>0?1:0)}];for(;z.at(-1).n>1;){let P=z.at(-1),B=P.n/2,F=new Float32Array(B*B*_),$=new Float32Array(B*B);for(let U=0;U<B;U+=1)for(let H=0;H<B;H+=1){let Y=0,Q=U*B+H;for(let[X,Z]of[[0,0],[1,0],[0,1],[1,1]]){let ne=(U*2+Z)*P.n+H*2+X;if(P.k[ne]){Y+=1;for(let le=0;le<_;le+=1)F[Q*_+le]+=P.d[ne*_+le]}}if(Y){$[Q]=1;for(let X=0;X<_;X+=1)F[Q*_+X]/=Y}}z.push({n:B,d:F,k:$})}for(let P=z.length-2;P>=0;P-=1){let B=z[P],F=z[P+1];for(let $=0;$<B.n;$+=1)for(let U=0;U<B.n;U+=1){let H=$*B.n+U;if(B.k[H])continue;let Y=Ie((U-.5)/2,0,F.n-1),Q=Ie(($-.5)/2,0,F.n-1),X=Math.floor(Y),Z=Math.floor(Q),ne=Math.min(F.n-1,X+1),le=Math.min(F.n-1,Z+1),ye=Y-X,Se=Q-Z;for(let ve=0;ve<_;ve+=1)B.d[H*_+ve]=(F.d[(Z*F.n+X)*_+ve]*(1-ye)+F.d[(Z*F.n+ne)*_+ve]*ye)*(1-Se)+(F.d[(le*F.n+X)*_+ve]*(1-ye)+F.d[(le*F.n+ne)*_+ve]*ye)*Se}}let j=1;if(n.tone){let P=0,B=0;for(let F=0;F<s*s;F+=1)m[F]>0&&(P+=(x[F*_]+x[F*_+1]+x[F*_+2])/3,B+=1);j=n.tone/(P/B)}let k=P=>{let B=document.createElement("canvas");B.width=B.height=s;let F=B.getContext("2d",{willReadFrequently:!0}),$=F.createImageData(s,s);for(let U=0;U<s*s;U+=1){let H=P(U*_);$.data[U*4]=H[0],$.data[U*4+1]=H[1],$.data[U*4+2]=H[2],$.data[U*4+3]=255}return F.putImageData($,0,0),B},C=k(P=>[x[P]*j,x[P+1]*j,x[P+2]*j]),E=k(P=>{let B=Math.hypot(x[P+3],x[P+4],x[P+5])||1;return[x[P+3],x[P+4],x[P+5]].map(F=>Math.round((F/B+1)*127.5))}),L=[];for(let P=0;P<s*s;P+=37)m[P]>0&&L.push([x[P*_]+x[P*_+1]+x[P*_+2],P*_]);L.sort((P,B)=>P[0]-B[0]);{let P=C.getContext("2d"),B=E.getContext("2d");for(let F=0;F<8;F+=1){let $=L[Math.floor((L.length-1)*F/7*.96)][1];P.fillStyle=`rgb(${[0,1,2].map(U=>Math.round(Ie(x[$+U]*j,0,255))).join()})`,B.fillStyle="rgb(128,128,255)";for(let U of[P,B])U.fillRect(F*32,0,32,32)}}let G=(P,B)=>{let F=new Tc(P);return F.flipY=!1,F.colorSpace=B?Je:qi,F.anisotropy=8,F},N=z[2],R=new Float32Array(N.n*N.n);for(let P=0;P<R.length;P+=1)R[P]=N.d[P*_+6];let D=Oo(e,r,G(C,!0),G(E,!1),R);return Nt.set(e,D),D}function Hf(t,e,a,i,r,n,s){let o=r(0,Le),l=180,c=70,h=-45*te,d=84*te,u=[],f=(v,A)=>{let w=v/l*Te,g=h+(d-h)*A/c;return[w,g]};for(let v=0;v<=c;v+=1)for(let A=0;A<=l;A+=1){let[w,g]=f(A,v);u.push(A===l?u[v*(l+1)]:e(t.at(w,g,t.R(w,g)+(i+o)/2)))}let b=new Map,p=new Map,_=(v,A,w,g)=>{let S=A*(l+1)+v,M=g*(l+1)+w;if(u[S]>0==u[M]>0)return null;let I=`${Math.min(S,M)}_${Math.max(S,M)}`,T=v===l&&w===l?`${A*(l+1)}_${g*(l+1)}`:I;if(!b.has(T)){let z=u[S]/(u[S]-u[M]),j=f(v,A),k=f(w,g);b.set(T,[be(j[0],k[0],z),be(j[1],k[1],z)])}return T};for(let v=0;v<c;v+=1)for(let A=0;A<l;A+=1)for(let w of[[[A,v],[A+1,v],[A+1,v+1]],[[A,v],[A+1,v+1],[A,v+1]]]){let g=[_(...w[0],...w[1]),_(...w[1],...w[2]),_(...w[2],...w[0])].filter(Boolean);if(g.length===2)for(let[S,M]of[g,[g[1],g[0]]])(p.get(S)??p.set(S,[]).get(S)).push(M)}let x=new Set,m=[],y=v=>{let A=[v];x.add(v);for(let w=v;;){let g=p.get(w).find(S=>!x.has(S));if(!g)break;x.add(g),A.push(g),w=g}return A};for(let[v,A]of p)A.length===1&&!x.has(v)&&m.push([y(v),!1]);for(let v of p.keys())x.has(v)||m.push([y(v),!0]);for(let[v,A]of m){let w=v.map(M=>b.get(M)).map(([M,I])=>({a:M,e:I,on:I>a(M)-1.5*te})),g=[],S=A&&w.every(M=>M.on);if(S)g=[w];else{if(A){let I=w.findIndex(T=>!T.on);w=[...w.slice(I),...w.slice(0,I)]}let M=[];for(let I of w)I.on?M.push(I):M.length&&(g.push(M),M=[]);M.length&&g.push(M)}for(let M of g){let I=M.map(E=>t.at(E.a,E.e,t.R(E.a,E.e)));S&&I.push(I[0].clone());let T=0,z=[0];for(let E=1;E<I.length;E+=1)z.push(T+=I[E].distanceTo(I[E-1]));if(T<.04)continue;let j=Math.max(6,Math.round(T/.034)),k=[];for(let E=0,L=0;E<(S?j:j+1);E+=1){let G=T*E/j;for(;L<z.length-2&&z[L+1]<G;)L+=1;k.push(I[L].clone().lerp(I[L+1],Ie((G-z[L])/(z[L+1]-z[L]||1),0,1)))}for(let E=0;E<6;E+=1){let L=k.map(N=>N.clone()),G=E%2?-.53:.5;k.forEach((N,R)=>{!S&&(R===0||R===k.length-1)||N.copy(L[(R+k.length-1)%k.length]).add(L[(R+1)%k.length]).multiplyScalar(.5).sub(L[R]).multiplyScalar(G).add(L[R])})}let C=k.map((E,L)=>{let G=k[S?(L+1)%k.length:Math.min(L+1,k.length-1)].clone().sub(k[S?(L+k.length-1)%k.length:Math.max(L-1,0)]).normalize(),[N,R]=t.polar(E),D=t.R(N,R),P=r(N,R),B=E.clone().sub(t.C).normalize(),F=ge().crossVectors(B,G).normalize();return[[-.0055,i-.006],[-.0065,P-.002],[-.003,P+.0035],[.003,P+.0035],[.0065,P-.002],[.0055,i-.006]].map(([$,U])=>t.C.clone().addScaledVector(B,D+U).addScaledVector(F,$))});aa(n,C,s,S)}}}async function jf(t,e,a,i){let r=await ga(i),n=wr[i],s=zi(r),o=i==="recon_hat",l,c=0,h=b=>{let p=9;for(let _ of a.ears){let[x,m,y]=a.polar(_);Math.abs(ba(x-b))<14*te&&y<a.R(x,m)+.05&&(p=Math.min(p,m))}return p},d={};for(let b of[-1,1]){let p=a.ears.filter(x=>x.x*b>0).map(x=>a.polar(x)),_=Za(p.map(x=>x[1]));d[b]=p.length>0&&!p.some(([x,m,y])=>m<_+9*te&&y<a.R(x,m)-.002)}if(a.free=d,o){let b=kt(Et(Ht(96,N=>{for(let R=0;R<96;R+=1){let D=Math.abs(ba(R/96*Te));N[R]=Math.max(be(a.brow+13*te,7*te,we(D,35*te,150*te)),a.paint[R]+13*te)}}),3,3)),p=a.top+.05,_=a.wide,x=(N,R,D)=>{let P=b(N),B=a.R(N,P),F=a.C.y+Math.sin(P)*B,$=a.C.z,U=(Math.cos(P)*B+.01)*D,H=ge(Math.sin(N)*U,be(F,p,R),$+Math.cos(N)*U),[Y,Q,X]=a.polar(H),Z=a.R(Y,Q)+.008;return X<Z?a.at(Y,Q,Z+Math.max(0,D-1)*.1):H},m=N=>Math.hypot(N.x,N.z)>n.round&&N.y<n.base+.012;va(s,N=>Math.hypot(N.x,N.z)>n.round+.05&&N.y<n.base+.04?0:9,.065,1);let y=kt(Ht(180,N=>{Qe(s.t.map(R=>R.map(D=>s.p[D])),.012,R=>{let D=(Math.round(Math.atan2(R.x,R.z)/Te*180)%180+180)%180,P=Math.hypot(R.x,R.z);N[D]>P||(N[D]=P)})})),v=[-1,1].filter(N=>a.ears.some(R=>{if(R.x*N<=0)return!1;let[D,P,B]=a.polar(R);return P<b(D)-12*te&&B>a.R(D,P)+.004})),A={};for(let N of v){let R=a.ears.filter(D=>{if(D.x*N<=0)return!1;let[P,B,F]=a.polar(D);return B<b(P)+8*te&&B>b(P)-13*te&&F<a.R(P,B)+.1&&F>a.R(P,B)+.004}).map(D=>Math.abs(Math.atan2(D.x,D.z-a.C.z))).sort((D,P)=>D-P);R.length&&(A[N]=[R[Math.floor(R.length*.02)],R[Math.floor(R.length*.98)]])}c=x(0,0,1).y,a.hat=[v,A,b(0)];let w=N=>{let R=A[N<0?-1:1];if(!R)return 1;let D=Math.abs(N);return be(.6,1,we(Math.max(R[0]-D,D-R[1],0),3*te,24*te))},g=N=>{let R=A[N<0?-1:1],D=Math.abs(N);return R?Math.max(R[0]-D,D-R[1]):9},S=N=>w(ba(N))*_*(be(.25,.28,(1-Math.cos(N))/2)+.02*Math.sin(N)**2),M=[],I=[],T=new Map,z=ge();for(let N of s.t){z.copy(s.p[N[1]]).sub(s.p[N[0]]).cross(ge().copy(s.p[N[2]]).sub(s.p[N[0]]));for(let R of N){let D=T.get(s.weld[R])??T.set(s.weld[R],[0,0]).get(s.weld[R]);D[0]+=z.y,D[1]+=z.length()}}let j=N=>{let R=T.get(s.weld[N]);return R?Ie(R[0]/(R[1]||1)*1.5,-1,1)*.0045:0};s.p=s.p.map((N,R)=>{let D=Math.atan2(N.x,N.z),P=Math.hypot(N.x,N.z);if(M[R]=m(N),!M[R])return x(D,Ie((N.y-n.base)/(n.top-n.base),-.02,1),P/n.round);let B=Ie((P-n.round)/(y(D)-n.round),0,1.02),F=Math.sin(D)**2*we(Math.abs(D),35*te,110*te),$=(1-Math.cos(D))/2,U=B*S(D),H=B**1.5*_*(.11*F+.07*$),Y=B*_*(.012*Math.sin(3*D+.8)+.007*Math.sin(5*D+2.1))*we(Math.abs(D),30*te,80*te),Q=x(D,0,1);return I[R]=Q.y-H+Y,Q.add(ge(Math.sin(D)*U,j(R)-H+Y,Math.cos(D)*U))});{let N=e.tris(R=>R.every(D=>Ot.test(D))).flat().filter(R=>{let D=x(Math.atan2(R.x,R.z-a.C.z),0,1);return Math.abs(R.y-D.y)<.09&&Math.hypot(R.x,R.z-a.C.z)>Math.hypot(D.x,D.z-a.C.z)-.02});N.length&&s.p.forEach((R,D)=>{if(!M[D])return;let P=0;for(let B of N){let F=Math.hypot(B.x-R.x,B.z-R.z);F<.09&&(P=Math.max(P,(B.y+.016-I[D])*we(.09-F,0,.055)))}R.y+=Math.min(P,.05)})}let k=kt(Et(Ht(96,N=>s.p.forEach((R,D)=>{if(!M[D])return;let P=(Math.round(Math.atan2(R.x,R.z-a.C.z)/Te*96)%96+96)%96,B=Math.hypot(R.x,R.z-a.C.z);N[P]>B||(N[P]=B)})),1,2)),C=new st(72,40);Qe(s.t.filter(N=>!N.some(R=>M[R])).map(N=>N.map(R=>s.p[R])),.012,N=>{let[R,D,P]=a.polar(N);C.put(R,D/Math.PI+.5,P)}),C.fill();let E=(N,R)=>C.at(N,R/Math.PI+.5),L=jn(a,N=>b(N)-1*te,.05,v.length?-.006:.006,!1,E),G=(N,R)=>{let D=Math.sign(N.x),P=Math.atan2(N.x,N.z-a.C.z),B=x(P,0,1),F=Math.hypot(N.x,N.z-a.C.z),$=Math.hypot(B.x,B.z-a.C.z);if(!v.includes(D))return Math.max(L(N,D),B.y+.016-N.y);let U=Lo(g(P)*F-.014,k(P)-F+.03,.1);return(R===void 0?N.y>B.y+.012:s.w[R]<.5)?L(N,D):F>$+.012?U:Math.max(U,L(N,D))};s.w=s.p.map((N,R)=>M[R]?1:0),va(s,G,v.length?.028:.04,v.length?2:1),Kt(s,G),Pi(s,.012),v.length&&(s.cut=s.cut.filter(N=>N.every(R=>{let D=s.p[R],P=x(Math.atan2(D.x,D.z-a.C.z),0,1);return D.y>P.y+.014}))),Hn(s,.0045,ei(r,i,.45),.026),l=N=>{let[R,D]=a.polar(N);return D>b(R)+5*te&&G(a.at(R,D,a.R(R,D)+.02))>.012}}else{let b=Ht(96,K=>{for(let ee=0;ee<96;ee+=1){let ae=Math.abs(ba(ee/96*Te));K[ee]=be(a.brow+8*te,be(2,-22,we(ae,88*te,150*te))*te,we(ae,38*te,92*te));let ce=h(ee/96*Te);ce<9&&ce>-12*te&&ae>55*te&&!d[ba(ee/96*Te)<0?-1:1]&&(K[ee]=Math.min(K[ee],ce-11*te))}});for(let K=0,ee=b.slice();K<96;K+=1){let[ae,ce]=a.tuft[K];if(Math.abs(ba(K/96*Te))>60*te&&ce>ee[K]-3*te&&ae<ee[K]+6*te)for(let q=-5;q<=5;q+=1){let se=(K+q+96)%96;b[se]=Math.min(b[se],Math.max(ae-5*te,ee[se]-20*te))}}let p=Et(b,3,3);p=Et(p.map((K,ee)=>Math.max(K,a.paint[ee]+8*te)),2,3);let _=kt(p);zo(s,K=>n.strap(K.toArray()));let[x,m,y]=n.mid,[v,A,w]=n.half,g=K=>{let ee=K.x-x,ae=K.y-m,ce=K.z-y,q=Math.hypot(ee,ae,ce);return[Math.atan2(ee,ce),Math.asin(Ie(ae/q,-1,1)),q,1/Math.sqrt((ee/q/v)**2+(ae/q/A)**2+(ce/q/w)**2)]},S=kt(Et(Ht(120,K=>{Qe(s.t.map(ee=>ee.map(ae=>s.p[ae])),.015,ee=>{let[ae,ce,q,se]=g(ee);if(q>se*1.1||q<se*.86)return;let O=(Math.round(ae/Te*120)%120+120)%120;K[O]<ce||(K[O]=ce)})}),2,2)),M=Of(r,i,s,g,122*te),I=Lf(a,_),T=(K,ee)=>be(Math.min(I(K,ee),a.R(K,ee)+.004),I(K,ee),we(ee-_(K),0,24*te)),z={...a,R:T},j=a.wide,k=(K,ee)=>{let ae=S(K)+5*te,ce=_(K);return ae+(ee-ce)*(Le-ae)/(Le-ce)},C=(K,ee)=>{let ae=S(K)+5*te,ce=_(K);return ce+(ee-ae)*(Le-ce)/(Le-ae)},E=new st(72,40);for(let K of a.ears){if(!d[K.x<0?-1:1])continue;let[ee,ae,ce]=a.polar(K),q=ce-T(ee,ae);q>.012&&E.put(ee,ae/Math.PI+.5,q,!0)}for(let K=0;K<E.m.length;K+=1)E.m[K]||=.09;E.pass("min",1).pass("avg",1);let L=new st(96,56);for(let K of a.fur){let[ee,ae,ce]=a.polar(K),q=ae-_(ee),se=ce+.005-T(ee,ae)-j*be(.04,.066,we(q,0,30*te));se>0&&se<.06&&q>-2*te&&q<12*te&&L.put(ee,ae/Math.PI+.5,Math.min(se,.01))}L.pass("max",2).pass("avg",1).pass("avg",1);let G=(K,ee)=>L.at(K,ee/Math.PI+.5)+Math.min(j*be(.04,.066,we(ee-_(K),0,30*te)),Math.max(.011,E.at(K,ee/Math.PI+.5)-.007)),N=(K,ee)=>G(K,ee)+we(E.at(K,ee/Math.PI+.5),.03,.06)*Ie(M.rise(K,k(K,ee)),-.02,.05)*j*.8*we(ee-_(K),2*te,16*te)*we(Le-ee,0,12*te)*we(B(a.at(K,ee,T(K,ee))),0,.05),R=(K,ee,ae=0)=>a.at(K,ee,T(K,ee)+N(K,ee)+ae),D=jn(a,K=>_(K)-14*te,j*.066+.02,.01,!0),P={};for(let K of[-1,1]){let ee=a.ears.filter(q=>q.x*K>0).map(q=>({d:q.clone().sub(a.C).normalize(),q:a.polar(q)})),ae=ee.filter(({q:[q,se,O]})=>O<a.R(q,se)+.002),ce=ee.filter(({d:q})=>!ae.some(se=>se.d.dot(q)>.995));P[K]=d[K]||ae.length>3&&ce.length>9&&ce.filter(({q:[q,se,O]})=>se>_(q)&&O<T(q,se)+j*.066+.008).length<ce.length*.04}a.loose=P;let B=P[-1]||P[1]?jn(a,K=>_(K)-14*te,j*.066+.02,.002,!0,null,P):D,F=K=>{let[ee,ae,ce]=a.polar(K);return Lo((ae-_(ee))*ce+5e-4,B(K),.07)},$={p:[],u:[],weld:[],t:[],next:0},U=72,H=20,Y=(K,ee)=>{$.p.push(K),$.u.push(ee),$.weld.push($.next),$.next+=1};for(let K=0;K<H;K+=1)for(let ee=0;ee<U;ee+=1){let ae=ee/U*Te,ce=be(_(ae),Le,K/H);Y(R(ae,ce),M.spot(ae,k(ae,ce)))}Y(a.at(0,Le,T(0,Le)+G(0,Le)),[.5,.5]);for(let K=0;K<H;K+=1)for(let ee=0;ee<U;ee+=1){let ae=K*U+ee,ce=K*U+(ee+1)%U;K===H-1?$.t.push([ae,ce,U*H]):$.t.push([ae,ce,ae+U],[ce,ce+U,ae+U])}va($,B,.026,1),Kt($,F),Pi($,.004);let Q=$.p.length,X=(K,ee)=>{let ae=2*te,ce=(se,O)=>a.at(se,O,T(se,O)+G(se,O)),q=Math.min(ee,86*te);return ce(K+ae/Math.max(.1,Math.cos(q)),q).sub(ce(K-ae/Math.max(.1,Math.cos(q)),q)).cross(ce(K,Math.min(q+ae,Le)).sub(ce(K,q-ae))).normalize()};if(n.goggles){let K=s.p.map(g),ee=s.p.map((q,se)=>K[se][2]/K[se][3]>n.goggles&&Math.abs(K[se][0])<72*te),ae={p:[],u:[],weld:s.weld.slice(),next:s.next,t:s.t.filter(q=>(ee[q[0]]||ee[q[1]]||ee[q[2]])&&q.every(se=>Math.abs(K[se][0])<80*te))};s.p.forEach((q,se)=>{let[O,V,oe,J]=K[se],re=C(O,V),me=oe-J;ae.p.push(a.at(O,re,T(O,re)+G(O,re)+me*j/v*.62-.004)),ae.u.push(M.spot(O,V))}),va(ae,D,.03,1),Kt(ae,q=>D(q)-.004),Pi(ae,.004);let ce=$.p.length;$.p.push(...ae.p),$.u.push(...ae.u),$.weld.push(...ae.weld.map(q=>q+$.next)),$.next+=ae.next,$.t.push(...ae.t.map(q=>q.map(se=>se+ce)))}let Z=M.tone;Hf(z,F,()=>-9,.002,N,$,Z(.3));let ne=null;if(n.visor){let K=_(0)+25*te,ee=14.5*te,ae=(fe,Me)=>a.polar(ge(Math.sin(fe)*Math.cos(Me),Math.sin(Me),Math.cos(fe)*Math.cos(Me)).applyAxisAngle(ge(1,0,0),-K).add(a.C)),ce=(fe,Me,Ee=3)=>{let[Oe,ke]=ae(fe+5*te,Me);return ke>_(Oe)+Ee*te&&D(R(Oe,ke))>.012&&D(a.at(Oe,ke,T(Oe,ke)+.08))>.012},q=62*te;for(;q>24*te&&![-.6,0,.6].every(fe=>ce(q,fe*ee));q-=te);let se=1-we(q,34*te,54*te),O=be(ee,19*te,se),V=()=>q,oe=0;if(se){let fe=Array.from({length:20},(Ne,He)=>{let Fe=He/19*2-1,Ge=64*te;for(;Ge>16*te&&!ce(Ge,Fe*O);Ge-=te);return Ge});for(let Ne=11;Ne<20;Ne+=1)fe[Ne]=Math.min(fe[Ne],fe[Ne-1]+2*te);let Me=kt(Et([...fe,...fe.slice().reverse()],2,2));V=Ne=>Me((Ie(Ne,-1,1)+1)/2*19/40*Te);let Ee=a.ears.filter(Ne=>{let[He,Fe,Ge]=a.polar(Ne);return Ge>T(He,Fe)+G(He,Fe)+.004}),Oe=Ee.filter(Ne=>Ne.y>a.at(0,Le,T(0,Le)).y+j*.25&&Math.abs(Ne.x)<j*.9).length/(Ee.length||1);a.hat=0,a.visor=[+Oe.toFixed(3),fe.map(Ne=>Math.round(Ne/te))];let ke=Ee.length&&Array.from({length:77},(Ne,He)=>{let Fe=He%11/5-1,Ge=Math.floor(He/11)/3-1,[Ye,lt]=ae(Fe*V(Ge)*(1-Math.abs(Ge)**6*.3),Ge*O);return a.at(Ye,lt,T(Ye,lt)+G(Ye,lt)+j*(be(.055,.17,we(-Ge,-1.1,1.05))+se*be(.03,.09,we(-Ge,-1,1)))*be(1,.55,Math.abs(Fe)**3))}).filter(Ne=>Ee.some(He=>He.distanceTo(Ne)<.016)).length;if(a.visor.push(`hits ${ke}`),Oe>.3||ke>3){let Ne=0,He=_(0);oe=1;for(let Fe of[3,-2])if(Ne<.2)for(let[Ge,Ye]of[...[25,22,19,17,15].flatMap(lt=>[[lt,1],[lt,.85],[lt,.7]]),[17,.5],[15,.5],[13,.7],[13,.55],[11.5,.7]]){K=He+Ge*te;let lt=Math.min(ee,(Ge-5.5)*te)*Ye,Rt=62*te;for(;Rt>14*te&&![-1,-.6,0,.6,1].every(_a=>ce(Rt*(1-Math.abs(_a)**6*.3),_a*lt,_a<0?Fe:3));Rt-=te);let ya=Math.sin(Rt)*Math.sqrt(lt);a.visor.push([Fe,Ge,Ye,Math.round(Rt/te),+ya.toFixed(3)]),ya>Ne&&(Ne=ya,q=Rt,O=lt,a.visorAt=Ge)}K=He+a.visorAt*te,V=()=>q}}let J=fe=>j*(oe?be(.05,.11,we(-fe,-1.1,1.05)):be(.055,.17,we(-fe,-1.1,1.05))+se*be(.03,.09,we(-fe,-1,1))),re=(fe,Me,Ee)=>{let[Oe,ke]=ae(fe,Me*O);return a.at(Oe,ke,T(Oe,ke)+G(Oe,ke)+Ee)},me=fe=>(1-Math.abs(fe)**3.4)**.42,pe={p:[],u:[],weld:[],t:[],next:0,c:[]},ie=22,de=6,he=(fe,Me)=>{pe.p.push(fe),pe.u.push([0,0]),pe.weld.push(pe.next),pe.next+=1,pe.c.push(Me)};for(let fe=0;fe<=ie;fe+=1)for(let Me=0;Me<=de;Me+=1){let Ee=Math.sin((fe/ie-.5)*Math.PI)*.998,Oe=[-1,-.9,-.5,0,.5,.9,1][Me]*me(Ee),ke=Me===0||Me===de||fe===0||fe===ie;he(re(Ee*V(Oe),Oe,J(Oe)*be(1,.55,Math.abs(Ee)**3)),ke?[.42,.46,.5,.9]:[.045,.055,.065,.62])}for(let fe=0;fe<ie;fe+=1)for(let Me=0;Me<de;Me+=1){let Ee=fe*(de+1)+Me,Oe=Ee+de+1;pe.t.push([Ee,Oe,Ee+1],[Oe,Oe+1,Ee+1])}ne=pe;let ue=26,xe=[];for(let fe=0;fe<=ue;fe+=1){let Me=be(-1,1,fe/ue),Ee=.92*me(Me*.985),Oe=Me*(V(Ee)+3*te);xe.push([[-.1,0],[-.1,.075],[.12,.075],[.12,0]].map(([ke,Ne])=>re(Oe,Ee+ke,Ne*j-.003)))}aa($,xe,Z(.45));for(let fe of[-1,1]){let Me=re(fe*(V(0)+2*te),0,0),Ee=Me.clone().sub(a.C).normalize(),Oe=ge(0,1,0).cross(Ee).normalize(),ke=ge().crossVectors(Ee,Oe),Ne=(He,Fe)=>Array.from({length:12},(Ge,Ye)=>Me.clone().addScaledVector(Ee,Fe*j).addScaledVector(Oe,Math.cos(Ye/12*Te)*He*j).addScaledVector(ke,Math.sin(Ye/12*Te)*He*j));aa($,[Ne(.075,-.03),Ne(.075,.05),Ne(.055,.07)],Z(.55))}}let le=.3,ye=78*te;if(!a.ears.some(K=>{let[ee,ae]=a.polar(K);return Math.abs(Math.abs(ee)-ye)<8*te&&ae<_(ee)-10*te})){let K=ge(0,-Math.cos(le),Math.sin(le)),ee=ge(0,Math.sin(le),Math.cos(le)),ae=a.C.clone().add(ge(0,0,a.wide*.1)),ce=ge(),q=[];Qe(e.tris(de=>de.every(he=>Ot.test(he))),.01,de=>{ce.copy(de).sub(ae),Math.abs(ce.dot(ee))<.013&&q.push([ce.x,ce.dot(K)])});let se=[-1,1].map(de=>{let he=null;for(let ue=Le*1.6;ue>.2;ue-=.5*te){ce.set(Math.sin(ue)*de,0,0).addScaledVector(K,Math.cos(ue)).multiplyScalar(a.wide).add(ae);let[xe,fe]=a.polar(ce);if(he=[xe,fe],fe<_(xe)+4*te)break}return ce.copy(a.at(he[0],he[1],T(he[0],he[1])+G(he[0],he[1])*.35)).sub(ae),[ce.x,ce.dot(K)]}),O=Math.max(se[0][1],se[1][1]),V=[...q.filter(de=>de[1]>O),...se].sort((de,he)=>de[0]-he[0]||de[1]-he[1]),oe=de=>{let he=[];for(let ue of de){for(;he.length>1&&(he.at(-1)[0]-he.at(-2)[0])*(ue[1]-he.at(-2)[1])-(he.at(-1)[1]-he.at(-2)[1])*(ue[0]-he.at(-2)[0])<=0;)he.pop();he.push(ue)}return he.slice(0,-1)},J=[...oe(V),...oe(V.slice().reverse())],re=J.indexOf(se[1]);J=[...J.slice(re),...J.slice(0,re)];let me=J.indexOf(se[0]);J=J.slice(0,me+1).reverse();let pe=[];for(let de=0;de<J.length-1;de+=1){let[he,ue]=[J[de],J[de+1]],xe=Math.max(1,Math.ceil(Math.hypot(ue[0]-he[0],ue[1]-he[1])/.03));for(let fe=0;fe<xe;fe+=1)pe.push([be(he[0],ue[0],fe/xe),be(he[1],ue[1],fe/xe)])}pe.push(J.at(-1));for(let de=0;de<3;de+=1){let he=pe.map(ue=>ue.slice());for(let ue=1;ue<pe.length-1;ue+=1)for(let xe of[0,1])pe[ue][xe]=(he[ue-1][xe]+he[ue][xe]*2+he[ue+1][xe])/4}let ie=[];pe.forEach(([de,he],ue)=>{let xe=pe[Math.max(0,ue-1)],fe=pe[Math.min(pe.length-1,ue+1)],Me=Math.hypot(fe[0]-xe[0],fe[1]-xe[1])||1,Ee=-(fe[1]-xe[1])/Me,Oe=(fe[0]-xe[0])/Me,ke=ge(Ee,0,0).addScaledVector(K,Oe),Ne=ae.clone().addScaledVector(K,he).setX(ae.x+de);ie.push([[-.009,-.002],[-.009,.0055],[.009,.0055],[.009,-.002]].map(([He,Fe])=>Ne.clone().addScaledVector(ee,He).addScaledVector(ke,Fe)))}),ie.length>4&&aa($,ie,Z(.12))}$.normal=K=>{if(K>=Q)return null;let[ee,ae]=a.polar($.p[K]);return X(ee,ae)},l=K=>{let[ee,ae,ce]=a.polar(K);return ce>T(ee,ae)+j*.03&&ae>_(ee)-3*te&&B(K)>0?!0:ae>_(ee)+2*te&&B(K)>(ce>T(ee,ae)+j*.02?-.004:.014)},Ui(e,(K,ee)=>Ot.test(ee)&&l(K));let Se=e.body[0].o.skeleton.bones.findIndex(K=>K.name==="head"),ve=ma(r,`${i} flat`,{color:n.visor?Ci.swat.tint:"#ffffff",map:M.map});ve.normalMap=M.normalMap,ve.normalScale.set(.85,.85);let Ae=xa(t,e,$,i,ve,()=>[[Se,1]]);if(ne){let K=[],ee=new Set;for(let ce of ne.t)for(let q of ce)ee.has(q)||(ee.add(q),K.push(...ne.c[q]));let ae=xa(t,e,ne,`${i} visor`,Tf(),()=>[[Se,1]]);ae.geometry.setAttribute("color",new it(K,4)),ae.castShadow=!1,Ae.userData.more=ae}return Ae}Ui(e,(b,p)=>Ot.test(p)&&l(b));let u=e.body[0].o.skeleton.bones.findIndex(b=>b.name==="head"),f=xa(t,e,s,i,ma(r,i),()=>[[u,1]]);return f.userData.brim=c,f}function Ui(t,e){for(let a of t.body)a.off??=new Uint8Array(a.pts.length),a.pts.forEach((i,r)=>{e(i,a.bone[r],t.cup&&a.cup[r])&&(a.off[r]=1)})}function Ff(t){for(let e of t.body){if(!e.off)continue;let a=[];for(let r=0;r<e.ix.length;r+=3)e.off[e.ix[r]]&&e.off[e.ix[r+1]]&&e.off[e.ix[r+2]]||a.push(e.ix[r],e.ix[r+1],e.ix[r+2]);let i=e.o.geometry.clone();i.setIndex(a),e.o.geometry=i}}function Bf(t,e){let a=t.J("upperarm_l"),i=t.J("upperarm_r"),r=t.J("thigh_l").y,n=(a.x-i.x)/2,s=t.tris(M=>M.every(I=>/^(upperarm|lowerarm)/i.test(I))).flat().filter(M=>Math.abs(M.x)>n+.03),o=s.map(M=>Math.abs(M.y-a.y)).sort((M,I)=>M-I),l=o[Math.floor(o.length*.9)]??.06,c=0,h=null;if(t.cup){let M=t.body.flatMap(T=>T.pts.filter((z,j)=>T.bowl[j]));c=nt(M.map(T=>T.y));let I=M.filter(T=>T.y>c-.09&&T.y<c-.008).map(T=>Math.hypot(T.x,T.z)).sort((T,z)=>T-z);h=(I[Math.floor(I.length*.12)]??.3)-.006}let d=t.tris((M,I)=>M.every(T=>Sr.test(T)||/^upperarm/i.test(T)&&!t.cup)&&I.every((T,z)=>Math.abs(T.x)<n||t.cup||M[z]==="neck ruff"||t.ruff&&Sr.test(M[z])&&T.y<a.y-l*1.3)),u=Math.abs(n);d.push(...t.tris((M,I)=>M.some(T=>Ot.test(T))&&I.every(T=>T.y<e.low+.05&&Math.hypot(T.x,T.z)<u*1.1)));let f=(t.J("spine_01").z+t.J("spine_03").z)/2,b=a.y-l*.5,p=t.cup?c-.06:Math.max(.05,r-.05),_=M=>{let I=M.x,T=M.z-f,z=Math.hypot(I,T);return M.y<b?[Math.atan2(I,T),(M.y-p)/(b-p)*.5,z]:[Math.atan2(I,T),.5+Math.atan2(M.y-b,z)/Le*.5,Math.hypot(z,M.y-b)]},x=new st(72,48);Qe(d,.01,M=>{let[I,T,z]=_(M);T>=0&&x.put(I,T,z)}),x.fill().pass("min",2).pass("max",2);let m=x.m.slice();for(let M=0;M<3;M+=1)x.pass("avg",2),x.m=x.m.map((I,T)=>Math.max(I,m[T]-.004));let y=(M,I,T)=>{let z=x.at(M,I)+T;if(I<=.5)return ge(Math.sin(M)*z,be(p,b,I*2),f+Math.cos(M)*z);let j=(I-.5)*2*Le;return ge(Math.sin(M)*Math.cos(j)*z,b+Math.sin(j)*z,f+Math.cos(M)*Math.cos(j)*z)},v=kt(Et(Ht(48,M=>{for(let I=0;I<48;I+=1){let T=I/48*Te,z=.52;for(;z<.93;z+=.01){let j=y(T,z,.014),[k,C,E]=e.polar(j);if(E<e.R(k,C)+.004||t.ruff&&j.y>t.ruff(T)-.012)break}M[I]=z}}),2,2)),A=[];for(let M of t.skins)if(M.slot==="tail"){let I=[];for(let T=0;T<M.ix.length;T+=3)I.push([M.pts[M.ix[T]],M.pts[M.ix[T+1]],M.pts[M.ix[T+2]]]);Qe(I,.012,T=>A.push(T.clone()))}let w=A.filter(M=>{let[I,T,z]=_(M);return T<.6&&Math.abs(I)>Le&&Math.abs(z-x.at(I,Math.max(0,T)))<.015}),g=A.length?{all:A,top:Math.max(0,...w.map(M=>M.y)),half:Math.max(0,...w.map(M=>Math.abs(M.x)))}:null,S=x.at(Le,.4)||.2;return{m:x,at:y,to:_,neck:v,y0:p,turn:b,rim:c,wall:h,cz:f,sx:n,sh:a,hip:r,armR:l,wide:S,tail:g}}function Ho(t,e,a,i=()=>!0){let r=s=>{let o=s.x,l=s.z-e.cz,c=Math.hypot(o,l);return s.y<e.turn?[Math.atan2(o,l),s.y/e.turn*.5,c]:[Math.atan2(o,l),.5+Math.atan2(s.y-e.turn,c)/Le*.5,Math.hypot(c,s.y-e.turn)]},n=new st(60,40);return Qe(t.t.map(s=>s.map(o=>t.p[o])),.012,s=>{if(!i(s))return;let[o,l,c]=r(s);n.put(o,l,c,a)}),n.fill().pass("avg",1).pass("avg",1),{m:n,to:r}}function jo(t,e,a,i,r,n,s,o=30){let l=(d,u)=>typeof d=="function"?d(u):d,c=[],h=!i;for(let d=0;d<(h?o:o+1);d+=1){let u=h?d/o*Te:be(i,Te-i,d/o),f=h?1:.35+.65*we(Math.min(d,o-d),0,5),b=e.neck(u)-l(n,u),p=l(r,u),_=e.at(u,b,s),x=e.at(u,b+.03,s).sub(_).normalize(),m=ge(Math.sin(u),0,Math.cos(u));m.addScaledVector(x,-m.dot(x)).normalize(),c.push([0,1,2,3,4,5].map(y=>_.clone().addScaledVector(m,Math.cos(y/6*Te)*p*f).addScaledVector(x,-Math.sin(y/6*Te)*p*1.35*f)))}return aa(t,c,a,h)}function Vf(t,e,a){let i=new Map,r=t.p.map(h=>{let d=[h.x,h.y,h.z].map(u=>Math.round(u*4e3)).join();return i.has(d)||i.set(d,i.size),i.get(d)}),n=new Map,s=new Map,o=new Map;for(let h of t.t)for(let d=0;d<3;d+=1){let u=r[h[d]],f=r[h[(d+1)%3]],b=u<f?`${u}_${f}`:`${f}_${u}`;(s.get(u)??s.set(u,new Set).get(u)).add(h[d]),u!==f&&n.set(b,(n.get(b)??0)+1)}for(let[h,d]of n)if(d===1){let[u,f]=h.split("_").map(Number);(o.get(u)??o.set(u,[]).get(u)).push(f),(o.get(f)??o.set(f,[]).get(f)).push(u)}let l=new Map([...s].map(([h,d])=>[h,t.p[[...d][0]].clone()])),c=new Map([...o.keys()].map(h=>{let d=l.get(h),[u,f]=e.to(d),b=Math.abs(u);return[h,we(d.y,a,a+.03)*we(b,42*te,52*te)*(1-we(b,140*te,150*te))*(f>e.neck(u)-.03?0:1)]}));for(let h=0;h<18;h+=1){let d=new Map([...o.keys()].map(u=>[u,l.get(u).clone()]));for(let[u,f]of o)f.length===2&&l.get(u).lerp(d.get(f[0]).clone().add(d.get(f[1])).multiplyScalar(.5),.5*c.get(u))}for(let[h,d]of c){if(!(d>0))continue;let u=l.get(h),[f,b,p]=e.to(u);p>e.m.at(f,Ie(b,0,1))+.011&&u.lerp(e.at(f,b,.011),d*.8);for(let _ of s.get(h))t.p[_].copy(u)}}async function Gf(t,e,a,i,r){let n=await ga(i),s=wr[i],o=zi(n),l=Ho(o,s,!0),c=a.wide/s.wide,h=.5+s.up/90*.5,d=E=>E<.5?E*2*s.turn:s.turn+(E-.5)*2*Le*.36,u=E=>E<.5?be(a.y0,a.turn,E*2):a.turn+(E-.5)*2*Le*a.wide,f=E=>E<a.turn?(E-a.y0)/(a.turn-a.y0)*.5:.5+(E-a.turn)/a.wide/Le/2,b=d(h),p=a.hip+(s.open&&!e.cup?.04:.005),_=!e.cup&&a.tail?.top>p?Math.min(a.tail.top+.012-p,(a.turn-p)*.42):0,x=E=>p+_*we(-Math.cos(E),-.6,.8);l.m.pass("min",2,1).pass("avg",2).pass("avg",2);{let E=ge(),L=ge();o.t=o.t.filter(G=>{let[N,R,D]=G.map($=>o.p[$]);E.copy(R).sub(N).cross(L.copy(D).sub(N)).normalize();let[P,B]=l.to(N),F=B>.5?(B-.5)*2*Le:0;return E.x*Math.sin(P)*Math.cos(F)+E.z*Math.cos(P)*Math.cos(F)+E.y*Math.sin(F)>-.3})}let m=o.p.map(E=>{let[L,G,N]=l.to(E);return Math.max(0,N-l.m.at(L,G))*c}).sort((E,L)=>E-L),y=Math.min(1,.036/m[Math.floor(m.length*.97)]),v=.05,A=s.strap?(()=>{let E=Ht(72,R=>G((D,P)=>{R[D]<P||(R[D]=P)})),L=Ht(72,R=>G((D,P)=>{R[D]>P||(R[D]=P)}));function G(R){Qe(o.t.map(D=>D.map(P=>o.p[P])),.01,D=>{let P=Math.abs(Math.atan2(D.x,D.z-s.cz));D.y>s.strap[4]&&P>s.strap[1]*te&&P<s.strap[2]*te&&R(Math.round(P/Te*72)%72,Math.hypot(D.x,D.z-s.cz))})}let N=(R,D)=>Et(R.map((P,B)=>D(...[-4,-3,-2,-1,0,1,2,3,4].map(F=>R[(B+F+72)%72]))),2,1);return{lo:kt(N(E,Math.max)),hi:kt(N(L,Math.min)),on:(R,D)=>we(R,s.strap[0]*te,s.strap[1]*te)*(1-we(R,s.strap[2]*te,s.strap[3]*te))*we(D,s.strap[4]-.06,s.strap[4])}})():null,w=s.harness?Pf(o,n,i,s):null;A&&va(o,E=>A.on(Math.abs(Math.atan2(E.x,E.z-s.cz)),E.y)>0?0:9,.075,1),va(o,()=>0,.15,1),a.hem=x;let g=o.p[0],S=o.u[0];o.p.forEach((E,L)=>{E.z<0&&E.y-Math.abs(E.x)>g.y-Math.abs(g.x)&&(g=E,S=o.u[L])});let M=(E,L,G)=>{let N=u(a.neck(E)-.012),R=Math.min(d(L),b),D;if(e.cup){let $=a.rim+.016,U=s.keep?be($,N,.62):0;D=s.keep&&R>s.show?R<s.keep?be($,U,(R-s.show)/(s.keep-s.show)):be(U,N,(R-s.keep)/(b-s.keep)):R>s.show?be($,N,(R-s.show)/(b-s.show)):be(a.rim-.09,$,R/s.show)}else D=N-(b-R)*(N-x(E))/b;let P=Math.min(G*y,v);P*=1-.55*we(Math.cos(E+Le),.55,.9)*(L<.5?1:0),P*=1-.45*we(-Math.cos(E),.2,.7),!s.open&&!e.cup&&(P*=1-.65*we(Math.abs(E),58*te,78*te)*(1-we(Math.abs(E),112*te,132*te))),s.open&&(P*=1-(e.cup?.75:be(.8,.95,we(Math.abs(E),62*te,80*te)*(1-we(Math.abs(E),120*te,140*te))))*(e.cup?we(Math.abs(E),52*te,76*te):Math.max(we(Math.abs(E),34*te,58*te),we(Math.abs(E),26*te,48*te)*we(D,a.turn-a.armR*2.2,a.turn-a.armR*.8)))),P*=1-.7*we(D,N-.05,N);let B=f(D),F=a.at(E,Math.max(0,B),(e.cup?.017:s.open?.013:be(.017,.012,we(-Math.cos(E),0,.6)))-(s.open?.005*we(Math.abs(E),62*te,84*te):0)+P);return B<0&&(F.y=D),F};if(o.p=o.p.map(E=>{let[L,G,N]=l.to(E),R=M(L,G,Math.max(0,N-l.m.at(L,G))*c);if(w&&E.y>.78){let D=.012*we(Math.abs(L),90*te,112*te);R.x+=Math.sin(L)*D,R.z+=Math.cos(L)*D}if(A){let D=Math.abs(L),P=A.on(D,E.y);if(P>0){let B=A.lo(D),F=A.hi(D),$=Ie((Math.hypot(E.x,E.z-s.cz)-B)/(F-B)*2-1,-1,1),U=Math.min(a.wide*(e.cup?.065:.11),.026),H=2*Le*a.wide;R.lerp(a.at(L,Math.max(.47,a.neck(L)-.024-U*(1+$)/H),.021-($<0?.01:.006)*$*$),P)}}if(e.cup&&R.y<a.rim+.012){let D=Math.hypot(R.x,R.z),P=a.wall-.004;D>P&&(R.x*=P/D,R.z*=P/D)}return R}),w){let E=N=>N<s.turn?N/s.turn*.5:.5+(N-s.turn)/(2*Le*.36),L=(N,R,D)=>{let P=H=>M(ba(be(N[0],R[0],H)*te),E(be(N[1],R[1],H)),0),B=Array.from({length:13},(H,Y)=>P(Y/12)),F=0;for(let H=1;H<13;H+=1)F+=B[H].distanceTo(B[H-1]);let $=Math.max(3,Math.round(F/.034)),U=Array.from({length:$+1},(H,Y)=>P(Y/$));for(let H=0;H<2;H+=1){let Y=U.map(Q=>Q.clone());for(let Q=1;Q<$;Q+=1)U[Q].copy(Y[Q-1]).add(Y[Q+1]).addScaledVector(Y[Q],2).multiplyScalar(.25)}Uf(o,U.map(H=>{let[Y,Q]=a.to(H),X=Math.max(0,Q-.5)*2*Le,Z=ge(Math.sin(Y)*Math.cos(X),Math.sin(X),Math.cos(Y)*Math.cos(X));return[H,Z]}),D,.004,w.weave)},G=Ie(a.wide*.085,.014,.024);o.cut=w.hem,Hn(o,.0055,S,.03),o.cut=[];for(let N of[1,-1])L([N*124,.88],[N*274,.27],G);L([84,.1],[276,.1],G*.95)}s.open||Vf(o,a,e.cup?a.rim+.03:be(x(0),a.turn,.3)),e.cup&&Kt(o,E=>E.y-(a.rim-.05));let I=72,T=48,z=new Uint8Array(I*T),j=new st(I,T),k=new st(I,T);if(Qe(o.t.map(E=>E.map(L=>o.p[L])),.006,E=>{let[L,G,N]=a.to(E),R=(Math.round(L/Te*I)%I+I)%I,D=Math.round(G*(T-1));D>=0&&D<T&&(z[D*I+R]=1,j.put(L,G,N),k.put(L,G,N,!0))}),a.under=E=>{let[L,G,N]=a.to(E),R=(Math.round(L/Te*I)%I+I)%I,D=Math.round(G*(T-1));if(D>=T)return;let P=9;if(D=Math.max(0,D),!e.cup)for(let F=0;F<12&&D<T/3&&!z[D*I+R];F+=1)D+=1;if(!z[D*I+R])return;for(let F=-1;F<=1;F+=1)for(let $=-1;$<=1;$+=1){let U=k.m[Ie(D+F,0,T-1)*I+(R+$+I)%I];U&&(P=Math.min(P,U))}let B=Math.max(.6,(P-.006)/N);B>=1||(E.x*=B,E.z=a.cz+(E.z-a.cz)*B,G>.5&&(E.y=a.turn+(E.y-a.turn)*B))},a.covered=E=>{let[L,G,N]=a.to(E),R=Math.round(L/Te*I),D=Math.round(G*(T-1));for(let P=-2;P<=2;P+=1)for(let B=-3;B<=3;B+=1){let F=D+P;if(F>=T||F>=0&&!z[F*I+((R+B)%I+I)%I])return!1}return N<j.at(L,G)+.004},s.roll!==void 0){let E=L=>s.open&&e.ruff?we(-Math.cos(L),-.5,.3):0;jo(o,a,S,s.roll,L=>be(.01,.017,E(L)),L=>be(.022,.002,E(L)),s.open?.013:.02)}if(s.patch){j.fill().pass("max",1).pass("avg",2);let[E,L,G,N]=s.patch,R=u(a.neck(Math.PI)-.02)-.03,D=a.wide*.7,P=0,B=D*.44,F=e.cup?Math.min(R+.008,Math.max(a.rim+.014+B,R+.006)):R-.02,$=e.cup?Math.min(B,F-a.rim-.012):B,U=o.p.length,H=8,Y=4,Q=j.at(Math.PI,f(F-$/2));if(a.tail&&!e.cup){let X=a.tail.all,Z=Math.max(0,...X.filter(le=>le.y>F-B&&le.y<F).map(le=>Math.abs(le.x))),ne=nt(X.filter(le=>Math.abs(le.x)<D/2).map(le=>le.y))+.025;if(ne>F-B)if(ne>F-B*.55&&Z<D*.45){let le=Ie((Q*1.25-Z-.026)/D,.55,1);D*=le,$*=le,P=Z+.026+D/2}else{F=R-.004;let le=Ie((F-ne)/B,.6,1);$*=le,D*=le}}for(let X=0;X<=Y;X+=1)for(let Z=0;Z<=H;Z+=1){let ne=(Z/H-.5)*D-P,le=Math.PI+ne/Q,ye=f(F-$*X/Y);o.p.push(a.at(le,ye,j.at(le,ye)-a.m.at(le,ye)+.003)),o.u.push([be(E,G,Z/H),be(L,N,X/Y)]),o.weld.push(o.next++)}for(let X=0;X<Y;X+=1)for(let Z=0;Z<H;Z+=1){let ne=U+X*(H+1)+Z;o.t.push([ne,ne+H+1,ne+1],[ne+1,ne+H+1,ne+H+2])}}let C=null;if(s.patch){let[E,L,G,N]=s.patch,R=o.p.filter((D,P)=>D.z>a.cz&&o.u[P][0]>E&&o.u[P][0]<G&&o.u[P][1]>L&&o.u[P][1]<N);if(R.length){let D=R.reduce((F,$)=>F.add($),ge()).divideScalar(R.length),P=nt(R.map(F=>F.distanceTo(D))),B=r(D,.03);C=F=>{let $=1-we(F.distanceTo(D),P*1.05,P*2);if($<=0)return r(F,.03);if($>=1)return B;let U=new Map;for(let[Q,X]of[[B,$],[r(F,.03),1-$]])for(let[Z,ne]of Q)U.set(Z,(U.get(Z)??0)+ne*X);let H=[...U].sort((Q,X)=>X[1]-Q[1]).slice(0,4),Y=H.reduce((Q,X)=>Q+X[1],0);return H.map(([Q,X])=>[Q,X/Y])}}}return xa(t,e,o,i,ma(n,i,{color:Ci.swat.body===i?Ci.swat.vest:"#ffffff",dark:!0}),C??(E=>r(E,.03)))}var Wf=.045,qf={cz:-.01,turn:.55,up:76,pit:[.268,.52],top:[.19,.8],from:[.235,.7],to:[.462,.245],crotch:.085,legX:.137};async function Xf(t,e,a,i,r,n,s,o){let l=await ga("uniform"),c=zi(l),h=qf,d=new Be(h.to[0]-h.from[0],h.to[1]-h.from[1]),u=d.length();d.normalize();let f=new Be(-d.y,d.x),b=O=>{let V=Math.abs(O.x)-h.from[0],oe=O.y-h.from[1],J=(V*d.x+oe*d.y)/u,re=V*f.x+oe*f.y;return[Math.atan2(O.z-h.cz,re),J,Math.hypot(re,O.z-h.cz)]},p=O=>{let V=Math.abs(O.x),oe=we(O.y,.47,.56),J=(O.y-h.pit[1])/(h.top[1]-h.pit[1]),re=be(h.pit[0],h.top[0],Ie(J,0,1.2));return be(V>.283?1:0,we(V-re,-.045,.075),oe)};c.w=c.p.map(p);let _=new st(28,24);{let O=c.t.filter(V=>V.every(oe=>c.w[oe]>.6)).map(V=>V.map(oe=>c.p[oe]));Qe(O,.01,V=>{let[oe,J,re]=b(V);J>0&&J<1.05&&_.put(oe,J/1.05,re)}),_.fill()}let x=O=>[Math.atan2(Math.abs(O.x)-h.legX,O.z-h.cz),O.y,Math.hypot(Math.abs(O.x)-h.legX,O.z-h.cz)],m=new st(28,6);Qe(c.t.map(O=>O.map(V=>c.p[V])),.01,O=>{if(O.y>.075)return;let[V,oe,J]=x(O);Math.abs(O.x)>.005&&m.put(V,oe/.075,J)}),m.fill(),zo(c,O=>{let V=Math.abs(O.x);if(O.y>.62&&Math.hypot(V,O.z-0)<.045&&O.y<.79)return!0;if(V>.3&&O.y<.45){let[oe,J,re]=b(O);if(J>.72&&re<_.at(oe,.86)*.82)return!0}if(O.y<.078){let[oe,J,re]=x(O);if(re<m.at(oe,.3)*.82)return!0}return!1});let y=Ho(c,h,!1,O=>p(O)<.3),v=y.m;v.pass("avg",2),_.pass("avg",2);let A=e.J("hand_l"),w=e.J("hand_r"),g=a.sh,S=new st(28,24),M=g.x-.01,I=A.x-.004;Qe(e.tris(O=>O.every(V=>Ar.test(V)||/^(hand|clav)/i.test(V))),.008,O=>{if(O.x<M)return;let V=(O.x-M)/(I-M);V<1.02&&S.put(Math.atan2(O.z-g.z,O.y-g.y),Ie(V,0,1),Math.hypot(O.z-g.z,O.y-g.y))}),S.fill();for(let O=0;O<24;O+=1){let V=Array.from(S.m.slice(O*28,O*28+28)).sort((J,re)=>J-re),oe=V[i.short?25:16]*1.06;for(let J=0;J<28;J+=1)S.m[O*28+J]=Ie(S.m[O*28+J],V[7],oe)}S.pass("avg",2,1).pass("avg",2,2);let T=[18,19,20,21].reduce((O,V)=>O+Array.from(S.m.slice(V*28,V*28+28)).reduce((oe,J)=>oe+J)/112,0),z=(O,V)=>{let oe=S.at(O,Ie(V,0,1))*1.05+.002;return i.short?oe:be(oe,Math.min(oe,T*1.05),we(V,.6,.95))},j=e.J("thigh_l"),k=e.J("foot_l"),C=new st(28,10),E=Math.min(e.J("calf_l").y+.022,j.y-.045),L=Math.max(E+.03,j.y-.03);e.cup||(Qe(e.tris((O,V)=>O.every(oe=>Ln.test(oe)||$a.test(oe))&&V.every(oe=>oe.x>0)),.008,O=>{let V=(O.y-E)/(L-E);V>-.05&&V<1.05&&C.put(Math.atan2(O.x-j.x,O.z-j.z),Ie(V,0,1),Math.hypot(O.x-j.x,O.z-j.z))}),C.fill().pass("max",2,1).pass("avg",2,1));let G=.5+h.up/90*.5,N=a.wide/.26,R=.009,D=O=>O>0?R*(1-Math.exp(-O/R)):-.004*(1-Math.exp(O/.004)),P=e.cup?-.6:0,B=e.cup?0:(a.hip-.012-a.y0)/(a.turn-a.y0)*.5,F=O=>e.cup?0:1-we(O.y,h.crotch-.01,h.crotch+.09),$=c.p.map(F);c.p=c.p.map((O,V)=>{let oe=c.w[V]>.92?c.w[V]:0,J=O.x<0?-1:1,re=ge(),me=F(O)>.6?F(O):0;if(oe<1){let[pe,ie,de]=y.to(O),he=ie<.5?e.cup?be(P,.5,ie*2):be(B,.5,Math.max(0,(ie-.13)/.37)):.5+(ie-.5)*Math.min(1,(a.neck(pe)+.12-.5)/(G-.5)),ue=he<0?a.at(pe,0,.007):a.at(pe,he,.007+.007*we(he,a.neck(pe)-.12,a.neck(pe)-.02)+D((de-v.at(pe,ie))*N));if(he<0&&(ue.y=be(a.y0,a.turn,he*2)),me>0){let[xe,,fe]=x(O),Me=be(E,L+.02,Ie(O.y/(h.crotch+.08),0,1)),Ee=C.at(xe,Ie((Me-E)/(L-E),0,1))+.008+D((fe-m.at(xe,.5))*N);ue.lerp(ge(J*(j.x+Math.sin(xe)*Ee),Me,j.z+Math.cos(xe)*Ee),me)}re.addScaledVector(ue,1-oe)}if(oe>.92){let[pe,ie,de]=b(O),he=J>0?A:w,ue=be(M,I,ie),xe=z(pe,ie)+.004+D((de-_.at(pe,Ie(ie/1.05,0,1)))*N)*.3,fe=Ie(ie,0,1);re.addScaledVector(ge(J*ue,be(g.y,he.y,fe)+Math.cos(pe)*xe,be(g.z,he.z,fe)+Math.sin(pe)*xe),oe)}return re});let U=z(Le,.35),H=e.J("lowerarm_l").x;c.t=c.t.filter(O=>{let[V,oe,J]=O.map(re=>c.p[re]);return!(O.every(re=>a.covered(c.p[re]))&&[[V,oe],[oe,J],[J,V]].every(([re,me])=>a.covered(re.clone().lerp(me,.5)))&&a.covered(V.clone().add(oe).add(J).divideScalar(3)))});{let O=new Set,V=[],oe=(J,re)=>{let me=c.weld[J],pe=c.weld[re];return me<pe?`${me}_${pe}`:`${pe}_${me}`};for(let J of c.t)J.some(re=>c.w[re]>.9)?[0,1,2].forEach(re=>O.add(oe(J[re],J[(re+1)%3]))):J.some(re=>$[re]>.6)||V.push(J);if(c.t=V,!e.cup){let J=new Map,re=new Map;for(let me of V)for(let pe=0;pe<3;pe+=1){let ie=c.weld[me[pe]],de=c.weld[me[(pe+1)%3]];re.has(ie)||re.set(ie,new Set),re.get(ie).add(me[pe]),(J.get(ie)??J.set(ie,new Set).get(ie)).add(de),(J.get(de)??J.set(de,new Set).get(de)).add(ie)}for(let me=0;me<8;me+=1){let pe=new Map([...re].map(([ie,de])=>[ie,c.p[[...de][0]].clone()]));for(let[ie,de]of re){let he=pe.get(ie).y;if(he>a.hip+.05||he<E+.012)continue;let ue=ge();for(let xe of J.get(ie))ue.add(pe.get(xe));ue.divideScalar(J.get(ie).size);for(let xe of de)c.p[xe].lerp(ue,.5)}}}for(let J of c.p)a.under(J);c.t=c.t.filter(J=>!J.some(re=>Math.abs(c.p[re].x)>g.x-U*(e.cup?.6:.15)&&c.p[re].y>a.sh.y-U*(e.cup?9:1.9))),e.cup||Kt(c,J=>J.y-Math.max(a.hip+.03,a.hem(Math.atan2(J.x,J.z-a.cz))+.022))}{let O=c.cut?.length??0;Kt(c,V=>V.y<a.turn?1:(([oe,J])=>(a.neck(oe)+(i.low?-.012:e.ruff?-.03:.018)-J)*.7)(a.to(V))),c.cut=(c.cut??[]).slice(O),e.ruff&&!i.low?jo(c,a,ei(l,"uniform",.6),0,.011,.014,.008,40):Hn(c,.008,ei(l,"uniform",.6),.024)}{let O=c.p.length,V=e.cup?0:(a.hip+.022-a.y0)/(a.turn-a.y0)*.5,oe=[];for(let J=0;J<=10;J+=1)for(let re=0;re<30;re+=1){let me=re/30*Te,pe=a.neck(me),ie=a.at(me,J<=8?be(V,pe-.01,J/8):pe+(J===9?.025:.085),J<=8?.002:J===9?.001:-.012);if(e.ruff&&J===10){let de=a.at(me,pe-.01,0),he=Math.hypot(de.x,de.z-a.cz)*(i.short?.95:.8),ue=-35*te;for(;ue>-86*te&&(ie.copy(o.at(me,ue,o.R(me,ue)-.022)),!(Math.hypot(ie.x,ie.z-a.cz)<he));ue-=te);ie.y<de.y+.012&&(ie.y=de.y+.012)}else e.ruff&&J>8&&(ie.x*=.93,ie.z=a.cz+(ie.z-a.cz)*.93,ie.y=a.at(me,pe-.01,0).y+.006);oe.push(J<=8&&a.covered(ie.clone())),a.under(ie),c.p.push(ie),c.u.push([.165+.1*Math.sin(me),.79+.13*J/10]),c.w.push(J>9?-4:-1),c.weld.push(c.next++)}for(let J=0;J<10;J+=1)for(let re=0;re<30;re+=1){let me=O+J*30+re,pe=O+J*30+(re+1)%30,ie=[me,pe,me+30,pe+30];ie.every(de=>oe[de-O])&&[-2,-1,0,1,2].every(de=>[J-1,J,J+1,J+2].every(he=>he<0||he>10||oe[he*30+(re+de+30)%30]||he>8))||c.t.push([ie[0],ie[1],ie[2]],[ie[1],ie[3],ie[2]])}}let Y=[],Q=new Map;if(!e.cup){let O=c.p.length,V=Math.max(a.hip*.74,e.body.flatMap(ie=>ie.pts.filter((de,he)=>/^(pelvis|spine)/i.test(ie.bone[he])&&Math.hypot(de.x,de.z-a.cz)<a.wide*.4)).reduce((ie,de)=>Math.min(ie,de.y),a.hip)-.004),oe=30,J=5,re=a.hip+.045,me=(re-a.y0)/(a.turn-a.y0)*.5,pe=(ie,de=-2)=>{c.p.push(ie),c.u.push([0,0]),c.w.push(de),c.weld.push(c.next++)};for(let ie=0;ie<J;ie+=1)for(let de=0;de<oe;de+=1){let he=ie/J*Le,ue=a.at(de/oe*Te,me,.003);a.under(ue),ue.x*=Math.cos(he)**.75,ue.z=a.cz+(ue.z-a.cz)*Math.cos(he)**.75,ue.y=be(re,V,Math.sin(he)),pe(ue,-1)}pe(ge(0,V,a.cz),-1);for(let ie=0;ie<J;ie+=1)for(let de=0;de<oe;de+=1){let he=O+ie*oe+de,ue=O+ie*oe+(de+1)%oe;ie===J-1?c.t.push([he,O+J*oe,ue]):c.t.push([he,he+oe,ue],[ue,he+oe,ue+oe])}s.legs.forEach(ie=>{let de=c.p.length,he=a.hip-s.top,ue=ke=>1/Math.hypot(Math.sin(ke)/ie.lx,Math.cos(ke)/ie.lz),xe=s.short,fe=ke=>Math.max(0,(ke>.3?.08:.034*Math.sqrt(Ie((ke+.02)/.24,0,1)))-ke*he)*xe,Me=a.hip+be(0,a.hem(0)-a.hip-.006,xe),Ee=new Map([[.4,.1],[.22,.08],[.06,.057],[-.1,.034],[-.26,.01]]),Oe=[[.4,be(.36,.5,xe),0,0],[.22,be(.62,.78,xe),0,be(0,.1,xe)],[.06,be(.8,.92,xe),0,be(.12,.3,xe)],[-.1,be(.9,.97,xe),.05,be(.32,.52,xe)],[-.26,.95,.15,be(.56,.72,xe)],[-.42,.98,.35,be(.8,.86,xe)],[-.56,.99,.6,.95],[.02,.013,2,1],[.006,.01,2,1],[.003,.004,2,1],[.003,.9,3,1],[-.018,.78,3,1]];for(let[ke,Ne,He,Fe]of Oe)for(let Ge=0;Ge<20;Ge+=1){let Ye=Ge/20*Te,lt=Math.min(He,1),Rt=Math.max(lt,s.short),ya=ie.out(Ye)+.008,_a=He===3?ie.inn(Ye)*Ne:He===2?ie.out(Ye)+Ne:be(Math.max(ue(Ye),He?ya:0),ya,Rt)*Ne,na=ge(be(ie.lcx,ie.x,Rt)*(He?1:1-.35*xe*Math.max(0,ke+.1)*2)+Math.sin(Ye)*_a,He>1?ie.top(Ye)+ke:be(a.hip+be(ke*he+fe(ke),Ee.get(ke)??ke*he,xe),Math.max(a.hip+ke*he,ie.top(Ye)+.02),lt),be(ie.lcz,ie.z,Rt)+Math.cos(Ye)*_a);if(He===0){let[vl,xl,es]=a.to(na),ts=a.m.at(vl,Ie(xl,0,1))-.016;if(es>ts){let as=Math.max(.3,ts/es);na.x*=as,na.z=a.cz+(na.z-a.cz)*as}}na.y>Math.max(Me,a.hip-.006)&&a.under(na),Q.set(c.p.length,[ie,Fe]),pe(na)}for(let ke=0;ke<Oe.length-1;ke+=1)for(let Ne=0;Ne<20;Ne+=1){let He=de+ke*20+Ne,Fe=de+ke*20+(Ne+1)%20;c.t.push([He,He+20,Fe],[Fe,He+20,Fe+20])}});for(let ie=O;ie<c.p.length;ie+=1){let de=c.p[ie];c.u[ie]=[.165+.1*Math.sin(de.x*9+de.z*5),.855+.06*Math.sin(de.y*14+de.z*7)],Y.push(ie)}}let X=c.shade=new Map;for(let O of Y)X.set(O,.72);let Z=i.short?be(g.x,A.x,.5):I-.012;{let O=ei(l,"uniform",.6);for(let me of[-1,1]){let pe=c.p.length,ie=10,de=4,he=g.x-U*.35;for(let ue=0;ue<=de;ue+=1)for(let xe=0;xe<ie;xe+=1){let fe=ue/de*Le*.97,Me=xe/ie*Te,Ee=z(Me,0)*.86;c.p.push(ge(me*(he+Math.sin(fe)*U*.72),g.y+Math.cos(Me)*Math.cos(fe)*Ee,g.z+Math.sin(Me)*Math.cos(fe)*Ee)),c.u.push([.08+.12*ue/de,.79+.12*Math.abs(xe/ie*2-1)]),c.w.push(-1),c.weld.push(c.next++)}for(let ue=0;ue<de;ue+=1)for(let xe=0;xe<ie;xe+=1){let fe=pe+ue*ie+xe,Me=pe+ue*ie+(xe+1)%ie;c.t.push(...me>0?[[fe,Me,fe+ie],[Me,Me+ie,fe+ie]]:[[fe,fe+ie,Me],[Me,fe+ie,Me+ie]])}}let V=[],oe=g.x-U*1.1,J=me=>Math.min(Math.abs(me-g.x),Math.abs(me-H))<U*1;for(let me=oe;me<Z-.006;)V.push(me),me+=J(me)?Math.max(.014,U*.3):U*.42;V.push(Z);let re=18;for(let me of[-1,1]){let pe=c.p.length;V.forEach(ie=>{let de=(ie-M)/(I-M),he=be(.72,1,we(ie,oe,g.x-U*.1));for(let ue=0;ue<re;ue+=1){let xe=ue/re*Te,fe=(z(xe,de)+.004)*he;c.p.push(ge(me*ie,g.y+Math.cos(xe)*fe,g.z+Math.sin(xe)*fe));let Me=Math.abs((ue/re+.25)%1*2-1);c.u.push([be(.06,.27,(ie-oe)/(I-oe)),be(.785,.925,Me)]),c.w.push(2),c.weld.push(c.next++)}});for(let ie=0;ie<V.length-1;ie+=1)for(let de=0;de<re;de+=1){let he=pe+ie*re+de,ue=pe+ie*re+(de+1)%re;c.t.push(...me>0?[[he,ue,he+re],[ue,ue+re,he+re]]:[[he,he+re,ue],[ue,he+re,ue+re]])}}for(let me of[-1,1]){let pe=[];for(let de=0;de<22;de+=1){let he=de/22*Te*-me,ue=(Z-M)/(I-M),xe=z(he,ue)+.004;pe.push([[-.024,0],[-.022,.004],[.001,.005],[.003,.002],[.001,-.005]].map(([fe,Me])=>ge(me*(Z+fe),g.y+Math.cos(he)*(xe+Me),g.z+Math.sin(he)*(xe+.003+Me))))}aa(c,pe,O,!0);let ie=c.p.length;for(let de=0;de<22;de+=1){let he=de/22*Te*-me,ue=z(he,(Z-M)/(I-M))+.002;for(let[xe,fe]of[[-.004,1],[-.016,.5]])c.p.push(ge(me*(Z+xe),g.y+Math.cos(he)*ue*fe,g.z+Math.sin(he)*ue*fe)),c.u.push([...O]),c.w.push(1),c.weld.push(c.next++),X.set(c.p.length-1,.04)}for(let de=0;de<22;de+=1){let he=ie+de*2,ue=ie+(de+1)%22*2;c.t.push([he,ue,he+1],[ue,ue+1,he+1])}}a.sleeve={end:Z,r:z(Le,(Z-M)/(I-M))}}c.p.forEach((O,V)=>{if(X.has(V)||O.y<be(a.hip,a.turn,.3))return;let oe=c.w[V],J=Math.abs(O.x);if(oe>1){let pe=1-we(J,g.x-U,g.x+U*.25);pe>0&&X.set(V,1-.5*pe);return}if(oe<-2||oe>.9)return;let re=Math.abs(Math.atan2(O.x,O.z-a.cz)),me=we(re,42*te,58*te)*(1-we(re,128*te,146*te))*(1-we(a.to(O)[1],a.neck(re)-.1,a.neck(re)-.03));me>0&&X.set(V,1-(i.low&&!e.cup&&i.short?.25:.5)*me)}),e.cup&&Kt(c,O=>O.y-(a.rim-.05)),Ui(e,(O,V,oe)=>{if(Ir.test(V))return!1;if(Ot.test(V)){if(e.ruff)return!1;let[re,me,pe]=a.to(O);return me<a.neck(re)-.004&&pe<a.m.at(re,me)+.012}let J=Math.abs(O.x);if(oe)return!1;if(!Ar.test(V)&&J<a.sx*.8){let[re,me]=a.to(O);return me<a.neck(re)+.05}return J<Z-(i.short&&Ar.test(V)?Ie((Z-g.x-.06)*.6,.006,.09):.006)});let ne=e.body[0].o.skeleton.bones,le=O=>ne.findIndex(V=>Ri(V)===O),ye=H-g.x,Se=A.x-H,ve=Math.min(U*.95,ye*.85,Se*.85),Ae=[1,-1].map(O=>[le(O>0?"upperarm_l":"upperarm_r"),le(O>0?"lowerarm_l":"lowerarm_r")]),K=le("head"),ee=new Map((s?.legs??[]).map(O=>{let V=oe=>{let J=new Map;for(let re of oe)for(let[me,pe]of re)J.set(me,(J.get(me)??0)+pe/oe.length);return J};return[O,[V([n(ge(O.lcx,a.hip+.03,O.lcz))]),V(Array.from({length:12},(oe,J)=>{let re=J/12*Te;return s.weights(ge(O.x+Math.sin(re)*O.out(re),O.top(re)-.004,O.z+Math.cos(re)*O.out(re)))})),new Map([[le(O.x>0?"thigh_l":"thigh_r"),1]])]]})),ae=(O,V)=>{let[oe,J]=Q.get(V);if(J===1)return s.weights(O);let[re,me,pe]=ee.get(oe),ie=.35*4*J*(1-J),de=new Map;for(let[he,ue]of[[re,(1-J)*(1-ie)],[me,J*(1-ie)],[pe,ie]])if(ue>0)for(let[xe,fe]of he)de.set(xe,(de.get(xe)??0)+fe*ue);return[...de]},ce=(O,V)=>{let oe=c.w[V]??0;if(oe<-2.5)return[[K,1]];let J=Math.abs(O.x),re=oe<0?0:we(J,g.x-U*1,g.x+U*.9)*Math.max(oe>1?1:0,we(J,g.x+U*.2,g.x+U*.5)),me=oe>=0&&re>.99?[]:oe===-2?ae(O,V):n(O,.03),pe=we(J,H-ve,H+ve),[ie,de]=Ae[O.x>0?0:1],he=new Map;for(let[fe,Me]of me)he.set(fe,Me*(1-re));for(let[fe,Me]of[[ie,re*(1-pe)],[de,re*pe]])Me>0&&he.set(fe,(he.get(fe)??0)+Me);let ue=[...he].sort((fe,Me)=>Me[1]-fe[1]).slice(0,4),xe=ue.reduce((fe,Me)=>fe+Me[1],0);return ue.map(([fe,Me])=>[fe,Me/xe])},q=ma(l,`uniform ${i.color}`,i);q.vertexColors=!0,q.shadowSide=is;let se=xa(t,e,c,"uniform",q,ce,(O,V)=>c.w[V]>1||c.w[V]<0||Math.abs(O.x)>a.sx?0:.15);{let O=se.geometry.attributes.position,V=new Float32Array(O.count);for(let oe=0;oe<V.length;oe+=1){let J=Math.abs(O.getX(oe)*e.k),re=(O.getY(oe)-e.low)*e.k;Math.abs(re-g.y)<U*1.6&&(V[oe]=Wf*we(J,g.x-U*.5,g.x+U*.6)*(1-we(J,H,be(H,A.x,.8))))}se.geometry.setAttribute("lift",new Xe(V,1))}return se}async function Kf(t,e,a,i){let r=await ga("boots"),n=zi(r),s=nt(n.p.map(S=>S.y)),o=1-we(e.hip,.2,.32),l=e.hip*(.6+.1*o),c=(S,M)=>{let I=S.slice().sort((T,z)=>T-z);return I[Math.floor((I.length-1)*M)]},h=[1,-1].map(S=>{let M=new ht,I=[];for(let j of t.body)j.pts.forEach((k,C)=>{k.x*S<=0||($a.test(j.bone[C])&&M.expandByPoint(k),Ln.test(j.bone[C])&&Math.abs(k.y-l)<.04&&I.push(k))});let T=I.map(j=>j.x),z=I.map(j=>j.z);return{b:M,x0:c(T,.06),x1:c(T,.94),z0:c(z,.06),z1:c(z,.94)}}),d=s*.3,u=h.map(({b:S})=>{let M=S.getSize(ge()),I=l/s;return d*be(I,Ie(Math.sqrt((M.x+.02)/.385*(M.z+.034)/.91),I,I*1.5),o)}),f=(S,M)=>S<d?S/d*u[M]:be(u[M],l,(S-d)/(s-d)),b=n.p.filter(S=>S.y>s*.62&&S.x>0&&S.y<s*.95),p=[Za(b.map(S=>S.x)),nt(b.map(S=>S.x))],_=[Za(b.map(S=>S.z)),nt(b.map(S=>S.z))],x=[],m=h.map(({b:S,x0:M,x1:I,z0:T,z1:z})=>{let j=S.getSize(ge()),k=S.getCenter(ge()),C=Math.min((I-M)/2,j.x/2)*.9,E=k.z+.004-.44*(j.z+.034)/.91,L=k.z+(j.z+.034)*.16,G=Math.max(T+.004,E),N=Math.min(z-.004,L);if(N-G<C*1.5&&(N=G+C*1.5),N-G>C*2.1){let R=(G+N)/2;G=R-C*1.05,N=R+C*1.05}return x.push([M,I,T,z,S.min.z,S.max.z,G,N].map(R=>+R.toFixed(3))),{x:(M+I)/2,z:(G+N)/2,hx:C,hz:(N-G)/2,lcx:(M+I)/2,lcz:(T+z)/2,lx:(I-M)/2,lz:(z-T)/2}});n.p=n.p.map(S=>{let M=S.x>0?0:1,I=M?-1:1,{b:T}=h[M],z=m[M],j=T.getCenter(ge()),k=T.getSize(ge()),C=Math.abs(S.x),E=we(S.y/s,.3,.66),L=j.x+I*(C-.308)*(k.x+.02)/.385,G=j.z+.004+S.z*(k.z+.034)/.91,N=(S.z-(_[0]+_[1])/2)/(_[1]-_[0])*2*z.hz;return ge(be(L,z.x+I*(C-(p[0]+p[1])/2)/(p[1]-p[0])*2*z.hx,E),f(S.y,M)+E*N*be(.75,.15,o),be(G,z.z+N,E))});let y=m.map((S,M)=>{let I=new Float32Array(32).fill(NaN),T=I.slice(),z=I.slice(),j=E=>(Math.round(Math.atan2(E.x-S.x,E.z-S.z)/Te*32)%32+32)%32,k=n.t.filter(E=>E.every(L=>n.p[L].x>0==!M&&n.p[L].y>l*.66)).map(E=>E.map(L=>n.p[L]));Qe(k,.004,E=>{let L=j(E);I[L]>E.y||(I[L]=E.y)}),Qe(k,.004,E=>{let L=j(E),G=Math.hypot(E.x-S.x,E.z-S.z);E.y<I[L]-.022||(T[L]>G||(T[L]=G),z[L]<G||(z[L]=G))});let C=(E,L)=>kt(Et(Ht(32,G=>{for(let N=0;N<32;N+=1){let R=[E[(N+32-1)%32],E[N],E[(N+1)%32]].filter(D=>!Number.isNaN(D));R.length&&(G[N]=L(...R))}}),1,2));return{...S,wide:Math.max(S.hx,S.hz),top:C(I,Math.max),out:C(T,Math.max),inn:C(z,Math.min)}}),v=t.body[0].o.skeleton.bones,A=S=>v.findIndex(M=>Ri(M)===S),w=[A("calf_l"),A("calf_r")],g=[A("foot_l"),A("foot_r")];return{g:n,src:r,top:l,short:o,legs:y,weights:S=>{let M=new Map;for(let[I,T]of i(S,.012)){let z=w.indexOf(I),j=(k,C)=>{C>0&&M.set(k,(M.get(k)??0)+C)};z<0?j(I,T):(j(I,T*(1-o)),j(g[z],T*o))}return[...M]},note:x}}async function Jf(t,e,a,{g:i,src:r,top:n,weights:s}){let o=a.grey?await Dn():null;return Ui(e,(l,c)=>$a.test(c)||/^calf/i.test(c)&&l.y<n-.01),xa(t,e,i,"boots",ma(r,`boots ${a.color}`,{color:a.color,map:o}),s)}async function Yf(t,e,a,i,r){let n=await ga("glove"),s={p:[],u:[],weld:[],t:[],next:0};for(let o of[1,-1]){let l=e.J(o>0?"hand_l":"hand_r"),c=o>0?"l":"r",h=new ht,d=[];for(let I of e.body)I.pts.forEach((T,z)=>{Ir.test(I.bone[z])&&T.x*o>0&&(T.x-l.x)*o>-.01&&(h.expandByPoint(T),d.push(T))});let u=o>0?h.max.x:h.min.x,f=l.x-o*.05,b=Math.abs(u-f)+.01,p=h.getCenter(ge()),_=h.getSize(ge()),x=(_.z+.018)/.6,m=(_.y+.016)/.4,y=zi(n),v=s.p.length,A=I=>{let T=0,z=0;for(let j of d){let k=Math.exp(-((((j.x-f)*o/b-I)/.18)**2));T+=j.y*k,z+=k}return z?T/z:l.y},w=Array.from({length:11},(I,T)=>A(Ie(T/10,.25,.85))),g=I=>{let T=Ie(I,0,1)*10,z=Math.min(9,Math.floor(T));return be(w[z],w[z+1],T-z)},S=0;for(let I of y.p)Math.abs(f+o*I.y*b)<r.end+.004&&(S=Math.max(S,Math.hypot(I.z*m*.86,I.x*x)));let M=Math.min(1,r.r*.93/(S||1));for(let I of y.p){let T=f+o*I.y*b,z=1-we(Math.abs(T),r.end+.002,r.end+.03),j=be(1,M,z);s.p.push(ge(T,be(g(I.y),l.y,z)+I.z*m*.86*j,be(p.z,l.z,z)-I.x*x*j))}s.u.push(...y.u),s.weld.push(...y.weld.map(I=>I+s.next)),s.next+=y.next;for(let I of y.t)s.t.push(o>0?[I[0]+v,I[2]+v,I[1]+v]:I.map(T=>T+v))}return Ui(e,(o,l)=>Ir.test(l)||Ar.test(l)),xa(t,e,s,"gloves",ma(n,`gloves ${a}`,{color:a}),o=>i(o,.012))}function Fo(t,e){if(!e.ears.length)return"no ears part";if(!(e.brow>-Le))return"no painted face";let a=e.wide/(e.top-e.low);return a>.5&&a<1?null:`head shape ${a.toFixed(2)}`}function Zf(t,e,a){let i=a.geometry.attributes.position,r=a.geometry.index.array,n=[ge(),ge(),ge()],s=ge(),o=(d,u)=>d.set(i.getX(u)*e.k,(i.getY(u)-e.low)*e.k,i.getZ(u)*e.k),l=0,c=0,h=0;for(let d=0;d<i.count;d+=1){let[u,f,b]=t.polar(o(n[0],d));if(!(b<9))return{why:"broken points"};l=Math.max(l,b/t.wide),Math.abs(u)<35*te&&f>-35*te&&(h=Math.max(h,(t.brow-f)/te))}for(let d=0;d<r.length;d+=3)n.forEach((u,f)=>o(u,r[d+f])),c+=n[1].sub(n[0]).cross(s.copy(n[2]).sub(n[0])).length()/2;return c/=Te*t.wide**2,{why:l>1.5?`reaches ${l.toFixed(2)} head widths`:c<.6||c>2.4?`size ${c.toFixed(2)}`:h>4?`${h.toFixed(0)} degrees over the face`:null,far:+l.toFixed(2),area:+c.toFixed(2),over:+h.toFixed(1)}}function Qf(t,e=null){let a=Ro(t),i=[],r=Fo(a,Do(a));if(r)return e&&e(r),!0;for(let n of[-1,1]){let s=[],o=0;for(let d of a.skins)if(d.slot==="ears")for(let u=0;u<d.ix.length;u+=3){let[f,b,p]=[0,1,2].map(m=>d.pts[d.ix[u+m]]);if((f.x+b.x+p.x)*n<=0)continue;let _=b.clone().sub(f).cross(p.clone().sub(f)),x=_.length()/2;x<1e-9||(o+=x,s.push({n:_.normalize(),m:f.clone().add(b).add(p).divideScalar(3),area:x}))}if(!s.length)continue;let l=Za(s.map(d=>d.m.y)),c=nt(s.map(d=>d.m.y)),h={share:0};for(let d of s.filter(u=>u.n.y>.5).sort((u,f)=>f.area-u.area).slice(0,60)){let u=0,f=0;for(let b of s)b.n.dot(d.n)>.995&&Math.abs(b.m.clone().sub(d.m).dot(d.n))<.003&&(u+=b.area,f+=b.m.y*b.area);u/o>h.share&&(h={side:n,share:+(u/o).toFixed(3),area:+u.toFixed(4),up:+d.n.y.toFixed(2),high:+((f/u-l)/(c-l)).toFixed(2)})}i.push(h)}return e&&e(i),i.some(n=>n.share>.025&&n.high>.97&&n.up>.97)}async function $f(t,e,{helm:a=!0}={}){let i=Ci[e];if(!i)throw new Error(`no outfit ${e}`);if(!t.meshes)throw new Error("fit needs one of our own pups (portal.js)");await Promise.all([i.head,i.body,"uniform","boots","glove"].map(ga)),i.boots.grey&&await Dn();let r=performance.now(),n=Ro(t),s=Do(n),o=Bf(n,s),l=Df(o,Tr(n,(p,_)=>(n.cup?Cf:Sr).test(p)&&(!n.cup||_.y>o.rim-.12),n.cup?/^(spine|neck)/i:/^(pelvis|spine|neck)/i)),c=Tr(n,p=>!Ot.test(p)&&!(n.cup&&/^pelvis/i.test(p)),n.cup?/^(spine|neck|clav|upperarm|lowerarm|hand)/i:/^(pelvis|spine|neck|clav|upperarm|lowerarm|hand|thigh|calf|foot)/i),h=n.cup?null:await Kf(n,o,i.boots,Tr(n,p=>Ln.test(p)||$a.test(p),/^(calf|foot|ball)/i)),d=[await Gf(t,n,o,i.body,l)];d.unshift(await Xf(t,n,o,{...i.cloth,short:i.short,low:wr[i.body].roll!==void 0},c,l,h,s)),n.cup||d.push(await Jf(t,n,i.boots,h)),i.gloves&&d.push(await Yf(t,n,i.gloves,Tr(n,p=>Ir.test(p)||/^lowerarm/i.test(p),/^(lowerarm|hand|middle|index|ring|pinky|thumb|cup_[lr])/i),o.sleeve));let u=!1,f=a?Fo(n,s):"not asked for",b=null;if(a&&!f){let p=n.body.map(x=>x.off?.slice()),_=t.meshes.length;try{let x=await jf(t,n,s,i.head);b=Zf(s,n,x),f=b.why,f||(d.push(x),x.userData.more&&d.push(x.userData.more),u=!0)}catch(x){f=`error: ${x.message}`}if(!u){for(let x of t.meshes.splice(_))x.removeFromParent(),x.geometry.dispose();n.body.forEach((x,m)=>{x.off=p[m]})}}return Ff(n),t.root.updateMatrixWorld(!0),{ms:Math.round(performance.now()-r),head:u,why:f,parts:d.map(p=>[p.name,p.geometry.index.count/3]),info:{boots:h?.note,bootTop:h?.top,hip:o.hip,brow:s.brow/te,C:s.C.toArray(),wide:s.wide,top:s.top,low:s.low,ruff:n.ruff?[0,90,180].map(p=>n.ruff(p*te)):null,sx:o.sx,free:s.free,loose:s.loose,visor:s.visor,hat:s.hat,gapLeg:h?[o.hip,h.top,h.short,o.y0]:0,headgear:b,tail:o.tail?[o.tail.top,o.tail.half]:0,side:[.1,.2,.3,.4,.5].map(p=>+o.m.at(Le,p).toFixed(3)),rim:o.rim,wall:o.wall,turn:o.turn,y0:o.y0,armR:o.armR,bodyWide:o.wide,neck:[0,90,180,270].map(p=>o.neck(p*te))}}}var ep=(t,...e)=>{let a=Math.max(...e);for(let i of t)a=Math.max(a,i);return a},{clamp:Bo,lerp:ti}=Ia,Vo=t=>new ze(t),tp={A:{own:{how:0,main:"#0f7dff",second:"#0f7dff"},foe:{how:1,main:"#e00c0c",second:"#fff2dc"},third:{how:2,main:"#8a1fe6",second:"#e9d2ff"}},B:{own:{how:0,main:"#0f7dff",second:"#0f7dff"},foe:{how:1,main:"#e00c0c",second:"#fff2dc"},third:{how:2,main:"#8a1fe6",second:"#e9d2ff"}},C:{own:{how:0,main:"#2f6fb8",second:"#a9d4ff"},foe:{how:1,main:"#b02a1c",second:"#d2b08e"},third:{how:2,main:"#6f3fa6",second:"#d3bdea"}}},ap=`
varying vec3 vTeamP, vTeamN; varying float vTeamA; uniform vec3 teamMain, teamSecond; uniform float teamHow; uniform vec4 tq0, tq1, tq2, tq3;
float teamBox(vec2 p, vec2 h, float r) { vec2 q = abs(p) - h + r; return r - length(max(q, 0.)) - min(max(q.x, q.y), 0.); }
float teamHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float teamNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(teamHash(i), teamHash(i + vec2(1, 0)), f.x), mix(teamHash(i + vec2(0, 1)), teamHash(i + vec2(1, 1)), f.x), f.y); }
// stripes that fade to their mean colour when they get smaller than a pixel, so nothing flickers far away
float teamStripe(float x, float share) { float w = min(fwidth(fract(x)), fwidth(fract(x + .5))), f = abs(fract(x) - .5) * 2.; return mix(smoothstep(1. - share - w * 1.4, 1. - share + w * 1.4, f), share, smoothstep(.45, 1.1, w)); }
float teamD; vec2 teamUV; float teamKind; // metres inside the mark, place on the cloth in metres, 0 band (slanted stripes) 1 panel (chevrons) 2 tape 3 helmet strip
void teamPut(float d, vec2 uv, float kind) { if (d > teamD) { teamD = d; teamUV = uv; teamKind = kind; } }
void teamWhere(vec3 p, vec3 n, vec3 base) {`,ip=[.797,.398,.892,.446],rp={"A arm":"vec2 q = p.yz - tq0.zw; if (length(q) < tq1.x * 1.4 && (tq1.y < .5 || vTeamA > .4)) teamPut(min(abs(p.x) - tq0.x, tq0.y - abs(p.x)), vec2(atan(q.y, q.x) * tq1.x, p.x), 0.);","B arm":"vec2 q = p.yz - tq0.zw; float a = atan(q.y, q.x) * tq1.x; teamPut(teamBox(vec2(a, abs(p.x) - (tq0.x + tq0.y) * .5), vec2(tq1.x * 1.3, (tq0.y - tq0.x) * .5), .012), vec2(a, abs(p.x)), 1.);","C arm":"vec2 q = p.yz - tq0.zw; teamPut(min(abs(p.x) - tq0.x, tq0.y - abs(p.x)), vec2(atan(q.y, q.x) * tq1.x, p.x), 0.); if (n.y > 0. && abs(p.x) > tq1.y) teamPut(teamBox(vec2(abs(p.x) - (tq1.y + tq1.z) * .5, q.y), vec2((tq1.z - tq1.y) * .5, .013), .003), vec2(abs(p.x), q.y), 2.);",band:"float h = p.y - tq0.x - tq1.x * (p.z - tq0.z); teamPut(tq0.y - abs(h), vec2(atan(p.x, p.z - tq0.z) * tq1.y, h), 0.);","B head":"float s = p.z - tq0.z; teamPut(min(teamBox(vec2(p.x, 0.), vec2(tq1.y, 1.), .001), p.y - (s > 0. ? tq0.x : tq0.y)), vec2(p.x, s > 0. ? -s : s), 3.);","B chest":"if (n.z < -.05 && p.z < tq2.x) teamPut(teamBox(p.xy - tq0.xy, tq0.zw, .02), p.xy - tq0.xy, 1.); if (n.z > .05 && p.z > tq2.x) teamPut(teamBox(p.xy - tq1.xy, tq1.zw, .014), p.xy - tq1.xy, 1.);","C chest":"teamPut(tq0.x - vTeamA, vec2(atan(p.x, p.z - tq2.x) * tq0.z, vTeamA), 0.);","C scarf":"float g = smoothstep(.76, .84, base.g / max(base.r, .001)); if (p.y > tq0.w) teamPut(g * .03 - .012, vec2(atan(p.x, p.z - tq2.x) * tq0.z, p.y), 0.);"},np=(t,e,a=null)=>`
teamD = -1.; teamUV = vec2(0.); teamKind = 0.; teamWhere(vTeamP, normalize(vTeamN), diffuseColor.rgb);
float teamAA = max(fwidth(vTeamP.x) + fwidth(vTeamP.y) + fwidth(vTeamP.z), .0004) * .6, teamM = smoothstep(-teamAA, teamAA, teamD); vec3 teamC = vec3(0.);
${t?`if (vMapUv.x > float(${t[0]}) && vMapUv.x < float(${t[2]}) && vMapUv.y > min(float(${t[1]}), float(${t[3]})) && vMapUv.y < max(float(${t[1]}), float(${t[3]}))) teamM = 0.;`:""}
{ float st = 0., scale = teamKind > .5 && teamKind < 1.5 ? .5 : 1.; vec2 q = teamUV;
  if (teamHow > .5 && teamHow < 1.5) st = teamKind > 2.5 ? teamStripe((q.y + q.x * .7) / tq3.x, .32) : teamKind > 1.5 ? teamStripe(q.x / .07, .5) : teamKind > .5 ? teamStripe((q.y + abs(q.x) * .8) / tq3.x, .32) : teamStripe((q.x + q.y * .8) / tq3.x, .32);
  else if (teamHow > 1.5) st = teamKind > .5 && teamKind < 1.5 ? smoothstep(.0, .002, tq3.x * .2 - abs(q.x)) : teamKind > 2.5 ? smoothstep(-.001, .001, tq3.x * .1 - abs(q.x)) : smoothstep(-.001, .001, teamD - tq3.y * .64);
  vec3 c = mix(teamMain, teamSecond, ${e?"max(st * .85, step(1.5, teamKind) * (teamHow > .5 ? st : 1.))":"st"});
  float px = fwidth(q.x) + fwidth(q.y), near = 1. - smoothstep(.001, .003, px); // weave, wear and a stitched hem: only close by
  c *= 1. + near * .16 * (sin(q.x * 1500.) * sin(q.y * 1500.)); c *= .86 + .24 * teamNoise(q * 38.) ; c *= 1. - near * .35 * (smoothstep(.004, .0055, teamD) - smoothstep(.0065, .008, teamD)); 
  ${a?`c = mix(c, vec3(.86, .80, .68) * (1. - near * .12 * (sin(q.x * 1500.) * sin(q.y * 1500.))), 1. - smoothstep(-teamAA, teamAA, teamD - ${a}));`:""}
  ${e?"float l = dot(diffuseColor.rgb, vec3(.3, .6, .1)); c *= clamp(.62 + l * 3.2, .62, 1.35);":""}
  diffuseColor.rgb *= 1. - .5 * smoothstep(-.012, 0., teamD) * (1. - teamM); // the cloth lies on the clothes: a thin line of shade round it
  diffuseColor.rgb = mix(diffuseColor.rgb, c, teamM); teamC = c; }
`;function sp(t,e,a,i,r={}){let n=t.clone(),s=t.onBeforeCompile,o=t.customProgramCacheKey();return n.userData={...t.userData},n.onBeforeCompile=(l,c)=>{s.call(n,l,c),Object.assign(l.uniforms,i,a),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTeamP, vTeamN; varying float vTeamA; attribute float teamA; uniform vec2 teamRest;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vTeamP = vec3(position.x, position.y - teamRest.y, position.z) * teamRest.x; vTeamN = normal; vTeamA = teamA;`),r.over&&(l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
if (teamM > 0.) diffuseColor = mix(diffuseColor, vec4(teamC, 1.), teamM);`));let h=l.fragmentShader.replace("#include <common>",`#include <common>
${ap}
${rp[e]}
}`).replace("#include <color_fragment>",`${np(r.keepWhite,r.soft,r.edge)}
#include <color_fragment>`);r.soft||(h=h.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(mix(normal, nonPerturbedNormal, teamM * .7));`)),l.fragmentShader=h.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, .9, teamM);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
metalnessFactor *= 1. - teamM;`)},n.customProgramCacheKey=()=>`${o} team ${e} ${!!r.keepWhite} ${!!r.soft}${r.over?" over":""}${r.edge?" edge":""}`,n}var We=(...t)=>({value:new ct(...t,...[0,0,0,0].slice(t.length))});function op(t,e="A",a="own",{rim:i}={}){let r=t.scale,n=1/0;for(let U of t.meshes)if(U.userData.slot==="body"&&!U.userData.face){let H=U.geometry.attributes.position;for(let Y=0;Y<H.count;Y+=1)n=Math.min(n,H.getY(Y))}let s=U=>{let H=U.geometry.attributes.position,Y=[];for(let Q=0;Q<H.count;Q+=1)Y.push([H.getX(Q)*r,(H.getY(Q)-n)*r,H.getZ(Q)*r]);return Y},o=U=>t.meshes.find(H=>U.test(H.userData.gear??"")),l=(U,H)=>U.reduce((Y,Q)=>Math.max(Y,H(Q)),-1/0),c=(U,H)=>-l(U,Y=>-H(Y)),h={value:new Be(r,n)},d={teamMain:{value:Vo(0)},teamSecond:{value:Vo(0)},teamHow:{value:0}},u=[],f={},b=(U,H,Y,Q)=>{let X={teamRest:h,tq0:We(),tq1:We(),tq2:We(),tq3:We(.1),...Y},Z=ne=>{let le=sp(ne,H,X,d,Q);return u.push(le),le};U.material=Array.isArray(U.material)?U.material.map(Z):Z(U.material),U.userData.team={where:H,U:Object.fromEntries(Object.entries(X).map(([ne,le])=>[ne,le.value.toArray()])),opt:Q??{}}},p=o(/^uniform$/),_=o(/(vest|rig)$/),x=s(p),m=s(_),y=e==="C",v=p.skeleton,A=U=>{let H=v.bones.findIndex(Q=>U.test(Q.name)),Y=new W().setFromMatrixPosition(v.boneInverses[H].clone().invert());return[Math.abs(Y.x)*r,(Y.y-n)*r,Y.z*r]},w=A(/^upperarm_l$/i),g=l(x,U=>Math.abs(U[0])),S=l(m.filter(U=>Math.abs(U[1]-w[1])<.05),U=>Math.abs(U[0])),M=Math.max(w[0]*.9,Math.min(S,g-.05)),I=g-M,T=x.filter(U=>Math.abs(U[0])>g-I*.7&&Math.abs(U[0])<g-.01&&Math.hypot(U[1]-w[1],U[2]-w[2])<.2),z=T.length?(l(T,U=>U[1])-c(T,U=>U[1]))/2:.05,j=T.length?[(l(T,U=>U[1])+c(T,U=>U[1]))/2,(l(T,U=>U[2])+c(T,U=>U[2]))/2]:[w[1],w[2]],k=e==="C"?Math.min(.045,I*.4):Bo(I*.6,.045,.125),C=e==="C"?g+.01:Math.min(g-.012,M+I*.18+k);b(p,`${e} arm`,{tq0:We(e==="C"?g-k:C-k,C,...j),tq1:We(z,e==="A"?1:M+.004,M+(I-k)*.8),tq3:We(lp(z),e==="B"?k:k/2)},{soft:!1}),Object.assign(f,{end:g,hidden:S,from:M,r:z,wide:k});{let{skinIndex:U,skinWeight:H}=p.geometry.attributes,Y=v.bones.map(X=>/^(upperarm|lowerarm|rowerarm|hand)/i.test(X.name)),Q=new Float32Array(U.count);for(let X=0;X<Q.length;X+=1)for(let Z=0;Z<4;Z+=1)Y[U.getComponent(X,Z)]&&(Q[X]+=H.getComponent(X,Z));p.geometry.setAttribute("teamA",new Xe(Q,1))}let E=(l(m,U=>U[2])+c(m,U=>U[2]))/2,L=l(m,U=>Math.abs(U[0])),G=/swat/.test(_.userData.gear),N=U=>l(m.filter(H=>(H[2]-E)*U>0&&Math.abs(H[0])<L*.35),H=>H[1]),R=i?i+.004:c(m,U=>U[1]),D=N(-1),P=N(1);if(Object.assign(f,{tb:D,tf:P,bottom:R,X:L,cz:E}),e==="B"){let U=(D-R)*(i?.88:.56),H=L*.56,Y=(P-R)*(i?.5:.25),Q=Math.min(L*.27,Y*1.1);b(_,"B chest",{tq0:We(0,D-.02-U/2,H,U/2),tq1:We(-L*.4,P-(i?.03:.055)-Y/2,Q,Y/2),tq2:We(E),tq3:We(i?.07:.13)},{keepWhite:G?ip:null})}if(e==="C"){let U=/recon/.test(_.userData.gear),H=48,Y=Z=>(Math.atan2(Z[0],Z[2]-E)/Math.PI/2+1)*H,Q=new Float32Array(H).fill(-9);for(let Z of m){let ne=Math.round(Y(Z))%H;for(let le of[-1,0,1])Q[(ne+le+H)%H]=Math.max(Q[(ne+le+H)%H],Z[1])}let X=Q;for(let Z=0;Z<3;Z+=1)X=X.map((ne,le,ye)=>(ye[(le+H-1)%H]+ye[le]+ye[(le+1)%H])/3);_.geometry.setAttribute("teamA",new it(m.map(Z=>{let ne=Y(Z),le=Math.floor(ne),ye=ne-le;return ti(X[le%H],X[(le+1)%H],ye)-Z[1]}),1)),b(_,U?"C scarf":"C chest",{tq0:We(i?.03:.042,0,L*.7,ti(R,P,.35)),tq2:We(E),tq3:We(Math.PI*2*L*.7/Math.max(3,Math.round(Math.PI*2*L*.7/.17)),i?.03:.042)},{soft:!0})}let B=o(/(helmet|_hat)$/),F=B?[B]:t.meshes.filter(U=>U.userData.slot==="head"&&U.visible);if(F.length){let U=F.map(Se=>[Se,s(Se)]),H=U.flatMap(Se=>Se[1]),Y=c(H,Se=>Se[1]),Q=l(H,Se=>Se[1]),X=0,Z,ne,le;if(B&&!/hat/.test(B.userData.gear)){X=(l(H,O=>O[2])+c(H,O=>O[2]))/2;let Se=H.filter(O=>Math.abs(O[0])<.06&&O[2]>X),ve=H.filter(O=>Math.abs(O[0])<.06&&O[2]<X),Ae=l(H,O=>O[2])-X,K=c(Se,O=>O[1]),ee=c(ve,O=>O[1]);le=l(H,O=>Math.abs(O[0]));let ae=ti(K,Q,/infantry/.test(B.userData.gear)?.68:.62),ce=ti(ee,Q,.26),q=(ae-ce)/(Ae*1.6),se=(Q-Y)*(y?.06:.105);Z=We((ae+ce)/2,se,X),ne=We(q,le),e==="B"&&(Z=We(ti(K,Q,/infantry/.test(B.userData.gear)?.95:.6),ti(ee,Q,.12),X),ne=We(0,le*.3))}else{X=(l(H,ce=>ce[2])+c(H,ce=>ce[2]))/2;let Se=Array.from({length:24},()=>new Float32Array(32));for(let[ce,q]of U){let se=ce.geometry.index?.array??q.map((O,V)=>V);for(let O=0;O<se.length;O+=3){let[V,oe,J]=[q[se[O]],q[se[O+1]],q[se[O+2]]];for(let re=0;re<=4;re+=1)for(let me=0;me<=4-re;me+=1){let pe=[0,1,2].map(he=>(V[he]*re+oe[he]*me+J[he]*(4-re-me))/4),ie=Math.min(23,Math.floor((pe[1]-Y)/(Q-Y)*24)),de=Math.floor((Math.atan2(pe[0]-0,pe[2]-X)/Math.PI/2+1)*32)%32;Se[ie][de]=Math.max(Se[ie][de],Math.hypot(pe[0]-0,pe[2]-X))}}}let ve=Se.map(ce=>{let q=[...ce].filter(se=>se>0);return[q.reduce((se,O)=>se+O,0)/(q.length||1),q.length/32]}),Ae=ep(ve.map(ce=>ce[0])),K=[-9,1],ee=(Q-Y)/24;for(let ce=0;ce<24*.7;ce+=1){let q=ve[Math.min(23,ce+1)],se=Math.abs(ve[ce][0]-q[0])/ee,O=ce>0&&ve[ce-1][0]>ve[ce][0]*1.12?.5:0,V=ve[ce][1]*2-Math.min(se,2)-ce/24*1.2+O+ve[ce][0]/Ae*.4;V>K[0]&&(K=[V,ce])}let ae=B?(Q-Y)*(y?.11:.14):Bo((Q-Y)*.11,.02,.045);le=ve[K[1]][0],Z=We(Math.max(Y+(K[1]+.5)*ee+ae*.8,(B?.userData.brim??-9)+ae*.18),ae,X),ne=We(0,le),f.hat=[Y,Q,K[1],le].map(ce=>+ce.toFixed(3)),e==="B"&&(Z.value.y=Z.value.x-ae,ne.value.y=le*.34)}for(let[Se]of U)b(Se,e==="B"?"B head":"band",{tq0:Z,tq1:ne,tq3:We(e==="B"?.17:Math.PI*2*le/Math.round(Math.PI*2*le/.2),e==="B"?0:Z.value.y)},{soft:!1});let ye=o(/visor$/);ye&&e==="A"&&b(ye,"band",{tq0:Z,tq1:ne,tq3:We(Math.PI*2*le/Math.round(Math.PI*2*le/.2),Z.value.y)},{soft:!1,over:!0})}let $={option:e,side:a,info:f,triangles:0,draws:0,materials:u.length,set(U){let H=tp[e][U];if(!H)throw new Error(`no side ${U}`);$.side=U,d.teamMain.value.set(H.main),d.teamSecond.value.set(H.second),d.teamHow.value=H.how},dispose(){u.forEach(U=>U.dispose())}};return $.set(a),$}function lp(t){let e=Math.PI*2*t;return e/Math.max(2,Math.round(e/.18))}var Go=t=>(t.userData.sun={value:0},t),cp={cloth:[null,null]},Wo=new WeakMap;function hp(t,e,a,i,r){let n=Wo.get(t);if(!n||n.cell!==e){n={cell:e,m:new Map};for(let h of t){let d=(Math.floor(h[0]/e)*512+Math.floor(h[1]/e))*512+Math.floor(h[2]/e);(n.m.get(d)??n.m.set(d,[]).get(d)).push(h)}Wo.set(t,n)}let s=Math.floor(a/e),o=Math.floor(i/e),l=Math.floor(r/e),c=9e9;for(let h=-1;h<=1;h+=1)for(let d=-1;d<=1;d+=1)for(let u=-1;u<=1;u+=1)for(let f of n.m.get(((s+h)*512+o+d)*512+l+u)??[])c=Math.min(c,(a-f[0])**2+(i-f[1])**2+(r-f[2])**2);return c}var qo=new WeakMap,Fn=new Map;function dp(t,e){let a=[],i=[],r=d=>[d.material].flat()[0];t.root.traverse(d=>{d.isSkinnedMesh&&a.push(d)});let n=a.filter(d=>r(d).transparent||r(d).alphaTest>0),s=()=>n.flatMap(d=>{let u=d.geometry.attributes.position;return Array.from({length:u.count},(f,b)=>[u.getX(b),u.getY(b),u.getZ(b)])}),o=null;for(let d of a){if(n.includes(d))continue;let u=r(d),f=qo.get(d.geometry);if(!f){o??=s();let p=d.geometry.clone(),_=p.attributes.position,x=new Float32Array(_.count);p.computeBoundingBox();let m=p.boundingBox.getSize(new W).length()/1.9;for(let y=0;y<_.count;y+=1){let v=hp(o,m*.151,_.getX(y),_.getY(y),_.getZ(y));x[y]=Ia.smoothstep(Math.sqrt(v)/m,.03,.15)}p.setAttribute("furLen",new Xe(x,1)),qo.set(d.geometry,f={g:p,big:m})}let b=new ua({map:u.map??null,color:u.color?.clone(),roughness:.95,envMapIntensity:.75,vertexColors:!!u.vertexColors&&!!f.g.attributes.color});b.onBeforeCompile=p=>{p.uniforms.big={value:f.big},p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float furLen; uniform float big; varying float vL; varying vec3 vB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB = position / big; vL = furLen;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vL; varying vec3 vB; float hh(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }`).replace("#include <color_fragment>",`#include <color_fragment>
{ float r1 = hh(floor(vB * 170.)), tuft = .5 + .5 * sin(vB.x * 41. + sin(vB.y * 33.) * 2.) * sin(vB.z * 37. + vB.y * 29.); diffuseColor.rgb *= mix(1., 1.03 * (.80 + .3 * r1) * (.84 + .24 * tuft), vL); }`)},b.customProgramCacheKey=()=>"coat",d.geometry=f.g,d.material=Go(b),i.push(b)}t.root.position.set(0,0,0),t.root.rotation.set(0,0,0),t.root.updateWorldMatrix(!0,!0);let l=["spine_02","spine_01","spine_03","Spine1","Spine","spine","chest"].map(d=>t.root.getObjectByName(d)).find(Boolean)??t.root;if(!Fn.has(e)){let d=[],u=new W;for(let g of a)if(!/tail|ears/i.test(g.name))for(let S=0;S<g.geometry.attributes.position.count;S+=1){let M=g.geometry.attributes.skinWeight,I=g.geometry.attributes.skinIndex,T=0;for(let z=1;z<4;z+=1)M.getComponent(S,z)>M.getComponent(S,T)&&(T=z);/arm|hand|clav|shoulder|finger|tail|ear/i.test(g.skeleton.bones[I.getComponent(S,T)].name)||(g.getVertexPosition(S,u).applyMatrix4(g.matrixWorld),d.push(u.x-t.root.position.x,u.y-t.root.position.y,u.z-t.root.position.z))}let f=t.height,b=40,p=(g,S)=>{let M=new Float32Array(b).fill(0);for(let I=0;I<d.length;I+=3)if(Math.abs(d[I+1]-g)<S){let T=Math.hypot(d[I],d[I+2]);if(T<f*.6){let z=Math.round((Math.atan2(d[I],d[I+2])/(2*Math.PI)+1)*b)%b;M[z]=Math.max(M[z],T)}}for(let I=0;I<6;I+=1)for(let T=0;T<b;T+=1)M[T]=Math.max(M[T],(M[(T+1)%b]+M[(T+b-1)%b])/2*.995);return M},_=[],x=[.3,.27,.19],m=[.16,.105,.065],y=(g,S)=>{let M=g.attributes.position.count,I=new Float32Array(M*3);for(let T=0;T<M;T+=1)I.set(S,T*3);g.setAttribute("color",new Xe(I,3)),_.push(g.index?g.toNonIndexed():g)},v=(g,S,M,I,T=0,z=0)=>{let j=p(g,S*.7+.02),k=[],C=[],E=[],L=[[0,-1],[.75,-1],[1,-.75],[1,.75],[.75,1],[0,1]];for(let N=0;N<=b;N+=1){let R=N/b*Math.PI*2,D=j[N%b]+.004+z;L.forEach(([P,B],F)=>{k.push(Math.sin(R)*(D+P*M),g+B*S/2+Math.sin(R)*T,Math.cos(R)*(D+P*M)),C.push(R*D/.3,F*.05)})}for(let N=0;N<b;N+=1)for(let R=0;R<5;R+=1){let D=N*6+R,P=D+6;E.push(D,P,D+1,P,P+1,D+1)}let G=new Ut;return G.setAttribute("position",new it(k,3)),G.setAttribute("uv",new it(C,2)),G.setIndex(E),G.computeVertexNormals(),y(G,I),j},A=f*.27,w=v(A,.05,.012,m);v(f*.36,.034,.01,x,.045);for(let[g,S,M]of[[0,.1,.085],[.62,.085,.1],[-.62,.085,.1],[1.75,.09,.12],[-1.75,.09,.12],[2.7,.13,.13]]){let I=w[(Math.round(g/(2*Math.PI)*b)+b)%b]+.03,T=new Hs(S,M,.05,4,4,2),z=T.attributes.position;for(let k=0;k<z.count;k+=1){let C=z.getX(k)/S*2,E=z.getY(k)/M*2,L=1-.16*(C*C*E*E);z.setXYZ(k,z.getX(k)*L,z.getY(k)*L,z.getZ(k)*(1+.35*(1-C*C)*(1-E*E)))}T.computeVertexNormals(),T.rotateY(g).translate(Math.sin(g)*I,A,Math.cos(g)*I),y(T,x);let j=new Hs(S*1.04,M*.4,.062,3,1,1).translate(0,M*.3,.002).rotateY(g).translate(Math.sin(g)*I,A,Math.cos(g)*I);y(j,[.24,.215,.15])}Fn.set(e,Lu(_.map(g=>{for(let S of Object.keys(g.attributes))["position","normal","uv","color"].includes(S)||g.deleteAttribute(S);return g})))}let c=Go(new ua({vertexColors:!0,roughness:.95,normalMap:cp.cloth[1],envMapIntensity:.7,side:Fi})),h=new _i(Fn.get(e),c);return c.customProgramCacheKey=()=>"cloth",h.castShadow=h.receiveShadow=!0,h.updateMatrixWorld(),t.root.add(h),h.updateMatrixWorld(),l.attach(h),i.push(c),d=>{for(let u of i)u.userData.sun.value=d}}var Xo=(t,...e)=>{let a=Math.max(...e);for(let i of t)a=Math.max(a,i);return a},Ko={schiffy:{pelvis:"pelvis",spine1:"spine_01",spine2:"spine_02",spine3:"spine_03",neck:"neck_01",head:"head",handL:"hand_l",handR:"hand_r",footL:"foot_l",footR:"foot_r",tail1:"tail01",tail2:"tail02",tail3:"tail03"},moki:{pelvis:"Hips",spine1:"Spine",head:"Head",handL:"LeftHand",handR:"RightHand",footL:"LeftFoot",footR:"RightFoot",tail1:"Tail1",tail2:"Tail2",tail3:"Tail3",ear1L:"Ear_L",ear1R:"Ear_R"}},up=["pelvis","spine1","spine2","spine3","neck","head","ear1L","ear2L","ear3L","ear1R","ear2R","ear3R","tail1","tail2","tail3","clavL","upperL","lowerL","handL","clavR","upperR","lowerR","handR","thighL","calfL","footL","thighR","calfR","footR"],Bn=[];for(let t of[-1,0,1])for(let e of[-1,0,1])for(let a of[-1,0,1])(t||e||a)&&Bn.push(new W(t,e,a).normalize());var Jo=[];for(let t of[10,20,32])for(let e=0;e<12;e+=1){let a=-Math.cos(t*Math.PI/180),i=Math.sin(t*Math.PI/180);Jo.push(new W(Math.sin(e*Math.PI/6)*i,a,Math.cos(e*Math.PI/6)*i))}var Yo=new Map;function Vn(t,e){let a=t.root,i=m=>m&&a.getObjectByName(m),r=i("Hips")?Ko.moki:Ko.schiffy,n={};for(let[m,y]of Object.entries(r)){let v=i(y);v&&(n[m]=v)}for(let m of["L","R"])if(n[`lower${m}`]=n[`hand${m}`].parent,n[`upper${m}`]=n[`lower${m}`].parent,n[`clav${m}`]=n[`upper${m}`].parent,n[`calf${m}`]=n[`foot${m}`].parent,n[`thigh${m}`]=n[`calf${m}`].parent,!n[`ear1${m}`]){let y=m.toLowerCase(),v=i(`ear_${y}2`);v&&(n[`ear1${m}`]=v.parent,n[`ear2${m}`]=v,n[`ear3${m}`]=i(`ear_${y}3`))}let s={p:a.position.clone(),q:a.quaternion.clone()};a.position.set(0,0,0),a.quaternion.identity(),a.updateWorldMatrix(!0,!0);let o=a.matrixWorld.clone().invert(),l=new Ue,c=new W,h=up.filter(m=>n[m]),d=Object.fromEntries(h.map((m,y)=>[m,y])),u=new Map(h.map(m=>[n[m],d[m]])),f=h.map(m=>{let y=n[m],v=new W,A=new tt,w=new tt;l.multiplyMatrices(o,y.matrixWorld).decompose(v,A,c),l.multiplyMatrices(o,y.parent.matrixWorld).decompose(c,w,new W);let g=y.parent;for(;g&&!u.has(g);)g=g.parent;return{name:m,bone:y,parent:g?u.get(g):-1,rest:v,off:new W,before:w.invert(),after:A,r:new tt,w:new tt,p:new W}});for(let m of f)m.off.copy(m.rest).sub(m.parent>=0?f[m.parent].rest:c.set(0,0,0));let b=1/n.pelvis.parent.getWorldScale(new W).x,p=n.pelvis.position.clone(),_=Yo.get(e);_||Yo.set(e,_=pp(t,f,d,u)),a.position.copy(s.p),a.quaternion.copy(s.q);let x={joints:f,index:d,size:_,bones:n,move:new W,j(m){return f[d[m]]},has:m=>m in d,clear(){for(let m of f)m.r.identity();x.move.set(0,0,0)},solve(m=0){for(let y=m;y<f.length;y+=1){let v=f[y];if(v.parent<0)v.w.copy(v.r),v.p.copy(v.off).add(x.move);else{let A=f[v.parent];v.w.multiplyQuaternions(A.w,v.r),v.p.copy(v.off).applyQuaternion(A.w).add(A.p)}}},write(){for(let m of f)m.bone.quaternion.copy(m.before).multiply(m.r).multiply(m.after);n.pelvis.position.copy(p).add(c.copy(x.move).multiplyScalar(b).applyQuaternion(f[0].before))},lowest(m=!1,y=null){let v=9;for(let[A,w]of _.hull){let g=f[A].name;if(y?!g.startsWith(y)&&!(y==="pelvis"&&g==="spine1"):m&&!/pelvis|spine|head/.test(g))continue;let S=f[A];for(let M of w)c.copy(M).applyQuaternion(S.w),v=Math.min(v,c.y+S.p.y)}return v}};return x.solve(),x}var fp=t=>["L","R"].map(e=>["upper","lower","hand"].map(a=>t.bones[a+e]));function pp(t,e,a,i){let r=new W,n=e.map(()=>[]),s=t.root.matrixWorld.clone().invert();t.root.traverse(v=>{if(!v.isSkinnedMesh||v.name.endsWith(" ink"))return;let{skinIndex:A,skinWeight:w,position:g}=v.geometry.attributes,S=Math.max(1,Math.floor(g.count/9e3)),M=v.skeleton.bones.map(I=>{let T=I;for(;T&&!i.has(T);)T=T.parent;return T?i.get(T):-1});for(let I=0;I<g.count;I+=S){let T=0;for(let j=1;j<4;j+=1)w.getComponent(I,j)>w.getComponent(I,T)&&(T=j);let z=M[A.getComponent(I,T)];z<0||(v.getVertexPosition(I,r).applyMatrix4(v.matrixWorld).applyMatrix4(s),n[z].push(r.clone()))}});let o={torso:[],head:[]};t.root.traverse(v=>{if(!v.isSkinnedMesh||v.name.endsWith(" ink")||/^(tail|ears)/i.test(v.name))return;let{skinIndex:A,skinWeight:w,position:g}=v.geometry.attributes,S=v.geometry.index,M=S?S.count:g.count,I=v.skeleton.bones.map(k=>{let C=k;for(;C&&!i.has(C);)C=C.parent;let E=C?e[i.get(C)].name:"";return/pelvis|spine|neck/.test(E)?"torso":E==="head"?"head":""}),T=new Array(g.count),z=new Array(g.count),j=k=>{if(T[k]===void 0){let C=0;for(let E=1;E<4;E+=1)w.getComponent(k,E)>w.getComponent(k,C)&&(C=E);T[k]=I[A.getComponent(k,C)],T[k]&&(z[k]=v.getVertexPosition(k,new W).applyMatrix4(v.matrixWorld).applyMatrix4(s))}return T[k]};for(let k=0;k<M;k+=3){let[C,E,L]=[0,1,2].map(F=>S?S.getX(k+F):k+F),G=[C,E,L].map(j);if(G.includes(""))continue;let N=G.includes("torso")?"torso":"head",R=z[C],D=z[E],P=z[L],B=Math.min(8,Math.ceil(Math.max(R.distanceTo(D),D.distanceTo(P),P.distanceTo(R))/.018));for(let F=0;F<=B;F+=1)for(let $=0;$<=B-F;$+=1)o[N].push(new W().copy(R).multiplyScalar(1-(F+$)/B).addScaledVector(D,F/B).addScaledVector(P,$/B))}});let l=v=>v in a?n[a[v]].slice():[],c=["pelvis","spine1","spine2","spine3","neck"].flatMap(l),h=l("head"),d=v=>{let A=e[a[v]],w=new W,g=l(v);if(g.length<8){let M=e[A.parent],I=r.copy(A.rest).sub(M.rest).normalize().clone();for(let T of l(M.name))r.copy(T).sub(A.rest).dot(I)>-.03&&g.push(T);if(g.length<8)return{c:I.multiplyScalar(.05),r:.06}}for(let M of g)w.add(M);w.divideScalar(Math.max(1,g.length)).sub(A.rest);let S=0;for(let M of g)S+=r.copy(M).sub(A.rest).distanceTo(w);return{c:w,r:S/Math.max(1,g.length)}},u=[...h].map(v=>v.y).sort((v,A)=>v-A)[Math.floor(h.length*.02)]??.6,f=(v,A=.05)=>{let w=new Float32Array(24);for(let g of c)if(Math.abs(g.y-v)<A){let S=Math.round((Math.atan2(g.x,g.z)/(2*Math.PI)+1)*24)%24;w[S]=Math.max(w[S],Math.hypot(g.x,g.z))}for(let g=0;g<24;g+=1)for(let S=0;S<24;S+=1)w[S]=Math.max(w[S],(w[(S+1)%24]+w[(S+23)%24])/2*.98);return w},b=(v,A)=>{let w=new Map;for(let S of v){let M=Math.round((S.y-A.y)/.02),I=Math.round((Math.atan2(S.x-A.x,S.z-A.z)/(2*Math.PI)+1)*24)%24,T=Math.hypot(S.x-A.x,S.z-A.z),z=w.get(M);z||w.set(M,z=new Float32Array(24)),z[I]=Math.max(z[I],T)}let g=new Map;for(let[S,M]of w){let I=M.slice();for(let T=0;T<24;T+=1)M[T]||(I[T]=Math.min(M[(T+1)%24],M[(T+23)%24]));g.set(S,I)}return g},p=[],_=[];t.root.traverse(v=>{if(!v.isMesh||v.isSkinnedMesh||v.name==="contact blob")return;let A=v;for(;A&&!i.has(A);)A=A.parent;let w=A&&/head|ear/.test(e[i.get(A)].name)?_:p,g=v.geometry.attributes.position;for(let S=0;S<g.count;S+=1)w.push(new W().fromBufferAttribute(g,S).applyMatrix4(v.matrixWorld).applyMatrix4(s))});let x=e[a.spine3??a.spine1],m=[];e.forEach((v,A)=>{/ear|tail|clav/.test(v.name)||!n[A].length||m.push([A,(v.name==="pelvis"?Bn.concat(Jo):Bn).map(w=>{let g=null,S=-9;for(let M of n[A]){let I=r.copy(M).sub(v.rest).dot(w);I>S&&(S=I,g=M)}return g.clone().sub(v.rest)})])});let y=(v,A)=>e[a[v]].rest.distanceTo(e[a[A]].rest);return{middleY:x.rest.y,middleZ:x.rest.z,torsoLine:b(o.torso,x.rest),wornLine:b(p,x.rest),headLine:b(o.head.concat(_),e[a.head].rest),headLow:u,round:f,hull:m,palmL:d("handL"),palmR:d("handR"),arm:[y("upperL","lowerL"),y("lowerL","handL")],armR:[y("upperR","lowerR"),y("lowerR","handR")],leg:[y("thighL","calfL"),y("calfL","footL")],shoulder:e[a.upperL].rest.clone(),shoulderR:e[a.upperR].rest.clone(),hip:e[a.thighL].rest.clone(),foot:e[a.footL].rest.clone(),clav:y("clavL","upperL"),headTop:Xo(h.map(v=>v.y)),headWide:Xo(h.map(v=>v.x))}}var Gn=new WeakMap,Di=()=>new W;function mp(t,e,[a,i]){let r=`${a} ${i}`,n=new Set;t.root.traverse(s=>{if(!s.isSkinnedMesh)return;let o=s.skeleton,l=p=>{let _=o.bones.indexOf(p);return _<0?null:Di().setFromMatrixPosition(o.boneInverses[_].clone().invert())},c=o.userDataOld??null,h=c??o.boneInverses,d=p=>{let _=o.bones.indexOf(p);return _<0?null:Di().setFromMatrixPosition(h[_].clone().invert())},u=e.map(([p,_,x])=>{let m=d(p),y=d(_),v=d(x);if(!m||!y||!v)return null;let A=y.clone().sub(m),w=v.clone().sub(y),g=A.length(),S=w.length();return{u:p,l:_,h:x,S:m,E:y,l1:g,l2:S,d1:A.normalize(),d2:w.normalize(),toE:A.clone().multiplyScalar(g*(a-1)),toW:A.clone().multiplyScalar(g*(a-1)).addScaledVector(w,S*(i-1))}}).filter(Boolean),f=o.bones.map(p=>{for(let _ of u){let x=p;for(;x;){if(x===_.h)return[_,3];if(x===_.l)return[_,2];if(x===_.u)return[_,1];x=x.parent}}return null}),b=Gn.get(s.geometry);if(b?.k!==r){let p=s.geometry.clone(),_=p.attributes.position.clone(),x=p.attributes.skinIndex,m=p.attributes.skinWeight,y=Di(),v=Di(),A=Di(),w=s.bindMatrix,g=w.clone().invert();for(let S=0;S<_.count;S+=1){v.fromBufferAttribute(_,S).applyMatrix4(w),A.set(0,0,0);for(let M=0;M<4;M+=1){let I=m.getComponent(S,M),T=f[x.getComponent(S,M)];if(!I||!T)continue;let[z,j]=T;j===1?A.addScaledVector(z.d1,I*(a-1)*Math.max(0,Math.min(z.l1,y.copy(v).sub(z.S).dot(z.d1)))):j===2?A.addScaledVector(z.toE,I).addScaledVector(z.d2,I*(i-1)*Math.max(0,Math.min(z.l2,y.copy(v).sub(z.E).dot(z.d2)))):A.addScaledVector(z.toW,I)}A.lengthSq()&&(v.add(A).applyMatrix4(g),_.setXYZ(S,v.x,v.y,v.z))}p.setAttribute("position",_),p.computeBoundingSphere(),b={k:r,g:p},Gn.set(s.geometry,b),Gn.set(p,b)}s.geometry=b.g,n.has(o)||(n.add(o),o.userDataOld=h,o.boneInverses=o.bones.map((p,_)=>{let x=f[_],m=h[_].clone();if(!x||x[1]===1)return m;let y=x[1]===2?x[0].toE:x[0].toW,v=m.invert();return v.elements[12]+=y.x,v.elements[13]+=y.y,v.elements[14]+=y.z,v.invert()}))});for(let[,s,o]of e)s.position.multiplyScalar(a),o.position.multiplyScalar(i);t.root.updateWorldMatrix(!0,!0)}var yt=(...t)=>new W(...t),Li=Math.PI*2,ot=18,ut=36,Oi=.01,Er=.006,{clamp:Zo}=Ia,bp={1292:1.05,1475:1,1624:1.2,1872:1.3,2197:1.5,2372:1.5,2685:1.5};function Wn(t,e,a,i,r,n){n[0]=9,n[1]=-1,n[2]=-1;for(let s of e){let o=s*9,l=t[o],c=t[o+1],h=t[o+2],d=t[o+3],u=t[o+4],f=t[o+5],b=t[o+6],p=t[o+7],_=t[o+8],x=i.y*_-i.z*p,m=i.z*b-i.x*_,y=i.x*p-i.y*b,v=d*x+u*m+f*y;if(Math.abs(v)<1e-14)continue;let A=a.x-l,w=a.y-c,g=a.z-h,S=(A*x+w*m+g*y)/v;if(S<-1e-4||S>1.0001)continue;let M=w*f-g*u,I=g*d-A*f,T=A*u-w*d,z=(i.x*M+i.y*I+i.z*T)/v;if(z<-1e-4||S+z>1.0001)continue;let j=(b*M+p*I+_*T)/v;j<1e-5||j>r||(j<n[0]&&(n[0]=j),j>n[1]&&(n[1]=j,n[2]=s,n[3]=S,n[4]=z))}return n}function gp(t,e,a=null){let i=t.scale,r=t.meshes.filter(C=>C.visible&&!C.userData.gear&&!C.userData.face),n=[],s=[],o=[],l=[],c=[],h=1/0;for(let C of r)if(C.userData.slot==="body"){let E=C.geometry.attributes.position;for(let L=0;L<E.count;L+=1)h=Math.min(h,E.getY(L))}let d=[];for(let C of r){let E=C.geometry,L=E.index?E.index.count:E.attributes.position.count;for(let G=0;G<L;G+=3)d.push([C,[0,1,2].map(N=>E.index?E.index.getX(G+N):G+N)])}let u=new Float32Array(d.length*9),f=yt(),b=yt();d.forEach(([C,E],L)=>{let G=C.geometry.attributes.position;f.fromBufferAttribute(G,E[0]).multiplyScalar(i).toArray(u,L*9);for(let N of[1,2])b.fromBufferAttribute(G,E[N]).multiplyScalar(i).sub(f).toArray(u,L*9+N*3)});for(let[C,E]of e.entries()){let L=(ve,Ae)=>{for(;ve;){if(ve===Ae)return!0;ve=ve.parent}return!1},G=new Map(r.map(ve=>[ve,ve.skeleton.bones.map(Ae=>L(Ae,E[0]))])),N=([ve,Ae])=>{let{skinIndex:K,skinWeight:ee}=ve.geometry.attributes,ae=G.get(ve),ce=0,q=0;for(let se of Ae)for(let O=0;O<4;O+=1){let V=ee.getComponent(se,O);q+=V,ae[K.getComponent(se,O)]&&(ce+=V)}return ce/(q||1)},R=[],D=[];d.forEach((ve,Ae)=>(N(ve)>.5?R:D).push(Ae));let P=r.find(ve=>E.every(Ae=>ve.skeleton.bones.includes(Ae))),B=ve=>yt().setFromMatrixPosition(P.skeleton.boneInverses[P.skeleton.bones.indexOf(ve)].clone().invert()).multiplyScalar(i),F=B(E[0]),$=B(E[1]),U=B(E[2]),H=U.clone().sub(F).normalize(),Y=U.distanceTo(F),Q=yt(0,1,0).addScaledVector(H,-H.y).normalize(),X=yt().crossVectors(H,Q),Z=Array.from({length:ut},(ve,Ae)=>yt().addScaledVector(Q,Math.cos(Ae/ut*Li)).addScaledVector(X,Math.sin(Ae/ut*Li))),ne=[],le=yt(),ye=[9,-1,-1,0,0],Se=$.distanceTo(F)*(a?a+.3:1.1);for(let ve=0;ve<=Se;ve+=Oi){let Ae=R.filter(q=>{let se=9,O=-9;for(let V of[0,3,6]){let oe=(u[q*9]+(V&&u[q*9+V]))*H.x+(u[q*9+1]+(V&&u[q*9+V+1]))*H.y+(u[q*9+2]+(V&&u[q*9+V+2]))*H.z-F.dot(H);se=Math.min(se,oe),O=Math.max(O,oe)}return se<=ve&&O>=ve}),K=F.clone().addScaledVector(H,ve),ee,ae;for(let q=0;q<3&&(ee=Z.map(se=>Wn(u,Ae,K,se,.3,ye)[1]),ae=ee.filter(se=>se>0).length,!(ae<ut*.6));q+=1)if(q<2){let se=0,O=0;ee.forEach((V,oe)=>{let J=ee[(oe+ut/2)%ut];V>0&&J>0&&(se+=Math.cos(oe/ut*Li)*V,O+=Math.sin(oe/ut*Li)*V)}),K.addScaledVector(Q,se/ut).addScaledVector(X,O/ut)}let ce=ee.filter(q=>q>0).sort((q,se)=>q-se);ne.push({t:ve,mid:K,r:ee,near:Ae,hit:ae/ut,lo:ce[0]??0,med:ce[ce.length>>1]??0,hi:ce[ce.length-1]??0})}for(let ve of ne){let Ae=0;Z.forEach((K,ee)=>{ve.r[ee]<0||(le.copy(ve.mid).addScaledVector(K,ve.r[ee]+.004),Wn(u,D,le,K,.6,ye)[1]<0&&(Ae+=1))}),ve.free=Ae/ut}n.push({S:F,E:$,axis:H,U:Q,X,dir:Z,rows:ne,arm:R,home:P,elbow:$.distanceTo(F)})}let p=Math.min(...n.map(C=>C.elbow)),_=Zo(p*.38,.06,.09),x=Math.round(_/Oi),m=Math.min(...n.map(C=>C.rows.length)),y=[1/0,0];for(let C=0;C+x<m;C+=1){let E=0;for(let L of n){let G=L.rows.slice(C,C+x+1),N=G.map(D=>D.med),R=Math.max(...N);G.some(D=>D.hit<1)&&(E+=9),E+=1.6*(1-G.reduce((D,P)=>D+P.free,0)/G.length)+2.2*(R-Math.min(...N))/R+1.2*(Math.max(...G.map(D=>D.hi))/R-1)}E+=.7*Math.abs((C+x/2)*Oi/p-.6),E<y[0]&&(y=[E,C])}a&&(y[1]=Zo(Math.round((a*p-_/2)/Oi),0,m-x-1));let v=y[1],A=n[0].home,w=A.skeleton.bones.map(C=>C.uuid),g=[],S=(C,E)=>{let L=C.skeleton.bones[E],G=w.indexOf(L.uuid);if(G>=0)return G;let N=L.parent;for(;N;){let R=w.indexOf(N.uuid);if(R>=0)return R;N=N.parent}return 0};for(let[C,E]of n.entries()){let L=E.rows.slice(v,v+x+1),G=(Z,ne)=>{let le=Array.from({length:ot},(ye,Se)=>{let ve=0;for(let Ae of L.slice(Math.floor(Z*x),Math.ceil(ne*x)+1))for(let K of[-1,0,1])ve=Math.max(ve,Ae.r[(Se*2+K+ut)%ut]);return ve});for(let ye=0;ye<3;ye+=1)le=le.map((Se,ve)=>Math.max(Se,(le[(ve+1)%ot]+le[(ve+ot-1)%ot])/2));return le},N=G(0,.6),R=G(.4,1),D=s.length/3,P=yt(),B=E.dir.filter((Z,ne)=>ne%2===0),F=[9,-1,-1,0,0],$=Z=>Array.from({length:ot},(ne,le)=>Z.r[le*2]-.004);for(let[Z,ne,le]of[[0,$(L[0]),0],[.07,N,Er],[.5,N.map((ye,Se)=>(ye+R[Se])/2),Er+.001],[.93,R,Er],[1,$(L[x]),0]]){let ye=L[Math.round(Z*x)],Se=yt().lerpVectors(L[0].mid,L[x].mid,Z);B.forEach((ve,Ae)=>{P.copy(Se).addScaledVector(ve,ne[Ae]+le).multiplyScalar(1/i),s.push(P.x,P.y,P.z),Wn(u,ye.near,ye.mid,ve,.3,F);let K=new Map,[ee,ae]=d[F[2]>=0?F[2]:ye.near[0]],{skinIndex:ce,skinWeight:q}=ee.geometry.attributes;[1-F[3]-F[4],F[3],F[4]].forEach((V,oe)=>{for(let J=0;J<4;J+=1){let re=q.getComponent(ae[oe],J)*Math.max(0,V);if(re){let me=S(ee,ce.getComponent(ae[oe],J));K.set(me,(K.get(me)??0)+re)}}});let se=[...K].sort((V,oe)=>oe[1]-V[1]).slice(0,4),O=se.reduce((V,oe)=>V+oe[1],0)||1;for(let V=0;V<4;V+=1)o.push(se[V]?.[0]??0),l.push((se[V]?.[1]??0)/O)})}for(let Z=0;Z<4;Z+=1)for(let ne=0;ne<ot;ne+=1){let le=D+Z*ot+ne,ye=D+Z*ot+(ne+1)%ot;c.push(le,ye,le+ot,ye,ye+ot,le+ot)}let U=D+2*ot,H=yt().fromArray(s,U*3),Y=yt().fromArray(s,(U+1)*3),Q=yt().fromArray(s,(U+ot)*3);if(Y.sub(H).cross(Q.sub(H)).dot(B[0])<0)for(let Z=c.length-4*ot*6;Z<c.length;Z+=3)[c[Z],c[Z+1]]=[c[Z+1],c[Z]];let X=[L[0].mid.x,L[x].mid.x].map(Math.abs);g.push({side:C,from:Math.min(...X),to:Math.max(...X),y:L[x>>1].mid.y-h*i,z:L[x>>1].mid.z,r:L[x>>1].med+Er,free:+(L.reduce((Z,ne)=>Z+ne.free,0)/L.length).toFixed(2)})}let M=new Ut;M.setAttribute("position",new it(s,3)),M.setAttribute("skinIndex",new hn(o,4)),M.setAttribute("skinWeight",new it(l,4)),M.setIndex(c),M.computeVertexNormals(),M.computeBoundingBox();let I=new dr(M,ma({material:new ua({roughness:.9})},"uniform band",{color:"#4a4a44"})),T=C=>g.reduce((E,L)=>E+C(L),0)/g.length,z=Math.max(...g.map(C=>C.r)),j=Li*z,k=g[0].to-g[0].from;return I.name="Gear bands",I.frustumCulled=!1,I.castShadow=I.receiveShadow=!0,A.parent.add(I),I.bindMode=oi,I.bind(A.skeleton,new Ue),I.bindMatrixInverse.identity(),t.meshes.push(I),I.userData={slot:"gear",gear:"bands",team:{where:"A arm",opt:{soft:!1,edge:".013"},U:{teamRest:[i,h],tq0:[Math.min(...g.map(C=>C.from))-.002,Math.max(...g.map(C=>C.to))+.002,T(C=>C.y),T(C=>C.z)],tq1:[z,0,0,0],tq2:[0,0,0,0],tq3:[j/Math.max(2,Math.round(j/.18)),k/2+.002,0,0]}}},{arms:g,wide:k,elbow:p,at:+((v+x/2)*Oi/p).toFixed(2)}}var vp={long:.58,one:1,melee:.7,throw:1},xp=t=>t<-.06?-.06+(t+.06)*.15:t,gt=(t=0,e=0,a=0)=>new W(t,e,a),qn=()=>new tt,yp=Math.PI/180,$p=Math.PI*2,em=gt(1,0,0),_p=gt(0,1,0),tm=gt(0,-1,0),am=new gi,im=qn(),rm=qn(),nm=qn(),sm=gt(),om=gt(),lm=gt(),cm=gt(),hm=gt(),dm=gt(),um=gt(),Qo=(t,e=0,a=1)=>Math.max(e,Math.min(a,t)),Mp=.12,wp={long:-14,one:0,melee:-18};function Sp(t){let e=t.size,a=t.has("ear1R")&&e.headLow<e.shoulder.y,i=Math.min(e.shoulder.y-.035,a?9:e.headLow-.085),r=t.j(t.has("spine3")?"spine3":"spine1").rest.z,n=e.round(i,.06),s=Math.max(n[0],n[23],n[22])-r;return{y:i,front:s,x:-.26*e.shoulder.x,reachL:e.arm[0]+e.arm[1]+e.palmL.c.length()}}function $o(t){let e=t.size,a=Sp(t),i=e.palmL.c.length(),r=vp.long,n=a.y-e.middleY,s=0,o=0;for(let d=Math.round((n-.04)/.02);d<=Math.round((n+.04)/.02);d+=1)for(let u of[0,23])s=Math.max(s,(e.torsoLine.get(d)?.[u]??0)+Ap,e.wornLine.get(d)?.[u]??0);let l=e.middleZ+s-xp(-.35)*r;for(let[d,u,f]of[[1,a.x+.02,l+Mp*r],[-1,a.x,l-.03*r]]){let b=gt(e.shoulder.x*d,e.shoulder.y,0).applyAxisAngle(_p,wp.long*yp).add(gt(0,0,e.shoulder.z));o=Math.max(o,gt(u,a.y,f).distanceTo(b))}o=o-.03-(e.clav<.2?Math.min(.03,e.clav*.4):-.02);let c=Qo(o-i,e.arm[0]+e.arm[1],.95),h=Qo(c*.5,e.arm[0],c-e.arm[1]);return[h/e.arm[0],(c-h)/e.arm[1]]}var Ap=.04,el=(function(){var t="b9H79Tebbbe:6eO9Geueu9Geub9Gbb9Gsuuuuuuuuuuuu99uueu9Gvuuuuub9Gruuuuuuub9Gouuuuuue999Gvuuuuueu9Gzuuuuuuuuuuu99uuuub9Gquuuuuuu99uueu9GPuuuuuuuuuuu99uueu9Gquuuuuuuu99ueu9Gruuuuuu99eu9Gwuuuuuu99ueu9Giuuue999Gluuuueu9Gluuuub9GiuuueuiLQdilvorlwDiqkxmPszbHHbelve9Weiiviebeoweuecj:Gdkr:Bdxo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bbz9TW79O9V9Wt9F79P9T9W29P9M95bw8E9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9OcttV9P9I91tW7bD8A9TW79O9V9Wt9F79P9T9W29P9M959x9Pt9O9v9W9K9HtWbqQ9TW79O9V9Wt9F79P9T9W29P9M959t29V9W9W95bkX9TW79O9V9Wt9F79P9T9W29P9M959qV919UWbxQ9TW79O9V9Wt9F79P9T9W29P9M959q9V9P9Ut7bmX9TW79O9V9Wt9F79P9T9W29P9M959t9J9H2WbPa9TW79O9V9Wt9F9V9Wt9P9T9P96W9wWVtW94SWt9J9O9sW9T9H9Wbs59TW79O9V9Wt9F9NW9UWV9HtW9q9V79Pt9P9V9U9sW9T9H9Wbzl79IV9RbHDwebcekdCXq;y;WeQdbk;r:herYue99iuY99Xue9:D998Jjjjjbcj;sb9Rgs8Kjjjjbcbhzasc:Cefcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkdnamcdGTmbalcrfci4cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egecdtfaHBdbasaecefBd;8ecbhlcbhednadTmbabheadhOinaHaeydbci4fcb86bbaeclfheaOcufgOmbkcbhlabheadhOinaHaeydbgAci4fgCaCRbbgCceaAcrGgAtV86bbaCcu7aA4ceGalfhlaeclfheaOcufgOmbkcualcdtalcFFFFi0Ehekaecbyd1:H:cjbHjjjjbbhzasc:Cefasyd;8egecdtfazBdbasaecefBd;8ealcd4alfhOcehHinaHgecethHaeaO6mbkcbhXcuaecdtgOaecFFFFi0Ecbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8eaHcFeaOz:tjjjbhQdnadTmbaecufhLcbhKindndnaQabaKcdtfgYydbgAc:v;t;h;Ev2aLGgOcdtfgCydbgHcuSmbceheinazaHcdtfydbaASmdaOaefhHaecefheaQaHaLGgOcdtfgCydbgHcu9hmbkkazaXcdtfaABdbaCaXBdbaXhHaXcefhXkaYaHBdbaKcefgKad9hmbkkaQcbyd:m:H:cjbH:bjjjbbasasyd;8ecufBd;8ekcbh8AcualcefgecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbhLasc:Cefasyd;8egecdtfaLBdbasaLBdNeasaecefBd;8ecuadcitadcFFFFe0Ecbyd1:H:cjbHjjjjbbhEasc:Cefasyd;8egecdtfaEBdbasaEBd:yeasaecefBd;8eascNefabadalcbz:cjjjbcualcdtgealcFFFFi0Eg3cbyd1:H:cjbHjjjjbbhOasc:Cefasyd;8egHcdtfaOBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhQasc:Cefasyd;8egHcdtfaQBdbasaHcefBd;8eaOaQaialavazasc:Cefz:djjjbalcbyd1:H:cjbHjjjjbbhYasc:Cefasyd;8egHcdtfaYBdbasaHcefBd;8ea3cbyd1:H:cjbHjjjjbbhHasc:Cefasyd;8egAcdtfaHBdbasaAcefBd;8ea3cbyd1:H:cjbHjjjjbbhAasc:Cefasyd;8egCcdtfaABdbasaCcefBd;8eaHcFeaez:tjjjbh5aAcFeaez:tjjjbh8EdnalTmbindnaLa8AgAcefg8AcdtfydbgCaLaAcdtgefydbgHSmbaCaH9Rh8FaEaHcitfhaa8Eaefhha5aefhKcbhCindndnaaaCcitfydbgXaA9hmbaKaABdbahaABdbxekdnaLaXcdtggfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheinaeydbaASmdaecwfheaHcufgHmbkka8EagfgeaAaXaeydbcuSEBdbaKaXaAaKydbcuSEBdbkaCcefgCa8F9hmbkka8Aal9hmbkaOhHaQhAa5hXa8EhCcbheindndnaeaHydbgK9hmbdnaeaAydbgK9hmbaXydbhKdnaCydbg8Fcu9hmbaKcu9hmbaYaefcb86bbxikdna8FcuSmbaKcuSmbaea8FSmbaOa8FcdtfydbaOaKcdtfydb9hmbaYaefcd86bbxikaYaefhadnaea8FSmbaeaKSmbaace86bbxikaacl86bbxdkdnaeaQaKcdtg8Ffydb9hmbdnaCydbgacuSmbaeaaSmbaXydbggcuSmbaeagSmba8Ea8FfydbghcuSmbahaKSmba5a8Ffydbg8FcuSmba8FaKSmbdnaOaacdtfydbgKaOa8Fcdtfydb9hmbaKaOagcdtfydbg8FSmba8FaOahcdtfydb9hmbaYaefcd86bbxlkaYaefcl86bbxikaYaefcl86bbxdkaYaefcl86bbxekaYaefaYaKfRbb86bbkaHclfhHaAclfhAaXclfhXaCclfhCalaecefge9hmbkdnamcaGTmbcbh8JindndnaYa8Jfg8KRbbg8Lc9:fPibebekdndndnaOa8Jcdtfydbgea8J9hmbdnaqmbcbh8FxdkdnazTmbcbh8Fa8JheinaqazaecdtgefydbfRbbce4a8FVceGh8FaQaefydbgea8J9hmbxikkcbh8Fa8JheinaqaefRbbce4a8FVceGh8FaQaecdtfydbgea8J9hmbxdkkaYaefRbbhexeka8JheindnaLaecdtg8AfgeclfydbgHaeydbgeSmbaHae9RhgaEaecitfhhaOa8AfhacbhKinahaKcitfydbgXhednindnaLaecdtgCfgeclfydbgHaeydbgeSmbaHae9RhHaEaecitfheaaydbhAdninaOaeydbcdtfydbaASmeaecwfheaHcufgHTmdxbkkcbhexdkaQaCfydbgeaX9hmbkceheka8FaeVh8FaKcefgKag9hmbkkaQa8Afydbgea8J9hmbka8Lcia8FceGEheka8Kae86bbka8Jcefg8Jal9hmbkkdnaqTmbdndnazTmbazheaOhHalhAindnaqaeydbfRbbceGTmbaYaHydbfcl86bbkaeclfheaHclfhHaAcufgAmbxdkkaqheaOhHalhAindnaeRbbceGTmbaYaHydbfcl86bbkaecefheaHclfhHaAcufgAmbkkaOhealhAaYhHindnaYaeydbfRbbcl9hmbaHcl86bbkaeclfheaHcefhHaAcufgAmbkkamceGTmbaYhealhHindnaeRbbce9hmbaecl86bbkaecefheaHcufgHmbkkcbh8Mcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh8Nasc:Cefasyd;8egecdtfa8NBdbasaecefBd;8eascbBd:qeas9cb83i1ea8Naialavazasc1efz:ejjjbhydndnaDmbcbh8PcbhCxekcbhCawhecbhHindnaeIdbJbbbb9ETmbasaCcdtfaHBdbaCcefhCkaeclfheaDaHcefgH9hmbkcuaCal2gecdtaecFFFFi0Ecbyd1:H:cjbHjjjjbbh8Pasc:Cefasyd;8egecdtfa8PBdbasaecefBd;8ealTmbdnaCmbcbhCxekarcd4hgdnazTmbaCcdthhcbh8Fa8Phainaoaza8Fcdtfydbag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbxdkkaCcdthhcbh8Fa8Phainaoa8Fag2cdtfhKasheaahHaChAinaHaKaeydbcdtgXfIdbawaXfIdbNUdbaeclfheaHclfhHaAcufgAmbkaaahfhaa8Fcefg8Fal9hmbkkcualc8S2gHalc;D;O;f8U0EgXcbyd1:H:cjbHjjjjbbheasc:Cefasyd;8egAcdtfaeBdbasaAcefBd;8eaecbaHz:tjjjbhIcbh8RcbhgdnaCTmbcbh8MaXcbyd1:H:cjbHjjjjbbhgasc:Cefasyd;8egecdtfagBdbasaecefBd;8eagcbaHz:tjjjb8AcuaCal2gecltgHaecFFFFb0Ecbyd1:H:cjbHjjjjbbh8Rasc:Cefasyd;8egecdtfa8RBdbasaecefBd;8ea8RcbaHz:tjjjb8AamcjjjjdGTmbcualcltgealcFFFFb0Ecbyd1:H:cjbHjjjjbbh8Masc:Cefasyd;8egHcdtfa8MBdbasaHcefBd;8ea8Mcbaez:tjjjb8AkdnadTmbcbhKabhHina8NaHclfydbg8Fcx2fgeIdba8NaHydbgacx2fgAIdbg8S:tgRa8NaHcwfydbghcx2fgXIdlaAIdlg8U:tg8VNaeIdla8U:tg8WaXIdba8S:tg8XN:tg8Ya8YNa8WaXIdwaAIdwg8Z:tg80NaeIdwa8Z:tg8Wa8VN:tg81a81Na8Wa8XNaRa80N:tg80a80NMMg8V:rhBa8Yh8Xa80h8Wa81hRdna8VJbbbb9EgATmba8YaB:vh8Xa80aB:vh8Wa81aB:vhRkaIaOaacdtfydbgXc8S2fgeaRaB:rg8VaRNNg83aeIdbMUdbaea8Wa8Va8WNgUNg85aeIdlMUdlaea8Xa8Va8XNg86Ng87aeIdwMUdwaeaRaUNgUaeIdxMUdxaea86aRNg88aeIdzMUdzaea8Wa86Ng89aeIdCMUdCaeaRa8Va8Xa8ZNaRa8SNa8Ua8WNMM:mg8:Ng86NgRaeIdKMUdKaea8Wa86Ng8WaeId3MUd3aea8Xa86Ng8XaeIdaMUdaaea86a8:Ng86aeId8KMUd8Kaea8VaeIdyMUdyaIaOa8Fcdtfydbg8Fc8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdyaIaOahcdtfydbgac8S2fgea83aeIdbMUdbaea85aeIdlMUdlaea87aeIdwMUdwaeaUaeIdxMUdxaea88aeIdzMUdzaea89aeIdCMUdCaeaRaeIdKMUdKaea8WaeId3MUd3aea8XaeIdaMUdaaea86aeId8KMUd8Kaea8VaeIdyMUdydna8MTmbdnaATmba8YaB:vh8Ya80aB:vh80a81aB:vh81ka8MaXcltfgeaBJbbbZNgRa80Ng8VaeIdlMUdlaeaRa8YNg8WaeIdwMUdwaeaRa81Ng8XaeIdbMUdbaeaRa8S:ma81Na8Ua80N:ta8Za8YN:tNgRaeIdxMUdxa8Ma8Fcltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxa8Maacltfgea8VaeIdlMUdlaea8WaeIdwMUdwaea8XaeIdbMUdbaeaRaeIdxMUdxkaHcxfhHaKcifgKad6mbkkdnalTmbJq;x8J88J;n;m;m89J:v:;;w8ZamczGEamc;abGEh80cbhHaOhXazhKaIhea8NhAindnaHaXydb9hmbaHh8FdnazTmbaKydbh8Fka80hRdnaqTmbJbbjZa80aqa8FfRbbclGEhRkaecxfg8Fa8FIdbJbbbbMUdbaeczfg8Fa8FIdbJbbbbMUdbaecCfg8Fa8FIdbJbbbbMUdbaeaRaecyfg8FIdbg8YNgRaeIdbMUdbaeclfgaaRaaIdbMUdbaecwfgaaRaaIdbMUdbaecKfgaaaIdbaAIdbg8WaRN:tUdbaAcwfIdbh8Vaec3fgaaaIdbaRaAclfIdbg8XN:tUdbaecafgaaaIdbaRa8VN:tUdbaec8KfgaIdbh81a8Fa8YaRMUdbaaa81aRa8Va8VNa8Wa8WNa8Xa8XNMMNMUdbkaXclfhXaKclfhKaec8SfheaAcxfhAalaHcefgH9hmbkkdnadTmbcbh8Aabhainaba8Acdtfh8FcbhHinaYa8FaHc:G:G:cjbfydbcdtfydbgAfRbbhedndnaYaaaHfydbgXfRbbgKc99fcFeGcpe0mbaec99fcFeGc;:e6mekdnaKcufcFeGce0mba5aXcdtfydbaA9hmekdnaecufcFeGce0mba8EaAcdtfydbaX9hmekJbbacJbbacJbbbZaecFeGceSEaKcFeGceSEhUdna8Na8FaHc:K:G:cjbfydbcdtfydbcx2fgeIdwa8NaXcx2fgKIdwg86:tg8Sa8NaAcx2fghIdwa86:tg8Xa8XNahIdbaKIdbg8U:tg80a80NahIdlaKIdlg8Z:tg8Va8VNMMg81Na8Xa8Sa8XNaeIdba8U:tg83a80Na8VaeIdla8Z:tg85NMMg8WN:tg8Ya8YNa83a81Na80a8WN:tgRaRNa85a81Na8Va8WN:tg8Wa8WNMMgBJbbbb9ETmba8YaB:rgB:vh8Ya8WaB:vh8WaRaB:vhRkaUa81:rNgBa8Ya86NaRa8UNa8Za8WNMM:mg81Ng87a81Nh88a80a85Na8Va83N:tg81a81Na8Va8SNa8Xa85N:tg8Va8VNa8Xa83Na80a8SN:tg8Xa8XNMMg83:rh80a8Ya87Nh85a8Wa87Nh89aRa87Nh87a8WaBa8YNg8SNh8:a8SaRNhZaRaBa8WNgnNhca8Ya8SNh8Ya8WanNh8WaRaBaRNNh8Sdna83Jbbbb9ETmba81a80:vh81a8Xa80:vh8Xa8Va80:vh8VkaIaOaXcdtfydbc8S2fgeaeIdba8Sa8VaUa80:rNgRa8VNNMg80MUdbaea8Wa8XaRa8XNg8SNMg83aeIdlMUdlaea8Ya81aRa81Ng8WNMg8YaeIdwMUdwaeaca8Va8SNMg8SaeIdxMUdxaeaZa8Wa8VNMgUaeIdzMUdzaea8:a8Xa8WNMg8WaeIdCMUdCaea87a8VaRa81a86Na8Va8UNa8Za8XNMMg86:mNgRNMg8VaeIdKMUdKaea89a8XaRNMg8XaeId3MUd3aea85a81aRNMg81aeIdaMUdaaea88a86aRN:tgRaeId8KMUd8KaeaBaeIdyMUdyaIaOaAcdtfydbc8S2fgea80aeIdbMUdbaea83aeIdlMUdlaea8YaeIdwMUdwaea8SaeIdxMUdxaeaUaeIdzMUdzaea8WaeIdCMUdCaea8VaeIdKMUdKaea8XaeId3MUd3aea81aeIdaMUdaaeaRaeId8KMUd8KaeaBaeIdyMUdykaHclfgHcx9hmbkaacxfhaa8Acifg8Aad6mbkaCTmbcbhainJbbbbh80a8Nabaacdtfgeclfydbg8Fcx2fgHIdwa8Naeydbghcx2fgAIdwg8Z:tg8Va8VNaHIdbaAIdbg83:tg8Wa8WNaHIdlaAIdlg85:tg8Xa8XNMMg8Sa8Naecwfydbg8Acx2fgeIdwa8Z:tg8YNa8Va8YNa8WaeIdba83:tg81Na8XaeIdla85:tgBNMMgRa8VN:tJbbbbJbbjZa8Sa8Ya8YNa81a81NaBaBNMMg8UNaRaRN:tg86:va86Jbbbb9BEg86Nh88a8Ua8VNaRa8YN:ta86Nh89a8SaBNaRa8XN:ta86Nh8:a8Ua8XNaRaBN:ta86NhZa8Sa81NaRa8WN:ta86Nhna8Ua8WNaRa81N:ta86Nhca8WaBNa8Xa81N:tgRaRNa8Xa8YNa8VaBN:tgRaRNa8Va81Na8Wa8YN:tgRaRNMM:rJbbbZNhRa8PahaC2g8JcdtfhHa8Pa8AaC2gDcdtfhAa8Pa8FaC2g8KcdtfhXa8Z:mh9ca85:mhJa83:mh9eascjdfheaChKJbbbbhBJbbbbh86Jbbbbh8SJbbbbh8UJbbbbh8ZJbbbbh83Jbbbbh85Jbbbbh87JbbbbhUinaecwfaRa89aXIdbaHIdbg8Y:tg8XNa88aAIdba8Y:tg81NMg8VNUdbaeclfaRaZa8XNa8:a81NMg8WNUdbaeaRaca8XNana81NMg8XNUdbaecxfaRa9ca8VNaJa8WNa8Ya9ea8XNMMMg8YNUdbaRa8Va8WNNa8ZMh8ZaRa8Va8XNNa8UMh8UaRa8Wa8XNNa8SMh8SaRa8Ya8YNNaUMhUaRa8Va8YNNa87Mh87aRa8Wa8YNNa85Mh85aRa8Xa8YNNa83Mh83aRa8Va8VNNa86Mh86aRa8Wa8WNNaBMhBaRa8Xa8XNNa80Mh80aHclfhHaXclfhXaAclfhAaeczfheaKcufgKmbkagahc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Fc8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdyaga8Ac8S2fgea80aeIdbMUdbaeaBaeIdlMUdlaea86aeIdwMUdwaea8SaeIdxMUdxaea8UaeIdzMUdzaea8ZaeIdCMUdCaea83aeIdKMUdKaea85aeId3MUd3aea87aeIdaMUdaaeaUaeId8KMUd8KaeaRaeIdyMUdya8Ra8Jcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8Ra8Kcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8RaDcltfh8FcbhHaChXina8FaHfgeascjdfaHfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbkaacifgaad6mbkkcbhAdndnamcwGgTmbJbbbbh8ScbhScbh9hcbh9ixekcbhSa3cbyd1:H:cjbHjjjjbbh9iasc:Cefasyd;8egecdtfa9iBdbasaecefBd;8ecua9ialabadaOz:fjjjbgXcltaXcjjjjiGEcbyd1:H:cjbHjjjjbbh9hasc:Cefasyd;8egecdtfa9hBdbasaecefBd;8ea9haXa9ia8Nalz:gjjjbJFFuuh8SaXTmba9hheaXhHinaeIdbgRa8Sa8SaR9EEh8SaeclfheaHcufgHmbkaXhSkdnalTmbaLclfheaLydbhXaYhHalhKcbhAincbaeydbg8FaX9RaHRbbcpeGEaAfhAaHcefhHaeclfhea8FhXaKcufgKmbkaAce4hAkcuadaA9Rcifg6cx2a6c;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbh9kasc:Cefasyd;8egecdtfa9kBdbasaecefBd;8ecua6cdta6cFFFFi0Ecbyd1:H:cjbHjjjjbbh0asc:Cefasyd;8egecdtfa0BdbasaecefBd;8ea3cbyd1:H:cjbHjjjjbbh9masc:Cefasyd;8egecdtfa9mBdbasaecefBd;8ealcbyd1:H:cjbHjjjjbbh9nasc:Cefasyd;8egecdtfa9nBdbasaecefBd;8eaxaxNayJbbjZamclGEgZaZN:vh87JbbbbhUdnadak9nmbdna6ci6mbaCclth9oa9kcwfh9pJbbbbh85JbbbbhUinascNefabadalaOz:cjjjbabh8Acbh9qcbh9rinaba9rcdtfhDcbheindnaOa8AaefydbgAcdtghfydbgXaOaDaec:W:G:cjbfydbcdtfydbgHcdtg8JfydbgKSmbaYaHfRbbgacv2aYaAfRbbg8FfRb;a:G:cjbg8La8Fcv2aafg8KRb;a:G:cjbg3VcFeGTmbdnaKaX9nmba8KRb;G:G:cjbcFeGmekdna8FcufcFeGce0mbaaTmba5ahfydbaH9hmekdna8FTmbaacufcFeGce0mba8Ea8JfydbaA9hmeka9ka9qcx2fgXaHaAa3cFeGgKEBdlaXaAaHaKEBdbaXaKa8LGcb9hBdwa9qcefh9qkaeclfgecx9hmbkdna9rcifg9rad9pmba8Acxfh8Aa9qcifa69nmekka9qTmdcbh8KinaIaOa9ka8Kcx2fghydbgKcdtgXfydbg8Ac8S2fgeIdwa8Nahydlg8Fcx2fgHIdwg8WNaeIdzaHIdbg8XNaeIdaMgRaRMMa8WNaeIdlaHIdlg8YNaeIdCa8WNaeId3MgRaRMMa8YNaeIdba8XNaeIdxa8YNaeIdKMgRaRMMa8XNaeId8KMMM:lhRJbbbbJbbjZaeIdyg8V:va8VJbbbb9BEh8VdndnahydwgDmbJFFuuh86xekJbbbbJbbjZaIaOa8Fcdtfydbc8S2fgeIdyg81:va81Jbbbb9BEaeIdwa8NaKcx2fgHIdwg81NaeIdzaHIdbg80NaeIdaMgBaBMMa81NaeIdlaHIdlgBNaeIdCa81NaeId3Mg81a81MMaBNaeIdba80NaeIdxaBNaeIdKMg81a81MMa80NaeId8KMMM:lNh86ka8VaRNhBdnaCTmbagaKc8S2fgAIdwa8WNaAIdza8XNaAIdaMgRaRMMa8WNaAIdla8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8Pa8FaC2gacdtfhHa8RaKaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8Vxekaga8Fc8S2fgAIdwa8NaKcx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8RaacltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86dndndnaYaKfRbbc9:fPddbekaQaXfydbgXaKSmbaOa8Fcdtfydbh8Jindndna5aXcdtgafydbgecuSmbaOaecdtfydba8JSmekdna8EaafydbgecuSmbaOaecdtfydba8JSmeka8FhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkaBaR:lMhBaQaafydbgXaK9hmbkkaYa8FfRbbci9hmeaDTmeaQa8FcdtfydbgXa8FSmeindndna5aXcdtgafydbgecuSmbaOaecdtfydba8ASmekdna8EaafydbgecuSmbaOaecdtfydba8ASmekaKhekagaXc8S2fgAIdwa8Naecx2fgHIdwg8WNaAIdzaHIdbg8XNaAIdaMgRaRMMa8WNaAIdlaHIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaeaC2cdtfhHa8RaXaC2cltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbka86aR:lMh86aQaafydbgXa8F9hmbxdkkdna8Ea5a5aXfydba8FSEaQaXfydbgacdtfydbgXcu9hmbaQa8FcdtfydbhXkagaac8S2fgAIdwa8NaXcx2fgeIdwg8WNaAIdzaeIdbg8XNaAIdaMgRaRMMa8WNaAIdlaeIdlg8YNaAIdCa8WNaAId3MgRaRMMa8YNaAIdba8XNaAIdxa8YNaAIdKMgRaRMMa8XNaAId8KMMMhRa8PaXaC2g8AcdtfhHa8RaaaC2g8JcltfheaAIdyh81aChAinaHIdbg8Va8Va81NaecxfIdba8WaecwfIdbNa8XaeIdbNa8YaeclfIdbNMMMg8Va8VM:tNaRMhRaHclfhHaeczfheaAcufgAmbkdndnaDmbJbbbbh8VxekagaXc8S2fgAIdwa8Naacx2fgeIdwg8XNaAIdzaeIdbg8YNaAIdaMg8Va8VMMa8XNaAIdlaeIdlg81NaAIdCa8XNaAId3Mg8Va8VMMa81NaAIdba8YNaAIdxa81NaAIdKMg8Va8VMMa8YNaAId8KMMMh8Va8Pa8JcdtfhHa8Ra8AcltfheaAIdyh80aChAinaHIdbg8Wa8Wa80NaecxfIdba8XaecwfIdbNa8YaeIdbNa81aeclfIdbNMMMg8Wa8WM:tNa8VMh8VaHclfhHaeczfheaAcufgAmbka8V:lh8VkaBaR:lMhBa86a8VMh86kaha86aBa86aB9DgeEUdwahaKa8FaeaDcb9hGgeEBdlaha8FaKaeEBdba8Kcefg8Ka9q9hmbkascjdfcbcj;qbz:tjjjb8Aa9phea9qhHinascjdfaeydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbcefBdbaecxfheaHcufgHmbkcbhecbhHinascjdfaefgAydbhXaAaHBdbaXaHfhHaeclfgecj;qb9hmbkcbhea9phHinascjdfaHydbcA4cF8FGgAcFAaAcFA6EcdtfgAaAydbgAcefBdba0aAcdtfaeBdbaHcxfhHa9qaecefge9hmbkadak9RgAci9Uh9sdnalTmbcbhea9mhHinaHaeBdbaHclfhHalaecefge9hmbkkcbh9ta9ncbalz:tjjjbh3aAcO9Uh9ua9sce4h9rcbh8Lcbh8Kdnina9ka0a8Kcdtfydbcx2fg8JIdwgRa879Emea8La9s9pmeJFFuuh8Vdna9ra9q9pmba9ka0a9rcdtfydbcx2fIdwJbb;aZNh8VkdnaRa8V9ETmbaRaU9ETmba8La9u0mdkdna3aOa8JydlgDcdtg9vfg8AydbgAfg9wRbba3aOa8Jydbghcdtg9xfydbgefg9yRbbVmbaYahfRbbh9zdndnaLaecdtfgHclfydbgXaHydbgHSmbaXaH9RhXa8NaAcx2fh8Fa8Naecx2fhaaEaHcitfheindna9maeydbcdtfydbgHaASmba9maeclfydbcdtfydbgKaASmbaHaKSmba8NaKcx2fgKIdba8NaHcx2fgHIdbg8W:tgRaaIdlaHIdlg8X:tg80NaKIdla8X:tg8VaaIdba8W:tgBN:tg8YaRa8FIdla8X:tg86Na8Va8FIdba8W:tg8UN:tg8XNa8VaaIdwaHIdwg81:tg8ZNaKIdwa81:tg8Wa80N:tg80a8Va8FIdwa81:tg83Na8Wa86N:tg8VNa8WaBNaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9FmikaecwfheaXcufgXmbkkdndndndna9zc9:fPdebdkahheina8AydbhAdndna5aecdtgHfydbgecuSmbaOaecdtfydbaASmekdna8EaHfydbgecuSmbaOaecdtfydbaASmekaDheka9maHfaeBdbaQaHfydbgeah9hmbxikkdna8Ea5a5a9xfydbaDSEaQa9xfydbghcdtfydbgecu9hmbaQa9vfydbheka9ma9xfaDBdbaehDka9mahcdtfaDBdbka9yce86bba9wce86bba8JIdwgRaUaUaR9DEhUa9tcefh9tcecda9zceSEa8Lfh8Lxeka9rcefh9rka8Kcefg8Ka9q9hmbkka9tTmddnalTmbcbh8Fcbhhindna9mahcdtgefydbgAahSmbaOaAcdtfydbh8AdnahaOaefydb9hg8JmbaIa8Ac8S2fgeaIahc8S2fgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya8MTmba8Ma8Acltfgea8MahcltfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxkaCTmbagaAc8S2fgeagahc8S2gDfgHIdbaeIdbMUdbaeaHIdlaeIdlMUdlaeaHIdwaeIdwMUdwaeaHIdxaeIdxMUdxaeaHIdzaeIdzMUdzaeaHIdCaeIdCMUdCaeaHIdKaeIdKMUdKaeaHId3aeId3MUd3aeaHIdaaeIdaMUdaaeaHId8KaeId8KMUd8KaeaHIdyaeIdyMUdya9oaA2haa8RhHaChXinaHaafgeaHa8FfgAIdbaeIdbMUdbaeclfgKaAclfIdbaKIdbMUdbaecwfgKaAcwfIdbaKIdbMUdbaecxfgeaAcxfIdbaeIdbMUdbaHczfhHaXcufgXmbka8JmbJbbbbJbbjZaIaDfgeIdygR:vaRJbbbb9BEaeIdwa8Na8Acx2fgHIdwgRNaeIdzaHIdbg8VNaeIdaMg8Wa8WMMaRNaeIdlaHIdlg8WNaeIdCaRNaeId3MgRaRMMa8WNaeIdba8VNaeIdxa8WNaeIdKMgRaRMMa8VNaeId8KMMM:lNgRa85a85aR9DEh85ka8Fa9ofh8Fahcefghal9hmbkcbhHa5heindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa5aXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkcbhHa8EheindnaeydbgAcuSmbdnaHa9maAcdtgXfydbgA9hmbcuhAa8EaXfydbgXcuSmba9maXcdtfydbhAkaeaABdbkaeclfhealaHcefgH9hmbkka85aUaCEh85cbhHabhecbhAindnaOa9maeydbcdtfydbg8FcdtfydbgXaOa9maeclfydbcdtfydbgacdtfydbgKSmbaXaOa9maecwfydbcdtfydbg8AcdtfydbghSmbaKahSmbabaHcdtfgXa8FBdbaXcwfa8ABdbaXclfaaBdbaHcifhHkaecxfheaAcifgAad6mbkdndnaTmbaHhdxekdnaHak0mbaHhdxekdna8Sa859FmbaHhdxekJFFuuh8ScbhdabhecbhAindna9ha9iaeydbgXcdtfydbcdtfIdbgRa859ETmbaeclf8Pdbh9AabadcdtfgKaXBdbaKclfa9A83dbaRa8Sa8SaR9EEh8SadcifhdkaecxfheaAcifgAaH6mbkkadak0mbxdkkascNefabadalaOz:cjjjbkdndnadak0mbadhaxekdnaTmbadhaxekdna8Sa879FmbadhaxekcehKina8SJbb;aZNgRa87aRa879DEh8WJbbbbhRdnaSTmba9hheaShHinaeIdbg8VaRa8Va8W9FEaRa8VaR9EEhRaeclfheaHcufgHmbkkJFFuuh8ScbhaabhecbhHindna9ha9iaeydbgAcdtfydbcdtfIdbg8Va8W9ETmbaeclf8Pdbh9AabaacdtfgXaABdbaXclfa9A83dba8Va8Sa8Sa8V9EEh8SaacifhakaecxfheaHcifgHad6mbkdnaKaaad9hVceGmbadhaxdkaRaUaUaR9DEhUaaak9nmecbhKaahda8Sa879FmbkkdnamcjjjjdGTmba9ncbalz:tjjjbh8AdnaaTmbabheaahHina8AaeydbgAfce86bba8AaOaAcdtfydbfce86bbaeclfheaHcufgHmbkkascNefabaaalaOz:cjjjbdndnalTmbcbhXindna8AaXfRbbTmbdnaYaXfRbbgecl0mbceaetcQGmekdnaOaXcdtg8FfydbgeaXSmba8NaXcx2fgHa8Naecx2fgeydwBdwaHae8Pdb83dbxekaIaXc8S2fgKIdygcacJL:3;rUNgRMh87aKIdwg9BaRMh8SaKIdlg9CaRMh8UaKIdbg9DaRMh81aKIdag9EaRa8NaXcx2fg8JIdwg88N:th8ZaKId3g9FaRa8JIdlg89N:th83aKIdKg9Ga8JIdbg8:aRN:th80JbbbbhnaKIdCg9HJbbbbMh85aKIdzg9IJbbbbMhBaKIdxg9JJbbbbMh86dndnaCTmbaXhAinJbbbba87agaAc8S2fgHIdygR:vaRJbbbb9BEhRa8RaAaC2cltfheaHIdaa87Na8ZMh8ZaHId3a87Na83Mh83aHIdKa87Na80Mh80aHIdCa87Na85Mh85aHIdza87NaBMhBaHIdxa87Na86Mh86aHIdwa87Na8SMh8SaHIdla87Na8UMh8UaHIdba87Na81Mh81aChHina8ZaecwfIdbg8VaecxfIdbg8YNaRN:th8Za83aeclfIdbg8Wa8YNaRN:th83a85a8Wa8VNaRN:th85a81aeIdbg8Xa8XNaRN:th81a80a8Xa8YNaRN:th80aBa8Xa8VNaRN:thBa86a8Xa8WNaRN:th86a8Sa8Va8VNaRN:th8Sa8Ua8Wa8WNaRN:th8UaeczfheaHcufgHmbkaQaAcdtfydbgAaX9hmbka8MTmba8MaXcltfgeIdxhxaeIdwh9caeIdlhJaeIdbhRxekJbbbbhxJbbbbh9cJbbbbhJJbbbbhRkaBa81:vg8Wa80Na8Z:ta85aBa86a81:vg8VN:tg8Za8Ua86a8VN:tg8Y:vg8Xa8Va80Na83:tg8UN:th83a9caRa8WN:taJaRa8VN:tg86a8XN:tg85a8SaBa8WN:ta8Za8XN:tgB:vg8S:mh8Za86a8Y:vg9c:mhJdnJbbbbaRaRa81:vg9eN:ta86a9cN:ta85a8SN:tg86:la87J:983:g81NgR9ETmba8Za83NaJa8UNa9ea80Nax:tMMa86:vhnka81:laR9ETmba8Y:laR9ETmbaB:laR9ETmba9e:manNa8W:ma8ZanNa83aB:vMgBNa8V:maJanNa8X:maBNa8Ua8Y:vMMg85Na80:ma81:vMMMh87aLa8FfgeclfydbgHaeydbge9RhhaEaecitfh8FJbbbbhRdnaHaeSgDmbJbbbbhRa8FheahhAina8Naeclfydbcx2fgHIdwa88:tg8Va8VNaHIdba8::tg8Va8VNaHIdla89:tg8Va8VNMMg8Va8Naeydbcx2fgHIdwa88:tg8Wa8WNaHIdba8::tg8Wa8WNaHIdla89:tg8Wa8WNMMg8WaRaRa8W9DEgRaRa8V9DEhRaecwfheaAcufgAmbkaR:rgRaRNhRkaBa88:tg8Va8VNa87a8::tg8Va8VNa85a89:tg8Va8VNMMaR9EmbaKId8KhndnaDmbina8Na8Fclfydbcx2fgeIdba8Na8Fydbcx2fgHIdbg8W:tgRa89aHIdlg8X:tg80NaeIdla8X:tg8Va8:a8W:tg86N:tg8YaRa85a8X:tg8SNa8Va87a8W:tg8UN:tg8XNa8Va88aHIdwg81:tg8ZNaeIdwa81:tg8Wa80N:tg80a8VaBa81:tg83Na8Wa8SN:tg8VNa8Wa86NaRa8ZN:tg81a8Wa8UNaRa83N:tgRNMMa8Ya8YNa80a80Na81a81NMMa8Xa8XNa8Va8VNaRaRNMMN:rJbbj8:N9Fmda8Fcwfh8FahcufghmbkkJbbbbJbbjZac:vacJbbbb9BEgRa9BaBNa9Ia87Na9EMg8Va8VMMaBNa9Ca85Na9HaBNa9FMg8Va8VMMa85Na9Da87Na9Ja85Na9GMg8Va8VMMa87NanMMM:lNaRa9Ba88Na9Ia8:Na9EMg8Va8VMMa88Na9Ca89Na9Ha88Na9FMg8Va8VMMa89Na9Da8:Na9Ja89Na9GMg8Va8VMMa8:NanMMM:lNJbb;aZNJ:983:g81M9Emba8JaBUdwa8Ja85Udla8Ja87UdbkaXcefgXal9hmbkdnaCmbcbhCxdkcbhXindna8AaXfRbbTmbaOaXcdtgefydbaX9hmbaYaXfhhaQaefh8Ja8NaXcx2fhAa8PaXaC2cdtfhDcbhEincuhLdnahRbbci9hmbaXhLa8JydbgeaXSmba8PaEcdtgHfhKaDaHfIdbhRaXhLinaLhHcuhLdnaKaeaC2cdtfIdbaR9CmbaHcuSmbaHhLagaec8S2fIdyagaHc8S2fIdy9ETmbaehLkaQaecdtfydbgeaX9hmbkka8PaEcdtfhKa8RaEcltfh8FaXheinaKaeaC2cdtfJbbbbJbbjZagaeaLaLcuSEgHc8S2fIdygR:vaRJbbbb9BEa8FaHaC2cltfgHIdwaAIdwNaHIdbaAIdbNaHIdlaAIdlNMMaHIdxMNUdbaQaecdtfydbgeaX9hmbkaEcefgEaC9hmbkkaXcefgXal9hmbxdkkaCmbcbhCkaiavaoarawaCala8Na8Pazasayasc1efaYa8Aaqz:hjjjbkdnamcjjjjlGTmbazmbaaTmbabhecbhLinaYaeydbgAfRbbc3thQaecwfgXydbhHcjjjj94hCdna5aAcdtgEfydbaeclfgKydbgOSmbcjjjj94cba8EaOcdtfydbaASEhCkaeaQaCVaAVBdbaYaOfRbbc3th8Fcjjjj94hCcjjjj94hQdna5aOcdtfydbaHSmbcjjjj94cba8EaHcdtfydbaOSEhQkaKa8FaQVaOVBdbaYaHfRbbc3thOdna5aHcdtfydbaASmbcjjjj94cba8EaEfydbaHSEhCkaXaOaCVaHVBdbaecxfheaLcifgLaa6mbkkdnazTmbaaTmbaaheinabazabydbcdtfydbBdbabclfhbaecufgembkkdnaPTmbaPaZaU:rNUdbkdnasyd;8egHTmbaHcdtasc:Ceffc98fheinaeydbcbyd:m:H:cjbH:bjjjbbaec98fheaHcufgHmbkkascj;sbf8Kjjjjbaak;Yieouabydlhvabydbclfcbaicdtz:tjjjbhoadci9UhrdnadTmbdnalTmbaehwadhDinaoalawydbcdtfydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbxdkkaehwadhDinaoawydbcdtfgqaqydbcefBdbawclfhwaDcufgDmbkkdnaiTmbcbhDaohwinawydbhqawaDBdbawclfhwaqaDfhDaicufgimbkkdnadci6mbinaecwfydbhwaeclfydbhDaeydbhidnalTmbalawcdtfydbhwalaDcdtfydbhDalaicdtfydbhikavaoaicdtfgqydbcitfaDBdbavaqydbcitfawBdlaqaqydbcefBdbavaoaDcdtfgqydbcitfawBdbavaqydbcitfaiBdlaqaqydbcefBdbavaoawcdtfgwydbcitfaiBdbavawydbcitfaDBdlawawydbcefBdbaecxfhearcufgrmbkkabydbcbBdbk:todDue99aicd4aifhrcehwinawgDcethwaDar6mbkcuaDcdtgraDcFFFFi0Ecbyd1:H:cjbHjjjjbbhwaoaoyd9GgqcefBd9GaoaqcdtfawBdbawcFearz:tjjjbhkdnaiTmbalcd4hlaDcufhxcbhminamhDdnavTmbavamcdtfydbhDkcbadaDal2cdtfgDydlgwawcjjjj94SEgwcH4aw7c:F:b:DD2cbaDydbgwawcjjjj94SEgwcH4aw7c;D;O:B8J27cbaDydwgDaDcjjjj94SEgDcH4aD7c:3F;N8N27axGhwamcdthPdndndnavTmbakawcdtfgrydbgDcuSmeadavaPfydbal2cdtfgsIdbhzcehqinaqhrdnadavaDcdtfydbal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmlkarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbxdkkakawcdtfgrydbgDcuSmbadamal2cdtfgsIdbhzcehqinaqhrdnadaDal2cdtfgqIdbaz9CmbaqIdlasIdl9CmbaqIdwasIdw9BmikarcefhqakawarfaxGgwcdtfgrydbgDcu9hmbkkaramBdbamhDkabaPfaDBdbamcefgmai9hmbkkakcbyd:m:H:cjbH:bjjjbbaoaoyd9GcufBd9GdnaeTmbaiTmbcbhDaehwinawaDBdbawclfhwaiaDcefgD9hmbkcbhDaehwindnaDabydbgrSmbawaearcdtfgrydbBdbaraDBdbkabclfhbawclfhwaiaDcefgD9hmbkkk;:odvuv998Jjjjjbca9Rgocbyd1:G:cjbBdKaocb8Pdj:G:cjb83izaocbydN:G:cjbBdwaocb8Pd:m:G:cjb83ibdnadTmbaicd4hrdnabmbdnalTmbcbhwinaealawcdtfydbar2cdtfhDcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxikkarcdthwcbhDincbhiinaoczfaifgqaeaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaeawfheaDcefgDad9hmbxdkkdnalTmbcbhwinabawcx2fgiaealawcdtfydbar2cdtfgDIdbUdbaiaDIdlUdlaiaDIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkawcefgwad9hmbxdkkarcdthlcbhwaehDinabawcx2fgiaeawar2cdtfgqIdbUdbaiaqIdlUdlaiaqIdwUdwcbhiinaoczfaifgqaDaifIdbgkaqIdbgxaxak9EEUdbaoaifgqakaqIdbgxaxak9DEUdbaiclfgicx9hmbkaDalfhDawcefgwad9hmbkkJbbbbaoIdbaoIdzgx:tgkakJbbbb9DEgkaoIdlaoIdCgm:tgPaPak9DEgkaoIdwaoIdKgP:tgsasak9DEhsdnabTmbadTmbJbbbbJbbjZas:vasJbbbb9BEhkinabakabIdbax:tNUdbabclfgoakaoIdbam:tNUdbabcwfgoakaoIdbaP:tNUdbabcxfhbadcufgdmbkkdnavTmbavaPUdwavamUdlavaxUdbkask:WlewudnaeTmbcbhvabhoinaoavBdbaoclfhoaeavcefgv9hmbkkdnaiTmbcbhrinadarcdtfhwcbhDinalawaDcdtgvyd:G:G:cjbcdtfydbcdtfydbhodnalawavfydbcdtfydbgqabaqcdtfgkydbgvSmbinakabavgqcdtfgxydbgvBdbaxhkaqav9hmbkkdnaoabaocdtfgkydbgvSmbinakabavgocdtfgxydbgvBdbaxhkaoav9hmbkkdnaqaoSmbabaqaoaqao0Ecdtfaqaoaqao6EBdbkaDcefgDci9hmbkarcifgrai6mbkkdnaembcbskcbhxindnalaxcdtgvfydbax9hmbaxhodnaxabavfgDydbgvSmbaDhqinaqabavgocdtfgkydbgvBdbakhqaoav9hmbkkaDaoBdbkaxcefgxae9hmbkcbhkabhvcbhoindndnaoalydbgq9hmbdnaoavydbgq9hmbavakBdbakcefhkxdkavabaqcdtfydbBdbxekavabaqcdtfydbBdbkalclfhlavclfhvaeaocefgo9hmbkakk;jiilud99euabcbaecltz:tjjjbhvdnalTmbadhoaihralhwinarcwfIdbhDarclfIdbhqavaoydbcltfgkarIdbakIdbMUdbakaqakIdlMUdlakaDakIdwMUdwakakIdxJbbjZMUdxaoclfhoarcxfhrawcufgwmbkkdnaeTmbavhkaehrinakcxfgoIdbhDaocbBdbakakIdbJbbbbJbbjZaD:vaDJbbbb9BEgDNUdbakclfgoaDaoIdbNUdbakcwfgoaDaoIdbNUdbakczfhkarcufgrmbkkdnalTmbinavadydbcltfgkaicwfIdbakIdw:tgDaDNaiIdbakIdb:tgDaDNaiclfIdbakIdl:tgDaDNMMgDakIdxgqaqaD9DEUdxadclfhdaicxfhialcufglmbkkdnaeTmbavcxfhkinabakIdbUdbakczfhkabclfhbaecufgembkkk:moerudnaoTmbaecd4hzdnavTmbaicd4hHavcdthOcbhAindnaPaAfRbbTmbaAhednaDTmbaDaAcdtfydbhekdnasTmbasaefRbbceGmekdnamaAfRbbclSmbabaeaz2cdtfgiaraAcx2fgCIdbakNaxIdbMUdbaiaCIdlakNaxIdlMUdlaiaCIdwakNaxIdwMUdwkadaeaH2cdtfhXaqheawhiavhCinaXaeydbcdtgQfaiIdbalaQfIdb:vUdbaeclfheaiclfhiaCcufgCmbkkawaOfhwaAcefgAao9hmbxdkkdnasmbcbheaDhiindnaPaefRbbTmbaehCdnaDTmbaiydbhCkamaefRbbclSmbabaCaz2cdtfgCarIdbakNaxIdbMUdbaCarclfIdbakNaxIdlMUdlaCarcwfIdbakNaxIdwMUdwkaiclfhiarcxfhraoaecefge9hmbxdkkdnaDTmbindnaPRbbTmbasaDydbgefRbbceGmbamRbbclSmbabaeaz2cdtfgearIdbakNaxIdbMUdbaearclfIdbakNaxIdlMUdlaearcwfIdbakNaxIdwMUdwkaPcefhPaDclfhDamcefhmarcxfhraocufgombxdkkazcdthicbheindnaPaefRbbTmbasaefRbbceGmbamaefRbbclSmbabarIdbakNaxIdbMUdbabclfarclfIdbakNaxIdlMUdbabcwfarcwfIdbakNaxIdwMUdbkarcxfhrabaifhbaoaecefge9hmbkkk8MbabaeadaialavcbcbcbcbcbaoarawaDz:bjjjbk8MbabaeadaialavaoarawaDaqakaxamaPz:bjjjbkRbababaeadaialavaoarawaDaqakaxcjjjjdVamz:bjjjbk:g8Koque99due99duq998Jjjjjbc;Wb9Rgq8Kjjjjbcbhkaqcxfcbc;Kbz:tjjjb8Aaqcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgxBdxaqceBd2axaialavcbcbz:ejjjb8AaqcualcdtalcFFFFi0Egmcbyd1:H:cjbHjjjjbbgiBdzaqcdBd2dndnJFF959eJbbjZawJbbjZawJbbjZ9DE:vawJ9VO:d869DEgw:lJbbb9p9DTmbaw:OhPxekcjjjj94hPkadci9Uhsarco9UhzdndnaombaPcd9imekdnalTmbaPcuf:YhwdnaoTmbcbhvaihHaxhOindndnaoavfRbbceGTmbavcjjjjlVhAxekdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHaOcxfhOalavcefgv9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkadTmbcbhkaehvcbhOinakaiavclfydbcdtfydbgHaiavcwfydbcdtfydbgA9haiavydbcdtfydbgXaH9haXaA9hGGfhkavcxfhvaOcifgOad6mbkkarci9UhQdndnaz:Z:rJbbbZMgw:lJbbb9p9DTmbaw:Ohvxekcjjjj94hvkaQ:ZhLcbhKc:bwhzdninakaQ9pmeazaP9Rcd9imeavazcufgOavaO9iEaPcefavaP9kEhYdnalTmbaYcuf:YhwdnaoTmbcbhOaihHaxhvindndnaoaOfRbbceGTmbaOcjjjjlVhAxekdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcqthAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXVhAdndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaAaXcCtVhAkaHaABdbaHclfhHavcxfhvalaOcefgO9hmbxdkkaxhvaihOalhHindndnavIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhAxekcjjjj94hAkaAcCthAdndnavclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqtaAVhAdndnavcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaOaAaXVBdbavcxfhvaOclfhOaHcufgHmbkkcbhOdnadTmbaehvcbhHinaOaiavclfydbcdtfydbgAaiavcwfydbcdtfydbgX9haiavydbcdtfydbgraA9haraX9hGGfhOavcxfhvaHcifgHad6mbkkdnas:ZgCaL:taY:Ygwaz:Y:tg8ANak:ZgEaO:Zg3:tNaEaL:tawaP:Y:tg5Na3aC:tNMg8EJbbbb9BmbaCaE:ta5a8Aa3aL:tNNNa8E:vawMhwkdndnaOaQ0mbaOhkaYhPxekaOhsaYhzkdndnaKcl0mbdnawJbbbZMgw:lJbbb9p9DTmbaw:Ohvxdkcjjjj94hvxekaPazfcd9ThvkaKcefgKcs9hmbkkdndndnakmbJbbjZhwcbhOcdhvaDmexdkalcd4alfhHcehOinaOgvcethOavaH6mbkcbhOaqcuavcdtgYavcFFFFi0Ecbyd1:H:cjbHjjjjbbgKBdCaqciBd2aqamcbyd1:H:cjbHjjjjbbgzBdKaqclBd2dndndndnalTmbaPcuf:YhwaoTmecbhOaihAaxhHindndnaoaOfRbbceGTmbaOcjjjjlVhXxekdndnaHclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcqthXdndnaHcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarVhXdndnaHIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaXarcCtVhXkaAaXBdbaAclfhAaHcxfhHalaOcefgO9hmbxikkaKcFeaYz:tjjjb8AcbhPcbhvxdkaxhOaihHalhAindndnaOIdbawNJbbbZMgC:lJbbb9p9DTmbaC:OhXxekcjjjj94hXkaXcCthXdndnaOclfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkarcqtaXVhXdndnaOcwfIdbawNJbbbZMgC:lJbbb9p9DTmbaC:Ohrxekcjjjj94hrkaHaXarVBdbaOcxfhOaHclfhHaAcufgAmbkkaKcFeaYz:tjjjbhravcufhocbhPcbhYindndndnaraiaYcdtgKfydbgAcm4aA7c:v;t;h;Ev2gvcs4av7aoGgHcdtfgXydbgOcuSmbcehvinaiaOcdtgOfydbaASmdaHavfhOavcefhvaraOaoGgHcdtfgXydbgOcu9hmbkkaXaYBdbaPhvaPcefhPxekazaOfydbhvkazaKfavBdbaYcefgYal9hmbkcuaPc8S2gOaPc;D;O;f8U0EhvkcbhXaqavcbyd1:H:cjbHjjjjbbgvBd3aqcvBd2avcbaOz:tjjjbhOdnadTmbaehiinaxaiclfydbgrcx2fgvIdbaxaiydbgocx2fgHIdbg3:tgCaxaicwfydbgYcx2fgAIdlaHIdlg8A:tgwNavIdla8A:tgEaAIdba3:tg8EN:tgLaLNaEaAIdwaHIdwg5:tg8FNavIdwa5:tgEawN:tgwawNaEa8ENaCa8FN:tgCaCNMMg8E:rhEJbbnnJbbjZazaocdtfydbgvazarcdtfydbgASavazaYcdtfydbgrSGgHEh8Fdna8EJbbbb9ETmbaLaE:vhLaCaE:vhCawaE:vhwkaOavc8S2fgvavIdbawa8FaE:rNgEawNNg8FMUdbavaCaEaCNgaNghavIdlMUdlavaLaEaLNg8ENggavIdwMUdwavawaaNgaavIdxMUdxava8EawNg8JavIdzMUdzavaCa8ENg8EavIdCMUdCavawaEaLa5Nawa3Na8AaCNMM:mg8ANg3NgwavIdKMUdKavaCa3NgCavId3MUd3avaLa3NgLavIdaMUdaava3a8ANg3avId8KMUd8KavaEavIdyMUdydnaHmbaOaAc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdyaOarc8S2fgva8FavIdbMUdbavahavIdlMUdlavagavIdwMUdwavaaavIdxMUdxava8JavIdzMUdzava8EavIdCMUdCavawavIdKMUdKavaCavId3MUd3avaLavIdaMUdaava3avId8KMUd8KavaEavIdyMUdykaicxfhiaXcifgXad6mbkkcbhAaqcuaPcdtgvaPcFFFFi0Egicbyd1:H:cjbHjjjjbbgHBdaaqcoBd2aqaicbyd1:H:cjbHjjjjbbgiBd8KaqcrBd2aHcFeavz:tjjjbhYdnalTmbazhHinJbbbbJbbjZaOaHydbgXc8S2fgvIdygw:vawJbbbb9BEavIdwaxcwfIdbgwNavIdzaxIdbgCNavIdaMgLaLMMawNavIdlaxclfIdbgLNavIdCawNavId3MgwawMMaLNavIdbaCNavIdxaLNavIdKMgwawMMaCNavId8KMMM:lNhwdndnaYaXcdtgvfgXydbcuSmbaiavfIdbaw9ETmekaXaABdbaiavfawUdbkaHclfhHaxcxfhxalaAcefgA9hmbkkdndnaPmbJbbbbhwxekJbbbbhwinaiIdbgCawawaC9DEhwaiclfhiaPcufgPmbkaw:rhwkakcd4akfhOcehiinaigvcethiavaO6mbkcbhOaqcuavcdtgiavcFFFFi0Ecbyd1:H:cjbHjjjjbbgHBdyaHcFeaiz:tjjjbhXdnadTmbavcufhrcbhPcbhxindnazaeaxcdtfgvydbcdtfydbgiazavclfydbcdtfydbgOSmbaiazavcwfydbcdtfydbgvSmbaOavSmbaYavcdtfydbhAdndnaYaOcdtfydbgvaYaicdtfydbgi9pmbavaA9pmbaAhlaihoavhAxekdnaAai9pmbaAav9pmbaihlavhoxekavhlaAhoaihAkabaPcx2fgvaABdbavcwfaoBdbavclfalBdbdnaXaoc:3F;N8N2alc:F:b:DD27aAc;D;O:B8J27arGgOcdtfgvydbgicuSmbcehHinaHhvdnabaicx2fgiydbaA9hmbaiydlal9hmbaiydwaoSmikavcefhHaXaOavfarGgOcdtfgvydbgicu9hmbkkavaPBdbaPcefhPkaxcifgxad6mbkaPci2hOkcwhvaDTmekaDawUdbkavcdthvaqcxfc98fhiinaiavfydbcbyd:m:H:cjbH:bjjjbbavc98fgvmbkaqc;Wbf8KjjjjbaOk:3ldrue9:8Jjjjjbc;Wb9Rgr8Kjjjjbcbhwarcxfcbc;Kbz:tjjjb8AdnabaeSmbabaeadcdtzMjjjb8AkarcualcdtalcFFFFi0EgDcbyd1:H:cjbHjjjjbbgqBdxarceBd2aqcbaialavcbarcxfz:djjjbcualcx2alc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbhkarcxfaryd2gxcdtfakBdbaraxcefgmBd2akaialavcbcbz:ejjjb8AarcxfamcdtfaDcbyd1:H:cjbHjjjjbbgiBdbaraxcdfgvBd2arcxfavcdtfcuaialaeadaqz:fjjjbgecltaecjjjjiGEcbyd1:H:cjbHjjjjbbgqBdbaqaeaiakalz:gjjjbaxcifhkdnadTmbaoaoNhocbhwabhlcbheindnaqaialydbgvcdtfydbcdtfIdbao9ETmbalclf8PdbhPabawcdtfgDavBdbaDclfaP83dbawcifhwkalcxfhlaecifgead6mbkkdnakTmbaxcdtarcxffcwfhlinalydbcbyd:m:H:cjbH:bjjjbbalc98fhlakcufgkmbkkarc;Wbf8Kjjjjbawk:WCoDud99vue99vuv998Jjjjjbc;Wb9Rgw8KjjjjbdndnarmbcbhDxekawcxfcbc;Kbz:tjjjb8Aawcuadcx2adc;v:Q;v:Qe0Ecbyd1:H:cjbHjjjjbbgqBdxawceBd2aqaeadaicbcbz:ejjjb8AawcuadcdtadcFFFFi0Egkcbyd1:H:cjbHjjjjbbgxBdzawcdBd2adcd4adfhmceheinaegicetheaiam6mbkcbhPawcuaicdtgsaicFFFFi0Ecbyd1:H:cjbHjjjjbbgzBdCawciBd2dndnar:ZgH:rJbbbZMgO:lJbbb9p9DTmbaO:Ohexekcjjjj94hekaicufhAc:bwhCcbhXadhQcbhLinaeaCcufgiaeai9iEaPcefaeaP9kEhDdndnadTmbaDcuf:YhOaqhiaxheadhmindndnaiIdbaONJbbbZMgK:lJbbb9p9DTmbaK:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaONJbbbZMgK:lJbbb9p9DTmbaK:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbh3cbh5indnaEaxa5cdtfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbaeaYSmbcehiinaEamaifaAGgmcdtfg8AydbgecuSmeaicefhiaeaY9hmbkka8AaYBdba3aecuSfh3a5cefg5ad9hmbxdkkazcFeasz:tjjjb8Acbh3kdnaQ:ZgKaH:taD:YgOaC:Y:tg8ENaX:Zg8Fa3:Zga:tNa8FaH:taOaP:Y:tghNaaaK:tNMggJbbbb9BmbaKa8F:taha8EaaaH:tNNNag:vaOMhOkaPaDa3ar0giEhPaXa3aiEhXdna3arSmbaDaCaiEgCaP9Rcd9imbdndnaLcl0mbdnaOJbbbZMgO:lJbbb9p9DTmbaO:Ohexdkcjjjj94hexekaPaCfcd9Theka3aQaiEhQaLcefgLcs9hmekkdndnaXmbcihicbhDxekcbhiawakcbyd1:H:cjbHjjjjbbg5BdKawclBd2aPcuf:YhKdndnadTmbaqhiaxheadhmindndnaiIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:OhYxekcjjjj94hYkaYcCthYdndnaiclfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8Aka8AcqtaYVhYdndnaicwfIdbaKNJbbbZMgO:lJbbb9p9DTmbaO:Oh8Axekcjjjj94h8AkaeaYa8AVBdbaicxfhiaeclfheamcufgmmbkazcFeasz:tjjjbhEcbhDcbh3indndndnaEaxa3cdtgCfydbgYcm4aY7c:v;t;h;Ev2gics4ai7aAGgmcdtfg8AydbgecuSmbcehiinaxaecdtgefydbaYSmdamaifheaicefhiaEaeaAGgmcdtfg8Aydbgecu9hmbkka8Aa3BdbaDhiaDcefhDxeka5aefydbhika5aCfaiBdba3cefg3ad9hmbkcuaDc32giaDc;j:KM;jb0EhexekazcFeasz:tjjjb8AcbhDcbhekawaecbyd1:H:cjbHjjjjbbgeBd3awcvBd2aecbaiz:tjjjbh8Aavcd4hxdnadTmbdnalTmbaxcdthEa5hYaqhealhmadhAina8AaYydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiamIdbaiIdxMUdxaiamclfIdbaiIdzMUdzaiamcwfIdbaiIdCMUdCaiaiIdKJbbjZMUdKaYclfhYaecxfheamaEfhmaAcufgAmbxdkka5hmaqheadhYina8Aamydbc32fgiaeIdbaiIdbMUdbaiaeclfIdbaiIdlMUdlaiaecwfIdbaiIdwMUdwaiaiIdxJbbbbMUdxaiaiIdzJbbbbMUdzaiaiIdCJbbbbMUdCaiaiIdKJbbjZMUdKamclfhmaecxfheaYcufgYmbkkdnaDTmba8AhiaDheinaiaiIdbJbbbbJbbjZaicKfIdbgO:vaOJbbbb9BEgONUdbaiclfgmaOamIdbNUdbaicwfgmaOamIdbNUdbaicxfgmaOamIdbNUdbaiczfgmaOamIdbNUdbaicCfgmaOamIdbNUdbaic3fhiaecufgembkkcbhYawcuaDcdtgCaDcFFFFi0Egicbyd1:H:cjbHjjjjbbgeBdaawcoBd2awaicbyd1:H:cjbHjjjjbbgEBd8KaecFeaCz:tjjjbh3dnadTmbaoJbbjZJbbjZaK:vaPceSENgOaONhKaxcdthxalheinaKaec;8:G:cjbalEgmIdwa8Aa5ydbgAc32fgiIdC:tgOaONamIdbaiIdx:tgOaONamIdlaiIdz:tgOaONMMNaqcwfIdbaiIdw:tgOaONaqIdbaiIdb:tgOaONaqclfIdbaiIdl:tgOaONMMMhOdndna3aAcdtgifgmydbcuSmbaEaifIdbaO9ETmekamaYBdbaEaifaOUdbka5clfh5aqcxfhqaeaxfheadaYcefgY9hmbkkaba3aCzMjjjb8Acrhikaicdthiawcxfc98fheinaeaifydbcbyd:m:H:cjbH:bjjjbbaic98fgimbkkawc;Wbf8KjjjjbaDk:Pdidui99ducbhi8Jjjjjbca9Rglcbyd1:G:cjbBdKalcb8Pdj:G:cjb83izalcbydN:G:cjbBdwalcb8Pd:m:G:cjb83ibdndnaembJbbjFhvJbbjFhoJbbjFhrxekadcd4cdthwincbhdinalczfadfgDabadfIdbgvaDIdbgoaoav9EEUdbaladfgDavaDIdbgoaoav9DEUdbadclfgdcx9hmbkabawfhbaicefgiae9hmbkalIdwalIdK:thralIdlalIdC:thoalIdbalIdz:thvkJbbbbavavJbbbb9DEgvaoaoav9DEgvararav9DEk9DeeuabcFeaicdtz:tjjjbhlcbhbdnadTmbindnalaeydbcdtfgiydbcu9hmbaiabBdbabcefhbkaeclfheadcufgdmbkkabk;Bidqui998Jjjjjbc;Wb9Rgl8Kjjjjbalcxfcbc;Kbz:tjjjb8Aadcd4adfhvcehoinaogrcethoarav6mbkalcuarcdtgoarcFFFFi0Ecbyd1:H:cjbHjjjjbbgvBdxavcFeaoz:tjjjbhwdnadTmbaicd4hDarcufhqcbhkindndnawcbaeakaD2cdtfgrydlgiaicjjjj94SEgocH4ao7c:F:b:DD2cbarydbgxaxcjjjj94SEgocH4ao7c;D;O:B8J27cbarydwgmamcjjjj94SEgrcH4ar7c:3F;N8N27aqGgvcdtfgrydbgocuSmbam::hPai::hsax::hzcehiinaihrdnaeaoaD2cdtfgiIdbaz9CmbaiIdlas9CmbaiIdwaP9BmikarcefhiawavarfaqGgvcdtfgrydbgocu9hmbkkarakBdbakhokabakcdtfaoBdbakcefgkad9hmbkkalydxcbyd:m:H:cjbH:bjjjbbalc;Wbf8Kjjjjbk9teiucbcbyd:q:H:cjbgeabcifc98GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd:q:H:cjbgeabcrfc94GfgbBd:q:H:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd:q:H:cjbge9Rcifc98GaefgbBd:q:H:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akkk:Kedbcj:Gdk1eFFuuFFuuFFuuFFuFFFuFFFuFbbbbbbbbebbbdbbbbbbbebbbebbbdbbbbbbbbbbbeeeeebebbebbebebbbeebbbbbbbbbbbbeeeeeebebbeeebeebbbbebebbbbbbbbbbbbbbbbbbc1:Hdkxebbbdbbb:G:qbb",e=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var a,i=WebAssembly.instantiate(r(t),{}).then(function(m){a=m.instance,a.exports.__wasm_call_ctors()});function r(m){for(var y=new Uint8Array(m.length),v=0;v<m.length;++v){var A=m.charCodeAt(v);y[v]=A>96?A-97:A>64?A-39:A+4}for(var w=0,v=0;v<m.length;++v)y[w++]=y[v]<60?e[y[v]]:(y[v]-60)*64+y[++v];return y.buffer.slice(0,w)}function n(m){if(!m)throw new Error("Assertion failed")}function s(m){return new Uint8Array(m.buffer,m.byteOffset,m.byteLength)}function o(m,y,v,A){var w=a.exports.sbrk,g=w(v*4),S=w(v*A*4),M=new Uint8Array(a.exports.memory.buffer);M.set(s(y),S),m(g,S,v,A*4),M=new Uint8Array(a.exports.memory.buffer);var I=new Uint32Array(v);return new Uint8Array(I.buffer).set(M.subarray(g,g+v*4)),w(g-w(0)),I}function l(m,y,v){var A=a.exports.sbrk,w=A(y.length*4),g=A(v*4),S=new Uint8Array(a.exports.memory.buffer),M=s(y);S.set(M,w);var I=m(g,w,y.length,v);S=new Uint8Array(a.exports.memory.buffer);var T=new Uint32Array(v);new Uint8Array(T.buffer).set(S.subarray(g,g+v*4)),A(w-A(0));for(var z=0;z<y.length;++z)y[z]=T[y[z]];return[T,I]}function c(m){for(var y=0,v=0;v<m.length;++v){var A=m[v];y=y<A?A:y}return y}function h(m,y,v,A,w,g,S,M,I){var T=a.exports.sbrk,z=T(4),j=T(v*4),k=T(w*g),C=T(v*4),E=new Uint8Array(a.exports.memory.buffer);E.set(s(A),k),E.set(s(y),C);var L=m(j,C,v,k,w,g,S,M,I,z);E=new Uint8Array(a.exports.memory.buffer);var G=new Uint32Array(L);s(G).set(E.subarray(j,j+L*4));var N=new Float32Array(1);return s(N).set(E.subarray(z,z+4)),T(z-T(0)),[G,N[0]]}function d(m,y,v,A,w,g,S,M,I,T,z,j,k){var C=a.exports.sbrk,E=C(4),L=C(v*4),G=C(w*g),N=C(w*M),R=C(I.length*4),D=C(v*4),P=T?C(w):0,B=new Uint8Array(a.exports.memory.buffer);B.set(s(A),G),B.set(s(S),N),B.set(s(I),R),B.set(s(y),D),T&&B.set(s(T),P);var F=m(L,D,v,G,w,g,N,M,R,I.length,P,z,j,k,E);B=new Uint8Array(a.exports.memory.buffer);var $=new Uint32Array(F);s($).set(B.subarray(L,L+F*4));var U=new Float32Array(1);return s(U).set(B.subarray(E,E+4)),C(E-C(0)),[$,U[0]]}function u(m,y,v,A,w,g,S,M,I,T,z,j,k){var C=a.exports.sbrk,E=C(4),L=C(w*g),G=C(w*M),N=C(I.length*4),R=C(v*4),D=T?C(w):0,P=new Uint8Array(a.exports.memory.buffer);P.set(s(A),L),P.set(s(S),G),P.set(s(I),N),P.set(s(y),R),T&&P.set(s(T),D);var B=m(R,v,L,w,g,G,M,N,I.length,D,z,j,k,E);P=new Uint8Array(a.exports.memory.buffer),s(y).set(P.subarray(R,R+B*4)),s(A).set(P.subarray(L,L+w*g)),s(S).set(P.subarray(G,G+w*M));var F=new Float32Array(1);return s(F).set(P.subarray(E,E+4)),C(E-C(0)),[B,F[0]]}function f(m,y,v,A){var w=a.exports.sbrk,g=w(v*A),S=new Uint8Array(a.exports.memory.buffer);S.set(s(y),g);var M=m(g,v,A);return w(g-w(0)),M}function b(m,y,v,A,w,g,S,M){var I=a.exports.sbrk,T=I(M*4),z=I(v*A),j=w?I(v*g):0,k=new Uint8Array(a.exports.memory.buffer);k.set(s(y),z),w&&k.set(s(w),j);var C=m(T,z,v,A,j,g,S,M);k=new Uint8Array(a.exports.memory.buffer);var E=new Uint32Array(C);return s(E).set(k.subarray(T,T+C*4)),I(T-I(0)),E}function p(m,y,v,A,w,g,S,M,I){var T=a.exports.sbrk,z=T(4),j=T(v*4),k=T(w*g),C=T(v*4),E=S?T(w):0,L=new Uint8Array(a.exports.memory.buffer);L.set(s(A),k),L.set(s(y),C),S&&L.set(s(S),E);var G=m(j,C,v,k,w,g,E,M,I,z);L=new Uint8Array(a.exports.memory.buffer);var N=new Uint32Array(G);s(N).set(L.subarray(j,j+G*4));var R=new Float32Array(1);return s(R).set(L.subarray(z,z+4)),T(z-T(0)),[N,R[0]]}function _(m,y,v,A,w,g,S){var M=a.exports.sbrk,I=M(v*4),T=M(w*g),z=M(v*4),j=new Uint8Array(a.exports.memory.buffer);j.set(s(A),T),j.set(s(y),z);var k=m(I,z,v,T,w,g,S);j=new Uint8Array(a.exports.memory.buffer);var C=new Uint32Array(k);return s(C).set(j.subarray(I,I+k*4)),M(I-M(0)),C}var x={LockBorder:1,Sparse:2,ErrorAbsolute:4,Prune:8,Regularize:16,Permissive:32,RegularizeLight:64,_InternalDebug:1<<30};return{ready:i,supported:!0,compactMesh:function(m){n(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),n(m.length%3==0);var y=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),v=l(a.exports.meshopt_optimizeVertexFetchRemap,y,c(m)+1);if(m!==y)for(var A=0;A<y.length;++A)m[A]=y[A];return v},generatePositionRemap:function(m,y){return n(m instanceof Float32Array),n(m.length%y==0),n(y>=3),o(a.exports.meshopt_generatePositionRemap,m,m.length/y,y)},simplify:function(m,y,v,A,w,g){n(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),n(m.length%3==0),n(y instanceof Float32Array),n(y.length%v==0),n(v>=3),n(A>=0&&A<=m.length),n(A%3==0),n(w>=0);for(var S=0,M=0;M<(g?g.length:0);++M)n(g[M]in x),S|=x[g[M]];var I=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),T=h(a.exports.meshopt_simplify,I,m.length,y,y.length/v,v*4,A,w,S);return T[0]=m instanceof Uint32Array?T[0]:new m.constructor(T[0]),T},simplifyWithAttributes:function(m,y,v,A,w,g,S,M,I,T){n(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),n(m.length%3==0),n(y instanceof Float32Array),n(y.length%v==0),n(v>=3),n(A instanceof Float32Array),n(A.length==w*(y.length/v)),n(w>=0),n(S==null||S instanceof Uint8Array),n(S==null||S.length==y.length/v),n(M>=0&&M<=m.length),n(M%3==0),n(I>=0),n(Array.isArray(g)),n(w>=g.length),n(g.length<=32);for(var z=0;z<g.length;++z)n(g[z]>=0);for(var j=0,z=0;z<(T?T.length:0);++z)n(T[z]in x),j|=x[T[z]];var k=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),C=d(a.exports.meshopt_simplifyWithAttributes,k,m.length,y,y.length/v,v*4,A,w*4,new Float32Array(g),S,M,I,j);return C[0]=m instanceof Uint32Array?C[0]:new m.constructor(C[0]),C},simplifyWithUpdate:function(m,y,v,A,w,g,S,M,I,T){n(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),n(m.length%3==0),n(y instanceof Float32Array),n(y.length%v==0),n(v>=3),n(A instanceof Float32Array),n(A.length==w*(y.length/v)),n(w>=0),n(S==null||S instanceof Uint8Array),n(S==null||S.length==y.length/v),n(M>=0&&M<=m.length),n(M%3==0),n(I>=0),n(Array.isArray(g)),n(w>=g.length),n(g.length<=32);for(var z=0;z<g.length;++z)n(g[z]>=0);for(var j=0,z=0;z<(T?T.length:0);++z)n(T[z]in x),j|=x[T[z]];var k=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),C=u(a.exports.meshopt_simplifyWithUpdate,k,m.length,y,y.length/v,v*4,A,w*4,new Float32Array(g),S,M,I,j);if(m!==k)for(var z=0;z<C[0];++z)m[z]=k[z];return C},getScale:function(m,y){return n(m instanceof Float32Array),n(m.length%y==0),n(y>=3),f(a.exports.meshopt_simplifyScale,m,m.length/y,y*4)},simplifyPoints:function(m,y,v,A,w,g){return n(m instanceof Float32Array),n(m.length%y==0),n(y>=3),n(v>=0&&v<=m.length/y),A?(n(A instanceof Float32Array),n(A.length%w==0),n(w>=3),n(m.length/y==A.length/w),b(a.exports.meshopt_simplifyPoints,m,m.length/y,y*4,A,w*4,g||0,v)):b(a.exports.meshopt_simplifyPoints,m,m.length/y,y*4,void 0,0,0,v)},simplifySloppy:function(m,y,v,A,w,g){n(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),n(m.length%3==0),n(y instanceof Float32Array),n(y.length%v==0),n(v>=3),n(A==null||A instanceof Uint8Array),n(A==null||A.length==y.length/v),n(w>=0&&w<=m.length),n(w%3==0),n(g>=0);var S=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),M=p(a.exports.meshopt_simplifySloppy,S,m.length,y,y.length/v,v*4,A,w,g);return M[0]=m instanceof Uint32Array?M[0]:new m.constructor(M[0]),M},simplifyPrune:function(m,y,v,A){n(m instanceof Uint32Array||m instanceof Int32Array||m instanceof Uint16Array||m instanceof Int16Array),n(m.length%3==0),n(y instanceof Float32Array),n(y.length%v==0),n(v>=3),n(A>=0);var w=m.BYTES_PER_ELEMENT==4?m:new Uint32Array(m),g=_(a.exports.meshopt_simplifyPrune,w,m.length,y,y.length/v,v*4,A);return g=m instanceof Uint32Array?g:new m.constructor(g),g}}})(),Ip=(t,...e)=>{let a=Math.max(...e);for(let i of t)a=Math.max(a,i);return a},Ke=12,ai=512,Hi=512,kr=64,Ct={fur:0,face:1,cloth:2,camo:3},tl=(t,e)=>{if(typeof document>"u"||!document.createElement)return new OffscreenCanvas(t,e);let a=document.createElement("canvas");return a.width=t,a.height=e,a},Tp=/vest$|rig$|^uniform$|^boots$|^gloves$|recon_hat$/,Xn=new Map,Ep=Float32Array.from({length:256},(t,e)=>{let a=e/255;return a<=.04045?a/12.92:((a+.055)/1.055)**2.4});function Kn(t){if(!Xn.has(t)){let e=tl(256,256),a=e.getContext("2d",{willReadFrequently:!0});a.imageSmoothingQuality="high",a.drawImage(t,0,0,256,256);let i=a.getImageData(0,0,256,256).data;Xn.set(t,(r,n,s)=>{let o=(Math.floor(r*256)%256+256)%256,l=(Math.floor(n*256)%256+256)%256;s[0]=s[1]=s[2]=0;for(let[c,h]of[[0,0],[1,0],[0,1],[-1,0],[0,-1]]){let d=(Math.min(255,Math.max(0,l+h))*256+Math.min(255,Math.max(0,o+c)))*4;for(let u=0;u<3;u+=1)s[u]+=Ep[i[d+u]]/5}return s})}return Xn.get(t)}function kp(t){let e=new Map,a=new Int32Array(t.n),i=[];for(let s=0;s<t.n;s+=1){let o=`${Math.round(t.pos[s*3]*2500)},${Math.round(t.pos[s*3+1]*2500)},${Math.round(t.pos[s*3+2]*2500)}`,l=e.get(o)??e.set(o,[]).get(o),c=l.find(h=>t.nor[h*3]*t.nor[s*3]+t.nor[h*3+1]*t.nor[s*3+1]+t.nor[h*3+2]*t.nor[s*3+2]>-.3);c===void 0?(l.push(s),a[s]=s,i.push(s)):a[s]=c}let r=new Float32Array(t.n*3);for(let s=0;s<t.n;s+=1)for(let o=0;o<3;o+=1)r[a[s]*3+o]+=t.nor[s*3+o];for(let s of i){let o=Math.hypot(r[s*3],r[s*3+1],r[s*3+2])||1;for(let l=0;l<3;l+=1)t.nor[s*3+l]=t.attr[s*Ke+l]=r[s*3+l]/o}for(let s=0;s<t.ix.length;s+=1)t.ix[s]=a[t.ix[s]];let n=[];for(let s=0;s<t.ix.length;s+=3){let[o,l,c]=[t.ix[s],t.ix[s+1],t.ix[s+2]];o!==l&&l!==c&&c!==o&&n.push(o,l,c)}t.ix=Uint32Array.from(n)}function Np(t){let e=Kn(t.image),a=[0,0,0],i=new Map,r=new Int32Array(t.n),n=[],s=f=>{for(;n[f]!==f;)f=n[f]=n[n[f]];return f},o=new Float32Array(t.n),l=new Map,c=new Uint8Array(t.n),h=0;for(let f=0;f<t.n;f+=1){let b=[0,1,2].map(p=>Math.round(t.pos[f*3+p]*2500)).join();i.has(b)||(i.set(b,n.length),n.push(n.length)),r[f]=i.get(b),e(t.uv[f*2],t.uv[f*2+1],a),o[f]=Math.sqrt(a[0]*.3+a[1]*.6+a[2]*.1)}for(let f=0;f<t.ix.length;f+=3)n[s(r[t.ix[f]])]=s(r[t.ix[f+1]]),n[s(r[t.ix[f+1]])]=s(r[t.ix[f+2]]);for(let f=0;f<t.n;f+=1){let b=s(r[f]),p=l.get(b)??l.set(b,{n:0,l:0,b:new ht}).get(b);p.n+=1,p.l+=o[f],p.b.expandByPoint(new W(t.pos[f*3],t.pos[f*3+1],t.pos[f*3+2]))}let d=new W,u=new W;for(let[f,b]of l){if(b.b.getSize(d),Math.max(d.x,d.y,d.z)>.05||b.l/b.n>.36)continue;let p=[],_=0;for(let x=0;x<t.n;x+=1)s(r[x])!==f&&b.b.distanceToPoint(u.set(t.pos[x*3],t.pos[x*3+1],t.pos[x*3+2]))<.09&&(_+=1,o[x]>.5&&p.push(x));if(!(p.length<12||p.length<_*.25)){h+=p.length;for(let x of p)c[x]=1;for(let x=0;x<t.n;x+=1)s(r[x])===f&&(c[x]=1)}}return t.held=h,h?c:null}var Cp=[[/vest$|rig$/,22],[/^bands$/,26],[/_hat$/,13],[/^gloves$|helmet$/,12]],Rp=[/^(lowerarm|rowerarm|hand)/i,/^(head|neck)/i,/^(calf|foot|ball)/i,/^upperarm/i],al=["ErrorAbsolute","Regularize","Prune","Permissive"];async function zp(t,{k:e,refs:a,most:i=3400}){await el.ready;let r=[];for(let k of t){if(!k.visible||/visor$/.test(k.userData.gear??""))continue;let C=k.geometry,E=[k.material].flat()[0],L=C.attributes.position,G=C.attributes.normal,N=C.attributes.uv,R=E.vertexColors?C.attributes.color:null,D=C.attributes.skinIndex,P=C.attributes.skinWeight,B=C.attributes.furLen,F=C.index?C.index.array:Uint32Array.from({length:L.count},(q,se)=>se),$=new Int32Array(L.count).fill(-1),U=[],H=new Uint32Array(F.length);for(let q=0;q<F.length;q+=1){let se=F[q];$[se]<0&&($[se]=U.length,U.push(se)),H[q]=$[se]}let Y=U.length,Q=k.skeleton.bones.map(q=>q.name),X=a.get(k),Z=new Float32Array(Y*3),ne=new Float32Array(Y*Ke),le=new Float32Array(Y*3),ye=new Float32Array(Y*2),Se=new Float32Array(Y*3),ve=new Uint8Array(Y*4),Ae=new Float32Array(Y*4),K=E.color??new ze(1,1,1),ee=k.userData.gear?E.userData.cloth?.camo?Ct.camo:Ct.cloth:k.userData.face||k.userData.slot==="body"&&(E.transparent||E.alphaTest>0)?Ct.face:Ct.fur;U.forEach((q,se)=>{for(let V=0;V<3;V+=1)Z[se*3+V]=L.getComponent(q,V)*e,Se[se*3+V]=ne[se*Ke+V]=G.getComponent(q,V);if(N)for(let V=0;V<2;V+=1)ye[se*2+V]=ne[se*Ke+3+V]=N.getComponent(q,V);for(let V=0;V<4;V+=1){let oe=P.getComponent(q,V),J=D.getComponent(q,V);ve[se*4+V]=oe?X[J]:0,Ae[se*4+V]=oe,Rp.forEach((re,me)=>{oe&&re.test(Q[J])&&(ne[se*Ke+5+me]+=oe)})}let O=B?1-.055*B.getX(q):1;le[se*3]=K.r*O*(R?R.getX(q):1),le[se*3+1]=K.g*O*(R?R.getY(q):1),le[se*3+2]=K.b*O*(R?R.getZ(q):1)});let ae={m:k,mat:E,kind:ee,ix:H,pos:Z,attr:ne,paint:le,uv:ye,nor:Se,BI:ve,BW:Ae,n:Y,image:N&&E.map?.image?E.map.image:null,first:H.length/3};if(k.userData.gear==="recon_hat"&&k.userData.team){let{teamRest:[,q],tq0:se}=k.userData.team.U,O=se[0]-se[1]+q*e,V=(J,re)=>Z[J*3+re],oe=[];for(let J=0;J<H.length;J+=3){let[re,me,pe]=[H[J],H[J+1],H[J+2]],ie=V(me,0)-V(re,0),de=V(me,1)-V(re,1),he=V(me,2)-V(re,2),ue=V(pe,0)-V(re,0),xe=V(pe,1)-V(re,1),fe=V(pe,2)-V(re,2),Me=de*fe-he*xe,Ee=he*ue-ie*fe,Oe=ie*xe-de*ue;(Ee>-.25*Math.hypot(Me,Ee,Oe)||Math.max(V(re,1),V(me,1),V(pe,1))>O)&&oe.push(re,me,pe)}ae.ix=Uint32Array.from(oe)}ae.fine=k.userData.gear==="uniform"?1.2:k.userData.gear==="recon_hat"?.6:k.userData.gear||ee===Ct.face?1:k.userData.slot==="ears"?.28:/^(head|tail|hand)$/.test(k.userData.slot)?.55:.9;let ce=!k.userData.gear&&/^(ears|head|tail)$/.test(k.userData.slot);if(ce)for(let q=0;q<Y;q+=1)ne[q*Ke+3]*=3,ne[q*Ke+4]*=3;else if(!k.userData.gear){for(let q=0;q<Y;q+=1)if(ee===Ct.face||ne[q*Ke+6]>.5)for(let se=0;se<3;se+=1)ne[q*Ke+se]*=9}if(ce&&ae.image){let q=Kn(ae.image),se=[0,0,0];for(let O=0;O<Y;O+=1){q(ye[O*2],ye[O*2+1],se);for(let V=0;V<3;V+=1)ne[O*Ke+9+V]=(k.userData.slot==="ears"?4.5:2.2)*Math.sqrt(le[O*3+V]*se[V])}}if(ae.flags=k.userData.gear?al:al.filter(q=>q!=="Prune"),k.userData.slot==="ears"&&ae.image&&(ae.lock=Np(ae)),R&&!ce)for(let q=0;q<Y;q+=1)for(let se=0;se<3;se+=1)ne[q*Ke+9+se]=Math.sqrt(Math.max(0,le[q*3+se]));if(ae.image&&Tp.test(k.userData.gear??"")){let q=Kn(ae.image),se=[0,0,0];for(let O=0;O<Y;O+=1){q(ye[O*2],ye[O*2+1],se);for(let V=0;V<3;V+=1)le[O*3+V]*=se[V],ne[O*Ke+9+V]=Math.sqrt(le[O*3+V]);ne[O*Ke+3]=ne[O*Ke+4]=0}if(ae.image=null,kp(ae),k.userData.gear==="recon_hat"&&k.userData.team){let{teamRest:[,O],tq0:V}=k.userData.team.U,oe=V[0]-V[1]+O*e+.02;for(let J=0;J<Y;J+=1){if(ae.pos[J*3+1]>oe)continue;let re=ae.pos[J*3],me=ae.pos[J*3+2]-V[2],pe=Math.hypot(re,me)||1,ie=[ae.nor[J*3]*.25+re/pe*.6,Math.max(ae.nor[J*3+1],0)*.25+.5,ae.nor[J*3+2]*.25+me/pe*.6],de=Math.hypot(...ie);for(let he=0;he<3;he+=1)ae.nor[J*3+he]=ae.attr[J*Ke+he]=ie[he]/de}}}r.push(ae)}for(let k of r)if(k.m.userData.gear==="uniform"){for(let C=0;C<k.n;C+=1)if(k.attr[C*Ke+8]>.5)for(let E=0;E<3;E+=1)k.attr[C*Ke+E]*=6}let n=r.map(k=>k.pos.map(C=>Math.round(C/4e-4)*4e-4)),s=k=>r.map((C,E)=>el.simplifyWithAttributes(C.ix,n[E],3,C.attr,Ke,[.006,.006,.006,.03,.03,.02,.02,.02,.02,.018,.018,.018],C.lock??null,0,k*C.fine,C.flags)[0]),o=k=>k.reduce((C,E)=>C+E.length/3,0),l=.004,c=.05,h=null;for(let k=0;k<7;k+=1){let C=Math.sqrt(l*c),E=s(C);o(E)<=i?(h=[C,E],c=C):l=C}h||(h=[c,s(c)]),r.forEach((k,C)=>{k.ix=h[1][C]});let d=new Map,u=new Uint8ClampedArray(ai*Hi*4).fill(255),f=/helmet|_hat|vest|rig/;for(let k of r){if(k.of=new Int32Array(k.ix.length),!k.image||!k.ix.length)continue;let C=new Map,E=[],L=[],G=9,N=-9,R=9,D=-9;for(let B=0;B<k.ix.length;B+=3){let F=[k.ix[B],k.ix[B+1],k.ix[B+2]],$=Math.floor((k.uv[F[0]*2]+k.uv[F[1]*2]+k.uv[F[2]*2])/3),U=Math.floor((k.uv[F[0]*2+1]+k.uv[F[1]*2+1]+k.uv[F[2]*2+1])/3);F.forEach((H,Y)=>{let Q=`${H},${$},${U}`,X=C.get(Q);if(X===void 0){X=L.length,C.set(Q,X),L.push(H);let Z=ia(k.uv[H*2]-$,-.25,1.25),ne=ia(k.uv[H*2+1]-U,-.25,1.25);E.push(Z,ne),G=Math.min(G,Z),N=Math.max(N,Z),R=Math.min(R,ne),D=Math.max(D,ne)}k.ix[B+Y]=X})}k.from=L,k.U=E;let P=d.get(k.image)??{list:[],box:[9,-9,9,-9],big:0};P.list.push(k),P.box=[Math.min(P.box[0],G),Math.max(P.box[1],N),Math.min(P.box[2],R),Math.max(P.box[3],D)],P.big=Math.max(P.big,k.kind===Ct.face?3:f.test(k.m.userData.gear??"")||k.m.userData.slot==="body"?2:k.m.userData.slot==="head"?1.5:1),d.set(k.image,P)}let b=[...d].sort((k,C)=>C[1].big-k[1].big),p=[],_=new Uint8Array(64),x=k=>{let C=k/kr;for(let E=0;E+C<=8;E+=C)for(let L=0;L+C<=8;L+=C){let G=!0;for(let N=0;N<C&&G;N+=1)for(let R=0;R<C&&G;R+=1)G=!_[(E+N)*8+L+R];if(G){for(let N=0;N<C;N+=1)for(let R=0;R<C;R+=1)_[(E+N)*8+L+R]=1;return[L*kr,E*kr,k]}}return null};_[63]=1,b.forEach(([,k],C)=>{let E=k.big===3&&C===0?256:128,L,G=b.length-1-C;for(;;){let N=64-_.reduce((R,D)=>R+D,0)-(E/kr)**2;if((E===64||N>=G)&&(L=x(E)))break;if(E===64)throw new Error("too many pictures for the far version");E/=2}p.push(L)}),b.forEach(([k,C],E)=>{let[L,G,N]=p[E],[R,D,P,B]=C.box,F=Math.max(D-R,.001),$=Math.max(B-P,.001),U=tl(N,N),H=U.getContext("2d",{willReadFrequently:!0});H.imageSmoothingEnabled=!0,H.imageSmoothingQuality="high";for(let Q=Math.floor(R);Q<D;Q+=1)for(let X=Math.floor(P);X<B;X+=1)H.drawImage(k,(Q-R)/F*N,(X-P)/$*N,N/F,N/$);let Y=H.getImageData(0,0,N,N).data;for(let Q=0;Q<6;Q+=1){let X=Y.slice();for(let Z=0;Z<N;Z+=1)for(let ne=0;ne<N;ne+=1){let le=(Z*N+ne)*4;if(X[le+3]||X[le]||X[le+1]||X[le+2])continue;let ye=0,Se=0,ve=0,Ae=0;for(let[K,ee]of[[1,0],[-1,0],[0,1],[0,-1]]){let ae=ne+K,ce=Z+ee;if(ae<0||ce<0||ae>=N||ce>=N)continue;let q=(ce*N+ae)*4;(X[q]||X[q+1]||X[q+2])&&(ye+=X[q],Se+=X[q+1],ve+=X[q+2],Ae+=1)}Ae&&(Y[le]=ye/Ae,Y[le+1]=Se/Ae,Y[le+2]=ve/Ae)}}for(let Q=0;Q<N;Q+=1)u.set(Y.subarray(Q*N*4,(Q+1)*N*4),((G+Q)*ai+L)*4);C.at=[L,G,N,R,P,F,$];for(let Q of C.list)Q.tile=C.at,Q.D=Y});let m=[],y=0,v=0;for(let k of r){if(!k.from){let C=new Map;k.from=[];for(let E=0;E<k.ix.length;E+=1){let L=C.get(k.ix[E]);L===void 0&&(L=k.from.length,C.set(k.ix[E],L),k.from.push(k.ix[E])),k.ix[E]=L}}y+=k.from.length,v+=k.ix.length}let A={position:new Float32Array(y*3),normal:new Int8Array(y*4),uv:new Uint16Array(y*2),skinIndex:new Uint8Array(y*4),skinWeight:new Uint8Array(y*4),paint:new Uint8Array(y*4),mark:new Uint8Array(y*4),index:new Uint16Array(v)},w=0,g=0,S=k=>{let C=k/255;return C<=.04045?C/12.92:((C+.055)/1.055)**2.4},M=r.filter(k=>k.kind===Ct.fur&&k.m.userData.slot==="body"),I=null,T=null,z=null,j=0;for(let k of r){let C=k.m.userData.team,E=C?/ arm$/.test(C.where)?1:C.where==="band"?2:0:0,L=(k.mat.userData.cloth?.dark?128:0)+(k.kind===Ct.face?25:Cp.find(N=>N[0].test(k.m.userData.gear??""))?.[1]??0);E===1&&(T=C.U,j=+(C.opt?.edge??0)),E===2&&(z=C.U),k.kind===Ct.camo&&(I={base:k.mat.userData.cloth.color,two:k.mat.userData.cloth.camo});let G=E===1&&k.m.userData.gear==="uniform";k.from.forEach((N,R)=>{let D=G&&k.attr[N*Ke+5]+k.attr[N*Ke+8]>.4,P=w+R;for(let X=0;X<3;X+=1)A.position[P*3+X]=k.pos[N*3+X]/e,A.normal[P*4+X]=Math.round(ia(k.nor[N*3+X],-1,1)*127);let B=255,F=[0,1,2,3].map(X=>Math.round(k.BW[N*4+X]*255)),$=F.indexOf(Ip(F));F.forEach(X=>{B-=X}),F[$]+=B;for(let X=0;X<4;X+=1)A.skinIndex[P*4+X]=k.BI[N*4+X],A.skinWeight[P*4+X]=F[X];let U=(ai-.5)/ai,H=(Hi-.5)/Hi,Y=!0;if(k.tile){let[X,Z,ne,le,ye,Se,ve]=k.tile;U=(X+ia((k.U[R*2]-le)/Se*ne,.5,ne-.5))/ai,H=(Z+ia((k.U[R*2+1]-ye)/ve*ne,.5,ne-.5))/Hi,Y=!1}A.uv[P*2]=Math.round(U*65535),A.uv[P*2+1]=Math.round(H*65535);let Q=[k.paint[N*3],k.paint[N*3+1],k.paint[N*3+2]];if(k.kind===Ct.face){let X=9,Z=null;for(let ne of M)for(let le=0;le<ne.from.length;le+=1){let ye=ne.from[le],Se=(ne.pos[ye*3]-k.pos[N*3])**2+(ne.pos[ye*3+1]-k.pos[N*3+1])**2+(ne.pos[ye*3+2]-k.pos[N*3+2])**2;Se<X&&(X=Se,Z=[ne,ye,le])}if(Z){let[ne,le,ye]=Z;if(Q=[0,1,2].map(Se=>ne.paint[le*3+Se]),ne.tile){let[,,Se,ve,Ae,K,ee]=ne.tile,ae=ia(Math.floor((ne.U[ye*2]-ve)/K*Se),0,Se-1),ce=ia(Math.floor((ne.U[ye*2+1]-Ae)/ee*Se),0,Se-1),q=(ce*Se+ae)*4;Q=Q.map((se,O)=>se*S(ne.D[q+O]))}}}for(let X=0;X<3;X+=1)A.paint[P*4+X]=Math.round(Math.sqrt(ia(Q[X]/4,0,1))*255);A.paint[P*4+3]=Y?255:0,A.mark.set([k.kind,G&&!D?0:E,D?L+75:L,Math.round((k.mat.roughness??1)*255)],P*4)});for(let N=0;N<k.ix.length;N+=1)A.index[g+N]=w+k.ix[N];w+=k.from.length,g+=k.ix.length}return{...A,pixels:new Uint8Array(u.buffer),size:[ai,Hi],camo:I,arm:T,band:z,edge:j,triangles:v/3,points:y,error:h[0],parts:r.map(k=>[k.m.name,k.first,k.ix.length/3,k.held??0])}}var{clamp:ia}=Ia,Nr=8,Pp=globalThis.PUP_SIZES??[[1.274,1.1804992057680757,.3173045422049933],[1.29,1.0130201127869363,.38650758957322284],[1.2,1.198354518937498,.3999285579883733],[1.296,1.254575746046706,.5194713311453836],[1.115,1.0984486442727759,.2171277455966002],[1.062,.9598352166117289,.23608121223162593]],il=new URL("./light/",import.meta.url).href,ii=()=>performance.now();async function rl(t){let e=ii(),a=t.who?wf(t.who):t.pup?Mf(t.pup):yf(t.base,t.other),i=t.who?a.pup:t.pup;if(!a)throw new Error(`no pup ${t.pup}`);let{hands:r=!0}=t,n=i?_f(i):!1,s=n?null:t.outfit??null,[o,l,c]=Pp[a.cls],h=U=>If({...a,parts:a.parts.filter(H=>H.slot!=="back"&&!(!U&&H.slot==="head")&&!(r&&H.slot==="hand"))},a.cls===4?0:c,o,l),d=t.head==="own"||!s,u=await h(d),f=ii();t.head==="auto"&&!d&&Qf(u)&&(d=!0,u.dispose(),u=await h(!0));let b=async()=>{u.update(.1),dp(u,a.id)(1),u.root.traverse(X=>{X.isMesh&&!X.isSkinnedMesh&&(X.visible=!1)});let U=Vn(u,`${a.id} bare`).size,H={palmL:U.palmL,palmR:U.palmR},Y=ii(),Q=s?await $f(u,s,{helm:!d}):null;return{palms:H,t2:Y,cost:Q}},{palms:p,t2:_,cost:x}=await b();t.head==="auto"&&!d&&s&&!x.head&&(d=!0,u.dispose(),u=await h(!0),{palms:p,t2:_,cost:x}=await b());let m=ii();s&&op(u,"A","own",{rim:x.info.rim});let y=`${a.id} ${s} ${d}`,v=Vn(u,y);Object.assign(v.size,p);let A=$o(v),w=fp(v);mp(u,w,A);let g=Vn(u,`${y} long`),S={...g.size,...p},M=[];{let U=S.round;S.round=(H,Y)=>{let Q=U(H,Y);return M.push([H,Y,Q]),Q},$o({...g,size:S,has:g.has,j:g.j}),delete S.round}let I=s?null:gp(u,w,t.bandAt??(n?bp[i]:null)),T=ii(),z=[],j=new Map,k=(U,H)=>{if(U.isMesh)return;let Y=z.length;j.set(U,Y),z.push({name:U.name,up:H,bone:!!U.isBone,p:U.position.toArray(),q:U.quaternion.toArray(),s:U.scale.toArray()});for(let Q of U.children)k(Q,Y)};u.root.position.set(0,0,0),u.root.quaternion.identity(),k(u.root,-1);let C=[],E=[],L=new Map,G=new Map;for(let U of u.meshes){let H=U.geometry.attributes.skinWeight,Y=U.geometry.attributes.skinIndex,Q=new Set;for(let X=0;X<H.count;X+=1)for(let Z=0;Z<4;Z+=1)H.getComponent(X,Z)&&Q.add(Y.getComponent(X,Z));G.set(U,U.skeleton.bones.map((X,Z)=>{if(!Q.has(Z))return 0;let ne=U.skeleton.boneInverses[Z].elements,le=L.get(X)??L.set(X,[]).get(X),ye=le.find(Se=>ne.every((ve,Ae)=>Math.abs(E[Se*16+Ae]-ve)<1e-4));return ye===void 0&&(ye=C.length,C.push(j.get(X)),E.push(...ne),le.push(ye)),ye}))}let N=j.get(u.meshes[0].parent),R=u.meshes.filter(U=>U.visible!==!1),D=new ht,P=new W,B={version:Nr,cls:a.cls,id:a.id,key:y,own:d,one:n,band:I,height:u.height,scale:u.scale,nodes:z,bones:C,inverse:new Float32Array(E),parent:N,size:S,asked:M,files:u.files,cost:x&&{head:x.head,why:x.why,rim:x.info.rim},meshes:[]};for(let U of R){let H=U.geometry.attributes.position;for(let Y=0;Y<H.count;Y+=7)D.expandByPoint(P.fromBufferAttribute(H,Y));B.meshes.push(Lp(U,G.get(U)))}let F=D.getCenter(new W);B.ball=[...F.toArray(),D.getSize(new W).length()*.62],B.rim=Up(R,G),t.far!==!1&&(B.far=await zp(R,{k:u.scale,refs:G,most:t.most}));let $=ii();return u.dispose(),B.ms={load:Math.round(f-e),coat:Math.round(_-f),outfit:Math.round(m-_),rig:Math.round(T-m),far:Math.round($-T),all:Math.round($-e)},B}function Up(t,e){let a=[],i=[],r=[],n=[],s=[];for(let c of t){let h=[c.material].flat()[0];if(c.userData.face||h.transparent||h.alphaTest>0)continue;let{position:d,normal:u,skinIndex:f,skinWeight:b}=c.geometry.attributes,p=c.geometry.index,_=p?p.count:d.count,x=e.get(c),m=new Map,y=new Map,v=A=>{let w=y.get(A);if(w!==void 0)return w;let g=`${d.getX(A).toFixed(4)},${d.getY(A).toFixed(4)},${d.getZ(A).toFixed(4)}`;if(w=m.get(g),w===void 0){w=a.length/3,m.set(g,w),a.push(d.getX(A),d.getY(A),d.getZ(A)),i.push(0,0,0);for(let S=0;S<4;S+=1){let M=b.getComponent(A,S);r.push(M?x[f.getComponent(A,S)]:0),n.push(M)}}return i[w*3]+=u.getX(A),i[w*3+1]+=u.getY(A),i[w*3+2]+=u.getZ(A),y.set(A,w),w};for(let A=0;A<_;A+=3){let[w,g,S]=[0,1,2].map(M=>v(p?p.getX(A+M):A+M));w!==g&&g!==S&&S!==w&&s.push(w,g,S)}}let o=a.length/3,l=new Int8Array(o*4);for(let c=0;c<o;c+=1){let h=Math.hypot(i[c*3],i[c*3+1],i[c*3+2])||1;for(let d=0;d<3;d+=1)l[c*4+d]=Math.round(i[c*3+d]/h*127)}return{position:new Float32Array(a),normal:l,skinIndex:new Uint8Array(r),skinWeight:Uint16Array.from(n,c=>Math.round(c*65535)),index:o<65536?new Uint16Array(s):new Uint32Array(s)}}var Dp=["transparent","opacity","alphaTest","depthWrite","depthTest","side","roughness","metalness","envMapIntensity","vertexColors","polygonOffset","polygonOffsetFactor","polygonOffsetUnits","forceSinglePass","shadowSide","alphaHash","toneMapped"];function Lp(t,e){let a=t.geometry,i=a.attributes,r=a.index?a.index.array:null,n=r?r.length:i.position.count,s=new Int32Array(i.position.count).fill(-1),o=[],l=new Uint32Array(n);for(let p=0;p<n;p+=1){let _=r?r[p]:p;s[_]<0&&(s[_]=o.length,o.push(_)),l[p]=s[_]}let c=o.length,h={position:[new Float32Array(c*3),3,!1],normal:[new Int16Array(c*4),4,!0],skinIndex:[new Uint8Array(c*4),4,!1],skinWeight:[new Uint16Array(c*4),4,!0]},d=p=>Math.max(-1,Math.min(1,p));for(let p=0;p<c;p+=1){let _=o[p];for(let x=0;x<3;x+=1)h.position[0][p*3+x]=i.position.getComponent(_,x),h.normal[0][p*4+x]=Math.round(d(i.normal.getComponent(_,x))*32767);for(let x=0;x<4;x+=1){let m=Math.round(i.skinWeight.getComponent(_,x)*65535);h.skinWeight[0][p*4+x]=m,h.skinIndex[0][p*4+x]=m?e[i.skinIndex.getComponent(_,x)]:0}}for(let p of Object.keys(i)){if(h[p]||!/^(uv\d?|color|furLen|teamA|lift)$/.test(p))continue;let _=i[p].itemSize,x=new Float32Array(c*_);for(let m=0;m<c;m+=1)for(let y=0;y<_;y+=1)x[m*_+y]=i[p].getComponent(o[m],y);h[p]=[x,_,!1]}let u=[t.material].flat()[0],f=(p,_)=>{if(!p?.image)return null;let x=p.userData.from??null,m;if(x)m={url:x[0],place:x[1],own:!0};else{let y=[...Nt.values()].find(v=>v.map===p||v.normalMap===p);if(y)m={flat:y.name,normal:y.normalMap===p};else{let v=[...Jn].find(A=>A[1]===p.image);if(!v)throw new Error(`a picture of ${t.name} is not known`);m={gear:v[0]}}}return m.key=JSON.stringify(m),{...m,srgb:_,wrapS:p.wrapS,wrapT:p.wrapT,aniso:p.anisotropy,w:p.image.width,h:p.image.height}},b={props:Object.fromEntries(Dp.map(p=>[p,u[p]]).filter(p=>p[1]!==void 0)),color:u.color?.toArray(),map:f(u.map,!0),normalMap:f(u.normalMap,!1),normalScale:u.normalScale?.toArray(),cloth:u.userData.cloth??null,glass:!!u.userData.glass,basic:!!u.isMeshBasicMaterial,coat:!t.userData.gear&&!t.userData.face&&!(u.transparent||u.alphaTest>0)?a.boundingBox.getSize(new W).length():0};return{name:t.name,slot:t.userData.slot,gear:t.userData.gear,face:t.userData.face,team:t.userData.team??null,order:t.renderOrder,cast:t.castShadow,receive:t.receiveShadow,attributes:h,index:c<65536?new Uint16Array(l):l,look:b}}var Jn=new Map;function Op(t,e){let{json:a,associations:i}=e.parser;for(let[r,n]of i)if(r.isTexture&&n.textures!==void 0){let s=a.textures[n.textures];Jn.set(`${t}.glb#${s.extensions?.EXT_texture_webp?.source??s.source}`,r.image)}}Mr.piece=Op,Mr.picture=(t,e)=>Jn.set(t,e);var ri=new Map;async function nl(t,e){ri.has(t)||(ri.set(t,fetch(t).then(l=>{if(!l.ok)throw new Error(`${t} ${l.status}`);return l.arrayBuffer()})),ri.size>24&&ri.delete(ri.keys().next().value));let a=await ri.get(t),i=new DataView(a),r=i.getUint32(12,!0),n=JSON.parse(new TextDecoder().decode(new Uint8Array(a,20,r))),s=n.images[e],o=n.bufferViews[s.bufferView];return new Blob([new Uint8Array(a,28+r+(o.byteOffset??0),o.byteLength)],{type:s.mimeType})}async function Hp(t,e){let a=t.w>e||t.h>e?{resizeWidth:Math.round(t.w*Math.min(1,e/Math.max(t.w,t.h))),resizeHeight:Math.round(t.h*Math.min(1,e/Math.max(t.w,t.h))),resizeQuality:"high"}:{},i={premultiplyAlpha:"none",colorSpaceConversion:"none",...a};if(t.flat){let r=Nt.get(t.flat);if(!r)throw new Error(`flat ${t.flat} is gone`);return createImageBitmap((t.normal?r.normalMap:r.map).image,i)}if(t.gear){let[r,n]=t.gear.split("#");return createImageBitmap(n===void 0?await(await fetch(il+r)).blob():await nl(il+r,+n),i)}return createImageBitmap(await nl(Un+t.url,t.place),i)}var jp=new URLSearchParams(self.location.search).get("keep")!=="0",sl=jp?new Promise(t=>{try{let e=indexedDB.open("dressed-pups",1);e.onupgradeneeded=()=>{e.result.createObjectStore("pups"),e.result.createObjectStore("flats")},e.onsuccess=()=>t(e.result),e.onerror=e.onblocked=()=>t(null),setTimeout(()=>t(null),3e3)}catch{t(null)}}):Promise.resolve(null),ra=async(t,e,a)=>{let i=await sl;if(i)return new Promise(r=>{try{let n=i.transaction(t,e),s=a(n.objectStore(t));s.onsuccess=()=>r(s.result),s.onerror=()=>r(void 0),n.onabort=()=>r(void 0)}catch{r(void 0)}})},Yn=new URLSearchParams(self.location.search),Fp=`${Nr} ${Yn.get("parts")} ${Yn.get("stamp")??""} ${Yn.get("sizes")??""}`,Bp=60;async function Vp(t,e){await ra("pups","readonly",a=>a.count())>=Bp&&await ra("pups","readwrite",a=>a.clear()),await ra("pups","readwrite",a=>a.put(e,t))}var Gp=122*Math.PI/180,Wp={infantry:"infantry_helmet",swat:"swat_helmet"},Zn=new Map;function Cr(t){let e=Wp[t];return!e||Nt.has(e)?null:(Zn.has(e)||Zn.set(e,(async()=>{let a=await ra("flats","readonly",r=>r.get(`${Nr} ${e}`));if(!a||Nt.has(e))return;let i=async(r,n)=>{let s=new zt(await createImageBitmap(r,{premultiplyAlpha:"none",colorSpaceConversion:"none"}));return s.flipY=!1,s.anisotropy=8,s.colorSpace=n?Je:qi,s};Nt.set(e,Oo(e,Gp,await i(a.map,!0),await i(a.normal,!1),a.small)),Qn.add(e)})()),Zn.get(e))}var Qn=new Set;async function qp(){for(let[t,e]of Nt){if(Qn.has(t)||!await sl)continue;Qn.add(t);let[a,i]=await Promise.all([e.map,e.normalMap].map(r=>r.image.convertToBlob({type:"image/png"})));await ra("flats","readwrite",r=>r.put({map:a,normal:i,small:e.small},`${Nr} ${t}`))}}var ol=t=>{let e=new Set;for(let a of t.meshes){for(let[i]of Object.values(a.attributes))e.add(i.buffer);e.add(a.index.buffer)}e.add(t.inverse.buffer);for(let a of[t.rim,t.far])if(a)for(let i of Object.values(a))ArrayBuffer.isView(i)&&e.add(i.buffer);return[...e]},Xp={async pup({job:t}){let e=`${Fp} ${JSON.stringify(t)}`,a=performance.now(),i=await ra("pups","readonly",n=>n.get(e));if(i)return i.ms={...i.ms,saved:Math.round(performance.now()-a)},await Cr(t.outfit),[i,ol(i)];await Cr(t.outfit);let r=await rl(t);return Vp(e,structuredClone(r)),setTimeout(qp,1500),[r,ol(r)]},async picture({t,most:e}){t.flat&&!Nt.has(t.flat)&&(await Cr(t.flat.replace("_helmet","")),Nt.has(t.flat)||await rl({base:0,outfit:t.flat.replace("_helmet",""),head:"gear",far:!1}));let a=await Hp(t,e);return[a,[a]]},async warm({outfit:t}){return await Nf(t),await Cr(t),[!0,[]]},async clear(){return await ra("pups","readwrite",t=>t.clear()),await ra("flats","readwrite",t=>t.clear()),[!0,[]]}},ll=Promise.resolve();self.onmessage=({data:t})=>{let e=async()=>{try{let[a,i]=await Xp[t.op](t);self.postMessage({id:t.id,r:a},i)}catch(a){self.postMessage({id:t.id,error:`${a.message}
${a.stack}`})}};t.op==="pup"?ll=ll.then(e):e()},self.postMessage({id:0});
